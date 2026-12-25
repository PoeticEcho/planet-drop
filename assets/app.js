(()=>{var sp=Object.defineProperty;var rp=(s,t)=>{for(var e in t)sp(s,e,{get:t[e],enumerable:!0})};var Yl="170";var op=0,Zh=1,ap=2;var id=1,cp=2,ii=3,Bi=0,un=1,Ae=2,Ni=0,Hs=1,De=2,jh=3,Jh=4,lp=5,Qi=100,hp=101,up=102,dp=103,fp=104,pp=200,mp=201,gp=202,xp=203,Rc=204,Ic=205,yp=206,vp=207,_p=208,bp=209,Mp=210,wp=211,Sp=212,Ep=213,Tp=214,Pc=0,Lc=1,Nc=2,qs=3,Dc=4,Fc=5,Bc=6,Uc=7,sd=0,Ap=1,Cp=2,Di=0,Rp=1,Ip=2,Pp=3,Ur=4,Lp=5,Np=6,Dp=7;var rd=300,Xs=301,Ys=302,zc=303,kc=304,pa=306,Vn=1e3,oi=1001,Oc=1002,Mn=1003,Fp=1004;var oo=1005;var Hn=1006,ja=1007;var es=1008;var hi=1009,od=1010,ad=1011,Pr=1012,$l=1013,ns=1014,ai=1015,zr=1016,Zl=1017,jl=1018,$s=1020,cd=35902,ld=1021,hd=1022,Rn=1023,ud=1024,dd=1025,Vs=1026,Zs=1027,fd=1028,Jl=1029,pd=1030,Kl=1031;var Ql=1033,ko=33776,Oo=33777,Ho=33778,Vo=33779,Hc=35840,Vc=35841,Gc=35842,Wc=35843,qc=36196,Xc=37492,Yc=37496,$c=37808,Zc=37809,jc=37810,Jc=37811,Kc=37812,Qc=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,Go=36492,cl=36494,ll=36495,md=36283,hl=36284,ul=36285,dl=36286;var qo=2300,fl=2301,Ja=2302,Kh=2400,Qh=2401,tu=2402;var Bp=3200,Up=3201;var gd=0,zp=1,Li="",ve="srgb",ir="srgb-linear",ma="linear",xe="srgb";var Ms=7680;var eu=519,kp=512,Op=513,Hp=514,xd=515,Vp=516,Gp=517,Wp=518,qp=519,pl=35044;var nu="300 es",ci=2e3,Xo=2001,Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wo=Math.PI/180,ml=180/Math.PI;function Fi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[s&255]+Ke[s>>8&255]+Ke[s>>16&255]+Ke[s>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function an(s,t,e){return Math.max(t,Math.min(e,s))}function Xp(s,t){return(s%t+t)%t}function Ka(s,t,e){return(1-e)*s+e*t}function On(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ye(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Jt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],y=i[1],w=i[4],b=i[7],N=i[2],A=i[5],L=i[8];return r[0]=o*x+a*y+c*N,r[3]=o*g+a*w+c*A,r[6]=o*p+a*b+c*L,r[1]=l*x+h*y+u*N,r[4]=l*g+h*w+u*A,r[7]=l*p+h*b+u*L,r[2]=d*x+f*y+m*N,r[5]=d*g+f*w+m*A,r[8]=d*p+f*b+m*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qa.makeScale(t,e)),this}rotate(t){return this.premultiply(Qa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qa=new ie;function yd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Yo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yp(){let s=Yo("canvas");return s.style.display="block",s}var iu={};function Cr(s){s in iu||(iu[s]=!0,console.warn(s))}function $p(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Zp(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jp(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var he={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?ma:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function li(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Gs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var su=[.64,.33,.3,.6,.15,.06],ru=[.2126,.7152,.0722],ou=[.3127,.329],au=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cu=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[ir]:{primaries:su,whitePoint:ou,transfer:ma,toXYZ:au,fromXYZ:cu,luminanceCoefficients:ru,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:su,whitePoint:ou,transfer:xe,toXYZ:au,fromXYZ:cu,luminanceCoefficients:ru,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}});var ws,gl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ws===void 0&&(ws=Yo("canvas")),ws.width=t.width,ws.height=t.height;let n=ws.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ws}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jp=0,$o=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(tc(i[o].image)):r.push(tc(i[o]))}else r=tc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function tc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?gl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kp=0,xn=class s extends Ui{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=oi,i=oi,r=Hn,o=es,a=Rn,c=hi,l=s.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Fi(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vn:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case Oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vn:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case Oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=rd;xn.DEFAULT_ANISOTROPY=1;var Le=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,b=(f+1)/2,N=(p+1)/2,A=(h+d)/4,L=(u+x)/4,E=(m+g)/4;return w>b&&w>N?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=A/n,r=L/n):b>N?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=A/i,r=E/i):N<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(N),n=L/r,i=E/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends Ui{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new xn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new $o(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zo=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,y=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let N=Math.sqrt(w),A=Math.atan2(N,p*y);g=Math.sin(g*A)/N,a=Math.sin(a*A)/N}let b=a*y;if(c=c*g+d*b,l=l*g+f*b,h=h*g+m*b,u=u*g+x*b,g===1-a){let N=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=N,l*=N,h*=N,u*=N}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ec=new q,lu=new In,is=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),co.subVectors(this.max,_r),Ss.subVectors(t.a,_r),Es.subVectors(t.b,_r),Ts.subVectors(t.c,_r),Ti.subVectors(Es,Ss),Ai.subVectors(Ts,Es),Xi.subVectors(Ss,Ts);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Xi.z,Xi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Xi.z,0,-Xi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Xi.y,Xi.x,0];return!nc(e,Ss,Es,Ts,co)||(e=[1,0,0,0,1,0,0,0,1],!nc(e,Ss,Es,Ts,co))?!1:(lo.crossVectors(Ti,Ai),e=[lo.x,lo.y,lo.z],nc(e,Ss,Es,Ts,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Kn=[new q,new q,new q,new q,new q,new q,new q,new q],Tn=new q,ao=new is,Ss=new q,Es=new q,Ts=new q,Ti=new q,Ai=new q,Xi=new q,_r=new q,co=new q,lo=new q,Yi=new q;function nc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Yi.fromArray(s,r);let a=i.x*Math.abs(Yi.x)+i.y*Math.abs(Yi.y)+i.z*Math.abs(Yi.z),c=t.dot(Yi),l=e.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Qp=new is,br=new q,ic=new q,ss=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(br,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(ic)),this.expandByPoint(br.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new q,sc=new q,ho=new q,Ci=new q,rc=new q,uo=new q,oc=new q,Lr=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){sc.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(sc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ho),a=Ci.dot(this.direction),c=-Ci.dot(ho),l=Ci.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(sc).addScaledVector(ho,d),f}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);let n=Qn.dot(this.direction),i=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,i,r){rc.subVectors(e,t),uo.subVectors(n,t),oc.crossVectors(rc,uo);let o=this.direction.dot(oc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,t);let c=a*this.direction.dot(uo.crossVectors(Ci,uo));if(c<0)return null;let l=a*this.direction.dot(rc.cross(Ci));if(l<0||c+l>o)return null;let h=-a*Ci.dot(oc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,d,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,d,f,m,x,g)}set(t,e,n,i,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tm,t,em)}lookAt(t,e,n){let i=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ri.crossVectors(n,mn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ri.crossVectors(n,mn)),Ri.normalize(),fo.crossVectors(mn,Ri),i[0]=Ri.x,i[4]=fo.x,i[8]=mn.x,i[1]=Ri.y,i[5]=fo.y,i[9]=mn.y,i[2]=Ri.z,i[6]=fo.z,i[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],w=n[7],b=n[11],N=n[15],A=i[0],L=i[4],E=i[8],_=i[12],v=i[1],P=i[5],z=i[9],F=i[13],D=i[2],V=i[6],R=i[10],U=i[14],k=i[3],j=i[7],J=i[11],lt=i[15];return r[0]=o*A+a*v+c*D+l*k,r[4]=o*L+a*P+c*V+l*j,r[8]=o*E+a*z+c*R+l*J,r[12]=o*_+a*F+c*U+l*lt,r[1]=h*A+u*v+d*D+f*k,r[5]=h*L+u*P+d*V+f*j,r[9]=h*E+u*z+d*R+f*J,r[13]=h*_+u*F+d*U+f*lt,r[2]=m*A+x*v+g*D+p*k,r[6]=m*L+x*P+g*V+p*j,r[10]=m*E+x*z+g*R+p*J,r[14]=m*_+x*F+g*U+p*lt,r[3]=y*A+w*v+b*D+N*k,r[7]=y*L+w*P+b*V+N*j,r[11]=y*E+w*z+b*R+N*J,r[15]=y*_+w*F+b*U+N*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+e*c*f-e*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,w=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,b=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,N=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,A=e*y+n*w+i*b+r*N;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/A;return t[0]=y*L,t[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*p-n*d*p)*L,t[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*p+n*c*p)*L,t[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*L,t[4]=w*L,t[5]=(h*g*r-m*d*r+m*i*f-e*g*f-h*i*p+e*d*p)*L,t[6]=(m*c*r-o*g*r-m*i*l+e*g*l+o*i*p-e*c*p)*L,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*f+e*c*f)*L,t[8]=b*L,t[9]=(m*u*r-h*x*r-m*n*f+e*x*f+h*n*p-e*u*p)*L,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*L,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*L,t[12]=N*L,t[13]=(h*x*i-m*u*i+m*n*d-e*x*d-h*n*g+e*u*g)*L,t[14]=(m*a*i-o*x*i-m*n*c+e*x*c+o*n*g-e*a*g)*L,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*L,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=c*l,w=c*h,b=c*u,N=n.x,A=n.y,L=n.z;return i[0]=(1-(x+p))*N,i[1]=(f+b)*N,i[2]=(m-w)*N,i[3]=0,i[4]=(f-b)*A,i[5]=(1-(d+p))*A,i[6]=(g+y)*A,i[7]=0,i[8]=(m+w)*L,i[9]=(g-y)*L,i[10]=(1-(d+x))*L,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=As.set(i[0],i[1],i[2]).length(),o=As.set(i[4],i[5],i[6]).length(),a=As.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],An.copy(this);let l=1/r,h=1/o,u=1/a;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,e.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ci){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,m;if(a===ci)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Xo)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ci){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*l,f=(n+i)*h,m,x;if(a===ci)m=(o+r)*u,x=-2*u;else if(a===Xo)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},As=new q,An=new Ce,tm=new q(0,0,0),em=new q(1,1,1),Ri=new q,fo=new q,mn=new q,hu=new Ce,uu=new In,wn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uu.setFromEuler(this),this.setFromQuaternion(uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var jo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nm=0,du=new q,Cs=new In,ti=new Ce,po=new q,Mr=new q,im=new q,sm=new In,fu=new q(1,0,0),pu=new q(0,1,0),mu=new q(0,0,1),gu={type:"added"},rm={type:"removed"},Rs={type:"childadded",child:null},ac={type:"childremoved",child:null},qe=class s extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new q,e=new wn,n=new In,i=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ie}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(fu,t)}rotateY(t){return this.rotateOnAxis(pu,t)}rotateZ(t){return this.rotateOnAxis(mu,t)}translateOnAxis(t,e){return du.copy(t).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fu,t)}translateY(t){return this.translateOnAxis(pu,t)}translateZ(t){return this.translateOnAxis(mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?po.copy(t):po.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Mr,po,this.up):ti.lookAt(po,Mr,this.up),this.quaternion.setFromRotationMatrix(ti),i&&(ti.extractRotation(i.matrixWorld),Cs.setFromRotationMatrix(ti),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rm),ac.child=t,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,im),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};qe.DEFAULT_UP=new q(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new q,ei=new q,cc=new q,ni=new q,Is=new q,Ps=new q,xu=new q,lc=new q,hc=new q,uc=new q,dc=new Le,fc=new Le,pc=new Le,ri=class s{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Cn.subVectors(t,e),i.cross(Cn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Cn.subVectors(i,e),ei.subVectors(n,e),cc.subVectors(t,e);let o=Cn.dot(Cn),a=Cn.dot(ei),c=Cn.dot(cc),l=ei.dot(ei),h=ei.dot(cc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(o,ni.y),c.addScaledVector(a,ni.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return dc.setScalar(0),fc.setScalar(0),pc.setScalar(0),dc.fromBufferAttribute(t,e),fc.fromBufferAttribute(t,n),pc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(dc,r.x),o.addScaledVector(fc,r.y),o.addScaledVector(pc,r.z),o}static isFrontFacing(t,e,n,i){return Cn.subVectors(n,e),ei.subVectors(t,e),Cn.cross(ei).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Cn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Is.subVectors(i,n),Ps.subVectors(r,n),lc.subVectors(t,n);let c=Is.dot(lc),l=Ps.dot(lc);if(c<=0&&l<=0)return e.copy(n);hc.subVectors(t,i);let h=Is.dot(hc),u=Ps.dot(hc);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Is,o);uc.subVectors(t,r);let f=Is.dot(uc),m=Ps.dot(uc);if(m>=0&&f<=m)return e.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Ps,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return xu.subVectors(r,i),a=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(xu,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Is,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},mo={h:0,s:0,l:0};function mc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=he.workingColorSpace){if(t=Xp(t,1),e=an(e,0,1),n=an(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=mc(o,r,t+1/3),this.g=mc(o,r,t),this.b=mc(o,r,t-1/3)}return he.toWorkingColorSpace(this,i),this}setStyle(t,e=ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){let n=vd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return he.fromWorkingColorSpace(Qe.copy(this),t),Math.round(an(Qe.r*255,0,255))*65536+Math.round(an(Qe.g*255,0,255))*256+Math.round(an(Qe.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Qe.copy(this),e);let n=Qe.r,i=Qe.g,r=Qe.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=ve){he.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,i=Qe.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(mo);let n=Ka(Ii.h,mo.h,e),i=Ka(Ii.s,mo.s,e),r=Ka(Ii.l,mo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Zt;Zt.NAMES=vd;var om=0,Gn=class extends Ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Fi(),this.name="",this.blending=Hs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Ic,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==Bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ic&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pe=class extends Gn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new q,go=new Jt,ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pl&&(t.usage=this.usage),t}};var Jo=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ko=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},am=0,bn=new Ce,gc=new qe,Ls=new q,gn=new is,wr=new is,We=new q,Fe=class s extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yd(t)?Ko:Jo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return gc.lookAt(t),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(gn.min,wr.min),gn.expandByPoint(We),We.addVectors(gn.max,wr.max),gn.expandByPoint(We)):(gn.expandByPoint(wr.min),gn.expandByPoint(wr.max))}gn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)We.fromBufferAttribute(a,l),c&&(Ls.fromBufferAttribute(t,l),We.add(Ls)),i=Math.max(i,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new q,c[E]=new q;let l=new q,h=new q,u=new q,d=new Jt,f=new Jt,m=new Jt,x=new q,g=new q;function p(E,_,v){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,v),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),a[E].add(x),a[_].add(x),a[v].add(x),c[E].add(g),c[_].add(g),c[v].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,_=y.length;E<_;++E){let v=y[E],P=v.start,z=v.count;for(let F=P,D=P+z;F<D;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let w=new q,b=new q,N=new q,A=new q;function L(E){N.fromBufferAttribute(i,E),A.copy(N);let _=a[E];w.copy(_),w.sub(N.multiplyScalar(N.dot(_))).normalize(),b.crossVectors(A,_);let P=b.dot(c[E])<0?-1:1;o.setXYZW(E,w.x,w.y,w.z,P)}for(let E=0,_=y.length;E<_;++E){let v=y[E],P=v.start,z=v.count;for(let F=P,D=P+z;F<D;F+=3)L(t.getX(F+0)),L(t.getX(F+1)),L(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new q,r=new q,o=new q,a=new q,c=new q,l=new q,h=new q,u=new q;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new ze(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yu=new Ce,$i=new Lr,xo=new ss,vu=new q,yo=new q,vo=new q,_o=new q,xc=new q,bo=new q,_u=new q,Mo=new q,jt=class extends qe{constructor(t=new Fe,e=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){bo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(xc.fromBufferAttribute(u,t),o?bo.addScaledVector(xc,h):bo.addScaledVector(xc.sub(e),h))}e.add(bo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(xo.containsPoint($i.origin)===!1&&($i.intersectSphere(xo,vu)===null||$i.origin.distanceToSquared(vu)>(t.far-t.near)**2))&&(yu.copy(r).invert(),$i.copy(t.ray).applyMatrix4(yu),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),w=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,N=w;b<N;b+=3){let A=a.getX(b),L=a.getX(b+1),E=a.getX(b+2);i=wo(this,p,t,n,l,h,u,A,L,E),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),w=a.getX(g+1),b=a.getX(g+2);i=wo(this,o,t,n,l,h,u,y,w,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),w=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,N=w;b<N;b+=3){let A=b,L=b+1,E=b+2;i=wo(this,p,t,n,l,h,u,A,L,E),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,w=g+1,b=g+2;i=wo(this,o,t,n,l,h,u,y,w,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function cm(s,t,e,n,i,r,o,a){let c;if(t.side===un?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Bi,a),c===null)return null;Mo.copy(a),Mo.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Mo);return l<e.near||l>e.far?null:{distance:l,point:Mo.clone(),object:s}}function wo(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,yo),s.getVertexPosition(c,vo),s.getVertexPosition(l,_o);let h=cm(s,t,e,n,yo,vo,_o,_u);if(h){let u=new q;ri.getBarycoord(_u,yo,vo,_o,u),i&&(h.uv=ri.getInterpolatedAttribute(i,a,c,l,u,new Jt)),r&&(h.uv1=ri.getInterpolatedAttribute(r,a,c,l,u,new Jt)),o&&(h.normal=ri.getInterpolatedAttribute(o,a,c,l,u,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new q,materialIndex:0};ri.getNormal(yo,vo,_o,d.normal),h.face=d,h.barycoord=u}return h}var tn=class s extends Fe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function m(x,g,p,y,w,b,N,A,L,E,_){let v=b/L,P=N/E,z=b/2,F=N/2,D=A/2,V=L+1,R=E+1,U=0,k=0,j=new q;for(let J=0;J<R;J++){let lt=J*P-F;for(let tt=0;tt<V;tt++){let It=tt*v-z;j[x]=It*y,j[g]=lt*w,j[p]=D,l.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[p]=A>0?1:-1,h.push(j.x,j.y,j.z),u.push(tt/L),u.push(1-J/E),U+=1}}for(let J=0;J<E;J++)for(let lt=0;lt<L;lt++){let tt=d+lt+V*J,It=d+lt+V*(J+1),K=d+(lt+1)+V*(J+1),ut=d+(lt+1)+V*J;c.push(tt,It,ut),c.push(It,K,ut),k+=6}a.addGroup(f,k,_),f+=k,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function js(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function on(s){let t={};for(let e=0;e<s.length;e++){let n=js(s[e]);for(let i in n)t[i]=n[i]}return t}function lm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function _d(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var hm={clone:js,merge:on},um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends Gn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Qo=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new q,bu=new Jt,Mu=new Jt,Ze=class extends Qo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ml*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,bu,Mu),e.subVectors(Mu,bu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ns=-90,Ds=1,vl=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ze(Ns,Ds,t,e);i.layers=this.layers,this.add(i);let r=new Ze(Ns,Ds,t,e);r.layers=this.layers,this.add(r);let o=new Ze(Ns,Ds,t,e);o.layers=this.layers,this.add(o);let a=new Ze(Ns,Ds,t,e);a.layers=this.layers,this.add(a);let c=new Ze(Ns,Ds,t,e);c.layers=this.layers,this.add(c);let l=new Ze(Ns,Ds,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ta=class extends xn{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Xs,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_l=class extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ta(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new tn(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Ni});r.uniforms.tEquirect.value=e;let o=new jt(i,r),a=e.minFilter;return e.minFilter===es&&(e.minFilter=Hn),new vl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},yc=new q,fm=new q,pm=new ie,si=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=yc.subVectors(n,e).cross(fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(yc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pm.getNormalMatrix(t),i=this.coplanarPoint(yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new ss,So=new q,Nr=class{constructor(t=new si,e=new si,n=new si,i=new si,r=new si,o=new si){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],x=i[10],g=i[11],p=i[12],y=i[13],w=i[14],b=i[15];if(n[0].setComponents(c-r,d-l,g-f,b-p).normalize(),n[1].setComponents(c+r,d+l,g+f,b+p).normalize(),n[2].setComponents(c+o,d+h,g+m,b+y).normalize(),n[3].setComponents(c-o,d-h,g-m,b-y).normalize(),n[4].setComponents(c-a,d-u,g-x,b-w).normalize(),e===ci)n[5].setComponents(c+a,d+u,g+x,b+w).normalize();else if(e===Xo)n[5].setComponents(a,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(So.x=i.normal.x>0?t.max.x:t.min.x,So.y=i.normal.y>0?t.max.y:t.min.y,So.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function mm(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var di=class s extends Fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*d-o;for(let w=0;w<l;w++){let b=w*u-r;m.push(b,-y,0),x.push(0,0,1),g.push(w/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let w=y+l*p,b=y+l*(p+1),N=y+1+l*(p+1),A=y+1+l*p;f.push(w,b,A),f.push(b,N,A)}this.setIndex(f),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mm=`#ifdef USE_AOMAP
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
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,Em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,Om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hm=`vec3 transformedNormal = objectNormal;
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
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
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
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,p0=`struct PhysicalMaterial {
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
}`,m0=`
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z0=`#ifdef USE_NORMALMAP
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
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,Mg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Sg=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Pg=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,zg=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Gg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,$g=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:gm,alphahash_pars_fragment:xm,alphamap_fragment:ym,alphamap_pars_fragment:vm,alphatest_fragment:_m,alphatest_pars_fragment:bm,aomap_fragment:Mm,aomap_pars_fragment:wm,batching_pars_vertex:Sm,batching_vertex:Em,begin_vertex:Tm,beginnormal_vertex:Am,bsdfs:Cm,iridescence_fragment:Rm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Dm,color_fragment:Fm,color_pars_fragment:Bm,color_pars_vertex:Um,color_vertex:zm,common:km,cube_uv_reflection_fragment:Om,defaultnormal_vertex:Hm,displacementmap_pars_vertex:Vm,displacementmap_vertex:Gm,emissivemap_fragment:Wm,emissivemap_pars_fragment:qm,colorspace_fragment:Xm,colorspace_pars_fragment:Ym,envmap_fragment:$m,envmap_common_pars_fragment:Zm,envmap_pars_fragment:jm,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:c0,envmap_vertex:Km,fog_vertex:Qm,fog_pars_vertex:t0,fog_fragment:e0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:o0,lights_pars_begin:a0,lights_toon_fragment:l0,lights_toon_pars_fragment:h0,lights_phong_fragment:u0,lights_phong_pars_fragment:d0,lights_physical_fragment:f0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:x0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:b0,map_fragment:M0,map_pars_fragment:w0,map_particle_fragment:S0,map_particle_pars_fragment:E0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:A0,morphinstance_vertex:C0,morphcolor_vertex:R0,morphnormal_vertex:I0,morphtarget_pars_vertex:P0,morphtarget_vertex:L0,normal_fragment_begin:N0,normal_fragment_maps:D0,normal_pars_fragment:F0,normal_pars_vertex:B0,normal_vertex:U0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:V0,opaque_fragment:G0,packing:W0,premultiplied_alpha_fragment:q0,project_vertex:X0,dithering_fragment:Y0,dithering_pars_fragment:$0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:K0,shadowmap_vertex:Q0,shadowmask_pars_fragment:tg,skinbase_vertex:eg,skinning_pars_vertex:ng,skinning_vertex:ig,skinnormal_vertex:sg,specularmap_fragment:rg,specularmap_pars_fragment:og,tonemapping_fragment:ag,tonemapping_pars_fragment:cg,transmission_fragment:lg,transmission_pars_fragment:hg,uv_pars_fragment:ug,uv_pars_vertex:dg,uv_vertex:fg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:xg,backgroundCube_frag:yg,cube_vert:vg,cube_frag:_g,depth_vert:bg,depth_frag:Mg,distanceRGBA_vert:wg,distanceRGBA_frag:Sg,equirect_vert:Eg,equirect_frag:Tg,linedashed_vert:Ag,linedashed_frag:Cg,meshbasic_vert:Rg,meshbasic_frag:Ig,meshlambert_vert:Pg,meshlambert_frag:Lg,meshmatcap_vert:Ng,meshmatcap_frag:Dg,meshnormal_vert:Fg,meshnormal_frag:Bg,meshphong_vert:Ug,meshphong_frag:zg,meshphysical_vert:kg,meshphysical_frag:Og,meshtoon_vert:Hg,meshtoon_frag:Vg,points_vert:Gg,points_frag:Wg,shadow_vert:qg,shadow_frag:Xg,sprite_vert:Yg,sprite_frag:$g},Dt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},kn={basic:{uniforms:on([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:on([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:on([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:on([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:on([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:on([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:on([Dt.points,Dt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:on([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:on([Dt.common,Dt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:on([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:on([Dt.sprite,Dt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:on([Dt.common,Dt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:on([Dt.lights,Dt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};kn.physical={uniforms:on([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Eo={r:0,b:0,g:0},ji=new wn,Zg=new Ce;function jg(s,t,e,n,i,r,o){let a=new Zt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(y){let w=y.isScene===!0?y.background:null;return w&&w.isTexture&&(w=(y.backgroundBlurriness>0?e:t).get(w)),w}function x(y){let w=!1,b=m(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),w=!0);let N=s.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,w){let b=m(w);b&&(b.isCubeTexture||b.mapping===pa)?(h===void 0&&(h=new jt(new tn(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:js(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ji.copy(w.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(ji)),h.material.toneMapped=he.getTransfer(b.colorSpace)!==xe,(u!==b||d!==b.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new jt(new di(2,2),new Wn({name:"BackgroundMaterial",uniforms:js(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=he.getTransfer(b.colorSpace)!==xe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,w){y.getRGB(Eo,_d(s)),n.buffers.color.setClear(Eo.r,Eo.g,Eo.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),c=w,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g}}function Jg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(v,P,z,F,D){let V=!1,R=u(F,z,P);r!==R&&(r=R,l(r.object)),V=f(v,F,z,D),V&&m(v,F,z,D),D!==null&&t.update(D,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,b(v,P,z,F),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,P,z){let F=z.wireframe===!0,D=n[v.id];D===void 0&&(D={},n[v.id]=D);let V=D[P.id];V===void 0&&(V={},D[P.id]=V);let R=V[F];return R===void 0&&(R=d(c()),V[F]=R),R}function d(v){let P=[],z=[],F=[];for(let D=0;D<e;D++)P[D]=0,z[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:F,object:v,attributes:{},index:null}}function f(v,P,z,F){let D=r.attributes,V=P.attributes,R=0,U=z.getAttributes();for(let k in U)if(U[k].location>=0){let J=D[k],lt=V[k];if(lt===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor)),J===void 0||J.attribute!==lt||lt&&J.data!==lt.data)return!0;R++}return r.attributesNum!==R||r.index!==F}function m(v,P,z,F){let D={},V=P.attributes,R=0,U=z.getAttributes();for(let k in U)if(U[k].location>=0){let J=V[k];J===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(J=v.instanceColor));let lt={};lt.attribute=J,J&&J.data&&(lt.data=J.data),D[k]=lt,R++}r.attributes=D,r.attributesNum=R,r.index=F}function x(){let v=r.newAttributes;for(let P=0,z=v.length;P<z;P++)v[P]=0}function g(v){p(v,0)}function p(v,P){let z=r.newAttributes,F=r.enabledAttributes,D=r.attributeDivisors;z[v]=1,F[v]===0&&(s.enableVertexAttribArray(v),F[v]=1),D[v]!==P&&(s.vertexAttribDivisor(v,P),D[v]=P)}function y(){let v=r.newAttributes,P=r.enabledAttributes;for(let z=0,F=P.length;z<F;z++)P[z]!==v[z]&&(s.disableVertexAttribArray(z),P[z]=0)}function w(v,P,z,F,D,V,R){R===!0?s.vertexAttribIPointer(v,P,z,D,V):s.vertexAttribPointer(v,P,z,F,D,V)}function b(v,P,z,F){x();let D=F.attributes,V=z.getAttributes(),R=P.defaultAttributeValues;for(let U in V){let k=V[U];if(k.location>=0){let j=D[U];if(j===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),j!==void 0){let J=j.normalized,lt=j.itemSize,tt=t.get(j);if(tt===void 0)continue;let It=tt.buffer,K=tt.type,ut=tt.bytesPerElement,wt=K===s.INT||K===s.UNSIGNED_INT||j.gpuType===$l;if(j.isInterleavedBufferAttribute){let yt=j.data,kt=yt.stride,Ot=j.offset;if(yt.isInstancedInterleavedBuffer){for(let Ht=0;Ht<k.locationSize;Ht++)p(k.location+Ht,yt.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ht=0;Ht<k.locationSize;Ht++)g(k.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,It);for(let Ht=0;Ht<k.locationSize;Ht++)w(k.location+Ht,lt/k.locationSize,K,J,kt*ut,(Ot+lt/k.locationSize*Ht)*ut,wt)}else{if(j.isInstancedBufferAttribute){for(let yt=0;yt<k.locationSize;yt++)p(k.location+yt,j.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let yt=0;yt<k.locationSize;yt++)g(k.location+yt);s.bindBuffer(s.ARRAY_BUFFER,It);for(let yt=0;yt<k.locationSize;yt++)w(k.location+yt,lt/k.locationSize,K,J,lt*ut,lt/k.locationSize*yt*ut,wt)}}else if(R!==void 0){let J=R[U];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(k.location,J);break;case 3:s.vertexAttrib3fv(k.location,J);break;case 4:s.vertexAttrib4fv(k.location,J);break;default:s.vertexAttrib1fv(k.location,J)}}}}y()}function N(){E();for(let v in n){let P=n[v];for(let z in P){let F=P[z];for(let D in F)h(F[D].object),delete F[D];delete P[z]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let P=n[v.id];for(let z in P){let F=P[z];for(let D in F)h(F[D].object),delete F[D];delete P[z]}delete n[v.id]}function L(v){for(let P in n){let z=n[P];if(z[v.id]===void 0)continue;let F=z[v.id];for(let D in F)h(F[D].object),delete F[D];delete z[v.id]}}function E(){_(),o=!0,r!==i&&(r=i,l(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:_,dispose:N,releaseStatesOfGeometry:A,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Kg(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Qg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(L){return!(L!==Rn&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let E=L===zr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==hi&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==ai&&!E)}function c(L){if(L==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),N=m>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:N,maxSamples:A}}function tx(s){let t=this,e=null,n=0,i=!1,r=!1,o=new si,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,w=y*4,b=p.clippingState||null;c.value=b,b=h(m,d,w,f);for(let N=0;N!==w;++N)b[N]=e[N];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,b=f;w!==x;++w,b+=4)o.copy(u[w]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function ex(s){let t=new WeakMap;function e(o,a){return a===zc?o.mapping=Xs:a===kc&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===zc||a===kc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _l(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ea=class extends Qo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Os=4,wu=[.125,.215,.35,.446,.526,.582],ts=20,vc=new ea,Su=new Zt,_c=null,bc=0,Mc=0,wc=!1,Ki=(1+Math.sqrt(5))/2,Fs=1/Ki,Eu=[new q(-Ki,Fs,0),new q(Ki,Fs,0),new q(-Fs,0,Ki),new q(Fs,0,Ki),new q(0,Ki,-Fs),new q(0,Ki,Fs),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],na=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){_c=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_c,bc,Mc),this._renderer.xr.enabled=wc,t.scissorTest=!1,To(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_c=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:zr,format:Rn,colorSpace:ir,depthBuffer:!1},i=Tu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nx(r)),this._blurMaterial=ix(r,t,e)}return i}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,vc)}_sceneToCubeUV(t,e,n,i){let a=new Ze(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Su),h.toneMapping=Di,h.autoClear=!1;let f=new Pe({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new jt(new tn,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Su),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let w=this._cubeSize;To(i,y*w,p>2?w:0,w,w),h.setRenderTarget(i),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Xs||t.mapping===Ys;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;To(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,vc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Eu[(i-r-1)%Eu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new jt(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ts-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ts;g>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ts}`);let p=[],y=0;for(let L=0;L<ts;++L){let E=L/x,_=Math.exp(-E*E/2);p.push(_),L===0?y+=_:L<g&&(y+=2*_)}for(let L=0;L<p.length;L++)p[L]=p[L]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=m,d.mipInt.value=w-n;let b=this._sizeLods[i],N=3*b*(i>w-Os?i-w+Os:0),A=4*(this._cubeSize-b);To(e,N,A,3*b,2*b),c.setRenderTarget(e),c.render(u,vc)}};function nx(s){let t=[],e=[],n=[],i=s,r=s-Os+1+wu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Os?c=wu[o-s+Os-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),w=new Float32Array(g*m*f),b=new Float32Array(p*m*f);for(let A=0;A<f;A++){let L=A%3*2/3-1,E=A>2?0:-1,_=[L,E,0,L+2/3,E,0,L+2/3,E+1,0,L,E,0,L+2/3,E+1,0,L,E+1,0];y.set(_,x*m*A),w.set(d,g*m*A);let v=[A,A,A,A,A,A];b.set(v,p*m*A)}let N=new Fe;N.setAttribute("position",new ze(y,x)),N.setAttribute("uv",new ze(w,g)),N.setAttribute("faceIndex",new ze(b,p)),t.push(N),i>Os&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Tu(s,t,e){let n=new ui(s,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function To(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ix(s,t,e){let n=new Float32Array(ts),i=new q(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:th(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Au(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:th(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Cu(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function th(){return`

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
	`}function sx(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===zc||c===kc,h=c===Xs||c===Ys;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new na(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new na(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Cr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ox(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)t.update(d[m],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],s.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let w=0,b=y.length;w<b;w+=3){let N=y[w+0],A=y[w+1],L=y[w+2];d.push(N,A,A,L,L,N)}}else if(m!==void 0){let y=m.array;x=m.version;for(let w=0,b=y.length/3-1;w<b;w+=3){let N=w+0,A=w+1,L=w+2;d.push(N,A,A,L,L,N)}}else return;let g=new(yd(d)?Ko:Jo)(d,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ax(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function lx(s,t,e){let n=new WeakMap,i=new Le;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let _=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let b=a.attributes.position.count*w,N=1;b>t.maxTextureSize&&(N=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*N*4*u),L=new Zo(A,b,N,u);L.type=ai,L.needsUpdate=!0;let E=w*4;for(let v=0;v<u;v++){let P=g[v],z=p[v],F=y[v],D=b*N*4*v;for(let V=0;V<P.count;V++){let R=V*E;f===!0&&(i.fromBufferAttribute(P,V),A[D+R+0]=i.x,A[D+R+1]=i.y,A[D+R+2]=i.z,A[D+R+3]=0),m===!0&&(i.fromBufferAttribute(z,V),A[D+R+4]=i.x,A[D+R+5]=i.y,A[D+R+6]=i.z,A[D+R+7]=0),x===!0&&(i.fromBufferAttribute(F,V),A[D+R+8]=i.x,A[D+R+9]=i.y,A[D+R+10]=i.z,A[D+R+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:L,size:new Jt(b,N)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function hx(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ia=class extends xn{constructor(t,e,n,i,r,o,a,c,l,h=Vs){if(h!==Vs&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vs&&(n=ns),n===void 0&&h===Zs&&(n=$s),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Mn,this.minFilter=c!==void 0?c:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Md=new xn,Ru=new ia(1,1),wd=new Zo,Sd=new yl,Ed=new ta,Iu=[],Pu=[],Lu=new Float32Array(16),Nu=new Float32Array(9),Du=new Float32Array(4);function sr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Iu[i];if(r===void 0&&(r=new Float32Array(i),Iu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Oe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ga(s,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ux(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function dx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),Oe(e,t)}}function fx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),Oe(e,t)}}function px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),Oe(e,t)}}function mx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,n))return;Du.set(n),s.uniformMatrix2fv(this.addr,!1,Du),Oe(e,n)}}function gx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,n))return;Nu.set(n),s.uniformMatrix3fv(this.addr,!1,Nu),Oe(e,n)}}function xx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,n))return;Lu.set(n),s.uniformMatrix4fv(this.addr,!1,Lu),Oe(e,n)}}function yx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function vx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),Oe(e,t)}}function _x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),Oe(e,t)}}function bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),Oe(e,t)}}function Mx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function wx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),Oe(e,t)}}function Sx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),Oe(e,t)}}function Ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),Oe(e,t)}}function Tx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ru.compareFunction=xd,r=Ru):r=Md,e.setTexture2D(t||r,i)}function Ax(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Sd,i)}function Cx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ed,i)}function Rx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||wd,i)}function Ix(s){switch(s){case 5126:return ux;case 35664:return dx;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return xx;case 5124:case 35670:return yx;case 35667:case 35671:return vx;case 35668:case 35672:return _x;case 35669:case 35673:return bx;case 5125:return Mx;case 36294:return wx;case 36295:return Sx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Rx}}function Px(s,t){s.uniform1fv(this.addr,t)}function Lx(s,t){let e=sr(t,this.size,2);s.uniform2fv(this.addr,e)}function Nx(s,t){let e=sr(t,this.size,3);s.uniform3fv(this.addr,e)}function Dx(s,t){let e=sr(t,this.size,4);s.uniform4fv(this.addr,e)}function Fx(s,t){let e=sr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Bx(s,t){let e=sr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ux(s,t){let e=sr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function zx(s,t){s.uniform1iv(this.addr,t)}function kx(s,t){s.uniform2iv(this.addr,t)}function Ox(s,t){s.uniform3iv(this.addr,t)}function Hx(s,t){s.uniform4iv(this.addr,t)}function Vx(s,t){s.uniform1uiv(this.addr,t)}function Gx(s,t){s.uniform2uiv(this.addr,t)}function Wx(s,t){s.uniform3uiv(this.addr,t)}function qx(s,t){s.uniform4uiv(this.addr,t)}function Xx(s,t,e){let n=this.cache,i=t.length,r=ga(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Md,r[o])}function Yx(s,t,e){let n=this.cache,i=t.length,r=ga(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Sd,r[o])}function $x(s,t,e){let n=this.cache,i=t.length,r=ga(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Ed,r[o])}function Zx(s,t,e){let n=this.cache,i=t.length,r=ga(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||wd,r[o])}function jx(s){switch(s){case 5126:return Px;case 35664:return Lx;case 35665:return Nx;case 35666:return Dx;case 35674:return Fx;case 35675:return Bx;case 35676:return Ux;case 5124:case 35670:return zx;case 35667:case 35671:return kx;case 35668:case 35672:return Ox;case 35669:case 35673:return Hx;case 5125:return Vx;case 36294:return Gx;case 36295:return Wx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Zx}}var bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ix(e.type)}},Ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jx(e.type)}},wl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function Fu(s,t){s.seq.push(t),s.map[t.id]=t}function Jx(s,t,e){let n=s.name,i=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),o=Sc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Fu(e,l===void 0?new bl(a,s,t):new Ml(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new wl(a),Fu(e,u)),e=u}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Jx(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Bu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Kx=37297,Qx=0;function ty(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Uu=new ie;function ey(s){he._getMatrix(Uu,he.workingColorSpace,s);let t=`mat3( ${Uu.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case ma:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function zu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+ty(s.getShaderSource(t),o)}else return i}function ny(s,t){let e=ey(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function iy(s,t){let e;switch(t){case Rp:e="Linear";break;case Ip:e="Reinhard";break;case Pp:e="Cineon";break;case Ur:e="ACESFilmic";break;case Np:e="AgX";break;case Dp:e="Neutral";break;case Lp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ao=new q;function sy(){he.getLuminanceCoefficients(Ao);let s=Ao.x.toFixed(4),t=Ao.y.toFixed(4),e=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ry(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function oy(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ay(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Rr(s){return s!==""}function ku(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ou(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(s){return s.replace(cy,hy)}var ly=new Map;function hy(s,t){let e=se[t];if(e===void 0){let n=ly.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sl(e)}var uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hu(s){return s.replace(uy,dy)}function dy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Vu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function fy(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===id?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===cp?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function py(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Xs:case Ys:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function my(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ys:t="ENVMAP_MODE_REFRACTION";break}return t}function gy(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case sd:t="ENVMAP_BLENDING_MULTIPLY";break;case Ap:t="ENVMAP_BLENDING_MIX";break;case Cp:t="ENVMAP_BLENDING_ADD";break}return t}function xy(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function yy(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=fy(e),l=py(e),h=my(e),u=gy(e),d=xy(e),f=ry(e),m=oy(r),x=i.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Rr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Rr).join(`
`),p.length>0&&(p+=`
`)):(g=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),p=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?se.tonemapping_pars_fragment:"",e.toneMapping!==Di?iy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,ny("linearToOutputTexel",e.outputColorSpace),sy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),o=Sl(o),o=ku(o,e),o=Ou(o,e),a=Sl(a),a=ku(a,e),a=Ou(a,e),o=Hu(o),a=Hu(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=y+g+o,b=y+p+a,N=Bu(i,i.VERTEX_SHADER,w),A=Bu(i,i.FRAGMENT_SHADER,b);i.attachShader(x,N),i.attachShader(x,A),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function L(P){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(x).trim(),F=i.getShaderInfoLog(N).trim(),D=i.getShaderInfoLog(A).trim(),V=!0,R=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,N,A);else{let U=zu(i,N,"vertex"),k=zu(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+U+`
`+k)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||D==="")&&(R=!1);R&&(P.diagnostics={runnable:V,programLog:z,vertexShader:{log:F,prefix:g},fragmentShader:{log:D,prefix:p}})}i.deleteShader(N),i.deleteShader(A),E=new Ws(i,x),_=ay(i,x)}let E;this.getUniforms=function(){return E===void 0&&L(this),E};let _;this.getAttributes=function(){return _===void 0&&L(this),_};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(x,Kx)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=A,this}var vy=0,El=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tl(t),e.set(t,n)),n}},Tl=class{constructor(t){this.id=vy++,this.code=t,this.usedTimes=0}};function _y(s,t,e,n,i,r,o){let a=new jo,c=new El,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,v,P,z,F){let D=z.fog,V=F.geometry,R=_.isMeshStandardMaterial?z.environment:null,U=(_.isMeshStandardMaterial?e:t).get(_.envMap||R),k=U&&U.mapping===pa?U.image.height:null,j=m[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let J=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,lt=J!==void 0?J.length:0,tt=0;V.morphAttributes.position!==void 0&&(tt=1),V.morphAttributes.normal!==void 0&&(tt=2),V.morphAttributes.color!==void 0&&(tt=3);let It,K,ut,wt;if(j){let mt=kn[j];It=mt.vertexShader,K=mt.fragmentShader}else It=_.vertexShader,K=_.fragmentShader,c.update(_),ut=c.getVertexShaderID(_),wt=c.getFragmentShaderID(_);let yt=s.getRenderTarget(),kt=s.state.buffers.depth.getReversed(),Ot=F.isInstancedMesh===!0,Ht=F.isBatchedMesh===!0,te=!!_.map,Yt=!!_.matcap,ee=!!U,G=!!_.aoMap,dt=!!_.lightMap,ft=!!_.bumpMap,Rt=!!_.normalMap,rt=!!_.displacementMap,gt=!!_.emissiveMap,_t=!!_.metalnessMap,I=!!_.roughnessMap,S=_.anisotropy>0,W=_.clearcoat>0,ct=_.dispersion>0,ot=_.iridescence>0,et=_.sheen>0,At=_.transmission>0,Et=S&&!!_.anisotropyMap,Tt=W&&!!_.clearcoatMap,Kt=W&&!!_.clearcoatNormalMap,vt=W&&!!_.clearcoatRoughnessMap,$=ot&&!!_.iridescenceMap,at=ot&&!!_.iridescenceThicknessMap,St=et&&!!_.sheenColorMap,st=et&&!!_.sheenRoughnessMap,pt=!!_.specularMap,bt=!!_.specularColorMap,Nt=!!_.specularIntensityMap,T=At&&!!_.transmissionMap,O=At&&!!_.thicknessMap,B=!!_.gradientMap,H=!!_.alphaMap,Z=_.alphaTest>0,Q=!!_.alphaHash,xt=!!_.extensions,Ut=Di;_.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Ut=s.toneMapping);let Mt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:It,fragmentShader:K,defines:_.defines,customVertexShaderID:ut,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Ht,batchingColor:Ht&&F._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&F.instanceColor!==null,instancingMorph:Ot&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:yt===null?s.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:ir,alphaToCoverage:!!_.alphaToCoverage,map:te,matcap:Yt,envMap:ee,envMapMode:ee&&U.mapping,envMapCubeUVHeight:k,aoMap:G,lightMap:dt,bumpMap:ft,normalMap:Rt,displacementMap:d&&rt,emissiveMap:gt,normalMapObjectSpace:Rt&&_.normalMapType===zp,normalMapTangentSpace:Rt&&_.normalMapType===gd,metalnessMap:_t,roughnessMap:I,anisotropy:S,anisotropyMap:Et,clearcoat:W,clearcoatMap:Tt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:vt,dispersion:ct,iridescence:ot,iridescenceMap:$,iridescenceThicknessMap:at,sheen:et,sheenColorMap:St,sheenRoughnessMap:st,specularMap:pt,specularColorMap:bt,specularIntensityMap:Nt,transmission:At,transmissionMap:T,thicknessMap:O,gradientMap:B,opaque:_.transparent===!1&&_.blending===Hs&&_.alphaToCoverage===!1,alphaMap:H,alphaTest:Z,alphaHash:Q,combine:_.combine,mapUv:te&&x(_.map.channel),aoMapUv:G&&x(_.aoMap.channel),lightMapUv:dt&&x(_.lightMap.channel),bumpMapUv:ft&&x(_.bumpMap.channel),normalMapUv:Rt&&x(_.normalMap.channel),displacementMapUv:rt&&x(_.displacementMap.channel),emissiveMapUv:gt&&x(_.emissiveMap.channel),metalnessMapUv:_t&&x(_.metalnessMap.channel),roughnessMapUv:I&&x(_.roughnessMap.channel),anisotropyMapUv:Et&&x(_.anisotropyMap.channel),clearcoatMapUv:Tt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:st&&x(_.sheenRoughnessMap.channel),specularMapUv:pt&&x(_.specularMap.channel),specularColorMapUv:bt&&x(_.specularColorMap.channel),specularIntensityMapUv:Nt&&x(_.specularIntensityMap.channel),transmissionMapUv:T&&x(_.transmissionMap.channel),thicknessMapUv:O&&x(_.thicknessMap.channel),alphaMapUv:H&&x(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Rt||S),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(te||H),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:kt,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:tt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ut,decodeVideoTexture:te&&_.map.isVideoTexture===!0&&he.getTransfer(_.map.colorSpace)===xe,decodeVideoTextureEmissive:gt&&_.emissiveMap.isVideoTexture===!0&&he.getTransfer(_.emissiveMap.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ae,flipSided:_.side===un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:xt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&_.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function p(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)v.push(P),v.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(y(v,_),w(v,_),v.push(s.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function y(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function w(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function b(_){let v=m[_.type],P;if(v){let z=kn[v];P=hm.clone(z.uniforms)}else P=_.uniforms;return P}function N(_,v){let P;for(let z=0,F=h.length;z<F;z++){let D=h[z];if(D.cacheKey===v){P=D,++P.usedTimes;break}}return P===void 0&&(P=new yy(s,v,_,r),h.push(P)),P}function A(_){if(--_.usedTimes===0){let v=h.indexOf(_);h[v]=h[h.length-1],h.pop(),_.destroy()}}function L(_){c.remove(_)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:N,releaseProgram:A,releaseShaderCache:L,programs:h,dispose:E}}function by(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function My(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Gu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Wu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,m,x,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||My),n.length>1&&n.sort(d||Gu),i.length>1&&i.sort(d||Gu)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function wy(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Wu,s.set(n,[o])):i>=r.length?(o=new Wu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Sy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new Zt};break;case"SpotLight":e={position:new q,direction:new q,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new q,halfWidth:new q,halfHeight:new q};break}return s[t.id]=e,e}}}function Ey(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Ty=0;function Ay(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Cy(s){let t=new Sy,e=Ey(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);let i=new q,r=new Ce,o=new Ce;function a(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,w=0,b=0,N=0,A=0,L=0;l.sort(Ay);for(let _=0,v=l.length;_<v;_++){let P=l[_],z=P.color,F=P.intensity,D=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*F,u+=z.g*F,d+=z.b*F;else if(P.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(P.sh.coefficients[R],F);L++}else if(P.isDirectionalLight){let R=t.get(P);if(R.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let U=P.shadow,k=e.get(P);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=R,f++}else if(P.isSpotLight){let R=t.get(P);R.position.setFromMatrixPosition(P.matrixWorld),R.color.copy(z).multiplyScalar(F),R.distance=D,R.coneCos=Math.cos(P.angle),R.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),R.decay=P.decay,n.spot[x]=R;let U=P.shadow;if(P.map&&(n.spotLightMap[N]=P.map,N++,U.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[x]=U.matrix,P.castShadow){let k=e.get(P);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=V,b++}x++}else if(P.isRectAreaLight){let R=t.get(P);R.color.copy(z).multiplyScalar(F),R.halfWidth.set(P.width*.5,0,0),R.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=R,g++}else if(P.isPointLight){let R=t.get(P);if(R.color.copy(P.color).multiplyScalar(P.intensity),R.distance=P.distance,R.decay=P.decay,P.castShadow){let U=P.shadow,k=e.get(P);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,k.shadowCameraNear=U.camera.near,k.shadowCameraFar=U.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=R,m++}else if(P.isHemisphereLight){let R=t.get(P);R.skyColor.copy(P.color).multiplyScalar(F),R.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=R,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==w||E.numSpotShadows!==b||E.numSpotMaps!==N||E.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+N-A,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=L,E.directionalLength=f,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=w,E.numSpotShadows=b,E.numSpotMaps=N,E.numLightProbes=L,n.version=Ty++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let w=l[p];if(w.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),u++}else if(w.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),f++}else if(w.isRectAreaLight){let b=n.rectArea[m];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function qu(s){let t=new Cy(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ry(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new qu(s),t.set(i,[a])):r>=o.length?(a=new qu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Al=class extends Gn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cl=class extends Gn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Py=`uniform sampler2D shadow_pass;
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
}`;function Ly(s,t,e){let n=new Nr,i=new Jt,r=new Jt,o=new Le,a=new Al({depthPacking:Up}),c=new Cl,l={},h=e.maxTextureSize,u={[Bi]:un,[un]:Bi,[Ae]:Ae},d=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Iy,fragmentShader:Py}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Fe;m.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=id;let p=this.type;this.render=function(A,L,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let _=s.getRenderTarget(),v=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Ni),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=p!==ii&&this.type===ii,D=p===ii&&this.type!==ii;for(let V=0,R=A.length;V<R;V++){let U=A[V],k=U.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let j=k.getFrameExtents();if(i.multiply(j),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/j.x),i.x=r.x*j.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/j.y),i.y=r.y*j.y,k.mapSize.y=r.y)),k.map===null||F===!0||D===!0){let lt=this.type!==ii?{minFilter:Mn,magFilter:Mn}:{};k.map!==null&&k.map.dispose(),k.map=new ui(i.x,i.y,lt),k.map.texture.name=U.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let J=k.getViewportCount();for(let lt=0;lt<J;lt++){let tt=k.getViewport(lt);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),z.viewport(o),k.updateMatrices(U,lt),n=k.getFrustum(),b(L,E,k.camera,U,this.type)}k.isPointLightShadow!==!0&&this.type===ii&&y(k,E),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(_,v,P)};function y(A,L){let E=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ui(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(L,null,E,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(L,null,E,f,x,null)}function w(A,L,E,_){let v=null,P=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)v=P;else if(v=E.isPointLight===!0?c:a,s.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let z=v.uuid,F=L.uuid,D=l[z];D===void 0&&(D={},l[z]=D);let V=D[F];V===void 0&&(V=v.clone(),D[F]=V,L.addEventListener("dispose",N)),v=V}if(v.visible=L.visible,v.wireframe=L.wireframe,_===ii?v.side=L.shadowSide!==null?L.shadowSide:L.side:v.side=L.shadowSide!==null?L.shadowSide:u[L.side],v.alphaMap=L.alphaMap,v.alphaTest=L.alphaTest,v.map=L.map,v.clipShadows=L.clipShadows,v.clippingPlanes=L.clippingPlanes,v.clipIntersection=L.clipIntersection,v.displacementMap=L.displacementMap,v.displacementScale=L.displacementScale,v.displacementBias=L.displacementBias,v.wireframeLinewidth=L.wireframeLinewidth,v.linewidth=L.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let z=s.properties.get(v);z.light=E}return v}function b(A,L,E,_,v){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===ii)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let F=t.update(A),D=A.material;if(Array.isArray(D)){let V=F.groups;for(let R=0,U=V.length;R<U;R++){let k=V[R],j=D[k.materialIndex];if(j&&j.visible){let J=w(A,j,_,v);A.onBeforeShadow(s,A,L,E,F,J,k),s.renderBufferDirect(E,null,F,J,A,k),A.onAfterShadow(s,A,L,E,F,J,k)}}}else if(D.visible){let V=w(A,D,_,v);A.onBeforeShadow(s,A,L,E,F,V,null),s.renderBufferDirect(E,null,F,V,A,null),A.onAfterShadow(s,A,L,E,F,V,null)}}let z=A.children;for(let F=0,D=z.length;F<D;F++)b(z[F],L,E,_,v)}function N(A){A.target.removeEventListener("dispose",N);for(let E in l){let _=l[E],v=A.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var Ny={[Pc]:Lc,[Nc]:Bc,[Dc]:Uc,[qs]:Fc,[Lc]:Pc,[Bc]:Nc,[Uc]:Dc,[Fc]:qs};function Dy(s,t){function e(){let T=!1,O=new Le,B=null,H=new Le(0,0,0,0);return{setMask:function(Z){B!==Z&&!T&&(s.colorMask(Z,Z,Z,Z),B=Z)},setLocked:function(Z){T=Z},setClear:function(Z,Q,xt,Ut,Mt){Mt===!0&&(Z*=Ut,Q*=Ut,xt*=Ut),O.set(Z,Q,xt,Ut),H.equals(O)===!1&&(s.clearColor(Z,Q,xt,Ut),H.copy(O))},reset:function(){T=!1,B=null,H.set(-1,0,0,0)}}}function n(){let T=!1,O=!1,B=null,H=null,Z=null;return{setReversed:function(Q){if(O!==Q){let xt=t.get("EXT_clip_control");O?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT);let Ut=Z;Z=null,this.setClear(Ut)}O=Q},getReversed:function(){return O},setTest:function(Q){Q?yt(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(Q){B!==Q&&!T&&(s.depthMask(Q),B=Q)},setFunc:function(Q){if(O&&(Q=Ny[Q]),H!==Q){switch(Q){case Pc:s.depthFunc(s.NEVER);break;case Lc:s.depthFunc(s.ALWAYS);break;case Nc:s.depthFunc(s.LESS);break;case qs:s.depthFunc(s.LEQUAL);break;case Dc:s.depthFunc(s.EQUAL);break;case Fc:s.depthFunc(s.GEQUAL);break;case Bc:s.depthFunc(s.GREATER);break;case Uc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}H=Q}},setLocked:function(Q){T=Q},setClear:function(Q){Z!==Q&&(O&&(Q=1-Q),s.clearDepth(Q),Z=Q)},reset:function(){T=!1,B=null,H=null,Z=null,O=!1}}}function i(){let T=!1,O=null,B=null,H=null,Z=null,Q=null,xt=null,Ut=null,Mt=null;return{setTest:function(mt){T||(mt?yt(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(mt){O!==mt&&!T&&(s.stencilMask(mt),O=mt)},setFunc:function(mt,Lt,Pt){(B!==mt||H!==Lt||Z!==Pt)&&(s.stencilFunc(mt,Lt,Pt),B=mt,H=Lt,Z=Pt)},setOp:function(mt,Lt,Pt){(Q!==mt||xt!==Lt||Ut!==Pt)&&(s.stencilOp(mt,Lt,Pt),Q=mt,xt=Lt,Ut=Pt)},setLocked:function(mt){T=mt},setClear:function(mt){Mt!==mt&&(s.clearStencil(mt),Mt=mt)},reset:function(){T=!1,O=null,B=null,H=null,Z=null,Q=null,xt=null,Ut=null,Mt=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,w=null,b=null,N=null,A=null,L=new Zt(0,0,0),E=0,_=!1,v=null,P=null,z=null,F=null,D=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,U=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(k)[1]),R=U>=1):k.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),R=U>=2);let j=null,J={},lt=s.getParameter(s.SCISSOR_BOX),tt=s.getParameter(s.VIEWPORT),It=new Le().fromArray(lt),K=new Le().fromArray(tt);function ut(T,O,B,H){let Z=new Uint8Array(4),Q=s.createTexture();s.bindTexture(T,Q),s.texParameteri(T,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(T,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let xt=0;xt<B;xt++)T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY?s.texImage3D(O,0,s.RGBA,1,1,H,0,s.RGBA,s.UNSIGNED_BYTE,Z):s.texImage2D(O+xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Z);return Q}let wt={};wt[s.TEXTURE_2D]=ut(s.TEXTURE_2D,s.TEXTURE_2D,1),wt[s.TEXTURE_CUBE_MAP]=ut(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[s.TEXTURE_2D_ARRAY]=ut(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),wt[s.TEXTURE_3D]=ut(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(s.DEPTH_TEST),o.setFunc(qs),ft(!1),Rt(Zh),yt(s.CULL_FACE),G(Ni);function yt(T){h[T]!==!0&&(s.enable(T),h[T]=!0)}function kt(T){h[T]!==!1&&(s.disable(T),h[T]=!1)}function Ot(T,O){return u[T]!==O?(s.bindFramebuffer(T,O),u[T]=O,T===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=O),T===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=O),!0):!1}function Ht(T,O){let B=f,H=!1;if(T){B=d.get(O),B===void 0&&(B=[],d.set(O,B));let Z=T.textures;if(B.length!==Z.length||B[0]!==s.COLOR_ATTACHMENT0){for(let Q=0,xt=Z.length;Q<xt;Q++)B[Q]=s.COLOR_ATTACHMENT0+Q;B.length=Z.length,H=!0}}else B[0]!==s.BACK&&(B[0]=s.BACK,H=!0);H&&s.drawBuffers(B)}function te(T){return m!==T?(s.useProgram(T),m=T,!0):!1}let Yt={[Qi]:s.FUNC_ADD,[hp]:s.FUNC_SUBTRACT,[up]:s.FUNC_REVERSE_SUBTRACT};Yt[dp]=s.MIN,Yt[fp]=s.MAX;let ee={[pp]:s.ZERO,[mp]:s.ONE,[gp]:s.SRC_COLOR,[Rc]:s.SRC_ALPHA,[Mp]:s.SRC_ALPHA_SATURATE,[_p]:s.DST_COLOR,[yp]:s.DST_ALPHA,[xp]:s.ONE_MINUS_SRC_COLOR,[Ic]:s.ONE_MINUS_SRC_ALPHA,[bp]:s.ONE_MINUS_DST_COLOR,[vp]:s.ONE_MINUS_DST_ALPHA,[wp]:s.CONSTANT_COLOR,[Sp]:s.ONE_MINUS_CONSTANT_COLOR,[Ep]:s.CONSTANT_ALPHA,[Tp]:s.ONE_MINUS_CONSTANT_ALPHA};function G(T,O,B,H,Z,Q,xt,Ut,Mt,mt){if(T===Ni){x===!0&&(kt(s.BLEND),x=!1);return}if(x===!1&&(yt(s.BLEND),x=!0),T!==lp){if(T!==g||mt!==_){if((p!==Qi||b!==Qi)&&(s.blendEquation(s.FUNC_ADD),p=Qi,b=Qi),mt)switch(T){case Hs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case De:s.blendFunc(s.ONE,s.ONE);break;case jh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case Hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case De:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case jh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}y=null,w=null,N=null,A=null,L.set(0,0,0),E=0,g=T,_=mt}return}Z=Z||O,Q=Q||B,xt=xt||H,(O!==p||Z!==b)&&(s.blendEquationSeparate(Yt[O],Yt[Z]),p=O,b=Z),(B!==y||H!==w||Q!==N||xt!==A)&&(s.blendFuncSeparate(ee[B],ee[H],ee[Q],ee[xt]),y=B,w=H,N=Q,A=xt),(Ut.equals(L)===!1||Mt!==E)&&(s.blendColor(Ut.r,Ut.g,Ut.b,Mt),L.copy(Ut),E=Mt),g=T,_=!1}function dt(T,O){T.side===Ae?kt(s.CULL_FACE):yt(s.CULL_FACE);let B=T.side===un;O&&(B=!B),ft(B),T.blending===Hs&&T.transparent===!1?G(Ni):G(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),r.setMask(T.colorWrite);let H=T.stencilWrite;a.setTest(H),H&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),gt(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?yt(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ft(T){v!==T&&(T?s.frontFace(s.CW):s.frontFace(s.CCW),v=T)}function Rt(T){T!==op?(yt(s.CULL_FACE),T!==P&&(T===Zh?s.cullFace(s.BACK):T===ap?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),P=T}function rt(T){T!==z&&(R&&s.lineWidth(T),z=T)}function gt(T,O,B){T?(yt(s.POLYGON_OFFSET_FILL),(F!==O||D!==B)&&(s.polygonOffset(O,B),F=O,D=B)):kt(s.POLYGON_OFFSET_FILL)}function _t(T){T?yt(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function I(T){T===void 0&&(T=s.TEXTURE0+V-1),j!==T&&(s.activeTexture(T),j=T)}function S(T,O,B){B===void 0&&(j===null?B=s.TEXTURE0+V-1:B=j);let H=J[B];H===void 0&&(H={type:void 0,texture:void 0},J[B]=H),(H.type!==T||H.texture!==O)&&(j!==B&&(s.activeTexture(B),j=B),s.bindTexture(T,O||wt[T]),H.type=T,H.texture=O)}function W(){let T=J[j];T!==void 0&&T.type!==void 0&&(s.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function ct(){try{s.compressedTexImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ot(){try{s.compressedTexImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function et(){try{s.texSubImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function At(){try{s.texSubImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Et(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Tt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Kt(){try{s.texStorage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function vt(){try{s.texStorage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function $(){try{s.texImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function at(){try{s.texImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function St(T){It.equals(T)===!1&&(s.scissor(T.x,T.y,T.z,T.w),It.copy(T))}function st(T){K.equals(T)===!1&&(s.viewport(T.x,T.y,T.z,T.w),K.copy(T))}function pt(T,O){let B=l.get(O);B===void 0&&(B=new WeakMap,l.set(O,B));let H=B.get(T);H===void 0&&(H=s.getUniformBlockIndex(O,T.name),B.set(T,H))}function bt(T,O){let H=l.get(O).get(T);c.get(O)!==H&&(s.uniformBlockBinding(O,H,T.__bindingPointIndex),c.set(O,H))}function Nt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},j=null,J={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,w=null,b=null,N=null,A=null,L=new Zt(0,0,0),E=0,_=!1,v=null,P=null,z=null,F=null,D=null,It.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:kt,bindFramebuffer:Ot,drawBuffers:Ht,useProgram:te,setBlending:G,setMaterial:dt,setFlipSided:ft,setCullFace:Rt,setLineWidth:rt,setPolygonOffset:gt,setScissorTest:_t,activeTexture:I,bindTexture:S,unbindTexture:W,compressedTexImage2D:ct,compressedTexImage3D:ot,texImage2D:$,texImage3D:at,updateUBOMapping:pt,uniformBlockBinding:bt,texStorage2D:Kt,texStorage3D:vt,texSubImage2D:et,texSubImage3D:At,compressedTexSubImage2D:Et,compressedTexSubImage3D:Tt,scissor:St,viewport:st,reset:Nt}}function Xu(s,t,e,n){let i=Fy(n);switch(e){case ld:return s*t;case ud:return s*t;case dd:return s*t*2;case fd:return s*t/i.components*i.byteLength;case Jl:return s*t/i.components*i.byteLength;case pd:return s*t*2/i.components*i.byteLength;case Kl:return s*t*2/i.components*i.byteLength;case hd:return s*t*3/i.components*i.byteLength;case Rn:return s*t*4/i.components*i.byteLength;case Ql:return s*t*4/i.components*i.byteLength;case ko:case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Vo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vc:case Wc:return Math.max(s,16)*Math.max(t,8)/4;case Hc:case Gc:return Math.max(s,8)*Math.max(t,8)/2;case qc:case Xc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case jc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Go:case cl:case ll:return Math.ceil(s/4)*Math.ceil(t/4)*16;case md:case hl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ul:case dl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fy(s){switch(s){case hi:case od:return{byteLength:1,components:1};case Pr:case ad:case zr:return{byteLength:2,components:1};case Zl:case jl:return{byteLength:2,components:4};case ns:case $l:case ai:return{byteLength:4,components:1};case cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function By(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Jt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,S){return f?new OffscreenCanvas(I,S):Yo("canvas")}function x(I,S,W){let ct=1,ot=_t(I);if((ot.width>W||ot.height>W)&&(ct=W/Math.max(ot.width,ot.height)),ct<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let et=Math.floor(ct*ot.width),At=Math.floor(ct*ot.height);u===void 0&&(u=m(et,At));let Et=S?m(et,At):u;return Et.width=et,Et.height=At,Et.getContext("2d").drawImage(I,0,0,et,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+et+"x"+At+")."),Et}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(I,S,W,ct,ot=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let et=S;if(S===s.RED&&(W===s.FLOAT&&(et=s.R32F),W===s.HALF_FLOAT&&(et=s.R16F),W===s.UNSIGNED_BYTE&&(et=s.R8)),S===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(et=s.R8UI),W===s.UNSIGNED_SHORT&&(et=s.R16UI),W===s.UNSIGNED_INT&&(et=s.R32UI),W===s.BYTE&&(et=s.R8I),W===s.SHORT&&(et=s.R16I),W===s.INT&&(et=s.R32I)),S===s.RG&&(W===s.FLOAT&&(et=s.RG32F),W===s.HALF_FLOAT&&(et=s.RG16F),W===s.UNSIGNED_BYTE&&(et=s.RG8)),S===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(et=s.RG8UI),W===s.UNSIGNED_SHORT&&(et=s.RG16UI),W===s.UNSIGNED_INT&&(et=s.RG32UI),W===s.BYTE&&(et=s.RG8I),W===s.SHORT&&(et=s.RG16I),W===s.INT&&(et=s.RG32I)),S===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(et=s.RGB8UI),W===s.UNSIGNED_SHORT&&(et=s.RGB16UI),W===s.UNSIGNED_INT&&(et=s.RGB32UI),W===s.BYTE&&(et=s.RGB8I),W===s.SHORT&&(et=s.RGB16I),W===s.INT&&(et=s.RGB32I)),S===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),W===s.UNSIGNED_INT&&(et=s.RGBA32UI),W===s.BYTE&&(et=s.RGBA8I),W===s.SHORT&&(et=s.RGBA16I),W===s.INT&&(et=s.RGBA32I)),S===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),S===s.RGBA){let At=ot?ma:he.getTransfer(ct);W===s.FLOAT&&(et=s.RGBA32F),W===s.HALF_FLOAT&&(et=s.RGBA16F),W===s.UNSIGNED_BYTE&&(et=At===xe?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function b(I,S){let W;return I?S===null||S===ns||S===$s?W=s.DEPTH24_STENCIL8:S===ai?W=s.DEPTH32F_STENCIL8:S===Pr&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ns||S===$s?W=s.DEPTH_COMPONENT24:S===ai?W=s.DEPTH_COMPONENT32F:S===Pr&&(W=s.DEPTH_COMPONENT16),W}function N(I,S){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mn&&I.minFilter!==Hn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function A(I){let S=I.target;S.removeEventListener("dispose",A),E(S),S.isVideoTexture&&h.delete(S)}function L(I){let S=I.target;S.removeEventListener("dispose",L),v(S)}function E(I){let S=n.get(I);if(S.__webglInit===void 0)return;let W=I.source,ct=d.get(W);if(ct){let ot=ct[S.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&_(I),Object.keys(ct).length===0&&d.delete(W)}n.remove(I)}function _(I){let S=n.get(I);s.deleteTexture(S.__webglTexture);let W=I.source,ct=d.get(W);delete ct[S.__cacheKey],o.memory.textures--}function v(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(S.__webglFramebuffer[ct]))for(let ot=0;ot<S.__webglFramebuffer[ct].length;ot++)s.deleteFramebuffer(S.__webglFramebuffer[ct][ot]);else s.deleteFramebuffer(S.__webglFramebuffer[ct]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[ct])}else{if(Array.isArray(S.__webglFramebuffer))for(let ct=0;ct<S.__webglFramebuffer.length;ct++)s.deleteFramebuffer(S.__webglFramebuffer[ct]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ct=0;ct<S.__webglColorRenderbuffer.length;ct++)S.__webglColorRenderbuffer[ct]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[ct]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let W=I.textures;for(let ct=0,ot=W.length;ct<ot;ct++){let et=n.get(W[ct]);et.__webglTexture&&(s.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(W[ct])}n.remove(I)}let P=0;function z(){P=0}function F(){let I=P;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),P+=1,I}function D(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function V(I,S){let W=n.get(I);if(I.isVideoTexture&&rt(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){let ct=I.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,I,S);return}}e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+S)}function R(I,S){let W=n.get(I);if(I.version>0&&W.__version!==I.version){K(W,I,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+S)}function U(I,S){let W=n.get(I);if(I.version>0&&W.__version!==I.version){K(W,I,S);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+S)}function k(I,S){let W=n.get(I);if(I.version>0&&W.__version!==I.version){ut(W,I,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+S)}let j={[Vn]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[Oc]:s.MIRRORED_REPEAT},J={[Mn]:s.NEAREST,[Fp]:s.NEAREST_MIPMAP_NEAREST,[oo]:s.NEAREST_MIPMAP_LINEAR,[Hn]:s.LINEAR,[ja]:s.LINEAR_MIPMAP_NEAREST,[es]:s.LINEAR_MIPMAP_LINEAR},lt={[kp]:s.NEVER,[qp]:s.ALWAYS,[Op]:s.LESS,[xd]:s.LEQUAL,[Hp]:s.EQUAL,[Wp]:s.GEQUAL,[Vp]:s.GREATER,[Gp]:s.NOTEQUAL};function tt(I,S){if(S.type===ai&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Hn||S.magFilter===ja||S.magFilter===oo||S.magFilter===es||S.minFilter===Hn||S.minFilter===ja||S.minFilter===oo||S.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,j[S.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,j[S.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,j[S.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,J[S.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,J[S.minFilter]),S.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,lt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Mn||S.minFilter!==oo&&S.minFilter!==es||S.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function It(I,S){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",A));let ct=S.source,ot=d.get(ct);ot===void 0&&(ot={},d.set(ct,ot));let et=D(S);if(et!==I.__cacheKey){ot[et]===void 0&&(ot[et]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ot[et].usedTimes++;let At=ot[I.__cacheKey];At!==void 0&&(ot[I.__cacheKey].usedTimes--,At.usedTimes===0&&_(S)),I.__cacheKey=et,I.__webglTexture=ot[et].texture}return W}function K(I,S,W){let ct=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ct=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ct=s.TEXTURE_3D);let ot=It(I,S),et=S.source;e.bindTexture(ct,I.__webglTexture,s.TEXTURE0+W);let At=n.get(et);if(et.version!==At.__version||ot===!0){e.activeTexture(s.TEXTURE0+W);let Et=he.getPrimaries(he.workingColorSpace),Tt=S.colorSpace===Li?null:he.getPrimaries(S.colorSpace),Kt=S.colorSpace===Li||Et===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let vt=x(S.image,!1,i.maxTextureSize);vt=gt(S,vt);let $=r.convert(S.format,S.colorSpace),at=r.convert(S.type),St=w(S.internalFormat,$,at,S.colorSpace,S.isVideoTexture);tt(ct,S);let st,pt=S.mipmaps,bt=S.isVideoTexture!==!0,Nt=At.__version===void 0||ot===!0,T=et.dataReady,O=N(S,vt);if(S.isDepthTexture)St=b(S.format===Zs,S.type),Nt&&(bt?e.texStorage2D(s.TEXTURE_2D,1,St,vt.width,vt.height):e.texImage2D(s.TEXTURE_2D,0,St,vt.width,vt.height,0,$,at,null));else if(S.isDataTexture)if(pt.length>0){bt&&Nt&&e.texStorage2D(s.TEXTURE_2D,O,St,pt[0].width,pt[0].height);for(let B=0,H=pt.length;B<H;B++)st=pt[B],bt?T&&e.texSubImage2D(s.TEXTURE_2D,B,0,0,st.width,st.height,$,at,st.data):e.texImage2D(s.TEXTURE_2D,B,St,st.width,st.height,0,$,at,st.data);S.generateMipmaps=!1}else bt?(Nt&&e.texStorage2D(s.TEXTURE_2D,O,St,vt.width,vt.height),T&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt.width,vt.height,$,at,vt.data)):e.texImage2D(s.TEXTURE_2D,0,St,vt.width,vt.height,0,$,at,vt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){bt&&Nt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,O,St,pt[0].width,pt[0].height,vt.depth);for(let B=0,H=pt.length;B<H;B++)if(st=pt[B],S.format!==Rn)if($!==null)if(bt){if(T)if(S.layerUpdates.size>0){let Z=Xu(st.width,st.height,S.format,S.type);for(let Q of S.layerUpdates){let xt=st.data.subarray(Q*Z/st.data.BYTES_PER_ELEMENT,(Q+1)*Z/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,Q,st.width,st.height,1,$,xt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,0,st.width,st.height,vt.depth,$,st.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,B,St,st.width,st.height,vt.depth,0,st.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?T&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,0,st.width,st.height,vt.depth,$,at,st.data):e.texImage3D(s.TEXTURE_2D_ARRAY,B,St,st.width,st.height,vt.depth,0,$,at,st.data)}else{bt&&Nt&&e.texStorage2D(s.TEXTURE_2D,O,St,pt[0].width,pt[0].height);for(let B=0,H=pt.length;B<H;B++)st=pt[B],S.format!==Rn?$!==null?bt?T&&e.compressedTexSubImage2D(s.TEXTURE_2D,B,0,0,st.width,st.height,$,st.data):e.compressedTexImage2D(s.TEXTURE_2D,B,St,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?T&&e.texSubImage2D(s.TEXTURE_2D,B,0,0,st.width,st.height,$,at,st.data):e.texImage2D(s.TEXTURE_2D,B,St,st.width,st.height,0,$,at,st.data)}else if(S.isDataArrayTexture)if(bt){if(Nt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,O,St,vt.width,vt.height,vt.depth),T)if(S.layerUpdates.size>0){let B=Xu(vt.width,vt.height,S.format,S.type);for(let H of S.layerUpdates){let Z=vt.data.subarray(H*B/vt.data.BYTES_PER_ELEMENT,(H+1)*B/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,H,vt.width,vt.height,1,$,at,Z)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,$,at,vt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,St,vt.width,vt.height,vt.depth,0,$,at,vt.data);else if(S.isData3DTexture)bt?(Nt&&e.texStorage3D(s.TEXTURE_3D,O,St,vt.width,vt.height,vt.depth),T&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,$,at,vt.data)):e.texImage3D(s.TEXTURE_3D,0,St,vt.width,vt.height,vt.depth,0,$,at,vt.data);else if(S.isFramebufferTexture){if(Nt)if(bt)e.texStorage2D(s.TEXTURE_2D,O,St,vt.width,vt.height);else{let B=vt.width,H=vt.height;for(let Z=0;Z<O;Z++)e.texImage2D(s.TEXTURE_2D,Z,St,B,H,0,$,at,null),B>>=1,H>>=1}}else if(pt.length>0){if(bt&&Nt){let B=_t(pt[0]);e.texStorage2D(s.TEXTURE_2D,O,St,B.width,B.height)}for(let B=0,H=pt.length;B<H;B++)st=pt[B],bt?T&&e.texSubImage2D(s.TEXTURE_2D,B,0,0,$,at,st):e.texImage2D(s.TEXTURE_2D,B,St,$,at,st);S.generateMipmaps=!1}else if(bt){if(Nt){let B=_t(vt);e.texStorage2D(s.TEXTURE_2D,O,St,B.width,B.height)}T&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,$,at,vt)}else e.texImage2D(s.TEXTURE_2D,0,St,$,at,vt);g(S)&&p(ct),At.__version=et.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ut(I,S,W){if(S.image.length!==6)return;let ct=It(I,S),ot=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+W);let et=n.get(ot);if(ot.version!==et.__version||ct===!0){e.activeTexture(s.TEXTURE0+W);let At=he.getPrimaries(he.workingColorSpace),Et=S.colorSpace===Li?null:he.getPrimaries(S.colorSpace),Tt=S.colorSpace===Li||At===Et?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Kt=S.isCompressedTexture||S.image[0].isCompressedTexture,vt=S.image[0]&&S.image[0].isDataTexture,$=[];for(let H=0;H<6;H++)!Kt&&!vt?$[H]=x(S.image[H],!0,i.maxCubemapSize):$[H]=vt?S.image[H].image:S.image[H],$[H]=gt(S,$[H]);let at=$[0],St=r.convert(S.format,S.colorSpace),st=r.convert(S.type),pt=w(S.internalFormat,St,st,S.colorSpace),bt=S.isVideoTexture!==!0,Nt=et.__version===void 0||ct===!0,T=ot.dataReady,O=N(S,at);tt(s.TEXTURE_CUBE_MAP,S);let B;if(Kt){bt&&Nt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,O,pt,at.width,at.height);for(let H=0;H<6;H++){B=$[H].mipmaps;for(let Z=0;Z<B.length;Z++){let Q=B[Z];S.format!==Rn?St!==null?bt?T&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+H,Z,0,0,Q.width,Q.height,St,Q.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+H,Z,pt,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?T&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+H,Z,0,0,Q.width,Q.height,St,st,Q.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+H,Z,pt,Q.width,Q.height,0,St,st,Q.data)}}}else{if(B=S.mipmaps,bt&&Nt){B.length>0&&O++;let H=_t($[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,O,pt,H.width,H.height)}for(let H=0;H<6;H++)if(vt){bt?T&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,$[H].width,$[H].height,St,st,$[H].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,pt,$[H].width,$[H].height,0,St,st,$[H].data);for(let Z=0;Z<B.length;Z++){let xt=B[Z].image[H].image;bt?T&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+H,Z+1,0,0,xt.width,xt.height,St,st,xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+H,Z+1,pt,xt.width,xt.height,0,St,st,xt.data)}}else{bt?T&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,St,st,$[H]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,pt,St,st,$[H]);for(let Z=0;Z<B.length;Z++){let Q=B[Z];bt?T&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+H,Z+1,0,0,St,st,Q.image[H]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+H,Z+1,pt,St,st,Q.image[H])}}}g(S)&&p(s.TEXTURE_CUBE_MAP),et.__version=ot.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function wt(I,S,W,ct,ot,et){let At=r.convert(W.format,W.colorSpace),Et=r.convert(W.type),Tt=w(W.internalFormat,At,Et,W.colorSpace),Kt=n.get(S),vt=n.get(W);if(vt.__renderTarget=S,!Kt.__hasExternalTextures){let $=Math.max(1,S.width>>et),at=Math.max(1,S.height>>et);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,et,Tt,$,at,S.depth,0,At,Et,null):e.texImage2D(ot,et,Tt,$,at,0,At,Et,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),Rt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,ot,vt.__webglTexture,0,ft(S)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ct,ot,vt.__webglTexture,et),e.bindFramebuffer(s.FRAMEBUFFER,null)}function yt(I,S,W){if(s.bindRenderbuffer(s.RENDERBUFFER,I),S.depthBuffer){let ct=S.depthTexture,ot=ct&&ct.isDepthTexture?ct.type:null,et=b(S.stencilBuffer,ot),At=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=ft(S);Rt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et,et,S.width,S.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,et,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,et,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,I)}else{let ct=S.textures;for(let ot=0;ot<ct.length;ot++){let et=ct[ot],At=r.convert(et.format,et.colorSpace),Et=r.convert(et.type),Tt=w(et.internalFormat,At,Et,et.colorSpace),Kt=ft(S);W&&Rt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,Tt,S.width,S.height):Rt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Kt,Tt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function kt(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=n.get(S.depthTexture);ct.__renderTarget=S,(!ct.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let ot=ct.__webglTexture,et=ft(S);if(S.depthTexture.format===Vs)Rt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ot,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ot,0);else if(S.depthTexture.format===Zs)Rt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ot,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Ot(I){let S=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let ct=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ct){let ot=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ct.removeEventListener("dispose",ot)};ct.addEventListener("dispose",ot),S.__depthDisposeCallback=ot}S.__boundDepthTexture=ct}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");kt(S.__webglFramebuffer,I)}else if(W){S.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ct]),S.__webglDepthbuffer[ct]===void 0)S.__webglDepthbuffer[ct]=s.createRenderbuffer(),yt(S.__webglDepthbuffer[ct],I,!1);else{let ot=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer[ct];s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,et)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),yt(S.__webglDepthbuffer,I,!1);else{let ct=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,ot)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ht(I,S,W){let ct=n.get(I);S!==void 0&&wt(ct.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Ot(I)}function te(I){let S=I.texture,W=n.get(I),ct=n.get(S);I.addEventListener("dispose",L);let ot=I.textures,et=I.isWebGLCubeRenderTarget===!0,At=ot.length>1;if(At||(ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture()),ct.__version=S.version,o.memory.textures++),et){W.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[Et]=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)W.__webglFramebuffer[Et][Tt]=s.createFramebuffer()}else W.__webglFramebuffer[Et]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let Et=0;Et<S.mipmaps.length;Et++)W.__webglFramebuffer[Et]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(At)for(let Et=0,Tt=ot.length;Et<Tt;Et++){let Kt=n.get(ot[Et]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&Rt(I)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Et=0;Et<ot.length;Et++){let Tt=ot[Et];W.__webglColorRenderbuffer[Et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[Et]);let Kt=r.convert(Tt.format,Tt.colorSpace),vt=r.convert(Tt.type),$=w(Tt.internalFormat,Kt,vt,Tt.colorSpace,I.isXRRenderTarget===!0),at=ft(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,at,$,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,W.__webglColorRenderbuffer[Et])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),yt(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(et){e.bindTexture(s.TEXTURE_CUBE_MAP,ct.__webglTexture),tt(s.TEXTURE_CUBE_MAP,S);for(let Et=0;Et<6;Et++)if(S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)wt(W.__webglFramebuffer[Et][Tt],I,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Tt);else wt(W.__webglFramebuffer[Et],I,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);g(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let Et=0,Tt=ot.length;Et<Tt;Et++){let Kt=ot[Et],vt=n.get(Kt);e.bindTexture(s.TEXTURE_2D,vt.__webglTexture),tt(s.TEXTURE_2D,Kt),wt(W.__webglFramebuffer,I,Kt,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,0),g(Kt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let Et=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Et=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Et,ct.__webglTexture),tt(Et,S),S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)wt(W.__webglFramebuffer[Tt],I,S,s.COLOR_ATTACHMENT0,Et,Tt);else wt(W.__webglFramebuffer,I,S,s.COLOR_ATTACHMENT0,Et,0);g(S)&&p(Et),e.unbindTexture()}I.depthBuffer&&Ot(I)}function Yt(I){let S=I.textures;for(let W=0,ct=S.length;W<ct;W++){let ot=S[W];if(g(ot)){let et=y(I),At=n.get(ot).__webglTexture;e.bindTexture(et,At),p(et),e.unbindTexture()}}}let ee=[],G=[];function dt(I){if(I.samples>0){if(Rt(I)===!1){let S=I.textures,W=I.width,ct=I.height,ot=s.COLOR_BUFFER_BIT,et=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(I),Et=S.length>1;if(Et)for(let Tt=0;Tt<S.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<S.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),Et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let Kt=n.get(S[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Kt,0)}s.blitFramebuffer(0,0,W,ct,0,0,W,ct,ot,s.NEAREST),c===!0&&(ee.length=0,G.length=0,ee.push(s.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ee.push(et),G.push(et),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,G)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Et)for(let Tt=0;Tt<S.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let Kt=n.get(S[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,Kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let S=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function ft(I){return Math.min(i.maxSamples,I.samples)}function Rt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function rt(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function gt(I,S){let W=I.colorSpace,ct=I.format,ot=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==ir&&W!==Li&&(he.getTransfer(W)===xe?(ct!==Rn||ot!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function _t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=V,this.setTexture2DArray=R,this.setTexture3D=U,this.setTextureCube=k,this.rebindTextures=Ht,this.setupRenderTarget=te,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Rt}function Uy(s,t){function e(n,i=Li){let r,o=he.getTransfer(i);if(n===hi)return s.UNSIGNED_BYTE;if(n===Zl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===cd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return s.BYTE;if(n===ad)return s.SHORT;if(n===Pr)return s.UNSIGNED_SHORT;if(n===$l)return s.INT;if(n===ns)return s.UNSIGNED_INT;if(n===ai)return s.FLOAT;if(n===zr)return s.HALF_FLOAT;if(n===ld)return s.ALPHA;if(n===hd)return s.RGB;if(n===Rn)return s.RGBA;if(n===ud)return s.LUMINANCE;if(n===dd)return s.LUMINANCE_ALPHA;if(n===Vs)return s.DEPTH_COMPONENT;if(n===Zs)return s.DEPTH_STENCIL;if(n===fd)return s.RED;if(n===Jl)return s.RED_INTEGER;if(n===pd)return s.RG;if(n===Kl)return s.RG_INTEGER;if(n===Ql)return s.RGBA_INTEGER;if(n===ko||n===Oo||n===Ho||n===Vo)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Vc||n===Gc||n===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qc||n===Xc||n===Yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qc||n===Xc)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$c||n===Zc||n===jc||n===Jc||n===Kc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$c)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===cl||n===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===md||n===hl||n===ul||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Rl=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},je=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},zy={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zy)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oy=`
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

}`,Il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new xn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Wn({vertexShader:ky,fragmentShader:Oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pl=class extends Ui{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=new Il,g=e.getContextAttributes(),p=null,y=null,w=[],b=[],N=new Jt,A=null,L=new Ze;L.viewport=new Le;let E=new Ze;E.viewport=new Le;let _=[L,E],v=new Rl,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ut=w[K];return ut===void 0&&(ut=new Ir,w[K]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(K){let ut=w[K];return ut===void 0&&(ut=new Ir,w[K]=ut),ut.getGripSpace()},this.getHand=function(K){let ut=w[K];return ut===void 0&&(ut=new Ir,w[K]=ut),ut.getHandSpace()};function F(K){let ut=b.indexOf(K.inputSource);if(ut===-1)return;let wt=w[ut];wt!==void 0&&(wt.update(K.inputSource,K.frame,l||o),wt.dispatchEvent({type:K.type,data:K.inputSource}))}function D(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",V);for(let K=0;K<w.length;K++){let ut=b[K];ut!==null&&(b[K]=null,w[K].disconnect(ut))}P=null,z=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,y=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",D),i.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(N),i.renderState.layers===void 0){let ut={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,ut),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ui(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ut=null,wt=null,yt=null;g.depth&&(yt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=g.stencil?Zs:Vs,wt=g.stencil?$s:ns);let kt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(kt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ui(d.textureWidth,d.textureHeight,{format:Rn,type:hi,depthTexture:new ia(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),It.setContext(i),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(K){for(let ut=0;ut<K.removed.length;ut++){let wt=K.removed[ut],yt=b.indexOf(wt);yt>=0&&(b[yt]=null,w[yt].disconnect(wt))}for(let ut=0;ut<K.added.length;ut++){let wt=K.added[ut],yt=b.indexOf(wt);if(yt===-1){for(let Ot=0;Ot<w.length;Ot++)if(Ot>=b.length){b.push(wt),yt=Ot;break}else if(b[Ot]===null){b[Ot]=wt,yt=Ot;break}if(yt===-1)break}let kt=w[yt];kt&&kt.connect(wt)}}let R=new q,U=new q;function k(K,ut,wt){R.setFromMatrixPosition(ut.matrixWorld),U.setFromMatrixPosition(wt.matrixWorld);let yt=R.distanceTo(U),kt=ut.projectionMatrix.elements,Ot=wt.projectionMatrix.elements,Ht=kt[14]/(kt[10]-1),te=kt[14]/(kt[10]+1),Yt=(kt[9]+1)/kt[5],ee=(kt[9]-1)/kt[5],G=(kt[8]-1)/kt[0],dt=(Ot[8]+1)/Ot[0],ft=Ht*G,Rt=Ht*dt,rt=yt/(-G+dt),gt=rt*-G;if(ut.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(gt),K.translateZ(rt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),kt[10]===-1)K.projectionMatrix.copy(ut.projectionMatrix),K.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let _t=Ht+rt,I=te+rt,S=ft-gt,W=Rt+(yt-gt),ct=Yt*te/I*_t,ot=ee*te/I*_t;K.projectionMatrix.makePerspective(S,W,ct,ot,_t,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function j(K,ut){ut===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ut.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ut=K.near,wt=K.far;x.texture!==null&&(x.depthNear>0&&(ut=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),v.near=E.near=L.near=ut,v.far=E.far=L.far=wt,(P!==v.near||z!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),P=v.near,z=v.far),L.layers.mask=K.layers.mask|2,E.layers.mask=K.layers.mask|4,v.layers.mask=L.layers.mask|E.layers.mask;let yt=K.parent,kt=v.cameras;j(v,yt);for(let Ot=0;Ot<kt.length;Ot++)j(kt[Ot],yt);kt.length===2?k(v,L,E):v.projectionMatrix.copy(L.projectionMatrix),J(K,v,yt)};function J(K,ut,wt){wt===null?K.matrix.copy(ut.matrixWorld):(K.matrix.copy(wt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ut.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ut.projectionMatrix),K.projectionMatrixInverse.copy(ut.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ml*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let lt=null;function tt(K,ut){if(h=ut.getViewerPose(l||o),m=ut,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let yt=!1;wt.length!==v.cameras.length&&(v.cameras.length=0,yt=!0);for(let Ot=0;Ot<wt.length;Ot++){let Ht=wt[Ot],te=null;if(f!==null)te=f.getViewport(Ht);else{let ee=u.getViewSubImage(d,Ht);te=ee.viewport,Ot===0&&(t.setRenderTargetTextures(y,ee.colorTexture,d.ignoreDepthValues?void 0:ee.depthStencilTexture),t.setRenderTarget(y))}let Yt=_[Ot];Yt===void 0&&(Yt=new Ze,Yt.layers.enable(Ot),Yt.viewport=new Le,_[Ot]=Yt),Yt.matrix.fromArray(Ht.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Ht.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(te.x,te.y,te.width,te.height),Ot===0&&(v.matrix.copy(Yt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),yt===!0&&v.cameras.push(Yt)}let kt=i.enabledFeatures;if(kt&&kt.includes("depth-sensing")){let Ot=u.getDepthInformation(wt[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,i.renderState)}}for(let wt=0;wt<w.length;wt++){let yt=b[wt],kt=w[wt];yt!==null&&kt!==void 0&&kt.update(yt,ut,l||o)}lt&&lt(K,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),m=null}let It=new bd;It.setAnimationLoop(tt),this.setAnimationLoop=function(K){lt=K},this.dispose=function(){}}},Ji=new wn,Hy=new Ce;function Vy(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,_d(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,w,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,w):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),w=y.envMap,b=y.envMapRotation;w&&(g.envMap.value=w,Ji.copy(b),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),g.envMapRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(Ji)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Gy(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,w){let b=w.program;n.uniformBlockBinding(y,b)}function l(y,w){let b=i[y.id];b===void 0&&(m(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",g));let N=w.program;n.updateUBOMapping(y,N);let A=t.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function h(y){let w=u();y.__bindingPointIndex=w;let b=s.createBuffer(),N=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,N,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,b),b}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let w=i[y.id],b=y.uniforms,N=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let A=0,L=b.length;A<L;A++){let E=Array.isArray(b[A])?b[A]:[b[A]];for(let _=0,v=E.length;_<v;_++){let P=E[_];if(f(P,A,_,N)===!0){let z=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],D=0;for(let V=0;V<F.length;V++){let R=F[V],U=x(R);typeof R=="number"||typeof R=="boolean"?(P.__data[0]=R,s.bufferSubData(s.UNIFORM_BUFFER,z+D,P.__data)):R.isMatrix3?(P.__data[0]=R.elements[0],P.__data[1]=R.elements[1],P.__data[2]=R.elements[2],P.__data[3]=0,P.__data[4]=R.elements[3],P.__data[5]=R.elements[4],P.__data[6]=R.elements[5],P.__data[7]=0,P.__data[8]=R.elements[6],P.__data[9]=R.elements[7],P.__data[10]=R.elements[8],P.__data[11]=0):(R.toArray(P.__data,D),D+=U.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,w,b,N){let A=y.value,L=w+"_"+b;if(N[L]===void 0)return typeof A=="number"||typeof A=="boolean"?N[L]=A:N[L]=A.clone(),!0;{let E=N[L];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return N[L]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function m(y){let w=y.uniforms,b=0,N=16;for(let L=0,E=w.length;L<E;L++){let _=Array.isArray(w[L])?w[L]:[w[L]];for(let v=0,P=_.length;v<P;v++){let z=_[v],F=Array.isArray(z.value)?z.value:[z.value];for(let D=0,V=F.length;D<V;D++){let R=F[D],U=x(R),k=b%N,j=k%U.boundary,J=k+j;b+=j,J!==0&&N-J<U.storage&&(b+=N-J),z.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=b,b+=U.storage}}}let A=b%N;return A>0&&(b+=N-A),y.__size=b,y.__cache={},this}function x(y){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function g(y){let w=y.target;w.removeEventListener("dispose",g);let b=o.indexOf(w.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Js=class{constructor(t={}){let{canvas:e=Yp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=Di,this.toneMappingExposure=1;let b=this,N=!1,A=0,L=0,E=null,_=-1,v=null,P=new Le,z=new Le,F=null,D=new Zt(0),V=0,R=e.width,U=e.height,k=1,j=null,J=null,lt=new Le(0,0,R,U),tt=new Le(0,0,R,U),It=!1,K=new Nr,ut=!1,wt=!1,yt=new Ce,kt=new Ce,Ot=new q,Ht=new Le,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function ee(){return E===null?k:1}let G=n;function dt(C,X){return e.getContext(C,X)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yl}`),e.addEventListener("webglcontextlost",H,!1),e.addEventListener("webglcontextrestored",Z,!1),e.addEventListener("webglcontextcreationerror",Q,!1),G===null){let X="webgl2";if(G=dt(X,C),G===null)throw dt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ft,Rt,rt,gt,_t,I,S,W,ct,ot,et,At,Et,Tt,Kt,vt,$,at,St,st,pt,bt,Nt,T;function O(){ft=new rx(G),ft.init(),bt=new Uy(G,ft),Rt=new Qg(G,ft,t,bt),rt=new Dy(G,ft),Rt.reverseDepthBuffer&&d&&rt.buffers.depth.setReversed(!0),gt=new cx(G),_t=new by,I=new By(G,ft,rt,_t,Rt,bt,gt),S=new ex(b),W=new sx(b),ct=new mm(G),Nt=new Jg(G,ct),ot=new ox(G,ct,gt,Nt),et=new hx(G,ot,ct,gt),St=new lx(G,Rt,I),vt=new tx(_t),At=new _y(b,S,W,ft,Rt,Nt,vt),Et=new Vy(b,_t),Tt=new wy,Kt=new Ry(ft),at=new jg(b,S,W,rt,et,f,c),$=new Ly(b,et,Rt),T=new Gy(G,gt,Rt,rt),st=new Kg(G,ft,gt),pt=new ax(G,ft,gt),gt.programs=At.programs,b.capabilities=Rt,b.extensions=ft,b.properties=_t,b.renderLists=Tt,b.shadowMap=$,b.state=rt,b.info=gt}O();let B=new Pl(b,G);this.xr=B,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=ft.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ft.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(R,U,!1))},this.getSize=function(C){return C.set(R,U)},this.setSize=function(C,X,nt=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=C,U=X,e.width=Math.floor(C*k),e.height=Math.floor(X*k),nt===!0&&(e.style.width=C+"px",e.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(R*k,U*k).floor()},this.setDrawingBufferSize=function(C,X,nt){R=C,U=X,k=nt,e.width=Math.floor(C*nt),e.height=Math.floor(X*nt),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(lt)},this.setViewport=function(C,X,nt,it){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,X,nt,it),rt.viewport(P.copy(lt).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(tt)},this.setScissor=function(C,X,nt,it){C.isVector4?tt.set(C.x,C.y,C.z,C.w):tt.set(C,X,nt,it),rt.scissor(z.copy(tt).multiplyScalar(k).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(C){rt.setScissorTest(It=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(C=!0,X=!0,nt=!0){let it=0;if(C){let Y=!1;if(E!==null){let Ct=E.texture.format;Y=Ct===Ql||Ct===Kl||Ct===Jl}if(Y){let Ct=E.texture.type,zt=Ct===hi||Ct===ns||Ct===Pr||Ct===$s||Ct===Zl||Ct===jl,Vt=at.getClearColor(),Gt=at.getClearAlpha(),Qt=Vt.r,ne=Vt.g,Wt=Vt.b;zt?(m[0]=Qt,m[1]=ne,m[2]=Wt,m[3]=Gt,G.clearBufferuiv(G.COLOR,0,m)):(x[0]=Qt,x[1]=ne,x[2]=Wt,x[3]=Gt,G.clearBufferiv(G.COLOR,0,x))}else it|=G.COLOR_BUFFER_BIT}X&&(it|=G.DEPTH_BUFFER_BIT),nt&&(it|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",H,!1),e.removeEventListener("webglcontextrestored",Z,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),Tt.dispose(),Kt.dispose(),_t.dispose(),S.dispose(),W.dispose(),et.dispose(),Nt.dispose(),T.dispose(),At.dispose(),B.dispose(),B.removeEventListener("sessionstart",$t),B.removeEventListener("sessionend",oe),ce.stop()};function H(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let C=gt.autoReset,X=$.enabled,nt=$.autoUpdate,it=$.needsUpdate,Y=$.type;O(),gt.autoReset=C,$.enabled=X,$.autoUpdate=nt,$.needsUpdate=it,$.type=Y}function Q(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function xt(C){let X=C.target;X.removeEventListener("dispose",xt),Ut(X)}function Ut(C){Mt(C),_t.remove(C)}function Mt(C){let X=_t.get(C).programs;X!==void 0&&(X.forEach(function(nt){At.releaseProgram(nt)}),C.isShaderMaterial&&At.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,nt,it,Y,Ct){X===null&&(X=te);let zt=Y.isMesh&&Y.matrixWorld.determinant()<0,Vt=Za(C,X,nt,it,Y);rt.setMaterial(it,zt);let Gt=nt.index,Qt=1;if(it.wireframe===!0){if(Gt=ot.getWireframeAttribute(nt),Gt===void 0)return;Qt=2}let ne=nt.drawRange,Wt=nt.attributes.position,de=ne.start*Qt,_e=(ne.start+ne.count)*Qt;Ct!==null&&(de=Math.max(de,Ct.start*Qt),_e=Math.min(_e,(Ct.start+Ct.count)*Qt)),Gt!==null?(de=Math.max(de,0),_e=Math.min(_e,Gt.count)):Wt!=null&&(de=Math.max(de,0),_e=Math.min(_e,Wt.count));let Me=_e-de;if(Me<0||Me===1/0)return;Nt.setup(Y,it,Vt,nt,Gt);let hn,fe=st;if(Gt!==null&&(hn=ct.get(Gt),fe=pt,fe.setIndex(hn)),Y.isMesh)it.wireframe===!0?(rt.setLineWidth(it.wireframeLinewidth*ee()),fe.setMode(G.LINES)):fe.setMode(G.TRIANGLES);else if(Y.isLine){let qt=it.linewidth;qt===void 0&&(qt=1),rt.setLineWidth(qt*ee()),Y.isLineSegments?fe.setMode(G.LINES):Y.isLineLoop?fe.setMode(G.LINE_LOOP):fe.setMode(G.LINE_STRIP)}else Y.isPoints?fe.setMode(G.POINTS):Y.isSprite&&fe.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)fe.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))fe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let qt=Y._multiDrawStarts,Jn=Y._multiDrawCounts,pe=Y._multiDrawCount,En=Gt?ct.get(Gt).bytesPerElement:1,bs=_t.get(it).currentProgram.getUniforms();for(let pn=0;pn<pe;pn++)bs.setValue(G,"_gl_DrawID",pn),fe.render(qt[pn]/En,Jn[pn])}else if(Y.isInstancedMesh)fe.renderInstances(de,Me,Y.count);else if(nt.isInstancedBufferGeometry){let qt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Jn=Math.min(nt.instanceCount,qt);fe.renderInstances(de,Me,Jn)}else fe.render(de,Me)};function mt(C,X,nt){C.transparent===!0&&C.side===Ae&&C.forceSinglePass===!1?(C.side=un,C.needsUpdate=!0,vn(C,X,nt),C.side=Bi,C.needsUpdate=!0,vn(C,X,nt),C.side=Ae):vn(C,X,nt)}this.compile=function(C,X,nt=null){nt===null&&(nt=C),p=Kt.get(nt),p.init(X),w.push(p),nt.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),C!==nt&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let it=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ct=Y.material;if(Ct)if(Array.isArray(Ct))for(let zt=0;zt<Ct.length;zt++){let Vt=Ct[zt];mt(Vt,nt,Y),it.add(Vt)}else mt(Ct,nt,Y),it.add(Ct)}),w.pop(),p=null,it},this.compileAsync=function(C,X,nt=null){let it=this.compile(C,X,nt);return new Promise(Y=>{function Ct(){if(it.forEach(function(zt){_t.get(zt).currentProgram.isReady()&&it.delete(zt)}),it.size===0){Y(C);return}setTimeout(Ct,10)}ft.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Lt=null;function Pt(C){Lt&&Lt(C)}function $t(){ce.stop()}function oe(){ce.start()}let ce=new bd;ce.setAnimationLoop(Pt),typeof self<"u"&&ce.setContext(self),this.setAnimationLoop=function(C){Lt=C,B.setAnimationLoop(C),C===null?ce.stop():ce.start()},B.addEventListener("sessionstart",$t),B.addEventListener("sessionend",oe),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(X),X=B.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,X,E),p=Kt.get(C,w.length),p.init(X),w.push(p),kt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),K.setFromProjectionMatrix(kt),wt=this.localClippingEnabled,ut=vt.init(this.clippingPlanes,wt),g=Tt.get(C,y.length),g.init(),y.push(g),B.enabled===!0&&B.isPresenting===!0){let Ct=b.xr.getDepthSensingMesh();Ct!==null&&Ne(Ct,X,-1/0,b.sortObjects)}Ne(C,X,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(j,J),Yt=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,Yt&&at.addToRenderList(g,C),this.info.render.frame++,ut===!0&&vt.beginShadows();let nt=p.state.shadowsArray;$.render(nt,C,X),ut===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=g.opaque,Y=g.transmissive;if(p.setupLights(),X.isArrayCamera){let Ct=X.cameras;if(Y.length>0)for(let zt=0,Vt=Ct.length;zt<Vt;zt++){let Gt=Ct[zt];$e(it,Y,C,Gt)}Yt&&at.render(C);for(let zt=0,Vt=Ct.length;zt<Vt;zt++){let Gt=Ct[zt];Ye(g,C,Gt,Gt.viewport)}}else Y.length>0&&$e(it,Y,C,X),Yt&&at.render(C),Ye(g,C,X);E!==null&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(b,C,X),Nt.resetDefaultState(),_=-1,v=null,w.pop(),w.length>0?(p=w[w.length-1],ut===!0&&vt.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Ne(C,X,nt,it){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){it&&Ht.setFromMatrixPosition(C.matrixWorld).applyMatrix4(kt);let zt=et.update(C),Vt=C.material;Vt.visible&&g.push(C,zt,Vt,nt,Ht.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){let zt=et.update(C),Vt=C.material;if(it&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ht.copy(C.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Ht.copy(zt.boundingSphere.center)),Ht.applyMatrix4(C.matrixWorld).applyMatrix4(kt)),Array.isArray(Vt)){let Gt=zt.groups;for(let Qt=0,ne=Gt.length;Qt<ne;Qt++){let Wt=Gt[Qt],de=Vt[Wt.materialIndex];de&&de.visible&&g.push(C,zt,de,nt,Ht.z,Wt)}}else Vt.visible&&g.push(C,zt,Vt,nt,Ht.z,null)}}let Ct=C.children;for(let zt=0,Vt=Ct.length;zt<Vt;zt++)Ne(Ct[zt],X,nt,it)}function Ye(C,X,nt,it){let Y=C.opaque,Ct=C.transmissive,zt=C.transparent;p.setupLightsView(nt),ut===!0&&vt.setGlobalState(b.clippingPlanes,nt),it&&rt.viewport(P.copy(it)),Y.length>0&&sn(Y,X,nt),Ct.length>0&&sn(Ct,X,nt),zt.length>0&&sn(zt,X,nt),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function $e(C,X,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new ui(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?zr:hi,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let Ct=p.state.transmissionRenderTarget[it.id],zt=it.viewport||P;Ct.setSize(zt.z,zt.w);let Vt=b.getRenderTarget();b.setRenderTarget(Ct),b.getClearColor(D),V=b.getClearAlpha(),V<1&&b.setClearColor(16777215,.5),b.clear(),Yt&&at.render(nt);let Gt=b.toneMapping;b.toneMapping=Di;let Qt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),ut===!0&&vt.setGlobalState(b.clippingPlanes,it),sn(C,nt,it),I.updateMultisampleRenderTarget(Ct),I.updateRenderTargetMipmap(Ct),ft.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Wt=0,de=X.length;Wt<de;Wt++){let _e=X[Wt],Me=_e.object,hn=_e.geometry,fe=_e.material,qt=_e.group;if(fe.side===Ae&&Me.layers.test(it.layers)){let Jn=fe.side;fe.side=un,fe.needsUpdate=!0,fn(Me,nt,it,hn,fe,qt),fe.side=Jn,fe.needsUpdate=!0,ne=!0}}ne===!0&&(I.updateMultisampleRenderTarget(Ct),I.updateRenderTargetMipmap(Ct))}b.setRenderTarget(Vt),b.setClearColor(D,V),Qt!==void 0&&(it.viewport=Qt),b.toneMapping=Gt}function sn(C,X,nt){let it=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,Ct=C.length;Y<Ct;Y++){let zt=C[Y],Vt=zt.object,Gt=zt.geometry,Qt=it===null?zt.material:it,ne=zt.group;Vt.layers.test(nt.layers)&&fn(Vt,X,nt,Gt,Qt,ne)}}function fn(C,X,nt,it,Y,Ct){C.onBeforeRender(b,X,nt,it,Y,Ct),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(b,X,nt,it,C,Ct),Y.transparent===!0&&Y.side===Ae&&Y.forceSinglePass===!1?(Y.side=un,Y.needsUpdate=!0,b.renderBufferDirect(nt,X,it,Y,C,Ct),Y.side=Bi,Y.needsUpdate=!0,b.renderBufferDirect(nt,X,it,Y,C,Ct),Y.side=Ae):b.renderBufferDirect(nt,X,it,Y,C,Ct),C.onAfterRender(b,X,nt,it,Y,Ct)}function vn(C,X,nt){X.isScene!==!0&&(X=te);let it=_t.get(C),Y=p.state.lights,Ct=p.state.shadowsArray,zt=Y.state.version,Vt=At.getParameters(C,Y.state,Ct,X,nt),Gt=At.getProgramCacheKey(Vt),Qt=it.programs;it.environment=C.isMeshStandardMaterial?X.environment:null,it.fog=X.fog,it.envMap=(C.isMeshStandardMaterial?W:S).get(C.envMap||it.environment),it.envMapRotation=it.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Qt===void 0&&(C.addEventListener("dispose",xt),Qt=new Map,it.programs=Qt);let ne=Qt.get(Gt);if(ne!==void 0){if(it.currentProgram===ne&&it.lightsStateVersion===zt)return ro(C,Vt),ne}else Vt.uniforms=At.getUniforms(C),C.onBeforeCompile(Vt,b),ne=At.acquireProgram(Vt,Gt),Qt.set(Gt,ne),it.uniforms=Vt.uniforms;let Wt=it.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Wt.clippingPlanes=vt.uniform),ro(C,Vt),it.needsLights=ip(C),it.lightsStateVersion=zt,it.needsLights&&(Wt.ambientLightColor.value=Y.state.ambient,Wt.lightProbe.value=Y.state.probe,Wt.directionalLights.value=Y.state.directional,Wt.directionalLightShadows.value=Y.state.directionalShadow,Wt.spotLights.value=Y.state.spot,Wt.spotLightShadows.value=Y.state.spotShadow,Wt.rectAreaLights.value=Y.state.rectArea,Wt.ltc_1.value=Y.state.rectAreaLTC1,Wt.ltc_2.value=Y.state.rectAreaLTC2,Wt.pointLights.value=Y.state.point,Wt.pointLightShadows.value=Y.state.pointShadow,Wt.hemisphereLights.value=Y.state.hemi,Wt.directionalShadowMap.value=Y.state.directionalShadowMap,Wt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Wt.spotShadowMap.value=Y.state.spotShadowMap,Wt.spotLightMatrix.value=Y.state.spotLightMatrix,Wt.spotLightMap.value=Y.state.spotLightMap,Wt.pointShadowMap.value=Y.state.pointShadowMap,Wt.pointShadowMatrix.value=Y.state.pointShadowMatrix),it.currentProgram=ne,it.uniformsList=null,ne}function qi(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=Ws.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function ro(C,X){let nt=_t.get(C);nt.outputColorSpace=X.outputColorSpace,nt.batching=X.batching,nt.batchingColor=X.batchingColor,nt.instancing=X.instancing,nt.instancingColor=X.instancingColor,nt.instancingMorph=X.instancingMorph,nt.skinning=X.skinning,nt.morphTargets=X.morphTargets,nt.morphNormals=X.morphNormals,nt.morphColors=X.morphColors,nt.morphTargetsCount=X.morphTargetsCount,nt.numClippingPlanes=X.numClippingPlanes,nt.numIntersection=X.numClipIntersection,nt.vertexAlphas=X.vertexAlphas,nt.vertexTangents=X.vertexTangents,nt.toneMapping=X.toneMapping}function Za(C,X,nt,it,Y){X.isScene!==!0&&(X=te),I.resetTextureUnits();let Ct=X.fog,zt=it.isMeshStandardMaterial?X.environment:null,Vt=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ir,Gt=(it.isMeshStandardMaterial?W:S).get(it.envMap||zt),Qt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ne=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Wt=!!nt.morphAttributes.position,de=!!nt.morphAttributes.normal,_e=!!nt.morphAttributes.color,Me=Di;it.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Me=b.toneMapping);let hn=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,fe=hn!==void 0?hn.length:0,qt=_t.get(it),Jn=p.state.lights;if(ut===!0&&(wt===!0||C!==v)){let _n=C===v&&it.id===_;vt.setState(it,C,_n)}let pe=!1;it.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Jn.state.version||qt.outputColorSpace!==Vt||Y.isBatchedMesh&&qt.batching===!1||!Y.isBatchedMesh&&qt.batching===!0||Y.isBatchedMesh&&qt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&qt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&qt.instancing===!1||!Y.isInstancedMesh&&qt.instancing===!0||Y.isSkinnedMesh&&qt.skinning===!1||!Y.isSkinnedMesh&&qt.skinning===!0||Y.isInstancedMesh&&qt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&qt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&qt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&qt.instancingMorph===!1&&Y.morphTexture!==null||qt.envMap!==Gt||it.fog===!0&&qt.fog!==Ct||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==vt.numPlanes||qt.numIntersection!==vt.numIntersection)||qt.vertexAlphas!==Qt||qt.vertexTangents!==ne||qt.morphTargets!==Wt||qt.morphNormals!==de||qt.morphColors!==_e||qt.toneMapping!==Me||qt.morphTargetsCount!==fe)&&(pe=!0):(pe=!0,qt.__version=it.version);let En=qt.currentProgram;pe===!0&&(En=vn(it,X,Y));let bs=!1,pn=!1,yr=!1,we=En.getUniforms(),zn=qt.uniforms;if(rt.useProgram(En.program)&&(bs=!0,pn=!0,yr=!0),it.id!==_&&(_=it.id,pn=!0),bs||v!==C){rt.buffers.depth.getReversed()?(yt.copy(C.projectionMatrix),Zp(yt),jp(yt),we.setValue(G,"projectionMatrix",yt)):we.setValue(G,"projectionMatrix",C.projectionMatrix),we.setValue(G,"viewMatrix",C.matrixWorldInverse);let Si=we.map.cameraPosition;Si!==void 0&&Si.setValue(G,Ot.setFromMatrixPosition(C.matrixWorld)),Rt.logarithmicDepthBuffer&&we.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&we.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,pn=!0,yr=!0)}if(Y.isSkinnedMesh){we.setOptional(G,Y,"bindMatrix"),we.setOptional(G,Y,"bindMatrixInverse");let _n=Y.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),we.setValue(G,"boneTexture",_n.boneTexture,I))}Y.isBatchedMesh&&(we.setOptional(G,Y,"batchingTexture"),we.setValue(G,"batchingTexture",Y._matricesTexture,I),we.setOptional(G,Y,"batchingIdTexture"),we.setValue(G,"batchingIdTexture",Y._indirectTexture,I),we.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&we.setValue(G,"batchingColorTexture",Y._colorsTexture,I));let vr=nt.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&St.update(Y,nt,En),(pn||qt.receiveShadow!==Y.receiveShadow)&&(qt.receiveShadow=Y.receiveShadow,we.setValue(G,"receiveShadow",Y.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(zn.envMap.value=Gt,zn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&X.environment!==null&&(zn.envMapIntensity.value=X.environmentIntensity),pn&&(we.setValue(G,"toneMappingExposure",b.toneMappingExposure),qt.needsLights&&np(zn,yr),Ct&&it.fog===!0&&Et.refreshFogUniforms(zn,Ct),Et.refreshMaterialUniforms(zn,it,k,U,p.state.transmissionRenderTarget[C.id]),Ws.upload(G,qi(qt),zn,I)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Ws.upload(G,qi(qt),zn,I),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&we.setValue(G,"center",Y.center),we.setValue(G,"modelViewMatrix",Y.modelViewMatrix),we.setValue(G,"normalMatrix",Y.normalMatrix),we.setValue(G,"modelMatrix",Y.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let _n=it.uniformsGroups;for(let Si=0,Ei=_n.length;Si<Ei;Si++){let $h=_n[Si];T.update($h,En),T.bind($h,En)}}return En}function np(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function ip(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,X,nt){_t.get(C.texture).__webglTexture=X,_t.get(C.depthTexture).__webglTexture=nt;let it=_t.get(C);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=nt===void 0,it.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,X){let nt=_t.get(C);nt.__webglFramebuffer=X,nt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,nt=0){E=C,A=X,L=nt;let it=!0,Y=null,Ct=!1,zt=!1;if(C){let Gt=_t.get(C);if(Gt.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(G.FRAMEBUFFER,null),it=!1;else if(Gt.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Gt.__hasExternalTextures)I.rebindTextures(C,_t.get(C.texture).__webglTexture,_t.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Wt=C.depthTexture;if(Gt.__boundDepthTexture!==Wt){if(Wt!==null&&_t.has(Wt)&&(C.width!==Wt.image.width||C.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Qt=C.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(zt=!0);let ne=_t.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ne[X])?Y=ne[X][nt]:Y=ne[X],Ct=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?Y=_t.get(C).__webglMultisampledFramebuffer:Array.isArray(ne)?Y=ne[nt]:Y=ne,P.copy(C.viewport),z.copy(C.scissor),F=C.scissorTest}else P.copy(lt).multiplyScalar(k).floor(),z.copy(tt).multiplyScalar(k).floor(),F=It;if(rt.bindFramebuffer(G.FRAMEBUFFER,Y)&&it&&rt.drawBuffers(C,Y),rt.viewport(P),rt.scissor(z),rt.setScissorTest(F),Ct){let Gt=_t.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+X,Gt.__webglTexture,nt)}else if(zt){let Gt=_t.get(C.texture),Qt=X||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Gt.__webglTexture,nt||0,Qt)}_=-1},this.readRenderTargetPixels=function(C,X,nt,it,Y,Ct,zt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=_t.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0&&(Vt=Vt[zt]),Vt){rt.bindFramebuffer(G.FRAMEBUFFER,Vt);try{let Gt=C.texture,Qt=Gt.format,ne=Gt.type;if(!Rt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-it&&nt>=0&&nt<=C.height-Y&&G.readPixels(X,nt,it,Y,bt.convert(Qt),bt.convert(ne),Ct)}finally{let Gt=E!==null?_t.get(E).__webglFramebuffer:null;rt.bindFramebuffer(G.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(C,X,nt,it,Y,Ct,zt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=_t.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0&&(Vt=Vt[zt]),Vt){let Gt=C.texture,Qt=Gt.format,ne=Gt.type;if(!Rt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=C.width-it&&nt>=0&&nt<=C.height-Y){rt.bindFramebuffer(G.FRAMEBUFFER,Vt);let Wt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Wt),G.bufferData(G.PIXEL_PACK_BUFFER,Ct.byteLength,G.STREAM_READ),G.readPixels(X,nt,it,Y,bt.convert(Qt),bt.convert(ne),0);let de=E!==null?_t.get(E).__webglFramebuffer:null;rt.bindFramebuffer(G.FRAMEBUFFER,de);let _e=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await $p(G,_e,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Wt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ct),G.deleteBuffer(Wt),G.deleteSync(_e),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,X=null,nt=0){C.isTexture!==!0&&(Cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1]);let it=Math.pow(2,-nt),Y=Math.floor(C.image.width*it),Ct=Math.floor(C.image.height*it),zt=X!==null?X.x:0,Vt=X!==null?X.y:0;I.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,nt,0,0,zt,Vt,Y,Ct),rt.unbindTexture()},this.copyTextureToTexture=function(C,X,nt=null,it=null,Y=0){C.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,C=arguments[1],X=arguments[2],Y=arguments[3]||0,nt=null);let Ct,zt,Vt,Gt,Qt,ne,Wt,de,_e,Me=C.isCompressedTexture?C.mipmaps[Y]:C.image;nt!==null?(Ct=nt.max.x-nt.min.x,zt=nt.max.y-nt.min.y,Vt=nt.isBox3?nt.max.z-nt.min.z:1,Gt=nt.min.x,Qt=nt.min.y,ne=nt.isBox3?nt.min.z:0):(Ct=Me.width,zt=Me.height,Vt=Me.depth||1,Gt=0,Qt=0,ne=0),it!==null?(Wt=it.x,de=it.y,_e=it.z):(Wt=0,de=0,_e=0);let hn=bt.convert(X.format),fe=bt.convert(X.type),qt;X.isData3DTexture?(I.setTexture3D(X,0),qt=G.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(I.setTexture2DArray(X,0),qt=G.TEXTURE_2D_ARRAY):(I.setTexture2D(X,0),qt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment);let Jn=G.getParameter(G.UNPACK_ROW_LENGTH),pe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),En=G.getParameter(G.UNPACK_SKIP_PIXELS),bs=G.getParameter(G.UNPACK_SKIP_ROWS),pn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Me.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Me.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Gt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Qt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ne);let yr=C.isDataArrayTexture||C.isData3DTexture,we=X.isDataArrayTexture||X.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let zn=_t.get(C),vr=_t.get(X),_n=_t.get(zn.__renderTarget),Si=_t.get(vr.__renderTarget);rt.bindFramebuffer(G.READ_FRAMEBUFFER,_n.__webglFramebuffer),rt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Si.__webglFramebuffer);for(let Ei=0;Ei<Vt;Ei++)yr&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_t.get(C).__webglTexture,Y,ne+Ei),C.isDepthTexture?(we&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_t.get(X).__webglTexture,Y,_e+Ei),G.blitFramebuffer(Gt,Qt,Ct,zt,Wt,de,Ct,zt,G.DEPTH_BUFFER_BIT,G.NEAREST)):we?G.copyTexSubImage3D(qt,Y,Wt,de,_e+Ei,Gt,Qt,Ct,zt):G.copyTexSubImage2D(qt,Y,Wt,de,_e+Ei,Gt,Qt,Ct,zt);rt.bindFramebuffer(G.READ_FRAMEBUFFER,null),rt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else we?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(qt,Y,Wt,de,_e,Ct,zt,Vt,hn,fe,Me.data):X.isCompressedArrayTexture?G.compressedTexSubImage3D(qt,Y,Wt,de,_e,Ct,zt,Vt,hn,Me.data):G.texSubImage3D(qt,Y,Wt,de,_e,Ct,zt,Vt,hn,fe,Me):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Y,Wt,de,Ct,zt,hn,fe,Me.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Y,Wt,de,Me.width,Me.height,hn,Me.data):G.texSubImage2D(G.TEXTURE_2D,Y,Wt,de,Ct,zt,hn,fe,Me);G.pixelStorei(G.UNPACK_ROW_LENGTH,Jn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,pe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,En),G.pixelStorei(G.UNPACK_SKIP_ROWS,bs),G.pixelStorei(G.UNPACK_SKIP_IMAGES,pn),Y===0&&X.generateMipmaps&&G.generateMipmap(qt),rt.unbindTexture()},this.copyTextureToTexture3D=function(C,X,nt=null,it=null,Y=0){return C.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,it=arguments[1]||null,C=arguments[2],X=arguments[3],Y=arguments[4]||0),Cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,X,nt,it,Y)},this.initRenderTarget=function(C){_t.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),rt.unbindTexture()},this.resetState=function(){A=0,L=0,E=null,rt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}},sa=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ks=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ll=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pl,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new q,ra=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},qn=class extends Gn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bs,Sr=new q,Us=new q,zs=new q,ks=new Jt,Er=new Jt,Td=new Ce,Co=new q,Tr=new q,Ro=new q,Yu=new Jt,Ec=new Jt,$u=new Jt,fi=class extends qe{constructor(t=new qn){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ll(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new ra(n,3,0,!1)),Bs.setAttribute("uv",new ra(n,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new Jt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),Td.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-zs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Io(Co.set(-.5,-.5,0),zs,o,Us,i,r),Io(Tr.set(.5,-.5,0),zs,o,Us,i,r),Io(Ro.set(.5,.5,0),zs,o,Us,i,r),Yu.set(0,0),Ec.set(1,0),$u.set(1,1);let a=t.ray.intersectTriangle(Co,Tr,Ro,!1,Sr);if(a===null&&(Io(Tr.set(-.5,.5,0),zs,o,Us,i,r),Ec.set(0,1),a=t.ray.intersectTriangle(Co,Ro,Tr,!1,Sr),a===null))return;let c=t.ray.origin.distanceTo(Sr);c<t.near||c>t.far||e.push({distance:c,point:Sr.clone(),uv:ri.getInterpolation(Sr,Co,Tr,Ro,Yu,Ec,$u,new Jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Io(s,t,e,n,i,r){ks.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Er.x=r*ks.x-i*ks.y,Er.y=i*ks.x+r*ks.y):Er.copy(ks),s.copy(t),s.x+=Er.x,s.y+=Er.y,s.applyMatrix4(Td)}var Dr=class extends Gn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},oa=new q,aa=new q,Zu=new Ce,Ar=new Lr,Po=new ss,Tc=new q,ju=new q,Nl=class extends qe{constructor(t=new Fe,e=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)oa.fromBufferAttribute(e,i-1),aa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=oa.distanceTo(aa);t.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(i),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;Zu.copy(i).invert(),Ar.copy(t.ray).applyMatrix4(Zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),w=Lo(this,t,Ar,c,p,y);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=Lo(this,t,Ar,c,x,g);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=Lo(this,t,Ar,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Lo(this,t,Ar,c,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lo(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(oa.fromBufferAttribute(o,i),aa.fromBufferAttribute(o,r),e.distanceSqToSegment(oa,aa,Tc,ju)>n)return;Tc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Tc);if(!(c<t.near||c>t.far))return{distance:c,point:ju.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Ju=new q,Ku=new q,ca=class extends Nl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ju.fromBufferAttribute(e,i),Ku.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ju.distanceTo(Ku);t.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rs=class extends Gn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qu=new Ce,Dl=new Lr,No=new ss,Do=new q,Qs=class extends qe{constructor(t=new Fe,e=new rs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(i),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;Qu.copy(i).invert(),Dl.copy(t.ray).applyMatrix4(Qu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);Do.fromBufferAttribute(u,g),td(Do,g,c,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Do.fromBufferAttribute(u,m),td(Do,m,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function td(s,t,e,n,i,r,o){let a=Dl.distanceSqToPoint(s);if(a<e){let c=new q;Dl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var He=class extends xn{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var la=class s extends Fe{constructor(t=[new Jt(0,-.5),new Jt(.5,0),new Jt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=an(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new q,d=new Jt,f=new q,m=new q,x=new q,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=e;y++){let w=n+y*h*i,b=Math.sin(w),N=Math.cos(w);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*b,u.y=t[A].y,u.z=t[A].x*N,o.push(u.x,u.y,u.z),d.x=y/e,d.y=A/(t.length-1),a.push(d.x,d.y);let L=c[3*A+0]*b,E=c[3*A+1],_=c[3*A+0]*N;l.push(L,E,_)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let b=w+y*t.length,N=b,A=b+t.length,L=b+t.length+1,E=b+1;r.push(N,A,E),r.push(L,E,A)}this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("uv",new me(a,2)),this.setAttribute("normal",new me(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Fr=class s extends Fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new q,h=new Jt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},tr=class s extends Fe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(f,2));function y(){let b=new q,N=new q,A=0,L=(e-t)/n;for(let E=0;E<=r;E++){let _=[],v=E/r,P=v*(e-t)+t;for(let z=0;z<=i;z++){let F=z/i,D=F*c+a,V=Math.sin(D),R=Math.cos(D);N.x=P*V,N.y=-v*n+g,N.z=P*R,u.push(N.x,N.y,N.z),b.set(V,L,R).normalize(),d.push(b.x,b.y,b.z),f.push(F,1-v),_.push(m++)}x.push(_)}for(let E=0;E<i;E++)for(let _=0;_<r;_++){let v=x[_][E],P=x[_+1][E],z=x[_+1][E+1],F=x[_][E+1];(t>0||_!==0)&&(h.push(v,P,F),A+=3),(e>0||_!==r-1)&&(h.push(P,z,F),A+=3)}l.addGroup(p,A,0),p+=A}function w(b){let N=m,A=new Jt,L=new q,E=0,_=b===!0?t:e,v=b===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),m++;let P=m;for(let z=0;z<=i;z++){let D=z/i*c+a,V=Math.cos(D),R=Math.sin(D);L.x=_*R,L.y=g*v,L.z=_*V,u.push(L.x,L.y,L.z),d.push(0,v,0),A.x=V*.5+.5,A.y=R*.5*v+.5,f.push(A.x,A.y),m++}for(let z=0;z<i;z++){let F=N+z,D=P+z;b===!0?h.push(D,D+1,F):h.push(D+1,D,F),E+=3}l.addGroup(p,E,b===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fo=new q,Bo=new q,Ac=new q,Uo=new ri,ha=class extends Fe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(Wo*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:g,c:p}=Uo;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Uo.getNormal(Ac),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let w=(y+1)%3,b=u[y],N=u[w],A=Uo[h[y]],L=Uo[h[w]],E=`${b}_${N}`,_=`${N}_${b}`;_ in d&&d[_]?(Ac.dot(d[_].normal)<=r&&(f.push(A.x,A.y,A.z),f.push(L.x,L.y,L.z)),d[_]=null):E in d||(d[E]={index0:l[y],index1:l[w],normal:Ac.clone()})}}for(let m in d)if(d[m]){let{index0:x,index1:g}=d[m];Fo.fromBufferAttribute(a,x),Bo.fromBufferAttribute(a,g),f.push(Fo.x,Fo.y,Fo.z),f.push(Bo.x,Bo.y,Bo.z)}this.setAttribute("position",new me(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var ua=class s extends Fe{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/i,f=new q,m=new Jt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,w=y,b=y+n+1,N=y+n+2,A=y+1;a.push(w,b,A),a.push(b,N,A)}}this.setIndex(a),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Pn=class s extends Fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new q,d=new q,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],w=p/n,b=0;p===0&&o===0?b=.5/e:p===n&&c===Math.PI&&(b=-.5/e);for(let N=0;N<=e;N++){let A=N/e;u.x=-t*Math.cos(i+A*r)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(i+A*r)*Math.sin(o+w*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(A+b,1-w),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let w=h[p][y+1],b=h[p][y],N=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&f.push(w,b,A),(p!==n-1||c<Math.PI)&&f.push(b,N,A)}this.setIndex(f),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ln=class s extends Fe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new q,u=new q,d=new q;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let x=m/i*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,y=(i+1)*f+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ve=class extends Gn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gd,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function zo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Wy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var er=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fl=class extends er{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qh:r=t,a=2*e-n;break;case tu:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qh:o=t,c=2*n-e;break;case tu:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,w=(-1-f)*g+(1.5+f)*x+.5*m,b=f*g-f*x;for(let N=0;N!==a;++N)r[N]=p*o[h+N]+y*o[l+N]+w*o[c+N]+b*o[u+N];return r}},Bl=class extends er{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ul=class extends er{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zo(e,this.TimeBufferType),this.values=zo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zo(t.times,Array),values:zo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qo:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case Ja:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Wy(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ja,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=fl;var os=class extends Nn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=qo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Nn{};zl.prototype.ValueTypeName="color";var kl=class extends Nn{};kl.prototype.ValueTypeName="number";var Ol=class extends er{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)In.slerpFlat(r,0,o,l-a,o,l,c);return r}},da=class extends Nn{InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Nn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=qo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Nn{};Hl.prototype.ValueTypeName="vector";var Vl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},qy=new Vl,Gl=class{constructor(t){this.manager=t!==void 0?t:qy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fa=class extends Br{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Cc=new Ce,ed=new q,nd=new q,Wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(ed),nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nd),e.updateMatrixWorld(),Cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ql=class extends Wl{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zi=class extends Br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new ql}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},nr=class extends Br{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var eh="\\[\\]\\.:\\/",Xy=new RegExp("["+eh+"]","g"),nh="[^"+eh+"]",Yy="[^"+eh.replace("\\.","")+"]",$y=/((?:WC+[\/:])*)/.source.replace("WC",nh),Zy=/(WCOD+)?/.source.replace("WCOD",Yy),jy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),Jy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),Ky=new RegExp("^"+$y+Zy+jy+Jy+"$"),Qy=["material","materials","bones","map"],Xl=class{constructor(t,e,n){let i=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xy,"")}static parseTrackName(t){let e=Ky.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Qy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Xl;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yl);var Ih={};rp(Ih,{AABB:()=>Se,ArrayCollisionMatrix:()=>Gr,BODY_SLEEP_STATES:()=>Ua,BODY_TYPES:()=>Ba,Body:()=>ae,Box:()=>qr,Broadphase:()=>cr,COLLISION_TYPES:()=>be,ConeTwistConstraint:()=>fh,Constraint:()=>hr,ContactEquation:()=>Oi,ContactMaterial:()=>$r,ConvexPolyhedron:()=>ds,Cylinder:()=>_h,DistanceConstraint:()=>ph,Equation:()=>bi,EventTarget:()=>Wr,FrictionEquation:()=>Yr,GSSolver:()=>Pa,GridBroadphase:()=>hh,Heightfield:()=>wh,HingeConstraint:()=>Ca,JacobianElement:()=>Xr,LockConstraint:()=>mh,Mat3:()=>_i,Material:()=>Zr,NaiveBroadphase:()=>Ta,Narrowphase:()=>Da,ObjectCollisionMatrix:()=>lh,Particle:()=>bh,Plane:()=>Mh,PointToPointConstraint:()=>ur,Pool:()=>La,Quaternion:()=>Xe,RAY_MODES:()=>za,Ray:()=>yn,RaycastResult:()=>Hi,RaycastVehicle:()=>xh,RigidVehicle:()=>yh,RotationalEquation:()=>vi,RotationalMotorEquation:()=>Aa,SAPBroadphase:()=>uh,SHAPE_TYPES:()=>Qd,SPHSystem:()=>vh,Shape:()=>Ft,Solver:()=>jr,Sphere:()=>Ia,SplitSolver:()=>Ah,Spring:()=>gh,Transform:()=>ue,Trimesh:()=>Th,Vec3:()=>M,Vec3Pool:()=>Na,WheelInfo:()=>Ra,World:()=>Rh});var lh=class{constructor(){this.matrix={}}get(t,e){let{id:n}=t,{id:i}=e;if(i>n){let r=i;i=n,n=r}return`${n}-${i}`in this.matrix}set(t,e,n){let{id:i}=t,{id:r}=e;if(r>i){let o=r;r=i,i=o}n?this.matrix[`${i}-${r}`]=!0:delete this.matrix[`${i}-${r}`]}reset(){this.matrix={}}setNumObjects(t){}},_i=class s{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new M);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new M);let n=this.elements,i=t.x,r=t.y,o=t.z;return e.x=n[0]*i+n[1]*r+n[2]*o,e.y=n[3]*i+n[4]*r+n[5]*o,e.z=n[6]*i+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new s);let n=this.elements,i=t.elements,r=e.elements,o=n[0],a=n[1],c=n[2],l=n[3],h=n[4],u=n[5],d=n[6],f=n[7],m=n[8],x=i[0],g=i[1],p=i[2],y=i[3],w=i[4],b=i[5],N=i[6],A=i[7],L=i[8];return r[0]=o*x+a*y+c*N,r[1]=o*g+a*w+c*A,r[2]=o*p+a*b+c*L,r[3]=l*x+h*y+u*N,r[4]=l*g+h*w+u*A,r[5]=l*p+h*b+u*L,r[6]=d*x+f*y+m*N,r[7]=d*g+f*w+m*A,r[8]=d*p+f*b+m*L,e}scale(t,e){e===void 0&&(e=new s);let n=this.elements,i=e.elements;for(let r=0;r!==3;r++)i[3*r+0]=t.x*n[3*r+0],i[3*r+1]=t.y*n[3*r+1],i[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new M);let n=3,i=4,r=[],o,a;for(o=0;o<n*i;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+i*a]=this.elements[o+3*a];r[3+4*0]=t.x,r[3+4*1]=t.y,r[3+4*2]=t.z;let c=3,l=c,h,u=4,d;do{if(o=l-c,r[o+i*o]===0){for(a=o+1;a<l;a++)if(r[o+i*a]!==0){h=u;do d=u-h,r[d+i*o]+=r[d+i*a];while(--h);break}}if(r[o+i*o]!==0)for(a=o+1;a<l;a++){let f=r[o+i*a]/r[o+i*o];h=u;do d=u-h,r[d+i*a]=d<=o?0:r[d+i*a]-r[d+i*o]*f;while(--h)}}while(--c);if(e.z=r[2*i+3]/r[2*i+2],e.y=(r[1*i+3]-r[1*i+2]*e.z)/r[1*i+1],e.x=(r[0*i+3]-r[0*i+2]*e.z-r[0*i+1]*e.y)/r[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="",e=",";for(let n=0;n<9;n++)t+=this.elements[n]+e;return t}reverse(t){t===void 0&&(t=new s);let e=3,n=6,i=tv,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)i[r+n*o]=this.elements[r+3*o];i[3+6*0]=1,i[3+6*1]=0,i[3+6*2]=0,i[4+6*0]=0,i[4+6*1]=1,i[4+6*2]=0,i[5+6*0]=0,i[5+6*1]=0,i[5+6*2]=1;let a=3,c=a,l,h=n,u;do{if(r=c-a,i[r+n*r]===0){for(o=r+1;o<c;o++)if(i[r+n*o]!==0){l=h;do u=h-l,i[u+n*r]+=i[u+n*o];while(--l);break}}if(i[r+n*r]!==0)for(o=r+1;o<c;o++){let d=i[r+n*o]/i[r+n*r];l=h;do u=h-l,i[u+n*o]=u<=r?0:i[u+n*o]-i[u+n*r]*d;while(--l)}}while(--a);r=2;do{o=r-1;do{let d=i[r+n*o]/i[r+n*r];l=n;do u=n-l,i[u+n*o]=i[u+n*o]-i[u+n*r]*d;while(--l)}while(o--)}while(--r);r=2;do{let d=1/i[r+n*r];l=n;do u=n-l,i[u+n*r]=i[u+n*r]*d;while(--l)}while(r--);r=2;do{o=2;do{if(u=i[e+o+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,u)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,r=t.w,o=e+e,a=n+n,c=i+i,l=e*o,h=e*a,u=e*c,d=n*a,f=n*c,m=i*c,x=r*o,g=r*a,p=r*c,y=this.elements;return y[3*0+0]=1-(d+m),y[3*0+1]=h-p,y[3*0+2]=u+g,y[3*1+0]=h+p,y[3*1+1]=1-(l+m),y[3*1+2]=f-x,y[3*2+0]=u-g,y[3*2+1]=f+x,y[3*2+2]=1-(l+d),this}transpose(t){t===void 0&&(t=new s);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},tv=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],M=class s{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new s);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z;return e.x=a*r-c*i,e.y=c*n-o*r,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new s(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new s(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new _i([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=Math.sqrt(e*e+n*n+i*i);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=i*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z;return e.x=t*n,e.y=t*i,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new s),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new s),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=ev,r=1/n;i.set(this.x*r,this.y*r,this.z*r);let o=nv;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,r=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Ad),Ad.almostEquals(t,e)}clone(){return new s(this.x,this.y,this.z)}};M.ZERO=new M(0,0,0);M.UNIT_X=new M(1,0,0);M.UNIT_Y=new M(0,1,0);M.UNIT_Z=new M(0,0,1);var ev=new M,nv=new M,Ad=new M,Se=class s{constructor(t){t===void 0&&(t={}),this.lowerBound=new M,this.upperBound=new M,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let c=1;c<t.length;c++){let l=t[c];a&&(a.vmult(l,Cd),l=Cd),l.x>o.x&&(o.x=l.x),l.x<r.x&&(r.x=l.x),l.y>o.y&&(o.y=l.y),l.y<r.y&&(r.y=l.y),l.z>o.z&&(o.z=l.z),l.z<r.z&&(r.z=l.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),i&&(r.x-=i,r.y-=i,r.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new s().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound,o=i.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=i.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,c=i.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&c}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound;return e.x<=i.x&&n.x>=r.x&&e.y<=i.y&&n.y>=r.y&&e.z<=i.z&&n.z>=r.z}getCorners(t,e,n,i,r,o,a,c){let l=this.lowerBound,h=this.upperBound;t.copy(l),e.set(h.x,l.y,l.z),n.set(h.x,h.y,l.z),i.set(l.x,h.y,h.z),r.set(h.x,l.y,h.z),o.set(l.x,h.y,l.z),a.set(l.x,l.y,h.z),c.copy(h)}toLocalFrame(t,e){let n=Rd,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],u=n[7];this.getCorners(i,r,o,a,c,l,h,u);for(let d=0;d!==8;d++){let f=n[d];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Rd,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],u=n[7];this.getCorners(i,r,o,a,c,l,h,u);for(let d=0;d!==8;d++){let f=n[d];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,c=(this.upperBound.x-n.x)*i,l=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*o,d=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,c),Math.min(l,h)),Math.min(u,d)),m=Math.min(Math.min(Math.max(a,c),Math.max(l,h)),Math.max(u,d));return!(m<0||f>m)}},Cd=new M,Rd=[new M,new M,new M,new M,new M,new M,new M,new M],Gr=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:r}=e;if(r>i){let o=r;r=i,i=o}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Wr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,t)}return this}},Xe=class s{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new M),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=iv,i=sv;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z,o=this.w,a=t.x,c=t.y,l=t.z,h=t.w;return e.x=n*h+o*a+i*l-r*c,e.y=i*h+o*c+r*a-n*l,e.z=r*h+o*l+n*c-i*a,e.w=o*h-n*a-i*c-r*l,e}inverse(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new M);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z,l=this.w,h=l*n+a*r-c*i,u=l*i+c*n-o*r,d=l*r+o*i-a*n,f=-o*n-a*i-c*r;return e.x=h*l+f*-o+u*-c-d*-a,e.y=u*l+f*-a+d*-o-h*-c,e.z=d*l+f*-c+h*-a-u*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,r,o=this.x,a=this.y,c=this.z,l=this.w;switch(e){case"YZX":let h=o*a+c*l;if(h>.499&&(n=2*Math.atan2(o,l),i=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,l),i=-Math.PI/2,r=0),n===void 0){let u=o*o,d=a*a,f=c*c;n=Math.atan2(2*a*l-2*o*c,1-2*d-2*f),i=Math.asin(2*h),r=Math.atan2(2*o*l-2*a*c,1-2*u-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=r}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),c=Math.sin(t/2),l=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="YXZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="ZXY"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="ZYX"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="YZX"?(this.x=c*o*a+r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a-c*l*h):i==="XZY"&&(this.x=c*o*a-r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a+c*l*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new s);let i=this.x,r=this.y,o=this.z,a=this.w,c=t.x,l=t.y,h=t.z,u=t.w,d,f,m,x,g;return f=i*c+r*l+o*h+a*u,f<0&&(f=-f,c=-c,l=-l,h=-h,u=-u),1-f>1e-6?(d=Math.acos(f),m=Math.sin(d),x=Math.sin((1-e)*d)/m,g=Math.sin(e*d)/m):(x=1-e,g=e),n.x=x*i+g*c,n.y=x*r+g*l,n.z=x*o+g*h,n.w=x*a+g*u,n}integrate(t,e,n,i){i===void 0&&(i=new s);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,c=this.x,l=this.y,h=this.z,u=this.w,d=e*.5;return i.x+=d*(r*u+o*h-a*l),i.y+=d*(o*u+a*c-r*h),i.z+=d*(a*u+r*l-o*c),i.w+=d*(-r*c-o*l-a*h),i}},iv=new M,sv=new M,Qd={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Ft=class s{constructor(t){t===void 0&&(t={}),this.id=s.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Ft.idCounter=0;Ft.types=Qd;var ue=class s{constructor(t){t===void 0&&(t={}),this.position=new M,this.quaternion=new Xe,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return s.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return s.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new M),n.vsub(t,i),e.conjugate(Id),Id.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new M),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new M),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new M),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},Id=new Xe,ds=class s extends Ft{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:o}=t;super({type:Ft.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new M;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let c=0;c!==a;c++){let l=(c+1)%a;e[o[c]].vsub(e[o[l]],i),i.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(i)||n[u].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new M;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];s.computeNormal(i,r,o,e)}static computeNormal(t,e,n,i){let r=new M,o=new M;e.vsub(t,o),n.vsub(e,r),r.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,r,o,a,c,l){let h=new M,u=-1,d=-Number.MAX_VALUE;for(let m=0;m<n.faces.length;m++){h.copy(n.faceNormals[m]),r.vmult(h,h);let x=h.dot(o);x>d&&(d=x,u=m)}let f=[];for(let m=0;m<n.faces[u].length;m++){let x=n.vertices[n.faces[u][m]],g=new M;g.copy(x),r.vmult(g,g),i.vadd(g,g),f.push(g)}u>=0&&this.clipFaceAgainstHull(o,t,e,f,a,c,l)}findSeparatingAxis(t,e,n,i,r,o,a,c){let l=new M,h=new M,u=new M,d=new M,f=new M,m=new M,x=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let p=0;p!==g.uniqueAxes.length;p++){n.vmult(g.uniqueAxes[p],l);let y=g.testSepAxis(l,t,e,n,i,r);if(y===!1)return!1;y<x&&(x=y,o.copy(l))}else{let p=a?a.length:g.faces.length;for(let y=0;y<p;y++){let w=a?a[y]:y;l.copy(g.faceNormals[w]),n.vmult(l,l);let b=g.testSepAxis(l,t,e,n,i,r);if(b===!1)return!1;b<x&&(x=b,o.copy(l))}}if(t.uniqueAxes)for(let p=0;p!==t.uniqueAxes.length;p++){r.vmult(t.uniqueAxes[p],h);let y=g.testSepAxis(h,t,e,n,i,r);if(y===!1)return!1;y<x&&(x=y,o.copy(h))}else{let p=c?c.length:t.faces.length;for(let y=0;y<p;y++){let w=c?c[y]:y;h.copy(t.faceNormals[w]),r.vmult(h,h);let b=g.testSepAxis(h,t,e,n,i,r);if(b===!1)return!1;b<x&&(x=b,o.copy(h))}}for(let p=0;p!==g.uniqueEdges.length;p++){n.vmult(g.uniqueEdges[p],d);for(let y=0;y!==t.uniqueEdges.length;y++)if(r.vmult(t.uniqueEdges[y],f),d.cross(f,m),!m.almostZero()){m.normalize();let w=g.testSepAxis(m,t,e,n,i,r);if(w===!1)return!1;w<x&&(x=w,o.copy(m))}}return i.vsub(e,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,r,o){let a=this;s.project(a,t,n,i,ih),s.project(e,t,r,o,sh);let c=ih[0],l=ih[1],h=sh[0],u=sh[1];if(c<u||h<l)return!1;let d=c-u,f=h-l;return d<f?d:f}calculateLocalInertia(t,e){let n=new M,i=new M;this.computeLocalAABB(i,n);let r=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,r,o,a){let c=new M,l=new M,h=new M,u=new M,d=new M,f=new M,m=new M,x=new M,g=this,p=[],y=i,w=p,b=-1,N=Number.MAX_VALUE;for(let v=0;v<g.faces.length;v++){c.copy(g.faceNormals[v]),n.vmult(c,c);let P=c.dot(t);P<N&&(N=P,b=v)}if(b<0)return;let A=g.faces[b];A.connectedFaces=[];for(let v=0;v<g.faces.length;v++)for(let P=0;P<g.faces[v].length;P++)A.indexOf(g.faces[v][P])!==-1&&v!==b&&A.connectedFaces.indexOf(v)===-1&&A.connectedFaces.push(v);let L=A.length;for(let v=0;v<L;v++){let P=g.vertices[A[v]],z=g.vertices[A[(v+1)%L]];P.vsub(z,l),h.copy(l),n.vmult(h,h),e.vadd(h,h),u.copy(this.faceNormals[b]),n.vmult(u,u),e.vadd(u,u),h.cross(u,d),d.negate(d),f.copy(P),n.vmult(f,f),e.vadd(f,f);let F=A.connectedFaces[v];m.copy(this.faceNormals[F]);let D=this.getPlaneConstantOfFace(F);x.copy(m),n.vmult(x,x);let V=D-x.dot(e);for(this.clipFaceAgainstPlane(y,w,x,V);y.length;)y.shift();for(;w.length;)y.push(w.shift())}m.copy(this.faceNormals[b]);let E=this.getPlaneConstantOfFace(b);x.copy(m),n.vmult(x,x);let _=E-x.dot(e);for(let v=0;v<y.length;v++){let P=x.dot(y[v])+_;if(P<=r&&(console.log(`clamped: depth=${P} to minDist=${r}`),P=r),P<=o){let z=y[v];if(P<=1e-6){let F={point:z,normal:x,depth:P};a.push(F)}}}}clipFaceAgainstPlane(t,e,n,i){let r,o,a=t.length;if(a<2)return e;let c=t[t.length-1],l=t[0];r=n.dot(c)+i;for(let h=0;h<a;h++){if(l=t[h],o=n.dot(l)+i,r<0)if(o<0){let u=new M;u.copy(l),e.push(u)}else{let u=new M;c.lerp(l,r/(r-o),u),e.push(u)}else if(o<0){let u=new M;c.lerp(l,r/(r-o),u),e.push(u),e.push(l)}c=l,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new M);let n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],i[r]),t.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let r=n[i];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new M);let n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let r=this.vertices,o,a,c,l,h,u,d=new M;for(let f=0;f<r.length;f++){d.copy(r[f]),e.vmult(d,d),t.vadd(d,d);let m=d;(o===void 0||m.x<o)&&(o=m.x),(l===void 0||m.x>l)&&(l=m.x),(a===void 0||m.y<a)&&(a=m.y),(h===void 0||m.y>h)&&(h=m.y),(c===void 0||m.z<c)&&(c=m.z),(u===void 0||m.z>u)&&(u=m.z)}n.set(o,a,c),i.set(l,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new M);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let r=0;r<n;r++){let o=i[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=i[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,r=null,o=new M;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let c=i[a],l=e[n[a][0]],h=new M;t.vsub(l,h);let u=c.dot(h),d=new M;o.vsub(l,d);let f=c.dot(d);if(u<0&&f>0||u>0&&f<0)return!1}return r?1:-1}static project(t,e,n,i,r){let o=t.vertices.length,a=ov,c=0,l=0,h=av,u=t.vertices;h.setZero(),ue.vectorToLocalFrame(n,i,e,a),ue.pointToLocalFrame(n,i,h,h);let d=h.dot(a);l=c=u[0].dot(a);for(let f=1;f<o;f++){let m=u[f].dot(a);m>c&&(c=m),m<l&&(l=m)}if(l-=d,c-=d,l>c){let f=l;l=c,c=f}r[0]=c,r[1]=l}},ih=[],sh=[],rv=new M,ov=new M,av=new M,qr=class s extends Ft{constructor(t){super({type:Ft.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=M,r=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],c=new ds({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=c,c.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new M),s.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<r.length;o++)ki.set(r[o][0],r[o][1],r[o][2]),e.vmult(ki,ki),t.vadd(ki,ki),n(ki.x,ki.y,ki.z)}calculateWorldAABB(t,e,n,i){let r=this.halfExtents;Xn[0].set(r.x,r.y,r.z),Xn[1].set(-r.x,r.y,r.z),Xn[2].set(-r.x,-r.y,r.z),Xn[3].set(-r.x,-r.y,-r.z),Xn[4].set(r.x,-r.y,-r.z),Xn[5].set(r.x,r.y,-r.z),Xn[6].set(-r.x,r.y,-r.z),Xn[7].set(r.x,-r.y,r.z);let o=Xn[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let c=Xn[a];e.vmult(c,c),t.vadd(c,c);let l=c.x,h=c.y,u=c.z;l>i.x&&(i.x=l),h>i.y&&(i.y=h),u>i.z&&(i.z=u),l<n.x&&(n.x=l),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},ki=new M,Xn=[new M,new M,new M,new M,new M,new M,new M,new M],Ba={DYNAMIC:1,STATIC:2,KINEMATIC:4},Ua={AWAKE:0,SLEEPY:1,SLEEPING:2},ae=class s extends Wr{constructor(t){t===void 0&&(t={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new M,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new M,this.previousPosition=new M,this.interpolatedPosition=new M,this.initPosition=new M,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new M,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new M,this.force=new M;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?s.STATIC:s.DYNAMIC,typeof t.type==typeof s.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new M,this.quaternion=new Xe,this.initQuaternion=new Xe,this.previousQuaternion=new Xe,this.interpolatedQuaternion=new Xe,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new M,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new M,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new M,this.invInertia=new M,this.invInertiaWorld=new _i,this.invMassSolve=0,this.invInertiaSolve=new M,this.invInertiaWorldSolve=new _i,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new M(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new M(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Se,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new M,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,t===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===s.AWAKE&&n<i?(this.sleepState=s.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(s.sleepyEvent)):e===s.SLEEPY&&n>i?this.wakeUp():e===s.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new M),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new M),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new M,r=new Xe;return e&&i.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),c=o.boundingSphereRadius;a+c>i&&(i=a+c)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,r=cv,o=lv,a=this.quaternion,c=this.aabb,l=hv;for(let h=0;h!==i;h++){let u=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),u.calculateWorldAABB(r,o,l.lowerBound,l.upperBound),h===0?c.copy(l):c.extend(l)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=uv,i=dv;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new M),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=pv;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new M),this.type!==s.DYNAMIC)return;let n=mv,i=gv;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new M),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=e,i=xv;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let r=yv;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new M),this.type!==s.DYNAMIC)return;let n=vv,i=_v;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=bv;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),qr.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new M;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let i=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,c=this.torque,l=this.quaternion,h=this.invMass,u=this.invInertiaWorld,d=this.linearFactor,f=h*t;i.x+=a.x*f*d.x,i.y+=a.y*f*d.y,i.z+=a.z*f*d.z;let m=u.elements,x=this.angularFactor,g=c.x*x.x,p=c.y*x.y,y=c.z*x.z;r.x+=t*(m[0]*g+m[1]*p+m[2]*y),r.y+=t*(m[3]*g+m[4]*p+m[5]*y),r.z+=t*(m[6]*g+m[7]*p+m[8]*y),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),e&&(n?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};ae.idCounter=0;ae.COLLIDE_EVENT_NAME="collide";ae.DYNAMIC=Ba.DYNAMIC;ae.STATIC=Ba.STATIC;ae.KINEMATIC=Ba.KINEMATIC;ae.AWAKE=Ua.AWAKE;ae.SLEEPY=Ua.SLEEPY;ae.SLEEPING=Ua.SLEEPING;ae.wakeupEvent={type:"wakeup"};ae.sleepyEvent={type:"sleepy"};ae.sleepEvent={type:"sleep"};var cv=new M,lv=new Xe,hv=new Se,uv=new _i,dv=new _i,fv=new _i,pv=new M,mv=new M,gv=new M,xv=new M,yv=new M,vv=new M,_v=new M,bv=new M,cr=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!(!(t.collisionFilterGroup&e.collisionFilterMask)||!(e.collisionFilterGroup&t.collisionFilterMask)||(t.type&ae.STATIC||t.sleepState===ae.SLEEPING)&&(e.type&ae.STATIC||e.sleepState===ae.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let r=Mv;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=wv,i=Sv,r=Ev,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let c=i[a].id,l=r[a].id,h=c<l?`${c},${l}`:`${l},${c}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let c=n.keys.pop(),l=n[c];t.push(i[l]),e.push(r[l]),delete n[c]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new M;t.position.vsub(e.position,n);let i=t.shapes[0],r=e.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},Mv=new M;new M;new Xe;new M;var wv={keys:[]},Sv=[],Ev=[];new M;var hh=class extends cr{constructor(t,e,n,i,r){t===void 0&&(t=new M(100,100,100)),e===void 0&&(e=new M(-100,-100,-100)),n===void 0&&(n=10),i===void 0&&(i=10),r===void 0&&(r=10),super(),this.nx=n,this.ny=i,this.nz=r,this.aabbMin=t,this.aabbMax=e;let o=this.nx*this.ny*this.nz;if(o<=0)throw"GridBroadphase: Each dimension's n must be >0";this.bins=[],this.binLengths=[],this.bins.length=o,this.binLengths.length=o;for(let a=0;a<o;a++)this.bins[a]=[],this.binLengths[a]=0}collisionPairs(t,e,n){let i=t.bodies.length,r=t.bodies,o=this.aabbMax,a=this.aabbMin,c=this.nx,l=this.ny,h=this.nz,u=l*h,d=h,f=1,m=o.x,x=o.y,g=o.z,p=a.x,y=a.y,w=a.z,b=c/(m-p),N=l/(x-y),A=h/(g-w),L=(m-p)/c,E=(x-y)/l,_=(g-w)/h,v=Math.sqrt(L*L+E*E+_*_)*.5,P=Ft.types,z=P.SPHERE,F=P.PLANE;P.BOX,P.COMPOUND,P.CONVEXPOLYHEDRON;let D=this.bins,V=this.binLengths,R=this.bins.length;for(let j=0;j!==R;j++)V[j]=0;let U=Math.ceil;function k(j,J,lt,tt,It,K,ut){let wt=(j-p)*b|0,yt=(J-y)*N|0,kt=(lt-w)*A|0,Ot=U((tt-p)*b),Ht=U((It-y)*N),te=U((K-w)*A);wt<0?wt=0:wt>=c&&(wt=c-1),yt<0?yt=0:yt>=l&&(yt=l-1),kt<0?kt=0:kt>=h&&(kt=h-1),Ot<0?Ot=0:Ot>=c&&(Ot=c-1),Ht<0?Ht=0:Ht>=l&&(Ht=l-1),te<0?te=0:te>=h&&(te=h-1),wt*=u,yt*=d,kt*=f,Ot*=u,Ht*=d,te*=f;for(let Yt=wt;Yt<=Ot;Yt+=u)for(let ee=yt;ee<=Ht;ee+=d)for(let G=kt;G<=te;G+=f){let dt=Yt+ee+G;D[dt][V[dt]++]=ut}}for(let j=0;j!==i;j++){let J=r[j],lt=J.shapes[0];switch(lt.type){case z:{let tt=lt,It=J.position.x,K=J.position.y,ut=J.position.z,wt=tt.radius;k(It-wt,K-wt,ut-wt,It+wt,K+wt,ut+wt,J);break}case F:{let tt=lt;tt.worldNormalNeedsUpdate&&tt.computeWorldNormal(J.quaternion);let It=tt.worldNormal,K=p+L*.5-J.position.x,ut=y+E*.5-J.position.y,wt=w+_*.5-J.position.z,yt=Tv;yt.set(K,ut,wt);for(let kt=0,Ot=0;kt!==c;kt++,Ot+=u,yt.y=ut,yt.x+=L)for(let Ht=0,te=0;Ht!==l;Ht++,te+=d,yt.z=wt,yt.y+=E)for(let Yt=0,ee=0;Yt!==h;Yt++,ee+=f,yt.z+=_)if(yt.dot(It)<v){let G=Ot+te+ee;D[G][V[G]++]=J}break}default:{J.aabbNeedsUpdate&&J.updateAABB(),k(J.aabb.lowerBound.x,J.aabb.lowerBound.y,J.aabb.lowerBound.z,J.aabb.upperBound.x,J.aabb.upperBound.y,J.aabb.upperBound.z,J);break}}}for(let j=0;j!==R;j++){let J=V[j];if(J>1){let lt=D[j];for(let tt=0;tt!==J;tt++){let It=lt[tt];for(let K=0;K!==tt;K++){let ut=lt[K];this.needBroadphaseCollision(It,ut)&&this.intersectionTest(It,ut,e,n)}}}}this.makePairsUnique(e,n)}},Tv=new M;new M;var Ta=class extends cr{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,r=i.length,o,a;for(let c=0;c!==r;c++)for(let l=0;l!==c;l++)o=i[c],a=i[l],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let r=t.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},Hi=class{constructor(){this.rayFromWorld=new M,this.rayToWorld=new M,this.hitNormalWorld=new M,this.hitPointWorld=new M,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=o,this.distance=a}},tf,ef,nf,sf,rf,of,af,za={CLOSEST:1,ANY:2,ALL:4};tf=Ft.types.SPHERE;ef=Ft.types.PLANE;nf=Ft.types.BOX;sf=Ft.types.CYLINDER;rf=Ft.types.CONVEXPOLYHEDRON;of=Ft.types.HEIGHTFIELD;af=Ft.types.TRIMESH;var yn=class s{get[tf](){return this._intersectSphere}get[ef](){return this._intersectPlane}get[nf](){return this._intersectBox}get[sf](){return this._intersectConvex}get[rf](){return this._intersectConvex}get[of](){return this._intersectHeightfield}get[af](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new M),e===void 0&&(e=new M),this.from=t.clone(),this.to=e.clone(),this.direction=new M,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new Hi,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||s.ANY,this.result=e.result||new Hi,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Pd),rh.length=0,t.broadphase.aabbQuery(t,Pd,rh),this.intersectBodies(rh),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||!(this.collisionFilterGroup&t.collisionFilterMask)||!(t.collisionFilterGroup&this.collisionFilterMask))return;let i=Av,r=Cv;for(let o=0,a=t.shapes.length;o<a;o++){let c=t.shapes[o];if(!(n&&!c.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(c,r,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let r=this.from;if(Wv(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,r)}_intersectPlane(t,e,n,i,r){let o=this.from,a=this.to,c=this.direction,l=new M(0,0,1);e.vmult(l,l);let h=new M;o.vsub(n,h);let u=h.dot(l);a.vsub(n,h);let d=h.dot(l);if(u*d>0||o.distanceTo(a)<u)return;let f=l.dot(c);if(Math.abs(f)<this.precision)return;let m=new M,x=new M,g=new M;o.vsub(n,m);let p=-l.dot(m)/f;c.scale(p,x),o.vadd(x,g),this.reportIntersection(l,g,r,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,r=this.from;e.x=Math.min(i.x,r.x),e.y=Math.min(i.y,r.y),e.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(t,e,n,i,r){t.data,t.elementSize;let o=Rv;o.from.copy(this.from),o.to.copy(this.to),ue.pointToLocalFrame(n,e,o.from,o.from),ue.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=Iv,c,l,h,u;c=l=0,h=u=t.data.length-1;let d=new Se;o.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),c=Math.max(c,a[0]),l=Math.max(l,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let f=c;f<h;f++)for(let m=l;m<u;m++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,m,d),!!d.overlapsRay(o)){if(t.getConvexTrianglePillar(f,m,!1),ue.pointToWorldFrame(n,e,t.pillarOffset,xa),this._intersectConvex(t.pillarConvex,e,xa,i,r,Ld),this.result.shouldStop)return;t.getConvexTrianglePillar(f,m,!0),ue.pointToWorldFrame(n,e,t.pillarOffset,xa),this._intersectConvex(t.pillarConvex,e,xa,i,r,Ld)}}}_intersectSphere(t,e,n,i,r){let o=this.from,a=this.to,c=t.radius,l=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),u=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-c**2,d=h**2-4*l*u,f=Pv,m=Lv;if(!(d<0))if(d===0)o.lerp(a,d,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1);else{let x=(-h-Math.sqrt(d))/(2*l),g=(-h+Math.sqrt(d))/(2*l);if(x>=0&&x<=1&&(o.lerp(a,x,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1))}}_intersectConvex(t,e,n,i,r,o){let a=Nv,c=Nd,l=o&&o.faceList||null,h=t.faces,u=t.vertices,d=t.faceNormals,f=this.direction,m=this.from,x=this.to,g=m.distanceTo(x),p=l?l.length:h.length,y=this.result;for(let w=0;!y.shouldStop&&w<p;w++){let b=l?l[w]:w,N=h[b],A=d[b],L=e,E=n;c.copy(u[N[0]]),L.vmult(c,c),c.vadd(E,c),c.vsub(m,c),L.vmult(A,a);let _=f.dot(a);if(Math.abs(_)<this.precision)continue;let v=a.dot(c)/_;if(!(v<0)){f.scale(v,dn),dn.vadd(m,dn),Dn.copy(u[N[0]]),L.vmult(Dn,Dn),E.vadd(Dn,Dn);for(let P=1;!y.shouldStop&&P<N.length-1;P++){Yn.copy(u[N[P]]),$n.copy(u[N[P+1]]),L.vmult(Yn,Yn),L.vmult($n,$n),E.vadd(Yn,Yn),E.vadd($n,$n);let z=dn.distanceTo(m);!(s.pointInTriangle(dn,Dn,Yn,$n)||s.pointInTriangle(dn,Yn,Dn,$n))||z>g||this.reportIntersection(a,dn,r,i,b)}}}}_intersectTrimesh(t,e,n,i,r,o){let a=Bv,c=Vv,l=Gv,h=Nd,u=Uv,d=zv,f=kv,m=Hv,x=Ov,g=t.indices;t.vertices;let p=this.from,y=this.to,w=this.direction;l.position.copy(n),l.quaternion.copy(e),ue.vectorToLocalFrame(n,e,w,u),ue.pointToLocalFrame(n,e,p,d),ue.pointToLocalFrame(n,e,y,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,f.vsub(d,u),u.normalize();let b=d.distanceSquared(f);t.tree.rayQuery(this,l,c);for(let N=0,A=c.length;!this.result.shouldStop&&N!==A;N++){let L=c[N];t.getNormal(L,a),t.getVertex(g[L*3],Dn),Dn.vsub(d,h);let E=u.dot(a),_=a.dot(h)/E;if(_<0)continue;u.scale(_,dn),dn.vadd(d,dn),t.getVertex(g[L*3+1],Yn),t.getVertex(g[L*3+2],$n);let v=dn.distanceSquared(d);!(s.pointInTriangle(dn,Yn,Dn,$n)||s.pointInTriangle(dn,Dn,Yn,$n))||v>b||(ue.vectorToWorldFrame(e,a,x),ue.pointToWorldFrame(n,e,dn,m),this.reportIntersection(x,m,r,i,L))}c.length=0}reportIntersection(t,e,n,i,r){let o=this.from,a=this.to,c=o.distanceTo(e),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case s.ALL:this.hasHit=!0,l.set(o,a,t,e,n,i,c),l.hasHit=!0,this.callback(l);break;case s.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c));break;case s.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c),l.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,us),n.vsub(e,kr),t.vsub(e,oh);let r=us.dot(us),o=us.dot(kr),a=us.dot(oh),c=kr.dot(kr),l=kr.dot(oh),h,u;return(h=c*a-o*l)>=0&&(u=r*l-o*a)>=0&&h+u<r*c-o*o}};yn.CLOSEST=za.CLOSEST;yn.ANY=za.ANY;yn.ALL=za.ALL;var Pd=new Se,rh=[],kr=new M,oh=new M,Av=new M,Cv=new Xe,dn=new M,Dn=new M,Yn=new M,$n=new M;new M;new Hi;var Ld={faceList:[0]},xa=new M,Rv=new yn,Iv=[],Pv=new M,Lv=new M,Nv=new M,Dv=new M,Fv=new M,Nd=new M,Bv=new M,Uv=new M,zv=new M,kv=new M,Ov=new M,Hv=new M;new Se;var Vv=[],Gv=new ue,us=new M,ya=new M;function Wv(s,t,e){e.vsub(s,us);let n=us.dot(t);return t.scale(n,ya),ya.vadd(s,ya),e.distanceTo(ya)}var uh=class s extends cr{static checkBounds(t,e,n){let i,r;n===0?(i=t.position.x,r=e.position.x):n===1?(i=t.position.y,r=e.position.y):n===2&&(i=t.position.z,r=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,c=i+o;return r-a<c}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=i.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=i.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=i.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,r=i.length,o=this.axisIndex,a,c;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let l=i[a];for(c=a+1;c<r;c++){let h=i[c];if(this.needBroadphaseCollision(l,h)){if(!s.checkBounds(l,h,o))break;this.intersectionTest(l,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let r=t[i];r.aabbNeedsUpdate&&r.updateAABB()}e===0?s.insertionSortX(t):e===1?s.insertionSortY(t):e===2&&s.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,r=0,o=0,a=this.axisList,c=a.length,l=1/c;for(let f=0;f!==c;f++){let m=a[f],x=m.position.x;t+=x,e+=x*x;let g=m.position.y;n+=g,i+=g*g;let p=m.position.z;r+=p,o+=p*p}let h=e-t*t*l,u=i-n*n*l,d=o-r*r*l;h>u?h>d?this.axisIndex=0:this.axisIndex=2:u>d?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,r="x";i===1&&(r="y"),i===2&&(r="z");let o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){let c=o[a];c.aabbNeedsUpdate&&c.updateAABB(),c.aabb.overlaps(e)&&n.push(c)}return n}},lr=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},hr=class s{constructor(t,e,n){n===void 0&&(n={}),n=lr.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=s.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};hr.idCounter=0;var Xr=class{constructor(){this.spatial=new M,this.rotational=new M}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},bi=class s{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=s.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Xr,this.jacobianElementB=new Xr,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,r=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*r*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,o=i.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,o=i.velocity,a=n.angularVelocity,c=i.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,o=i.vlambda,a=n.wlambda,c=i.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,o=n.torque,a=i.force,c=i.torque,l=n.invMassSolve,h=i.invMassSolve;return r.scale(l,Dd),a.scale(h,Fd),n.invInertiaWorldSolve.vmult(o,Bd),i.invInertiaWorldSolve.vmult(c,Ud),t.multiplyVectors(Dd,Bd)+e.multiplyVectors(Fd,Ud)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,c=i.invInertiaWorldSolve,l=r+o;return a.vmult(t.rotational,va),l+=va.dot(t.rotational),c.vmult(e.rotational,va),l+=va.dot(e.rotational),l}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,o=qv;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};bi.idCounter=0;var Dd=new M,Fd=new M,Bd=new M,Ud=new M,va=new M,qv=new M,Oi=class extends bi{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new M,this.rj=new M,this.ni=new M}computeB(t){let e=this.a,n=this.b,i=this.bi,r=this.bj,o=this.ri,a=this.rj,c=Xv,l=Yv,h=i.velocity,u=i.angularVelocity;i.force,i.torque;let d=r.velocity,f=r.angularVelocity;r.force,r.torque;let m=$v,x=this.jacobianElementA,g=this.jacobianElementB,p=this.ni;o.cross(p,c),a.cross(p,l),p.negate(x.spatial),c.negate(x.rotational),g.spatial.copy(p),g.rotational.copy(l),m.copy(r.position),m.vadd(a,m),m.vsub(i.position,m),m.vsub(o,m);let y=p.dot(m),w=this.restitution+1,b=w*d.dot(p)-w*h.dot(p)+f.dot(l)-u.dot(c),N=this.computeGiMf();return-y*e-b*n-t*N}getImpactVelocityAlongNormal(){let t=Zv,e=jv,n=Jv,i=Kv,r=Qv;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,r),this.ni.dot(r)}},Xv=new M,Yv=new M,$v=new M,Zv=new M,jv=new M,Jv=new M,Kv=new M,Qv=new M,ur=class extends hr{constructor(t,e,n,i,r){e===void 0&&(e=new M),i===void 0&&(i=new M),r===void 0&&(r=1e6),super(t,n),this.pivotA=e.clone(),this.pivotB=i.clone();let o=this.equationX=new Oi(t,n),a=this.equationY=new Oi(t,n),c=this.equationZ=new Oi(t,n);this.equations.push(o,a,c),o.minForce=a.minForce=c.minForce=-r,o.maxForce=a.maxForce=c.maxForce=r,o.ni.set(1,0,0),a.ni.set(0,1,0),c.ni.set(0,0,1)}update(){let t=this.bodyA,e=this.bodyB,n=this.equationX,i=this.equationY,r=this.equationZ;t.quaternion.vmult(this.pivotA,n.ri),e.quaternion.vmult(this.pivotB,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj)}},dh=class extends bi{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6;super(t,e,-i,i),this.axisA=n.axisA?n.axisA.clone():new M(1,0,0),this.axisB=n.axisB?n.axisB.clone():new M(0,1,0),this.angle=typeof n.angle<"u"?n.angle:0}computeB(t){let e=this.a,n=this.b,i=this.axisA,r=this.axisB,o=t_,a=e_,c=this.jacobianElementA,l=this.jacobianElementB;i.cross(r,o),r.cross(i,a),c.rotational.copy(a),l.rotational.copy(o);let h=Math.cos(this.angle)-i.dot(r),u=this.computeGW(),d=this.computeGiMf();return-h*e-u*n-t*d}},t_=new M,e_=new M,vi=class extends bi{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6;super(t,e,-i,i),this.axisA=n.axisA?n.axisA.clone():new M(1,0,0),this.axisB=n.axisB?n.axisB.clone():new M(0,1,0),this.maxAngle=Math.PI/2}computeB(t){let e=this.a,n=this.b,i=this.axisA,r=this.axisB,o=n_,a=i_,c=this.jacobianElementA,l=this.jacobianElementB;i.cross(r,o),r.cross(i,a),c.rotational.copy(a),l.rotational.copy(o);let h=Math.cos(this.maxAngle)-i.dot(r),u=this.computeGW(),d=this.computeGiMf();return-h*e-u*n-t*d}},n_=new M,i_=new M,fh=class extends ur{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6,r=n.pivotA?n.pivotA.clone():new M,o=n.pivotB?n.pivotB.clone():new M;super(t,r,e,o,i),this.axisA=n.axisA?n.axisA.clone():new M,this.axisB=n.axisB?n.axisB.clone():new M,this.collideConnected=!!n.collideConnected,this.angle=typeof n.angle<"u"?n.angle:0;let a=this.coneEquation=new dh(t,e,n),c=this.twistEquation=new vi(t,e,n);this.twistAngle=typeof n.twistAngle<"u"?n.twistAngle:0,a.maxForce=0,a.minForce=-i,c.maxForce=0,c.minForce=-i,this.equations.push(a,c)}update(){let t=this.bodyA,e=this.bodyB,n=this.coneEquation,i=this.twistEquation;super.update(),t.vectorToWorldFrame(this.axisA,n.axisA),e.vectorToWorldFrame(this.axisB,n.axisB),this.axisA.tangents(i.axisA,i.axisA),t.vectorToWorldFrame(i.axisA,i.axisA),this.axisB.tangents(i.axisB,i.axisB),e.vectorToWorldFrame(i.axisB,i.axisB),n.angle=this.angle,i.maxAngle=this.twistAngle}};new M;new M;var ph=class extends hr{constructor(t,e,n,i){i===void 0&&(i=1e6),super(t,e),typeof n>"u"&&(n=t.position.distanceTo(e.position)),this.distance=n;let r=this.distanceEquation=new Oi(t,e);this.equations.push(r),r.minForce=-i,r.maxForce=i}update(){let t=this.bodyA,e=this.bodyB,n=this.distanceEquation,i=this.distance*.5,r=n.ni;e.position.vsub(t.position,r),r.normalize(),r.scale(i,n.ri),r.scale(-i,n.rj)}},mh=class extends ur{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6,r=new M,o=new M,a=new M;t.position.vadd(e.position,a),a.scale(.5,a),e.pointToLocalFrame(a,o),t.pointToLocalFrame(a,r),super(t,r,e,o,i),this.xA=t.vectorToLocalFrame(M.UNIT_X),this.xB=e.vectorToLocalFrame(M.UNIT_X),this.yA=t.vectorToLocalFrame(M.UNIT_Y),this.yB=e.vectorToLocalFrame(M.UNIT_Y),this.zA=t.vectorToLocalFrame(M.UNIT_Z),this.zB=e.vectorToLocalFrame(M.UNIT_Z);let c=this.rotationalEquation1=new vi(t,e,n),l=this.rotationalEquation2=new vi(t,e,n),h=this.rotationalEquation3=new vi(t,e,n);this.equations.push(c,l,h)}update(){let t=this.bodyA,e=this.bodyB;this.motorEquation;let n=this.rotationalEquation1,i=this.rotationalEquation2,r=this.rotationalEquation3;super.update(),t.vectorToWorldFrame(this.xA,n.axisA),e.vectorToWorldFrame(this.yB,n.axisB),t.vectorToWorldFrame(this.yA,i.axisA),e.vectorToWorldFrame(this.zB,i.axisB),t.vectorToWorldFrame(this.zA,r.axisA),e.vectorToWorldFrame(this.xB,r.axisB)}},s_=new M,r_=new M,Aa=class extends bi{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,-n,n),this.axisA=new M,this.axisB=new M,this.targetVelocity=0}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.axisA,i=this.axisB,r=this.jacobianElementA,o=this.jacobianElementB;r.rotational.copy(n),i.negate(o.rotational);let a=this.computeGW()-this.targetVelocity,c=this.computeGiMf();return-a*e-t*c}},Ca=class extends ur{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6,r=n.pivotA?n.pivotA.clone():new M,o=n.pivotB?n.pivotB.clone():new M;super(t,r,e,o,i),(this.axisA=n.axisA?n.axisA.clone():new M(1,0,0)).normalize(),(this.axisB=n.axisB?n.axisB.clone():new M(1,0,0)).normalize(),this.collideConnected=!!n.collideConnected;let l=this.rotationalEquation1=new vi(t,e,n),h=this.rotationalEquation2=new vi(t,e,n),u=this.motorEquation=new Aa(t,e,i);u.enabled=!1,this.equations.push(l,h,u)}enableMotor(){this.motorEquation.enabled=!0}disableMotor(){this.motorEquation.enabled=!1}setMotorSpeed(t){this.motorEquation.targetVelocity=t}setMotorMaxForce(t){this.motorEquation.maxForce=t,this.motorEquation.minForce=-t}update(){let t=this.bodyA,e=this.bodyB,n=this.motorEquation,i=this.rotationalEquation1,r=this.rotationalEquation2,o=o_,a=a_,c=this.axisA,l=this.axisB;super.update(),t.quaternion.vmult(c,o),e.quaternion.vmult(l,a),o.tangents(i.axisA,r.axisA),i.axisB.copy(a),r.axisB.copy(a),this.motorEquation.enabled&&(t.quaternion.vmult(this.axisA,n.axisA),e.quaternion.vmult(this.axisB,n.axisB))}},o_=new M,a_=new M,Yr=class extends bi{constructor(t,e,n){super(t,e,-n,n),this.ri=new M,this.rj=new M,this.t=new M}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,r=c_,o=l_,a=this.t;n.cross(a,r),i.cross(a,o);let c=this.jacobianElementA,l=this.jacobianElementB;a.negate(c.spatial),r.negate(c.rotational),l.spatial.copy(a),l.rotational.copy(o);let h=this.computeGW(),u=this.computeGiMf();return-h*e-t*u}},c_=new M,l_=new M,$r=class s{constructor(t,e,n){n=lr.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};$r.idCounter=0;var Zr=class s{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=s.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};Zr.idCounter=0;var gh=class{constructor(t,e,n){n===void 0&&(n={}),this.restLength=typeof n.restLength=="number"?n.restLength:1,this.stiffness=n.stiffness||100,this.damping=n.damping||1,this.bodyA=t,this.bodyB=e,this.localAnchorA=new M,this.localAnchorB=new M,n.localAnchorA&&this.localAnchorA.copy(n.localAnchorA),n.localAnchorB&&this.localAnchorB.copy(n.localAnchorB),n.worldAnchorA&&this.setWorldAnchorA(n.worldAnchorA),n.worldAnchorB&&this.setWorldAnchorB(n.worldAnchorB)}setWorldAnchorA(t){this.bodyA.pointToLocalFrame(t,this.localAnchorA)}setWorldAnchorB(t){this.bodyB.pointToLocalFrame(t,this.localAnchorB)}getWorldAnchorA(t){this.bodyA.pointToWorldFrame(this.localAnchorA,t)}getWorldAnchorB(t){this.bodyB.pointToWorldFrame(this.localAnchorB,t)}applyForce(){let t=this.stiffness,e=this.damping,n=this.restLength,i=this.bodyA,r=this.bodyB,o=h_,a=u_,c=d_,l=f_,h=__,u=p_,d=m_,f=g_,m=x_,x=y_,g=v_;this.getWorldAnchorA(u),this.getWorldAnchorB(d),u.vsub(i.position,f),d.vsub(r.position,m),d.vsub(u,o);let p=o.length();a.copy(o),a.normalize(),r.velocity.vsub(i.velocity,c),r.angularVelocity.cross(m,h),c.vadd(h,c),i.angularVelocity.cross(f,h),c.vsub(h,c),a.scale(-t*(p-n)-e*c.dot(a),l),i.force.vsub(l,i.force),r.force.vadd(l,r.force),f.cross(l,x),m.cross(l,g),i.torque.vsub(x,i.torque),r.torque.vadd(g,r.torque)}},h_=new M,u_=new M,d_=new M,f_=new M,p_=new M,m_=new M,g_=new M,x_=new M,y_=new M,v_=new M,__=new M,Ra=class{constructor(t){t===void 0&&(t={}),t=lr.defaults(t,{chassisConnectionPointLocal:new M,chassisConnectionPointWorld:new M,directionLocal:new M,directionWorld:new M,axleLocal:new M,axleWorld:new M,suspensionRestLength:1,suspensionMaxLength:2,radius:1,suspensionStiffness:100,dampingCompression:10,dampingRelaxation:10,frictionSlip:10.5,forwardAcceleration:1,sideAcceleration:1,steering:0,rotation:0,deltaRotation:0,rollInfluence:.01,maxSuspensionForce:Number.MAX_VALUE,isFrontWheel:!0,clippedInvContactDotSuspension:1,suspensionRelativeVelocity:0,suspensionForce:0,slipInfo:0,skidInfo:0,suspensionLength:0,maxSuspensionTravel:1,useCustomSlidingRotationalSpeed:!1,customSlidingRotationalSpeed:-.1}),this.maxSuspensionTravel=t.maxSuspensionTravel,this.customSlidingRotationalSpeed=t.customSlidingRotationalSpeed,this.useCustomSlidingRotationalSpeed=t.useCustomSlidingRotationalSpeed,this.sliding=!1,this.chassisConnectionPointLocal=t.chassisConnectionPointLocal.clone(),this.chassisConnectionPointWorld=t.chassisConnectionPointWorld.clone(),this.directionLocal=t.directionLocal.clone(),this.directionWorld=t.directionWorld.clone(),this.axleLocal=t.axleLocal.clone(),this.axleWorld=t.axleWorld.clone(),this.suspensionRestLength=t.suspensionRestLength,this.suspensionMaxLength=t.suspensionMaxLength,this.radius=t.radius,this.suspensionStiffness=t.suspensionStiffness,this.dampingCompression=t.dampingCompression,this.dampingRelaxation=t.dampingRelaxation,this.frictionSlip=t.frictionSlip,this.forwardAcceleration=t.forwardAcceleration,this.sideAcceleration=t.sideAcceleration,this.steering=0,this.rotation=0,this.deltaRotation=0,this.rollInfluence=t.rollInfluence,this.maxSuspensionForce=t.maxSuspensionForce,this.engineForce=0,this.brake=0,this.isFrontWheel=t.isFrontWheel,this.clippedInvContactDotSuspension=1,this.suspensionRelativeVelocity=0,this.suspensionForce=0,this.slipInfo=0,this.skidInfo=0,this.suspensionLength=0,this.sideImpulse=0,this.forwardImpulse=0,this.raycastResult=new Hi,this.worldTransform=new ue,this.isInContact=!1}updateWheel(t){let e=this.raycastResult;if(this.isInContact){let n=e.hitNormalWorld.dot(e.directionWorld);e.hitPointWorld.vsub(t.position,kd),t.getVelocityAtWorldPoint(kd,zd);let i=e.hitNormalWorld.dot(zd);if(n>=-.1)this.suspensionRelativeVelocity=0,this.clippedInvContactDotSuspension=1/.1;else{let r=-1/n;this.suspensionRelativeVelocity=i*r,this.clippedInvContactDotSuspension=r}}else e.suspensionLength=this.suspensionRestLength,this.suspensionRelativeVelocity=0,e.directionWorld.scale(-1,e.hitNormalWorld),this.clippedInvContactDotSuspension=1}},zd=new M,kd=new M,xh=class{constructor(t){this.chassisBody=t.chassisBody,this.wheelInfos=[],this.sliding=!1,this.world=null,this.indexRightAxis=typeof t.indexRightAxis<"u"?t.indexRightAxis:2,this.indexForwardAxis=typeof t.indexForwardAxis<"u"?t.indexForwardAxis:0,this.indexUpAxis=typeof t.indexUpAxis<"u"?t.indexUpAxis:1,this.constraints=[],this.preStepCallback=()=>{},this.currentVehicleSpeedKmHour=0,this.numWheelsOnGround=0}addWheel(t){t===void 0&&(t={});let e=new Ra(t),n=this.wheelInfos.length;return this.wheelInfos.push(e),n}setSteeringValue(t,e){let n=this.wheelInfos[e];n.steering=t}applyEngineForce(t,e){this.wheelInfos[e].engineForce=t}setBrake(t,e){this.wheelInfos[e].brake=t}addToWorld(t){t.addBody(this.chassisBody);let e=this;this.preStepCallback=()=>{e.updateVehicle(t.dt)},t.addEventListener("preStep",this.preStepCallback),this.world=t}getVehicleAxisWorld(t,e){e.set(t===0?1:0,t===1?1:0,t===2?1:0),this.chassisBody.vectorToWorldFrame(e,e)}updateVehicle(t){let e=this.wheelInfos,n=e.length,i=this.chassisBody;for(let u=0;u<n;u++)this.updateWheelTransform(u);this.currentVehicleSpeedKmHour=3.6*i.velocity.length();let r=new M;this.getVehicleAxisWorld(this.indexForwardAxis,r),r.dot(i.velocity)<0&&(this.currentVehicleSpeedKmHour*=-1);for(let u=0;u<n;u++)this.castRay(e[u]);this.updateSuspension(t);let o=new M,a=new M;for(let u=0;u<n;u++){let d=e[u],f=d.suspensionForce;f>d.maxSuspensionForce&&(f=d.maxSuspensionForce),d.raycastResult.hitNormalWorld.scale(f*t,o),d.raycastResult.hitPointWorld.vsub(i.position,a),i.applyImpulse(o,a)}this.updateFriction(t);let c=new M,l=new M,h=new M;for(let u=0;u<n;u++){let d=e[u];i.getVelocityAtWorldPoint(d.chassisConnectionPointWorld,h);let f=1;switch(this.indexUpAxis){case 1:f=-1;break}if(d.isInContact){this.getVehicleAxisWorld(this.indexForwardAxis,l);let m=l.dot(d.raycastResult.hitNormalWorld);d.raycastResult.hitNormalWorld.scale(m,c),l.vsub(c,l);let x=l.dot(h);d.deltaRotation=f*x*t/d.radius}(d.sliding||!d.isInContact)&&d.engineForce!==0&&d.useCustomSlidingRotationalSpeed&&(d.deltaRotation=(d.engineForce>0?1:-1)*d.customSlidingRotationalSpeed*t),Math.abs(d.brake)>Math.abs(d.engineForce)&&(d.deltaRotation=0),d.rotation+=d.deltaRotation,d.deltaRotation*=.99}}updateSuspension(t){let n=this.chassisBody.mass,i=this.wheelInfos,r=i.length;for(let o=0;o<r;o++){let a=i[o];if(a.isInContact){let c,l=a.suspensionRestLength,h=a.suspensionLength,u=l-h;c=a.suspensionStiffness*u*a.clippedInvContactDotSuspension;let d=a.suspensionRelativeVelocity,f;d<0?f=a.dampingCompression:f=a.dampingRelaxation,c-=f*d,a.suspensionForce=c*n,a.suspensionForce<0&&(a.suspensionForce=0)}else a.suspensionForce=0}}removeFromWorld(t){this.constraints,t.removeBody(this.chassisBody),t.removeEventListener("preStep",this.preStepCallback),this.world=null}castRay(t){let e=S_,n=E_;this.updateWheelTransformWorld(t);let i=this.chassisBody,r=-1,o=t.suspensionRestLength+t.radius;t.directionWorld.scale(o,e);let a=t.chassisConnectionPointWorld;a.vadd(e,n);let c=t.raycastResult;c.reset();let l=i.collisionResponse;i.collisionResponse=!1,this.world.rayTest(a,n,c),i.collisionResponse=l;let h=c.body;if(t.raycastResult.groundObject=0,h){r=c.distance,t.raycastResult.hitNormalWorld=c.hitNormalWorld,t.isInContact=!0;let u=c.distance;t.suspensionLength=u-t.radius;let d=t.suspensionRestLength-t.maxSuspensionTravel,f=t.suspensionRestLength+t.maxSuspensionTravel;t.suspensionLength<d&&(t.suspensionLength=d),t.suspensionLength>f&&(t.suspensionLength=f,t.raycastResult.reset());let m=t.raycastResult.hitNormalWorld.dot(t.directionWorld),x=new M;i.getVelocityAtWorldPoint(t.raycastResult.hitPointWorld,x);let g=t.raycastResult.hitNormalWorld.dot(x);if(m>=-.1)t.suspensionRelativeVelocity=0,t.clippedInvContactDotSuspension=1/.1;else{let p=-1/m;t.suspensionRelativeVelocity=g*p,t.clippedInvContactDotSuspension=p}}else t.suspensionLength=t.suspensionRestLength+0*t.maxSuspensionTravel,t.suspensionRelativeVelocity=0,t.directionWorld.scale(-1,t.raycastResult.hitNormalWorld),t.clippedInvContactDotSuspension=1;return r}updateWheelTransformWorld(t){t.isInContact=!1;let e=this.chassisBody;e.pointToWorldFrame(t.chassisConnectionPointLocal,t.chassisConnectionPointWorld),e.vectorToWorldFrame(t.directionLocal,t.directionWorld),e.vectorToWorldFrame(t.axleLocal,t.axleWorld)}updateWheelTransform(t){let e=b_,n=M_,i=w_,r=this.wheelInfos[t];this.updateWheelTransformWorld(r),r.directionLocal.scale(-1,e),n.copy(r.axleLocal),e.cross(n,i),i.normalize(),n.normalize();let o=r.steering,a=new Xe;a.setFromAxisAngle(e,o);let c=new Xe;c.setFromAxisAngle(n,r.rotation);let l=r.worldTransform.quaternion;this.chassisBody.quaternion.mult(a,l),l.mult(c,l),l.normalize();let h=r.worldTransform.position;h.copy(r.directionWorld),h.scale(r.suspensionLength,h),h.vadd(r.chassisConnectionPointWorld,h)}getWheelTransformWorld(t){return this.wheelInfos[t].worldTransform}updateFriction(t){let e=A_,n=this.wheelInfos,i=n.length,r=this.chassisBody,o=R_,a=C_;this.numWheelsOnGround=0;for(let h=0;h<i;h++){let u=n[h];u.raycastResult.body&&this.numWheelsOnGround++,u.sideImpulse=0,u.forwardImpulse=0,o[h]||(o[h]=new M),a[h]||(a[h]=new M)}for(let h=0;h<i;h++){let u=n[h],d=u.raycastResult.body;if(d){let f=a[h];this.getWheelTransformWorld(h).vectorToWorldFrame(T_[this.indexRightAxis],f);let x=u.raycastResult.hitNormalWorld,g=f.dot(x);x.scale(g,e),f.vsub(e,f),f.normalize(),x.cross(f,o[h]),o[h].normalize(),u.sideImpulse=V_(r,u.raycastResult.hitPointWorld,d,u.raycastResult.hitPointWorld,f),u.sideImpulse*=I_}}let c=1,l=.5;this.sliding=!1;for(let h=0;h<i;h++){let u=n[h],d=u.raycastResult.body,f=0;if(u.slipInfo=1,d){let x=u.brake?u.brake:0;f=D_(r,d,u.raycastResult.hitPointWorld,o[h],x),f+=u.engineForce*t;let g=x/f;u.slipInfo*=g}if(u.forwardImpulse=0,u.skidInfo=1,d){u.skidInfo=1;let m=u.suspensionForce*t*u.frictionSlip,g=m*m;u.forwardImpulse=f;let p=u.forwardImpulse*l/u.forwardAcceleration,y=u.sideImpulse*c/u.sideAcceleration,w=p*p+y*y;if(u.sliding=!1,w>g){this.sliding=!0,u.sliding=!0;let b=m/Math.sqrt(w);u.skidInfo*=b}}}if(this.sliding)for(let h=0;h<i;h++){let u=n[h];u.sideImpulse!==0&&u.skidInfo<1&&(u.forwardImpulse*=u.skidInfo,u.sideImpulse*=u.skidInfo)}for(let h=0;h<i;h++){let u=n[h],d=new M;if(u.raycastResult.hitPointWorld.vsub(r.position,d),u.forwardImpulse!==0){let f=new M;o[h].scale(u.forwardImpulse,f),r.applyImpulse(f,d)}if(u.sideImpulse!==0){let f=u.raycastResult.body,m=new M;u.raycastResult.hitPointWorld.vsub(f.position,m);let x=new M;a[h].scale(u.sideImpulse,x),r.vectorToLocalFrame(d,d),d["xyz"[this.indexUpAxis]]*=u.rollInfluence,r.vectorToWorldFrame(d,d),r.applyImpulse(x,d),x.scale(-1,x),f.applyImpulse(x,m)}}}};new M;new M;new M;var b_=new M,M_=new M,w_=new M;new yn;new M;var S_=new M,E_=new M,T_=[new M(1,0,0),new M(0,1,0),new M(0,0,1)],A_=new M,C_=[],R_=[],I_=1,P_=new M,L_=new M,N_=new M;function D_(s,t,e,n,i){let r=0,o=e,a=P_,c=L_,l=N_;s.getVelocityAtWorldPoint(o,a),t.getVelocityAtWorldPoint(o,c),a.vsub(c,l);let h=n.dot(l),u=Od(s,e,n),d=Od(t,e,n),m=1/(u+d);return r=-h*m,i<r&&(r=i),r<-i&&(r=-i),r}var F_=new M,B_=new M,U_=new M,z_=new M;function Od(s,t,e){let n=F_,i=B_,r=U_,o=z_;return t.vsub(s.position,n),n.cross(e,i),s.invInertiaWorld.vmult(i,o),o.cross(n,r),s.invMass+e.dot(r)}var k_=new M,O_=new M,H_=new M;function V_(s,t,e,n,i){if(i.lengthSquared()>1.1)return 0;let o=k_,a=O_,c=H_;s.getVelocityAtWorldPoint(t,o),e.getVelocityAtWorldPoint(n,a),o.vsub(a,c);let l=i.dot(c),h=.2,u=1/(s.invMass+e.invMass);return-h*l*u}var Ia=class extends Ft{constructor(t){if(super({type:Ft.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new M);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let c=o[a];n[c]=t[c]-r,i[c]=t[c]+r}}},yh=class{constructor(t){t===void 0&&(t={}),this.wheelBodies=[],this.coordinateSystem=typeof t.coordinateSystem<"u"?t.coordinateSystem.clone():new M(1,2,3),t.chassisBody?this.chassisBody=t.chassisBody:this.chassisBody=new ae({mass:1,shape:new qr(new M(5,.5,2))}),this.constraints=[],this.wheelAxes=[],this.wheelForces=[]}addWheel(t){t===void 0&&(t={});let e;t.body?e=t.body:e=new ae({mass:1,shape:new Ia(1.2)}),this.wheelBodies.push(e),this.wheelForces.push(0);let n=typeof t.position<"u"?t.position.clone():new M,i=new M;this.chassisBody.pointToWorldFrame(n,i),e.position.set(i.x,i.y,i.z);let r=typeof t.axis<"u"?t.axis.clone():new M(0,0,1);this.wheelAxes.push(r);let o=new Ca(this.chassisBody,e,{pivotA:n,axisA:r,pivotB:M.ZERO,axisB:r,collideConnected:!1});return this.constraints.push(o),this.wheelBodies.length-1}setSteeringValue(t,e){let n=this.wheelAxes[e],i=Math.cos(t),r=Math.sin(t),o=n.x,a=n.z;this.constraints[e].axisA.set(-i*o+r*a,0,r*o+i*a)}setMotorSpeed(t,e){let n=this.constraints[e];n.enableMotor(),n.motorTargetVelocity=t}disableMotor(t){this.constraints[t].disableMotor()}setWheelForce(t,e){this.wheelForces[e]=t}applyWheelForce(t,e){let n=this.wheelAxes[e],i=this.wheelBodies[e],r=i.torque;n.scale(t,_a),i.vectorToWorldFrame(_a,_a),r.vadd(_a,r)}addToWorld(t){let e=this.constraints,n=this.wheelBodies.concat([this.chassisBody]);for(let i=0;i<n.length;i++)t.addBody(n[i]);for(let i=0;i<e.length;i++)t.addConstraint(e[i]);t.addEventListener("preStep",this._update.bind(this))}_update(){let t=this.wheelForces;for(let e=0;e<t.length;e++)this.applyWheelForce(t[e],e)}removeFromWorld(t){let e=this.constraints,n=this.wheelBodies.concat([this.chassisBody]);for(let i=0;i<n.length;i++)t.removeBody(n[i]);for(let i=0;i<e.length;i++)t.removeConstraint(e[i])}getWheelSpeed(t){let e=this.wheelAxes[t],i=this.wheelBodies[t].angularVelocity;return this.chassisBody.vectorToWorldFrame(e,Hd),i.dot(Hd)}},_a=new M,Hd=new M,vh=class{constructor(){this.particles=[],this.density=1,this.smoothingRadius=1,this.speedOfSound=1,this.viscosity=.01,this.eps=1e-6,this.pressures=[],this.densities=[],this.neighbors=[]}add(t){this.particles.push(t),this.neighbors.length<this.particles.length&&this.neighbors.push([])}remove(t){let e=this.particles.indexOf(t);e!==-1&&(this.particles.splice(e,1),this.neighbors.length>this.particles.length&&this.neighbors.pop())}getNeighbors(t,e){let n=this.particles.length,i=t.id,r=this.smoothingRadius*this.smoothingRadius,o=G_;for(let a=0;a!==n;a++){let c=this.particles[a];c.position.vsub(t.position,o),i!==c.id&&o.lengthSquared()<r&&e.push(c)}}update(){let t=this.particles.length,e=W_,n=this.speedOfSound,i=this.eps;for(let h=0;h!==t;h++){let u=this.particles[h],d=this.neighbors[h];d.length=0,this.getNeighbors(u,d),d.push(this.particles[h]);let f=d.length,m=0;for(let x=0;x!==f;x++){u.position.vsub(d[x].position,e);let g=e.length(),p=this.w(g);m+=d[x].mass*p}this.densities[h]=m,this.pressures[h]=n*n*(this.densities[h]-this.density)}let r=q_,o=X_,a=Y_,c=$_,l=Z_;for(let h=0;h!==t;h++){let u=this.particles[h];r.set(0,0,0),o.set(0,0,0);let d,f,m=this.neighbors[h],x=m.length;for(let g=0;g!==x;g++){let p=m[g];u.position.vsub(p.position,c);let y=c.length();d=-p.mass*(this.pressures[h]/(this.densities[h]*this.densities[h]+i)+this.pressures[g]/(this.densities[g]*this.densities[g]+i)),this.gradw(c,a),a.scale(d,a),r.vadd(a,r),p.velocity.vsub(u.velocity,l),l.scale(1/(1e-4+this.densities[h]*this.densities[g])*this.viscosity*p.mass,l),f=this.nablaw(y),l.scale(f,l),o.vadd(l,o)}o.scale(u.mass,o),r.scale(u.mass,r),u.force.vadd(o,u.force),u.force.vadd(r,u.force)}}w(t){let e=this.smoothingRadius;return 315/(64*Math.PI*e**9)*(e*e-t*t)**3}gradw(t,e){let n=t.length(),i=this.smoothingRadius;t.scale(945/(32*Math.PI*i**9)*(i*i-n*n)**2,e)}nablaw(t){let e=this.smoothingRadius;return 945/(32*Math.PI*e**9)*(e*e-t*t)*(7*t*t-3*e*e)}},G_=new M,W_=new M,q_=new M,X_=new M,Y_=new M,$_=new M,Z_=new M,_h=class extends ds{constructor(t,e,n,i){if(t===void 0&&(t=1),e===void 0&&(e=1),n===void 0&&(n=1),i===void 0&&(i=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=i,o=[],a=[],c=[],l=[],h=[],u=Math.cos,d=Math.sin;o.push(new M(-e*d(0),-n*.5,e*u(0))),l.push(0),o.push(new M(-t*d(0),n*.5,t*u(0))),h.push(1);for(let m=0;m<r;m++){let x=2*Math.PI/r*(m+1),g=2*Math.PI/r*(m+.5);m<r-1?(o.push(new M(-e*d(x),-n*.5,e*u(x))),l.push(2*m+2),o.push(new M(-t*d(x),n*.5,t*u(x))),h.push(2*m+3),c.push([2*m,2*m+1,2*m+3,2*m+2])):c.push([2*m,2*m+1,1,0]),(r%2===1||m<r/2)&&a.push(new M(-d(g),0,u(g)))}c.push(l),a.push(new M(0,1,0));let f=[];for(let m=0;m<h.length;m++)f.push(h[h.length-m-1]);c.push(f),super({vertices:o,faces:c,axes:a}),this.type=Ft.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=n,this.numSegments=i}},bh=class extends Ft{constructor(){super({type:Ft.types.PARTICLE})}calculateLocalInertia(t,e){return e===void 0&&(e=new M),e.set(0,0,0),e}volume(){return 0}updateBoundingSphereRadius(){this.boundingSphereRadius=0}calculateWorldAABB(t,e,n,i){n.copy(t),i.copy(t)}},Mh=class extends Ft{constructor(){super({type:Ft.types.PLANE}),this.worldNormal=new M,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new M),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){pi.set(0,0,1),e.vmult(pi,pi);let r=Number.MAX_VALUE;n.set(-r,-r,-r),i.set(r,r,r),pi.x===1?i.x=t.x:pi.x===-1&&(n.x=t.x),pi.y===1?i.y=t.y:pi.y===-1&&(n.y=t.y),pi.z===1?i.z=t.z:pi.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},pi=new M,wh=class extends Ft{constructor(t,e){e===void 0&&(e={}),e=lr.defaults(e,{maxValue:null,minValue:null,elementSize:1}),super({type:Ft.types.HEIGHTFIELD}),this.data=t,this.maxValue=e.maxValue,this.minValue=e.minValue,this.elementSize=e.elementSize,e.minValue===null&&this.updateMinValue(),e.maxValue===null&&this.updateMaxValue(),this.cacheEnabled=!0,this.pillarConvex=new ds,this.pillarOffset=new M,this.updateBoundingSphereRadius(),this._cachedPillars={}}update(){this._cachedPillars={}}updateMinValue(){let t=this.data,e=t[0][0];for(let n=0;n!==t.length;n++)for(let i=0;i!==t[n].length;i++){let r=t[n][i];r<e&&(e=r)}this.minValue=e}updateMaxValue(){let t=this.data,e=t[0][0];for(let n=0;n!==t.length;n++)for(let i=0;i!==t[n].length;i++){let r=t[n][i];r>e&&(e=r)}this.maxValue=e}setHeightValueAtIndex(t,e,n){let i=this.data;i[t][e]=n,this.clearCachedConvexTrianglePillar(t,e,!1),t>0&&(this.clearCachedConvexTrianglePillar(t-1,e,!0),this.clearCachedConvexTrianglePillar(t-1,e,!1)),e>0&&(this.clearCachedConvexTrianglePillar(t,e-1,!0),this.clearCachedConvexTrianglePillar(t,e-1,!1)),e>0&&t>0&&this.clearCachedConvexTrianglePillar(t-1,e-1,!0)}getRectMinMax(t,e,n,i,r){r===void 0&&(r=[]);let o=this.data,a=this.minValue;for(let c=t;c<=n;c++)for(let l=e;l<=i;l++){let h=o[c][l];h>a&&(a=h)}r[0]=this.minValue,r[1]=a}getIndexOfPosition(t,e,n,i){let r=this.elementSize,o=this.data,a=Math.floor(t/r),c=Math.floor(e/r);return n[0]=a,n[1]=c,i&&(a<0&&(a=0),c<0&&(c=0),a>=o.length-1&&(a=o.length-1),c>=o[0].length-1&&(c=o[0].length-1)),!(a<0||c<0||a>=o.length-1||c>=o[0].length-1)}getTriangleAt(t,e,n,i,r,o){let a=Vd;this.getIndexOfPosition(t,e,a,n);let c=a[0],l=a[1],h=this.data;n&&(c=Math.min(h.length-2,Math.max(0,c)),l=Math.min(h[0].length-2,Math.max(0,l)));let u=this.elementSize,d=(t/u-c)**2+(e/u-l)**2,f=(t/u-(c+1))**2+(e/u-(l+1))**2,m=d>f;return this.getTriangle(c,l,m,i,r,o),m}getNormalAt(t,e,n,i){let r=Q_,o=tb,a=eb,c=nb,l=ib;this.getTriangleAt(t,e,n,r,o,a),o.vsub(r,c),a.vsub(r,l),c.cross(l,i),i.normalize()}getAabbAtIndex(t,e,n){let{lowerBound:i,upperBound:r}=n,o=this.data,a=this.elementSize;i.set(t*a,e*a,o[t][e]),r.set((t+1)*a,(e+1)*a,o[t+1][e+1])}getHeightAt(t,e,n){let i=this.data,r=j_,o=J_,a=K_,c=Vd;this.getIndexOfPosition(t,e,c,n);let l=c[0],h=c[1];n&&(l=Math.min(i.length-2,Math.max(0,l)),h=Math.min(i[0].length-2,Math.max(0,h)));let u=this.getTriangleAt(t,e,n,r,o,a);sb(t,e,r.x,r.y,o.x,o.y,a.x,a.y,Gd);let d=Gd;return u?i[l+1][h+1]*d.x+i[l][h+1]*d.y+i[l+1][h]*d.z:i[l][h]*d.x+i[l+1][h]*d.y+i[l][h+1]*d.z}getCacheConvexTrianglePillarKey(t,e,n){return`${t}_${e}_${n?1:0}`}getCachedConvexTrianglePillar(t,e,n){return this._cachedPillars[this.getCacheConvexTrianglePillarKey(t,e,n)]}setCachedConvexTrianglePillar(t,e,n,i,r){this._cachedPillars[this.getCacheConvexTrianglePillarKey(t,e,n)]={convex:i,offset:r}}clearCachedConvexTrianglePillar(t,e,n){delete this._cachedPillars[this.getCacheConvexTrianglePillarKey(t,e,n)]}getTriangle(t,e,n,i,r,o){let a=this.data,c=this.elementSize;n?(i.set((t+1)*c,(e+1)*c,a[t+1][e+1]),r.set(t*c,(e+1)*c,a[t][e+1]),o.set((t+1)*c,e*c,a[t+1][e])):(i.set(t*c,e*c,a[t][e]),r.set((t+1)*c,e*c,a[t+1][e]),o.set(t*c,(e+1)*c,a[t][e+1]))}getConvexTrianglePillar(t,e,n){let i=this.pillarConvex,r=this.pillarOffset;if(this.cacheEnabled){let u=this.getCachedConvexTrianglePillar(t,e,n);if(u){this.pillarConvex=u.convex,this.pillarOffset=u.offset;return}i=new ds,r=new M,this.pillarConvex=i,this.pillarOffset=r}let o=this.data,a=this.elementSize,c=i.faces;i.vertices.length=6;for(let u=0;u<6;u++)i.vertices[u]||(i.vertices[u]=new M);c.length=5;for(let u=0;u<5;u++)c[u]||(c[u]=[]);let l=i.vertices,h=(Math.min(o[t][e],o[t+1][e],o[t][e+1],o[t+1][e+1])-this.minValue)/2+this.minValue;n?(r.set((t+.75)*a,(e+.75)*a,h),l[0].set(.25*a,.25*a,o[t+1][e+1]-h),l[1].set(-.75*a,.25*a,o[t][e+1]-h),l[2].set(.25*a,-.75*a,o[t+1][e]-h),l[3].set(.25*a,.25*a,-Math.abs(h)-1),l[4].set(-.75*a,.25*a,-Math.abs(h)-1),l[5].set(.25*a,-.75*a,-Math.abs(h)-1),c[0][0]=0,c[0][1]=1,c[0][2]=2,c[1][0]=5,c[1][1]=4,c[1][2]=3,c[2][0]=2,c[2][1]=5,c[2][2]=3,c[2][3]=0,c[3][0]=3,c[3][1]=4,c[3][2]=1,c[3][3]=0,c[4][0]=1,c[4][1]=4,c[4][2]=5,c[4][3]=2):(r.set((t+.25)*a,(e+.25)*a,h),l[0].set(-.25*a,-.25*a,o[t][e]-h),l[1].set(.75*a,-.25*a,o[t+1][e]-h),l[2].set(-.25*a,.75*a,o[t][e+1]-h),l[3].set(-.25*a,-.25*a,-Math.abs(h)-1),l[4].set(.75*a,-.25*a,-Math.abs(h)-1),l[5].set(-.25*a,.75*a,-Math.abs(h)-1),c[0][0]=0,c[0][1]=1,c[0][2]=2,c[1][0]=5,c[1][1]=4,c[1][2]=3,c[2][0]=0,c[2][1]=2,c[2][2]=5,c[2][3]=3,c[3][0]=1,c[3][1]=0,c[3][2]=3,c[3][3]=4,c[4][0]=4,c[4][1]=5,c[4][2]=2,c[4][3]=1),i.computeNormals(),i.computeEdges(),i.updateBoundingSphereRadius(),this.setCachedConvexTrianglePillar(t,e,n,i,r)}calculateLocalInertia(t,e){return e===void 0&&(e=new M),e.set(0,0,0),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){n.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE),i.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE)}updateBoundingSphereRadius(){let t=this.data,e=this.elementSize;this.boundingSphereRadius=new M(t.length*e,t[0].length*e,Math.max(Math.abs(this.maxValue),Math.abs(this.minValue))).length()}setHeightsFromImage(t,e){let{x:n,z:i,y:r}=e,o=document.createElement("canvas");o.width=t.width,o.height=t.height;let a=o.getContext("2d");a.drawImage(t,0,0);let c=a.getImageData(0,0,t.width,t.height),l=this.data;l.length=0,this.elementSize=Math.abs(n)/c.width;for(let h=0;h<c.height;h++){let u=[];for(let d=0;d<c.width;d++){let f=c.data[(h*c.height+d)*4],m=c.data[(h*c.height+d)*4+1],x=c.data[(h*c.height+d)*4+2],g=(f+m+x)/4/255*i;n<0?u.push(g):u.unshift(g)}r<0?l.unshift(u):l.push(u)}this.updateMaxValue(),this.updateMinValue(),this.update()}},Vd=[],Gd=new M,j_=new M,J_=new M,K_=new M,Q_=new M,tb=new M,eb=new M,nb=new M,ib=new M;function sb(s,t,e,n,i,r,o,a,c){c.x=((r-a)*(s-o)+(o-i)*(t-a))/((r-a)*(e-o)+(o-i)*(n-a)),c.y=((a-n)*(s-o)+(e-o)*(t-a))/((r-a)*(e-o)+(o-i)*(n-a)),c.z=1-c.x-c.y}var Sh=class s{constructor(t){t===void 0&&(t={}),this.root=t.root||null,this.aabb=t.aabb?t.aabb.clone():new Se,this.data=[],this.children=[]}reset(){this.children.length=this.data.length=0}insert(t,e,n){n===void 0&&(n=0);let i=this.data;if(!this.aabb.contains(t))return!1;let r=this.children,o=this.maxDepth||this.root.maxDepth;if(n<o){let a=!1;r.length||(this.subdivide(),a=!0);for(let c=0;c!==8;c++)if(r[c].insert(t,e,n+1))return!0;a&&(r.length=0)}return i.push(e),!0}subdivide(){let t=this.aabb,e=t.lowerBound,n=t.upperBound,i=this.children;i.push(new s({aabb:new Se({lowerBound:new M(0,0,0)})}),new s({aabb:new Se({lowerBound:new M(1,0,0)})}),new s({aabb:new Se({lowerBound:new M(1,1,0)})}),new s({aabb:new Se({lowerBound:new M(1,1,1)})}),new s({aabb:new Se({lowerBound:new M(0,1,1)})}),new s({aabb:new Se({lowerBound:new M(0,0,1)})}),new s({aabb:new Se({lowerBound:new M(1,0,1)})}),new s({aabb:new Se({lowerBound:new M(0,1,0)})})),n.vsub(e,cs),cs.scale(.5,cs);let r=this.root||this;for(let o=0;o!==8;o++){let a=i[o];a.root=r;let c=a.aabb.lowerBound;c.x*=cs.x,c.y*=cs.y,c.z*=cs.z,c.vadd(e,c),c.vadd(cs,a.aabb.upperBound)}}aabbQuery(t,e){this.data,this.children;let n=[this];for(;n.length;){let i=n.pop();i.aabb.overlaps(t)&&Array.prototype.push.apply(e,i.data),Array.prototype.push.apply(n,i.children)}return e}rayQuery(t,e,n){return t.getAABB(ba),ba.toLocalFrame(e,ba),this.aabbQuery(ba,n),n}removeEmptyNodes(){for(let t=this.children.length-1;t>=0;t--)this.children[t].removeEmptyNodes(),!this.children[t].children.length&&!this.children[t].data.length&&this.children.splice(t,1)}},Eh=class extends Sh{constructor(t,e){e===void 0&&(e={}),super({root:null,aabb:t}),this.maxDepth=typeof e.maxDepth<"u"?e.maxDepth:8}},cs=new M,ba=new Se,Th=class s extends Ft{constructor(t,e){super({type:Ft.types.TRIMESH}),this.vertices=new Float32Array(t),this.indices=new Int16Array(e),this.normals=new Float32Array(e.length),this.aabb=new Se,this.edges=null,this.scale=new M(1,1,1),this.tree=new Eh,this.updateEdges(),this.updateNormals(),this.updateAABB(),this.updateBoundingSphereRadius(),this.updateTree()}updateTree(){let t=this.tree;t.reset(),t.aabb.copy(this.aabb);let e=this.scale;t.aabb.lowerBound.x*=1/e.x,t.aabb.lowerBound.y*=1/e.y,t.aabb.lowerBound.z*=1/e.z,t.aabb.upperBound.x*=1/e.x,t.aabb.upperBound.y*=1/e.y,t.aabb.upperBound.z*=1/e.z;let n=new Se,i=new M,r=new M,o=new M,a=[i,r,o];for(let c=0;c<this.indices.length/3;c++){let l=c*3;this._getUnscaledVertex(this.indices[l],i),this._getUnscaledVertex(this.indices[l+1],r),this._getUnscaledVertex(this.indices[l+2],o),n.setFromPoints(a),t.insert(n,c)}t.removeEmptyNodes()}getTrianglesInAABB(t,e){Ma.copy(t);let n=this.scale,i=n.x,r=n.y,o=n.z,a=Ma.lowerBound,c=Ma.upperBound;return a.x/=i,a.y/=r,a.z/=o,c.x/=i,c.y/=r,c.z/=o,this.tree.aabbQuery(Ma,e)}setScale(t){let e=this.scale.x===this.scale.y&&this.scale.y===this.scale.z,n=t.x===t.y&&t.y===t.z;e&&n||this.updateNormals(),this.scale.copy(t),this.updateAABB(),this.updateBoundingSphereRadius()}updateNormals(){let t=rb,e=this.normals;for(let n=0;n<this.indices.length/3;n++){let i=n*3,r=this.indices[i],o=this.indices[i+1],a=this.indices[i+2];this.getVertex(r,Xd),this.getVertex(o,Yd),this.getVertex(a,$d),s.computeNormal(Yd,Xd,$d,t),e[i]=t.x,e[i+1]=t.y,e[i+2]=t.z}}updateEdges(){let t={},e=(i,r)=>{let o=i<r?`${i}_${r}`:`${r}_${i}`;t[o]=!0};for(let i=0;i<this.indices.length/3;i++){let r=i*3,o=this.indices[r],a=this.indices[r+1],c=this.indices[r+2];e(o,a),e(a,c),e(c,o)}let n=Object.keys(t);this.edges=new Int16Array(n.length*2);for(let i=0;i<n.length;i++){let r=n[i].split("_");this.edges[2*i]=parseInt(r[0],10),this.edges[2*i+1]=parseInt(r[1],10)}}getEdgeVertex(t,e,n){let i=this.edges[t*2+(e?1:0)];this.getVertex(i,n)}getEdgeVector(t,e){let n=ob,i=ab;this.getEdgeVertex(t,0,n),this.getEdgeVertex(t,1,i),i.vsub(n,e)}static computeNormal(t,e,n,i){e.vsub(t,qd),n.vsub(e,Wd),Wd.cross(qd,i),i.isZero()||i.normalize()}getVertex(t,e){let n=this.scale;return this._getUnscaledVertex(t,e),e.x*=n.x,e.y*=n.y,e.z*=n.z,e}_getUnscaledVertex(t,e){let n=t*3,i=this.vertices;return e.set(i[n],i[n+1],i[n+2])}getWorldVertex(t,e,n,i){return this.getVertex(t,i),ue.pointToWorldFrame(e,n,i,i),i}getTriangleVertices(t,e,n,i){let r=t*3;this.getVertex(this.indices[r],e),this.getVertex(this.indices[r+1],n),this.getVertex(this.indices[r+2],i)}getNormal(t,e){let n=t*3;return e.set(this.normals[n],this.normals[n+1],this.normals[n+2])}calculateLocalInertia(t,e){this.computeLocalAABB(ls);let n=ls.upperBound.x-ls.lowerBound.x,i=ls.upperBound.y-ls.lowerBound.y,r=ls.upperBound.z-ls.lowerBound.z;return e.set(1/12*t*(2*i*2*i+2*r*2*r),1/12*t*(2*n*2*n+2*r*2*r),1/12*t*(2*i*2*i+2*n*2*n))}computeLocalAABB(t){let e=t.lowerBound,n=t.upperBound,i=this.vertices.length;this.vertices;let r=cb;this.getVertex(0,r),e.copy(r),n.copy(r);for(let o=0;o!==i;o++)this.getVertex(o,r),r.x<e.x?e.x=r.x:r.x>n.x&&(n.x=r.x),r.y<e.y?e.y=r.y:r.y>n.y&&(n.y=r.y),r.z<e.z?e.z=r.z:r.z>n.z&&(n.z=r.z)}updateAABB(){this.computeLocalAABB(this.aabb)}updateBoundingSphereRadius(){let t=0,e=this.vertices,n=new M;for(let i=0,r=e.length/3;i!==r;i++){this.getVertex(i,n);let o=n.lengthSquared();o>t&&(t=o)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let r=lb,o=hb;r.position=t,r.quaternion=e,this.aabb.toWorldFrame(r,o),n.copy(o.lowerBound),i.copy(o.upperBound)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}static createTorus(t,e,n,i,r){t===void 0&&(t=1),e===void 0&&(e=.5),n===void 0&&(n=8),i===void 0&&(i=6),r===void 0&&(r=Math.PI*2);let o=[],a=[];for(let c=0;c<=n;c++)for(let l=0;l<=i;l++){let h=l/i*r,u=c/n*Math.PI*2,d=(t+e*Math.cos(u))*Math.cos(h),f=(t+e*Math.cos(u))*Math.sin(h),m=e*Math.sin(u);o.push(d,f,m)}for(let c=1;c<=n;c++)for(let l=1;l<=i;l++){let h=(i+1)*c+l-1,u=(i+1)*(c-1)+l-1,d=(i+1)*(c-1)+l,f=(i+1)*c+l;a.push(h,u,f),a.push(u,d,f)}return new s(o,a)}},rb=new M,Ma=new Se,ob=new M,ab=new M,Wd=new M,qd=new M,Xd=new M,Yd=new M,$d=new M,ls=new Se,cb=new M,lb=new ue,hb=new Se,jr=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},Pa=class extends jr{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,c=e.bodies,l=c.length,h=t,u,d,f,m,x,g;if(a!==0)for(let b=0;b!==l;b++)c[b].updateSolveMassProperties();let p=db,y=fb,w=ub;p.length=a,y.length=a,w.length=a;for(let b=0;b!==a;b++){let N=o[b];w[b]=0,y[b]=N.computeB(h),p[b]=1/N.computeC()}if(a!==0){for(let A=0;A!==l;A++){let L=c[A],E=L.vlambda,_=L.wlambda;E.set(0,0,0),_.set(0,0,0)}for(n=0;n!==i;n++){m=0;for(let A=0;A!==a;A++){let L=o[A];u=y[A],d=p[A],g=w[A],x=L.computeGWlambda(),f=d*(u-x-L.eps*g),g+f<L.minForce?f=L.minForce-g:g+f>L.maxForce&&(f=L.maxForce-g),w[A]+=f,m+=f>0?f:-f,L.addToWlambda(f)}if(m*m<r)break}for(let A=0;A!==l;A++){let L=c[A],E=L.velocity,_=L.angularVelocity;L.vlambda.vmul(L.linearFactor,L.vlambda),E.vadd(L.vlambda,E),L.wlambda.vmul(L.angularFactor,L.wlambda),_.vadd(L.wlambda,_)}let b=o.length,N=1/h;for(;b--;)o[b].multiplier=w[b]*N}return n}},ub=[],db=[],fb=[],Ah=class extends jr{constructor(t){for(super(),this.iterations=10,this.tolerance=1e-7,this.subsolver=t,this.nodes=[],this.nodePool=[];this.nodePool.length<128;)this.nodePool.push(this.createNode())}createNode(){return{body:null,children:[],eqs:[],visited:!1}}solve(t,e){let n=pb,i=this.nodePool,r=e.bodies,o=this.equations,a=o.length,c=r.length,l=this.subsolver;for(;i.length<c;)i.push(this.createNode());n.length=c;for(let m=0;m<c;m++)n[m]=i[m];for(let m=0;m!==c;m++){let x=n[m];x.body=r[m],x.children.length=0,x.eqs.length=0,x.visited=!1}for(let m=0;m!==a;m++){let x=o[m],g=r.indexOf(x.bi),p=r.indexOf(x.bj),y=n[g],w=n[p];y.children.push(w),y.eqs.push(x),w.children.push(y),w.eqs.push(x)}let h,u=0,d=mb;l.tolerance=this.tolerance,l.iterations=this.iterations;let f=gb;for(;h=cf(n);){d.length=0,f.bodies.length=0,yb(h,vb,f.bodies,d);let m=d.length;d=d.sort(_b);for(let x=0;x!==m;x++)l.addEquation(d[x]);l.solve(t,f),l.removeAllEquations(),u++}return u}},pb=[],mb=[],gb={bodies:[]},xb=ae.STATIC;function cf(s){let t=s.length;for(let e=0;e!==t;e++){let n=s[e];if(!n.visited&&!(n.body.type&xb))return n}return!1}var wa=[];function yb(s,t,e,n){for(wa.push(s),s.visited=!0,t(s,e,n);wa.length;){let i=wa.pop(),r;for(;r=cf(i.children);)r.visited=!0,t(r,e,n),wa.push(r)}}function vb(s,t,e){t.push(s.body);let n=s.eqs.length;for(let i=0;i!==n;i++){let r=s.eqs[i];e.includes(r)||e.push(r)}}function _b(s,t){return t.id-s.id}var La=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},Na=class extends La{constructor(){super(...arguments),this.type=M}constructObject(){return new M}},be={sphereSphere:Ft.types.SPHERE,spherePlane:Ft.types.SPHERE|Ft.types.PLANE,boxBox:Ft.types.BOX|Ft.types.BOX,sphereBox:Ft.types.SPHERE|Ft.types.BOX,planeBox:Ft.types.PLANE|Ft.types.BOX,convexConvex:Ft.types.CONVEXPOLYHEDRON,sphereConvex:Ft.types.SPHERE|Ft.types.CONVEXPOLYHEDRON,planeConvex:Ft.types.PLANE|Ft.types.CONVEXPOLYHEDRON,boxConvex:Ft.types.BOX|Ft.types.CONVEXPOLYHEDRON,sphereHeightfield:Ft.types.SPHERE|Ft.types.HEIGHTFIELD,boxHeightfield:Ft.types.BOX|Ft.types.HEIGHTFIELD,convexHeightfield:Ft.types.CONVEXPOLYHEDRON|Ft.types.HEIGHTFIELD,sphereParticle:Ft.types.PARTICLE|Ft.types.SPHERE,planeParticle:Ft.types.PLANE|Ft.types.PARTICLE,boxParticle:Ft.types.BOX|Ft.types.PARTICLE,convexParticle:Ft.types.PARTICLE|Ft.types.CONVEXPOLYHEDRON,cylinderCylinder:Ft.types.CYLINDER,sphereCylinder:Ft.types.SPHERE|Ft.types.CYLINDER,planeCylinder:Ft.types.PLANE|Ft.types.CYLINDER,boxCylinder:Ft.types.BOX|Ft.types.CYLINDER,convexCylinder:Ft.types.CONVEXPOLYHEDRON|Ft.types.CYLINDER,heightfieldCylinder:Ft.types.HEIGHTFIELD|Ft.types.CYLINDER,particleCylinder:Ft.types.PARTICLE|Ft.types.CYLINDER,sphereTrimesh:Ft.types.SPHERE|Ft.types.TRIMESH,planeTrimesh:Ft.types.PLANE|Ft.types.TRIMESH},Da=class{get[be.sphereSphere](){return this.sphereSphere}get[be.spherePlane](){return this.spherePlane}get[be.boxBox](){return this.boxBox}get[be.sphereBox](){return this.sphereBox}get[be.planeBox](){return this.planeBox}get[be.convexConvex](){return this.convexConvex}get[be.sphereConvex](){return this.sphereConvex}get[be.planeConvex](){return this.planeConvex}get[be.boxConvex](){return this.boxConvex}get[be.sphereHeightfield](){return this.sphereHeightfield}get[be.boxHeightfield](){return this.boxHeightfield}get[be.convexHeightfield](){return this.convexHeightfield}get[be.sphereParticle](){return this.sphereParticle}get[be.planeParticle](){return this.planeParticle}get[be.boxParticle](){return this.boxParticle}get[be.convexParticle](){return this.convexParticle}get[be.cylinderCylinder](){return this.convexConvex}get[be.sphereCylinder](){return this.sphereConvex}get[be.planeCylinder](){return this.planeConvex}get[be.boxCylinder](){return this.boxConvex}get[be.convexCylinder](){return this.convexConvex}get[be.heightfieldCylinder](){return this.heightfieldCylinder}get[be.particleCylinder](){return this.particleCylinder}get[be.sphereTrimesh](){return this.sphereTrimesh}get[be.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Na,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Oi(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let c=this.currentContactMaterial;a.restitution=c.restitution,a.setSpookParams(c.contactEquationStiffness,c.contactEquationRelaxation,this.world.dt);let l=n.material||t.material,h=i.material||e.material;return l&&h&&l.restitution>=0&&h.restitution>=0&&(a.restitution=l.restitution*h.restitution),a.si=r||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,r=t.si,o=t.sj,a=this.world,c=this.currentContactMaterial,l=c.friction,h=r.material||n.material,u=o.material||i.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(l=h.friction*u.friction),l>0){let d=l*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let m=this.frictionEquationPool,x=m.length?m.pop():new Yr(n,i,d*f),g=m.length?m.pop():new Yr(n,i,d*f);return x.bi=g.bi=n,x.bj=g.bj=i,x.minForce=g.minForce=-d*f,x.maxForce=g.maxForce=d*f,x.ri.copy(t.ri),x.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(x.t,g.t),x.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),g.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),x.enabled=g.enabled=t.enabled,e.push(x,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];hs.setZero(),or.setZero(),ar.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(hs.vadd(e.ni,hs),or.vadd(e.ri,or),ar.vadd(e.rj,ar)):(hs.vsub(e.ni,hs),or.vadd(e.rj,or),ar.vadd(e.ri,ar));let o=1/t;or.scale(o,n.ri),ar.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),hs.normalize(),hs.tangents(n.t,i.t)}getContacts(t,e,n,i,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let c=wb,l=Sb,h=bb,u=Mb;for(let d=0,f=t.length;d!==f;d++){let m=t[d],x=e[d],g=null;m.material&&x.material&&(g=n.getContactMaterial(m.material,x.material)||null);let p=m.type&ae.KINEMATIC&&x.type&ae.STATIC||m.type&ae.STATIC&&x.type&ae.KINEMATIC||m.type&ae.KINEMATIC&&x.type&ae.KINEMATIC;for(let y=0;y<m.shapes.length;y++){m.quaternion.mult(m.shapeOrientations[y],c),m.quaternion.vmult(m.shapeOffsets[y],h),h.vadd(m.position,h);let w=m.shapes[y];for(let b=0;b<x.shapes.length;b++){x.quaternion.mult(x.shapeOrientations[b],l),x.quaternion.vmult(x.shapeOffsets[b],u),u.vadd(x.position,u);let N=x.shapes[b];if(!(w.collisionFilterMask&N.collisionFilterGroup&&N.collisionFilterMask&w.collisionFilterGroup)||h.distanceTo(u)>w.boundingSphereRadius+N.boundingSphereRadius)continue;let A=null;w.material&&N.material&&(A=n.getContactMaterial(w.material,N.material)||null),this.currentContactMaterial=A||g||n.defaultContactMaterial;let L=w.type|N.type,E=this[L];if(E){let _=!1;w.type<N.type?_=E.call(this,w,N,h,u,c,l,m,x,w,N,p):_=E.call(this,N,w,u,h,l,c,x,m,w,N,p),_&&p&&(n.shapeOverlapKeeper.set(w.id,N.id),n.bodyOverlapKeeper.set(m.id,x.id))}}}}}sphereSphere(t,e,n,i,r,o,a,c,l,h,u){if(u)return n.distanceSquared(i)<(t.radius+e.radius)**2;let d=this.createContactEquation(a,c,t,e,l,h);i.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(i,d.rj),d.rj.vsub(c.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,n,i,r,o,a,c,l,h,u){let d=this.createContactEquation(a,c,t,e,l,h);if(d.ni.set(0,0,1),o.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),n.vsub(i,Sa),d.ni.scale(d.ni.dot(Sa),Zd),Sa.vsub(Zd,d.rj),-Sa.dot(d.ni)<=t.radius){if(u)return!0;let f=d.ri,m=d.rj;f.vadd(n,f),f.vsub(a.position,f),m.vadd(i,m),m.vsub(c.position,m),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,u)}sphereBox(t,e,n,i,r,o,a,c,l,h,u){let d=this.v3pool,f=jb;n.vsub(i,Ea),e.getSideNormals(f,o);let m=t.radius,x=!1,g=Kb,p=Qb,y=t1,w=null,b=0,N=0,A=0,L=null;for(let R=0,U=f.length;R!==U&&x===!1;R++){let k=Yb;k.copy(f[R]);let j=k.length();k.normalize();let J=Ea.dot(k);if(J<j+m&&J>0){let lt=$b,tt=Zb;lt.copy(f[(R+1)%3]),tt.copy(f[(R+2)%3]);let It=lt.length(),K=tt.length();lt.normalize(),tt.normalize();let ut=Ea.dot(lt),wt=Ea.dot(tt);if(ut<It&&ut>-It&&wt<K&&wt>-K){let yt=Math.abs(J-j-m);if((L===null||yt<L)&&(L=yt,N=ut,A=wt,w=j,g.copy(k),p.copy(lt),y.copy(tt),b++,u))return!0}}}if(b){x=!0;let R=this.createContactEquation(a,c,t,e,l,h);g.scale(-m,R.ri),R.ni.copy(g),R.ni.negate(R.ni),g.scale(w,g),p.scale(N,p),g.vadd(p,g),y.scale(A,y),g.vadd(y,R.rj),R.ri.vadd(n,R.ri),R.ri.vsub(a.position,R.ri),R.rj.vadd(i,R.rj),R.rj.vsub(c.position,R.rj),this.result.push(R),this.createFrictionEquationsFromContact(R,this.frictionResult)}let E=d.get(),_=Jb;for(let R=0;R!==2&&!x;R++)for(let U=0;U!==2&&!x;U++)for(let k=0;k!==2&&!x;k++)if(E.set(0,0,0),R?E.vadd(f[0],E):E.vsub(f[0],E),U?E.vadd(f[1],E):E.vsub(f[1],E),k?E.vadd(f[2],E):E.vsub(f[2],E),i.vadd(E,_),_.vsub(n,_),_.lengthSquared()<m*m){if(u)return!0;x=!0;let j=this.createContactEquation(a,c,t,e,l,h);j.ri.copy(_),j.ri.normalize(),j.ni.copy(j.ri),j.ri.scale(m,j.ri),j.rj.copy(E),j.ri.vadd(n,j.ri),j.ri.vsub(a.position,j.ri),j.rj.vadd(i,j.rj),j.rj.vsub(c.position,j.rj),this.result.push(j),this.createFrictionEquationsFromContact(j,this.frictionResult)}d.release(E),E=null;let v=d.get(),P=d.get(),z=d.get(),F=d.get(),D=d.get(),V=f.length;for(let R=0;R!==V&&!x;R++)for(let U=0;U!==V&&!x;U++)if(R%3!==U%3){f[U].cross(f[R],v),v.normalize(),f[R].vadd(f[U],P),z.copy(n),z.vsub(P,z),z.vsub(i,z);let k=z.dot(v);v.scale(k,F);let j=0;for(;j===R%3||j===U%3;)j++;D.copy(n),D.vsub(F,D),D.vsub(P,D),D.vsub(i,D);let J=Math.abs(k),lt=D.length();if(J<f[j].length()&&lt<m){if(u)return!0;x=!0;let tt=this.createContactEquation(a,c,t,e,l,h);P.vadd(F,tt.rj),tt.rj.copy(tt.rj),D.negate(tt.ni),tt.ni.normalize(),tt.ri.copy(tt.rj),tt.ri.vadd(i,tt.ri),tt.ri.vsub(n,tt.ri),tt.ri.normalize(),tt.ri.scale(m,tt.ri),tt.ri.vadd(n,tt.ri),tt.ri.vsub(a.position,tt.ri),tt.rj.vadd(i,tt.rj),tt.rj.vsub(c.position,tt.rj),this.result.push(tt),this.createFrictionEquationsFromContact(tt,this.frictionResult)}}d.release(v,P,z,F,D)}planeBox(t,e,n,i,r,o,a,c,l,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,u)}convexConvex(t,e,n,i,r,o,a,c,l,h,u,d,f){let m=m1;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,i,o,m,d,f)){let x=[],g=g1;t.clipAgainstHull(n,r,e,i,o,m,-100,100,x);let p=0;for(let y=0;y!==x.length;y++){if(u)return!0;let w=this.createContactEquation(a,c,t,e,l,h),b=w.ri,N=w.rj;m.negate(w.ni),x[y].normal.negate(g),g.scale(x[y].depth,g),x[y].point.vadd(g,b),N.copy(x[y].point),b.vsub(n,b),N.vsub(i,N),b.vadd(n,b),b.vsub(a.position,b),N.vadd(i,N),N.vsub(c.position,N),this.result.push(w),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(w,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}}sphereConvex(t,e,n,i,r,o,a,c,l,h,u){let d=this.v3pool;n.vsub(i,e1);let f=e.faceNormals,m=e.faces,x=e.vertices,g=t.radius,p=!1;for(let y=0;y!==x.length;y++){let w=x[y],b=r1;o.vmult(w,b),i.vadd(b,b);let N=s1;if(b.vsub(n,N),N.lengthSquared()<g*g){if(u)return!0;p=!0;let A=this.createContactEquation(a,c,t,e,l,h);A.ri.copy(N),A.ri.normalize(),A.ni.copy(A.ri),A.ri.scale(g,A.ri),b.vsub(i,A.rj),A.ri.vadd(n,A.ri),A.ri.vsub(a.position,A.ri),A.rj.vadd(i,A.rj),A.rj.vsub(c.position,A.rj),this.result.push(A),this.createFrictionEquationsFromContact(A,this.frictionResult);return}}for(let y=0,w=m.length;y!==w&&p===!1;y++){let b=f[y],N=m[y],A=o1;o.vmult(b,A);let L=a1;o.vmult(x[N[0]],L),L.vadd(i,L);let E=c1;A.scale(-g,E),n.vadd(E,E);let _=l1;E.vsub(L,_);let v=_.dot(A),P=h1;if(n.vsub(L,P),v<0&&P.dot(A)>0){let z=[];for(let F=0,D=N.length;F!==D;F++){let V=d.get();o.vmult(x[N[F]],V),i.vadd(V,V),z.push(V)}if(Xb(z,A,n)){if(u)return!0;p=!0;let F=this.createContactEquation(a,c,t,e,l,h);A.scale(-g,F.ri),A.negate(F.ni);let D=d.get();A.scale(-v,D);let V=d.get();A.scale(-g,V),n.vsub(i,F.rj),F.rj.vadd(V,F.rj),F.rj.vadd(D,F.rj),F.rj.vadd(i,F.rj),F.rj.vsub(c.position,F.rj),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),d.release(D),d.release(V),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult);for(let R=0,U=z.length;R!==U;R++)d.release(z[R]);return}else for(let F=0;F!==N.length;F++){let D=d.get(),V=d.get();o.vmult(x[N[(F+1)%N.length]],D),o.vmult(x[N[(F+2)%N.length]],V),i.vadd(D,D),i.vadd(V,V);let R=n1;V.vsub(D,R);let U=i1;R.unit(U);let k=d.get(),j=d.get();n.vsub(D,j);let J=j.dot(U);U.scale(J,k),k.vadd(D,k);let lt=d.get();if(k.vsub(n,lt),J>0&&J*J<R.lengthSquared()&&lt.lengthSquared()<g*g){if(u)return!0;let tt=this.createContactEquation(a,c,t,e,l,h);k.vsub(i,tt.rj),k.vsub(n,tt.ni),tt.ni.normalize(),tt.ni.scale(g,tt.ri),tt.rj.vadd(i,tt.rj),tt.rj.vsub(c.position,tt.rj),tt.ri.vadd(n,tt.ri),tt.ri.vsub(a.position,tt.ri),this.result.push(tt),this.createFrictionEquationsFromContact(tt,this.frictionResult);for(let It=0,K=z.length;It!==K;It++)d.release(z[It]);d.release(D),d.release(V),d.release(k),d.release(lt),d.release(j);return}d.release(D),d.release(V),d.release(k),d.release(lt),d.release(j)}for(let F=0,D=z.length;F!==D;F++)d.release(z[F])}}}planeConvex(t,e,n,i,r,o,a,c,l,h,u){let d=u1,f=d1;f.set(0,0,1),r.vmult(f,f);let m=0,x=f1;for(let g=0;g!==e.vertices.length;g++)if(d.copy(e.vertices[g]),o.vmult(d,d),i.vadd(d,d),d.vsub(n,x),f.dot(x)<=0){if(u)return!0;let y=this.createContactEquation(a,c,t,e,l,h),w=p1;f.scale(f.dot(x),w),d.vsub(w,w),w.vsub(n,y.ri),y.ni.copy(f),d.vsub(i,y.rj),y.ri.vadd(n,y.ri),y.ri.vsub(a.position,y.ri),y.rj.vadd(i,y.rj),y.rj.vsub(c.position,y.rj),this.result.push(y),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}boxConvex(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,u)}sphereHeightfield(t,e,n,i,r,o,a,c,l,h,u){let d=e.data,f=t.radius,m=e.elementSize,x=C1,g=A1;ue.pointToLocalFrame(i,o,n,g);let p=Math.floor((g.x-f)/m)-1,y=Math.ceil((g.x+f)/m)+1,w=Math.floor((g.y-f)/m)-1,b=Math.ceil((g.y+f)/m)+1;if(y<0||b<0||p>d.length||w>d[0].length)return;p<0&&(p=0),y<0&&(y=0),w<0&&(w=0),b<0&&(b=0),p>=d.length&&(p=d.length-1),y>=d.length&&(y=d.length-1),b>=d[0].length&&(b=d[0].length-1),w>=d[0].length&&(w=d[0].length-1);let N=[];e.getRectMinMax(p,w,y,b,N);let A=N[0],L=N[1];if(g.z-f>L||g.z+f<A)return;let E=this.result;for(let _=p;_<y;_++)for(let v=w;v<b;v++){let P=E.length,z=!1;if(e.getConvexTrianglePillar(_,v,!1),ue.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(z=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,c,t,e,u)),u&&z||(e.getConvexTrianglePillar(_,v,!0),ue.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(z=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,c,t,e,u)),u&&z))return!0;if(E.length-P>2)return}}boxHeightfield(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,u)}convexHeightfield(t,e,n,i,r,o,a,c,l,h,u){let d=e.data,f=e.elementSize,m=t.boundingSphereRadius,x=E1,g=T1,p=S1;ue.pointToLocalFrame(i,o,n,p);let y=Math.floor((p.x-m)/f)-1,w=Math.ceil((p.x+m)/f)+1,b=Math.floor((p.y-m)/f)-1,N=Math.ceil((p.y+m)/f)+1;if(w<0||N<0||y>d.length||b>d[0].length)return;y<0&&(y=0),w<0&&(w=0),b<0&&(b=0),N<0&&(N=0),y>=d.length&&(y=d.length-1),w>=d.length&&(w=d.length-1),N>=d[0].length&&(N=d[0].length-1),b>=d[0].length&&(b=d[0].length-1);let A=[];e.getRectMinMax(y,b,w,N,A);let L=A[0],E=A[1];if(!(p.z-m>E||p.z+m<L))for(let _=y;_<w;_++)for(let v=b;v<N;v++){let P=!1;if(e.getConvexTrianglePillar(_,v,!1),ue.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,c,null,null,u,g,null)),u&&P||(e.getConvexTrianglePillar(_,v,!0),ue.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,c,null,null,u,g,null)),u&&P))return!0}}sphereParticle(t,e,n,i,r,o,a,c,l,h,u){let d=_1;if(d.set(0,0,1),i.vsub(n,d),d.lengthSquared()<=t.radius*t.radius){if(u)return!0;let m=this.createContactEquation(c,a,e,t,l,h);d.normalize(),m.rj.copy(d),m.rj.scale(t.radius,m.rj),m.ni.copy(d),m.ni.negate(m.ni),m.ri.set(0,0,0),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}planeParticle(t,e,n,i,r,o,a,c,l,h,u){let d=x1;d.set(0,0,1),a.quaternion.vmult(d,d);let f=y1;if(i.vsub(a.position,f),d.dot(f)<=0){if(u)return!0;let x=this.createContactEquation(c,a,e,t,l,h);x.ni.copy(d),x.ni.negate(x.ni),x.ri.set(0,0,0);let g=v1;d.scale(d.dot(i),g),i.vsub(g,g),x.rj.copy(g),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,u)}convexParticle(t,e,n,i,r,o,a,c,l,h,u){let d=-1,f=M1,m=w1,x=null,g=b1;if(g.copy(i),g.vsub(n,g),r.conjugate(jd),jd.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let p=0,y=t.faces.length;p!==y;p++){let w=[t.worldVertices[t.faces[p][0]]],b=t.worldFaceNormals[p];i.vsub(w[0],Jd);let N=-b.dot(Jd);if(x===null||Math.abs(N)<Math.abs(x)){if(u)return!0;x=N,d=p,f.copy(b)}}if(d!==-1){let p=this.createContactEquation(c,a,e,t,l,h);f.scale(x,m),m.vadd(i,m),m.vsub(n,m),p.rj.copy(m),f.negate(p.ni),p.ri.set(0,0,0);let y=p.ri,w=p.rj;y.vadd(i,y),y.vsub(c.position,y),w.vadd(n,w),w.vsub(a.position,w),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,r,o,a,c,l,h,u){return this.convexHeightfield(e,t,i,n,o,r,c,a,l,h,u)}particleCylinder(t,e,n,i,r,o,a,c,l,h,u){return this.convexParticle(e,t,i,n,o,r,c,a,l,h,u)}sphereTrimesh(t,e,n,i,r,o,a,c,l,h,u){let d=Lb,f=Nb,m=Db,x=Fb,g=Bb,p=Ub,y=Hb,w=Pb,b=Rb,N=Vb;ue.pointToLocalFrame(i,o,n,g);let A=t.radius;y.lowerBound.set(g.x-A,g.y-A,g.z-A),y.upperBound.set(g.x+A,g.y+A,g.z+A),e.getTrianglesInAABB(y,N);let L=Ib,E=t.radius*t.radius;for(let F=0;F<N.length;F++)for(let D=0;D<3;D++)if(e.getVertex(e.indices[N[F]*3+D],L),L.vsub(g,b),b.lengthSquared()<=E){if(w.copy(L),ue.pointToWorldFrame(i,o,w,L),L.vsub(n,b),u)return!0;let V=this.createContactEquation(a,c,t,e,l,h);V.ni.copy(b),V.ni.normalize(),V.ri.copy(V.ni),V.ri.scale(t.radius,V.ri),V.ri.vadd(n,V.ri),V.ri.vsub(a.position,V.ri),V.rj.copy(L),V.rj.vsub(c.position,V.rj),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}for(let F=0;F<N.length;F++)for(let D=0;D<3;D++){e.getVertex(e.indices[N[F]*3+D],d),e.getVertex(e.indices[N[F]*3+(D+1)%3],f),f.vsub(d,m),g.vsub(f,p);let V=p.dot(m);g.vsub(d,p);let R=p.dot(m);if(R>0&&V<0&&(g.vsub(d,p),x.copy(m),x.normalize(),R=p.dot(x),x.scale(R,p),p.vadd(d,p),p.distanceTo(g)<t.radius)){if(u)return!0;let k=this.createContactEquation(a,c,t,e,l,h);p.vsub(g,k.ni),k.ni.normalize(),k.ni.scale(t.radius,k.ri),k.ri.vadd(n,k.ri),k.ri.vsub(a.position,k.ri),ue.pointToWorldFrame(i,o,p,p),p.vsub(c.position,k.rj),ue.vectorToWorldFrame(o,k.ni,k.ni),ue.vectorToWorldFrame(o,k.ri,k.ri),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}}let _=zb,v=kb,P=Ob,z=Cb;for(let F=0,D=N.length;F!==D;F++){e.getTriangleVertices(N[F],_,v,P),e.getNormal(N[F],z),g.vsub(_,p);let V=p.dot(z);if(z.scale(V,p),g.vsub(p,p),V=p.distanceTo(g),yn.pointInTriangle(p,_,v,P)&&V<t.radius){if(u)return!0;let R=this.createContactEquation(a,c,t,e,l,h);p.vsub(g,R.ni),R.ni.normalize(),R.ni.scale(t.radius,R.ri),R.ri.vadd(n,R.ri),R.ri.vsub(a.position,R.ri),ue.pointToWorldFrame(i,o,p,p),p.vsub(c.position,R.rj),ue.vectorToWorldFrame(o,R.ni,R.ni),ue.vectorToWorldFrame(o,R.ri,R.ri),this.result.push(R),this.createFrictionEquationsFromContact(R,this.frictionResult)}}N.length=0}planeTrimesh(t,e,n,i,r,o,a,c,l,h,u){let d=new M,f=Eb;f.set(0,0,1),r.vmult(f,f);for(let m=0;m<e.vertices.length/3;m++){e.getVertex(m,d);let x=new M;x.copy(d),ue.pointToWorldFrame(i,o,x,d);let g=Tb;if(d.vsub(n,g),f.dot(g)<=0){if(u)return!0;let y=this.createContactEquation(a,c,t,e,l,h);y.ni.copy(f);let w=Ab;f.scale(g.dot(f),w),d.vsub(w,w),y.ri.copy(w),y.ri.vsub(a.position,y.ri),y.rj.copy(d),y.rj.vsub(c.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}}},hs=new M,or=new M,ar=new M,bb=new M,Mb=new M,wb=new Xe,Sb=new Xe,Eb=new M,Tb=new M,Ab=new M,Cb=new M,Rb=new M;new M;var Ib=new M,Pb=new M,Lb=new M,Nb=new M,Db=new M,Fb=new M,Bb=new M,Ub=new M,zb=new M,kb=new M,Ob=new M,Hb=new Se,Vb=[],Sa=new M,Zd=new M,Gb=new M,Wb=new M,qb=new M;function Xb(s,t,e){let n=null,i=s.length;for(let r=0;r!==i;r++){let o=s[r],a=Gb;s[(r+1)%i].vsub(o,a);let c=Wb;a.cross(t,c);let l=qb;e.vsub(o,l);let h=c.dot(l);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Ea=new M,Yb=new M,$b=new M,Zb=new M,jb=[new M,new M,new M,new M,new M,new M],Jb=new M,Kb=new M,Qb=new M,t1=new M,e1=new M,n1=new M,i1=new M,s1=new M,r1=new M,o1=new M,a1=new M,c1=new M,l1=new M,h1=new M;new M;new M;var u1=new M,d1=new M,f1=new M,p1=new M,m1=new M,g1=new M,x1=new M,y1=new M,v1=new M,_1=new M,jd=new Xe,b1=new M;new M;var M1=new M,Jd=new M,w1=new M,S1=new M,E1=new M,T1=[0],A1=new M,C1=new M,Fa=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let o=i.length-1;o>=r;o--)i[o+1]=i[o];i[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,r=n.length,o=i.length,a=0;for(let c=0;c<r;c++){let l=!1,h=n[c];for(;h>i[a];)a++;l=h===i[a],l||Kd(t,h)}a=0;for(let c=0;c<o;c++){let l=!1,h=i[c];for(;h>n[a];)a++;l=n[a]===h,l||Kd(e,h)}}};function Kd(s,t){s.push((t&4294901760)>>16,t&65535)}var ah=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`,Ch=class{constructor(){this.data={keys:[]}}get(t,e){let n=ah(t,e);return this.data[n]}set(t,e,n){let i=ah(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=ah(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},Rh=class extends Wr{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new M,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new M,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new Ta,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Pa,this.constraints=[],this.narrowphase=new Da(this),this.collisionMatrix=new Gr,this.collisionMatrixPrevious=new Gr,this.bodyOverlapKeeper=new Fa,this.shapeOverlapKeeper=new Fa,this.contactmaterials=[],this.contactMaterialTable=new Ch,this.defaultMaterial=new Zr("default"),this.defaultContactMaterial=new $r(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Hi?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=yn.ALL,n.from=t,n.to=e,n.callback=i,ch.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=yn.ANY,n.from=t,n.to=e,n.result=i,ch.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=yn.CLOSEST,n.from=t,n.to=e,n.result=i,ch.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof ae&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let r=0;r<i.length;r++){let o=i[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Ge.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=Ge.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(Ge.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let c=this.bodies[a];c.previousPosition.lerp(c.position,o,c.interpolatedPosition),c.previousQuaternion.slerp(c.quaternion,o,c.interpolatedQuaternion),c.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=N1,i=D1,r=this.bodies.length,o=this.bodies,a=this.solver,c=this.gravity,l=this.doProfiling,h=this.profile,u=ae.DYNAMIC,d=-1/0,f=this.constraints,m=L1;c.length();let x=c.x,g=c.y,p=c.z,y=0;for(l&&(d=Ge.now()),y=0;y!==r;y++){let F=o[y];if(F.type===u){let D=F.force,V=F.mass;D.x+=V*x,D.y+=V*g,D.z+=V*p}}for(let F=0,D=this.subsystems.length;F!==D;F++)this.subsystems[F].update();l&&(d=Ge.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),l&&(h.broadphase=Ge.now()-d);let w=f.length;for(y=0;y!==w;y++){let F=f[y];if(!F.collideConnected)for(let D=n.length-1;D>=0;D-=1)(F.bodyA===n[D]&&F.bodyB===i[D]||F.bodyB===n[D]&&F.bodyA===i[D])&&(n.splice(D,1),i.splice(D,1))}this.collisionMatrixTick(),l&&(d=Ge.now());let b=P1,N=e.length;for(y=0;y!==N;y++)b.push(e[y]);e.length=0;let A=this.frictionEquations.length;for(y=0;y!==A;y++)m.push(this.frictionEquations[y]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,b,this.frictionEquations,m),l&&(h.narrowphase=Ge.now()-d),l&&(d=Ge.now()),y=0;y<this.frictionEquations.length;y++)a.addEquation(this.frictionEquations[y]);let L=e.length;for(let F=0;F!==L;F++){let D=e[F],V=D.bi,R=D.bj,U=D.si,k=D.sj,j;if(V.material&&R.material?j=this.getContactMaterial(V.material,R.material)||this.defaultContactMaterial:j=this.defaultContactMaterial,j.friction,V.material&&R.material&&(V.material.friction>=0&&R.material.friction>=0&&V.material.friction*R.material.friction,V.material.restitution>=0&&R.material.restitution>=0&&(D.restitution=V.material.restitution*R.material.restitution)),a.addEquation(D),V.allowSleep&&V.type===ae.DYNAMIC&&V.sleepState===ae.SLEEPING&&R.sleepState===ae.AWAKE&&R.type!==ae.STATIC){let J=R.velocity.lengthSquared()+R.angularVelocity.lengthSquared(),lt=R.sleepSpeedLimit**2;J>=lt*2&&(V.wakeUpAfterNarrowphase=!0)}if(R.allowSleep&&R.type===ae.DYNAMIC&&R.sleepState===ae.SLEEPING&&V.sleepState===ae.AWAKE&&V.type!==ae.STATIC){let J=V.velocity.lengthSquared()+V.angularVelocity.lengthSquared(),lt=V.sleepSpeedLimit**2;J>=lt*2&&(R.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(V,R,!0),this.collisionMatrixPrevious.get(V,R)||(Or.body=R,Or.contact=D,V.dispatchEvent(Or),Or.body=V,R.dispatchEvent(Or)),this.bodyOverlapKeeper.set(V.id,R.id),this.shapeOverlapKeeper.set(U.id,k.id)}for(this.emitContactEvents(),l&&(h.makeContactConstraints=Ge.now()-d,d=Ge.now()),y=0;y!==r;y++){let F=o[y];F.wakeUpAfterNarrowphase&&(F.wakeUp(),F.wakeUpAfterNarrowphase=!1)}for(w=f.length,y=0;y!==w;y++){let F=f[y];F.update();for(let D=0,V=F.equations.length;D!==V;D++){let R=F.equations[D];a.addEquation(R)}}a.solve(t,this),l&&(h.solve=Ge.now()-d),a.removeAllEquations();let E=Math.pow;for(y=0;y!==r;y++){let F=o[y];if(F.type&u){let D=E(1-F.linearDamping,t),V=F.velocity;V.scale(D,V);let R=F.angularVelocity;if(R){let U=E(1-F.angularDamping,t);R.scale(U,R)}}}this.dispatchEvent(I1),l&&(d=Ge.now());let v=this.stepnumber%(this.quatNormalizeSkip+1)===0,P=this.quatNormalizeFast;for(y=0;y!==r;y++)o[y].integrate(t,v,P);this.clearForces(),this.broadphase.dirty=!0,l&&(h.integrate=Ge.now()-d),this.stepnumber+=1,this.dispatchEvent(R1);let z=!0;if(this.allowSleep)for(z=!1,y=0;y!==r;y++){let F=o[y];F.sleepTick(this.time),F.sleepState!==ae.SLEEPING&&(z=!0)}this.hasActiveBodies=z}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(mi,gi),t){for(let r=0,o=mi.length;r<o;r+=2)Hr.bodyA=this.getBodyById(mi[r]),Hr.bodyB=this.getBodyById(mi[r+1]),this.dispatchEvent(Hr);Hr.bodyA=Hr.bodyB=null}if(e){for(let r=0,o=gi.length;r<o;r+=2)Vr.bodyA=this.getBodyById(gi[r]),Vr.bodyB=this.getBodyById(gi[r+1]),this.dispatchEvent(Vr);Vr.bodyA=Vr.bodyB=null}mi.length=gi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(mi,gi),n){for(let r=0,o=mi.length;r<o;r+=2){let a=this.getShapeById(mi[r]),c=this.getShapeById(mi[r+1]);xi.shapeA=a,xi.shapeB=c,a&&(xi.bodyA=a.body),c&&(xi.bodyB=c.body),this.dispatchEvent(xi)}xi.bodyA=xi.bodyB=xi.shapeA=xi.shapeB=null}if(i){for(let r=0,o=gi.length;r<o;r+=2){let a=this.getShapeById(gi[r]),c=this.getShapeById(gi[r+1]);yi.shapeA=a,yi.shapeB=c,a&&(yi.bodyA=a.body),c&&(yi.bodyB=c.body),this.dispatchEvent(yi)}yi.bodyA=yi.bodyB=yi.shapeA=yi.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new Se;var ch=new yn,Ge=globalThis.performance||{};if(!Ge.now){let s=Date.now();Ge.timing&&Ge.timing.navigationStart&&(s=Ge.timing.navigationStart),Ge.now=()=>Date.now()-s}new M;var R1={type:"postStep"},I1={type:"preStep"},Or={type:ae.COLLIDE_EVENT_NAME,body:null,contact:null},P1=[],L1=[],N1=[],D1=[],mi=[],gi=[],Hr={type:"beginContact",bodyA:null,bodyB:null},Vr={type:"endContact",bodyA:null,bodyB:null},xi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},yi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};function en(s,t,e,n){let i=Math.hypot(s,t,e)||1,r=Math.sin(n/2);return[s/i*r,t/i*r,e/i*r,Math.cos(n/2)]}function Sn(s,t){let[e,n,i,r]=s,[o,a,c,l]=t;return[r*o+e*l+n*c-i*a,r*a-e*c+n*l+i*o,r*c+e*a-n*o+i*l,r*l-e*o-n*a-i*c]}function Ph(s,t){let[e,n,i,r]=s,[o,a,c]=t,l=r*o+n*c-i*a,h=r*a+i*o-e*c,u=r*c+e*a-n*o,d=-e*o-n*a-i*c;return[l*r+d*-e+h*-i-u*-n,h*r+d*-n+u*-e-l*-i,u*r+d*-i+l*-n-h*-e]}function cn(s,t,e){let n=s[0],i=t[0],r=e[0],o=s[1],a=t[1],c=e[1],l=s[2],h=t[2],u=e[2],d=n+a+u,f,m,x,g;if(d>0){let p=Math.sqrt(d+1)*2;g=.25*p,f=(h-c)/p,m=(r-l)/p,x=(o-i)/p}else if(n>a&&n>u){let p=Math.sqrt(1+n-a-u)*2;g=(h-c)/p,f=.25*p,m=(i+o)/p,x=(r+l)/p}else if(a>u){let p=Math.sqrt(1+a-n-u)*2;g=(r-l)/p,f=(i+o)/p,m=.25*p,x=(c+h)/p}else{let p=Math.sqrt(1+u-n-a)*2;g=(o-i)/p,f=(r+l)/p,m=(c+h)/p,x=.25*p}return[f,m,x,g]}function re(s,t,e){return s<t?t:s>e?e:s}function Mi(s,t,e){let n=re((e-s)/(t-s),0,1);return n*n*(3-2*n)}function Fn(s){let t=s>>>0||2654435769,e=function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,i)=>n+(i-n)*e(),e.int=(n,i)=>Math.floor(e.range(n,i+1)),e.pick=n=>n[Math.floor(e()*n.length)%n.length],e}function Vi(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var F1=.3,ka=1/120,Re=Ih;function lf(s,t){return t.set(s[0],s[1],s[2],s[3]),t}var Oa=class{constructor(){this.listeners={},this.state="idle",this.course=null,this.courseId=null,this.world=null,this.balls=[],this.participants=[],this.finishOrder=[],this.time=0,this.accum=0,this.pickMode="first",this.pickN=3,this.result=null,this.kinematics=[],this.oscillators=[],this.gravityFields=[],this.wormholes=[],this.maxSpeed=16,this.stuckTimer=0,this.runSeed=1,this.layoutSeed=0,this.spawnSeed=0,this.motionClock=0,this.stats={impacts:0,boosts:0,stuck:0,rescues:0,maxSpeed:0,oob:0,teleports:0,fieldTouches:0,maxFieldDwell:0,maxWormPerBall:0},this.bodyTags=new Map}on(t,e){return this.listeners[t]=e,this}_emit(t,...e){let n=this.listeners[t];n&&n(...e)}loadCourse(t,e,n={}){this.course=t,this.courseId=t.id,this.participants=e.map(h=>({name:h.name,weight:h.weight??1})),this.maxSpeed=t.maxSpeed??16,this.stats={impacts:0,boosts:0,stuck:0,rescues:0,maxSpeed:0,oob:0,teleports:0,fieldTouches:0,maxFieldDwell:0,maxWormPerBall:0},this.result=null,this.finishOrder=[],this.time=0,this.accum=0,this.state="idle",this.kinematics=[],this.oscillators=[],this.spawnSeed=(n.spawnSeed??Math.floor(Math.random()*4294967295))>>>0,this.layoutSeed=(t.layoutSeed??n.layoutSeed??0)>>>0,this.gravityFields=(t.gravityFields||[]).map(h=>({...h,pos:h.pos.slice(),planeNormal:h.planeNormal?h.planeNormal.slice():null})),this.wormholes=(t.wormholes||[]).map(h=>({...h,entry:h.entry.slice(),exit:h.exit.slice(),exitVel:h.exitVel.slice()})),this.bodyTags=new Map,this.ballByBodyId=new Map;let i=new Re.World({gravity:new Re.Vec3(0,-(t.gravity??14),0),allowSleep:!0});this.world=i,i.broadphase=new Re.SAPBroadphase(i),i.solver.iterations=t.solverIterations??8,i.solver.tolerance=.002,i.defaultContactMaterial.friction=.1,i.defaultContactMaterial.restitution=.3;let r={ball:new Re.Material("ball"),surface:new Re.Material("surface"),rail:new Re.Material("rail"),bumper:new Re.Material("bumper"),spinner:new Re.Material("spinner"),soft:new Re.Material("soft")};this.mats=r;let o=(h,u,d,f)=>i.addContactMaterial(new Re.ContactMaterial(h,u,{friction:d,restitution:f,contactEquationStiffness:1e7,contactEquationRelaxation:3}));o(r.ball,r.surface,.06,.25),o(r.ball,r.rail,.04,.3),o(r.ball,r.bumper,.04,.7),o(r.ball,r.spinner,.08,.3),o(r.ball,r.soft,.02,.05),o(r.ball,r.ball,.03,.36);for(let h of t.solids){if(h.collide===!1)continue;let u=new Re.Body({mass:0,type:h.motion?Re.Body.KINEMATIC:Re.Body.STATIC,material:r[h.phys?.mat??"surface"]}),d=h.shapes&&h.shapes.length?h.shapes:[h];for(let f of d){let m=this._makeShape(f),x=f.shapePos?new Re.Vec3(...f.shapePos):new Re.Vec3(0,0,0),g=f.shapeQuat?lf(f.shapeQuat,new Re.Quaternion):new Re.Quaternion;u.addShape(m,x,g)}if(u.position.set(h.pos[0],h.pos[1],h.pos[2]),h.quat&&lf(h.quat,u.quaternion),u.userData={kind:h.style?.kind??"solid",tag:h.phys?.tag??h.style?.kind??"solid",kick:h.phys?.kick??0,solid:h},h.style?.kind&&this.bodyTags.set(u.id,h.style.kind),h.motion){let f=h.motion;if(f.type==="spin"){let m=f.axis||[0,1,0],x=Math.hypot(m[0],m[1],m[2])||1;u.angularVelocity.set(m[0]/x*f.speed,m[1]/x*f.speed,m[2]/x*f.speed),u.linearDamping=0,u.angularDamping=0,this.kinematics.push({body:u,axis:[m[0]/x,m[1]/x,m[2]/x],speed:f.speed})}else if(f.type==="oscillate"){let m=f.axis||[1,0,0],x=Math.hypot(m[0],m[1],m[2])||1;u.linearDamping=0,u.angularDamping=0,this.oscillators.push({body:u,base:[h.pos[0],h.pos[1],h.pos[2]],axis:[m[0]/x,m[1]/x,m[2]/x],amp:f.amp??.6,freq:f.freq??1.3,phase:f.phase??0})}}h.motion||u.updateMassProperties(),i.addBody(u)}this._updateOscillators();let a=this.participants.length,c=new Re.Sphere(F1);this.balls=[];for(let h=0;h<a;h++){let u=this.participants[h],d=new Re.Body({mass:1,shape:c,material:r.ball,linearDamping:.01,angularDamping:.25,allowSleep:!1});d.userData={kind:"ball",index:h};let f={idx:h,num:h+1,name:u.name,weight:u.weight??1,body:d,active:!1,finished:!1,finishTime:0,rank:0,spawn:null,lastCheck:new Re.Vec3,lastProgress:0,stall:0,stuck:0,kickCooldown:0,lastPos:[0,0,0],impactSpeed:0,wormCooldown:0,wormCount:0,fieldDwell:new Float32Array(this.gravityFields.length)};d.addEventListener("collide",m=>this._onBallCollide(f,m)),this.balls.push(f),this.ballByBodyId.set(d.id,f),i.addBody(d)}let l=Fn((this.spawnSeed^Vi(t.id)^a*2654435761)>>>0);for(let h=0;h<a;h++){let u=t.spawn(h,a,this.balls[h].weight,l,!0),d=this.balls[h];d.spawn=u,d.body.position.set(u.pos[0],u.pos[1],u.pos[2]),d.body.previousPosition.set(u.pos[0],u.pos[1],u.pos[2]),d.body.interpolatedPosition.set(u.pos[0],u.pos[1],u.pos[2]),d.body.velocity.set(0,0,0),d.body.angularVelocity.set(0,0,0),d.body.sleep()}return this.state="idle",this}_makeShape(t){if(t.t==="box")return new Re.Box(new Re.Vec3(t.half[0],t.half[1],t.half[2]));if(t.t==="sphere")return new Re.Sphere(t.r);if(t.t==="cyl")return new Re.Cylinder(t.rTop??t.r,t.rBot??t.r,t.h,t.seg??12);throw new Error("unknown shape "+t.t)}setPick(t,e){this.pickMode=t,e!=null&&(this.pickN=Math.max(1,Math.min(100,Math.floor(e)))),t==="topN"&&(this.pickN=Math.max(1,Math.min(this.balls.length,this.pickN)))}reset(){this.loadCourse(this.course,this.participants,{})}start(t){if(!this.course||this.state==="racing")return;this.runSeed=(t??Math.floor(Math.random()*4294967295))>>>0;let e=Fn((this.runSeed^Vi(this.course.id)^this.balls.length*7919)>>>0);this.rng=e,this.time=0,this.accum=0,this.finishOrder=[],this.result=null,this.stuckTimer=0,this.stats={impacts:0,boosts:0,stuck:0,rescues:0,maxSpeed:0,oob:0,teleports:0,fieldTouches:0,maxFieldDwell:0,maxWormPerBall:0},this.speedFactor=1;for(let n of this.balls){let i=this.course.spawn(n.idx,this.balls.length,n.weight,e,!1);n.spawn=i,n.active=!0,n.finished=!1,n.rank=0,n.finishTime=0,n.stuck=0,n.stall=0,n.kickCooldown=0,n.lastProgress=0,n.lastImpactTime=-1,n.bumperHits=0,n.wormCooldown=0,n.wormCount=0,n.fieldDwell&&n.fieldDwell.fill(0);let r=n.body;this.world.bodies.includes(r)||this.world.addBody(r),r.position.set(i.pos[0],i.pos[1],i.pos[2]),r.previousPosition.set(i.pos[0],i.pos[1],i.pos[2]),r.interpolatedPosition.set(i.pos[0],i.pos[1],i.pos[2]),r.quaternion.set(0,0,0,1),r.previousQuaternion.set(0,0,0,1),r.interpolatedQuaternion.set(0,0,0,1),r.angularVelocity.set(0,0,0),r.velocity.set(i.vel[0],i.vel[1],i.vel[2]),r.force.set(0,0,0),r.torque.set(0,0,0),r.wakeUp(),n.lastCheck.set(i.pos[0],i.pos[1],i.pos[2])}this.state="racing"}advanceIdle(t){if(!this.kinematics.length&&!this.oscillators.length)return;let e=Math.min(t,.05);this.motionClock+=e;for(let n of this.kinematics){let i=en(n.axis[0],n.axis[1],n.axis[2],n.speed*e),r=n.body.quaternion,o=[r.x,r.y,r.z,r.w],a=Sn(i,o);r.set(a[0],a[1],a[2],a[3])}this._updateOscillators()}_updateOscillators(){let t=this.motionClock;for(let e of this.oscillators){let n=e.freq*t+e.phase,i=Math.sin(n),r=Math.cos(n),o=e.body,a=e.base[0]+e.axis[0]*e.amp*i,c=e.base[1]+e.axis[1]*e.amp*i,l=e.base[2]+e.axis[2]*e.amp*i;o.position.set(a,c,l),o.previousPosition.set(a,c,l),o.interpolatedPosition.set(a,c,l);let h=e.amp*e.freq*r;o.velocity.set(e.axis[0]*h,e.axis[1]*h,e.axis[2]*h),o.aabbNeedsUpdate=!0}}_applyGravityFields(t,e){let n=this.gravityFields;if(!n||!n.length)return;let i=t.body.position,r=t.body.velocity,o=t.fieldDwell;for(let a=0;a<n.length;a++){let c=n[a],l=i.x-c.pos[0],h=i.y-c.pos[1],u=i.z-c.pos[2],d=l,f=h,m=u;if(c.planeNormal){let F=c.planeNormal,D=l*F[0]+h*F[1]+u*F[2];if(Math.abs(D)>c.thickness){o[a]>0&&(o[a]=Math.max(0,o[a]-e*2.5));continue}d-=D*F[0],f-=D*F[1],m-=D*F[2]}let x=d*d+f*f+m*m,g=c.radius;if(x>=g*g){o[a]>0&&(o[a]=Math.max(0,o[a]-e*2.5));continue}let p=Math.sqrt(x);o[a]===0&&this.stats.fieldTouches++,o[a]+=e,o[a]>this.stats.maxFieldDwell&&(this.stats.maxFieldDwell=o[a]);let y=1;if(o[a]>c.dwellStart&&(y=re(1-(o[a]-c.dwellStart)/Math.max(.05,c.dwellEnd-c.dwellStart),0,1)),y<=0)continue;let w=re(p/g,0,1),b=1-w*w,N=b*b;c.mode==="attract"&&p<g*.3&&(N*=p/(g*.3)*(p/(g*.3)));let A=Math.min(c.accel,6.5)*N*y;if(A<.02)continue;let L=1/Math.max(p,.001),E=c.mode==="attract"?-1:1;if((r.x*d+r.y*f+r.z*m)*L*E>c.maxRadial)continue;let v=d*L*A*E,P=f*L*A*E,z=m*L*A*E;if(c.planeNormal){let F=c.planeNormal,D=v*F[0]+P*F[1]+z*F[2];v-=D*F[0],P-=D*F[1],z-=D*F[2]}r.x+=v*e,r.y+=P*e,r.z+=z*e}}_applyWormholes(t,e){if(t.wormCooldown>0){t.wormCooldown=Math.max(0,t.wormCooldown-e);return}let n=this.wormholes;if(!n||!n.length)return;let i=t.body.position,r=t.body.velocity;for(let o=0;o<n.length;o++){let a=n[o],c=i.x-a.entry[0],l=i.y-a.entry[1],h=i.z-a.entry[2];if(c*c+l*l+h*h>a.entryR*a.entryR)continue;let u=this.rng||Math.random,d=a.exit[0]+(u()-.5)*.1,f=a.exit[1],m=a.exit[2]+(u()-.5)*.1,x=a.exitVel;i.set(d,f,m),t.body.previousPosition.set(d,f,m),t.body.interpolatedPosition.set(d,f,m),r.set(x[0]+(u()-.5)*.5,x[1]+(u()-.5)*.2,x[2]+(u()-.5)*.5),t.body.angularVelocity.set(0,0,0),t.body.force.set(0,0,0),t.body.torque.set(0,0,0),t.body.aabbNeedsUpdate=!0,t.wormCooldown=a.cooldown??1.35,t.wormCount=(t.wormCount||0)+1,t.wormCount>this.stats.maxWormPerBall&&(this.stats.maxWormPerBall=t.wormCount),t.lastCheck.set(d,f,m),t.stall=0,this.stats.teleports++,this._emit("warp",t,a);return}}advance(t,e=1){if(this.state==="racing"){this.accum+=Math.min(t,.1)*e;let n=0,i=16+Math.ceil(e*16);for(;this.accum>=ka&&n<i&&this.state==="racing";)this._step(ka),this.accum-=ka,n++;return this.accum>ka*i&&(this.accum=0),n}return this.state==="idle"&&this.advanceIdle(t),0}_step(t){let e=this.course;this.time+=t,this.motionClock+=t,this._updateOscillators();let n=this.balls;for(let r=0;r<n.length;r++){let o=n[r];if(!o.active)continue;let a=o.body;o.kickCooldown>0&&(o.kickCooldown-=t),e.forces(o,t,this),this._applyGravityFields(o,t);let c=a.velocity,l=c.x*c.x+c.y*c.y+c.z*c.z,h=this.maxSpeed;if(l>h*h){let u=h/Math.sqrt(l);c.x*=u,c.y*=u,c.z*=u,l=h*h}l>this.stats.maxSpeed*this.stats.maxSpeed&&(this.stats.maxSpeed=Math.sqrt(l))}this.world.step(t);for(let r=0;r<n.length;r++){let o=n[r];o.active&&this._applyWormholes(o,t)}let i=this.time>(e.maxTime??80);for(let r=0;r<n.length;r++){let o=n[r];if(!o.active)continue;let a=o.body.position;if(e.finish(a,o)){if(this._finishBall(o),this.state!=="racing")return;continue}let c=e.bounds;(a.y<c.min[1]-2.5||a.y>c.max[1]+4||a.x<c.min[0]-2.5||a.x>c.max[0]+2.5||a.z<c.min[2]-2.5||a.z>c.max[2]+2.5)&&(this.stats.oob++,this.stats.rescues++,this.stats.stuck++,e.rescue(o,this))}if(this.stuckTimer+=t,this.stuckTimer>=.45){let r=this.stuckTimer;this.stuckTimer=0;for(let o=0;o<n.length;o++){let a=n[o];if(!a.active)continue;let c=a.body.position,l=a.body.velocity,h=c.x-a.lastCheck.x,u=c.y-a.lastCheck.y,d=c.z-a.lastCheck.z,f=Math.hypot(h,u,d),m=Math.hypot(l.x,l.y,l.z),x=e.progress(c);f<.08&&m<.5?(a.stuck++,this.stats.stuck++,a.stuck>=3&&this.stats.rescues++,e.nudge(a,a.stuck,this)):x<=a.lastProgress+.004?(a.stall+=r,a.stall>3.5&&(a.stall=0,a.stuck=Math.max(a.stuck+1,2),this.stats.stuck++,e.nudge(a,a.stuck,this))):(a.stall=0,f>.2&&(a.stuck=0)),x>a.lastProgress&&(a.lastProgress=x),a.lastCheck.set(c.x,c.y,c.z)}}if(i&&this.state==="racing"){let r=n.filter(o=>o.active).sort((o,a)=>e.progress(a.body.position)-e.progress(o.body.position));for(let o of r)o.forced=!0,this._finishBall(o)}}_onBallCollide(t,e){if(!t.active)return;let n=e.body,i=n.userData||{},r=e.contact,o=0;try{o=Math.abs(r.getImpactVelocityAlongNormal())}catch{o=0}if(o<.6)return;this.stats.impacts++;let a=i.tag||"solid",c=i.kick||0;if(c>0&&t.kickCooldown<=0){let l=t.body.position,h=n.position,u,d,f;if(i.solid&&i.solid.motion){let g=l.x-h.x,p=l.y-h.y,y=l.z-h.z,w=n.angularVelocity;u=w.y*y-w.z*p,d=w.z*g-w.x*y,f=w.x*p-w.y*g,u+=n.velocity.x,d+=n.velocity.y,f+=n.velocity.z}else if(i.solid&&i.solid.phys&&i.solid.phys.kickAxis){let g=i.solid.phys.kickAxis,p=(l.x-h.x)*g[0]+(l.y-h.y)*g[1]+(l.z-h.z)*g[2],y=Math.abs(p)>.02?Math.sign(p):Math.random()<.5?-1:1;u=g[0]*y,d=g[1]*y,f=g[2]*y}else u=l.x-h.x,d=l.y-h.y,f=l.z-h.z;let m=Math.hypot(u,d,f)||1,x=c*re(o/4,.35,1.25);t.body.velocity.x+=u/m*x,t.body.velocity.y+=d/m*x,t.body.velocity.z+=f/m*x,t.kickCooldown=.09,t.bumperHits=(t.bumperHits||0)+1}o>.9&&this.time-(t.lastImpactTime??-1)>.05&&(t.lastImpactTime=this.time,this._emit("impact",t,a,o,c>0,n.id))}_finishBall(t){if(t.finished)return;t.finished=!0,t.active=!1,t.finishTime=this.time,t.rank=this.finishOrder.length+1;let e=t.body.position,n=t.body.velocity;t.lastPos=[e.x,e.y,e.z],t.lastVel=[n.x,n.y,n.z],this.finishOrder.push(t);try{this.world.removeBody(t.body)}catch{}this._emit("finish",t);let i=this.pickMode==="topN"?this.pickN:this.pickMode==="last"?this.balls.length:1;this.finishOrder.length>=i&&this._end(!1)}_end(t){if(this.state==="done")return;this.state="done";let e,n=this.finishOrder;this.pickMode==="last"?e=[n[n.length-1]]:this.pickMode==="topN"?e=n.slice(0,this.pickN):e=n.slice(0,1),this.result={mode:this.pickMode,pickN:this.pickN,winners:e,order:n.slice(),time:this.time,timeout:!!t},this._emit("done",this.result)}standings(){let t=this.course,e=this.finishOrder,n=[];for(let r=0;r<e.length;r++)n.push({ball:e[r],rank:r+1,progress:1,finished:!0});let i=this.balls.filter(r=>!r.finished).map(r=>({ball:r,progress:re(t.progress(r.body.position),0,.999)}));i.sort((r,o)=>o.progress-r.progress||r.ball.idx-o.ball.idx);for(let r=0;r<i.length;r++)n.push({ball:i[r].ball,rank:n.length+1,progress:i[r].progress,finished:!1});return n}activeCount(){return this.balls.reduce((t,e)=>t+(e.active?1:0),0)}};function dr(s,t,e,n,i){if(s._permRng!==n||s._permN!==e){let r=new Array(e);for(let o=0;o<e;o++)r[o]=o;for(let o=e-1;o>0;o--){let a=Math.floor(n()*(o+1)),c=r[o];r[o]=r[a],r[a]=c}s._perm=r,s._permRng=n,s._permN=e}return s._perm[t%e]}function fr(s,t){let e=(Vi(s)^Math.imul(t>>>0,2654435761))>>>0||2654435769;return Fn(e)}var Xt=(s,t)=>(s()*2-1)*t,Ee=s=>s()<.5?-1:1,le=(s,t)=>t[Math.floor(s()*t.length)%t.length];function uf(s,t){let e=t.slice();for(let n=e.length-1;n>0;n--){let i=Math.floor(s()*(n+1)),r=e[n];e[n]=e[i],e[i]=r}return e}function Zn(s,t){let e=Math.hypot(s[0],s[1],s[2])||1,n=[s[0]/e,s[1]/e,s[2]/e],i=t||(Math.abs(n[1])<.9?[0,1,0]:[1,0,0]),r=i[0]*n[0]+i[1]*n[1]+i[2]*n[2],o=[i[0]-r*n[0],i[1]-r*n[1],i[2]-r*n[2]];if(Math.hypot(o[0],o[1],o[2])<1e-5){o=Math.abs(n[0])<.9?[1,0,0]:[0,1,0];let h=o[0]*n[0]+o[1]*n[1]+o[2]*n[2];o=[o[0]-h*n[0],o[1]-h*n[1],o[2]-h*n[2]]}let c=Math.hypot(o[0],o[1],o[2])||1;o=[o[0]/c,o[1]/c,o[2]/c];let l=[n[1]*o[2]-n[2]*o[1],n[2]*o[0]-n[0]*o[2],n[0]*o[1]-n[1]*o[0]];return cn(o,l,n)}var B1={attract:"#a78bfa",repel:"#4dffd2"},hf={a:"#ff5fd2",b:"#5ee7ff",c:"#ffd166",d:"#a78bfa"};function Gi(s,{pos:t,quat:e,planeNormal:n=null,radius:i,polarity:r="attract",accel:o=null,thickness:a=1,dwellStart:c=1.15,dwellEnd:l=2,maxRadial:h=2.6,phase:u=0}){let d=r==="attract"?"attract":"repel",f=o??(d==="attract"?4.2:4),m={pos:t.slice(),radius:i,mode:d,accel:f,planeNormal:n?n.slice():null,thickness:a,dwellStart:c,dwellEnd:l,maxRadial:h,phase:u};return s.gravityFields.push(m),s.solids.push({t:"gravityField",collide:!1,pos:t.slice(),quat:e,style:{kind:"gravityField",radius:i,polarity:d,color:B1[d],phase:u}}),m}function pr(s,t,{entryPos:e,entryQuat:n,entryR:i=.54,entryColor:r,exitPos:o,exitQuat:a,exitR:c=.48,exitColor:l,exitVel:h=[0,-2.5,0],cooldown:u=1.35}){let d=s.wormholes.length,f=t??d,m=r??hf.a,x=l??hf.b,g={pair:f,entry:e.slice(),entryR:i,exit:o.slice(),exitR:c,exitVel:h.slice(),cooldown:u,entryQuat:n,exitQuat:a,entryColor:m,exitColor:x};return s.wormholes.push(g),s.solids.push({t:"wormhole",collide:!1,pos:e.slice(),quat:n,style:{kind:"wormhole",role:"entry",radius:i,color:m,pair:f,phase:d*1.7}}),s.solids.push({t:"wormhole",collide:!1,pos:o.slice(),quat:a,style:{kind:"wormhole",role:"exit",radius:c,color:x,pair:f,phase:d*1.7+.9}}),g}function fs({pos:s,arms:t=3,halfLen:e=.68,thick:n=.14,depth:i=.11,speed:r=2,axis:o=null,frameQuat:a=null,color:c="#ffd166",kick:l=.95}){let h=[];for(let d=0;d<t;d++){let f=d*2*Math.PI/t,m=[Math.cos(f)*e,Math.sin(f)*e,0],x=a?Ph(a,m):m,g=en(0,0,1,f),p=a?Sn(a,g):g;h.push({t:"box",half:[e,n,i],shapePos:x,shapeQuat:p})}let u=o||(a?Ph(a,[0,0,1]):[0,0,1]);return{t:"bladeSpinner",shapes:h,pos:s.slice(),quat:a||[0,0,0,1],motion:{type:"spin",axis:u,speed:r},style:{kind:"bladeSpinner",arms:t,half:e,thick:n,depth:i,color:c},phys:{mat:"spinner",kick:l,tag:"spinner"}}}function mr({pos:s,quat:t=[0,0,0,1],half:e,axis:n,amp:i,freq:r=1.3,phase:o=0,color:a="#ff9de2",kick:c=.7}){let l=Math.hypot(n[0],n[1],n[2])||1;return{t:"box",half:e,pos:s.slice(),quat:t,motion:{type:"oscillate",axis:[n[0]/l,n[1]/l,n[2]/l],amp:i,freq:r,phase:o},style:{kind:"sweeper",half:e,color:a},phys:{mat:"spinner",kick:c,tag:"sweeper"}}}function ps({pos:s,quat:t,r:e=.4,h:n=.44,color:i="#ffd166",kick:r=3.4}){return{t:"cyl",r:e,rTop:e*.92,h:n,pos:s.slice(),quat:t,style:{kind:"bumperDisc",r:e,h:n,color:i},phys:{mat:"bumper",kick:r,tag:"bumperDisc"}}}function Lh({cx:s=0,cz:t=0,rimR:e,rimY:n,throatR:i,throatY:r,exp:o=.5,nseg:a=28,edges:c=[0,.085,.23,.46,.72,1],gravity:l=15}){let h=e-i,u=n-r,d=p=>r+u*Math.pow(re((p-i)/h,0,1),o),f=p=>{if(p<=i+.001)return 0;let y=re((p-i)/h,.02,1);return u*o*Math.pow(y,o-1)/h},m=(p,y,w)=>{let b=f(p),N=Math.sqrt(1+b*b);return[-b*y/N,1/N,-b*w/N]},x=(p,y,w)=>{let b=Math.cos(y),N=Math.sin(y),A=m(p,b,N);return{pos:[s+p*b+A[0]*w,d(p)+A[1]*w,t+p*N+A[2]*w],normal:A,tangent:[-N,0,b]}},g=[];for(let p=0;p<c.length-1;p++){let y=i+h*c[p],w=i+h*c[p+1],b=d(y),N=d(w),A=Math.hypot(w-y,N-b),L=(w-y)/A,E=(N-b)/A,_=-E,v=L,P=(y+w)/2,z=2*Math.PI*P/a*1.14;for(let F=0;F<a;F++){let D=(F+.5)*2*Math.PI/a,V=Math.cos(D),R=Math.sin(D),U=[L*V,E,L*R],k=[_*V,v,_*R],j=[-R,0,V],J=(b+N)/2;g.push({t:"box",half:[A/2+.04,.15,z/2],pos:[s+P*V+k[0]*-.15,J+k[1]*-.15,t+P*R+k[2]*-.15],quat:cn(U,k,j),style:{kind:"hidden"},phys:{mat:"surface"}})}}return g.push({t:"shell",collide:!1,pos:[s,0,t],style:{kind:"funnelShell",rimR:e,throatR:i,rimY:n,throatY:r,exp:o}}),{cx:s,cz:t,rimR:e,rimY:n,throatR:i,throatY:r,exp:o,DR:h,DY:u,g:l,yOf:d,slopeOf:f,normalAt:m,pointAt:x,solids:g}}function df(s,{ringRadius:t,ringY:e,wallH:n=.68,nseg:i=28,wallColor:r="#3fc9ff",ringColor:o="#5ee7ff",rimGlow:a="#ffd166",throatGlow:c="#ff5fd2"}){let l=s.solids,{cx:h,cz:u}=s,d=2*Math.PI*t/i*1.1;for(let f=0;f<i;f++){let m=f*2*Math.PI/i,x=Math.cos(m),g=Math.sin(m),p=[-g,0,x];l.push({t:"box",half:[d/2,n,.14],pos:[h+t*x,e+n-.12,u+t*g],quat:cn(p,[0,1,0],[-x,0,-g]),style:{kind:"rimWall",color:r,cx:h,cz:u,radius:t+.14},phys:{mat:"rail"}})}l.push({t:"torus",collide:!1,pos:[h,e+n*2-.1,u],style:{kind:"rimRing",radius:t,tube:.07,color:o}}),l.push({t:"torus",collide:!1,pos:[h,s.rimY+.02,u],style:{kind:"rimRing",radius:s.rimR+.02,tube:.06,color:a}}),l.push({t:"torus",collide:!1,pos:[h,s.throatY+.03,u],style:{kind:"throatRing",radius:s.throatR+.04,tube:.08,color:c}}),l.push({t:"disc",collide:!1,pos:[h,s.throatY-.05,u],style:{kind:"throatGlow",radius:s.throatR*.97}})}function ff(s,t,e,n){let i=[],r=s.solids;return t.forEach(([o,a],c)=>{let l=o+(n?Xt(n,.06):0),u=(a+(n?Xt(n,7):0))*Math.PI/180,d=Math.cos(u),f=Math.sin(u),m=s.normalAt(l,d,f),x=[s.cx+l*d+m[0]*.16,s.yOf(l)+m[1]*.16,s.cz+l*f+m[2]*.16];i.push(x),r.push({t:"sphere",r:e,pos:x,style:{kind:"bumper",r:e,color:c%2?"#ff5fd2":"#ffb347"},phys:{mat:"bumper",kick:2.6,tag:"bumper"}})}),i}function Nh(s,t){let e=s.solids;for(let n of t){let i=s.yOf(n.r0),r=s.yOf(n.r1),o=Math.hypot(n.r1-n.r0,r-i),a=(n.r1-n.r0)/o,c=(r-i)/o,l=-c,h=a,u=(n.r0+n.r1)/2,d=(i+r)/2,f=n.phase??0,m=Math.cos(f),x=Math.sin(f),g=[u+l*n.h,d+h*n.h,0],p=[g[0]*m+g[2]*x,g[1],-g[0]*x+g[2]*m],y=cn([a,c,0],[l,h,0],[0,0,1]),w=f?Sn(en(0,1,0,f),y):y;e.push({t:"box",half:[o/2,.14,.2],pos:[s.cx,0,s.cz],shapePos:p,shapeQuat:w,motion:{type:"spin",axis:[0,1,0],speed:n.speed},style:{kind:"spinner",color:n.color,length:o},phys:{mat:"spinner",kick:n.kick??.45,tag:"spinner"}})}}function Dh(s,t,e,n,i={}){let r=t.body.position,o=t.body.velocity,a=r.x-s.cx,c=r.z-s.cz,l=Math.hypot(a,c);if(l<.05||l>s.rimR+.45||r.y<s.throatY-.45||r.y>s.rimY+1.5)return!1;let h=i.accel??9,u=i.drag??.55,d=i.agit??1.6,f=Mi(s.throatR,s.throatR+.85,l),m=1-Mi(Math.max(s.throatR+.5,s.rimR-.55),s.rimR,l)*.6,x=-c/l,g=a/l,p=o.x*x+o.z*g,y=s.slopeOf(l),w=1/Math.sqrt(1+y*y),b=Math.sqrt(s.g*l*y*w*w);if(p<.86*b){let L=h*f*m*e;o.x+=x*L,o.z+=g*L}let N=1-u*f*e;o.x-=x*p*(1-N),o.z-=g*p*(1-N);let A=n.rng||Math.random;return o.x+=(A()-.5)*d*e,o.z+=(A()-.5)*d*e,!0}function pf({layoutSeed:s=0}={}){let t=fr("funnel",s),e=11,n=Lh({rimR:4.6,rimY:8,throatR:.95,throatY:3.7,exp:.5,nseg:28,edges:[0,.085,.23,.46,.72,1],gravity:e});df(n,{ringRadius:n.rimR+.12,ringY:n.rimY,wallH:.82,nseg:28});let i=ff(n,[[3.8,25],[3.72,115],[3.85,205],[3.78,295],[2.9,68],[2.86,158],[2.92,248],[2.88,338],[2.05,40],[2,130],[2.08,220],[2.02,310]],.4,t);Nh(n,[{r0:2.5,r1:3.95,h:.5,speed:Ee(t)*(.8+t()*.3),color:le(t,["#5ee7ff","#8affc1","#a78bfa"]),phase:t()*Math.PI*2},{r0:1.75,r1:3,h:.5,speed:Ee(t)*(1+t()*.4),color:le(t,["#ff7ad9","#ffb347","#ffd166"]),phase:t()*Math.PI*2},{r0:1.05,r1:2,h:.5,speed:Ee(t)*(1.35+t()*.4),color:le(t,["#ffd166","#5ee7ff","#ff7ad9"]),phase:t()*Math.PI*2}]);let r=-2,o=Lh({cx:r,cz:0,rimR:3.3,rimY:3.35,throatR:.9,throatY:1.72,exp:.5,nseg:24,edges:[0,.12,.32,.6,1],gravity:e});df(o,{ringRadius:o.rimR+.12,ringY:o.rimY,wallH:.85,nseg:24,ringColor:"#ffd166",rimGlow:"#5ee7ff",throatGlow:"#ff7ad9"}),ff(o,[[2.55,45],[2.52,135],[2.58,225],[2.5,315]],.32,t);let a=t()<.55?2:3,c=Ee(t),l=.95+t()*.3,h=t()*Math.PI*2,u=[];for(let dt=0;dt<a;dt++)u.push({r0:.95,r1:3.05,h:.42,speed:c*l*(1+(t()-.5)*.12),color:["#ffb347","#5ee7ff","#ff7ad9","#a78bfa"][dt%4],phase:h+dt*2*Math.PI/a});Nh(o,u);{let Rt=2*Math.PI*1.04/16*1.15;for(let rt=0;rt<16;rt++){let gt=rt*2*Math.PI/16,_t=Math.cos(gt),I=Math.sin(gt),S=[-I,0,_t];o.solids.push({t:"box",half:[Rt/2,.22,.1],pos:[r+1.04*_t,1.68,1.04*I],quat:cn(S,[0,1,0],[-_t,0,-I]),style:{kind:"rail",color:"#ffd166"},phys:{mat:"rail"}})}}let d=-2,f=1.35,m=3.4,x=1,g=1.45,p=.65,y=5.6,w=8,b=x-(w-1)*g-p,N=1.6,A=-13.25,L=(N+A)/2,E=(N-A)/2,_=n.solids,v=[];v.push({t:"box",half:[.15,E,f+.15],pos:[d-m-.15,L,0],style:{kind:"rail",axis:"y"},phys:{mat:"rail"}}),v.push({t:"box",half:[.15,E,f+.15],pos:[d+m+.15,L,0],style:{kind:"rail",axis:"y"},phys:{mat:"rail"}}),v.push({t:"box",half:[m+.3,E,.15],pos:[d,L,-f-.15],style:{kind:"rail",axis:"z"},phys:{mat:"rail"}}),v.push({t:"box",half:[m+.3,E,.15],pos:[d,L,f+.15],style:{kind:"glassWall",axis:"z"},phys:{mat:"rail"}});let P=t()<.5?1:-1,z=[],F=(dt,ft,Rt=0)=>({x:dt.cx+dt.lx[0]*(ft-dt.len/2),y:dt.cy+dt.lx[1]*(ft-dt.len/2),off:ft-dt.len/2});for(let dt=0;dt<w;dt++){let ft=(dt%2===0?1:-1)*P,Rt=x-dt*g,rt=Rt-p,gt=(Rt+rt)/2,_t=Math.hypot(y,p),I=Math.atan2(p,y),S=ft>0?-I:I,W=en(0,0,1,S),ct=[ft>0?Math.cos(I):-Math.cos(I),-Math.sin(I),0],ot=[-Math.sin(S),Math.cos(S),0],et=d-ft*(m-.04-y/2),At={k:dt,dir:ft,hy:Rt,ly:rt,cy:gt,cx:et,len:_t,ang:I,theta:S,quat:W,lx:ct,nv:ot};z.push(At),v.push({t:"box",half:[_t/2,.12,f-.02],pos:[et,gt,0],quat:W,style:{kind:"ramp",dir:ft,color:dt%2?"#45c9ff":"#3ee6a8"},phys:{mat:"surface"}});let Et=Xt(t,.3);if(v.push({t:"cyl",r:.19,h:.8,pos:[et,gt+.34,Et],style:{kind:"peg",r:.19,h:.8,color:"#ffd166"},phys:{mat:"soft",kick:2.2,tag:"peg",kickAxis:[0,0,1]}}),dt%2===1){let Tt=.92+Xt(t,.08),Kt=et-ct[0]*Tt+ot[0]*.42,vt=gt-ct[1]*Tt+ot[1]*.42;v.push({t:"box",half:[.62,.24,.12],pos:[Kt,vt,0],quat:W,motion:{type:"spin",axis:[ot[0],ot[1],0],speed:Ee(t)*(1.7+t()*.6)},style:{kind:"spinner",color:"#ff7ad9",length:1.24},phys:{mat:"spinner",kick:.85,tag:"spinner"}})}for(let Tt of[-1,1]){let Kt=_t-.55,vt=et+ct[0]*(Kt-_t/2),$=gt+ct[1]*(Kt-_t/2)+.3;v.push({t:"sphere",r:.26,pos:[vt,$,Tt*(f-.2)],style:{kind:"bumper",r:.26,color:dt%2?"#5ee7ff":"#ff5fd2"},phys:{mat:"bumper",kick:2,tag:"bumper"}})}}let D={solids:v,gravityFields:[],wormholes:[]},V=le(t,[2,4]),R=le(t,[0,2,4,6].filter(dt=>dt!==V)),U=le(t,[1,3,5,7].filter(dt=>dt!==V)),k=[];for(let dt of[0,2,4,6,7])dt!==V&&dt!==R&&dt!==U&&k.push(dt);let j=uf(t,k).slice(0,2);{let dt=z[R],ft=1.95+Xt(t,.12),Rt=F(dt,ft);v.push(fs({pos:[Rt.x+dt.nv[0]*.42,Rt.y+dt.nv[1]*.42,0],arms:3,halfLen:.62,thick:.14,depth:.11,speed:Ee(t)*(1.7+t()*.7),axis:[0,0,1],color:le(t,["#ffd166","#ff7ad9","#5ee7ff"])}))}{let dt=z[U],ft=4.15+Xt(t,.15),Rt=F(dt,ft);v.push(mr({pos:[Rt.x+dt.nv[0]*.48,Rt.y+dt.nv[1]*.48,0],quat:dt.quat,half:[.26,.28,.42],axis:[0,0,1],amp:.7+t()*.08,freq:1.05+t()*.45,phase:t()*Math.PI*2,color:le(t,["#ff9de2","#ffd166","#8affc1"])}))}for(let dt of j){let ft=z[dt],Rt=3.65+Xt(t,.25),rt=F(ft,Rt),gt=Ee(t)*(.38+t()*.18);v.push(ps({pos:[rt.x+ft.nv[0]*.21,rt.y+ft.nv[1]*.21,gt],quat:ft.quat,r:.34,h:.42,color:le(t,["#ffd166","#8affc1","#ff7ad9"])}))}let J=Lh({cx:d,cz:0,rimR:3.85,rimY:-10.2,throatR:.9,throatY:-12.8,exp:.5,nseg:28,edges:[0,.13,.36,.66,1],gravity:e});v.push({t:"torus",collide:!1,pos:[d,J.rimY+.05,0],style:{kind:"rimRing",radius:2.6,tube:.05,color:"#ff7ad9"}}),Nh(J,[{r0:1,r1:2.4,h:.44,speed:Ee(t)*(.85+t()*.25),color:"#c4b5fd",kick:.32,phase:0},{r0:1,r1:2.4,h:.44,speed:Ee(t)*(.85+t()*.25),color:"#ff9de2",kick:.32,phase:Math.PI}]),v.push({t:"portal",collide:!1,pos:[d,J.throatY-.35,0],style:{kind:"portal",radius:.8,color:"#5ee7ff"}});let lt=t()<.5?"attract":"repel",tt=lt==="attract"?"repel":"attract",It=en(1,0,0,-Math.PI/2);{let dt=t()*Math.PI*2,ft=2.35+t()*.6,Rt=n.pointAt(ft,dt,.95);Gi(D,{pos:Rt.pos,quat:It,planeNormal:[0,1,0],radius:2.05,polarity:lt,accel:4,thickness:1.75,phase:t()*6.28});let rt=t()*Math.PI*2,gt=1.85+t()*.45,_t=o.pointAt(gt,rt,.9);Gi(D,{pos:_t.pos,quat:It,planeNormal:[0,1,0],radius:1.62,polarity:tt,accel:3.8,thickness:1.45,phase:t()*6.28})}{let ft=(le(t,[0,90,180,270])+Xt(t,12))*Math.PI/180,Rt=o.pointAt(2.1,ft,.52),rt=Zn(Rt.normal,Rt.tangent),gt=z[V],I=F(gt,1.25),S=[I.x+gt.nv[0]*.62,I.y+gt.nv[1]*.62,0],W=Zn(gt.nv,gt.lx);pr(D,0,{entryPos:Rt.pos,entryQuat:rt,entryR:.52,entryColor:"#ff5fd2",exitPos:S,exitQuat:W,exitR:.46,exitColor:"#5ee7ff",exitVel:[gt.lx[0]*2.6,gt.lx[1]*2.6,0],cooldown:1.4})}for(let dt of o.solids)_.push(dt);for(let dt of v)_.push(dt);for(let dt of J.solids)_.push(dt);let K=[4.2,3.55,2.9,2.25],ut=K.map(dt=>Math.floor(2*Math.PI*dt/.68));function wt(dt,ft){let Rt=Math.cos(ft),rt=Math.sin(ft),gt=n.normalAt(dt,Rt,rt);return[dt*Rt+gt[0]*.32,n.yOf(dt)+gt[1]*.32,dt*rt+gt[2]*.32]}function yt(dt){let ft=[],Rt=dt;for(let _t=0;_t<K.length&&Rt>0;_t++){let I=Math.min(ut[_t],Rt);ft.push(I),Rt-=I}let rt=[],gt=[];for(let _t=0;_t<ft.length;_t++){let I=ft[_t],S=K[_t],W=2*Math.PI/I,ct=(_t*.5+.5)*W;for(let ot=0;ot<I;ot++){let et=ct+ot*W,At=et;for(let Tt=0;Tt<40;Tt++){let Kt=et+(Tt===0?0:(Tt%2?1:-1)*Math.ceil(Tt/2)*.045*W),vt=wt(S,Kt),$=!1;for(let at of i){let St=vt[0]-at[0],st=vt[1]-at[1],pt=vt[2]-at[2];if(St*St+st*st+pt*pt<.78*.78){$=!0;break}}if(!$)for(let at of gt){let St=vt[0]-at[0],st=vt[1]-at[1],pt=vt[2]-at[2];if(St*St+st*st+pt*pt<.635*.635){$=!0;break}}if(!$){At=Kt;break}}let Et=wt(S,At);gt.push(Et),rt.push({pos:Et,th:At,r:S})}}return rt}let kt=J.throatY-.35,Ot=8.9,Ht=dt=>dt.y<N&&dt.y>J.rimY+.1&&Math.abs(dt.x-d)<m+.25&&Math.abs(dt.z)<f+.2,te=dt=>{let ft=Math.hypot(dt.x-r,dt.z);return dt.y<=n.throatY-.25&&dt.y>o.throatY-.3&&ft<o.rimR+.3},Yt=dt=>{let ft=Math.hypot(dt.x-d,dt.z);return dt.y<=J.rimY+.05&&dt.y>J.throatY-.4&&ft<J.rimR+.3},ee=dt=>re(Math.round((x-dt)/g),0,w-1),G={id:"funnel",name:"\uC740\uD558 \uAE54\uB54C\uAE30",nameEn:"Galaxy Funnel",emoji:"\u{1F300}",gravity:e,maxTime:125,maxSpeed:15,bounds:{min:[-5.6,J.throatY-1.6,-5.2],max:[5.4,9.9,5.2]},center:[0,-1.85,0],view:{fitW:10.6,fitH:24,center:[0,-1.85,0],tilt:.5},camera:{follow:{offset:[0,.6,8.6],look:[0,-1.1,0]},orbit:{target:[0,-1.85,0],azimuth:.45,elevation:.28},top:{pos:[0,-1.85,24],target:[0,-1.85,0]}},solids:_,bumpers:n,gravityFields:D.gravityFields,wormholes:D.wormholes,spawn(dt,ft,Rt,rt,gt){(!G._layout||G._layoutN!==ft)&&(G._layout=yt(ft),G._layoutN=ft);let _t=dr(G,dt,ft,rt,gt),I=G._layout[_t%G._layout.length],S=I.th,W=Math.cos(S),ct=Math.sin(S),ot=I.pos.slice();if(!gt){let At=(rt()-.5)*.04;ot=wt(I.r,S+At)}let et=[0,0,0];if(!gt){let At=re(1+.09*(Rt-1),.8,1.5),Et=(2+rt()*.7+(I.r-2.5)*.1)*At;et=[-ct*Et,0,W*Et]}return{pos:ot,vel:et}},forces(dt,ft,Rt){let rt=dt.body.position,gt=dt.body.velocity;if(rt.y>J.rimY+.05&&gt.y>3.8&&(gt.y=3.8),!(rt.y>n.throatY-.3&&Dh(n,dt,ft,Rt,{accel:9,drag:.14,agit:2}))&&!(te(rt)&&Dh(o,dt,ft,Rt,{accel:8.5,drag:.45,agit:1.6}))&&!(Yt(rt)&&Dh(J,dt,ft,Rt,{accel:8,drag:.55,agit:1.4}))&&Ht(rt)){let _t=ee(rt.y),I=z[_t];Math.abs(rt.y-I.cy)<1.2&&gt.x*I.lx[0]+gt.y*I.lx[1]<1.2&&(gt.x+=I.lx[0]*1.2*ft,gt.y+=I.lx[1]*1.2*ft)}},nudge(dt,ft,Rt){let rt=dt.body.position,gt=dt.body.velocity,_t=Rt.rng||Math.random;if(dt.body.angularVelocity.set(0,0,0),rt.y>n.throatY-.1){let ot=Math.hypot(rt.x,rt.z)||1,et=-rt.z/ot,At=rt.x/ot;gt.x+=et*1-rt.x/ot*(2.6+ft*.8),gt.z+=At*1-rt.z/ot*(2.6+ft*.8),gt.y-=1.4,ft>=3&&(rt.x*=.8,rt.z*=.8,gt.y-=1.5);return}if(te(rt)){let ot=rt.x-r,et=rt.z,At=Math.hypot(ot,et)||1,Et=-et/At,Tt=ot/At;gt.x+=Et*1-ot/At*(2.4+ft*.7),gt.z+=Tt*1-et/At*(2.4+ft*.7),gt.y-=1.3,ft>=3&&(rt.x=r+ot*.75,rt.z=et*.75,gt.y-=1.4);return}if(Yt(rt)){let ot=rt.x-d,et=rt.z,At=Math.hypot(ot,et)||1,Et=-et/At,Tt=ot/At;gt.x+=Et*1.1-ot/At*(2.4+ft*.7),gt.z+=Tt*1.1-et/At*(2.4+ft*.7),gt.y-=1.3,ft>=3&&(rt.x=d+ot*.75,rt.z=et*.75,gt.y-=1.4);return}let I=ee(rt.y),S=z[I],W=2.4+ft*.8,ct=rt.z>.05?-1:rt.z<-.05?1:_t()<.5?-1:1;gt.x+=S.lx[0]*W,gt.y+=S.lx[1]*W-.6,gt.z+=ct*(1.8+ft*.5),ft>=3&&(rt.x=d+S.lx[0]*.4,rt.y=S.cy+.35,rt.z=ct*.6,gt.set(S.lx[0]*1.8,S.lx[1]*1.8,0))},rescue(dt){let ft=dt.body.position,Rt=dt.body.velocity;if(dt.body.angularVelocity.set(0,0,0),ft.y<J.throatY-.25)ft.set(d+(Math.random()-.5)*.3,J.throatY-.5,(Math.random()-.5)*.3),Rt.set(0,-2,0);else if(Yt(ft)||ft.y<=J.rimY+.1){let rt=Math.atan2(ft.z,ft.x-d),gt=2.2;ft.set(d+Math.cos(rt)*gt,J.yOf(gt)+.4,Math.sin(rt)*gt),Rt.set(-Math.sin(rt)*3,0,Math.cos(rt)*3)}else if(te(ft)||ft.y<n.throatY&&ft.y>o.rimY){let rt=ft.x-r,gt=ft.z,_t=Math.atan2(gt,rt),I=1.9;ft.set(r+Math.cos(_t)*I,o.yOf(I)+.4,Math.sin(_t)*I),Rt.set(-Math.sin(_t)*2.8,0,Math.cos(_t)*2.8)}else if(Ht(ft)){let rt=ee(ft.y),gt=z[rt];ft.set(gt.cx,gt.cy+.4,0),Rt.set(gt.lx[0]*1.6,gt.lx[1]*1.6,0)}else ft.set(3,n.yOf(3)+.3,0),Rt.set(0,0,2.6)},finish(dt){return dt.y<J.throatY-.35&&Math.hypot(dt.x-d,dt.z)<2},progress(dt){return re((Ot-dt.y)/(Ot-kt),0,1)}};return G}function mf({layoutSeed:s=0}={}){let t=fr("pinball",s),e=8,n=32*Math.PI/180,i=Math.cos(n),r=Math.sin(n),o=[1,0,0],a=[0,-i,r],c=[0,r,i],l=[0,0,0],h=(T,O,B)=>[l[0]+T,l[1]+a[1]*O+c[1]*B,l[2]+a[2]*O+c[2]*B],u=cn(o,[0,i,-r],c),d=T=>Sn(u,en(0,0,1,T)),f=Sn(u,en(1,0,0,Math.PI/2)),m=3.76,x=5.9,g=5.9,p=10.4,y={v0:10.4,v1:11,gap:.9},w=11,b=15,N={v0:15,v1:15.6,gap:.85},A=15.72,L=A,E=a[2]*A,_=3.4,v=1.35,P=a[1]*A-.95,z=1.45,F=.65,D=5.6,V=6,R=P+1.45,U=[],k=[],j=[],J={solids:U,gravityFields:k,wormholes:j};U.push({t:"box",half:[4.3,L/2+.1,.25],pos:h(0,L/2,-.25),quat:u,style:{kind:"board",w:8.6,len:L},phys:{mat:"surface"}}),U.push({t:"box",half:[4.28,.16,.62],pos:h(0,.18,.62),quat:u,style:{kind:"rail",axis:"u"},phys:{mat:"rail"}});for(let T of[-1,1])U.push({t:"box",half:[.24,L/2+.1,.62],pos:h(T*4.02,L/2,.46),quat:u,style:{kind:"rail",axis:"v",side:T},phys:{mat:"rail"}}),U.push({t:"box",half:[.22,x/2+.2,.62],pos:h(T*4.04,x/2,.62),quat:u,style:{kind:"rail",axis:"v",side:T},phys:{mat:"rail"}});let lt=(T,O,B)=>{let H=m-B,Z=O-T,Q=Math.hypot(H,Z);for(let xt of[-1,1]){let Ut=xt*(m+B)/2,Mt=(T+O)/2,mt=xt<0?Math.atan2(-Z,H):Math.atan2(-Z,-H);U.push({t:"box",half:[Q/2+.05,.16,.62],pos:h(Ut,Mt,.42),quat:d(mt),style:{kind:"funnelWall",side:xt},phys:{mat:"rail"}})}};lt(y.v0,y.v1,y.gap),lt(N.v0,N.v1,N.gap);let tt={u:le(t,[-1.45,0,1.45]),v:8.52+Xt(t,.12),arms:t()<.5?3:4,half:t()<.5?.84:.78,speed:Ee(t)*(1.6+t()*.7),color:le(t,["#ffd166","#ff7ad9","#5ee7ff"])},It=(T,O,B,H)=>Math.hypot(T-B,O-H),K=[],ut=(T,O,B=.32,H=2.6)=>{K.push([T,O,B]),U.push({t:"cyl",r:B,rTop:B*.82,h:1,pos:h(T,O,.28),quat:f,style:{kind:"peg",r:B,h:1,color:"#5ee7ff"},phys:{mat:"bumper",kick:H,tag:"peg"}})},wt=[[6.8,[-2.9,-1.45,0,1.45,2.9]],[7.95,[-2.9,-1.45,0,1.45,2.9]],[9.1,[-2.9,-1.45,0,1.45,2.9]]];for(let[T,O]of wt){let B=T+Xt(t,.07);for(let H of O){let Z=re(H+Xt(t,.12),-(m-.55),m-.55);It(Z,B,tt.u,tt.v)<tt.half+.32+.26||ut(Z,B)}}for(let[T,O]of[[-1.6,12.8],[1.6,12.8],[-2.85,13.75],[2.85,13.75],[-1.3,14.2],[1.3,14.2]])ut(re(T+Xt(t,.13),-3.2,3.2),O+Xt(t,.09),.3,2.8);let yt=(T,O,B=.68,H=3)=>{U.push({t:"sphere",r:B,pos:h(T,O,.42),style:{kind:"asteroid",r:B,seed:(T*7+O*13|0)&7},phys:{mat:"bumper",kick:H,tag:"asteroid"}})};yt(-3,6.55+Xt(t,.2)),yt(3,6.55+Xt(t,.2)),yt(-3,9+Xt(t,.2)),yt(3,9+Xt(t,.2)),yt(-3,11.75+Xt(t,.2)),yt(3,11.75+Xt(t,.2)),yt(-3,13.4+Xt(t,.2)),yt(3,13.4+Xt(t,.2));let kt=(T,O=1.3,B=1.3,H="#a78bfa")=>{let Z=T+Xt(t,.15),Q=O+Xt(t,.1),xt=B+Xt(t,.1),Ut=Math.hypot(Q,xt);for(let Mt of[-1,1]){let mt=Mt*Q/2,Lt=Z+xt/2,Pt=Math.atan2(-xt,Mt*Q);U.push({t:"box",half:[Ut/2,.1,.34],pos:h(mt,Lt,.34),quat:d(Pt),style:{kind:"island",color:H},phys:{mat:"bumper",kick:1.3,tag:"island"}})}};kt(11.3,1.25,1.25,"#a78bfa"),kt(13,1.35,1.35,"#7c5cff");let Ot=[],Ht=(T,O,B,H,Z)=>{Ot.push({u:T,v:O,half:B,speed:H}),U.push({t:"box",half:[B,.16,.3],pos:h(T,O,.42),quat:u,motion:{type:"spin",axis:c,speed:H},style:{kind:"spinner",color:Z,length:B*2},phys:{mat:"spinner",kick:.95,tag:"spinner"}})};for(let[T,O,B]of[[0,7.4,.7],[0,9.3,.8]])It(T,O,tt.u,tt.v)<tt.half+B+.28||Ht(T+Xt(t,.08),O+Xt(t,.06),B,Ee(t)*(1.6+t()*.7),le(t,["#ffd166","#ff7ad9","#5ee7ff"]));U.push(fs({pos:h(tt.u,tt.v,.42),arms:tt.arms,halfLen:tt.half,thick:.16,depth:.12,speed:tt.speed,frameQuat:u,color:tt.color})),U.push(fs({pos:h(0,13.95+Xt(t,.06),.42),arms:t()<.6?4:3,halfLen:.78,thick:.16,depth:.12,speed:Ee(t)*(1.5+t()*.6),frameQuat:u,color:le(t,["#ff7ad9","#ffd166","#a78bfa"])}));let te=["#5ee7ff","#ff7ad9","#8affc1"];for(let T of[-1,1]){let O=T*(2.35+Xt(t,.06)),B=12.35+Xt(t,.08);t()<.5?Ht(O,B,.9,Ee(t)*(2.1+t()*.6),le(t,te)):U.push(ps({pos:h(O,B,.36),quat:f,r:.42,h:.46,color:le(t,["#ffd166","#8affc1","#ff7ad9"])}))}for(let T of[-1,1]){let O=T*(2.18+Xt(t,.05)),B=8.52+Xt(t,.08);It(O,B,tt.u,tt.v)<tt.half+.4+.26||U.push(ps({pos:h(O,B,.36),quat:f,r:.4,h:.44,color:le(t,["#ffd166","#8affc1","#ff7ad9"])}))}U.push(mr({pos:h(0,9.8+Xt(t,.06),.45),quat:u,half:[.5,.28,.34],axis:o,amp:1.2+t()*.25,freq:1+t()*.45,phase:t()*Math.PI*2,color:le(t,["#ff9de2","#ffd166","#8affc1"])}));let Yt=[],ee=(T,O,B,H,Z,Q,xt="#5ee7ff")=>{Yt.push({u0:T,u1:O,v0:B,v1:H,accel:Z,cap:Q}),U.push({t:"rect",collide:!1,pos:h((T+O)/2,(B+H)/2,.035),quat:u,style:{kind:"boostPad",w:O-T,len:H-B,color:xt}})};{let T=Xt(t,.4);ee(-1.1+T,1.1+T,5.25,5.8,6.5,8,"#5ee7ff"),ee(-1.1+T,1.1+T,6.05,6.4,6.5,8,"#5ee7ff");let O=.45+t()*.25;ee(-.45-O-.6,-.45-O+.65,11.05,11.5,6.5,8,"#8affc1"),ee(.45+O-.65,.45+O+.6,11.05,11.5,6.5,8,"#8affc1");let B=Xt(t,.35);ee(-.8+B,.8+B,14.45,14.85,6.5,8,"#8affc1")}let G=[],dt=t()<.5?1:-1,ft=(T,O)=>({x:T.cx+T.lx[0]*(O-T.len/2),y:T.cy+T.lx[1]*(O-T.len/2)});{let T=(R+(P-(V-1)*z-F-.6))/2,O=(R-(P-(V-1)*z-F-.6))/2;U.push({t:"box",half:[.45,O,v+.5],pos:[-_-.45,T,E],style:{kind:"rail",axis:"y"},phys:{mat:"rail"}}),U.push({t:"box",half:[.45,O,v+.5],pos:[_+.45,T,E],style:{kind:"rail",axis:"y"},phys:{mat:"rail"}}),U.push({t:"box",half:[_+.9,O,.45],pos:[0,T,E-v-.45],style:{kind:"rail",axis:"z"},phys:{mat:"rail"}}),U.push({t:"box",half:[_+.9,O,.45],pos:[0,T,E+v+.45],style:{kind:"glassWall",axis:"z"},phys:{mat:"rail"}});for(let B=0;B<V;B++){let H=(B%2===0?1:-1)*dt,Z=P-B*z,Q=Z-F,xt=(Z+Q)/2,Ut=Math.hypot(D,F),Mt=Math.atan2(F,D),mt=H>0?-Mt:Mt,Lt=en(0,0,1,mt),Pt=[H>0?Math.cos(Mt):-Math.cos(Mt),-Math.sin(Mt),0],$t=[-Math.sin(mt),Math.cos(mt),0],oe=-H*(_-.04-D/2);if(G.push({k:B,dir:H,hy:Z,ly:Q,cy:xt,cx:oe,len:Ut,ang:Mt,theta:mt,quat:Lt,lx:Pt,nv:$t}),U.push({t:"box",half:[Ut/2,.12,v-.02],pos:[oe,xt,E],quat:Lt,style:{kind:"ramp",dir:H,color:B%2?"#45c9ff":"#3ee6a8"},phys:{mat:"surface"}}),U.push({t:"cyl",r:.19,rTop:.16,h:.8,pos:[oe,xt+.34,E+Xt(t,.28)],style:{kind:"peg",r:.19,h:.8,color:"#ffd166"},phys:{mat:"soft",kick:1.4,tag:"peg",kickAxis:[0,0,1]}}),B%2===1){let ce=.92+Xt(t,.07);U.push({t:"box",half:[.6,.24,.12],pos:[oe-Pt[0]*ce+$t[0]*.42,xt-Pt[1]*ce+$t[1]*.42,E],quat:Lt,motion:{type:"spin",axis:[$t[0],$t[1],0],speed:Ee(t)*(1.3+t()*.35)},style:{kind:"spinner",color:"#ff7ad9",length:1.2},phys:{mat:"spinner",kick:.5,tag:"spinner"}})}{let ce=H>0?-1:1,Ne=Ut-.6;U.push({t:"sphere",r:.25,pos:[oe+Pt[0]*(Ne-Ut/2),xt+Pt[1]*(Ne-Ut/2)+.3,E+ce*(v-.22)],style:{kind:"bumper",r:.25,color:B%2?"#5ee7ff":"#ff5fd2"},phys:{mat:"bumper",kick:1.8,tag:"bumper"}})}}}let Rt=P-(V-1)*z-F-.6;{let T=t()<.5?"attract":"repel",O=T==="attract"?"repel":"attract";Gi(J,{pos:h(Xt(t,.6),8.5+Xt(t,.3),.3),quat:u,planeNormal:c,radius:1.7,polarity:T,accel:4,thickness:.8,phase:t()*6.28}),Gi(J,{pos:h(Xt(t,.8),12.3+Xt(t,.35),.3),quat:u,planeNormal:c,radius:1.6,polarity:O,accel:3.8,thickness:.8,phase:t()*6.28})}{let T=[{u:Ee(t)*2.35,v:10.12+Xt(t,.06),tier:0,a:"#ff5fd2",b:"#5ee7ff"},{u:Ee(t)*2.4,v:14.45+Xt(t,.06),tier:2,a:"#ffd166",b:"#a78bfa"}];for(let O=0;O<T.length;O++){let B=T[O],H=h(B.u,B.v,.45),Z=Zn(c,o),Q=G[B.tier],xt=ft(Q,1.25),Ut=[xt.x+Q.nv[0]*.62,xt.y+Q.nv[1]*.62,E],Mt=Zn(Q.nv,Q.lx);pr(J,O,{entryPos:H,entryQuat:Z,entryR:.52,entryColor:B.a,exitPos:Ut,exitQuat:Mt,exitR:.46,exitColor:B.b,exitVel:[Q.lx[0]*2.7,Q.lx[1]*2.7,0],cooldown:1.35})}}let rt=3.85,gt=P-(V-1)*z-F-.75,_t=gt-2.3,I=0,S=E,W=.9,ct=rt-W,ot=gt-_t,et=T=>_t+ot*Math.pow(re((T-W)/ct,0,1),.5),At=T=>{if(T<=W+.001)return 0;let O=re((T-W)/ct,.03,1);return ot*.5*Math.pow(O,-.5)/ct};{let O=[0,.13,.36,.66,1];for(let Z=0;Z<O.length-1;Z++){let Q=W+ct*O[Z],xt=W+ct*O[Z+1],Ut=et(Q),Mt=et(xt),mt=Math.hypot(xt-Q,Mt-Ut),Lt=(xt-Q)/mt,Pt=(Mt-Ut)/mt,$t=-Pt,oe=Lt,ce=(Q+xt)/2,Ne=2*Math.PI*ce/26*1.14;for(let Ye=0;Ye<26;Ye++){let $e=(Ye+.5)*2*Math.PI/26,sn=Math.cos($e),fn=Math.sin($e),vn=[Lt*sn,Pt,Lt*fn],qi=[$t*sn,oe,$t*fn],ro=[-fn,0,sn],Za=(Ut+Mt)/2;U.push({t:"box",half:[mt/2+.04,.15,Ne/2],pos:[I+ce*sn+qi[0]*-.15,Za+qi[1]*-.15,S+ce*fn+qi[2]*-.15],quat:cn(vn,qi,ro),style:{kind:"hidden"},phys:{mat:"surface"}})}}U.push({t:"shell",collide:!1,pos:[I,0,S],style:{kind:"funnelShell",rimR:rt,throatR:W,rimY:gt,throatY:_t,exp:.5}}),U.push({t:"torus",collide:!1,pos:[I,gt+.04,S],style:{kind:"rimRing",radius:rt+.03,tube:.07,color:"#ff7ad9"}}),U.push({t:"torus",collide:!1,pos:[I,_t+.03,S],style:{kind:"throatRing",radius:W+.04,tube:.07,color:"#5ee7ff"}}),U.push({t:"disc",collide:!1,pos:[I,_t-.05,S],style:{kind:"throatGlow",radius:W*.96}});{let Q=rt+.14,xt=.95,Ut=2*Math.PI*Q/24*1.1;for(let Mt=0;Mt<24;Mt++){let mt=Mt*2*Math.PI/24,Lt=Math.cos(mt),Pt=Math.sin(mt),$t=[-Pt,0,Lt];U.push({t:"box",half:[Ut/2,xt,.14],pos:[I+Q*Lt,gt+xt-.12,S+Q*Pt],quat:cn($t,[0,1,0],[-Lt,0,-Pt]),style:{kind:"rimWall",color:"#3fc9ff",cx:I,cz:S,radius:Q+.14},phys:{mat:"rail"}})}}let B=Ee(t),H=.8+t()*.25;for(let Z of[0,Math.PI]){let Mt=et(1),mt=et(2.7),Lt=Math.hypot(2.7-1,mt-Mt),Pt=(2.7-1)/Lt,$t=(mt-Mt)/Lt,oe=-$t,ce=Pt,Ne=(1+2.7)/2,Ye=(Mt+mt)/2,$e=[Ne+oe*.42,Ye+ce*.42,0],sn=Math.cos(Z),fn=Math.sin(Z),vn=cn([Pt,$t,0],[oe,ce,0],[0,0,1]);U.push({t:"box",half:[Lt/2,.13,.17],pos:[I,0,S],shapePos:[$e[0]*sn+$e[2]*fn,$e[1],-$e[0]*fn+$e[2]*sn],shapeQuat:Z?Sn(en(0,1,0,Z),vn):vn,motion:{type:"spin",axis:[0,1,0],speed:B*H},style:{kind:"spinner",color:Z?"#ff9de2":"#c4b5fd",length:Lt},phys:{mat:"spinner",kick:.3,tag:"spinner"}})}U.push({t:"portal",collide:!1,pos:[I,_t-.35,S],style:{kind:"portal",radius:.82,color:"#a78bfa"}})}let Et=_t-.4,Tt=T=>{let O=T.y-l[1],B=T.z-l[2];return[T.x-l[0],O*a[1]+B*a[2]]},Kt=T=>{let O=T.y-l[1],B=T.z-l[2];return O*c[1]+B*c[2]},vt=T=>{let O=Math.hypot(T.x-I,T.z-S);return T.y<gt+.05&&T.y>_t-.4&&O<rt+.3},$=(T,O,B,H,Z=8,Q=.55,xt=1.4)=>{let Ut=T.x-I,Mt=T.z-S,mt=Math.hypot(Ut,Mt);if(mt<.05||mt>rt+.4)return;let Lt=Mi(W,W+.85,mt),Pt=1-Mi(rt-.6,rt,mt)*.6,$t=-Mt/mt,oe=Ut/mt,ce=O.x*$t+O.z*oe,Ne=At(mt),Ye=1/Math.sqrt(1+Ne*Ne),$e=Math.sqrt(e*mt*Ne*Ye*Ye);if(ce<.86*$e){let vn=Z*Lt*Pt*B;O.x+=$t*vn,O.z+=oe*vn}let sn=1-Q*Lt*B;O.x-=$t*ce*(1-sn),O.z-=oe*ce*(1-sn);let fn=H.rng||Math.random;O.x+=(fn()-.5)*xt*B,O.z+=(fn()-.5)*xt*B},at=T=>T.y<R&&T.y>gt+.05&&Math.abs(T.x)<_+.3&&Math.abs(T.z-E)<v+.25,St=T=>re(Math.round((P-T)/z),0,V-1),st=12,pt=.62,bt=.62,Nt={id:"pinball",name:"\uC18C\uD589\uC131 \uD540\uBCFC",nameEn:"Asteroid Pinball",emoji:"\u2604\uFE0F",gravity:e,maxTime:125,maxSpeed:14,bounds:{min:[-4.9,_t-1.8,-3.6],max:[4.9,4,S+rt+.6]},center:[0,a[1]*12.45,a[2]*12.45],view:{fitW:9.8,fitH:25.2,center:[0,a[1]*12.45,a[2]*12.45],tilt:n},camera:{follow(T){return{pos:[T.x+c[0]*8.6+a[0]*-1.4,T.y+c[1]*8.6+a[1]*-1.4,T.z+c[2]*8.6+a[2]*-1.4],target:[T.x+a[0]*1.5,T.y+a[1]*1.5,T.z+a[2]*1.5]}},orbit:{target:[0,a[1]*12.45,a[2]*12.45],azimuth:.32,elevation:.18},top:{pos:[0,-10,26],target:[0,a[1]*12.45,a[2]*12.45]}},solids:U,pads:Yt,pegs:K,spinners:Ot,tiers:G,gravityFields:k,wormholes:j,bowl:{rimR:rt,rimY:gt,throatR:W,throatY:_t,cx:I,cz:S},spawn(T,O,B,H,Z){let Q=Math.min(st,O),xt=dr(Nt,T,O,H,Z),Ut=Math.floor(xt/Q),Mt=xt%Q,Pt=-((Math.min(Q,O-Ut*Q)-1)*pt)/2+Mt*pt,$t=.72+Ut*bt;Z||(Pt+=(H()-.5)*.03,$t+=(H()-.5)*.03),Pt=re(Pt,-(m-.35),m-.35);let oe=h(Pt,$t,.305),ce=[0,0,0];if(!Z){let Ne=re(1+.09*(B-1),.8,1.5),Ye=(.55+H()*1.2)*Ne,$e=(H()-.5)*.9;ce=[o[0]*$e+a[0]*Ye,o[1]*$e+a[1]*Ye,o[2]*$e+a[2]*Ye]}return{pos:oe,vel:ce}},forces(T,O,B){let H=T.body.position,Z=T.body.velocity;if(H.y>gt+.05&&Z.y>3.8&&(Z.y=3.8),vt(H)){$(H,Z,O,B,6.5,1.5,1.4);return}let[Q,xt]=Tt(H),Ut=Kt(H),Mt=Z.x*c[0]+Z.y*c[1]+Z.z*c[2];if(Mt>.35){let mt=Mt-.35;Z.x-=c[0]*mt,Z.y-=c[1]*mt,Z.z-=c[2]*mt}if(!(xt<0||xt>A+.5)){if(Math.abs(Ut)<.8){let mt=Z.x*Z.x+Z.y*Z.y+Z.z*Z.z;for(let Lt=0;Lt<Yt.length;Lt++){let Pt=Yt[Lt];if(Q>=Pt.u0&&Q<=Pt.u1&&xt>=Pt.v0&&xt<=Pt.v1&&Z.x*a[0]+Z.y*a[1]+Z.z*a[2]<Pt.cap&&mt<64){let oe=Pt.accel*O;Z.x+=a[0]*oe,Z.y+=a[1]*oe,Z.z+=a[2]*oe,T.boostFlag=!0}}}if(at(H)){let mt=St(H.y),Lt=G[mt];Lt&&Math.abs(H.y-Lt.cy)<1.1&&Z.x*Lt.lx[0]+Z.y*Lt.lx[1]<1.6&&(Z.x+=Lt.lx[0]*2.6*O,Z.y+=Lt.lx[1]*2.6*O)}}},nudge(T,O,B){let H=T.body.position,Z=T.body.velocity,Q=B.rng||Math.random;if(T.body.angularVelocity.set(0,0,0),vt(H)){let Lt=H.x-I,Pt=H.z-S,$t=Math.hypot(Lt,Pt)||1,oe=-Pt/$t,ce=Lt/$t;Z.x+=oe*1.1-Lt/$t*(2.3+O*.7),Z.z+=ce*1.1-Pt/$t*(2.3+O*.7),Z.y-=1.2,O>=3&&(H.x*=.8,H.z=S+Pt*.8,Z.y-=1.4);return}let[xt,Ut]=Tt(H);if(at(H)){let Lt=St(H.y),Pt=G[Lt],$t=2.2+O*.8,oe=H.z>E+.05?-1:H.z<E-.05?1:Q()<.5?-1:1;Z.x+=Pt.lx[0]*$t,Z.y+=Pt.lx[1]*$t-.6,Z.z+=oe*(1.8+O*.5),O>=3&&(H.set(Pt.cx+Pt.lx[0]*.4,Pt.cy+.35,E+oe*.6),Z.set(Pt.lx[0]*1.8,Pt.lx[1]*1.8,0));return}let Mt=2.2+O*.8,mt=(Q()-.5)*(1.6+O*.4);if(Z.x+=a[0]*Mt+o[0]*mt,Z.y+=a[1]*Mt,Z.z+=a[2]*Mt,O>=3){let Lt=re(xt*.6,-(m-.5),m-.5),Pt=re(Ut+.6,.9,A-.5),$t=h(Lt,Pt,.45);H.set($t[0],$t[1],$t[2]),Z.set(a[0]*1.5,a[1]*1.5,a[2]*1.5)}},rescue(T){let O=T.body.position,B=T.body.velocity;if(T.body.angularVelocity.set(0,0,0),O.y<_t-.2){O.set(I+(Math.random()-.5)*.3,_t-.5,S+(Math.random()-.5)*.3),B.set(0,-2.2,0);return}if(O.y<gt+.15){let Mt=Math.atan2(O.z-S,O.x-I),mt=2.5;O.set(I+Math.cos(Mt)*mt,et(mt)+.4,S+Math.sin(Mt)*mt),B.set(-Math.sin(Mt)*3,0,Math.cos(Mt)*3);return}let[H,Z]=Tt(O);if(at(O)||O.y<R){let Mt=St(Math.min(O.y,R-.1)),mt=G[Mt];O.set(mt.cx,mt.cy+.4,E),B.set(mt.lx[0]*1.6,mt.lx[1]*1.6,0);return}let Q=re(H%6,-2.5,2.5),xt=re(Z-.4,.9,A-.4),Ut=h(Q,xt,.5);O.set(Ut[0],Ut[1],Ut[2]),B.set(a[0]*1.6,a[1]*1.6,a[2]*1.6)},finish(T){return T.y<Et&&Math.hypot(T.x-I,T.z-S)<2.2},progress(T){let O=A+(P-_t);if(at(T)||T.y<=gt+.25)return re((A+(a[1]*A-T.y))/O,0,1);let[,B]=Tt(T);return re(B/O,0,1)}};return Nt}function gf({layoutSeed:s=0}={}){let t=fr("slalom",s),e=1.55,n=3.9,i=14,r=6,o=.62,a=1.3,c=6.4,l=10.5,h=Math.atan2(o,r),u=Math.cos(h),d=Math.sin(h),f=Math.hypot(r,o),m=o/r,x=[],g=[],p=[],y={solids:x,gravityFields:g,wormholes:p},w=t()<.5?1:-1,b=[],N=Array.from({length:i},()=>[]),A=[0,3,4,7,8,11,12],L=[1,2,5,6,9,10,13],E=le(t,[0,4,8,12]),_=t()<.4?le(t,[3,7,11].filter($=>$!==E)):-1,v=A.filter($=>$!==E&&$!==_),P=le(t,v),z=le(t,v.filter($=>$!==P)),F=new Set([P,z]),D=le(t,[1,2,5,6]),V=le(t,[9,10]),R=D+2+(t()<.5?0:1),U=V+2+(t()<.5?0:1),k=[le(t,[0,3,4,7].filter($=>$!==E)),le(t,[8,11,12].filter($=>$!==_&&$!==E))],j=[1,2,5,6,9,10,13].filter($=>$!==D&&$!==V&&$!==R&&$!==U),J=le(t,j);for(let $=0;$<i;$++){let at=($%2===0?1:-1)*w,St=-at*n,st=c-$*a,pt=St+at*r,bt=st-o,Nt=at>0?-h:h,T=en(0,0,1,Nt),O=[at>0?u:-u,-d,0],B=[-Math.sin(Nt),Math.cos(Nt),0],H=(St+pt)/2,Z=(st+bt)/2,Q={k:$,dir:at,xHi:St,yHi:st,xLo:pt,yLo:bt,theta:Nt,quat:T,lx:O,nv:B,cx:H,cy:Z,kind:"gate",boost0:.45+t()*.2,boost1:0};Q.boost1=Q.boost0+1.1+t()*.25,b.push(Q);let xt=(Mt,mt=0,Lt=0)=>[St+O[0]*Mt+B[0]*Lt,st+O[1]*Mt+B[1]*Lt,mt];x.push({t:"box",half:[f/2,.12,e-.01],pos:[H,Z,0],quat:T,style:{kind:"ramp",dir:at,color:$%2?"#5ee7ff":"#8affc1"},phys:{mat:"surface"}});for(let Mt of[-1,1])x.push({t:"box",collide:!1,half:[f/2,.06,.07],pos:[H+B[0]*.19,Z+B[1]*.19,Mt*(e-.02)],quat:T,style:{kind:"railEdge",color:$%2?"#5ee7ff":"#8affc1"}});{let Mt=Q.boost0,mt=Q.boost1,Lt=(Mt+mt)/2,Pt=xt(Lt,0,.035);x.push({t:"rect",collide:!1,pos:Pt,quat:T,style:{kind:"boostStrip",w:e*2-.06,len:mt-Mt,color:$%3===0?"#ffd166":"#ff9de2"}})}let Ut=$%4;if(Ut===0||Ut===3)if(Q.kind="gate",$===E||$===_){let Mt=3.7+Xt(t,.2),mt=xt(Mt,0,.42);x.push(fs({pos:mt,arms:3,halfLen:.66,thick:.13,depth:.11,speed:Ee(t)*(1.6+t()*.6),axis:[0,0,1],color:le(t,["#ffd166","#ff7ad9","#5ee7ff"])})),N[$].push({d:Mt,r:.7}),Q.kind="island"}else{let Mt=3.7+Xt(t,.25),mt=xt(Mt,0,.42),Lt=Ee(t)*(1.7+t()*.7);if(x.push({t:"box",half:[.66,.26,.13],pos:mt,quat:T,motion:{type:"spin",axis:[B[0],B[1],0],speed:Lt},style:{kind:"spinner",color:le(t,["#ff7ad9","#ffd166","#a78bfa"]),length:1.48},phys:{mat:"spinner",kick:.85,tag:"spinner"}}),Ut===3){let Pt=4.55+Xt(t,.12);for(let $t of[-.62+Xt(t,.1),.62+Xt(t,.1)]){let oe=xt(Pt,$t,.36);x.push({t:"cyl",r:.19,h:.8,pos:oe,quat:T,style:{kind:"peg",r:.19,h:.8,color:"#ffd166"},phys:{mat:"soft",kick:2.2,tag:"peg",kickAxis:[0,0,1]}})}Q.kind="gatepeg"}}else{let Mt=1.95+t()*.25,mt=4.25+t()*.25,Lt=(Mt+mt)/2,Pt=St+O[0]*Lt+B[0]*.3,$t=st+O[1]*Lt+B[1]*.3;if(x.push({t:"box",half:[(mt-Mt)/2,.46,.3],pos:[Pt,$t,0],quat:T,style:{kind:"island",color:Ut===1?"#a78bfa":"#7c5cff"},phys:{mat:"bumper",kick:1.25,tag:"island"}}),Q.kind="island",Ut===2){let oe=4.9+Xt(t,.08),ce=xt(oe,0,.36);x.push({t:"cyl",r:.2,h:.8,pos:ce,quat:T,style:{kind:"peg",r:.2,h:.8,color:"#ffd166"},phys:{mat:"soft",kick:2.3,tag:"peg",kickAxis:[0,0,1]}}),Q.kind="islandpeg"}}if(F.has($)){let Mt=2.05+t()*.3,mt=xt(Mt,0,.48);x.push(mr({pos:mt,quat:T,half:[.26,.3,.36],axis:[0,0,1],amp:.8+t()*.1,freq:1.1+t()*.5,phase:t()*Math.PI*2,color:le(t,["#ff9de2","#ffd166","#8affc1"])})),N[$].push({d:Mt,r:.32})}if($===J){let Mt=1.2+t()*.3,mt=Ee(t)*.62,Lt=xt(Mt,mt,.2);x.push(ps({pos:Lt,quat:T,r:.34,h:.4,color:le(t,["#ffd166","#8affc1","#ff7ad9"])})),N[$].push({d:Mt,z:mt,r:.4})}}{let $=t()<.5?"attract":"repel";for(let at=0;at<2;at++){let St=re(k[at],0,i-1),st=b[St],pt=3.7+Xt(t,.15),bt=Xt(t,.35),Nt=[st.xHi+st.lx[0]*pt+st.nv[0]*.3,st.yHi+st.lx[1]*pt+st.nv[1]*.3,bt];Gi(y,{pos:Nt,quat:Zn(st.nv,st.lx),planeNormal:st.nv,radius:1.5,polarity:at===0?$:$==="attract"?"repel":"attract",accel:4,thickness:.65,phase:t()*6.28})}}{let $=[{ek:D,xk:R,a:"#ff5fd2",b:"#5ee7ff"},{ek:V,xk:U,a:"#ffd166",b:"#a78bfa"}];for(let at=0;at<$.length;at++){let{ek:St,xk:st,a:pt,b:bt}=$[at],Nt=b[St],T=4.75+Xt(t,.1),O=Ee(t)*1.02,B=[Nt.xHi+Nt.lx[0]*T+Nt.nv[0]*.5,Nt.yHi+Nt.lx[1]*T+Nt.nv[1]*.5,O],H=b[re(st,0,i-1)],Z=1.15,Q=Xt(t,.2),xt=[H.xHi+H.lx[0]*Z+H.nv[0]*.65,H.yHi+H.lx[1]*Z+H.nv[1]*.65,Q];pr(y,at,{entryPos:B,entryQuat:Zn(Nt.nv,Nt.lx),entryR:.52,entryColor:pt,exitPos:xt,exitQuat:Zn(H.nv,H.lx),exitR:.46,exitColor:bt,exitVel:[H.lx[0]*2.8,H.lx[1]*2.8,0],cooldown:1.35}),N[St].push({d:T,z:O,r:.52}),N[re(st,0,i-1)].push({d:Z,z:Q,r:.46})}}let lt=4.3,tt=-11.4,It=.62,K=-14.2,ut=lt-It,wt=tt-K,yt=.5,kt=$=>{let at=re(($-It)/ut,0,1);return K+wt*Math.pow(at,yt)},Ot=$=>{let at=re(($-It)/ut,.03,1);return wt*yt*Math.pow(at,yt-1)/ut};{let at=[0,.12,.34,.64,1];for(let pt=0;pt<at.length-1;pt++){let bt=It+ut*at[pt],Nt=It+ut*at[pt+1],T=kt(bt),O=kt(Nt),B=Math.hypot(Nt-bt,O-T),H=(Nt-bt)/B,Z=(O-T)/B,Q=-Z,xt=H,Ut=(bt+Nt)/2,Mt=2*Math.PI*Ut/24*1.14;for(let mt=0;mt<24;mt++){let Lt=(mt+.5)*2*Math.PI/24,Pt=Math.cos(Lt),$t=Math.sin(Lt),oe=[H*Pt,Z,H*$t],ce=[Q*Pt,xt,Q*$t],Ne=[-$t,0,Pt],Ye=(T+O)/2;x.push({t:"box",half:[B/2+.04,.15,Mt/2],pos:[Ut*Pt+ce[0]*-.15,Ye+ce[1]*-.15,Ut*$t+ce[2]*-.15],quat:cn(oe,ce,Ne),style:{kind:"hidden"},phys:{mat:"surface"}})}}x.push({t:"shell",collide:!1,style:{kind:"funnelShell",rimR:lt,throatR:It,rimY:tt,throatY:K,exp:yt}}),x.push({t:"torus",collide:!1,pos:[0,tt+.04,0],style:{kind:"rimRing",radius:2.95,tube:.055,color:"#a78bfa"}}),x.push({t:"torus",collide:!1,pos:[0,K+.03,0],style:{kind:"throatRing",radius:It+.04,tube:.07,color:"#ff7ad9"}}),x.push({t:"disc",collide:!1,pos:[0,K-.05,0],style:{kind:"throatGlow",radius:It*.96}});let St=Ee(t)*(.72+t()*.2),st=[{r0:1.05,r1:2.35,h:.42,speed:St,color:"#c4b5fd",phase:0},{r0:1.05,r1:2.35,h:.42,speed:St,color:"#ff9de2",phase:Math.PI}];for(let pt=0;pt<st.length;pt++){let bt=st[pt],Nt=kt(bt.r0),T=kt(bt.r1),O=Math.hypot(bt.r1-bt.r0,T-Nt),B=(bt.r1-bt.r0)/O,H=(T-Nt)/O,Z=-H,Q=B,xt=(bt.r0+bt.r1)/2,Ut=(Nt+T)/2,Mt=bt.phase??0,mt=Math.cos(Mt),Lt=Math.sin(Mt),Pt=[xt+Z*bt.h,Ut+Q*bt.h,0],$t=cn([B,H,0],[Z,Q,0],[0,0,1]);x.push({t:"box",half:[O/2,.13,.17],pos:[0,0,0],shapePos:[Pt[0]*mt+Pt[2]*Lt,Pt[1],-Pt[0]*Lt+Pt[2]*mt],shapeQuat:Mt?Sn(en(0,1,0,Mt),$t):$t,motion:{type:"spin",axis:[0,1,0],speed:bt.speed},style:{kind:"spinner",color:bt.color,length:O},phys:{mat:"spinner",kick:.32,tag:"spinner"}})}x.push({t:"portal",collide:!1,pos:[0,K-.32,0],style:{kind:"portal",radius:.82,color:"#a78bfa"}})}let Ht=7.05,te=K-.5,Yt=(Ht+te)/2,ee=(Ht-te)/2,G=K-.5,dt=(Ht+G)/2,ft=(Ht-G)/2;for(let $ of[-1,1])x.push({t:"box",half:[.15,ee,e+.2],pos:[$*(n+.15),Yt,0],style:{kind:"glassWall",axis:"x"},phys:{mat:"rail"}}),x.push({t:"box",half:[n+.3,ft,.15],pos:[0,dt,$*(e+.15)],style:{kind:"glassWall",axis:"z"},phys:{mat:"rail"}}),x.push({t:"box",collide:!1,half:[.045,ee,.045],pos:[$*(n+.08),Yt,$*(e+.08)],style:{kind:"railEdge",color:"#5ee7ff"}}),x.push({t:"box",collide:!1,half:[.045,ee,.045],pos:[$*(n+.08),Yt,-$*(e+.08)],style:{kind:"railEdge",color:"#5ee7ff"}});let Rt=($,at)=>{let St=b[$],st=St.dir>0?at-St.xHi:St.xHi-at;return St.yHi-st*m},rt=$=>{let at=-1,St=1e9;for(let st=0;st<i;st++){let pt=b[st];if(!(pt.dir>0?$.x>=pt.xHi-.2&&$.x<=pt.xLo+.6:$.x<=pt.xHi+.2&&$.x>=pt.xLo-.6))continue;let Nt=Math.abs($.y-Rt(st,re($.x,Math.min(pt.xHi,pt.xLo),Math.max(pt.xHi,pt.xLo))));Nt<1.1&&Nt<St&&(St=Nt,at=st)}return at>=0?at:re(Math.floor((c-$.y)/a),0,i-1)},gt=[.42,1.05,1.68,4.42,5.02],_t=[.42,1.05,1.68,3.62,4.2,4.78],I=[.42,1.05,4.62,5.2],S=[.42,1.05,4.55,5.12],W=[-1.05,-.35,.35,1.05],ct=$=>$==="gate"?gt:$==="gatepeg"?_t:$==="island"?I:S,ot=$=>{let at=ct(b[$].kind),St=N[$];return St.length?at.filter(st=>!St.some(pt=>{let bt=pt.r+.32;return Math.abs(st-pt.d)>=bt?!1:pt.z==null?!0:W.some(Nt=>Math.abs(Nt-pt.z)<bt)})):at},et=b.map(($,at)=>ot(at)),At=[0];for(let $=0;$<i;$++)At.push(At[$]+et[$].length*W.length);let Et=At[i],Tt=6.75,Kt=K-.35,vt={id:"slalom",name:"\uADA4\uB3C4 \uC2AC\uB77C\uB86C",nameEn:"Orbit Slalom",emoji:"\u{1F6F8}",gravity:l,maxTime:125,maxSpeed:15,bounds:{min:[-4.4,K-1.6,-2],max:[4.4,7.4,2]},center:[0,-3.9,0],view:{fitW:9.6,fitH:23.4,center:[0,-3.9,0]},camera:{follow($){return{pos:[$.x*.85,$.y+.9,$.z+11.2],target:[$.x*.85,$.y-.7,$.z]}},orbit:{target:[0,-3.9,0],azimuth:.5,elevation:.2},top:{pos:[0,-3.9,26],target:[0,-3.9,0]}},solids:x,rampInfo:b,gravityFields:g,wormholes:p,vortex:{rimR:lt,rimY:tt,throatR:It,throatY:K},slotCount:Et,spawn($,at,St,st,pt){let bt=dr(vt,$,at,st,pt)%Et,Nt=0;for(;Nt<i-1&&bt>=At[Nt+1];)Nt++;let T=bt-At[Nt],O=W.length,B=et[Nt],H=Math.min(B.length-1,Math.floor(T/O)),Z=T%O,Q=b[Nt],xt=B[H],Ut=W[Z];pt||(Ut+=(st()-.5)*.06);let Mt=Q.xHi+Q.lx[0]*xt+Q.nv[0]*.305,mt=Q.yHi+Q.lx[1]*xt+Q.nv[1]*.305,Lt=[0,0,0];if(!pt){let Pt=re(1+.09*(St-1),.8,1.5),$t=(.5+st()*.9)*Pt,oe=(st()-.5)*.5;Lt=[Q.lx[0]*$t,Q.lx[1]*$t,oe]}return{pos:[Mt,mt,Ut],vel:Lt}},forces($,at,St){let st=$.body.position,pt=$.body.velocity,bt=Math.hypot(st.x,st.z);if(st.y<tt+.04&&st.y>K-.3&&bt<lt+.35&&bt>.05){let Q=Mi(It+.05,It+.75,bt),xt=1-Mi(lt-.55,lt,bt)*.6,Ut=-st.z/bt,Mt=st.x/bt,mt=pt.x*Ut+pt.z*Mt,Lt=Ot(bt),Pt=1/Math.sqrt(1+Lt*Lt),$t=Math.sqrt(l*bt*Lt*Pt*Pt);if(mt<.86*$t){let Ne=8*Q*xt*at;pt.x+=Ut*Ne,pt.z+=Mt*Ne}let oe=1-.5*Q*at;pt.x-=Ut*mt*(1-oe),pt.z-=Mt*mt*(1-oe);let ce=St.rng||Math.random;pt.x+=(ce()-.5)*1.4*at,pt.z+=(ce()-.5)*1.4*at;return}if(st.y<tt-.5)return;let Nt=rt(st),T=b[Nt],O=st.x-T.xHi,B=st.y-T.yHi,H=O*T.lx[0]+B*T.lx[1],Z=O*T.nv[0]+B*T.nv[1];if(H>=T.boost0&&H<=T.boost1&&Z>0&&Z<.8&&Math.abs(st.z)<e&&pt.x*T.lx[0]+pt.y*T.lx[1]<10.5){let xt=12*at;pt.x+=T.lx[0]*xt,pt.y+=T.lx[1]*xt}},nudge($,at,St){let st=$.body.position,pt=$.body.velocity,bt=St.rng||Math.random;if($.body.angularVelocity.set(0,0,0),st.y<tt-.02){let H=Math.hypot(st.x,st.z)||1,Z=-st.z/H,Q=st.x/H;pt.x+=Z*1.1-st.x/H*(2.2+at*.7),pt.z+=Q*1.1-st.z/H*(2.2+at*.7),pt.y-=1.2,at>=3&&(st.x*=.8,st.z*=.8,pt.y-=1.4);return}let Nt=rt(st),T=b[Nt],O=2.4+at*.8,B=st.z>.05?1:st.z<-.05||bt()<.5?-1:1;if(pt.x+=T.lx[0]*O,pt.y+=T.lx[1]*O-.6,pt.z+=B*(2.2+at*.6),at>=2&&Math.abs(st.z)<.6&&(st.z=B*.95),at>=3){let H=re(st.x+T.lx[0]*.5,Math.min(T.xHi,T.xLo),Math.max(T.xHi,T.xLo)),Z=Rt(Nt,H)+.45;st.set(H,Z,B*.95),pt.set(T.lx[0]*1.6,T.lx[1]*1.6,0)}},rescue($){let at=$.body.position,St=$.body.velocity,st=Math.hypot(at.x,at.z);if(at.y<K-.2||at.y<tt&&st<It+.25)at.set((Math.random()-.5)*.3,K-.5,(Math.random()-.5)*.3),St.set(0,-2.5,0);else if(at.y<tt-.02){let pt=Math.atan2(at.z,at.x),bt=2.2;at.set(Math.cos(pt)*bt,kt(bt)+.4,Math.sin(pt)*bt),St.set(-Math.sin(pt)*3.2,0,Math.cos(pt)*3.2)}else{let pt=re(rt(at),0,i-1),bt=b[pt],Nt=re(at.x,Math.min(bt.xHi,bt.xLo),Math.max(bt.xHi,bt.xLo));at.set(Nt,Rt(pt,Nt)+.42,re(at.z,-1,1)),St.set(bt.lx[0]*1.5,bt.lx[1]*1.5-.3,0)}$.body.angularVelocity.set(0,0,0)},finish($){return $.y<K-.35&&Math.hypot($.x,$.z)<1.9},progress($){return re((Tt-$.y)/(Tt-Kt),0,1)}};return vt}var xf=[{id:"funnel",name:"\uC740\uD558 \uAE54\uB54C\uAE30",short:"\uAE54\uB54C\uAE30",nameEn:"Galaxy Funnel",emoji:"\u{1F300}"},{id:"pinball",name:"\uC18C\uD589\uC131 \uD540\uBCFC",short:"\uD540\uBCFC",nameEn:"Asteroid Pinball",emoji:"\u2604\uFE0F"},{id:"slalom",name:"\uADA4\uB3C4 \uC2AC\uB77C\uB86C",short:"\uC2AC\uB77C\uB86C",nameEn:"Orbit Slalom",emoji:"\u{1F6F8}"}],U1={funnel:pf,pinball:mf,slalom:gf};function yf(s,t={}){let e=U1[s];if(!e)throw new Error("unknown course: "+s);let n=(t.layoutSeed??Math.floor(Math.random()*4294967295))>>>0,i=e({layoutSeed:n});return i.layoutSeed=n,i}var vf=["\uC218\uC131","\uAE08\uC131","\uC9C0\uAD6C","\uD654\uC131","\uBAA9\uC131","\uD1A0\uC131","\uCC9C\uC655\uC131","\uD574\uC655\uC131","\uBA85\uC655\uC131"];function Jr(s){let t=String(s??"").split(/[\n,，]+/).map(i=>i.replace(/\s+/g," ").trim()).filter(Boolean),e=[],n=0;for(let i of t){let r=i,o=1,a=i.match(/^(.+?)\s*[*×xX]\s*([0-9]+(?:\.[0-9]+)?)$/);if(a&&a[1].trim()&&(r=a[1].trim(),o=Math.min(5,Math.max(.25,parseFloat(a[2])))),e.length>=100){n++;continue}e.push({name:r.slice(0,14),weight:o})}return{list:e,truncated:n}}function Fh(s){return`\uB9C8\uBE14 ${s}`}function z1(s){let t=[];for(let e=1;e<=s;e++)t.push(e<=vf.length?vf[e-1]:Fh(e));return t}function Kr(s){return z1(s).join(`
`)}function ln(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}var jn=(s,t,e,n=1)=>`hsla(${(s%360+360)%360},${t}%,${e}%,${n})`;function Ie(s,t,e,n,i,r=1,o=1){s.save(),s.translate(t,e),s.scale(1,o);let a=s.createRadialGradient(0,0,0,0,0,n);a.addColorStop(0,i),a.addColorStop(.55,i),a.addColorStop(1,"rgba(0,0,0,0)"),s.globalAlpha*=r,s.fillStyle=a,s.beginPath(),s.arc(0,0,n,0,Math.PI*2),s.fill(),s.restore()}function ms(s,t,e,n,i,r=!0,o=.12){for(let a=0;a<i;a++){let c=n()*t,l=n()*e,h=.4+n()*1.3;s.fillStyle=r?`rgba(255,255,255,${o*(.4+n())})`:`rgba(0,0,10,${o*(.4+n())})`,s.beginPath(),s.arc(c,l,h,0,Math.PI*2),s.fill()}}function Bn(s,t,e,n="rgba(0,0,0,0.35)",i="rgba(0,0,0,0)",r="rgba(0,0,0,0.42)"){let o=s.createLinearGradient(0,0,0,e);o.addColorStop(0,n),o.addColorStop(.42,i),o.addColorStop(1,r),s.fillStyle=o,s.fillRect(0,0,t,e)}function Qr(s,t,e,n,i,r="rgba(30,28,26,0.45)",o="rgba(255,255,255,0.16)"){for(let a=0;a<i;a++){let c=n()*t,l=18+n()*(e-36),h=3+n()*n()*20,u=s.createRadialGradient(c-h*.2,l-h*.2,h*.1,c,l,h);u.addColorStop(0,r),u.addColorStop(.72,r.replace(/[\d.]+\)$/,"0.22)")),u.addColorStop(.86,o),u.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=u,s.beginPath(),s.ellipse(c,l,h,h*(.75+n()*.35),n()*3,0,Math.PI*2),s.fill()}}function to(s,t,e,n,i,r,o,a=3){let c=o()*6.28,l=a*2*Math.PI/t;s.fillStyle=r,s.beginPath();for(let h=0;h<=t;h+=8){let u=e+Math.sin(h*l+c)*n+Math.sin(h*l*2.3+c*1.7)*n*.35;h===0?s.moveTo(h,u):s.lineTo(h,u)}for(let h=t;h>=0;h-=8){let u=e+i+Math.sin(h*l+c)*n+Math.sin(h*l*2.3+c*1.7)*n*.35;s.lineTo(h,u)}s.closePath(),s.fill()}var Bh=[{num:1,kr:"\uC218\uC131",en:"Mercury",hue:30,accent:"#b9b4ac",type:"mercury"},{num:2,kr:"\uAE08\uC131",en:"Venus",hue:44,accent:"#f0c56a",type:"venus"},{num:3,kr:"\uC9C0\uAD6C",en:"Earth",hue:205,accent:"#4ea8ff",type:"earth"},{num:4,kr:"\uD654\uC131",en:"Mars",hue:16,accent:"#ff6a3d",type:"mars"},{num:5,kr:"\uBAA9\uC131",en:"Jupiter",hue:28,accent:"#ffb066",type:"jupiter"},{num:6,kr:"\uD1A0\uC131",en:"Saturn",hue:45,accent:"#ffd98a",type:"saturn"},{num:7,kr:"\uCC9C\uC655\uC131",en:"Uranus",hue:184,accent:"#7fe3ee",type:"uranus"},{num:8,kr:"\uD574\uC655\uC131",en:"Neptune",hue:224,accent:"#5a7cff",type:"neptune"},{num:9,kr:"\uBA85\uC655\uC131",en:"Pluto",hue:34,accent:"#e2c7a2",type:"pluto"}];function k1(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#6f6b66"),i.addColorStop(.5,"#9b968f"),i.addColorStop(1,"#605c58"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let r=0;r<26;r++)Ie(s,n()*t,n()*e,20+n()*50,n()>.5?"rgba(60,57,54,0.35)":"rgba(190,185,176,0.28)",1,.7);Qr(s,t,e,n,90,"rgba(46,43,40,0.5)","rgba(230,225,215,0.2)"),ms(s,t,e,n,260,!0,.1),Bn(s,t,e)}function O1(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#c99a4c"),i.addColorStop(.5,"#f4dfae"),i.addColorStop(1,"#b8883f"),s.fillStyle=i,s.fillRect(0,0,t,e);let r=["rgba(255,244,214,0.85)","rgba(224,176,92,0.75)","rgba(250,226,170,0.7)","rgba(196,140,58,0.55)"];for(let o=0;o<18;o++)to(s,t,o/18*e+(n()-.5)*10,9+n()*12,6+n()*16,r[o%r.length],n,2+o%3);for(let o=0;o<8;o++)Ie(s,n()*t,n()*e,30+n()*60,"rgba(255,248,225,0.42)",1,.55);Bn(s,t,e,"rgba(90,60,10,0.35)","rgba(0,0,0,0)","rgba(80,50,10,0.4)")}function H1(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#1a4fb8"),i.addColorStop(.5,"#1f6fde"),i.addColorStop(1,"#173f9c"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let a=0;a<20;a++)Ie(s,n()*t,n()*e,30+n()*50,"rgba(70,150,255,0.30)",1,.7);let r=["#3e8f43","#5aa64b","#2f7440","#8f9150","#a58b5a"],o=11;for(let a=0;a<o;a++){let c=n()*t,l=30+n()*(e-60),h=5+Math.floor(n()*7);for(let u=0;u<h;u++){let d=n()*6.28,f=n()*44;Ie(s,c+Math.cos(d)*f*1.4,l+Math.sin(d)*f*.65,10+n()*22,r[Math.floor(n()*r.length)],.92,.8)}}for(let a of[0,1]){let c=a?e:0;Ie(s,t*.3,c,60,"rgba(240,250,255,0.95)",1,.42),Ie(s,t*.8,c,52,"rgba(240,250,255,0.9)",1,.42)}for(let a=0;a<34;a++){let c=n()*t,l=16+n()*(e-32);for(let h=0;h<4;h++)Ie(s,c+(n()-.5)*46,l+(n()-.5)*10,9+n()*16,"rgba(255,255,255,0.5)",.8,.5)}Bn(s,t,e,"rgba(0,0,30,0.3)","rgba(0,0,0,0)","rgba(0,0,40,0.4)")}function V1(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#a83a1c"),i.addColorStop(.5,"#d06134"),i.addColorStop(1,"#93301a"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let o=0;o<26;o++)Ie(s,n()*t,n()*e,20+n()*56,n()>.45?"rgba(96,34,18,0.5)":"rgba(232,130,84,0.35)",1,.7);s.strokeStyle="rgba(70,22,12,0.75)",s.lineWidth=7,s.lineCap="round",s.beginPath();let r=e*.56;s.moveTo(t*.12,r);for(let o=t*.12;o<t*.62;o+=12)r+=(n()-.5)*7,s.lineTo(o,r);s.stroke(),s.strokeStyle="rgba(250,170,120,0.25)",s.lineWidth=2,s.stroke(),Ie(s,t*.5,0,70,"rgba(255,248,240,0.95)",1,.36),Ie(s,t*.5,e,46,"rgba(255,248,240,0.85)",1,.34),Qr(s,t,e,n,26,"rgba(70,22,10,0.4)","rgba(255,190,150,0.18)"),ms(s,t,e,n,200,!0,.08),Bn(s,t,e,"rgba(40,10,0,0.3)","rgba(0,0,0,0)","rgba(40,10,0,0.4)")}function G1(s,t,e,n){let i=["#d8b48a","#b7794a","#f0dcc0","#c98d55","#e8c9a0","#9c6238","#e2bf94","#f4e7d2","#c08652","#a86b40"];s.fillStyle="#d9b58c",s.fillRect(0,0,t,e);let r=0,o=0;for(;r<e;){let d=8+n()*20;to(s,t,r,5+n()*5,d,i[o%i.length],n,2+o%3),s.globalAlpha=.25;for(let f=0;f<12;f++){s.strokeStyle=n()>.5?"#fff3e0":"#7a4a28",s.lineWidth=1+n()*2;let m=n()*t,x=r+n()*d;s.beginPath(),s.moveTo(m,x),s.bezierCurveTo(m+14,x+(n()-.5)*8,m+26,x+(n()-.5)*8,m+40,x+(n()-.5)*5),s.stroke()}s.globalAlpha=1,r+=d,o++}let a=t*.62,c=e*.64,l=46,h=25,u=s.createRadialGradient(a,c,2,a,c,l);u.addColorStop(0,"#e0674a"),u.addColorStop(.45,"#c4472c"),u.addColorStop(.8,"#9d3320"),u.addColorStop(1,"rgba(160,80,50,0)"),s.save(),s.translate(a,c),s.scale(1,h/l),s.translate(-a,-c),s.fillStyle=u,s.beginPath(),s.arc(a,c,l,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(255,220,200,0.45)",s.lineWidth=3,s.beginPath(),s.arc(a,c,l*.78,0,Math.PI*2),s.stroke(),s.restore(),Bn(s,t,e,"rgba(60,30,0,0.35)","rgba(0,0,0,0)","rgba(50,25,0,0.4)")}function W1(s,t,e,n){let i=["#e9cf96","#d8b46e","#f4e3ba","#cfa65f","#efe0bd","#dcbf84"];s.fillStyle="#e2c489",s.fillRect(0,0,t,e);let r=0,o=0;for(;r<e;){let a=10+n()*18;to(s,t,r,3+n()*3,a,i[o%i.length],n,2+o%2),r+=a,o++}Bn(s,t,e,"rgba(80,50,0,0.32)","rgba(0,0,0,0)","rgba(70,40,0,0.42)")}function q1(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#5cc3d6"),i.addColorStop(.5,"#93e2ea"),i.addColorStop(1,"#49a9c0"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let r=0;r<9;r++)to(s,t,r/9*e+n()*10,3,5+n()*6,r%2?"rgba(255,255,255,0.16)":"rgba(40,140,170,0.18)",n,2);for(let r=0;r<10;r++)Ie(s,n()*t,n()*e,26+n()*40,"rgba(220,255,255,0.16)",1,.6);Bn(s,t,e,"rgba(0,50,70,0.32)","rgba(0,0,0,0)","rgba(0,40,60,0.4)")}function X1(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#162f8f"),i.addColorStop(.5,"#2a55d6"),i.addColorStop(1,"#122a80"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let c=0;c<12;c++)Ie(s,n()*t,n()*e,24+n()*44,"rgba(90,130,255,0.22)",1,.65);s.lineCap="round";for(let c=0;c<12;c++){let l=26+n()*(e-52),h=n()*t,u=30+n()*70;s.strokeStyle=`rgba(210,230,255,${.2+n()*.3})`,s.lineWidth=2+n()*3,s.beginPath(),s.moveTo(h,l),s.quadraticCurveTo(h+u*.5,l-5,h+u,l+2),s.stroke()}let r=t*.34,o=e*.58,a=s.createRadialGradient(r,o,2,r,o,30);a.addColorStop(0,"rgba(8,16,70,0.9)"),a.addColorStop(.7,"rgba(10,20,90,0.5)"),a.addColorStop(1,"rgba(10,20,90,0)"),s.save(),s.translate(r,o),s.scale(1,.6),s.translate(-r,-o),s.fillStyle=a,s.beginPath(),s.arc(r,o,30,0,Math.PI*2),s.fill(),s.restore(),Bn(s,t,e,"rgba(0,0,40,0.32)","rgba(0,0,0,0)","rgba(0,0,40,0.42)")}function Y1(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#b49a78"),i.addColorStop(.5,"#e0cba6"),i.addColorStop(1,"#a58a68"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let c=0;c<20;c++)Ie(s,n()*t,n()*e,18+n()*40,n()>.5?"rgba(120,92,64,0.42)":"rgba(245,232,210,0.4)",1,.7);let r=t*.56,o=e*.6,a=34;s.fillStyle="rgba(248,238,220,0.92)",s.beginPath(),s.moveTo(r,o+a*1.15),s.bezierCurveTo(r-a*1.5,o+a*.1,r-a*.95,o-a*.85,r,o-a*.3),s.bezierCurveTo(r+a*.95,o-a*.85,r+a*1.5,o+a*.1,r,o+a*1.15),s.fill(),Qr(s,t,e,n,14,"rgba(90,66,44,0.35)","rgba(255,245,225,0.18)"),Bn(s,t,e,"rgba(60,40,10,0.3)","rgba(0,0,0,0)","rgba(60,40,10,0.4)")}var $1={mercury:k1,venus:O1,earth:H1,mars:V1,jupiter:G1,saturn:W1,uranus:q1,neptune:X1,pluto:Y1};function Mf(s){let n=ln(512,256),i=n.getContext("2d"),r=Fn(Vi("planet-"+s.en));return $1[s.type](i,512,256,r),n}function Z1(s){let t=(s*137.508+205)%360,e=(t+140+s*53%70)%360,n=(t+42)%360;return{h0:t,h1:e,h2:n,c0:jn(t,82,56),c1:jn(e,78,60),c2:jn(n,92,70),dark:jn(t,48,11),deep:jn(e,55,14),accent:jn(e,92,68)}}var _f=["nebula","comet","exoplanet","asteroid","cryo","lava"];function bf(s){return _f[(s-10)%_f.length]}function wf(s){return(s*7+3)%11<3}function j1(s,t,e,n,i){let r=s.createLinearGradient(0,0,t,e);r.addColorStop(0,i.dark),r.addColorStop(.5,i.deep),r.addColorStop(1,i.dark),s.fillStyle=r,s.fillRect(0,0,t,e);for(let o=0;o<9;o++){let a=[i.c0,i.c1,i.c2,"rgba(255,255,255,0.85)"][o%4];Ie(s,n()*t,n()*e,18+n()*46,a,.55+n()*.3,.7+n()*.5)}s.strokeStyle=i.c2,s.globalAlpha=.5,s.lineWidth=3;for(let o=0;o<4;o++){s.beginPath();let a=n()*t,c=n()*e;s.moveTo(a,c),s.bezierCurveTo(a+30,c+(n()-.5)*40,a+50,c+(n()-.5)*40,a+80,c+(n()-.5)*30),s.stroke()}s.globalAlpha=1,ms(s,t,e,n,70,!0,.55)}function J1(s,t,e,n,i){let r=s.createLinearGradient(0,0,0,e);r.addColorStop(0,i.deep),r.addColorStop(.5,i.dark),r.addColorStop(1,i.deep),s.fillStyle=r,s.fillRect(0,0,t,e),ms(s,t,e,n,50,!0,.4);let o=-.5+n()*1,a=t*(.25+n()*.5),c=e*(.3+n()*.4);s.save(),s.translate(a,c),s.rotate(o);let l=s.createLinearGradient(-90,0,90,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.35,i.c0),l.addColorStop(.5,"#ffffff"),l.addColorStop(.62,i.c2),l.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=l,s.beginPath(),s.moveTo(-90,0),s.quadraticCurveTo(0,-16,90,0),s.quadraticCurveTo(0,16,-90,0),s.fill(),s.globalAlpha=.8,s.fillStyle="#ffffff",s.beginPath(),s.arc(8,0,7,0,Math.PI*2),s.fill(),s.restore(),Ie(s,a,c,30,i.c2,.6,1)}function K1(s,t,e,n,i){s.fillStyle=i.dark,s.fillRect(0,0,t,e);let r=0,o=0;for(;r<e;){let a=8+n()*18,c=[i.c0,i.c1,i.c2,i.dark,i.deep][o%5];to(s,t,r,4+n()*5,a,c,n,2+o%3),r+=a,o++}Ie(s,n()*t,e*(.35+n()*.3),28+n()*16,i.c2,.7,.6),Ie(s,n()*t,e*(.3+n()*.4),22,i.c1,.5,.5),Bn(s,t,e,"rgba(0,0,10,0.35)","rgba(0,0,0,0)","rgba(0,0,10,0.42)")}function Q1(s,t,e,n,i){let r=s.createLinearGradient(0,0,0,e);r.addColorStop(0,"#5a5348"),r.addColorStop(.5,"#8b8172"),r.addColorStop(1,"#4d463c"),s.fillStyle=r,s.fillRect(0,0,t,e);for(let o=0;o<18;o++)Ie(s,n()*t,n()*e,14+n()*34,n()>.5?"rgba(40,36,30,0.45)":"rgba(190,180,165,0.28)",1,.75);Qr(s,t,e,n,40,"rgba(30,26,22,0.55)","rgba(230,220,205,0.2)"),s.strokeStyle=i.c0,s.lineWidth=2.4,s.globalAlpha=.85,s.lineCap="round";for(let o=0;o<3;o++){let a=n()*t,c=n()*e;s.beginPath(),s.moveTo(a,c);for(let l=0;l<6;l++)a+=(n()-.5)*46,c+=(n()-.4)*30,s.lineTo(a,c);s.stroke()}s.globalAlpha=1,ms(s,t,e,n,90,!0,.16)}function tM(s,t,e,n,i){let r=s.createLinearGradient(0,0,0,e);r.addColorStop(0,jn(i.h0,45,72)),r.addColorStop(.5,jn(i.h0,30,90)),r.addColorStop(1,jn(i.h1,40,62)),s.fillStyle=r,s.fillRect(0,0,t,e);for(let o=0;o<8;o++)Ie(s,n()*t,n()*e,22+n()*40,"rgba(255,255,255,0.4)",1,.7);s.lineCap="round";for(let o=0;o<14;o++){s.strokeStyle=n()>.5?jn(i.h1,70,45,.55):"rgba(255,255,255,0.75)",s.lineWidth=1.2+n()*2;let a=n()*t,c=n()*e;s.beginPath(),s.moveTo(a,c);for(let l=0;l<4;l++)a+=(n()-.5)*50,c+=(n()-.5)*26,s.lineTo(a,c);s.stroke()}Bn(s,t,e,"rgba(0,20,40,0.25)","rgba(0,0,0,0)","rgba(0,20,40,0.3)")}function eM(s,t,e,n,i){s.fillStyle="#141018",s.fillRect(0,0,t,e);for(let r=0;r<14;r++)Ie(s,n()*t,n()*e,14+n()*30,i.deep,.8,.8);for(let r=0;r<12;r++){let o=i.c2;s.strokeStyle=o,s.lineWidth=4.5,s.globalAlpha=.25,s.lineCap="round";let a=n()*t,c=n()*e,l=[[a,c]];for(let h=0;h<5;h++)a+=(n()-.5)*44,c+=(n()-.35)*24,l.push([a,c]);for(let h of[5,2.2]){s.lineWidth=h,s.globalAlpha=h===5?.3:.95,s.strokeStyle=h===5?i.c0:o,s.beginPath(),s.moveTo(l[0][0],l[0][1]);for(let u=1;u<l.length;u++)s.lineTo(l[u][0],l[u][1]);s.stroke()}}s.globalAlpha=1,Ie(s,n()*t,n()*e,30,i.c0,.45,.7)}var nM={nebula:j1,comet:J1,exoplanet:K1,asteroid:Q1,cryo:tM,lava:eM};function Sf(s){let n=ln(256,128),i=n.getContext("2d"),r=Fn(Vi("marble-"+s)),o=Z1(s);return nM[bf(s)](i,256,128,r,o),{canvas:n,palette:o,style:bf(s)}}function Ef(s,{gap:t=!0,opacity:e=.9}={}){let r=ln(128,4),o=r.getContext("2d");o.clearRect(0,0,128,4);let a=o.createLinearGradient(0,0,128,0);a.addColorStop(0,nn(s,0)),a.addColorStop(.08,nn(s,.75*e)),a.addColorStop(.42,nn(s,e)),t&&(a.addColorStop(.58,nn(s,.15)),a.addColorStop(.64,nn(s,.04)),a.addColorStop(.7,nn(s,.9*e))),a.addColorStop(.9,nn(s,.55*e)),a.addColorStop(1,nn(s,0)),o.fillStyle=a,o.fillRect(0,0,128,4);let c=new He(r);return c.colorSpace=ve,c}function nn(s,t){let e=new Zt(s);return`rgba(${Math.round(e.r*255)},${Math.round(e.g*255)},${Math.round(e.b*255)},${t})`}function Ha(s="rgba(255,255,255,1)",t="rgba(120,200,255,0.45)"){let n=ln(128,128),i=n.getContext("2d"),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,s),r.addColorStop(.25,t),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,128,128),new He(n)}function Tf(){let t=ln(64,64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.2,"rgba(255,255,255,0.85)"),n.addColorStop(.5,"rgba(160,200,255,0.25)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new He(t)}function Af(s,t){let n=ln(256,256),i=n.getContext("2d");for(let o=0;o<6;o++){let a=256*(.25+Math.random()*.5),c=256*(.25+Math.random()*.5);Ie(i,a,c,256*(.25+Math.random()*.25),o%2?s:t,.5,.7+Math.random()*.4)}let r=i.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.6,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,0.9)"),i.globalCompositeOperation="destination-out",i.fillStyle=r,i.fillRect(0,0,256,256),i.globalCompositeOperation="source-over",new He(n)}function Cf(s,t){let n=ln(128,128),i=n.getContext("2d");i.clearRect(0,0,128,128),i.beginPath(),i.arc(128/2,128/2,52,0,Math.PI*2),i.fillStyle="rgba(4,8,24,0.86)",i.fill(),i.lineWidth=7,i.strokeStyle=t,i.stroke(),i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font=`800 ${s>99?46:s>9?56:66}px Pretendard, system-ui, -apple-system, "Segoe UI", sans-serif`,i.fillText(String(s),128/2,128/2+4);let r=new He(n);return r.colorSpace=ve,r}function Rf(){let e=ln(1024,512),n=e.getContext("2d"),i=Fn(424242),r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,"#4b3cb0"),r.addColorStop(.3,"#3a34a0"),r.addColorStop(.7,"#1d2a6e"),r.addColorStop(1,"#0b1038"),n.fillStyle=r,n.fillRect(0,0,1024,512);let o=["rgba(94,231,255,0.85)","rgba(255,95,210,0.75)","rgba(255,209,102,0.7)","rgba(167,139,250,0.8)","rgba(255,255,255,0.9)"];for(let c=0;c<9;c++){let l=o[c%o.length],h=c/9*1024;for(let u=-1;u<=1;u++){let d=h+u*1024,f=-20;for(n.strokeStyle=l,n.lineCap="round";f<532;){let m=70+i()*90,x=34+i()*26,g=(i()-.5)*26;n.globalAlpha=.1+i()*.3,n.lineWidth=1.2+i()*5,n.beginPath(),n.moveTo(d,f),n.bezierCurveTo(d+m*.45,f+g,d+m*.6,f+x-g,d+m,f+x),n.stroke(),d+=m,f+=x}}}n.globalAlpha=1,n.globalAlpha=1;for(let c=0;c<520;c++){let l=i()*1024,h=i()*512,u=.6+i()*1.8;n.fillStyle=i()>.7?"rgba(255,225,170,0.9)":"rgba(210,240,255,0.85)",n.beginPath(),n.arc(l,h,u,0,Math.PI*2),n.fill()}for(let c=0;c<6;c++){let l=c/6*512+20,h=n.createLinearGradient(0,l-14,0,l+14);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.5,"rgba(140,200,255,0.16)"),h.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=h,n.fillRect(0,l-14,1024,28)}let a=new He(e);return a.colorSpace=ve,a.wrapS=Vn,a.wrapT=oi,a.anisotropy=4,a}function If(s){let n=ln(512,1024),i=n.getContext("2d"),r=Fn(9911),o=i.createLinearGradient(0,0,0,1024);o.addColorStop(0,"#060a22"),o.addColorStop(.5,"#0a1233"),o.addColorStop(1,"#070b26"),i.fillStyle=o,i.fillRect(0,0,512,1024);for(let c=0;c<16;c++)Ie(i,r()*512,r()*1024,60+r()*120,c%2?"rgba(70,60,190,0.22)":"rgba(30,120,170,0.18)",1,.8);i.strokeStyle="rgba(94,231,255,0.10)",i.lineWidth=2;for(let c=0;c<=512;c+=64)i.beginPath(),i.moveTo(c,0),i.lineTo(c,1024),i.stroke();for(let c=0;c<=1024;c+=64)i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.stroke();i.strokeStyle="rgba(255,209,102,0.12)",i.lineWidth=3;for(let c of[150,260,380])i.beginPath(),i.arc(512/2,1024*.62,c,0,Math.PI*2),i.stroke();ms(i,512,1024,r,380,!0,.5);let a=new He(n);return a.colorSpace=ve,a.anisotropy=4,a}function Pf(s){let n=ln(128,128),i=n.getContext("2d");i.clearRect(0,0,128,128),i.lineWidth=16,i.lineCap="round",i.lineJoin="round";for(let o=0;o<2;o++){let a=24+o*64;i.strokeStyle=s,i.globalAlpha=o===0?.95:.55,i.beginPath(),i.moveTo(18,a),i.lineTo(128/2,a+34),i.lineTo(110,a),i.stroke()}i.globalAlpha=1;let r=new He(n);return r.colorSpace=ve,r.wrapS=Vn,r.wrapT=Vn,r}function Lf(s){let e=ln(256,256),n=e.getContext("2d"),i=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);i.addColorStop(0,nn(s,.05)),i.addColorStop(.2,nn(s,.22)),i.addColorStop(.55,nn(s,.4)),i.addColorStop(.82,nn(s,.26)),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i,n.fillRect(0,0,256,256),n.strokeStyle=nn(s,.95);for(let[o,a]of[[.3,4],[.55,6],[.8,3]])n.lineWidth=a,n.beginPath(),n.arc(256/2,256/2,256*.5*o,0,Math.PI*2),n.stroke();n.lineWidth=2,n.globalAlpha=.5;for(let o=0;o<16;o++){let a=o/16*Math.PI*2;n.beginPath(),n.moveTo(256/2+Math.cos(a)*256*.28,256/2+Math.sin(a)*256*.28),n.lineTo(256/2+Math.cos(a)*256*.46,256/2+Math.sin(a)*256*.46),n.stroke()}n.globalAlpha=1;let r=new He(e);return r.colorSpace=ve,r}function Uh(s){let e=ln(256,256),n=e.getContext("2d"),i=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.18,nn(s,.95)),i.addColorStop(.5,nn(s,.45)),i.addColorStop(.85,nn(s,.08)),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i,n.fillRect(0,0,256,256),n.strokeStyle="rgba(255,255,255,0.75)",n.lineWidth=5,n.lineCap="round";for(let o=0;o<3;o++){n.beginPath();for(let a=0;a<=40;a++){let c=a/40,l=10+c*112,h=o*2.094+c*3.6,u=256/2+Math.cos(h)*l,d=256/2+Math.sin(h)*l;a===0?n.moveTo(u,d):n.lineTo(u,d)}n.stroke()}let r=new He(e);return r.colorSpace=ve,r}function Nf(s){let n=ln(256,128),i=n.getContext("2d"),r=Fn(s*7919+17),o=i.createLinearGradient(0,0,0,128);o.addColorStop(0,"#6a6157"),o.addColorStop(.5,"#9a8f80"),o.addColorStop(1,"#584f46"),i.fillStyle=o,i.fillRect(0,0,256,128);for(let c=0;c<22;c++)Ie(i,r()*256,r()*128,12+r()*36,r()>.5?"rgba(40,34,28,0.5)":"rgba(210,196,176,0.3)",1,.8);Qr(i,256,128,r,46,"rgba(28,24,20,0.6)","rgba(230,220,200,0.22)"),ms(i,256,128,r,120,!0,.15);let a=new He(n);return a.colorSpace=ve,a}function Df(){let t=ln(128,128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.3,"rgba(255,120,220,0.75)"),n.addColorStop(.75,"rgba(150,80,255,0.25)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let i=new He(t);return i.colorSpace=ve,i}function Ff(){let t=ln(32,32),e=t.getContext("2d"),n=e.createRadialGradient(32/2,32/2,0,32/2,32/2,32/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.45,"rgba(255,255,255,0.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,32,32),new He(t)}var Ga=.3,zh=new Map;function Wa(s){if(zh.has(s))return zh.get(s);let t;if(s<=9&&Bh[s-1]){let e=Bh[s-1];t={num:s,name:e.kr,en:e.en,canvas:Mf(e),style:e.type,glow:e.accent,isPlanet:!0,palette:{c0:e.accent,c1:e.accent,c2:"#ffffff",dark:"#0a1030",deep:"#101840",accent:e.accent,h0:e.hue,h1:e.hue,h2:e.hue},swatch:e.accent}}else{let{canvas:e,palette:n,style:i}=Sf(s);t={num:s,name:Fh(s),en:"Space Marble "+s,canvas:e,palette:n,style:i,glow:n.c1,isPlanet:!1,swatch:n.c1}}return t.ring=sM(s,t),zh.set(s,t),t}function sM(s,t){return s===6?{inner:1.4,outer:2.38,tilt:26.7,opacity:.95,gap:!0,color:"#f6dc9a"}:s===7?{inner:1.62,outer:1.88,tilt:80,opacity:.85,gap:!1,color:"#9feef5"}:s>=10&&wf(s)?{inner:1.5,outer:2.05,tilt:12+s*37%52,opacity:.88,gap:!1,color:t.palette.accent}:null}var Va=null;function eo(){return Va||(Va={geoHi:new Pn(Ga,28,20),geoLo:new Pn(Ga,18,12),glowTex:Ha("rgba(255,255,255,0.95)","rgba(140,190,255,0.35)"),ringTexCache:new Map,ringGeoCache:new Map},Va)}function rM(s,t){let e=s.toFixed(3)+":"+t.toFixed(3),n=eo();if(n.ringGeoCache.has(e))return n.ringGeoCache.get(e);let i=new ua(s,t,56,1),r=i.attributes.position,o=i.attributes.uv;for(let a=0;a<r.count;a++){let c=Math.hypot(r.getX(a),r.getY(a));o.setXY(a,(c-s)/(t-s),.5)}return n.ringGeoCache.set(e,i),i}function Bf(s,t){let e=eo(),n=s.color+":"+s.gap+":"+s.opacity,i=e.ringTexCache.get(n);i||(i=Ef(s.color,{gap:s.gap,opacity:s.opacity}),e.ringTexCache.set(n,i));let r=new Pe({map:i,transparent:!0,side:Ae,depthWrite:!1,toneMapped:!1}),o=new jt(rM(s.inner,s.outer),r);o.rotation.x=Math.PI/2;let a=new je;return a.add(o),a.rotation.z=s.tilt*Math.PI/180,a.scale.setScalar(t),a}function Uf(s,{low:t=!1}={}){let e=eo(),n=new He(s.canvas);n.colorSpace=ve,n.anisotropy=4,n.needsUpdate=!0;let i=new Ve({map:n,roughness:.46,metalness:.05,emissive:16777215,emissiveMap:n,emissiveIntensity:.52}),r=new je,o=new jt(t?e.geoLo:e.geoHi,i);r.add(o),s.ring&&r.add(Bf(s.ring,Ga));let a=new qn({map:e.glowTex,color:s.glow,transparent:!0,opacity:.32,blending:De,depthWrite:!1,depthTest:!0}),c=new fi(a);c.scale.setScalar(Ga*3.6),r.add(c);let l=Cf(s.num,s.glow),h=new qn({map:l,transparent:!0,depthTest:!1,depthWrite:!1}),u=new fi(h);return u.scale.set(.42,.42,1),u.renderOrder=20,{body:r,badge:u,mat:i,halo:c,badgeMat:h,tex:n}}var gr=null;function zf(s){if(!gr){let a=new Js({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});a.setSize(220,220,!1),a.setPixelRatio(1),a.outputColorSpace=ve,a.toneMapping=Ur,a.toneMappingExposure=1.15;let c=new Ks,l=new Ze(26,1,.1,20);l.position.set(0,.15,4.4),l.lookAt(0,0,0);let h=new zi(16777215,2.6);h.position.set(2.5,2.2,4);let u=new zi(6737151,1.4);u.position.set(-3,-1,-2),c.add(new nr(8952268,.9),h,u),gr={renderer:a,scene:c,camera:l,holder:new je},gr.scene.add(gr.holder)}let{renderer:t,scene:e,holder:n}=gr;n.clear();let i=new He(s.canvas);i.colorSpace=ve;let r=new Ve({map:i,roughness:.42,metalness:.05,emissive:16777215,emissiveMap:i,emissiveIntensity:.3}),o=new jt(new Pn(1,48,32),r);return o.rotation.y=-.55,o.rotation.x=.12,n.add(o),s.ring&&n.add(Bf(s.ring,1)),t.render(e,gr.camera),t.domElement.toDataURL("image/png")}var qa=s=>new In(s[0],s[1],s[2],s[3]);function kf(s,t,e){let n=new je;s.add(n);let i=[],r=[],o={},a=new Map,c=[],l=Ha("rgba(255,255,255,0.95)","rgba(255,255,255,0.4)"),h=(E,_,v=.55)=>{let P=E+v;o[P]||(o[P]=new qn({map:l,color:E,transparent:!0,opacity:v,blending:De,depthWrite:!1}));let z=new fi(o[P]);return z.scale.setScalar(_),z},u=(E,_=.75)=>new Dr({color:E,transparent:!0,opacity:_,toneMapped:!1}),d=(E,_=.7,v=.25)=>new Ve({color:new Zt("#060d24").lerp(new Zt(E),.1),emissive:new Zt(E),emissiveIntensity:v,roughness:.42,metalness:.35,transparent:_<1,opacity:_}),f=E=>e&&e.bodies.find(_=>_.userData&&_.userData.solid===E)||null,m=(E,_,v,P)=>{let z=new ca(new ha(_),u(v,P));E.add(z)},x={rimWalls:null},g=Rf(),p=If(),y=Df(),w={},b={},N={},A={};for(let E of t.solids){let _=E.style||{},v=_.kind||"panel";if(v==="hidden")continue;let P=new je,z=E.pos||[0,0,0];P.position.set(z[0],z[1],z[2]),E.quat&&P.quaternion.copy(qa(E.quat)),P.userData.gimmick=v,n.add(P);let D=(_.kind==="spinner"||_.kind==="bumper"||_.kind==="peg",P);(E.shapePos||E.shapeQuat)&&(D=new je,E.shapePos&&D.position.set(E.shapePos[0],E.shapePos[1],E.shapePos[2]),E.shapeQuat&&D.quaternion.copy(qa(E.shapeQuat)),P.add(D));let V=E.motion?f(E):null;switch(E.motion&&V&&i.push({holder:P,body:V}),v){case"funnelShell":{let R=[];for(let lt=0;lt<=44;lt++){let tt=lt/44,It=_.throatR+(_.rimR-_.throatR)*tt,K=_.throatY+(_.rimY-_.throatY)*Math.pow(tt,_.exp);R.push(new Jt(It,K))}let k=new la(R,96),j=new Ve({map:g,emissiveMap:g,emissive:16777215,emissiveIntensity:.6,roughness:.5,metalness:.25,side:Ae}),J=new jt(k,j);D.add(J);for(let lt of[.34,.58,.82]){let tt=_.throatR+(_.rimR-_.throatR)*lt,It=_.throatY+(_.rimY-_.throatY)*Math.pow(lt,_.exp)+.05,K=new Ln(tt,.035,8,96),ut=new jt(K,new Pe({color:lt>.7?"#5ee7ff":"#ff7ad9",transparent:!0,opacity:.55,toneMapped:!1}));ut.rotation.x=Math.PI/2,ut.position.y=It,D.add(ut)}r.push({tex:g,ax:.03,ay:0});break}case"rimWall":{let R=_.cx??0,U=_.cz??0,k=`${R},${U}`;if(x.rimWalls||(x.rimWalls={}),!x.rimWalls[k]){let j=_.radius??Math.hypot(E.pos[0],E.pos[2])+E.half[2],J=new tr(j,j,E.half[1]*2,72,1,!0),lt=new Ve({color:"#3fc9ff",emissive:"#1a7fa8",emissiveIntensity:.55,transparent:!0,opacity:.075,roughness:.15,metalness:.1,side:Ae,depthWrite:!1}),tt=new jt(J,lt);tt.position.set(R,E.pos[1],U),n.add(tt),x.rimWalls[k]=tt}break}case"rimRing":case"throatRing":{let R=new Ln(_.radius,_.tube,10,120),U=new Pe({color:_.color,toneMapped:!1}),k=new jt(R,U);k.rotation.x=Math.PI/2,D.add(k);let j=h(_.color,_.radius*2.6,.18);D.add(j);break}case"throatGlow":case"disc":{let R=new Fr(_.radius||1,48),U=new Pe({map:y,transparent:!0,opacity:.9,blending:De,depthWrite:!1,toneMapped:!1,side:Ae}),k=new jt(R,U);k.rotation.x=-Math.PI/2,D.add(k),r.push({tex:y,rotate:.8,mesh:k});break}case"portal":{let R=_.radius||.8,U=_.color||"#5ee7ff",k=new jt(new Ln(R,R*.12,12,64),new Pe({color:U,toneMapped:!1}));D.add(k),E.quat||(P.rotation.x=-Math.PI/2),b[U]||(b[U]=Uh(U));let j=new jt(new di(R*2.7,R*2.7),new Pe({map:b[U],transparent:!0,blending:De,depthWrite:!1,toneMapped:!1,side:Ae}));j.position.z-=.02,D.add(j),r.push({rotate:1.6,mesh:j});let J=h(U,R*7,.5);J.position.z+=.1,D.add(J);let lt=h(U,R*9,.22);lt.scale.set(R*3.2,R*12,1),lt.position.z+=.05,D.add(lt);break}case"gravityField":{let R=_.radius||1.6,U=_.color||(_.polarity==="attract"?"#a78bfa":"#4dffd2");A[U]||(A[U]=Lf(U));let k=new Pe({map:A[U],transparent:!0,opacity:.62,blending:De,depthWrite:!1,toneMapped:!1,side:Ae}),j=new jt(new Fr(R,48),k);D.add(j);let J=new Pe({color:U,transparent:!0,opacity:.07,blending:De,depthWrite:!1,toneMapped:!1,side:Ae}),lt=new jt(new Pn(R*.9,20,14),J);lt.scale.set(1,1,.45),D.add(lt);let tt=[];for(let K=0;K<3;K++){let ut=new Pe({color:U,transparent:!0,opacity:.8,blending:De,depthWrite:!1,toneMapped:!1,side:Ae}),wt=new jt(new Ln(1,.022,8,64),ut);D.add(wt),tt.push(wt)}let It=h(U,R*2.2,.32);It.position.z+=.05,D.add(It),r.push({kind:"field",rings:tt,disc:j,halo:lt,sprite:It,R,polarity:_.polarity,phase:_.phase||0});break}case"wormhole":{let R=_.radius||.5,U=_.color||"#ff5fd2",k=new Pe({color:U,toneMapped:!1}),j=new jt(new Ln(R,R*.17,12,48),k);D.add(j);let J=new Pe({color:"#ffffff",transparent:!0,opacity:.55,blending:De,depthWrite:!1,toneMapped:!1}),lt=new jt(new Ln(R*.62,R*.06,8,40),J);lt.position.z+=.02,D.add(lt),b[U]||(b[U]=Uh(U));let tt=new Pe({map:b[U],transparent:!0,opacity:.98,blending:De,depthWrite:!1,toneMapped:!1,side:Ae}),It=new jt(new di(R*3,R*3),tt);It.position.z-=.02,D.add(It),r.push({rotate:_.role==="entry"?2.4:-2.4,mesh:It}),r.push({kind:"wormPulse",ring:j,ring2:lt,phase:_.phase||0,R});let K=h(U,R*7.5,.5);K.position.z+=.06,D.add(K);let ut=h(U,R*9,.2);ut.scale.set(R*3.4,R*11,1),ut.position.z+=.04,D.add(ut);break}case"bladeSpinner":{let R=_.color||"#ffd166",U=new Ve({color:R,emissive:R,emissiveIntensity:1.1,roughness:.3,metalness:.25,toneMapped:!1});for(let J of E.shapes||[]){let lt=new je;J.shapePos&&lt.position.set(J.shapePos[0],J.shapePos[1],J.shapePos[2]),J.shapeQuat&&lt.quaternion.copy(qa(J.shapeQuat));let tt=new tn(J.half[0]*2,J.half[1]*2,J.half[2]*2);lt.add(new jt(tt,U)),m(lt,tt,"#ffffff",.8),D.add(lt)}let k=new jt(new Pn(.16,14,10),new Ve({color:"#ffffff",emissive:R,emissiveIntensity:1.2,toneMapped:!1}));D.add(k);let j=h(R,Math.max(.9,(_.half||.7)*3.2),.34);D.add(j);break}case"sweeper":{let R=_.color||"#ff9de2",U=new tn(E.half[0]*2,E.half[1]*2,E.half[2]*2),k=new Ve({color:new Zt("#0a1230").lerp(new Zt(R),.4),emissive:new Zt(R),emissiveIntensity:.7,roughness:.35,metalness:.4});D.add(new jt(U,k)),m(D,U,R,.95);let j=h(R,Math.max(E.half[0],E.half[2])*3.4,.36);D.add(j);break}case"bumperDisc":{let R=_.color||"#ffd166",U=_.r||.4,k=_.h||.44,j=new tr(U*.9,U,k,24),J=new Ve({color:R,emissive:R,emissiveIntensity:.85,roughness:.28,metalness:.25,toneMapped:!1}),lt=new jt(j,J);D.add(lt);let tt=new jt(new Ln(U*.94,.055,8,40),new Pe({color:"#ffffff",transparent:!0,opacity:.85,toneMapped:!1}));tt.rotation.x=Math.PI/2,tt.position.y=k/2-.02,D.add(tt);let It=h(R,U*4.8,.55);D.add(It),r.push({pulse:!0,sprite:It,base:U*4.8,phase:z[0]+z[2]});let K=f(E);K&&a.set(K.id,{sprite:It,base:U*4.8,t:0});break}case"board":{let R=new tn(E.half[0]*2,E.half[1]*2,E.half[2]*2),U=new Ve({map:p,emissiveMap:p,emissive:16777215,emissiveIntensity:.35,roughness:.55,metalness:.3,color:10466534});D.add(new jt(R,U)),m(D,R,"#5ee7ff",.6);break}case"rail":case"funnelWall":{let R=new tn(E.half[0]*2,E.half[1]*2,E.half[2]*2),U=_.color||"#5ee7ff";D.add(new jt(R,d(U,.2,.3))),m(D,R,U,.62);break}case"ramp":{let R=new tn(E.half[0]*2,E.half[1]*2,E.half[2]*2),U=_.color||"#5ee7ff";D.add(new jt(R,d(U,.9,.16))),m(D,R,U,.95);break}case"glassWall":{let R=new tn(E.half[0]*2,E.half[1]*2,E.half[2]*2),U=new Ve({color:"#3fc9ff",emissive:"#175e86",emissiveIntensity:.5,transparent:!0,opacity:.055,roughness:.1,metalness:0,side:Ae,depthWrite:!1});D.add(new jt(R,U));break}case"island":{let R=new tn(E.half[0]*2,E.half[1]*2,E.half[2]*2),U=_.color||"#a78bfa";D.add(new jt(R,d(U,.85,.4))),m(D,R,U,.95);break}case"peg":{let R=new tr(_.half?.1:(_.r||.3)*.8,_.r||.3,_.h||1,18),U=_.color||"#5ee7ff",k=new Ve({color:U,emissive:U,emissiveIntensity:1,roughness:.3,metalness:.2,toneMapped:!1}),j=new jt(R,k);j.rotation.z=0,D.add(j);let J=h(U,(_.r||.3)*5,.3);J.position.y=.2,D.add(J);break}case"bumper":{let R=new Pn(_.r||.4,22,16),U=_.color||"#ff5fd2",k=new Ve({color:U,emissive:U,emissiveIntensity:.72,roughness:.3,metalness:.2});D.add(new jt(R,k));let j=h(U,(_.r||.4)*4.6,.6);D.add(j),r.push({pulse:!0,sprite:j,base:(_.r||.4)*4.6,phase:(z[0]||0)+(z[2]||0)});let J=f(E);J&&a.set(J.id,{sprite:j,base:(_.r||.4)*4.6,t:0});break}case"asteroid":{let R=_.seed||1;N[R]||(N[R]=Nf(R));let U=new Pn(_.r||.7,26,18),k=new Ve({map:N[R],roughness:.85,metalness:.1,emissive:3351108,emissiveIntensity:.35});D.add(new jt(U,k));let j=h("#a78bfa",(_.r||.7)*3,.22);D.add(j);let J=f(E);J&&a.set(J.id,{sprite:j,base:(_.r||.7)*3,t:0});break}case"spinner":{let R=new tn(E.half[0]*2,E.half[1]*2,E.half[2]*2),U=_.color||"#ffd166",k=new Ve({color:U,emissive:U,emissiveIntensity:1.15,roughness:.3,metalness:.25,toneMapped:!1});D.add(new jt(R,k)),m(D,R,"#ffffff",.85);let j=h(U,Math.max(.9,(_.length||1.6)*.9),.32);D.add(j);break}case"boostPad":case"boostStrip":{let R=_.color||"#5ee7ff";w[R]||(w[R]=Pf(R));let U=w[R].clone();U.needsUpdate=!0,U.wrapS=Vn,U.wrapT=Vn,U.repeat.set(Math.max(1,Math.round((_.w||2)/.9)),Math.max(1,Math.round((_.len||1)/.9)));let k=new di(_.w||1,_.len||1),j=new Pe({map:U,transparent:!0,opacity:.85,blending:De,depthWrite:!1,toneMapped:!1,side:Ae}),J=new jt(k,j);D.add(J),r.push({tex:U,ay:-1.6});let lt=new jt(new di((_.w||1)*1.05,(_.len||1)*1.05),new Pe({color:R,transparent:!0,opacity:.16,blending:De,depthWrite:!1,toneMapped:!1,side:Ae}));lt.position.z-=.012,D.add(lt);break}case"railEdge":{let R=new tn(E.half[0]*2,E.half[1]*2,E.half[2]*2),U=new Pe({color:_.color||"#5ee7ff",toneMapped:!1,transparent:!0,opacity:.95});D.add(new jt(R,U));break}default:if(E.half){let R=new tn(E.half[0]*2,E.half[1]*2,E.half[2]*2);D.add(new jt(R,d("#5ee7ff",.6,.3))),m(D,R,"#5ee7ff",.6)}}}let L=new In;return{root:n,update(E,_){for(let v of i)v.holder.position.set(v.body.position.x,v.body.position.y,v.body.position.z),v.holder.quaternion.set(v.body.quaternion.x,v.body.quaternion.y,v.body.quaternion.z,v.body.quaternion.w);for(let v of r){if(v.kind==="field"){for(let z=0;z<v.rings.length;z++){let F=((_*.42+z/v.rings.length+v.phase*.11)%1+1)%1,D=v.polarity==="attract"?1.05-F*.85:.2+F*.85;v.rings[z].scale.setScalar(Math.max(.05,v.R*D)),v.rings[z].material.opacity=.85*Math.sin(F*Math.PI)}v.disc.material.opacity=.52+.14*Math.sin(_*2.4+v.phase),v.disc.rotation.z+=E*(v.polarity==="attract"?.55:-.55),v.halo.material.opacity=.05+.04*Math.sin(_*2+v.phase);let P=v.R*2.2*(1+.14*Math.sin(_*3.1+v.phase));v.sprite.scale.setScalar(P);continue}if(v.kind==="wormPulse"){let P=1+.1*Math.sin(_*4.2+v.phase);v.ring.scale.setScalar(P),v.ring2.scale.setScalar(2-P);continue}if(v.tex&&(v.ax&&(v.tex.offset.x=(v.tex.offset.x+v.ax*E)%1),v.ay&&(v.tex.offset.y=(v.tex.offset.y+v.ay*E)%1)),v.rotate&&v.mesh&&(v.mesh.rotation.z-=v.rotate*E),v.pulse&&v.sprite){let P=v.base*(1+.16*Math.sin(_*4.2+v.phase));v.sprite.scale.setScalar(P)}}for(let v of a.values())v.t>0&&(v.t=Math.max(0,v.t-E*3.6),v.sprite.scale.setScalar(v.base*(1+.9*v.t)));for(let v=c.length-1;v>=0;v--){let P=c[v];if(P.life-=E,P.life<=0){n.remove(P.mesh),P.mesh.geometry.dispose(),P.mat.dispose(),c.splice(v,1);continue}let z=1-P.life/P.maxLife;P.mesh.scale.setScalar(P.from+(P.to-P.from)*z),P.mat.opacity=.95*(1-z)*(1-z)}},flash(E){let _=a.get(E);_&&(_.t=1)},warpPulse(E){let _=[[E.entry,E.entryQuat,E.entryColor],[E.exit,E.exitQuat,E.exitColor]];for(let[v,P,z]of _){let F=new Pe({color:z||"#5ee7ff",transparent:!0,opacity:.95,blending:De,depthWrite:!1,toneMapped:!1,side:Ae}),D=new jt(new Ln(1,.075,8,44),F);D.position.set(v[0],v[1],v[2]),P?D.quaternion.copy(qa(P)):D.quaternion.copy(L),D.scale.setScalar(.4),n.add(D),c.push({mesh:D,mat:F,life:.55,maxLife:.55,from:.4,to:2.3})}},dispose(){s.remove(n),n.traverse(E=>{if(E.geometry&&E.geometry.dispose(),E.material){let _=Array.isArray(E.material)?E.material:[E.material];for(let v of _)v.map&&v.map.dispose(),v.emissiveMap&&v.emissiveMap!==v.map&&v.emissiveMap.dispose(),v.dispose()}});for(let E of c)n.remove(E.mesh),E.mesh.geometry.dispose(),E.mat.dispose();c.length=0,l.dispose(),g.dispose(),p.dispose(),y.dispose();for(let E of Object.values(w))E.dispose();for(let E of Object.values(b))E.dispose();for(let E of Object.values(N))E.dispose();for(let E of Object.values(A))E.dispose()}}}function Of(s){let t=new Js({canvas:s,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setClearColor(0,0),t.outputColorSpace=ve,t.toneMapping=Ur,t.toneMappingExposure=1.12;let e=!1;try{let p=t.getContext(),y=p.getExtension("WEBGL_debug_renderer_info"),w=y?String(p.getParameter(y.UNMASKED_RENDERER_WEBGL)):"";e=/swiftshader|llvmpipe|software|basic render/i.test(w)}catch{e=!1}let n=new Ks;n.fog=new sa(329752,.0085);let i=new Ze(42,1,.1,400);i.position.set(0,0,24),n.add(new nr(5599408,.55));let r=new fa(10475775,1773888,.85);n.add(r);let o=new zi(16777215,2.1);o.position.set(6,10,14),n.add(o);let a=new zi(8023039,.7);a.position.set(-7,-4,-6),n.add(a);let c=Tf(),l=[],h=["#ffffff","#d6ecff","#ffe2b0","#ffc2ee","#a9d4ff","#b8ffe6"],u=1234567,d=()=>(u=u*1103515245+12345&2147483647,u/2147483647);[{n:950,size:.55,r0:85,op:.95},{n:420,size:1.05,r0:95,op:.85},{n:120,size:2.1,r0:105,op:.9}].forEach((p,y)=>{let w=new Float32Array(p.n*3),b=new Float32Array(p.n*3),N=new Zt;for(let _=0;_<p.n;_++){let v=d()*2-1,P=d()*Math.PI*2,z=Math.sqrt(1-v*v),F=p.r0+d()*30;w[_*3]=Math.cos(P)*z*F,w[_*3+1]=v*F*.85,w[_*3+2]=Math.sin(P)*z*F-30,N.set(h[Math.floor(d()*h.length)]);let D=.55+d()*.45;b[_*3]=N.r*D,b[_*3+1]=N.g*D,b[_*3+2]=N.b*D}let A=new Fe;A.setAttribute("position",new ze(w,3)),A.setAttribute("color",new ze(b,3));let L=new rs({size:p.size,map:c,vertexColors:!0,transparent:!0,opacity:p.op,depthWrite:!1,blending:De,sizeAttenuation:!0,toneMapped:!1,fog:!1}),E=new Qs(A,L);E.frustumCulled=!1,n.add(E),l.push({pts:E,mat:L,base:p.op,speed:.006+y*.005,phase:y*1.7})});let m=new je,x=[{c1:"rgba(120,80,255,0.55)",c2:"rgba(40,140,255,0.45)",pos:[-48,26,-70],scale:120,op:.55},{c1:"rgba(255,80,190,0.5)",c2:"rgba(90,60,255,0.4)",pos:[55,-18,-75],scale:110,op:.45},{c1:"rgba(60,220,255,0.45)",c2:"rgba(40,90,255,0.4)",pos:[10,40,-90],scale:130,op:.4},{c1:"rgba(255,170,80,0.4)",c2:"rgba(255,90,180,0.35)",pos:[-30,-35,-80],scale:95,op:.35}];for(let p of x){let y=new qn({map:Af(p.c1,p.c2),transparent:!0,opacity:p.op,depthWrite:!1,blending:De,toneMapped:!1,fog:!1}),w=new fi(y);w.position.set(...p.pos),w.scale.setScalar(p.scale),m.add(w)}n.add(m);let g=new kh(i,s);return{renderer:t,scene:n,camera:i,rig:g,starLayers:l,nebula:m,soft:e,key:o}}var kh=class{constructor(t,e){this.camera=t,this.dom=e,this.mode="top",this.course=null,this.fitDist=22,this.zoom=1,this.userAz=0,this.userEl=0,this.baseAz=.4,this.baseEl=.22,this.insets={top:0,bottom:0},this.width=1,this.height=1,this.drag=null,this.lastDragAt=-10,this.time=0,this.curPos=new q(0,0,24),this.curTarget=new q(0,0,0),this.followCur=new q,this.followTargetCur=new q,this.followInit=!1,this.leader=null,this._bind()}_bind(){let t=this.dom;t.addEventListener("pointerdown",n=>{if(this.mode==="orbit"){this.drag={id:n.pointerId,x:n.clientX,y:n.clientY};try{t.setPointerCapture(n.pointerId)}catch{}}}),t.addEventListener("pointermove",n=>{if(!this.drag||n.pointerId!==this.drag.id)return;let i=n.clientX-this.drag.x,r=n.clientY-this.drag.y;this.drag.x=n.clientX,this.drag.y=n.clientY,this.userAz-=i*.006,this.userEl=Math.max(-.35-this.baseEl,Math.min(1.25-this.baseEl,this.userEl+r*.004)),this.lastDragAt=this.time});let e=n=>{this.drag&&n.pointerId===this.drag.id&&(this.drag=null,this.lastDragAt=this.time)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("wheel",n=>{this.mode!=="follow"&&(n.preventDefault(),this.zoom=Math.max(.62,Math.min(1.45,this.zoom*(1+Math.sign(n.deltaY)*.07))))},{passive:!1})}setViewport(t,e,n){this.width=t,this.height=e,n&&(this.insets=n),this.camera.aspect=t/e,this.camera.fov=t/e<.7?52:42,this.camera.updateProjectionMatrix(),this.updateFit()}setCourse(t){this.course=t;let e=t.camera?.orbit||{};this.baseAz=e.azimuth??.4,this.baseEl=e.elevation??.2,this.userAz=0,this.userEl=0,this.zoom=1,this.followInit=!1,this.updateFit()}setMode(t){this.mode=t,this.followInit=!1,this.drag=null}updateFit(){if(!this.course)return;let t=this.course.view,e=this.camera.fov*Math.PI/180,n=this.camera.aspect,i=Math.max(.35,(this.height-this.insets.top-this.insets.bottom)/this.height),r=t.fitH/2/(Math.tan(e/2)*i),o=t.fitW/2/(Math.tan(e/2)*n);this.fitDist=Math.max(r,o)*1.05}setLeader(t){this.leader=t}update(t){if(this.time+=t,!this.course)return;let e=this.camera,n=new q(...this.course.view.center),i=e.fov*Math.PI/180,r=2*Math.tan(i/2)*this.fitDist,o=(this.insets.bottom-this.insets.top)/2/this.height*r;if(this.mode==="follow"&&this.leader&&this.follow){let h=this.follow;if(!this.followInit)this.followCur.copy(h.pos),this.followTargetCur.copy(h.target),this.followInit=!0;else{let u=1-Math.exp(-4.2*t);this.followCur.lerp(h.pos,u),this.followTargetCur.lerp(h.target,u)}e.position.copy(this.followCur),e.lookAt(this.followTargetCur),this.curPos.copy(this.followCur),this.curTarget.copy(this.followTargetCur);return}let a=new q,c=new q;if(this.mode==="orbit"){!this.drag&&this.time-this.lastDragAt>2.5&&(this.userAz+=t*.06);let h=this.baseAz+this.userAz,u=Math.max(-.35,Math.min(1.35,this.baseEl+this.userEl));a.copy(n),a.y+=o*.6;let d=this.fitDist*this.zoom*.98;c.set(a.x+Math.sin(h)*Math.cos(u)*d,a.y+Math.sin(u)*d,a.z+Math.cos(h)*Math.cos(u)*d)}else{a.copy(n),a.y+=o;let h=this.fitDist*this.zoom,u=this.course.view.tilt??.3;c.set(a.x,a.y+Math.sin(u)*h,a.z+Math.cos(u)*h)}let l=this.followInit===!1&&this._snapNeeded?1:1-Math.exp(-9*t);this.curPos.lerp(c,l),this.curTarget.lerp(a,l),this._snapNeeded&&(this.curPos.copy(c),this.curTarget.copy(a),this._snapNeeded=!1),e.position.copy(this.curPos),e.lookAt(this.curTarget)}snap(){this._snapNeeded=!0,this.followInit=!1}snapFollow(){this.followInit=!1}};var Un=520,oM=new Zt,Xa=class{constructor(t){this.pos=new Float32Array(Un*3),this.col=new Float32Array(Un*3),this.vel=new Float32Array(Un*3),this.life=new Float32Array(Un),this.maxLife=new Float32Array(Un),this.grav=new Float32Array(Un),this.drag=new Float32Array(Un),this.cursor=0,this.alive=0;let e=new Fe;e.setAttribute("position",new ze(this.pos,3)),e.setAttribute("color",new ze(this.col,3)),this.geo=e;let n=new rs({size:.26,map:Ff(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:De,sizeAttenuation:!0,opacity:.95,toneMapped:!1});this.points=new Qs(e,n),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points);for(let i=0;i<Un;i++)this.pos[i*3+1]=-999}spawn(t,e,n,i,r,o,a,c,l=9,h=.6){let u=this.cursor;this.cursor=(this.cursor+1)%Un,this.pos[u*3]=t,this.pos[u*3+1]=e,this.pos[u*3+2]=n,this.vel[u*3]=i,this.vel[u*3+1]=r,this.vel[u*3+2]=o;let d=oM.set(a);this.col[u*3]=d.r,this.col[u*3+1]=d.g,this.col[u*3+2]=d.b,this.life[u]=c,this.maxLife[u]=c,this.grav[u]=l,this.drag[u]=h}burst(t,{count:e=160,colors:n=["#5ee7ff","#ffd166","#ff5fd2","#a78bfa","#8affc1","#ffffff"],speed:i=9,up:r=1,life:o=1.7,depth:a=.6}={}){for(let c=0;c<e;c++){let l=Math.random()*Math.PI*2,h=(Math.random()-.25)*1.6,u=i*(.35+Math.random()*.85),d=Math.cos(l)*Math.cos(h)*u,f=Math.sin(l)*Math.cos(h)*u*a,m=Math.abs(Math.sin(h))*u*r+Math.random()*2.5,x=n[Math.floor(Math.random()*n.length)];this.spawn(t[0]+(Math.random()-.5)*.5,t[1]+Math.random()*.4,t[2]+(Math.random()-.5)*.5,d,m,f,x,o*(.6+Math.random()*.7),7.5,.9)}}spark(t,e,n=5,i=3.4){for(let r=0;r<n;r++){let o=Math.random()*Math.PI*2,a=Math.random()*Math.PI-Math.PI/2,c=i*(.4+Math.random()*.8);this.spawn(t[0],t[1],t[2],Math.cos(o)*Math.cos(a)*c,Math.sin(a)*c+.8,Math.sin(o)*Math.cos(a)*c,e,.38+Math.random()*.3,3.5,1.6)}}update(t){let{pos:e,vel:n,life:i,grav:r,drag:o}=this,a=0;for(let c=0;c<Un;c++){if(i[c]<=0)continue;if(i[c]-=t,i[c]<=0){e[c*3+1]=-999;continue}a++;let l=Math.max(0,1-o[c]*t);n[c*3]*=l,n[c*3+2]*=l,n[c*3+1]=(n[c*3+1]-r[c]*t)*l,e[c*3]+=n[c*3]*t,e[c*3+1]+=n[c*3+1]*t,e[c*3+2]+=n[c*3+2]*t}this.alive=a,this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.points.visible=a>0}clear(){for(let t=0;t<Un;t++)this.life[t]=0,this.pos[t*3+1]=-999;this.geo.attributes.position.needsUpdate=!0,this.points.visible=!1}};var Ya=class{constructor(){this.ctx=null,this.enabled=!0,this.master=null,this.lastBlip=0,this.lastWarp=0,this.blipsInWindow=0,this.windowStart=0}ensure(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return null;try{this.ctx=new t}catch{return null}this.master=this.ctx.createGain(),this.master.gain.value=.5,this.master.connect(this.ctx.destination)}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setEnabled(t){this.enabled=t,this.master&&(this.master.gain.value=t?.5:0)}_tone({freq:t=440,type:e="sine",dur:n=.12,gain:i=.08,slideTo:r=null,delay:o=0,attack:a=.005}){if(!this.enabled)return;let c=this.ensure();if(!c)return;let l=c.currentTime+o,h=c.createOscillator(),u=c.createGain();h.type=e,h.frequency.setValueAtTime(t,l),r&&h.frequency.exponentialRampToValueAtTime(Math.max(30,r),l+n),u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(i,l+a),u.gain.exponentialRampToValueAtTime(1e-4,l+n),h.connect(u),u.connect(this.master),h.start(l),h.stop(l+n+.03)}_noise({dur:t=.25,gain:e=.05,from:n=800,to:i=2600}){if(!this.enabled)return;let r=this.ensure();if(!r)return;let o=Math.floor(r.sampleRate*t),a=r.createBuffer(1,o,r.sampleRate),c=a.getChannelData(0);for(let d=0;d<o;d++)c[d]=(Math.random()*2-1)*(1-d/o);let l=r.createBufferSource();l.buffer=a;let h=r.createBiquadFilter();h.type="bandpass",h.Q.value=1.2,h.frequency.setValueAtTime(n,r.currentTime),h.frequency.exponentialRampToValueAtTime(i,r.currentTime+t);let u=r.createGain();u.gain.value=e,l.connect(h),h.connect(u),u.connect(this.master),l.start()}blip(t,e=2,n=0){if(!this.enabled)return;let i=performance.now();if(i-this.lastBlip<38||(i-this.windowStart>500&&(this.windowStart=i,this.blipsInWindow=0),this.blipsInWindow>9))return;this.lastBlip=i,this.blipsInWindow++;let r=1+(n*37%11-5)*.035,o=Math.min(1,e/7),c=({bumper:620,bumperDisc:900,sweeper:430,peg:760,spinner:520,asteroid:300,surface:240,ramp:250,board:230,rail:340,funnelWall:380,island:480,rimWall:320,solid:260,hidden:240}[t]||260)*r;t==="bumper"||t==="bumperDisc"||t==="sweeper"||t==="peg"||t==="spinner"||t==="asteroid"||t==="island"?this._tone({freq:c,slideTo:c*(t==="bumperDisc"?1.6:1.45),type:"triangle",dur:t==="bumperDisc"?.14:.11,gain:.05+o*.07}):this._tone({freq:c,slideTo:c*.82,type:"sine",dur:.07,gain:.025+o*.04})}boost(){this.enabled&&this._noise({dur:.22,gain:.035,from:600,to:3200})}warp(){if(!this.enabled)return;let t=performance.now();t-this.lastWarp<55||(this.lastWarp=t,this._noise({dur:.34,gain:.055,from:3e3,to:420}),this._tone({freq:1240,slideTo:210,type:"sine",dur:.3,gain:.085}),this._tone({freq:1860,slideTo:540,type:"triangle",dur:.17,gain:.035,delay:.02}))}count(t){this._tone({freq:t<=0?880:440+(3-t)*60,type:"triangle",dur:.16,gain:.09}),t<=0&&this._tone({freq:1320,type:"sine",dur:.3,gain:.06,delay:.02})}finish(t){this.enabled&&(t<=3?(t===1?[784,988,1175,1568]:[660,880,1100]).forEach((n,i)=>this._tone({freq:n,type:"triangle",dur:.22,gain:.075,delay:i*.07})):this._tone({freq:520,slideTo:660,type:"sine",dur:.14,gain:.05}))}fanfare(){if(!this.enabled)return;[523.25,659.25,783.99,1046.5,1318.5,1568].forEach((e,n)=>{this._tone({freq:e,type:"triangle",dur:.5,gain:.085,delay:n*.1}),this._tone({freq:e*2,type:"sine",dur:.4,gain:.03,delay:n*.1+.01})});for(let e=0;e<6;e++)this._tone({freq:2093+e*260,type:"sine",dur:.3,gain:.03,delay:.62+e*.045})}click(){this._tone({freq:700,slideTo:980,type:"triangle",dur:.06,gain:.045})}};var Bt=s=>document.getElementById(s),Gf=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Hf=new wn,Vh=Bt("stage"),xr=Of(Vh),{renderer:gs,scene:xs,camera:Wf,rig:Je}=xr;eo();var ge=new Oa,Be=new Ya,wi=new Xa(xs),ht={courseId:"funnel",course:null,courseView:null,marbles:[],state:"idle",speed:2,layoutSeed:0,cameraMode:"top",pickMode:"first",pickN:3,nameText:Kr(9),countdownTimer:null,boardTimer:0,t:0,lastWinner:null,modalTimer:null,toastTimer:null};function qf(s){return Wa(s.num).swatch}function Xf(s,t=1800){let e=Bt("toast");e.textContent=s,e.classList.add("show"),clearTimeout(ht.toastTimer),ht.toastTimer=setTimeout(()=>e.classList.remove("show"),t)}function Xh(s){let t=s.solids.find(e=>e.style&&e.style.kind==="portal");return t?t.pos:s.view.center}function aM(s){xs.remove(s.obj.body),xs.remove(s.obj.badge),s.obj.mat.dispose(),s.obj.tex.dispose(),s.obj.badgeMat.map.dispose(),s.obj.badgeMat.dispose(),s.obj.halo.material.dispose()}function Yh(){let s=Bt("btnSpeed"),t=ht.speed===4;s.textContent=ht.speed+"\xD7",s.classList.toggle("is-on",t),s.setAttribute("aria-pressed",String(t)),s.title=t?"4\uBC30\uC18D (\uBE60\uB974\uAC8C) \u2014 \uB204\uB974\uBA74 2\uBC30\uC18D":"2\uBC30\uC18D (\uAE30\uBCF8) \u2014 \uB204\uB974\uBA74 4\uBC30\uC18D"}function vs(s={}){jf(),clearTimeout(ht.modalTimer),Wi(!0),ht.courseView&&(ht.courseView.dispose(),ht.courseView=null);for(let o of ht.marbles)aM(o);ht.marbles=[],ht.layoutSeed=(s.layoutSeed??Math.floor(Math.random()*4294967295))>>>0,ht.course=yf(ht.courseId,{layoutSeed:ht.layoutSeed});let e=Jr(ht.nameText).list;e.length>100&&(e=e.slice(0,100)),e.length<2&&(ht.nameText=Kr(9),e=Jr(ht.nameText).list);let n={};s.spawnSeed!=null&&(n.spawnSeed=s.spawnSeed),ge.loadCourse(ht.course,e,n),ge.setPick(ht.pickMode,Math.min(ht.pickN,e.length)),ht.courseView=kf(xs,ht.course,ge.world);let i=xr.soft&&e.length>45;for(let o=0;o<e.length;o++){let a=Wa(o+1),c=Uf(a,{low:i});xs.add(c.body),xs.add(c.badge),ht.marbles.push({obj:c,spec:a,fade:1})}let r=e.length>60?.3:e.length>30?.36:.42;for(let o of ht.marbles)o.obj.badge.scale.set(r,r,1);ht.state="idle",ht.speed=2,Yh(),Je.setCourse(ht.course),Je.snap(),$a(0,!0),Je.update(.016),cM(),_s()}function Yf(s){if(xf.some(t=>t.id===s)&&!(s===ht.courseId&&ht.course)){ht.courseId=s;for(let t of document.querySelectorAll("#courseTabs .ctab"))t.classList.toggle("is-active",t.dataset.course===s);vs()}}function $a(s,t=!1){let e=ht.state==="idle"||ht.state==="countdown"||t;for(let n=0;n<ht.marbles.length;n++){let i=ht.marbles[n],r=ge.balls[n];if(!r)continue;let o=r.body;if(r.finished){i.fade=Math.max(0,i.fade-s*3.4);let l=r.lastPos;i.obj.body.visible=i.fade>.02,i.obj.body.position.set(l[0],l[1],l[2]),i.obj.body.scale.setScalar(Math.max(.02,i.fade)),i.obj.badge.visible=i.fade>.25,i.obj.badge.position.set(l[0],l[1]+.8,l[2]);continue}let a=o.position;if(i.obj.body.visible=!0,i.obj.body.scale.setScalar(1),i.obj.body.position.set(a.x,a.y,a.z),e)Hf.set(.32,ht.t*.55+n*.61,.14),i.obj.body.quaternion.setFromEuler(Hf);else{let l=o.quaternion;i.obj.body.quaternion.set(l.x,l.y,l.z,l.w)}i.obj.badge.visible=!0;let c=i.spec.ring&&i.spec.ring.tilt<45?.96:.8;i.obj.badge.position.set(a.x,a.y+c,a.z)}}function Vf(s){let t=qf(s.ball),e=s.finished?"\uC644\uC8FC":Math.round(s.progress*100)+"%";return`<li class="brow${s.finished?" is-win":""}"><span class="rk">${s.rank}</span><span class="sw" style="background:${t};color:${t}"></span><span class="nm">${Gf(s.ball.name)}</span><span class="pc">${e}</span></li>`}function so(){let s=Bt("boardTop"),t=Bt("boardBottom"),e=Bt("boardSep"),n=Bt("board"),i=ge.balls.length,r;ht.state==="idle"||ht.state==="countdown"?r=ge.balls.map((h,u)=>({ball:h,rank:u+1,progress:0,finished:!1})):r=ge.standings();let o,a;r.length<=4?(o=r,a=[]):r.length<=6?(o=r.slice(0,3),a=r.slice(3)):(o=r.slice(0,3),a=r.slice(-3)),s.innerHTML=o.map(Vf).join(""),t.innerHTML=a.map(Vf).join(""),e.hidden=a.length===0,n.classList.toggle("is-idle",ht.state==="idle"||ht.state==="countdown"),n.classList.toggle("is-racing",ht.state==="racing");let c=Bt("boardTitle"),l=Bt("boardMeta");ht.state==="idle"||ht.state==="countdown"?(c.textContent="\uCD9C\uC804 \uBA85\uB2E8",l.textContent=`${i}\uBA85`):ht.state==="racing"?(c.textContent="\uC2E4\uC2DC\uAC04 \uC21C\uC704",l.textContent=`\uB0A8\uC740 ${ge.activeCount()}`):(c.textContent="\uCD5C\uC885 \uACB0\uACFC",l.textContent=`\uC644\uC8FC ${ge.finishOrder.length}`)}function $f(){return ht.pickMode==="last"?"\u{1F422} \uAF34\uCC0C \uBF51\uAE30":ht.pickMode==="topN"?`\u{1F3C1} \uC120\uCC29\uC21C ${Math.min(ht.pickN,ge.balls.length||ht.pickN)}\uBA85`:"\u{1F3AF} 1\uB4F1 \uBF51\uAE30"}function cM(){Bt("setupCount").textContent=String(ge.balls.length),Bt("modeChip").textContent=$f(),so(),_s()}function _s(){let s=Bt("btnStart"),t=Bt("startIco"),e=Bt("startTxt"),n=Bt("raceClock"),i=ht.state;i==="idle"?(s.classList.remove("is-racing"),s.disabled=!1,t.textContent="\u25B6",e.textContent="\uCD9C\uBC1C!",n.textContent=""):i==="countdown"?(s.classList.add("is-racing"),s.disabled=!0,t.textContent="\u2726",e.textContent="\uC900\uBE44\u2026",n.textContent=""):i==="racing"?(s.classList.add("is-racing"),s.disabled=!0,t.textContent="\u23F1",e.textContent=ht.speed===4?"4\uBC30\uC18D \uC9C8\uC8FC":"2\uBC30\uC18D \uC9C8\uC8FC",n.textContent=ge.time.toFixed(1)+"s"):(s.classList.remove("is-racing"),s.disabled=!1,t.textContent="\u21BB",e.textContent="\uB2E4\uC2DC \uB3CC\uB9AC\uAE30",n.textContent=ge.time.toFixed(1)+"s")}function Oh(s){let t=Bt("countdown"),e=Bt("countdownText");e.textContent=s,t.hidden=!1,e.style.animation="none",e.offsetWidth,e.style.animation=""}function Zf(){Bt("countdown").hidden=!0}function jf(){ht.countdownTimer&&(clearInterval(ht.countdownTimer),ht.countdownTimer=null),Zf()}function no(){if(ht.state==="countdown"||ht.state==="racing")return;ht.state==="done"&&vs(),Wi(),io(),Be.ensure(),Be.click(),wi.clear();for(let t of ht.marbles)t.fade=1;ht.state="countdown",_s(),so();let s=3;Oh(String(s)),Be.count(s),ht.countdownTimer=setInterval(()=>{s--,s>0?(Oh(String(s)),Be.count(s)):s===0?(Oh("\uCD9C\uBC1C!"),Be.count(0)):(clearInterval(ht.countdownTimer),ht.countdownTimer=null,Zf(),lM())},380)}function lM(){let s=Math.floor(Math.random()*4294967295)>>>0;ge.start(s),ht.state="racing",ht.boardTimer=0,ht.fadeDone=!1,$a(0),_s(),so()}function Jf(){jf(),clearTimeout(ht.modalTimer),ht.state="idle",vs()}ge.on("impact",(s,t,e,n,i)=>{if(Be.blip(t,e,s.idx),i!=null&&ht.courseView&&(t==="bumper"||t==="asteroid"||t==="bumperDisc")&&ht.courseView.flash(i),n&&ht.state==="racing"&&Math.random()<.35){let r=s.body.position;wi.spark([r.x,r.y,r.z],t==="bumper"||t==="asteroid"||t==="bumperDisc"?"#ff8fe0":"#7fe9ff",3,2.6)}});ge.on("warp",(s,t)=>{Be.warp(),ht.courseView&&ht.courseView.warpPulse(t),wi.spark(t.entry,t.entryColor||"#ff9de2",8,3.4),wi.spark(t.exit,t.exitColor||"#5ee7ff",10,4.4)});ge.on("finish",s=>{Be.finish(s.rank);let t=Xh(ht.course);wi.burst([s.lastPos[0],s.lastPos[1],s.lastPos[2]],{count:26,speed:5.5,up:1,life:.9,depth:.5}),s.rank===1&&wi.burst(t,{count:90,speed:8.5,up:1.1,life:1.5})});ge.on("done",s=>hM(s));function hM(s){if(ht.state!=="racing")return;ht.state="done",ht.lastWinner=s,Be.fanfare();let t=Xh(ht.course);wi.burst(t,{count:240,speed:11,up:1.2,life:2.3,depth:.8}),_s(),so(),clearTimeout(ht.modalTimer),ht.modalTimer=setTimeout(()=>uM(s),520)}function uM(s){let e=s.winners[0],n=ge.balls.length;Bt("wKicker").textContent=s.mode==="last"?"\u{1F422} \uAF34\uCC0C \uB2F9\uCCA8":s.mode==="topN"?`\u{1F3C1} \uC120\uCC29\uC21C ${s.pickN}\uBA85`:"\u{1F3C6} 1\uB4F1 \uB2F9\uCCA8";let i=Bt("wPortrait");try{i.src=zf(Wa(e.num))}catch{i.removeAttribute("src")}i.alt=e.name,Bt("wName").textContent=e.name;let r=s.time.toFixed(1);Bt("wSub").textContent=s.mode==="last"?`\uAF34\uCC0C \uC644\uC8FC ${r}\uCD08 \xB7 ${n}\uBA85 \uC911 ${n}\uC704`:s.mode==="topN"?`\uC120\uCC29\uC21C ${s.pickN}\uBA85 \xB7 ${r}\uCD08`:`\uC644\uC8FC ${r}\uCD08 \xB7 ${n}\uBA85 \uC911 1\uC704`;let o=s.order,a;s.mode==="topN"?a=o.slice(0,s.pickN):s.mode==="last"?a=o.slice(-3):a=o.slice(0,3),Bt("wList").innerHTML=a.map(l=>{let h=qf(l);return`<li><span class="r">${l.rank}\uC704</span><span class="sw" style="background:${h}"></span><span class="n">${Gf(l.name)}</span><span class="t">${l.finishTime.toFixed(1)}\uCD08</span></li>`}).join(""),Bt("wList").hidden=a.length<=1&&s.mode!=="topN",Bt("winnerBackdrop").hidden=!1;let c=Xh(ht.course);setTimeout(()=>wi.burst(c,{count:120,speed:10,up:1,life:1.8}),120)}function Wi(s=!1){Bt("winnerBackdrop").hidden=!0,!s&&ht.state}function dM(){let s=Bt("namesInput");s.value=ht.nameText,Bt("pickN").value=String(ht.pickN),Bt("pickNField").hidden=ht.pickMode!=="topN";for(let t of document.querySelectorAll("#pickSeg button"))t.classList.toggle("is-active",t.dataset.mode===ht.pickMode);Bt("sheetError").hidden=!0,Gh(),Bt("setupBackdrop").hidden=!1}function io(){Bt("setupBackdrop").hidden=!0}function Gh(){let{list:s,truncated:t}=Jr(Bt("namesInput").value),e=Bt("namesInfo"),n=s.length,i=`${n}\uBA85 \xB7 1~9\uBC88\uC740 \uD0DC\uC591\uACC4 \uD589\uC131, 10\uBC88\uBD80\uD130 \uC790\uB3D9 \uC0DD\uC131 \uC6B0\uC8FC \uB9C8\uBE14`;n>9&&(i=`${n}\uBA85 \xB7 1~9\uBC88 \uD0DC\uC591\uACC4 \uD589\uC131 + ${n-9}\uAC1C \uC790\uB3D9 \uC0DD\uC131 \uC6B0\uC8FC \uB9C8\uBE14`),t>0&&(i+=` (\uCD5C\uB300 ${100}\uBA85 \u2014 ${t}\uBA85 \uC81C\uC678)`),e.textContent=i;for(let r of document.querySelectorAll("#quickPresets button"))r.classList.toggle("is-active",Kr(+r.dataset.n)===Bt("namesInput").value.replace(/\r/g,"").trim())}function fM(){let s=Bt("sheetError"),t=Jr(Bt("namesInput").value);if(t.list.length<2){s.textContent=`\uCC38\uAC00\uC790\uB97C \uCD5C\uC18C ${2}\uBA85 \uC785\uB825\uD574 \uC8FC\uC138\uC694.`,s.hidden=!1;return}let e=t.list.slice(0,100);ht.nameText=e.map(n=>n.weight!==1?`${n.name}*${n.weight}`:n.name).join(`
`),ht.pickN=Math.max(1,Math.min(e.length,Math.max(1,parseInt(Bt("pickN").value,10)||1))),s.hidden=!0,io(),vs(),Xf(t.truncated?`${100}\uBA85\uC73C\uB85C \uB9DE\uCDC4\uC5B4\uC694 \xB7 ${ht.pickMode==="last"?"\uAF34\uCC0C":ht.pickMode==="topN"?"\uC120\uCC29\uC21C "+ht.pickN+"\uBA85":"1\uB4F1"} \uBF51\uAE30`:`${e.length}\uBA85 \uC900\uBE44 \uC644\uB8CC!`)}function Kf(s){ht.pickMode=s;for(let t of document.querySelectorAll("#pickSeg button"))t.classList.toggle("is-active",t.dataset.mode===s);Bt("pickNField").hidden=s!=="topN",ge.setPick(s,ht.pickN),Bt("modeChip").textContent=$f()}function pM(s){let t=ht.course.camera,e={x:s[0],y:s[1],z:s[2]};if(typeof t.follow=="function")return t.follow(e);let n=t.follow.offset,i=t.follow.look;return{pos:[s[0]+n[0],s[1]+n[1],s[2]+n[2]],target:[s[0]+i[0],s[1]+i[1],s[2]+i[2]]}}function Qf(){if(ht.state!=="racing"&&ht.state!=="done")return null;let t=ge.standings().find(e=>!e.finished);if(t){let e=t.ball.body.position;return[e.x,e.y,e.z]}return ge.finishOrder.length?ge.finishOrder[ge.finishOrder.length-1].lastPos:null}function tp(s){ht.cameraMode=s,Je.setMode(s);for(let t of document.querySelectorAll("#camSeg button"))t.classList.toggle("is-active",t.dataset.cam===s);s==="follow"&&(Qf()||Xf("\uCD9C\uBC1C\uD558\uBA74 \uC120\uB450 \uAD6C\uC2AC\uC744 \uCD94\uACA9\uD569\uB2C8\uB2E4"))}function Wh(){let s=window.innerWidth,t=window.innerHeight,e=Math.min(window.devicePixelRatio||1,xr.soft?1:2);gs.setPixelRatio(e),gs.setSize(s,t,!1),Vh.style.width=s+"px",Vh.style.height=t+"px";let n=document.querySelector(".topbar").offsetHeight,i=document.querySelector(".dock").offsetHeight;Je.setViewport(s,t,{top:n,bottom:i-6}),Je.snap()}var qh=performance.now();function ep(s){let t=Math.min(.05,Math.max(.001,(s-qh)/1e3));qh=s,ht.t+=t,!ht.paused&&(ht.state==="racing"||ht.state==="idle"||ht.state==="countdown")&&ge.advance(t,ht.state==="racing"?ht.speed:1),ht.courseView&&ht.courseView.update(t,ht.t),$a(t),wi.update(t);for(let e of xr.starLayers)e.mat.opacity=e.base*(.8+.2*Math.sin(ht.t*1.25+e.phase)),e.pts.rotation.y+=e.speed*t*.25;if(xr.nebula.rotation.z+=t*.004,ht.cameraMode==="follow"){let e=Qf();if(e){let n=pM(e),i={pos:new q(n.pos[0],n.pos[1],n.pos[2]),target:new q(n.target[0],n.target[1],n.target[2])};Je.follow&&Je.follow.pos.distanceTo(i.pos)>8&&Je.snapFollow(),Je.follow=i,Je.setLeader(!0)}else Je.follow=null,Je.setLeader(null)}else Je.follow=null,Je.setLeader(null);Je.update(t),ht.state==="racing"&&(ht.boardTimer+=t,ht.boardTimer>=.2&&(ht.boardTimer=0,so(),_s())),gs.render(xs,Wf),requestAnimationFrame(ep)}function mM(){Bt("courseTabs").addEventListener("click",s=>{let t=s.target.closest(".ctab");t&&(Be.click(),Yf(t.dataset.course))}),Bt("btnSetup").addEventListener("click",()=>{Be.click(),dM()}),Bt("sheetClose").addEventListener("click",io),Bt("setupBackdrop").addEventListener("click",s=>{s.target.id==="setupBackdrop"&&io()}),Bt("namesInput").addEventListener("input",Gh),Bt("quickPresets").addEventListener("click",s=>{let t=s.target.closest("button");t&&(Bt("namesInput").value=Kr(+t.dataset.n),Gh())}),Bt("pickSeg").addEventListener("click",s=>{let t=s.target.closest("button");t&&Kf(t.dataset.mode)}),Bt("pickNDec").addEventListener("click",()=>{let s=Bt("pickN");s.value=String(Math.max(1,(+s.value||1)-1))}),Bt("pickNInc").addEventListener("click",()=>{let s=Bt("pickN");s.value=String(Math.min(100,(+s.value||1)+1))}),Bt("pickN").addEventListener("change",()=>{let s=Bt("pickN");s.value=String(Math.max(1,Math.min(100,parseInt(s.value,10)||1)))}),Bt("btnApply").addEventListener("click",()=>{Be.click(),fM()}),Bt("camSeg").addEventListener("click",s=>{let t=s.target.closest("button");t&&(Be.click(),tp(t.dataset.cam))}),Bt("btnSpeed").addEventListener("click",()=>{ht.speed=ht.speed===2?4:2,Yh(),Be.click(),_s()}),Bt("btnSound").addEventListener("click",()=>{let s=!Be.enabled;Be.enabled=s,Be.setEnabled(s),Bt("btnSound").classList.toggle("is-on",s),Bt("btnSound").classList.toggle("is-off",!s),Bt("btnSound").textContent=s?"\u{1F50A}":"\u{1F507}",Bt("btnSound").setAttribute("aria-pressed",String(s));try{localStorage.setItem("planet-drop-sound",s?"1":"0")}catch{}s&&Be.click()}),Bt("btnReset").addEventListener("click",()=>{Be.click(),Jf()}),Bt("btnStart").addEventListener("click",()=>{ht.state==="idle"?no():ht.state==="done"&&(Wi(),no())}),Bt("btnAgain").addEventListener("click",()=>{Be.click(),Wi(),no()}),Bt("btnCloseWinner").addEventListener("click",Wi),Bt("winnerBackdrop").addEventListener("click",s=>{s.target.id==="winnerBackdrop"&&Wi()}),window.addEventListener("keydown",s=>{s.key==="Escape"&&(Bt("setupBackdrop").hidden?Bt("winnerBackdrop").hidden||Wi():io()),s.code==="Space"&&Bt("setupBackdrop").hidden&&Bt("winnerBackdrop").hidden&&(s.preventDefault(),(ht.state==="idle"||ht.state==="done")&&(Wi(),no()))}),window.addEventListener("resize",Wh),window.addEventListener("orientationchange",()=>setTimeout(Wh,120))}try{localStorage.getItem("planet-drop-sound")==="0"&&(Be.enabled=!1,Bt("btnSound").classList.remove("is-on"),Bt("btnSound").classList.add("is-off"),Bt("btnSound").textContent="\u{1F507}",Bt("btnSound").setAttribute("aria-pressed","false"))}catch{}mM();Yh();vs();Wh();requestAnimationFrame(s=>{qh=s,requestAnimationFrame(ep)});window.__planetDrop={get state(){return ht.state},get race(){return ge},get app(){return ht},get rig(){return Je},get camera(){return Wf},setCourse:Yf,beginRace:no,resetRace:Jf,setCamera:tp,setPickMode:Kf,loadRace:vs,pause(s){ht.paused=!!s},applyNames(s,t){ht.nameText=s,vs(t||{})},snapshot(){let s=ge;return{state:ht.state,course:ht.courseId,n:s.balls.length,pickMode:s.pickMode,pickN:s.pickN,time:+s.time.toFixed(2),finished:s.finishOrder.map(t=>({num:t.num,name:t.name,rank:t.rank,t:+t.finishTime.toFixed(2)})),active:s.activeCount(),stats:s.stats,cameraMode:ht.cameraMode,speed:ht.speed,seed:{layout:s.layoutSeed,spawn:s.spawnSeed},gimmicks:{fields:s.gravityFields.length,wormholes:s.wormholes.length},viewport:{w:innerWidth,h:innerHeight},scroll:{doc:document.documentElement.scrollHeight,body:document.body.scrollHeight,ih:window.innerHeight},renderer:{soft:xr.soft,calls:gs.info.render.calls,tris:gs.info.render.triangles,geom:gs.info.memory.geometries,tex:gs.info.memory.textures}}},stepTo(s){let t=0;for(;ge.state==="racing"&&ge.time<s&&t++<5e3;)ge.advance(.05,1);$a(0)}};})();
