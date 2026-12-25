(()=>{var rp=Object.defineProperty;var op=(s,t)=>{for(var e in t)rp(s,e,{get:t[e],enumerable:!0})};var Kl="170";var ap=0,Kh=1,cp=2;var od=1,lp=2,ci=3,Gi=0,yn=1,ze=2,Oi=0,Ys=1,We=2,Qh=3,tu=4,hp=5,rs=100,up=101,dp=102,fp=103,pp=104,mp=200,gp=201,xp=202,yp=203,Dc=204,Bc=205,vp=206,_p=207,bp=208,Mp=209,wp=210,Sp=211,Ep=212,Tp=213,Ap=214,Fc=0,Uc=1,zc=2,Js=3,kc=4,Oc=5,Hc=6,Vc=7,ad=0,Cp=1,Rp=2,Hi=0,Ip=1,Pp=2,Lp=3,Vr=4,Np=5,Dp=6,Bp=7;var cd=300,Ks=301,Qs=302,Gc=303,Wc=304,ya=306,$n=1e3,ui=1001,qc=1002,An=1003,Fp=1004;var ho=1005;var Yn=1006,ec=1007;var as=1008;var mi=1009,ld=1010,hd=1011,Fr=1012,Ql=1013,cs=1014,di=1015,Gr=1016,th=1017,eh=1018,tr=1020,ud=35902,dd=1021,fd=1022,Bn=1023,pd=1024,md=1025,$s=1026,er=1027,gd=1028,nh=1029,xd=1030,ih=1031;var sh=1033,Go=33776,Wo=33777,qo=33778,Xo=33779,Xc=35840,Yc=35841,$c=35842,Zc=35843,jc=36196,Jc=37492,Kc=37496,Qc=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,cl=37817,ll=37818,hl=37819,ul=37820,dl=37821,Yo=36492,fl=36494,pl=36495,yd=36283,ml=36284,gl=36285,xl=36286;var Zo=2300,yl=2301,nc=2302,eu=2400,nu=2401,iu=2402;var Up=3200,zp=3201;var vd=0,kp=1,ki="",Ie="srgb",lr="srgb-linear",va="linear",Ce="srgb";var Cs=7680;var su=519,Op=512,Hp=513,Vp=514,_d=515,Gp=516,Wp=517,qp=518,Xp=519,vl=35044;var ru="300 es",fi=2e3,jo=2001,Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $o=Math.PI/180,_l=180/Math.PI;function Vi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function pn(s,t,e){return Math.max(t,Math.min(e,s))}function Yp(s,t){return(s%t+t)%t}function ic(s,t,e){return(1-e)*s+e*t}function Xn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Re(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var re=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},de=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],y=i[1],w=i[4],b=i[7],I=i[2],A=i[5],L=i[8];return r[0]=o*x+a*y+c*I,r[3]=o*g+a*w+c*A,r[6]=o*p+a*b+c*L,r[1]=l*x+h*y+u*I,r[4]=l*g+h*w+u*A,r[7]=l*p+h*b+u*L,r[2]=d*x+f*y+m*I,r[5]=d*g+f*w+m*A,r[8]=d*p+f*b+m*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sc.makeScale(t,e)),this}rotate(t){return this.premultiply(sc.makeRotation(-t)),this}translate(t,e){return this.premultiply(sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sc=new de;function bd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Jo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $p(){let s=Jo("canvas");return s.style.display="block",s}var ou={};function Nr(s){s in ou||(ou[s]=!0,console.warn(s))}function Zp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function jp(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jp(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ve={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ce&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ce&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?va:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var au=[.64,.33,.3,.6,.15,.06],cu=[.2126,.7152,.0722],lu=[.3127,.329],hu=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve.define({[lr]:{primaries:au,whitePoint:lu,transfer:va,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:cu,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:au,whitePoint:lu,transfer:Ce,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:cu,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});var Rs,bl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Rs===void 0&&(Rs=Jo("canvas")),Rs.width=t.width,Rs.height=t.height;let n=Rs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kp=0,Ko=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(rc(i[o].image)):r.push(rc(i[o]))}else r=rc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function rc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qp=0,wn=class s extends Wi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ui,i=ui,r=Yn,o=as,a=Bn,c=mi,l=s.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Vi(),this.name="",this.source=new Ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $n:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $n:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=cd;wn.DEFAULT_ANISOTROPY=1;var Ge=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,b=(f+1)/2,I=(p+1)/2,A=(h+d)/4,L=(u+x)/4,E=(m+g)/4;return w>b&&w>I?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=A/n,r=L/n):b>I?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=A/i,r=E/i):I<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(I),n=L/r,i=E/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends Wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new wn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ko(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends Ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qo=class extends wn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=An,this.minFilter=An,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wl=class extends wn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=An,this.minFilter=An,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,y=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let I=Math.sqrt(w),A=Math.atan2(I,p*y);g=Math.sin(g*A)/I,a=Math.sin(a*A)/I}let b=a*y;if(c=c*g+d*b,l=l*g+f*b,h=h*g+m*b,u=u*g+x*b,g===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oc.copy(this).projectOnVector(t),this.sub(oc)}reflect(t){return this.sub(oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new Y,du=new Fn,ls=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),fo.subVectors(this.max,Er),Is.subVectors(t.a,Er),Ps.subVectors(t.b,Er),Ls.subVectors(t.c,Er),Ni.subVectors(Ps,Is),Di.subVectors(Ls,Ps),Ki.subVectors(Is,Ls);let e=[0,-Ni.z,Ni.y,0,-Di.z,Di.y,0,-Ki.z,Ki.y,Ni.z,0,-Ni.x,Di.z,0,-Di.x,Ki.z,0,-Ki.x,-Ni.y,Ni.x,0,-Di.y,Di.x,0,-Ki.y,Ki.x,0];return!ac(e,Is,Ps,Ls,fo)||(e=[1,0,0,0,1,0,0,0,1],!ac(e,Is,Ps,Ls,fo))?!1:(po.crossVectors(Ni,Di),e=[po.x,po.y,po.z],ac(e,Is,Ps,Ls,fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ii=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ln=new Y,uo=new ls,Is=new Y,Ps=new Y,Ls=new Y,Ni=new Y,Di=new Y,Ki=new Y,Er=new Y,fo=new Y,po=new Y,Qi=new Y;function ac(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Qi.fromArray(s,r);let a=i.x*Math.abs(Qi.x)+i.y*Math.abs(Qi.y)+i.z*Math.abs(Qi.z),c=t.dot(Qi),l=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var tm=new ls,Tr=new Y,cc=new Y,hs=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Tr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(cc)),this.expandByPoint(Tr.copy(t.center).sub(cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},si=new Y,lc=new Y,mo=new Y,Bi=new Y,hc=new Y,go=new Y,uc=new Y,Ur=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){lc.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(lc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(mo),a=Bi.dot(this.direction),c=-Bi.dot(mo),l=Bi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(lc).addScaledVector(mo,d),f}intersectSphere(t,e){si.subVectors(t.center,this.origin);let n=si.dot(this.direction),i=si.dot(si)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,i,r){hc.subVectors(e,t),go.subVectors(n,t),uc.crossVectors(hc,go);let o=this.direction.dot(uc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,t);let c=a*this.direction.dot(go.crossVectors(Bi,go));if(c<0)return null;let l=a*this.direction.dot(hc.cross(Bi));if(l<0||c+l>o)return null;let h=-a*Bi.dot(uc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,d,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,d,f,m,x,g)}set(t,e,n,i,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,nm)}lookAt(t,e,n){let i=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Fi.crossVectors(n,bn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Fi.crossVectors(n,bn)),Fi.normalize(),xo.crossVectors(bn,Fi),i[0]=Fi.x,i[4]=xo.x,i[8]=bn.x,i[1]=Fi.y,i[5]=xo.y,i[9]=bn.y,i[2]=Fi.z,i[6]=xo.z,i[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],w=n[7],b=n[11],I=n[15],A=i[0],L=i[4],E=i[8],_=i[12],v=i[1],R=i[5],z=i[9],D=i[13],N=i[2],O=i[6],C=i[10],U=i[14],F=i[3],X=i[7],K=i[11],at=i[15];return r[0]=o*A+a*v+c*N+l*F,r[4]=o*L+a*R+c*O+l*X,r[8]=o*E+a*z+c*C+l*K,r[12]=o*_+a*D+c*U+l*at,r[1]=h*A+u*v+d*N+f*F,r[5]=h*L+u*R+d*O+f*X,r[9]=h*E+u*z+d*C+f*K,r[13]=h*_+u*D+d*U+f*at,r[2]=m*A+x*v+g*N+p*F,r[6]=m*L+x*R+g*O+p*X,r[10]=m*E+x*z+g*C+p*K,r[14]=m*_+x*D+g*U+p*at,r[3]=y*A+w*v+b*N+I*F,r[7]=y*L+w*R+b*O+I*X,r[11]=y*E+w*z+b*C+I*K,r[15]=y*_+w*D+b*U+I*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+e*c*f-e*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,w=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,b=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,I=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,A=e*y+n*w+i*b+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/A;return t[0]=y*L,t[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*p-n*d*p)*L,t[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*p+n*c*p)*L,t[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*L,t[4]=w*L,t[5]=(h*g*r-m*d*r+m*i*f-e*g*f-h*i*p+e*d*p)*L,t[6]=(m*c*r-o*g*r-m*i*l+e*g*l+o*i*p-e*c*p)*L,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*f+e*c*f)*L,t[8]=b*L,t[9]=(m*u*r-h*x*r-m*n*f+e*x*f+h*n*p-e*u*p)*L,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*L,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*L,t[12]=I*L,t[13]=(h*x*i-m*u*i+m*n*d-e*x*d-h*n*g+e*u*g)*L,t[14]=(m*a*i-o*x*i-m*n*c+e*x*c+o*n*g-e*a*g)*L,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*L,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=c*l,w=c*h,b=c*u,I=n.x,A=n.y,L=n.z;return i[0]=(1-(x+p))*I,i[1]=(f+b)*I,i[2]=(m-w)*I,i[3]=0,i[4]=(f-b)*A,i[5]=(1-(d+p))*A,i[6]=(g+y)*A,i[7]=0,i[8]=(m+w)*L,i[9]=(g-y)*L,i[10]=(1-(d+x))*L,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ns.set(i[0],i[1],i[2]).length(),o=Ns.set(i[4],i[5],i[6]).length(),a=Ns.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Nn.copy(this);let l=1/r,h=1/o,u=1/a;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,e.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=fi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,m;if(a===fi)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===jo)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=fi){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*l,f=(n+i)*h,m,x;if(a===fi)m=(o+r)*u,x=-2*u;else if(a===jo)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ns=new Y,Nn=new ke,em=new Y(0,0,0),nm=new Y(1,1,1),Fi=new Y,xo=new Y,bn=new Y,fu=new ke,pu=new Fn,Cn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pu.setFromEuler(this),this.setFromQuaternion(pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},im=0,mu=new Y,Ds=new Fn,ri=new ke,yo=new Y,Ar=new Y,sm=new Y,rm=new Fn,gu=new Y(1,0,0),xu=new Y(0,1,0),yu=new Y(0,0,1),vu={type:"added"},om={type:"removed"},Bs={type:"childadded",child:null},dc={type:"childremoved",child:null},en=class s extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new Y,e=new Cn,n=new Fn,i=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ke},normalMatrix:{value:new de}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(gu,t)}rotateY(t){return this.rotateOnAxis(xu,t)}rotateZ(t){return this.rotateOnAxis(yu,t)}translateOnAxis(t,e){return mu.copy(t).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gu,t)}translateY(t){return this.translateOnAxis(xu,t)}translateZ(t){return this.translateOnAxis(yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yo.copy(t):yo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Ar,yo,this.up):ri.lookAt(yo,Ar,this.up),this.quaternion.setFromRotationMatrix(ri),i&&(ri.extractRotation(i.matrixWorld),Ds.setFromRotationMatrix(ri),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(om),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};en.DEFAULT_UP=new Y(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new Y,oi=new Y,fc=new Y,ai=new Y,Fs=new Y,Us=new Y,_u=new Y,pc=new Y,mc=new Y,gc=new Y,xc=new Ge,yc=new Ge,vc=new Ge,hi=class s{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Dn.subVectors(t,e),i.cross(Dn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Dn.subVectors(i,e),oi.subVectors(n,e),fc.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(oi),c=Dn.dot(fc),l=oi.dot(oi),h=oi.dot(fc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ai.x),c.addScaledVector(o,ai.y),c.addScaledVector(a,ai.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return xc.setScalar(0),yc.setScalar(0),vc.setScalar(0),xc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(xc,r.x),o.addScaledVector(yc,r.y),o.addScaledVector(vc,r.z),o}static isFrontFacing(t,e,n,i){return Dn.subVectors(n,e),oi.subVectors(t,e),Dn.cross(oi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Dn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Fs.subVectors(i,n),Us.subVectors(r,n),pc.subVectors(t,n);let c=Fs.dot(pc),l=Us.dot(pc);if(c<=0&&l<=0)return e.copy(n);mc.subVectors(t,i);let h=Fs.dot(mc),u=Us.dot(mc);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Fs,o);gc.subVectors(t,r);let f=Fs.dot(gc),m=Us.dot(gc);if(m>=0&&f<=m)return e.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Us,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return _u.subVectors(r,i),a=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(_u,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Fs,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},vo={h:0,s:0,l:0};function _c(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ve.workingColorSpace){if(t=Yp(t,1),e=pn(e,0,1),n=pn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_c(o,r,t+1/3),this.g=_c(o,r,t),this.b=_c(o,r,t-1/3)}return ve.toWorkingColorSpace(this,i),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=Md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ve.fromWorkingColorSpace(cn.copy(this),t),Math.round(pn(cn.r*255,0,255))*65536+Math.round(pn(cn.g*255,0,255))*256+Math.round(pn(cn.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(cn.copy(this),e);let n=cn.r,i=cn.g,r=cn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Ie){ve.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,i=cn.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(vo);let n=ic(Ui.h,vo.h,e),i=ic(Ui.s,vo.s,e),r=ic(Ui.l,vo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Qt;Qt.NAMES=Md;var am=0,Zn=class extends Wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Vi(),this.name="",this.blending=Ys,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Bc,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dc&&(n.blendSrc=this.blendSrc),this.blendDst!==Bc&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ve=class extends Zn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new Y,_o=new re,$e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vl&&(t.usage=this.usage),t}};var ea=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var na=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Te=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},cm=0,Tn=new ke,bc=new en,zs=new Y,Mn=new ls,Cr=new ls,tn=new Y,qe=class s extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bd(t)?na:ea)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Te(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Mn.min,Cr.min),Mn.expandByPoint(tn),tn.addVectors(Mn.max,Cr.max),Mn.expandByPoint(tn)):(Mn.expandByPoint(Cr.min),Mn.expandByPoint(Cr.max))}Mn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(zs.fromBufferAttribute(t,l),tn.add(zs)),i=Math.max(i,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new Y,c[E]=new Y;let l=new Y,h=new Y,u=new Y,d=new re,f=new re,m=new re,x=new Y,g=new Y;function p(E,_,v){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,v),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(R),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),a[E].add(x),a[_].add(x),a[v].add(x),c[E].add(g),c[_].add(g),c[v].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,_=y.length;E<_;++E){let v=y[E],R=v.start,z=v.count;for(let D=R,N=R+z;D<N;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let w=new Y,b=new Y,I=new Y,A=new Y;function L(E){I.fromBufferAttribute(i,E),A.copy(I);let _=a[E];w.copy(_),w.sub(I.multiplyScalar(I.dot(_))).normalize(),b.crossVectors(A,_);let R=b.dot(c[E])<0?-1:1;o.setXYZW(E,w.x,w.y,w.z,R)}for(let E=0,_=y.length;E<_;++E){let v=y[E],R=v.start,z=v.count;for(let D=R,N=R+z;D<N;D+=3)L(t.getX(D+0)),L(t.getX(D+1)),L(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new Y,r=new Y,o=new Y,a=new Y,c=new Y,l=new Y,h=new Y,u=new Y;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new $e(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bu=new ke,ts=new Ur,bo=new hs,Mu=new Y,Mo=new Y,wo=new Y,So=new Y,Mc=new Y,Eo=new Y,wu=new Y,To=new Y,ie=class extends en{constructor(t=new qe,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Eo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Mc.fromBufferAttribute(u,t),o?Eo.addScaledVector(Mc,h):Eo.addScaledVector(Mc.sub(e),h))}e.add(Eo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(bo.containsPoint(ts.origin)===!1&&(ts.intersectSphere(bo,Mu)===null||ts.origin.distanceToSquared(Mu)>(t.far-t.near)**2))&&(bu.copy(r).invert(),ts.copy(t.ray).applyMatrix4(bu),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),w=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,I=w;b<I;b+=3){let A=a.getX(b),L=a.getX(b+1),E=a.getX(b+2);i=Ao(this,p,t,n,l,h,u,A,L,E),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),w=a.getX(g+1),b=a.getX(g+2);i=Ao(this,o,t,n,l,h,u,y,w,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),w=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,I=w;b<I;b+=3){let A=b,L=b+1,E=b+2;i=Ao(this,p,t,n,l,h,u,A,L,E),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,w=g+1,b=g+2;i=Ao(this,o,t,n,l,h,u,y,w,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function lm(s,t,e,n,i,r,o,a){let c;if(t.side===yn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Gi,a),c===null)return null;To.copy(a),To.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(To);return l<e.near||l>e.far?null:{distance:l,point:To.clone(),object:s}}function Ao(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Mo),s.getVertexPosition(c,wo),s.getVertexPosition(l,So);let h=lm(s,t,e,n,Mo,wo,So,wu);if(h){let u=new Y;hi.getBarycoord(wu,Mo,wo,So,u),i&&(h.uv=hi.getInterpolatedAttribute(i,a,c,l,u,new re)),r&&(h.uv1=hi.getInterpolatedAttribute(r,a,c,l,u,new re)),o&&(h.normal=hi.getInterpolatedAttribute(o,a,c,l,u,new Y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new Y,materialIndex:0};hi.getNormal(Mo,wo,So,d.normal),h.face=d,h.barycoord=u}return h}var ln=class s extends qe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(u,2));function m(x,g,p,y,w,b,I,A,L,E,_){let v=b/L,R=I/E,z=b/2,D=I/2,N=A/2,O=L+1,C=E+1,U=0,F=0,X=new Y;for(let K=0;K<C;K++){let at=K*R-D;for(let rt=0;rt<O;rt++){let wt=rt*v-z;X[x]=wt*y,X[g]=at*w,X[p]=N,l.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[p]=A>0?1:-1,h.push(X.x,X.y,X.z),u.push(rt/L),u.push(1-K/E),U+=1}}for(let K=0;K<E;K++)for(let at=0;at<L;at++){let rt=d+at+O*K,wt=d+at+O*(K+1),G=d+(at+1)+O*(K+1),ht=d+(at+1)+O*K;c.push(rt,wt,ht),c.push(wt,G,ht),F+=6}a.addGroup(f,F,_),f+=F,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function nr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function fn(s){let t={};for(let e=0;e<s.length;e++){let n=nr(s[e]);for(let i in n)t[i]=n[i]}return t}function hm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function wd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var um={clone:nr,merge:fn},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends Zn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ia=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new Y,Su=new re,Eu=new re,rn=class extends ia{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _l*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,Su,Eu),e.subVectors(Eu,Su)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($o*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ks=-90,Os=1,Sl=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new rn(ks,Os,t,e);i.layers=this.layers,this.add(i);let r=new rn(ks,Os,t,e);r.layers=this.layers,this.add(r);let o=new rn(ks,Os,t,e);o.layers=this.layers,this.add(o);let a=new rn(ks,Os,t,e);a.layers=this.layers,this.add(a);let c=new rn(ks,Os,t,e);c.layers=this.layers,this.add(c);let l=new rn(ks,Os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},sa=class extends wn{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ks,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},El=class extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new sa(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ln(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Oi});r.uniforms.tEquirect.value=e;let o=new ie(i,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=Yn),new Sl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},wc=new Y,pm=new Y,mm=new de,li=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=wc.subVectors(n,e).cross(pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mm.getNormalMatrix(t),i=this.coplanarPoint(wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new hs,Co=new Y,zr=class{constructor(t=new li,e=new li,n=new li,i=new li,r=new li,o=new li){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],x=i[10],g=i[11],p=i[12],y=i[13],w=i[14],b=i[15];if(n[0].setComponents(c-r,d-l,g-f,b-p).normalize(),n[1].setComponents(c+r,d+l,g+f,b+p).normalize(),n[2].setComponents(c+o,d+h,g+m,b+y).normalize(),n[3].setComponents(c-o,d-h,g-m,b-y).normalize(),n[4].setComponents(c-a,d-u,g-x,b-w).normalize(),e===fi)n[5].setComponents(c+a,d+u,g+x,b+w).normalize();else if(e===jo)n[5].setComponents(a,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Co.x=i.normal.x>0?t.max.x:t.min.x,Co.y=i.normal.y>0?t.max.y:t.min.y,Co.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Sd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function gm(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var xi=class s extends qe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*d-o;for(let w=0;w<l;w++){let b=w*u-r;m.push(b,-y,0),x.push(0,0,1),g.push(w/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let w=y+l*p,b=y+l*(p+1),I=y+1+l*(p+1),A=y+1+l*p;f.push(w,b,A),f.push(b,I,A)}this.setIndex(f),this.setAttribute("position",new Te(m,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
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
#endif`,Sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Im=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,Hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",$m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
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
#endif`,m0=`struct PhysicalMaterial {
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
}`,g0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Sg=`#define DISTANCE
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
}`,Eg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Ng=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Bg=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,kg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Vg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:xm,alphahash_pars_fragment:ym,alphamap_fragment:vm,alphamap_pars_fragment:_m,alphatest_fragment:bm,alphatest_pars_fragment:Mm,aomap_fragment:wm,aomap_pars_fragment:Sm,batching_pars_vertex:Em,batching_vertex:Tm,begin_vertex:Am,beginnormal_vertex:Cm,bsdfs:Rm,iridescence_fragment:Im,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Nm,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Bm,color_fragment:Fm,color_pars_fragment:Um,color_pars_vertex:zm,color_vertex:km,common:Om,cube_uv_reflection_fragment:Hm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Gm,displacementmap_vertex:Wm,emissivemap_fragment:qm,emissivemap_pars_fragment:Xm,colorspace_fragment:Ym,colorspace_pars_fragment:$m,envmap_fragment:Zm,envmap_common_pars_fragment:jm,envmap_pars_fragment:Jm,envmap_pars_vertex:Km,envmap_physical_pars_fragment:l0,envmap_vertex:Qm,fog_vertex:t0,fog_pars_vertex:e0,fog_fragment:n0,fog_pars_fragment:i0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:r0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:a0,lights_pars_begin:c0,lights_toon_fragment:h0,lights_toon_pars_fragment:u0,lights_phong_fragment:d0,lights_phong_pars_fragment:f0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:x0,lights_fragment_end:y0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:M0,map_fragment:w0,map_pars_fragment:S0,map_particle_fragment:E0,map_particle_pars_fragment:T0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:C0,morphinstance_vertex:R0,morphcolor_vertex:I0,morphnormal_vertex:P0,morphtarget_pars_vertex:L0,morphtarget_vertex:N0,normal_fragment_begin:D0,normal_fragment_maps:B0,normal_pars_fragment:F0,normal_pars_vertex:U0,normal_vertex:z0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:H0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:G0,opaque_fragment:W0,packing:q0,premultiplied_alpha_fragment:X0,project_vertex:Y0,dithering_fragment:$0,dithering_pars_fragment:Z0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:Q0,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:cg,tonemapping_pars_fragment:lg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:dg,uv_pars_vertex:fg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:xg,backgroundCube_vert:yg,backgroundCube_frag:vg,cube_vert:_g,cube_frag:bg,depth_vert:Mg,depth_frag:wg,distanceRGBA_vert:Sg,distanceRGBA_frag:Eg,equirect_vert:Tg,equirect_frag:Ag,linedashed_vert:Cg,linedashed_frag:Rg,meshbasic_vert:Ig,meshbasic_frag:Pg,meshlambert_vert:Lg,meshlambert_frag:Ng,meshmatcap_vert:Dg,meshmatcap_frag:Bg,meshnormal_vert:Fg,meshnormal_frag:Ug,meshphong_vert:zg,meshphong_frag:kg,meshphysical_vert:Og,meshphysical_frag:Hg,meshtoon_vert:Vg,meshtoon_frag:Gg,points_vert:Wg,points_frag:qg,shadow_vert:Xg,shadow_frag:Yg,sprite_vert:$g,sprite_frag:Zg},Lt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},qn={basic:{uniforms:fn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:fn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:fn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:fn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:fn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:fn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:fn([Lt.points,Lt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:fn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:fn([Lt.common,Lt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:fn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:fn([Lt.sprite,Lt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:fn([Lt.common,Lt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:fn([Lt.lights,Lt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};qn.physical={uniforms:fn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Ro={r:0,b:0,g:0},ns=new Cn,jg=new ke;function Jg(s,t,e,n,i,r,o){let a=new Qt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(y){let w=y.isScene===!0?y.background:null;return w&&w.isTexture&&(w=(y.backgroundBlurriness>0?e:t).get(w)),w}function x(y){let w=!1,b=m(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),w=!0);let I=s.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,w){let b=m(w);b&&(b.isCubeTexture||b.mapping===ya)?(h===void 0&&(h=new ie(new ln(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:nr(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ns.copy(w.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jg.makeRotationFromEuler(ns)),h.material.toneMapped=ve.getTransfer(b.colorSpace)!==Ce,(u!==b||d!==b.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ie(new xi(2,2),new jn({name:"BackgroundMaterial",uniforms:nr(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ve.getTransfer(b.colorSpace)!==Ce,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,w){y.getRGB(Ro,wd(s)),n.buffers.color.setClear(Ro.r,Ro.g,Ro.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),c=w,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g}}function Kg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(v,R,z,D,N){let O=!1,C=u(D,z,R);r!==C&&(r=C,l(r.object)),O=f(v,D,z,N),O&&m(v,D,z,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,b(v,R,z,D),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,R,z){let D=z.wireframe===!0,N=n[v.id];N===void 0&&(N={},n[v.id]=N);let O=N[R.id];O===void 0&&(O={},N[R.id]=O);let C=O[D];return C===void 0&&(C=d(c()),O[D]=C),C}function d(v){let R=[],z=[],D=[];for(let N=0;N<e;N++)R[N]=0,z[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:D,object:v,attributes:{},index:null}}function f(v,R,z,D){let N=r.attributes,O=R.attributes,C=0,U=z.getAttributes();for(let F in U)if(U[F].location>=0){let K=N[F],at=O[F];if(at===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),K===void 0||K.attribute!==at||at&&K.data!==at.data)return!0;C++}return r.attributesNum!==C||r.index!==D}function m(v,R,z,D){let N={},O=R.attributes,C=0,U=z.getAttributes();for(let F in U)if(U[F].location>=0){let K=O[F];K===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(K=v.instanceColor));let at={};at.attribute=K,K&&K.data&&(at.data=K.data),N[F]=at,C++}r.attributes=N,r.attributesNum=C,r.index=D}function x(){let v=r.newAttributes;for(let R=0,z=v.length;R<z;R++)v[R]=0}function g(v){p(v,0)}function p(v,R){let z=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;z[v]=1,D[v]===0&&(s.enableVertexAttribArray(v),D[v]=1),N[v]!==R&&(s.vertexAttribDivisor(v,R),N[v]=R)}function y(){let v=r.newAttributes,R=r.enabledAttributes;for(let z=0,D=R.length;z<D;z++)R[z]!==v[z]&&(s.disableVertexAttribArray(z),R[z]=0)}function w(v,R,z,D,N,O,C){C===!0?s.vertexAttribIPointer(v,R,z,N,O):s.vertexAttribPointer(v,R,z,D,N,O)}function b(v,R,z,D){x();let N=D.attributes,O=z.getAttributes(),C=R.defaultAttributeValues;for(let U in O){let F=O[U];if(F.location>=0){let X=N[U];if(X===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(X=v.instanceColor)),X!==void 0){let K=X.normalized,at=X.itemSize,rt=t.get(X);if(rt===void 0)continue;let wt=rt.buffer,G=rt.type,ht=rt.bytesPerElement,yt=G===s.INT||G===s.UNSIGNED_INT||X.gpuType===Ql;if(X.isInterleavedBufferAttribute){let xt=X.data,zt=xt.stride,Ft=X.offset;if(xt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<F.locationSize;Ct++)p(F.location+Ct,xt.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ct=0;Ct<F.locationSize;Ct++)g(F.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,wt);for(let Ct=0;Ct<F.locationSize;Ct++)w(F.location+Ct,at/F.locationSize,G,K,zt*ht,(Ft+at/F.locationSize*Ct)*ht,yt)}else{if(X.isInstancedBufferAttribute){for(let xt=0;xt<F.locationSize;xt++)p(F.location+xt,X.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let xt=0;xt<F.locationSize;xt++)g(F.location+xt);s.bindBuffer(s.ARRAY_BUFFER,wt);for(let xt=0;xt<F.locationSize;xt++)w(F.location+xt,at/F.locationSize,G,K,at*ht,at/F.locationSize*xt*ht,yt)}}else if(C!==void 0){let K=C[U];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(F.location,K);break;case 3:s.vertexAttrib3fv(F.location,K);break;case 4:s.vertexAttrib4fv(F.location,K);break;default:s.vertexAttrib1fv(F.location,K)}}}}y()}function I(){E();for(let v in n){let R=n[v];for(let z in R){let D=R[z];for(let N in D)h(D[N].object),delete D[N];delete R[z]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let z in R){let D=R[z];for(let N in D)h(D[N].object),delete D[N];delete R[z]}delete n[v.id]}function L(v){for(let R in n){let z=n[R];if(z[v.id]===void 0)continue;let D=z[v.id];for(let N in D)h(D[N].object),delete D[N];delete z[v.id]}}function E(){_(),o=!0,r!==i&&(r=i,l(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:_,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Qg(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function tx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(L){return!(L!==Bn&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let E=L===Gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==mi&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==di&&!E)}function c(L){if(L==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:I,maxSamples:A}}function ex(s){let t=this,e=null,n=0,i=!1,r=!1,o=new li,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,w=y*4,b=p.clippingState||null;c.value=b,b=h(m,d,w,f);for(let I=0;I!==w;++I)b[I]=e[I];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,b=f;w!==x;++w,b+=4)o.copy(u[w]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function nx(s){let t=new WeakMap;function e(o,a){return a===Gc?o.mapping=Ks:a===Wc&&(o.mapping=Qs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gc||a===Wc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new El(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ra=class extends ia{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xs=4,Tu=[.125,.215,.35,.446,.526,.582],os=20,Sc=new ra,Au=new Qt,Ec=null,Tc=0,Ac=0,Cc=!1,ss=(1+Math.sqrt(5))/2,Hs=1/ss,Cu=[new Y(-ss,Hs,0),new Y(ss,Hs,0),new Y(-Hs,0,ss),new Y(Hs,0,ss),new Y(0,ss,-Hs),new Y(0,ss,Hs),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],oa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ec=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ec,Tc,Ac),this._renderer.xr.enabled=Cc,t.scissorTest=!1,Io(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ec=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:Gr,format:Bn,colorSpace:lr,depthBuffer:!1},i=Ru(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ru(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ix(r)),this._blurMaterial=sx(r,t,e)}return i}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,Sc)}_sceneToCubeUV(t,e,n,i){let a=new rn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Au),h.toneMapping=Hi,h.autoClear=!1;let f=new Ve({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),m=new ie(new ln,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Au),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let w=this._cubeSize;Io(i,y*w,p>2?w:0,w,w),h.setRenderTarget(i),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ks||t.mapping===Qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Io(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Sc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cu[(i-r-1)%Cu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ie(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*os-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):os;g>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${os}`);let p=[],y=0;for(let L=0;L<os;++L){let E=L/x,_=Math.exp(-E*E/2);p.push(_),L===0?y+=_:L<g&&(y+=2*_)}for(let L=0;L<p.length;L++)p[L]=p[L]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=m,d.mipInt.value=w-n;let b=this._sizeLods[i],I=3*b*(i>w-Xs?i-w+Xs:0),A=4*(this._cubeSize-b);Io(e,I,A,3*b,2*b),c.setRenderTarget(e),c.render(u,Sc)}};function ix(s){let t=[],e=[],n=[],i=s,r=s-Xs+1+Tu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Xs?c=Tu[o-s+Xs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),w=new Float32Array(g*m*f),b=new Float32Array(p*m*f);for(let A=0;A<f;A++){let L=A%3*2/3-1,E=A>2?0:-1,_=[L,E,0,L+2/3,E,0,L+2/3,E+1,0,L,E,0,L+2/3,E+1,0,L,E+1,0];y.set(_,x*m*A),w.set(d,g*m*A);let v=[A,A,A,A,A,A];b.set(v,p*m*A)}let I=new qe;I.setAttribute("position",new $e(y,x)),I.setAttribute("uv",new $e(w,g)),I.setAttribute("faceIndex",new $e(b,p)),t.push(I),i>Xs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ru(s,t,e){let n=new gi(s,t,e);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Io(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function sx(s,t,e){let n=new Float32Array(os),i=new Y(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:rh(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Iu(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Pu(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function rh(){return`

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
	`}function rx(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Gc||c===Wc,h=c===Ks||c===Qs;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new oa(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new oa(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ox(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Nr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ax(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)t.update(d[m],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],s.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let w=0,b=y.length;w<b;w+=3){let I=y[w+0],A=y[w+1],L=y[w+2];d.push(I,A,A,L,L,I)}}else if(m!==void 0){let y=m.array;x=m.version;for(let w=0,b=y.length/3-1;w<b;w+=3){let I=w+0,A=w+1,L=w+2;d.push(I,A,A,L,L,I)}}else return;let g=new(bd(d)?na:ea)(d,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function cx(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function lx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function hx(s,t,e){let n=new WeakMap,i=new Ge;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let _=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let b=a.attributes.position.count*w,I=1;b>t.maxTextureSize&&(I=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*I*4*u),L=new Qo(A,b,I,u);L.type=di,L.needsUpdate=!0;let E=w*4;for(let v=0;v<u;v++){let R=g[v],z=p[v],D=y[v],N=b*I*4*v;for(let O=0;O<R.count;O++){let C=O*E;f===!0&&(i.fromBufferAttribute(R,O),A[N+C+0]=i.x,A[N+C+1]=i.y,A[N+C+2]=i.z,A[N+C+3]=0),m===!0&&(i.fromBufferAttribute(z,O),A[N+C+4]=i.x,A[N+C+5]=i.y,A[N+C+6]=i.z,A[N+C+7]=0),x===!0&&(i.fromBufferAttribute(D,O),A[N+C+8]=i.x,A[N+C+9]=i.y,A[N+C+10]=i.z,A[N+C+11]=D.itemSize===4?i.w:1)}}d={count:u,texture:L,size:new re(b,I)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function ux(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var aa=class extends wn{constructor(t,e,n,i,r,o,a,c,l,h=$s){if(h!==$s&&h!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$s&&(n=cs),n===void 0&&h===er&&(n=tr),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:An,this.minFilter=c!==void 0?c:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ed=new wn,Lu=new aa(1,1),Td=new Qo,Ad=new wl,Cd=new sa,Nu=[],Du=[],Bu=new Float32Array(16),Fu=new Float32Array(9),Uu=new Float32Array(4);function hr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Nu[i];if(r===void 0&&(r=new Float32Array(i),Nu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function je(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function _a(s,t){let e=Du[t];e===void 0&&(e=new Int32Array(t),Du[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function dx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function fx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2fv(this.addr,t),je(e,t)}}function px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;s.uniform3fv(this.addr,t),je(e,t)}}function mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4fv(this.addr,t),je(e,t)}}function gx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,n))return;Uu.set(n),s.uniformMatrix2fv(this.addr,!1,Uu),je(e,n)}}function xx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,n))return;Fu.set(n),s.uniformMatrix3fv(this.addr,!1,Fu),je(e,n)}}function yx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,n))return;Bu.set(n),s.uniformMatrix4fv(this.addr,!1,Bu),je(e,n)}}function vx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function _x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2iv(this.addr,t),je(e,t)}}function bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3iv(this.addr,t),je(e,t)}}function Mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4iv(this.addr,t),je(e,t)}}function wx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Sx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2uiv(this.addr,t),je(e,t)}}function Ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3uiv(this.addr,t),je(e,t)}}function Tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4uiv(this.addr,t),je(e,t)}}function Ax(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Lu.compareFunction=_d,r=Lu):r=Ed,e.setTexture2D(t||r,i)}function Cx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ad,i)}function Rx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Cd,i)}function Ix(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Td,i)}function Px(s){switch(s){case 5126:return dx;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return yx;case 5124:case 35670:return vx;case 35667:case 35671:return _x;case 35668:case 35672:return bx;case 35669:case 35673:return Mx;case 5125:return wx;case 36294:return Sx;case 36295:return Ex;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Ix}}function Lx(s,t){s.uniform1fv(this.addr,t)}function Nx(s,t){let e=hr(t,this.size,2);s.uniform2fv(this.addr,e)}function Dx(s,t){let e=hr(t,this.size,3);s.uniform3fv(this.addr,e)}function Bx(s,t){let e=hr(t,this.size,4);s.uniform4fv(this.addr,e)}function Fx(s,t){let e=hr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ux(s,t){let e=hr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function zx(s,t){let e=hr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function kx(s,t){s.uniform1iv(this.addr,t)}function Ox(s,t){s.uniform2iv(this.addr,t)}function Hx(s,t){s.uniform3iv(this.addr,t)}function Vx(s,t){s.uniform4iv(this.addr,t)}function Gx(s,t){s.uniform1uiv(this.addr,t)}function Wx(s,t){s.uniform2uiv(this.addr,t)}function qx(s,t){s.uniform3uiv(this.addr,t)}function Xx(s,t){s.uniform4uiv(this.addr,t)}function Yx(s,t,e){let n=this.cache,i=t.length,r=_a(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Ed,r[o])}function $x(s,t,e){let n=this.cache,i=t.length,r=_a(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ad,r[o])}function Zx(s,t,e){let n=this.cache,i=t.length,r=_a(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Cd,r[o])}function jx(s,t,e){let n=this.cache,i=t.length,r=_a(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Td,r[o])}function Jx(s){switch(s){case 5126:return Lx;case 35664:return Nx;case 35665:return Dx;case 35666:return Bx;case 35674:return Fx;case 35675:return Ux;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Ox;case 35668:case 35672:return Hx;case 35669:case 35673:return Vx;case 5125:return Gx;case 36294:return Wx;case 36295:return qx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return jx}}var Tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Px(e.type)}},Al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jx(e.type)}},Cl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function zu(s,t){s.seq.push(t),s.map[t.id]=t}function Kx(s,t,e){let n=s.name,i=n.length;for(Rc.lastIndex=0;;){let r=Rc.exec(n),o=Rc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){zu(e,l===void 0?new Tl(a,s,t):new Al(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Cl(a),zu(e,u)),e=u}}}var js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Kx(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function ku(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Qx=37297,ty=0;function ey(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ou=new de;function ny(s){ve._getMatrix(Ou,ve.workingColorSpace,s);let t=`mat3( ${Ou.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(s)){case va:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Hu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+ey(s.getShaderSource(t),o)}else return i}function iy(s,t){let e=ny(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function sy(s,t){let e;switch(t){case Ip:e="Linear";break;case Pp:e="Reinhard";break;case Lp:e="Cineon";break;case Vr:e="ACESFilmic";break;case Dp:e="AgX";break;case Bp:e="Neutral";break;case Np:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Po=new Y;function ry(){ve.getLuminanceCoefficients(Po);let s=Po.x.toFixed(4),t=Po.y.toFixed(4),e=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function ay(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cy(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Dr(s){return s!==""}function Vu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rl(s){return s.replace(ly,uy)}var hy=new Map;function uy(s,t){let e=fe[t];if(e===void 0){let n=hy.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rl(e)}var dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(s){return s.replace(dy,fy)}function fy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function qu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function py(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===od?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===lp?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function my(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ks:case Qs:t="ENVMAP_TYPE_CUBE";break;case ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gy(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Qs:t="ENVMAP_MODE_REFRACTION";break}return t}function xy(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ad:t="ENVMAP_BLENDING_MULTIPLY";break;case Cp:t="ENVMAP_BLENDING_MIX";break;case Rp:t="ENVMAP_BLENDING_ADD";break}return t}function yy(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function vy(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=py(e),l=my(e),h=gy(e),u=xy(e),d=yy(e),f=oy(e),m=ay(r),x=i.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Dr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(g=[qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?fe.tonemapping_pars_fragment:"",e.toneMapping!==Hi?sy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,iy("linearToOutputTexel",e.outputColorSpace),ry(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),o=Rl(o),o=Vu(o,e),o=Gu(o,e),a=Rl(a),a=Vu(a,e),a=Gu(a,e),o=Wu(o),a=Wu(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=y+g+o,b=y+p+a,I=ku(i,i.VERTEX_SHADER,w),A=ku(i,i.FRAGMENT_SHADER,b);i.attachShader(x,I),i.attachShader(x,A),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function L(R){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(x).trim(),D=i.getShaderInfoLog(I).trim(),N=i.getShaderInfoLog(A).trim(),O=!0,C=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,I,A);else{let U=Hu(i,I,"vertex"),F=Hu(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+U+`
`+F)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(D===""||N==="")&&(C=!1);C&&(R.diagnostics={runnable:O,programLog:z,vertexShader:{log:D,prefix:g},fragmentShader:{log:N,prefix:p}})}i.deleteShader(I),i.deleteShader(A),E=new js(i,x),_=cy(i,x)}let E;this.getUniforms=function(){return E===void 0&&L(this),E};let _;this.getAttributes=function(){return _===void 0&&L(this),_};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(x,Qx)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ty++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=A,this}var _y=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pl(t),e.set(t,n)),n}},Pl=class{constructor(t){this.id=_y++,this.code=t,this.usedTimes=0}};function by(s,t,e,n,i,r,o){let a=new ta,c=new Il,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,v,R,z,D){let N=z.fog,O=D.geometry,C=_.isMeshStandardMaterial?z.environment:null,U=(_.isMeshStandardMaterial?e:t).get(_.envMap||C),F=U&&U.mapping===ya?U.image.height:null,X=m[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,at=K!==void 0?K.length:0,rt=0;O.morphAttributes.position!==void 0&&(rt=1),O.morphAttributes.normal!==void 0&&(rt=2),O.morphAttributes.color!==void 0&&(rt=3);let wt,G,ht,yt;if(X){let P=qn[X];wt=P.vertexShader,G=P.fragmentShader}else wt=_.vertexShader,G=_.fragmentShader,c.update(_),ht=c.getVertexShaderID(_),yt=c.getFragmentShaderID(_);let xt=s.getRenderTarget(),zt=s.state.buffers.depth.getReversed(),Ft=D.isInstancedMesh===!0,Ct=D.isBatchedMesh===!0,Yt=!!_.map,ee=!!_.matcap,ge=!!U,W=!!_.aoMap,Pe=!!_.lightMap,ce=!!_.bumpMap,Gt=!!_.normalMap,Jt=!!_.displacementMap,le=!!_.emissiveMap,Rt=!!_.metalnessMap,B=!!_.roughnessMap,S=_.anisotropy>0,j=_.clearcoat>0,ft=_.dispersion>0,mt=_.iridescence>0,dt=_.sheen>0,kt=_.transmission>0,bt=S&&!!_.anisotropyMap,V=j&&!!_.clearcoatMap,tt=j&&!!_.clearcoatNormalMap,nt=j&&!!_.clearcoatRoughnessMap,J=mt&&!!_.iridescenceMap,ct=mt&&!!_.iridescenceThicknessMap,St=dt&&!!_.sheenColorMap,gt=dt&&!!_.sheenRoughnessMap,Wt=!!_.specularMap,qt=!!_.specularColorMap,ne=!!_.specularIntensityMap,k=kt&&!!_.transmissionMap,pt=kt&&!!_.thicknessMap,Z=!!_.gradientMap,lt=!!_.alphaMap,_t=_.alphaTest>0,Et=!!_.alphaHash,Xt=!!_.extensions,xe=Hi;_.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(xe=s.toneMapping);let we={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:wt,fragmentShader:G,defines:_.defines,customVertexShaderID:ht,customFragmentShaderID:yt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Ct,batchingColor:Ct&&D._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&D.instanceColor!==null,instancingMorph:Ft&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:xt===null?s.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:lr,alphaToCoverage:!!_.alphaToCoverage,map:Yt,matcap:ee,envMap:ge,envMapMode:ge&&U.mapping,envMapCubeUVHeight:F,aoMap:W,lightMap:Pe,bumpMap:ce,normalMap:Gt,displacementMap:d&&Jt,emissiveMap:le,normalMapObjectSpace:Gt&&_.normalMapType===kp,normalMapTangentSpace:Gt&&_.normalMapType===vd,metalnessMap:Rt,roughnessMap:B,anisotropy:S,anisotropyMap:bt,clearcoat:j,clearcoatMap:V,clearcoatNormalMap:tt,clearcoatRoughnessMap:nt,dispersion:ft,iridescence:mt,iridescenceMap:J,iridescenceThicknessMap:ct,sheen:dt,sheenColorMap:St,sheenRoughnessMap:gt,specularMap:Wt,specularColorMap:qt,specularIntensityMap:ne,transmission:kt,transmissionMap:k,thicknessMap:pt,gradientMap:Z,opaque:_.transparent===!1&&_.blending===Ys&&_.alphaToCoverage===!1,alphaMap:lt,alphaTest:_t,alphaHash:Et,combine:_.combine,mapUv:Yt&&x(_.map.channel),aoMapUv:W&&x(_.aoMap.channel),lightMapUv:Pe&&x(_.lightMap.channel),bumpMapUv:ce&&x(_.bumpMap.channel),normalMapUv:Gt&&x(_.normalMap.channel),displacementMapUv:Jt&&x(_.displacementMap.channel),emissiveMapUv:le&&x(_.emissiveMap.channel),metalnessMapUv:Rt&&x(_.metalnessMap.channel),roughnessMapUv:B&&x(_.roughnessMap.channel),anisotropyMapUv:bt&&x(_.anisotropyMap.channel),clearcoatMapUv:V&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:tt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:gt&&x(_.sheenRoughnessMap.channel),specularMapUv:Wt&&x(_.specularMap.channel),specularColorMapUv:qt&&x(_.specularColorMap.channel),specularIntensityMapUv:ne&&x(_.specularIntensityMap.channel),transmissionMapUv:k&&x(_.transmissionMap.channel),thicknessMapUv:pt&&x(_.thicknessMap.channel),alphaMapUv:lt&&x(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Gt||S),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(Yt||lt),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:zt,skinning:D.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:rt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:xe,decodeVideoTexture:Yt&&_.map.isVideoTexture===!0&&ve.getTransfer(_.map.colorSpace)===Ce,decodeVideoTextureEmissive:le&&_.emissiveMap.isVideoTexture===!0&&ve.getTransfer(_.emissiveMap.colorSpace)===Ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ze,flipSided:_.side===yn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&_.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function p(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)v.push(R),v.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(y(v,_),w(v,_),v.push(s.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function y(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function w(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function b(_){let v=m[_.type],R;if(v){let z=qn[v];R=um.clone(z.uniforms)}else R=_.uniforms;return R}function I(_,v){let R;for(let z=0,D=h.length;z<D;z++){let N=h[z];if(N.cacheKey===v){R=N,++R.usedTimes;break}}return R===void 0&&(R=new vy(s,v,_,r),h.push(R)),R}function A(_){if(--_.usedTimes===0){let v=h.indexOf(_);h[v]=h[h.length-1],h.pop(),_.destroy()}}function L(_){c.remove(_)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:I,releaseProgram:A,releaseShaderCache:L,programs:h,dispose:E}}function My(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function wy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Xu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Yu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,m,x,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||wy),n.length>1&&n.sort(d||Xu),i.length>1&&i.sort(d||Xu)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Sy(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Yu,s.set(n,[o])):i>=r.length?(o=new Yu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ey(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new Qt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return s[t.id]=e,e}}}function Ty(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Ay=0;function Cy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ry(s){let t=new Ey,e=Ty(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Y);let i=new Y,r=new ke,o=new ke;function a(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,w=0,b=0,I=0,A=0,L=0;l.sort(Cy);for(let _=0,v=l.length;_<v;_++){let R=l[_],z=R.color,D=R.intensity,N=R.distance,O=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=z.r*D,u+=z.g*D,d+=z.b*D;else if(R.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(R.sh.coefficients[C],D);L++}else if(R.isDirectionalLight){let C=t.get(R);if(C.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,F=e.get(R);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=C,f++}else if(R.isSpotLight){let C=t.get(R);C.position.setFromMatrixPosition(R.matrixWorld),C.color.copy(z).multiplyScalar(D),C.distance=N,C.coneCos=Math.cos(R.angle),C.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),C.decay=R.decay,n.spot[x]=C;let U=R.shadow;if(R.map&&(n.spotLightMap[I]=R.map,I++,U.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[x]=U.matrix,R.castShadow){let F=e.get(R);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=O,b++}x++}else if(R.isRectAreaLight){let C=t.get(R);C.color.copy(z).multiplyScalar(D),C.halfWidth.set(R.width*.5,0,0),C.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=C,g++}else if(R.isPointLight){let C=t.get(R);if(C.color.copy(R.color).multiplyScalar(R.intensity),C.distance=R.distance,C.decay=R.decay,R.castShadow){let U=R.shadow,F=e.get(R);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,F.shadowCameraNear=U.camera.near,F.shadowCameraFar=U.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=R.shadow.matrix,w++}n.point[m]=C,m++}else if(R.isHemisphereLight){let C=t.get(R);C.skyColor.copy(R.color).multiplyScalar(D),C.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=C,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==w||E.numSpotShadows!==b||E.numSpotMaps!==I||E.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+I-A,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=L,E.directionalLength=f,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=w,E.numSpotShadows=b,E.numSpotMaps=I,E.numLightProbes=L,n.version=Ay++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let w=l[p];if(w.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),u++}else if(w.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),f++}else if(w.isRectAreaLight){let b=n.rectArea[m];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function $u(s){let t=new Ry(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Iy(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new $u(s),t.set(i,[a])):r>=o.length?(a=new $u(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ll=class extends Zn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nl=class extends Zn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ly=`uniform sampler2D shadow_pass;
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
}`;function Ny(s,t,e){let n=new zr,i=new re,r=new re,o=new Ge,a=new Ll({depthPacking:zp}),c=new Nl,l={},h=e.maxTextureSize,u={[Gi]:yn,[yn]:Gi,[ze]:ze},d=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Py,fragmentShader:Ly}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new qe;m.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ie(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=od;let p=this.type;this.render=function(A,L,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let _=s.getRenderTarget(),v=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Oi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let D=p!==ci&&this.type===ci,N=p===ci&&this.type!==ci;for(let O=0,C=A.length;O<C;O++){let U=A[O],F=U.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let X=F.getFrameExtents();if(i.multiply(X),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,F.mapSize.y=r.y)),F.map===null||D===!0||N===!0){let at=this.type!==ci?{minFilter:An,magFilter:An}:{};F.map!==null&&F.map.dispose(),F.map=new gi(i.x,i.y,at),F.map.texture.name=U.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();let K=F.getViewportCount();for(let at=0;at<K;at++){let rt=F.getViewport(at);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),z.viewport(o),F.updateMatrices(U,at),n=F.getFrustum(),b(L,E,F.camera,U,this.type)}F.isPointLightShadow!==!0&&this.type===ci&&y(F,E),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(_,v,R)};function y(A,L){let E=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new gi(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(L,null,E,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(L,null,E,f,x,null)}function w(A,L,E,_){let v=null,R=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)v=R;else if(v=E.isPointLight===!0?c:a,s.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let z=v.uuid,D=L.uuid,N=l[z];N===void 0&&(N={},l[z]=N);let O=N[D];O===void 0&&(O=v.clone(),N[D]=O,L.addEventListener("dispose",I)),v=O}if(v.visible=L.visible,v.wireframe=L.wireframe,_===ci?v.side=L.shadowSide!==null?L.shadowSide:L.side:v.side=L.shadowSide!==null?L.shadowSide:u[L.side],v.alphaMap=L.alphaMap,v.alphaTest=L.alphaTest,v.map=L.map,v.clipShadows=L.clipShadows,v.clippingPlanes=L.clippingPlanes,v.clipIntersection=L.clipIntersection,v.displacementMap=L.displacementMap,v.displacementScale=L.displacementScale,v.displacementBias=L.displacementBias,v.wireframeLinewidth=L.wireframeLinewidth,v.linewidth=L.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let z=s.properties.get(v);z.light=E}return v}function b(A,L,E,_,v){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===ci)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let D=t.update(A),N=A.material;if(Array.isArray(N)){let O=D.groups;for(let C=0,U=O.length;C<U;C++){let F=O[C],X=N[F.materialIndex];if(X&&X.visible){let K=w(A,X,_,v);A.onBeforeShadow(s,A,L,E,D,K,F),s.renderBufferDirect(E,null,D,K,A,F),A.onAfterShadow(s,A,L,E,D,K,F)}}}else if(N.visible){let O=w(A,N,_,v);A.onBeforeShadow(s,A,L,E,D,O,null),s.renderBufferDirect(E,null,D,O,A,null),A.onAfterShadow(s,A,L,E,D,O,null)}}let z=A.children;for(let D=0,N=z.length;D<N;D++)b(z[D],L,E,_,v)}function I(A){A.target.removeEventListener("dispose",I);for(let E in l){let _=l[E],v=A.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var Dy={[Fc]:Uc,[zc]:Hc,[kc]:Vc,[Js]:Oc,[Uc]:Fc,[Hc]:zc,[Vc]:kc,[Oc]:Js};function By(s,t){function e(){let k=!1,pt=new Ge,Z=null,lt=new Ge(0,0,0,0);return{setMask:function(_t){Z!==_t&&!k&&(s.colorMask(_t,_t,_t,_t),Z=_t)},setLocked:function(_t){k=_t},setClear:function(_t,Et,Xt,xe,we){we===!0&&(_t*=xe,Et*=xe,Xt*=xe),pt.set(_t,Et,Xt,xe),lt.equals(pt)===!1&&(s.clearColor(_t,Et,Xt,xe),lt.copy(pt))},reset:function(){k=!1,Z=null,lt.set(-1,0,0,0)}}}function n(){let k=!1,pt=!1,Z=null,lt=null,_t=null;return{setReversed:function(Et){if(pt!==Et){let Xt=t.get("EXT_clip_control");pt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let xe=_t;_t=null,this.setClear(xe)}pt=Et},getReversed:function(){return pt},setTest:function(Et){Et?xt(s.DEPTH_TEST):zt(s.DEPTH_TEST)},setMask:function(Et){Z!==Et&&!k&&(s.depthMask(Et),Z=Et)},setFunc:function(Et){if(pt&&(Et=Dy[Et]),lt!==Et){switch(Et){case Fc:s.depthFunc(s.NEVER);break;case Uc:s.depthFunc(s.ALWAYS);break;case zc:s.depthFunc(s.LESS);break;case Js:s.depthFunc(s.LEQUAL);break;case kc:s.depthFunc(s.EQUAL);break;case Oc:s.depthFunc(s.GEQUAL);break;case Hc:s.depthFunc(s.GREATER);break;case Vc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}lt=Et}},setLocked:function(Et){k=Et},setClear:function(Et){_t!==Et&&(pt&&(Et=1-Et),s.clearDepth(Et),_t=Et)},reset:function(){k=!1,Z=null,lt=null,_t=null,pt=!1}}}function i(){let k=!1,pt=null,Z=null,lt=null,_t=null,Et=null,Xt=null,xe=null,we=null;return{setTest:function(P){k||(P?xt(s.STENCIL_TEST):zt(s.STENCIL_TEST))},setMask:function(P){pt!==P&&!k&&(s.stencilMask(P),pt=P)},setFunc:function(P,H,it){(Z!==P||lt!==H||_t!==it)&&(s.stencilFunc(P,H,it),Z=P,lt=H,_t=it)},setOp:function(P,H,it){(Et!==P||Xt!==H||xe!==it)&&(s.stencilOp(P,H,it),Et=P,Xt=H,xe=it)},setLocked:function(P){k=P},setClear:function(P){we!==P&&(s.clearStencil(P),we=P)},reset:function(){k=!1,pt=null,Z=null,lt=null,_t=null,Et=null,Xt=null,xe=null,we=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,w=null,b=null,I=null,A=null,L=new Qt(0,0,0),E=0,_=!1,v=null,R=null,z=null,D=null,N=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,U=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),C=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),C=U>=2);let X=null,K={},at=s.getParameter(s.SCISSOR_BOX),rt=s.getParameter(s.VIEWPORT),wt=new Ge().fromArray(at),G=new Ge().fromArray(rt);function ht(k,pt,Z,lt){let _t=new Uint8Array(4),Et=s.createTexture();s.bindTexture(k,Et),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<Z;Xt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(pt,0,s.RGBA,1,1,lt,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(pt+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return Et}let yt={};yt[s.TEXTURE_2D]=ht(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=ht(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=ht(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=ht(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(s.DEPTH_TEST),o.setFunc(Js),ce(!1),Gt(Kh),xt(s.CULL_FACE),W(Oi);function xt(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function zt(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Ft(k,pt){return u[k]!==pt?(s.bindFramebuffer(k,pt),u[k]=pt,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=pt),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=pt),!0):!1}function Ct(k,pt){let Z=f,lt=!1;if(k){Z=d.get(pt),Z===void 0&&(Z=[],d.set(pt,Z));let _t=k.textures;if(Z.length!==_t.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,Xt=_t.length;Et<Xt;Et++)Z[Et]=s.COLOR_ATTACHMENT0+Et;Z.length=_t.length,lt=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,lt=!0);lt&&s.drawBuffers(Z)}function Yt(k){return m!==k?(s.useProgram(k),m=k,!0):!1}let ee={[rs]:s.FUNC_ADD,[up]:s.FUNC_SUBTRACT,[dp]:s.FUNC_REVERSE_SUBTRACT};ee[fp]=s.MIN,ee[pp]=s.MAX;let ge={[mp]:s.ZERO,[gp]:s.ONE,[xp]:s.SRC_COLOR,[Dc]:s.SRC_ALPHA,[wp]:s.SRC_ALPHA_SATURATE,[bp]:s.DST_COLOR,[vp]:s.DST_ALPHA,[yp]:s.ONE_MINUS_SRC_COLOR,[Bc]:s.ONE_MINUS_SRC_ALPHA,[Mp]:s.ONE_MINUS_DST_COLOR,[_p]:s.ONE_MINUS_DST_ALPHA,[Sp]:s.CONSTANT_COLOR,[Ep]:s.ONE_MINUS_CONSTANT_COLOR,[Tp]:s.CONSTANT_ALPHA,[Ap]:s.ONE_MINUS_CONSTANT_ALPHA};function W(k,pt,Z,lt,_t,Et,Xt,xe,we,P){if(k===Oi){x===!0&&(zt(s.BLEND),x=!1);return}if(x===!1&&(xt(s.BLEND),x=!0),k!==hp){if(k!==g||P!==_){if((p!==rs||b!==rs)&&(s.blendEquation(s.FUNC_ADD),p=rs,b=rs),P)switch(k){case Ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case We:s.blendFunc(s.ONE,s.ONE);break;case Qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case We:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,w=null,I=null,A=null,L.set(0,0,0),E=0,g=k,_=P}return}_t=_t||pt,Et=Et||Z,Xt=Xt||lt,(pt!==p||_t!==b)&&(s.blendEquationSeparate(ee[pt],ee[_t]),p=pt,b=_t),(Z!==y||lt!==w||Et!==I||Xt!==A)&&(s.blendFuncSeparate(ge[Z],ge[lt],ge[Et],ge[Xt]),y=Z,w=lt,I=Et,A=Xt),(xe.equals(L)===!1||we!==E)&&(s.blendColor(xe.r,xe.g,xe.b,we),L.copy(xe),E=we),g=k,_=!1}function Pe(k,pt){k.side===ze?zt(s.CULL_FACE):xt(s.CULL_FACE);let Z=k.side===yn;pt&&(Z=!Z),ce(Z),k.blending===Ys&&k.transparent===!1?W(Oi):W(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let lt=k.stencilWrite;a.setTest(lt),lt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),le(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ce(k){v!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),v=k)}function Gt(k){k!==ap?(xt(s.CULL_FACE),k!==R&&(k===Kh?s.cullFace(s.BACK):k===cp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):zt(s.CULL_FACE),R=k}function Jt(k){k!==z&&(C&&s.lineWidth(k),z=k)}function le(k,pt,Z){k?(xt(s.POLYGON_OFFSET_FILL),(D!==pt||N!==Z)&&(s.polygonOffset(pt,Z),D=pt,N=Z)):zt(s.POLYGON_OFFSET_FILL)}function Rt(k){k?xt(s.SCISSOR_TEST):zt(s.SCISSOR_TEST)}function B(k){k===void 0&&(k=s.TEXTURE0+O-1),X!==k&&(s.activeTexture(k),X=k)}function S(k,pt,Z){Z===void 0&&(X===null?Z=s.TEXTURE0+O-1:Z=X);let lt=K[Z];lt===void 0&&(lt={type:void 0,texture:void 0},K[Z]=lt),(lt.type!==k||lt.texture!==pt)&&(X!==Z&&(s.activeTexture(Z),X=Z),s.bindTexture(k,pt||yt[k]),lt.type=k,lt.texture=pt)}function j(){let k=K[X];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ft(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(k){wt.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),wt.copy(k))}function gt(k){G.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),G.copy(k))}function Wt(k,pt){let Z=l.get(pt);Z===void 0&&(Z=new WeakMap,l.set(pt,Z));let lt=Z.get(k);lt===void 0&&(lt=s.getUniformBlockIndex(pt,k.name),Z.set(k,lt))}function qt(k,pt){let lt=l.get(pt).get(k);c.get(pt)!==lt&&(s.uniformBlockBinding(pt,lt,k.__bindingPointIndex),c.set(pt,lt))}function ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},X=null,K={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,w=null,b=null,I=null,A=null,L=new Qt(0,0,0),E=0,_=!1,v=null,R=null,z=null,D=null,N=null,wt.set(0,0,s.canvas.width,s.canvas.height),G.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:zt,bindFramebuffer:Ft,drawBuffers:Ct,useProgram:Yt,setBlending:W,setMaterial:Pe,setFlipSided:ce,setCullFace:Gt,setLineWidth:Jt,setPolygonOffset:le,setScissorTest:Rt,activeTexture:B,bindTexture:S,unbindTexture:j,compressedTexImage2D:ft,compressedTexImage3D:mt,texImage2D:J,texImage3D:ct,updateUBOMapping:Wt,uniformBlockBinding:qt,texStorage2D:tt,texStorage3D:nt,texSubImage2D:dt,texSubImage3D:kt,compressedTexSubImage2D:bt,compressedTexSubImage3D:V,scissor:St,viewport:gt,reset:ne}}function Zu(s,t,e,n){let i=Fy(n);switch(e){case dd:return s*t;case pd:return s*t;case md:return s*t*2;case gd:return s*t/i.components*i.byteLength;case nh:return s*t/i.components*i.byteLength;case xd:return s*t*2/i.components*i.byteLength;case ih:return s*t*2/i.components*i.byteLength;case fd:return s*t*3/i.components*i.byteLength;case Bn:return s*t*4/i.components*i.byteLength;case sh:return s*t*4/i.components*i.byteLength;case Go:case Wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qo:case Xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yc:case Zc:return Math.max(s,16)*Math.max(t,8)/4;case Xc:case $c:return Math.max(s,8)*Math.max(t,8)/2;case jc:case Jc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Kc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case cl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case hl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Yo:case fl:case pl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case yd:case ml:return Math.ceil(s/4)*Math.ceil(t/4)*8;case gl:case xl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fy(s){switch(s){case mi:case ld:return{byteLength:1,components:1};case Fr:case hd:case Gr:return{byteLength:2,components:1};case th:case eh:return{byteLength:2,components:4};case cs:case Ql:case di:return{byteLength:4,components:1};case ud:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Uy(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,S){return f?new OffscreenCanvas(B,S):Jo("canvas")}function x(B,S,j){let ft=1,mt=Rt(B);if((mt.width>j||mt.height>j)&&(ft=j/Math.max(mt.width,mt.height)),ft<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let dt=Math.floor(ft*mt.width),kt=Math.floor(ft*mt.height);u===void 0&&(u=m(dt,kt));let bt=S?m(dt,kt):u;return bt.width=dt,bt.height=kt,bt.getContext("2d").drawImage(B,0,0,dt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+dt+"x"+kt+")."),bt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),B;return B}function g(B){return B.generateMipmaps}function p(B){s.generateMipmap(B)}function y(B){return B.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?s.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(B,S,j,ft,mt=!1){if(B!==null){if(s[B]!==void 0)return s[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let dt=S;if(S===s.RED&&(j===s.FLOAT&&(dt=s.R32F),j===s.HALF_FLOAT&&(dt=s.R16F),j===s.UNSIGNED_BYTE&&(dt=s.R8)),S===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(dt=s.R8UI),j===s.UNSIGNED_SHORT&&(dt=s.R16UI),j===s.UNSIGNED_INT&&(dt=s.R32UI),j===s.BYTE&&(dt=s.R8I),j===s.SHORT&&(dt=s.R16I),j===s.INT&&(dt=s.R32I)),S===s.RG&&(j===s.FLOAT&&(dt=s.RG32F),j===s.HALF_FLOAT&&(dt=s.RG16F),j===s.UNSIGNED_BYTE&&(dt=s.RG8)),S===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(dt=s.RG8UI),j===s.UNSIGNED_SHORT&&(dt=s.RG16UI),j===s.UNSIGNED_INT&&(dt=s.RG32UI),j===s.BYTE&&(dt=s.RG8I),j===s.SHORT&&(dt=s.RG16I),j===s.INT&&(dt=s.RG32I)),S===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(dt=s.RGB8UI),j===s.UNSIGNED_SHORT&&(dt=s.RGB16UI),j===s.UNSIGNED_INT&&(dt=s.RGB32UI),j===s.BYTE&&(dt=s.RGB8I),j===s.SHORT&&(dt=s.RGB16I),j===s.INT&&(dt=s.RGB32I)),S===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(dt=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(dt=s.RGBA16UI),j===s.UNSIGNED_INT&&(dt=s.RGBA32UI),j===s.BYTE&&(dt=s.RGBA8I),j===s.SHORT&&(dt=s.RGBA16I),j===s.INT&&(dt=s.RGBA32I)),S===s.RGB&&j===s.UNSIGNED_INT_5_9_9_9_REV&&(dt=s.RGB9_E5),S===s.RGBA){let kt=mt?va:ve.getTransfer(ft);j===s.FLOAT&&(dt=s.RGBA32F),j===s.HALF_FLOAT&&(dt=s.RGBA16F),j===s.UNSIGNED_BYTE&&(dt=kt===Ce?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(dt=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(dt=s.RGB5_A1)}return(dt===s.R16F||dt===s.R32F||dt===s.RG16F||dt===s.RG32F||dt===s.RGBA16F||dt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function b(B,S){let j;return B?S===null||S===cs||S===tr?j=s.DEPTH24_STENCIL8:S===di?j=s.DEPTH32F_STENCIL8:S===Fr&&(j=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===cs||S===tr?j=s.DEPTH_COMPONENT24:S===di?j=s.DEPTH_COMPONENT32F:S===Fr&&(j=s.DEPTH_COMPONENT16),j}function I(B,S){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==An&&B.minFilter!==Yn?Math.log2(Math.max(S.width,S.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?S.mipmaps.length:1}function A(B){let S=B.target;S.removeEventListener("dispose",A),E(S),S.isVideoTexture&&h.delete(S)}function L(B){let S=B.target;S.removeEventListener("dispose",L),v(S)}function E(B){let S=n.get(B);if(S.__webglInit===void 0)return;let j=B.source,ft=d.get(j);if(ft){let mt=ft[S.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&_(B),Object.keys(ft).length===0&&d.delete(j)}n.remove(B)}function _(B){let S=n.get(B);s.deleteTexture(S.__webglTexture);let j=B.source,ft=d.get(j);delete ft[S.__cacheKey],o.memory.textures--}function v(B){let S=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(S.__webglFramebuffer[ft]))for(let mt=0;mt<S.__webglFramebuffer[ft].length;mt++)s.deleteFramebuffer(S.__webglFramebuffer[ft][mt]);else s.deleteFramebuffer(S.__webglFramebuffer[ft]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[ft])}else{if(Array.isArray(S.__webglFramebuffer))for(let ft=0;ft<S.__webglFramebuffer.length;ft++)s.deleteFramebuffer(S.__webglFramebuffer[ft]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ft=0;ft<S.__webglColorRenderbuffer.length;ft++)S.__webglColorRenderbuffer[ft]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[ft]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let j=B.textures;for(let ft=0,mt=j.length;ft<mt;ft++){let dt=n.get(j[ft]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(j[ft])}n.remove(B)}let R=0;function z(){R=0}function D(){let B=R;return B>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+i.maxTextures),R+=1,B}function N(B){let S=[];return S.push(B.wrapS),S.push(B.wrapT),S.push(B.wrapR||0),S.push(B.magFilter),S.push(B.minFilter),S.push(B.anisotropy),S.push(B.internalFormat),S.push(B.format),S.push(B.type),S.push(B.generateMipmaps),S.push(B.premultiplyAlpha),S.push(B.flipY),S.push(B.unpackAlignment),S.push(B.colorSpace),S.join()}function O(B,S){let j=n.get(B);if(B.isVideoTexture&&Jt(B),B.isRenderTargetTexture===!1&&B.version>0&&j.__version!==B.version){let ft=B.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(j,B,S);return}}e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+S)}function C(B,S){let j=n.get(B);if(B.version>0&&j.__version!==B.version){G(j,B,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+S)}function U(B,S){let j=n.get(B);if(B.version>0&&j.__version!==B.version){G(j,B,S);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+S)}function F(B,S){let j=n.get(B);if(B.version>0&&j.__version!==B.version){ht(j,B,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+S)}let X={[$n]:s.REPEAT,[ui]:s.CLAMP_TO_EDGE,[qc]:s.MIRRORED_REPEAT},K={[An]:s.NEAREST,[Fp]:s.NEAREST_MIPMAP_NEAREST,[ho]:s.NEAREST_MIPMAP_LINEAR,[Yn]:s.LINEAR,[ec]:s.LINEAR_MIPMAP_NEAREST,[as]:s.LINEAR_MIPMAP_LINEAR},at={[Op]:s.NEVER,[Xp]:s.ALWAYS,[Hp]:s.LESS,[_d]:s.LEQUAL,[Vp]:s.EQUAL,[qp]:s.GEQUAL,[Gp]:s.GREATER,[Wp]:s.NOTEQUAL};function rt(B,S){if(S.type===di&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Yn||S.magFilter===ec||S.magFilter===ho||S.magFilter===as||S.minFilter===Yn||S.minFilter===ec||S.minFilter===ho||S.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(B,s.TEXTURE_WRAP_S,X[S.wrapS]),s.texParameteri(B,s.TEXTURE_WRAP_T,X[S.wrapT]),(B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY)&&s.texParameteri(B,s.TEXTURE_WRAP_R,X[S.wrapR]),s.texParameteri(B,s.TEXTURE_MAG_FILTER,K[S.magFilter]),s.texParameteri(B,s.TEXTURE_MIN_FILTER,K[S.minFilter]),S.compareFunction&&(s.texParameteri(B,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(B,s.TEXTURE_COMPARE_FUNC,at[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===An||S.minFilter!==ho&&S.minFilter!==as||S.type===di&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(B,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function wt(B,S){let j=!1;B.__webglInit===void 0&&(B.__webglInit=!0,S.addEventListener("dispose",A));let ft=S.source,mt=d.get(ft);mt===void 0&&(mt={},d.set(ft,mt));let dt=N(S);if(dt!==B.__cacheKey){mt[dt]===void 0&&(mt[dt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),mt[dt].usedTimes++;let kt=mt[B.__cacheKey];kt!==void 0&&(mt[B.__cacheKey].usedTimes--,kt.usedTimes===0&&_(S)),B.__cacheKey=dt,B.__webglTexture=mt[dt].texture}return j}function G(B,S,j){let ft=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ft=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ft=s.TEXTURE_3D);let mt=wt(B,S),dt=S.source;e.bindTexture(ft,B.__webglTexture,s.TEXTURE0+j);let kt=n.get(dt);if(dt.version!==kt.__version||mt===!0){e.activeTexture(s.TEXTURE0+j);let bt=ve.getPrimaries(ve.workingColorSpace),V=S.colorSpace===ki?null:ve.getPrimaries(S.colorSpace),tt=S.colorSpace===ki||bt===V?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let nt=x(S.image,!1,i.maxTextureSize);nt=le(S,nt);let J=r.convert(S.format,S.colorSpace),ct=r.convert(S.type),St=w(S.internalFormat,J,ct,S.colorSpace,S.isVideoTexture);rt(ft,S);let gt,Wt=S.mipmaps,qt=S.isVideoTexture!==!0,ne=kt.__version===void 0||mt===!0,k=dt.dataReady,pt=I(S,nt);if(S.isDepthTexture)St=b(S.format===er,S.type),ne&&(qt?e.texStorage2D(s.TEXTURE_2D,1,St,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,St,nt.width,nt.height,0,J,ct,null));else if(S.isDataTexture)if(Wt.length>0){qt&&ne&&e.texStorage2D(s.TEXTURE_2D,pt,St,Wt[0].width,Wt[0].height);for(let Z=0,lt=Wt.length;Z<lt;Z++)gt=Wt[Z],qt?k&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,gt.width,gt.height,J,ct,gt.data):e.texImage2D(s.TEXTURE_2D,Z,St,gt.width,gt.height,0,J,ct,gt.data);S.generateMipmaps=!1}else qt?(ne&&e.texStorage2D(s.TEXTURE_2D,pt,St,nt.width,nt.height),k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,J,ct,nt.data)):e.texImage2D(s.TEXTURE_2D,0,St,nt.width,nt.height,0,J,ct,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){qt&&ne&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,St,Wt[0].width,Wt[0].height,nt.depth);for(let Z=0,lt=Wt.length;Z<lt;Z++)if(gt=Wt[Z],S.format!==Bn)if(J!==null)if(qt){if(k)if(S.layerUpdates.size>0){let _t=Zu(gt.width,gt.height,S.format,S.type);for(let Et of S.layerUpdates){let Xt=gt.data.subarray(Et*_t/gt.data.BYTES_PER_ELEMENT,(Et+1)*_t/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,Et,gt.width,gt.height,1,J,Xt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,gt.width,gt.height,nt.depth,J,gt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,St,gt.width,gt.height,nt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?k&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,gt.width,gt.height,nt.depth,J,ct,gt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Z,St,gt.width,gt.height,nt.depth,0,J,ct,gt.data)}else{qt&&ne&&e.texStorage2D(s.TEXTURE_2D,pt,St,Wt[0].width,Wt[0].height);for(let Z=0,lt=Wt.length;Z<lt;Z++)gt=Wt[Z],S.format!==Bn?J!==null?qt?k&&e.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,gt.width,gt.height,J,gt.data):e.compressedTexImage2D(s.TEXTURE_2D,Z,St,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?k&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,gt.width,gt.height,J,ct,gt.data):e.texImage2D(s.TEXTURE_2D,Z,St,gt.width,gt.height,0,J,ct,gt.data)}else if(S.isDataArrayTexture)if(qt){if(ne&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,St,nt.width,nt.height,nt.depth),k)if(S.layerUpdates.size>0){let Z=Zu(nt.width,nt.height,S.format,S.type);for(let lt of S.layerUpdates){let _t=nt.data.subarray(lt*Z/nt.data.BYTES_PER_ELEMENT,(lt+1)*Z/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,lt,nt.width,nt.height,1,J,ct,_t)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,J,ct,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,St,nt.width,nt.height,nt.depth,0,J,ct,nt.data);else if(S.isData3DTexture)qt?(ne&&e.texStorage3D(s.TEXTURE_3D,pt,St,nt.width,nt.height,nt.depth),k&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,J,ct,nt.data)):e.texImage3D(s.TEXTURE_3D,0,St,nt.width,nt.height,nt.depth,0,J,ct,nt.data);else if(S.isFramebufferTexture){if(ne)if(qt)e.texStorage2D(s.TEXTURE_2D,pt,St,nt.width,nt.height);else{let Z=nt.width,lt=nt.height;for(let _t=0;_t<pt;_t++)e.texImage2D(s.TEXTURE_2D,_t,St,Z,lt,0,J,ct,null),Z>>=1,lt>>=1}}else if(Wt.length>0){if(qt&&ne){let Z=Rt(Wt[0]);e.texStorage2D(s.TEXTURE_2D,pt,St,Z.width,Z.height)}for(let Z=0,lt=Wt.length;Z<lt;Z++)gt=Wt[Z],qt?k&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,J,ct,gt):e.texImage2D(s.TEXTURE_2D,Z,St,J,ct,gt);S.generateMipmaps=!1}else if(qt){if(ne){let Z=Rt(nt);e.texStorage2D(s.TEXTURE_2D,pt,St,Z.width,Z.height)}k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,J,ct,nt)}else e.texImage2D(s.TEXTURE_2D,0,St,J,ct,nt);g(S)&&p(ft),kt.__version=dt.version,S.onUpdate&&S.onUpdate(S)}B.__version=S.version}function ht(B,S,j){if(S.image.length!==6)return;let ft=wt(B,S),mt=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+j);let dt=n.get(mt);if(mt.version!==dt.__version||ft===!0){e.activeTexture(s.TEXTURE0+j);let kt=ve.getPrimaries(ve.workingColorSpace),bt=S.colorSpace===ki?null:ve.getPrimaries(S.colorSpace),V=S.colorSpace===ki||kt===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let tt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,J=[];for(let lt=0;lt<6;lt++)!tt&&!nt?J[lt]=x(S.image[lt],!0,i.maxCubemapSize):J[lt]=nt?S.image[lt].image:S.image[lt],J[lt]=le(S,J[lt]);let ct=J[0],St=r.convert(S.format,S.colorSpace),gt=r.convert(S.type),Wt=w(S.internalFormat,St,gt,S.colorSpace),qt=S.isVideoTexture!==!0,ne=dt.__version===void 0||ft===!0,k=mt.dataReady,pt=I(S,ct);rt(s.TEXTURE_CUBE_MAP,S);let Z;if(tt){qt&&ne&&e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,Wt,ct.width,ct.height);for(let lt=0;lt<6;lt++){Z=J[lt].mipmaps;for(let _t=0;_t<Z.length;_t++){let Et=Z[_t];S.format!==Bn?St!==null?qt?k&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t,0,0,Et.width,Et.height,St,Et.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t,Wt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t,0,0,Et.width,Et.height,St,gt,Et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t,Wt,Et.width,Et.height,0,St,gt,Et.data)}}}else{if(Z=S.mipmaps,qt&&ne){Z.length>0&&pt++;let lt=Rt(J[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,Wt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(nt){qt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,J[lt].width,J[lt].height,St,gt,J[lt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Wt,J[lt].width,J[lt].height,0,St,gt,J[lt].data);for(let _t=0;_t<Z.length;_t++){let Xt=Z[_t].image[lt].image;qt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t+1,0,0,Xt.width,Xt.height,St,gt,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t+1,Wt,Xt.width,Xt.height,0,St,gt,Xt.data)}}else{qt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,St,gt,J[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Wt,St,gt,J[lt]);for(let _t=0;_t<Z.length;_t++){let Et=Z[_t];qt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t+1,0,0,St,gt,Et.image[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,_t+1,Wt,St,gt,Et.image[lt])}}}g(S)&&p(s.TEXTURE_CUBE_MAP),dt.__version=mt.version,S.onUpdate&&S.onUpdate(S)}B.__version=S.version}function yt(B,S,j,ft,mt,dt){let kt=r.convert(j.format,j.colorSpace),bt=r.convert(j.type),V=w(j.internalFormat,kt,bt,j.colorSpace),tt=n.get(S),nt=n.get(j);if(nt.__renderTarget=S,!tt.__hasExternalTextures){let J=Math.max(1,S.width>>dt),ct=Math.max(1,S.height>>dt);mt===s.TEXTURE_3D||mt===s.TEXTURE_2D_ARRAY?e.texImage3D(mt,dt,V,J,ct,S.depth,0,kt,bt,null):e.texImage2D(mt,dt,V,J,ct,0,kt,bt,null)}e.bindFramebuffer(s.FRAMEBUFFER,B),Gt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,mt,nt.__webglTexture,0,ce(S)):(mt===s.TEXTURE_2D||mt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ft,mt,nt.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function xt(B,S,j){if(s.bindRenderbuffer(s.RENDERBUFFER,B),S.depthBuffer){let ft=S.depthTexture,mt=ft&&ft.isDepthTexture?ft.type:null,dt=b(S.stencilBuffer,mt),kt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=ce(S);Gt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,bt,dt,S.width,S.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,bt,dt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,dt,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,kt,s.RENDERBUFFER,B)}else{let ft=S.textures;for(let mt=0;mt<ft.length;mt++){let dt=ft[mt],kt=r.convert(dt.format,dt.colorSpace),bt=r.convert(dt.type),V=w(dt.internalFormat,kt,bt,dt.colorSpace),tt=ce(S);j&&Gt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,V,S.width,S.height):Gt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,tt,V,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,V,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function zt(B,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,B),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ft=n.get(S.depthTexture);ft.__renderTarget=S,(!ft.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),O(S.depthTexture,0);let mt=ft.__webglTexture,dt=ce(S);if(S.depthTexture.format===$s)Gt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,mt,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,mt,0);else if(S.depthTexture.format===er)Gt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,mt,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function Ft(B){let S=n.get(B),j=B.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==B.depthTexture){let ft=B.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ft){let mt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ft.removeEventListener("dispose",mt)};ft.addEventListener("dispose",mt),S.__depthDisposeCallback=mt}S.__boundDepthTexture=ft}if(B.depthTexture&&!S.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");zt(S.__webglFramebuffer,B)}else if(j){S.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ft]),S.__webglDepthbuffer[ft]===void 0)S.__webglDepthbuffer[ft]=s.createRenderbuffer(),xt(S.__webglDepthbuffer[ft],B,!1);else{let mt=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer[ft];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,dt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),xt(S.__webglDepthbuffer,B,!1);else{let ft=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ct(B,S,j){let ft=n.get(B);S!==void 0&&yt(ft.__webglFramebuffer,B,B.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Ft(B)}function Yt(B){let S=B.texture,j=n.get(B),ft=n.get(S);B.addEventListener("dispose",L);let mt=B.textures,dt=B.isWebGLCubeRenderTarget===!0,kt=mt.length>1;if(kt||(ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture()),ft.__version=S.version,o.memory.textures++),dt){j.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(S.mipmaps&&S.mipmaps.length>0){j.__webglFramebuffer[bt]=[];for(let V=0;V<S.mipmaps.length;V++)j.__webglFramebuffer[bt][V]=s.createFramebuffer()}else j.__webglFramebuffer[bt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){j.__webglFramebuffer=[];for(let bt=0;bt<S.mipmaps.length;bt++)j.__webglFramebuffer[bt]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(kt)for(let bt=0,V=mt.length;bt<V;bt++){let tt=n.get(mt[bt]);tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture(),o.memory.textures++)}if(B.samples>0&&Gt(B)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let bt=0;bt<mt.length;bt++){let V=mt[bt];j.__webglColorRenderbuffer[bt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[bt]);let tt=r.convert(V.format,V.colorSpace),nt=r.convert(V.type),J=w(V.internalFormat,tt,nt,V.colorSpace,B.isXRRenderTarget===!0),ct=ce(B);s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,J,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,j.__webglColorRenderbuffer[bt])}s.bindRenderbuffer(s.RENDERBUFFER,null),B.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),xt(j.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,ft.__webglTexture),rt(s.TEXTURE_CUBE_MAP,S);for(let bt=0;bt<6;bt++)if(S.mipmaps&&S.mipmaps.length>0)for(let V=0;V<S.mipmaps.length;V++)yt(j.__webglFramebuffer[bt][V],B,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,V);else yt(j.__webglFramebuffer[bt],B,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let bt=0,V=mt.length;bt<V;bt++){let tt=mt[bt],nt=n.get(tt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),rt(s.TEXTURE_2D,tt),yt(j.__webglFramebuffer,B,tt,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,0),g(tt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let bt=s.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(bt=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(bt,ft.__webglTexture),rt(bt,S),S.mipmaps&&S.mipmaps.length>0)for(let V=0;V<S.mipmaps.length;V++)yt(j.__webglFramebuffer[V],B,S,s.COLOR_ATTACHMENT0,bt,V);else yt(j.__webglFramebuffer,B,S,s.COLOR_ATTACHMENT0,bt,0);g(S)&&p(bt),e.unbindTexture()}B.depthBuffer&&Ft(B)}function ee(B){let S=B.textures;for(let j=0,ft=S.length;j<ft;j++){let mt=S[j];if(g(mt)){let dt=y(B),kt=n.get(mt).__webglTexture;e.bindTexture(dt,kt),p(dt),e.unbindTexture()}}}let ge=[],W=[];function Pe(B){if(B.samples>0){if(Gt(B)===!1){let S=B.textures,j=B.width,ft=B.height,mt=s.COLOR_BUFFER_BIT,dt=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,kt=n.get(B),bt=S.length>1;if(bt)for(let V=0;V<S.length;V++)e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let V=0;V<S.length;V++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(mt|=s.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(mt|=s.STENCIL_BUFFER_BIT)),bt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,kt.__webglColorRenderbuffer[V]);let tt=n.get(S[V]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,tt,0)}s.blitFramebuffer(0,0,j,ft,0,0,j,ft,mt,s.NEAREST),c===!0&&(ge.length=0,W.length=0,ge.push(s.COLOR_ATTACHMENT0+V),B.depthBuffer&&B.resolveDepthBuffer===!1&&(ge.push(dt),W.push(dt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,W)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),bt)for(let V=0;V<S.length;V++){e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.RENDERBUFFER,kt.__webglColorRenderbuffer[V]);let tt=n.get(S[V]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,kt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.TEXTURE_2D,tt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let S=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function ce(B){return Math.min(i.maxSamples,B.samples)}function Gt(B){let S=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Jt(B){let S=o.render.frame;h.get(B)!==S&&(h.set(B,S),B.update())}function le(B,S){let j=B.colorSpace,ft=B.format,mt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||j!==lr&&j!==ki&&(ve.getTransfer(j)===Ce?(ft!==Bn||mt!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),S}function Rt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=z,this.setTexture2D=O,this.setTexture2DArray=C,this.setTexture3D=U,this.setTextureCube=F,this.rebindTextures=Ct,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Gt}function zy(s,t){function e(n,i=ki){let r,o=ve.getTransfer(i);if(n===mi)return s.UNSIGNED_BYTE;if(n===th)return s.UNSIGNED_SHORT_4_4_4_4;if(n===eh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ud)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ld)return s.BYTE;if(n===hd)return s.SHORT;if(n===Fr)return s.UNSIGNED_SHORT;if(n===Ql)return s.INT;if(n===cs)return s.UNSIGNED_INT;if(n===di)return s.FLOAT;if(n===Gr)return s.HALF_FLOAT;if(n===dd)return s.ALPHA;if(n===fd)return s.RGB;if(n===Bn)return s.RGBA;if(n===pd)return s.LUMINANCE;if(n===md)return s.LUMINANCE_ALPHA;if(n===$s)return s.DEPTH_COMPONENT;if(n===er)return s.DEPTH_STENCIL;if(n===gd)return s.RED;if(n===nh)return s.RED_INTEGER;if(n===xd)return s.RG;if(n===ih)return s.RG_INTEGER;if(n===sh)return s.RGBA_INTEGER;if(n===Go||n===Wo||n===qo||n===Xo)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xc||n===Yc||n===$c||n===Zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Jc||n===Kc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===Jc)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===fl||n===pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yo)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yd||n===ml||n===gl||n===xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Dl=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},on=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},ky={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ky)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hy=`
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

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new wn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new jn({vertexShader:Oy,fragmentShader:Hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends Wi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=new Bl,g=e.getContextAttributes(),p=null,y=null,w=[],b=[],I=new re,A=null,L=new rn;L.viewport=new Ge;let E=new rn;E.viewport=new Ge;let _=[L,E],v=new Dl,R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ht=w[G];return ht===void 0&&(ht=new Br,w[G]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(G){let ht=w[G];return ht===void 0&&(ht=new Br,w[G]=ht),ht.getGripSpace()},this.getHand=function(G){let ht=w[G];return ht===void 0&&(ht=new Br,w[G]=ht),ht.getHandSpace()};function D(G){let ht=b.indexOf(G.inputSource);if(ht===-1)return;let yt=w[ht];yt!==void 0&&(yt.update(G.inputSource,G.frame,l||o),yt.dispatchEvent({type:G.type,data:G.inputSource}))}function N(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",O);for(let G=0;G<w.length;G++){let ht=b[G];ht!==null&&(b[G]=null,w[G].disconnect(ht))}R=null,z=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,y=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",N),i.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(I),i.renderState.layers===void 0){let ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gi(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ht=null,yt=null,xt=null;g.depth&&(xt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?er:$s,yt=g.stencil?tr:cs);let zt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(zt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new gi(d.textureWidth,d.textureHeight,{format:Bn,type:mi,depthTexture:new aa(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),wt.setContext(i),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(G){for(let ht=0;ht<G.removed.length;ht++){let yt=G.removed[ht],xt=b.indexOf(yt);xt>=0&&(b[xt]=null,w[xt].disconnect(yt))}for(let ht=0;ht<G.added.length;ht++){let yt=G.added[ht],xt=b.indexOf(yt);if(xt===-1){for(let Ft=0;Ft<w.length;Ft++)if(Ft>=b.length){b.push(yt),xt=Ft;break}else if(b[Ft]===null){b[Ft]=yt,xt=Ft;break}if(xt===-1)break}let zt=w[xt];zt&&zt.connect(yt)}}let C=new Y,U=new Y;function F(G,ht,yt){C.setFromMatrixPosition(ht.matrixWorld),U.setFromMatrixPosition(yt.matrixWorld);let xt=C.distanceTo(U),zt=ht.projectionMatrix.elements,Ft=yt.projectionMatrix.elements,Ct=zt[14]/(zt[10]-1),Yt=zt[14]/(zt[10]+1),ee=(zt[9]+1)/zt[5],ge=(zt[9]-1)/zt[5],W=(zt[8]-1)/zt[0],Pe=(Ft[8]+1)/Ft[0],ce=Ct*W,Gt=Ct*Pe,Jt=xt/(-W+Pe),le=Jt*-W;if(ht.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(le),G.translateZ(Jt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),zt[10]===-1)G.projectionMatrix.copy(ht.projectionMatrix),G.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let Rt=Ct+Jt,B=Yt+Jt,S=ce-le,j=Gt+(xt-le),ft=ee*Yt/B*Rt,mt=ge*Yt/B*Rt;G.projectionMatrix.makePerspective(S,j,ft,mt,Rt,B),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function X(G,ht){ht===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ht.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let ht=G.near,yt=G.far;x.texture!==null&&(x.depthNear>0&&(ht=x.depthNear),x.depthFar>0&&(yt=x.depthFar)),v.near=E.near=L.near=ht,v.far=E.far=L.far=yt,(R!==v.near||z!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,z=v.far),L.layers.mask=G.layers.mask|2,E.layers.mask=G.layers.mask|4,v.layers.mask=L.layers.mask|E.layers.mask;let xt=G.parent,zt=v.cameras;X(v,xt);for(let Ft=0;Ft<zt.length;Ft++)X(zt[Ft],xt);zt.length===2?F(v,L,E):v.projectionMatrix.copy(L.projectionMatrix),K(G,v,xt)};function K(G,ht,yt){yt===null?G.matrix.copy(ht.matrixWorld):(G.matrix.copy(yt.matrixWorld),G.matrix.invert(),G.matrix.multiply(ht.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ht.projectionMatrix),G.projectionMatrixInverse.copy(ht.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=_l*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let at=null;function rt(G,ht){if(h=ht.getViewerPose(l||o),m=ht,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let xt=!1;yt.length!==v.cameras.length&&(v.cameras.length=0,xt=!0);for(let Ft=0;Ft<yt.length;Ft++){let Ct=yt[Ft],Yt=null;if(f!==null)Yt=f.getViewport(Ct);else{let ge=u.getViewSubImage(d,Ct);Yt=ge.viewport,Ft===0&&(t.setRenderTargetTextures(y,ge.colorTexture,d.ignoreDepthValues?void 0:ge.depthStencilTexture),t.setRenderTarget(y))}let ee=_[Ft];ee===void 0&&(ee=new rn,ee.layers.enable(Ft),ee.viewport=new Ge,_[Ft]=ee),ee.matrix.fromArray(Ct.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ct.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Ft===0&&(v.matrix.copy(ee.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),xt===!0&&v.cameras.push(ee)}let zt=i.enabledFeatures;if(zt&&zt.includes("depth-sensing")){let Ft=u.getDepthInformation(yt[0]);Ft&&Ft.isValid&&Ft.texture&&x.init(t,Ft,i.renderState)}}for(let yt=0;yt<w.length;yt++){let xt=b[yt],zt=w[yt];xt!==null&&zt!==void 0&&zt.update(xt,ht,l||o)}at&&at(G,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}let wt=new Sd;wt.setAnimationLoop(rt),this.setAnimationLoop=function(G){at=G},this.dispose=function(){}}},is=new Cn,Vy=new ke;function Gy(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,wd(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,w,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,w):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===yn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===yn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),w=y.envMap,b=y.envMapRotation;w&&(g.envMap.value=w,is.copy(b),is.x*=-1,is.y*=-1,is.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),g.envMapRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(is)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Wy(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,w){let b=w.program;n.uniformBlockBinding(y,b)}function l(y,w){let b=i[y.id];b===void 0&&(m(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",g));let I=w.program;n.updateUBOMapping(y,I);let A=t.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function h(y){let w=u();y.__bindingPointIndex=w;let b=s.createBuffer(),I=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,I,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,b),b}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let w=i[y.id],b=y.uniforms,I=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let A=0,L=b.length;A<L;A++){let E=Array.isArray(b[A])?b[A]:[b[A]];for(let _=0,v=E.length;_<v;_++){let R=E[_];if(f(R,A,_,I)===!0){let z=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],N=0;for(let O=0;O<D.length;O++){let C=D[O],U=x(C);typeof C=="number"||typeof C=="boolean"?(R.__data[0]=C,s.bufferSubData(s.UNIFORM_BUFFER,z+N,R.__data)):C.isMatrix3?(R.__data[0]=C.elements[0],R.__data[1]=C.elements[1],R.__data[2]=C.elements[2],R.__data[3]=0,R.__data[4]=C.elements[3],R.__data[5]=C.elements[4],R.__data[6]=C.elements[5],R.__data[7]=0,R.__data[8]=C.elements[6],R.__data[9]=C.elements[7],R.__data[10]=C.elements[8],R.__data[11]=0):(C.toArray(R.__data,N),N+=U.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,w,b,I){let A=y.value,L=w+"_"+b;if(I[L]===void 0)return typeof A=="number"||typeof A=="boolean"?I[L]=A:I[L]=A.clone(),!0;{let E=I[L];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return I[L]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function m(y){let w=y.uniforms,b=0,I=16;for(let L=0,E=w.length;L<E;L++){let _=Array.isArray(w[L])?w[L]:[w[L]];for(let v=0,R=_.length;v<R;v++){let z=_[v],D=Array.isArray(z.value)?z.value:[z.value];for(let N=0,O=D.length;N<O;N++){let C=D[N],U=x(C),F=b%I,X=F%U.boundary,K=F+X;b+=X,K!==0&&I-K<U.storage&&(b+=I-K),z.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=b,b+=U.storage}}}let A=b%I;return A>0&&(b+=I-A),y.__size=b,y.__cache={},this}function x(y){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function g(y){let w=y.target;w.removeEventListener("dispose",g);let b=o.indexOf(w.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var ir=class{constructor(t={}){let{canvas:e=$p(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=Hi,this.toneMappingExposure=1;let b=this,I=!1,A=0,L=0,E=null,_=-1,v=null,R=new Ge,z=new Ge,D=null,N=new Qt(0),O=0,C=e.width,U=e.height,F=1,X=null,K=null,at=new Ge(0,0,C,U),rt=new Ge(0,0,C,U),wt=!1,G=new zr,ht=!1,yt=!1,xt=new ke,zt=new ke,Ft=new Y,Ct=new Ge,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function ge(){return E===null?F:1}let W=n;function Pe(T,q){return e.getContext(T,q)}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Kl}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",Et,!1),W===null){let q="webgl2";if(W=Pe(q,T),W===null)throw Pe(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ce,Gt,Jt,le,Rt,B,S,j,ft,mt,dt,kt,bt,V,tt,nt,J,ct,St,gt,Wt,qt,ne,k;function pt(){ce=new ox(W),ce.init(),qt=new zy(W,ce),Gt=new tx(W,ce,t,qt),Jt=new By(W,ce),Gt.reverseDepthBuffer&&d&&Jt.buffers.depth.setReversed(!0),le=new lx(W),Rt=new My,B=new Uy(W,ce,Jt,Rt,Gt,qt,le),S=new nx(b),j=new rx(b),ft=new gm(W),ne=new Kg(W,ft),mt=new ax(W,ft,le,ne),dt=new ux(W,mt,ft,le),St=new hx(W,Gt,B),nt=new ex(Rt),kt=new by(b,S,j,ce,Gt,ne,nt),bt=new Gy(b,Rt),V=new Sy,tt=new Iy(ce),ct=new Jg(b,S,j,Jt,dt,f,c),J=new Ny(b,dt,Gt),k=new Wy(W,le,Gt,Jt),gt=new Qg(W,ce,le),Wt=new cx(W,ce,le),le.programs=kt.programs,b.capabilities=Gt,b.extensions=ce,b.properties=Rt,b.renderLists=V,b.shadowMap=J,b.state=Jt,b.info=le}pt();let Z=new Fl(b,W);this.xr=Z,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let T=ce.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ce.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(C,U,!1))},this.getSize=function(T){return T.set(C,U)},this.setSize=function(T,q,Q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=T,U=q,e.width=Math.floor(T*F),e.height=Math.floor(q*F),Q===!0&&(e.style.width=T+"px",e.style.height=q+"px"),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(C*F,U*F).floor()},this.setDrawingBufferSize=function(T,q,Q){C=T,U=q,F=Q,e.width=Math.floor(T*Q),e.height=Math.floor(q*Q),this.setViewport(0,0,T,q)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(at)},this.setViewport=function(T,q,Q,et){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,q,Q,et),Jt.viewport(R.copy(at).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,q,Q,et){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,q,Q,et),Jt.scissor(z.copy(rt).multiplyScalar(F).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(T){Jt.setScissorTest(wt=T)},this.setOpaqueSort=function(T){X=T},this.setTransparentSort=function(T){K=T},this.getClearColor=function(T){return T.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor.apply(ct,arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha.apply(ct,arguments)},this.clear=function(T=!0,q=!0,Q=!0){let et=0;if(T){let $=!1;if(E!==null){let Mt=E.texture.format;$=Mt===sh||Mt===ih||Mt===nh}if($){let Mt=E.texture.type,Ot=Mt===mi||Mt===cs||Mt===Fr||Mt===tr||Mt===th||Mt===eh,$t=ct.getClearColor(),Zt=ct.getClearAlpha(),oe=$t.r,ue=$t.g,jt=$t.b;Ot?(m[0]=oe,m[1]=ue,m[2]=jt,m[3]=Zt,W.clearBufferuiv(W.COLOR,0,m)):(x[0]=oe,x[1]=ue,x[2]=jt,x[3]=Zt,W.clearBufferiv(W.COLOR,0,x))}else et|=W.COLOR_BUFFER_BIT}q&&(et|=W.DEPTH_BUFFER_BIT),Q&&(et|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),V.dispose(),tt.dispose(),Rt.dispose(),S.dispose(),j.dispose(),dt.dispose(),ne.dispose(),k.dispose(),kt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",st),Z.removeEventListener("sessionend",ot),vt.stop()};function lt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let T=le.autoReset,q=J.enabled,Q=J.autoUpdate,et=J.needsUpdate,$=J.type;pt(),le.autoReset=T,J.enabled=q,J.autoUpdate=Q,J.needsUpdate=et,J.type=$}function Et(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Xt(T){let q=T.target;q.removeEventListener("dispose",Xt),xe(q)}function xe(T){we(T),Rt.remove(T)}function we(T){let q=Rt.get(T).programs;q!==void 0&&(q.forEach(function(Q){kt.releaseProgram(Q)}),T.isShaderMaterial&&kt.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,Q,et,$,Mt){q===null&&(q=Yt);let Ot=$.isMesh&&$.matrixWorld.determinant()<0,$t=ye(T,q,Q,et,$);Jt.setMaterial(et,Ot);let Zt=Q.index,oe=1;if(et.wireframe===!0){if(Zt=mt.getWireframeAttribute(Q),Zt===void 0)return;oe=2}let ue=Q.drawRange,jt=Q.attributes.position,be=ue.start*oe,Le=(ue.start+ue.count)*oe;Mt!==null&&(be=Math.max(be,Mt.start*oe),Le=Math.min(Le,(Mt.start+Mt.count)*oe)),Zt!==null?(be=Math.max(be,0),Le=Math.min(Le,Zt.count)):jt!=null&&(be=Math.max(be,0),Le=Math.min(Le,jt.count));let De=Le-be;if(De<0||De===1/0)return;ne.setup($,et,$t,Q,Zt);let xn,Se=gt;if(Zt!==null&&(xn=ft.get(Zt),Se=Wt,Se.setIndex(xn)),$.isMesh)et.wireframe===!0?(Jt.setLineWidth(et.wireframeLinewidth*ge()),Se.setMode(W.LINES)):Se.setMode(W.TRIANGLES);else if($.isLine){let Kt=et.linewidth;Kt===void 0&&(Kt=1),Jt.setLineWidth(Kt*ge()),$.isLineSegments?Se.setMode(W.LINES):$.isLineLoop?Se.setMode(W.LINE_LOOP):Se.setMode(W.LINE_STRIP)}else $.isPoints?Se.setMode(W.POINTS):$.isSprite&&Se.setMode(W.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Se.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Se.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Kt=$._multiDrawStarts,ni=$._multiDrawCounts,Ee=$._multiDrawCount,Pn=Zt?ft.get(Zt).bytesPerElement:1,As=Rt.get(et).currentProgram.getUniforms();for(let _n=0;_n<Ee;_n++)As.setValue(W,"_gl_DrawID",_n),Se.render(Kt[_n]/Pn,ni[_n])}else if($.isInstancedMesh)Se.renderInstances(be,De,$.count);else if(Q.isInstancedBufferGeometry){let Kt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ni=Math.min(Q.instanceCount,Kt);Se.renderInstances(be,De,ni)}else Se.render(be,De)};function P(T,q,Q){T.transparent===!0&&T.side===ze&&T.forceSinglePass===!1?(T.side=yn,T.needsUpdate=!0,Bt(T,q,Q),T.side=Gi,T.needsUpdate=!0,Bt(T,q,Q),T.side=ze):Bt(T,q,Q)}this.compile=function(T,q,Q=null){Q===null&&(Q=T),p=tt.get(Q),p.init(q),w.push(p),Q.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),T!==Q&&T.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let et=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Mt=$.material;if(Mt)if(Array.isArray(Mt))for(let Ot=0;Ot<Mt.length;Ot++){let $t=Mt[Ot];P($t,Q,$),et.add($t)}else P(Mt,Q,$),et.add(Mt)}),w.pop(),p=null,et},this.compileAsync=function(T,q,Q=null){let et=this.compile(T,q,Q);return new Promise($=>{function Mt(){if(et.forEach(function(Ot){Rt.get(Ot).currentProgram.isReady()&&et.delete(Ot)}),et.size===0){$(T);return}setTimeout(Mt,10)}ce.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let H=null;function it(T){H&&H(T)}function st(){vt.stop()}function ot(){vt.start()}let vt=new Sd;vt.setAnimationLoop(it),typeof self<"u"&&vt.setContext(self),this.setAnimationLoop=function(T){H=T,Z.setAnimationLoop(T),T===null?vt.stop():vt.start()},Z.addEventListener("sessionstart",st),Z.addEventListener("sessionend",ot),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(q),q=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,q,E),p=tt.get(T,w.length),p.init(q),w.push(p),zt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),G.setFromProjectionMatrix(zt),yt=this.localClippingEnabled,ht=nt.init(this.clippingPlanes,yt),g=V.get(T,y.length),g.init(),y.push(g),Z.enabled===!0&&Z.isPresenting===!0){let Mt=b.xr.getDepthSensingMesh();Mt!==null&&At(Mt,q,-1/0,b.sortObjects)}At(T,q,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(X,K),ee=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ee&&ct.addToRenderList(g,T),this.info.render.frame++,ht===!0&&nt.beginShadows();let Q=p.state.shadowsArray;J.render(Q,T,q),ht===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=g.opaque,$=g.transmissive;if(p.setupLights(),q.isArrayCamera){let Mt=q.cameras;if($.length>0)for(let Ot=0,$t=Mt.length;Ot<$t;Ot++){let Zt=Mt[Ot];Vt(et,$,T,Zt)}ee&&ct.render(T);for(let Ot=0,$t=Mt.length;Ot<$t;Ot++){let Zt=Mt[Ot];Tt(g,T,Zt,Zt.viewport)}}else $.length>0&&Vt(et,$,T,q),ee&&ct.render(T),Tt(g,T,q);E!==null&&(B.updateMultisampleRenderTarget(E),B.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(b,T,q),ne.resetDefaultState(),_=-1,v=null,w.pop(),w.length>0?(p=w[w.length-1],ht===!0&&nt.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function At(T,q,Q,et){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||G.intersectsSprite(T)){et&&Ct.setFromMatrixPosition(T.matrixWorld).applyMatrix4(zt);let Ot=dt.update(T),$t=T.material;$t.visible&&g.push(T,Ot,$t,Q,Ct.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||G.intersectsObject(T))){let Ot=dt.update(T),$t=T.material;if(et&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ct.copy(T.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Ct.copy(Ot.boundingSphere.center)),Ct.applyMatrix4(T.matrixWorld).applyMatrix4(zt)),Array.isArray($t)){let Zt=Ot.groups;for(let oe=0,ue=Zt.length;oe<ue;oe++){let jt=Zt[oe],be=$t[jt.materialIndex];be&&be.visible&&g.push(T,Ot,be,Q,Ct.z,jt)}}else $t.visible&&g.push(T,Ot,$t,Q,Ct.z,null)}}let Mt=T.children;for(let Ot=0,$t=Mt.length;Ot<$t;Ot++)At(Mt[Ot],q,Q,et)}function Tt(T,q,Q,et){let $=T.opaque,Mt=T.transmissive,Ot=T.transparent;p.setupLightsView(Q),ht===!0&&nt.setGlobalState(b.clippingPlanes,Q),et&&Jt.viewport(R.copy(et)),$.length>0&&It($,q,Q),Mt.length>0&&It(Mt,q,Q),Ot.length>0&&It(Ot,q,Q),Jt.buffers.depth.setTest(!0),Jt.buffers.depth.setMask(!0),Jt.buffers.color.setMask(!0),Jt.setPolygonOffset(!1)}function Vt(T,q,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new gi(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Gr:mi,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let Mt=p.state.transmissionRenderTarget[et.id],Ot=et.viewport||R;Mt.setSize(Ot.z,Ot.w);let $t=b.getRenderTarget();b.setRenderTarget(Mt),b.getClearColor(N),O=b.getClearAlpha(),O<1&&b.setClearColor(16777215,.5),b.clear(),ee&&ct.render(Q);let Zt=b.toneMapping;b.toneMapping=Hi;let oe=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),ht===!0&&nt.setGlobalState(b.clippingPlanes,et),It(T,Q,et),B.updateMultisampleRenderTarget(Mt),B.updateRenderTargetMipmap(Mt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let jt=0,be=q.length;jt<be;jt++){let Le=q[jt],De=Le.object,xn=Le.geometry,Se=Le.material,Kt=Le.group;if(Se.side===ze&&De.layers.test(et.layers)){let ni=Se.side;Se.side=yn,Se.needsUpdate=!0,Pt(De,Q,et,xn,Se,Kt),Se.side=ni,Se.needsUpdate=!0,ue=!0}}ue===!0&&(B.updateMultisampleRenderTarget(Mt),B.updateRenderTargetMipmap(Mt))}b.setRenderTarget($t),b.setClearColor(N,O),oe!==void 0&&(et.viewport=oe),b.toneMapping=Zt}function It(T,q,Q){let et=q.isScene===!0?q.overrideMaterial:null;for(let $=0,Mt=T.length;$<Mt;$++){let Ot=T[$],$t=Ot.object,Zt=Ot.geometry,oe=et===null?Ot.material:et,ue=Ot.group;$t.layers.test(Q.layers)&&Pt($t,q,Q,Zt,oe,ue)}}function Pt(T,q,Q,et,$,Mt){T.onBeforeRender(b,q,Q,et,$,Mt),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(b,q,Q,et,T,Mt),$.transparent===!0&&$.side===ze&&$.forceSinglePass===!1?($.side=yn,$.needsUpdate=!0,b.renderBufferDirect(Q,q,et,$,T,Mt),$.side=Gi,$.needsUpdate=!0,b.renderBufferDirect(Q,q,et,$,T,Mt),$.side=ze):b.renderBufferDirect(Q,q,et,$,T,Mt),T.onAfterRender(b,q,Q,et,$,Mt)}function Bt(T,q,Q){q.isScene!==!0&&(q=Yt);let et=Rt.get(T),$=p.state.lights,Mt=p.state.shadowsArray,Ot=$.state.version,$t=kt.getParameters(T,$.state,Mt,q,Q),Zt=kt.getProgramCacheKey($t),oe=et.programs;et.environment=T.isMeshStandardMaterial?q.environment:null,et.fog=q.fog,et.envMap=(T.isMeshStandardMaterial?j:S).get(T.envMap||et.environment),et.envMapRotation=et.environment!==null&&T.envMap===null?q.environmentRotation:T.envMapRotation,oe===void 0&&(T.addEventListener("dispose",Xt),oe=new Map,et.programs=oe);let ue=oe.get(Zt);if(ue!==void 0){if(et.currentProgram===ue&&et.lightsStateVersion===Ot)return se(T,$t),ue}else $t.uniforms=kt.getUniforms(T),T.onBeforeCompile($t,b),ue=kt.acquireProgram($t,Zt),oe.set(Zt,ue),et.uniforms=$t.uniforms;let jt=et.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(jt.clippingPlanes=nt.uniform),se(T,$t),et.needsLights=me(T),et.lightsStateVersion=Ot,et.needsLights&&(jt.ambientLightColor.value=$.state.ambient,jt.lightProbe.value=$.state.probe,jt.directionalLights.value=$.state.directional,jt.directionalLightShadows.value=$.state.directionalShadow,jt.spotLights.value=$.state.spot,jt.spotLightShadows.value=$.state.spotShadow,jt.rectAreaLights.value=$.state.rectArea,jt.ltc_1.value=$.state.rectAreaLTC1,jt.ltc_2.value=$.state.rectAreaLTC2,jt.pointLights.value=$.state.point,jt.pointLightShadows.value=$.state.pointShadow,jt.hemisphereLights.value=$.state.hemi,jt.directionalShadowMap.value=$.state.directionalShadowMap,jt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,jt.spotShadowMap.value=$.state.spotShadowMap,jt.spotLightMatrix.value=$.state.spotLightMatrix,jt.spotLightMap.value=$.state.spotLightMap,jt.pointShadowMap.value=$.state.pointShadowMap,jt.pointShadowMatrix.value=$.state.pointShadowMatrix),et.currentProgram=ue,et.uniformsList=null,ue}function Ht(T){if(T.uniformsList===null){let q=T.currentProgram.getUniforms();T.uniformsList=js.seqWithValue(q.seq,T.uniforms)}return T.uniformsList}function se(T,q){let Q=Rt.get(T);Q.outputColorSpace=q.outputColorSpace,Q.batching=q.batching,Q.batchingColor=q.batchingColor,Q.instancing=q.instancing,Q.instancingColor=q.instancingColor,Q.instancingMorph=q.instancingMorph,Q.skinning=q.skinning,Q.morphTargets=q.morphTargets,Q.morphNormals=q.morphNormals,Q.morphColors=q.morphColors,Q.morphTargetsCount=q.morphTargetsCount,Q.numClippingPlanes=q.numClippingPlanes,Q.numIntersection=q.numClipIntersection,Q.vertexAlphas=q.vertexAlphas,Q.vertexTangents=q.vertexTangents,Q.toneMapping=q.toneMapping}function ye(T,q,Q,et,$){q.isScene!==!0&&(q=Yt),B.resetTextureUnits();let Mt=q.fog,Ot=et.isMeshStandardMaterial?q.environment:null,$t=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:lr,Zt=(et.isMeshStandardMaterial?j:S).get(et.envMap||Ot),oe=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ue=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),jt=!!Q.morphAttributes.position,be=!!Q.morphAttributes.normal,Le=!!Q.morphAttributes.color,De=Hi;et.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(De=b.toneMapping);let xn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Se=xn!==void 0?xn.length:0,Kt=Rt.get(et),ni=p.state.lights;if(ht===!0&&(yt===!0||T!==v)){let En=T===v&&et.id===_;nt.setState(et,T,En)}let Ee=!1;et.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==ni.state.version||Kt.outputColorSpace!==$t||$.isBatchedMesh&&Kt.batching===!1||!$.isBatchedMesh&&Kt.batching===!0||$.isBatchedMesh&&Kt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Kt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Kt.instancing===!1||!$.isInstancedMesh&&Kt.instancing===!0||$.isSkinnedMesh&&Kt.skinning===!1||!$.isSkinnedMesh&&Kt.skinning===!0||$.isInstancedMesh&&Kt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Kt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Kt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Kt.instancingMorph===!1&&$.morphTexture!==null||Kt.envMap!==Zt||et.fog===!0&&Kt.fog!==Mt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==nt.numPlanes||Kt.numIntersection!==nt.numIntersection)||Kt.vertexAlphas!==oe||Kt.vertexTangents!==ue||Kt.morphTargets!==jt||Kt.morphNormals!==be||Kt.morphColors!==Le||Kt.toneMapping!==De||Kt.morphTargetsCount!==Se)&&(Ee=!0):(Ee=!0,Kt.__version=et.version);let Pn=Kt.currentProgram;Ee===!0&&(Pn=Bt(et,q,$));let As=!1,_n=!1,wr=!1,Be=Pn.getUniforms(),Wn=Kt.uniforms;if(Jt.useProgram(Pn.program)&&(As=!0,_n=!0,wr=!0),et.id!==_&&(_=et.id,_n=!0),As||v!==T){Jt.buffers.depth.getReversed()?(xt.copy(T.projectionMatrix),jp(xt),Jp(xt),Be.setValue(W,"projectionMatrix",xt)):Be.setValue(W,"projectionMatrix",T.projectionMatrix),Be.setValue(W,"viewMatrix",T.matrixWorldInverse);let Pi=Be.map.cameraPosition;Pi!==void 0&&Pi.setValue(W,Ft.setFromMatrixPosition(T.matrixWorld)),Gt.logarithmicDepthBuffer&&Be.setValue(W,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Be.setValue(W,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,_n=!0,wr=!0)}if($.isSkinnedMesh){Be.setOptional(W,$,"bindMatrix"),Be.setOptional(W,$,"bindMatrixInverse");let En=$.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Be.setValue(W,"boneTexture",En.boneTexture,B))}$.isBatchedMesh&&(Be.setOptional(W,$,"batchingTexture"),Be.setValue(W,"batchingTexture",$._matricesTexture,B),Be.setOptional(W,$,"batchingIdTexture"),Be.setValue(W,"batchingIdTexture",$._indirectTexture,B),Be.setOptional(W,$,"batchingColorTexture"),$._colorsTexture!==null&&Be.setValue(W,"batchingColorTexture",$._colorsTexture,B));let Sr=Q.morphAttributes;if((Sr.position!==void 0||Sr.normal!==void 0||Sr.color!==void 0)&&St.update($,Q,Pn),(_n||Kt.receiveShadow!==$.receiveShadow)&&(Kt.receiveShadow=$.receiveShadow,Be.setValue(W,"receiveShadow",$.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Wn.envMap.value=Zt,Wn.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&q.environment!==null&&(Wn.envMapIntensity.value=q.environmentIntensity),_n&&(Be.setValue(W,"toneMappingExposure",b.toneMappingExposure),Kt.needsLights&&he(Wn,wr),Mt&&et.fog===!0&&bt.refreshFogUniforms(Wn,Mt),bt.refreshMaterialUniforms(Wn,et,F,U,p.state.transmissionRenderTarget[T.id]),js.upload(W,Ht(Kt),Wn,B)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(js.upload(W,Ht(Kt),Wn,B),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Be.setValue(W,"center",$.center),Be.setValue(W,"modelViewMatrix",$.modelViewMatrix),Be.setValue(W,"normalMatrix",$.normalMatrix),Be.setValue(W,"modelMatrix",$.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let En=et.uniformsGroups;for(let Pi=0,Li=En.length;Pi<Li;Pi++){let Jh=En[Pi];k.update(Jh,Pn),k.bind(Jh,Pn)}}return Pn}function he(T,q){T.ambientLightColor.needsUpdate=q,T.lightProbe.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function me(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,q,Q){Rt.get(T.texture).__webglTexture=q,Rt.get(T.depthTexture).__webglTexture=Q;let et=Rt.get(T);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=Q===void 0,et.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,q){let Q=Rt.get(T);Q.__webglFramebuffer=q,Q.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(T,q=0,Q=0){E=T,A=q,L=Q;let et=!0,$=null,Mt=!1,Ot=!1;if(T){let Zt=Rt.get(T);if(Zt.__useDefaultFramebuffer!==void 0)Jt.bindFramebuffer(W.FRAMEBUFFER,null),et=!1;else if(Zt.__webglFramebuffer===void 0)B.setupRenderTarget(T);else if(Zt.__hasExternalTextures)B.rebindTextures(T,Rt.get(T.texture).__webglTexture,Rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let jt=T.depthTexture;if(Zt.__boundDepthTexture!==jt){if(jt!==null&&Rt.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(T)}}let oe=T.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Ot=!0);let ue=Rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ue[q])?$=ue[q][Q]:$=ue[q],Mt=!0):T.samples>0&&B.useMultisampledRTT(T)===!1?$=Rt.get(T).__webglMultisampledFramebuffer:Array.isArray(ue)?$=ue[Q]:$=ue,R.copy(T.viewport),z.copy(T.scissor),D=T.scissorTest}else R.copy(at).multiplyScalar(F).floor(),z.copy(rt).multiplyScalar(F).floor(),D=wt;if(Jt.bindFramebuffer(W.FRAMEBUFFER,$)&&et&&Jt.drawBuffers(T,$),Jt.viewport(R),Jt.scissor(z),Jt.setScissorTest(D),Mt){let Zt=Rt.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+q,Zt.__webglTexture,Q)}else if(Ot){let Zt=Rt.get(T.texture),oe=q||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Zt.__webglTexture,Q||0,oe)}_=-1},this.readRenderTargetPixels=function(T,q,Q,et,$,Mt,Ot){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&($t=$t[Ot]),$t){Jt.bindFramebuffer(W.FRAMEBUFFER,$t);try{let Zt=T.texture,oe=Zt.format,ue=Zt.type;if(!Gt.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-et&&Q>=0&&Q<=T.height-$&&W.readPixels(q,Q,et,$,qt.convert(oe),qt.convert(ue),Mt)}finally{let Zt=E!==null?Rt.get(E).__webglFramebuffer:null;Jt.bindFramebuffer(W.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(T,q,Q,et,$,Mt,Ot){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&($t=$t[Ot]),$t){let Zt=T.texture,oe=Zt.format,ue=Zt.type;if(!Gt.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=T.width-et&&Q>=0&&Q<=T.height-$){Jt.bindFramebuffer(W.FRAMEBUFFER,$t);let jt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,jt),W.bufferData(W.PIXEL_PACK_BUFFER,Mt.byteLength,W.STREAM_READ),W.readPixels(q,Q,et,$,qt.convert(oe),qt.convert(ue),0);let be=E!==null?Rt.get(E).__webglFramebuffer:null;Jt.bindFramebuffer(W.FRAMEBUFFER,be);let Le=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Zp(W,Le,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,jt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Mt),W.deleteBuffer(jt),W.deleteSync(Le),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,q=null,Q=0){T.isTexture!==!0&&(Nr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1]);let et=Math.pow(2,-Q),$=Math.floor(T.image.width*et),Mt=Math.floor(T.image.height*et),Ot=q!==null?q.x:0,$t=q!==null?q.y:0;B.setTexture2D(T,0),W.copyTexSubImage2D(W.TEXTURE_2D,Q,0,0,Ot,$t,$,Mt),Jt.unbindTexture()},this.copyTextureToTexture=function(T,q,Q=null,et=null,$=0){T.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,T=arguments[1],q=arguments[2],$=arguments[3]||0,Q=null);let Mt,Ot,$t,Zt,oe,ue,jt,be,Le,De=T.isCompressedTexture?T.mipmaps[$]:T.image;Q!==null?(Mt=Q.max.x-Q.min.x,Ot=Q.max.y-Q.min.y,$t=Q.isBox3?Q.max.z-Q.min.z:1,Zt=Q.min.x,oe=Q.min.y,ue=Q.isBox3?Q.min.z:0):(Mt=De.width,Ot=De.height,$t=De.depth||1,Zt=0,oe=0,ue=0),et!==null?(jt=et.x,be=et.y,Le=et.z):(jt=0,be=0,Le=0);let xn=qt.convert(q.format),Se=qt.convert(q.type),Kt;q.isData3DTexture?(B.setTexture3D(q,0),Kt=W.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(B.setTexture2DArray(q,0),Kt=W.TEXTURE_2D_ARRAY):(B.setTexture2D(q,0),Kt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,q.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,q.unpackAlignment);let ni=W.getParameter(W.UNPACK_ROW_LENGTH),Ee=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Pn=W.getParameter(W.UNPACK_SKIP_PIXELS),As=W.getParameter(W.UNPACK_SKIP_ROWS),_n=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,De.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,De.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Zt),W.pixelStorei(W.UNPACK_SKIP_ROWS,oe),W.pixelStorei(W.UNPACK_SKIP_IMAGES,ue);let wr=T.isDataArrayTexture||T.isData3DTexture,Be=q.isDataArrayTexture||q.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Wn=Rt.get(T),Sr=Rt.get(q),En=Rt.get(Wn.__renderTarget),Pi=Rt.get(Sr.__renderTarget);Jt.bindFramebuffer(W.READ_FRAMEBUFFER,En.__webglFramebuffer),Jt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Li=0;Li<$t;Li++)wr&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Rt.get(T).__webglTexture,$,ue+Li),T.isDepthTexture?(Be&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Rt.get(q).__webglTexture,$,Le+Li),W.blitFramebuffer(Zt,oe,Mt,Ot,jt,be,Mt,Ot,W.DEPTH_BUFFER_BIT,W.NEAREST)):Be?W.copyTexSubImage3D(Kt,$,jt,be,Le+Li,Zt,oe,Mt,Ot):W.copyTexSubImage2D(Kt,$,jt,be,Le+Li,Zt,oe,Mt,Ot);Jt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Jt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Be?T.isDataTexture||T.isData3DTexture?W.texSubImage3D(Kt,$,jt,be,Le,Mt,Ot,$t,xn,Se,De.data):q.isCompressedArrayTexture?W.compressedTexSubImage3D(Kt,$,jt,be,Le,Mt,Ot,$t,xn,De.data):W.texSubImage3D(Kt,$,jt,be,Le,Mt,Ot,$t,xn,Se,De):T.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,$,jt,be,Mt,Ot,xn,Se,De.data):T.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,$,jt,be,De.width,De.height,xn,De.data):W.texSubImage2D(W.TEXTURE_2D,$,jt,be,Mt,Ot,xn,Se,De);W.pixelStorei(W.UNPACK_ROW_LENGTH,ni),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ee),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Pn),W.pixelStorei(W.UNPACK_SKIP_ROWS,As),W.pixelStorei(W.UNPACK_SKIP_IMAGES,_n),$===0&&q.generateMipmaps&&W.generateMipmap(Kt),Jt.unbindTexture()},this.copyTextureToTexture3D=function(T,q,Q=null,et=null,$=0){return T.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,et=arguments[1]||null,T=arguments[2],q=arguments[3],$=arguments[4]||0),Nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,q,Q,et,$)},this.initRenderTarget=function(T){Rt.get(T).__webglFramebuffer===void 0&&B.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?B.setTextureCube(T,0):T.isData3DTexture?B.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?B.setTexture2DArray(T,0):B.setTexture2D(T,0),Jt.unbindTexture()},this.resetState=function(){A=0,L=0,E=null,Jt.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}},ca=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var sr=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ul=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new Y,la=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array),r=Re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jn=class extends Zn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vs,Rr=new Y,Gs=new Y,Ws=new Y,qs=new re,Ir=new re,Rd=new ke,Lo=new Y,Pr=new Y,No=new Y,ju=new re,Ic=new re,Ju=new re,yi=class extends en{constructor(t=new Jn){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new qe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ul(e,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new la(n,3,0,!1)),Vs.setAttribute("uv",new la(n,2,3,!1))}this.geometry=Vs,this.material=t,this.center=new re(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Rd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Ws.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Do(Lo.set(-.5,-.5,0),Ws,o,Gs,i,r),Do(Pr.set(.5,-.5,0),Ws,o,Gs,i,r),Do(No.set(.5,.5,0),Ws,o,Gs,i,r),ju.set(0,0),Ic.set(1,0),Ju.set(1,1);let a=t.ray.intersectTriangle(Lo,Pr,No,!1,Rr);if(a===null&&(Do(Pr.set(-.5,.5,0),Ws,o,Gs,i,r),Ic.set(0,1),a=t.ray.intersectTriangle(Lo,No,Pr,!1,Rr),a===null))return;let c=t.ray.origin.distanceTo(Rr);c<t.near||c>t.far||e.push({distance:c,point:Rr.clone(),uv:hi.getInterpolation(Rr,Lo,Pr,No,ju,Ic,Ju,new re),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Do(s,t,e,n,i,r){qs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ir.x=r*qs.x-i*qs.y,Ir.y=i*qs.x+r*qs.y):Ir.copy(qs),s.copy(t),s.x+=Ir.x,s.y+=Ir.y,s.applyMatrix4(Rd)}var kr=class extends Zn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ha=new Y,ua=new Y,Ku=new ke,Lr=new Ur,Bo=new hs,Pc=new Y,Qu=new Y,zl=class extends en{constructor(t=new qe,e=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ha.fromBufferAttribute(e,i-1),ua.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ha.distanceTo(ua);t.setAttribute("lineDistance",new Te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(i),Bo.radius+=r,t.ray.intersectsSphere(Bo)===!1)return;Ku.copy(i).invert(),Lr.copy(t.ray).applyMatrix4(Ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),w=Fo(this,t,Lr,c,p,y);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=Fo(this,t,Lr,c,x,g);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=Fo(this,t,Lr,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Fo(this,t,Lr,c,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fo(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(ha.fromBufferAttribute(o,i),ua.fromBufferAttribute(o,r),e.distanceSqToSegment(ha,ua,Pc,Qu)>n)return;Pc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Pc);if(!(c<t.near||c>t.far))return{distance:c,point:Qu.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var td=new Y,ed=new Y,da=class extends zl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)td.fromBufferAttribute(e,i),ed.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+td.distanceTo(ed);t.setAttribute("lineDistance",new Te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var us=class extends Zn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nd=new ke,kl=new Ur,Uo=new hs,zo=new Y,rr=class extends en{constructor(t=new qe,e=new us){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(i),Uo.radius+=r,t.ray.intersectsSphere(Uo)===!1)return;nd.copy(i).invert(),kl.copy(t.ray).applyMatrix4(nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);zo.fromBufferAttribute(u,g),id(zo,g,c,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)zo.fromBufferAttribute(u,m),id(zo,m,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function id(s,t,e,n,i,r,o){let a=kl.distanceSqToPoint(s);if(a<e){let c=new Y;kl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Je=class extends wn{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fa=class s extends qe{constructor(t=[new re(0,-.5),new re(.5,0),new re(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=pn(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new Y,d=new re,f=new Y,m=new Y,x=new Y,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=e;y++){let w=n+y*h*i,b=Math.sin(w),I=Math.cos(w);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*b,u.y=t[A].y,u.z=t[A].x*I,o.push(u.x,u.y,u.z),d.x=y/e,d.y=A/(t.length-1),a.push(d.x,d.y);let L=c[3*A+0]*b,E=c[3*A+1],_=c[3*A+0]*I;l.push(L,E,_)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let b=w+y*t.length,I=b,A=b+t.length,L=b+t.length+1,E=b+1;r.push(I,A,E),r.push(L,E,A)}this.setIndex(r),this.setAttribute("position",new Te(o,3)),this.setAttribute("uv",new Te(a,2)),this.setAttribute("normal",new Te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Or=class s extends qe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new Y,h=new re;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(a,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},or=class s extends qe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Te(u,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(f,2));function y(){let b=new Y,I=new Y,A=0,L=(e-t)/n;for(let E=0;E<=r;E++){let _=[],v=E/r,R=v*(e-t)+t;for(let z=0;z<=i;z++){let D=z/i,N=D*c+a,O=Math.sin(N),C=Math.cos(N);I.x=R*O,I.y=-v*n+g,I.z=R*C,u.push(I.x,I.y,I.z),b.set(O,L,C).normalize(),d.push(b.x,b.y,b.z),f.push(D,1-v),_.push(m++)}x.push(_)}for(let E=0;E<i;E++)for(let _=0;_<r;_++){let v=x[_][E],R=x[_+1][E],z=x[_+1][E+1],D=x[_][E+1];(t>0||_!==0)&&(h.push(v,R,D),A+=3),(e>0||_!==r-1)&&(h.push(R,z,D),A+=3)}l.addGroup(p,A,0),p+=A}function w(b){let I=m,A=new re,L=new Y,E=0,_=b===!0?t:e,v=b===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),m++;let R=m;for(let z=0;z<=i;z++){let N=z/i*c+a,O=Math.cos(N),C=Math.sin(N);L.x=_*C,L.y=g*v,L.z=_*O,u.push(L.x,L.y,L.z),d.push(0,v,0),A.x=O*.5+.5,A.y=C*.5*v+.5,f.push(A.x,A.y),m++}for(let z=0;z<i;z++){let D=I+z,N=R+z;b===!0?h.push(N,N+1,D):h.push(N+1,N,D),E+=3}l.addGroup(p,E,b===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ko=new Y,Oo=new Y,Lc=new Y,Ho=new hi,pa=class extends qe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos($o*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:g,c:p}=Ho;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Ho.getNormal(Lc),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let w=(y+1)%3,b=u[y],I=u[w],A=Ho[h[y]],L=Ho[h[w]],E=`${b}_${I}`,_=`${I}_${b}`;_ in d&&d[_]?(Lc.dot(d[_].normal)<=r&&(f.push(A.x,A.y,A.z),f.push(L.x,L.y,L.z)),d[_]=null):E in d||(d[E]={index0:l[y],index1:l[w],normal:Lc.clone()})}}for(let m in d)if(d[m]){let{index0:x,index1:g}=d[m];ko.fromBufferAttribute(a,x),Oo.fromBufferAttribute(a,g),f.push(ko.x,ko.y,ko.z),f.push(Oo.x,Oo.y,Oo.z)}this.setAttribute("position",new Te(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var ma=class s extends qe{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/i,f=new Y,m=new re;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,w=y,b=y+n+1,I=y+n+2,A=y+1;a.push(w,b,A),a.push(b,I,A)}}this.setIndex(a),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Un=class s extends qe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new Y,d=new Y,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],w=p/n,b=0;p===0&&o===0?b=.5/e:p===n&&c===Math.PI&&(b=-.5/e);for(let I=0;I<=e;I++){let A=I/e;u.x=-t*Math.cos(i+A*r)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(i+A*r)*Math.sin(o+w*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(A+b,1-w),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let w=h[p][y+1],b=h[p][y],I=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&f.push(w,b,A),(p!==n-1||c<Math.PI)&&f.push(b,I,A)}this.setIndex(f),this.setAttribute("position",new Te(m,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zn=class s extends qe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new Y,u=new Y,d=new Y;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let x=m/i*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,y=(i+1)*f+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ke=class extends Zn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vd,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Vo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function qy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ar=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ol=class extends ar{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case nu:r=t,a=2*e-n;break;case iu:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nu:o=t,c=2*n-e;break;case iu:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,w=(-1-f)*g+(1.5+f)*x+.5*m,b=f*g-f*x;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+y*o[l+I]+w*o[c+I]+b*o[u+I];return r}},Hl=class extends ar{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Vl=class extends ar{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},kn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vo(e,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vo(t.times,Array),values:Vo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ol(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zo:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case nc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&qy(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===nc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=yl;var ds=class extends kn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Zo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends kn{};Gl.prototype.ValueTypeName="color";var Wl=class extends kn{};Wl.prototype.ValueTypeName="number";var ql=class extends ar{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Fn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ga=class extends kn{InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends kn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Zo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends kn{};Xl.prototype.ValueTypeName="vector";var Yl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Xy=new Yl,$l=class{constructor(t){this.manager=t!==void 0?t:Xy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xa=class extends Hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Nc=new ke,sd=new Y,rd=new Y,Zl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(sd),rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rd),e.updateMatrixWorld(),Nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var jl=class extends Zl{constructor(){super(new ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qi=class extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new jl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},cr=class extends Hr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var oh="\\[\\]\\.:\\/",Yy=new RegExp("["+oh+"]","g"),ah="[^"+oh+"]",$y="[^"+oh.replace("\\.","")+"]",Zy=/((?:WC+[\/:])*)/.source.replace("WC",ah),jy=/(WCOD+)?/.source.replace("WCOD",$y),Jy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),Ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),Qy=new RegExp("^"+Zy+jy+Jy+Ky+"$"),tv=["material","materials","bones","map"],Jl=class{constructor(t,e,n){let i=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yy,"")}static parseTrackName(t){let e=Qy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);tv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Jl;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _M=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kl);var Bh={};op(Bh,{AABB:()=>Fe,ArrayCollisionMatrix:()=>$r,BODY_SLEEP_STATES:()=>Ha,BODY_TYPES:()=>Oa,Body:()=>pe,Box:()=>jr,Broadphase:()=>pr,COLLISION_TYPES:()=>Ne,ConeTwistConstraint:()=>yh,Constraint:()=>gr,ContactEquation:()=>Yi,ContactMaterial:()=>Qr,ConvexPolyhedron:()=>ys,Cylinder:()=>Eh,DistanceConstraint:()=>vh,Equation:()=>Ti,EventTarget:()=>Zr,FrictionEquation:()=>Kr,GSSolver:()=>Ba,GridBroadphase:()=>mh,Heightfield:()=>Ch,HingeConstraint:()=>La,JacobianElement:()=>Jr,LockConstraint:()=>_h,Mat3:()=>Ei,Material:()=>to,NaiveBroadphase:()=>Ia,Narrowphase:()=>za,ObjectCollisionMatrix:()=>ph,Particle:()=>Th,Plane:()=>Ah,PointToPointConstraint:()=>xr,Pool:()=>Fa,Quaternion:()=>nn,RAY_MODES:()=>Va,Ray:()=>Sn,RaycastResult:()=>$i,RaycastVehicle:()=>Mh,RigidVehicle:()=>wh,RotationalEquation:()=>Si,RotationalMotorEquation:()=>Pa,SAPBroadphase:()=>gh,SHAPE_TYPES:()=>nf,SPHSystem:()=>Sh,Shape:()=>Nt,Solver:()=>eo,Sphere:()=>Da,SplitSolver:()=>Lh,Spring:()=>bh,Transform:()=>_e,Trimesh:()=>Ph,Vec3:()=>M,Vec3Pool:()=>Ua,WheelInfo:()=>Na,World:()=>Dh});var ph=class{constructor(){this.matrix={}}get(t,e){let{id:n}=t,{id:i}=e;if(i>n){let r=i;i=n,n=r}return`${n}-${i}`in this.matrix}set(t,e,n){let{id:i}=t,{id:r}=e;if(r>i){let o=r;r=i,i=o}n?this.matrix[`${i}-${r}`]=!0:delete this.matrix[`${i}-${r}`]}reset(){this.matrix={}}setNumObjects(t){}},Ei=class s{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new M);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new M);let n=this.elements,i=t.x,r=t.y,o=t.z;return e.x=n[0]*i+n[1]*r+n[2]*o,e.y=n[3]*i+n[4]*r+n[5]*o,e.z=n[6]*i+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new s);let n=this.elements,i=t.elements,r=e.elements,o=n[0],a=n[1],c=n[2],l=n[3],h=n[4],u=n[5],d=n[6],f=n[7],m=n[8],x=i[0],g=i[1],p=i[2],y=i[3],w=i[4],b=i[5],I=i[6],A=i[7],L=i[8];return r[0]=o*x+a*y+c*I,r[1]=o*g+a*w+c*A,r[2]=o*p+a*b+c*L,r[3]=l*x+h*y+u*I,r[4]=l*g+h*w+u*A,r[5]=l*p+h*b+u*L,r[6]=d*x+f*y+m*I,r[7]=d*g+f*w+m*A,r[8]=d*p+f*b+m*L,e}scale(t,e){e===void 0&&(e=new s);let n=this.elements,i=e.elements;for(let r=0;r!==3;r++)i[3*r+0]=t.x*n[3*r+0],i[3*r+1]=t.y*n[3*r+1],i[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new M);let n=3,i=4,r=[],o,a;for(o=0;o<n*i;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+i*a]=this.elements[o+3*a];r[3+4*0]=t.x,r[3+4*1]=t.y,r[3+4*2]=t.z;let c=3,l=c,h,u=4,d;do{if(o=l-c,r[o+i*o]===0){for(a=o+1;a<l;a++)if(r[o+i*a]!==0){h=u;do d=u-h,r[d+i*o]+=r[d+i*a];while(--h);break}}if(r[o+i*o]!==0)for(a=o+1;a<l;a++){let f=r[o+i*a]/r[o+i*o];h=u;do d=u-h,r[d+i*a]=d<=o?0:r[d+i*a]-r[d+i*o]*f;while(--h)}}while(--c);if(e.z=r[2*i+3]/r[2*i+2],e.y=(r[1*i+3]-r[1*i+2]*e.z)/r[1*i+1],e.x=(r[0*i+3]-r[0*i+2]*e.z-r[0*i+1]*e.y)/r[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="",e=",";for(let n=0;n<9;n++)t+=this.elements[n]+e;return t}reverse(t){t===void 0&&(t=new s);let e=3,n=6,i=ev,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)i[r+n*o]=this.elements[r+3*o];i[3+6*0]=1,i[3+6*1]=0,i[3+6*2]=0,i[4+6*0]=0,i[4+6*1]=1,i[4+6*2]=0,i[5+6*0]=0,i[5+6*1]=0,i[5+6*2]=1;let a=3,c=a,l,h=n,u;do{if(r=c-a,i[r+n*r]===0){for(o=r+1;o<c;o++)if(i[r+n*o]!==0){l=h;do u=h-l,i[u+n*r]+=i[u+n*o];while(--l);break}}if(i[r+n*r]!==0)for(o=r+1;o<c;o++){let d=i[r+n*o]/i[r+n*r];l=h;do u=h-l,i[u+n*o]=u<=r?0:i[u+n*o]-i[u+n*r]*d;while(--l)}}while(--a);r=2;do{o=r-1;do{let d=i[r+n*o]/i[r+n*r];l=n;do u=n-l,i[u+n*o]=i[u+n*o]-i[u+n*r]*d;while(--l)}while(o--)}while(--r);r=2;do{let d=1/i[r+n*r];l=n;do u=n-l,i[u+n*r]=i[u+n*r]*d;while(--l)}while(r--);r=2;do{o=2;do{if(u=i[e+o+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,u)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,r=t.w,o=e+e,a=n+n,c=i+i,l=e*o,h=e*a,u=e*c,d=n*a,f=n*c,m=i*c,x=r*o,g=r*a,p=r*c,y=this.elements;return y[3*0+0]=1-(d+m),y[3*0+1]=h-p,y[3*0+2]=u+g,y[3*1+0]=h+p,y[3*1+1]=1-(l+m),y[3*1+2]=f-x,y[3*2+0]=u-g,y[3*2+1]=f+x,y[3*2+2]=1-(l+d),this}transpose(t){t===void 0&&(t=new s);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},ev=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],M=class s{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new s);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z;return e.x=a*r-c*i,e.y=c*n-o*r,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new s(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new s(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Ei([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=Math.sqrt(e*e+n*n+i*i);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=i*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z;return e.x=t*n,e.y=t*i,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new s),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new s),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=nv,r=1/n;i.set(this.x*r,this.y*r,this.z*r);let o=iv;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,r=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Id),Id.almostEquals(t,e)}clone(){return new s(this.x,this.y,this.z)}};M.ZERO=new M(0,0,0);M.UNIT_X=new M(1,0,0);M.UNIT_Y=new M(0,1,0);M.UNIT_Z=new M(0,0,1);var nv=new M,iv=new M,Id=new M,Fe=class s{constructor(t){t===void 0&&(t={}),this.lowerBound=new M,this.upperBound=new M,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let c=1;c<t.length;c++){let l=t[c];a&&(a.vmult(l,Pd),l=Pd),l.x>o.x&&(o.x=l.x),l.x<r.x&&(r.x=l.x),l.y>o.y&&(o.y=l.y),l.y<r.y&&(r.y=l.y),l.z>o.z&&(o.z=l.z),l.z<r.z&&(r.z=l.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),i&&(r.x-=i,r.y-=i,r.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new s().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound,o=i.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=i.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,c=i.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&c}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,r=t.upperBound;return e.x<=i.x&&n.x>=r.x&&e.y<=i.y&&n.y>=r.y&&e.z<=i.z&&n.z>=r.z}getCorners(t,e,n,i,r,o,a,c){let l=this.lowerBound,h=this.upperBound;t.copy(l),e.set(h.x,l.y,l.z),n.set(h.x,h.y,l.z),i.set(l.x,h.y,h.z),r.set(h.x,l.y,h.z),o.set(l.x,h.y,l.z),a.set(l.x,l.y,h.z),c.copy(h)}toLocalFrame(t,e){let n=Ld,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],u=n[7];this.getCorners(i,r,o,a,c,l,h,u);for(let d=0;d!==8;d++){let f=n[d];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Ld,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],h=n[6],u=n[7];this.getCorners(i,r,o,a,c,l,h,u);for(let d=0;d!==8;d++){let f=n[d];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,c=(this.upperBound.x-n.x)*i,l=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*o,d=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,c),Math.min(l,h)),Math.min(u,d)),m=Math.min(Math.min(Math.max(a,c),Math.max(l,h)),Math.max(u,d));return!(m<0||f>m)}},Pd=new M,Ld=[new M,new M,new M,new M,new M,new M,new M,new M],$r=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:r}=e;if(r>i){let o=r;r=i,i=o}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Zr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,t)}return this}},nn=class s{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new M),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=sv,i=rv;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new s);let n=this.x,i=this.y,r=this.z,o=this.w,a=t.x,c=t.y,l=t.z,h=t.w;return e.x=n*h+o*a+i*l-r*c,e.y=i*h+o*c+r*a-n*l,e.z=r*h+o*l+n*c-i*a,e.w=o*h-n*a-i*c-r*l,e}inverse(t){t===void 0&&(t=new s);let e=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new M);let n=t.x,i=t.y,r=t.z,o=this.x,a=this.y,c=this.z,l=this.w,h=l*n+a*r-c*i,u=l*i+c*n-o*r,d=l*r+o*i-a*n,f=-o*n-a*i-c*r;return e.x=h*l+f*-o+u*-c-d*-a,e.y=u*l+f*-a+d*-o-h*-c,e.z=d*l+f*-c+h*-a-u*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,r,o=this.x,a=this.y,c=this.z,l=this.w;switch(e){case"YZX":let h=o*a+c*l;if(h>.499&&(n=2*Math.atan2(o,l),i=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,l),i=-Math.PI/2,r=0),n===void 0){let u=o*o,d=a*a,f=c*c;n=Math.atan2(2*a*l-2*o*c,1-2*d-2*f),i=Math.asin(2*h),r=Math.atan2(2*o*l-2*a*c,1-2*u-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=r}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),c=Math.sin(t/2),l=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="YXZ"?(this.x=c*o*a+r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="ZXY"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a-c*l*h):i==="ZYX"?(this.x=c*o*a-r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a+c*l*h):i==="YZX"?(this.x=c*o*a+r*l*h,this.y=r*l*a+c*o*h,this.z=r*o*h-c*l*a,this.w=r*o*a-c*l*h):i==="XZY"&&(this.x=c*o*a-r*l*h,this.y=r*l*a-c*o*h,this.z=r*o*h+c*l*a,this.w=r*o*a+c*l*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new s);let i=this.x,r=this.y,o=this.z,a=this.w,c=t.x,l=t.y,h=t.z,u=t.w,d,f,m,x,g;return f=i*c+r*l+o*h+a*u,f<0&&(f=-f,c=-c,l=-l,h=-h,u=-u),1-f>1e-6?(d=Math.acos(f),m=Math.sin(d),x=Math.sin((1-e)*d)/m,g=Math.sin(e*d)/m):(x=1-e,g=e),n.x=x*i+g*c,n.y=x*r+g*l,n.z=x*o+g*h,n.w=x*a+g*u,n}integrate(t,e,n,i){i===void 0&&(i=new s);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,c=this.x,l=this.y,h=this.z,u=this.w,d=e*.5;return i.x+=d*(r*u+o*h-a*l),i.y+=d*(o*u+a*c-r*h),i.z+=d*(a*u+r*l-o*c),i.w+=d*(-r*c-o*l-a*h),i}},sv=new M,rv=new M,nf={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Nt=class s{constructor(t){t===void 0&&(t={}),this.id=s.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Nt.idCounter=0;Nt.types=nf;var _e=class s{constructor(t){t===void 0&&(t={}),this.position=new M,this.quaternion=new nn,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return s.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return s.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new M),n.vsub(t,i),e.conjugate(Nd),Nd.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new M),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new M),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new M),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},Nd=new nn,ys=class s extends Nt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:o}=t;super({type:Nt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new M;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let c=0;c!==a;c++){let l=(c+1)%a;e[o[c]].vsub(e[o[l]],i),i.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(i)||n[u].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new M;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];s.computeNormal(i,r,o,e)}static computeNormal(t,e,n,i){let r=new M,o=new M;e.vsub(t,o),n.vsub(e,r),r.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,r,o,a,c,l){let h=new M,u=-1,d=-Number.MAX_VALUE;for(let m=0;m<n.faces.length;m++){h.copy(n.faceNormals[m]),r.vmult(h,h);let x=h.dot(o);x>d&&(d=x,u=m)}let f=[];for(let m=0;m<n.faces[u].length;m++){let x=n.vertices[n.faces[u][m]],g=new M;g.copy(x),r.vmult(g,g),i.vadd(g,g),f.push(g)}u>=0&&this.clipFaceAgainstHull(o,t,e,f,a,c,l)}findSeparatingAxis(t,e,n,i,r,o,a,c){let l=new M,h=new M,u=new M,d=new M,f=new M,m=new M,x=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let p=0;p!==g.uniqueAxes.length;p++){n.vmult(g.uniqueAxes[p],l);let y=g.testSepAxis(l,t,e,n,i,r);if(y===!1)return!1;y<x&&(x=y,o.copy(l))}else{let p=a?a.length:g.faces.length;for(let y=0;y<p;y++){let w=a?a[y]:y;l.copy(g.faceNormals[w]),n.vmult(l,l);let b=g.testSepAxis(l,t,e,n,i,r);if(b===!1)return!1;b<x&&(x=b,o.copy(l))}}if(t.uniqueAxes)for(let p=0;p!==t.uniqueAxes.length;p++){r.vmult(t.uniqueAxes[p],h);let y=g.testSepAxis(h,t,e,n,i,r);if(y===!1)return!1;y<x&&(x=y,o.copy(h))}else{let p=c?c.length:t.faces.length;for(let y=0;y<p;y++){let w=c?c[y]:y;h.copy(t.faceNormals[w]),r.vmult(h,h);let b=g.testSepAxis(h,t,e,n,i,r);if(b===!1)return!1;b<x&&(x=b,o.copy(h))}}for(let p=0;p!==g.uniqueEdges.length;p++){n.vmult(g.uniqueEdges[p],d);for(let y=0;y!==t.uniqueEdges.length;y++)if(r.vmult(t.uniqueEdges[y],f),d.cross(f,m),!m.almostZero()){m.normalize();let w=g.testSepAxis(m,t,e,n,i,r);if(w===!1)return!1;w<x&&(x=w,o.copy(m))}}return i.vsub(e,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,r,o){let a=this;s.project(a,t,n,i,ch),s.project(e,t,r,o,lh);let c=ch[0],l=ch[1],h=lh[0],u=lh[1];if(c<u||h<l)return!1;let d=c-u,f=h-l;return d<f?d:f}calculateLocalInertia(t,e){let n=new M,i=new M;this.computeLocalAABB(i,n);let r=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,r,o,a){let c=new M,l=new M,h=new M,u=new M,d=new M,f=new M,m=new M,x=new M,g=this,p=[],y=i,w=p,b=-1,I=Number.MAX_VALUE;for(let v=0;v<g.faces.length;v++){c.copy(g.faceNormals[v]),n.vmult(c,c);let R=c.dot(t);R<I&&(I=R,b=v)}if(b<0)return;let A=g.faces[b];A.connectedFaces=[];for(let v=0;v<g.faces.length;v++)for(let R=0;R<g.faces[v].length;R++)A.indexOf(g.faces[v][R])!==-1&&v!==b&&A.connectedFaces.indexOf(v)===-1&&A.connectedFaces.push(v);let L=A.length;for(let v=0;v<L;v++){let R=g.vertices[A[v]],z=g.vertices[A[(v+1)%L]];R.vsub(z,l),h.copy(l),n.vmult(h,h),e.vadd(h,h),u.copy(this.faceNormals[b]),n.vmult(u,u),e.vadd(u,u),h.cross(u,d),d.negate(d),f.copy(R),n.vmult(f,f),e.vadd(f,f);let D=A.connectedFaces[v];m.copy(this.faceNormals[D]);let N=this.getPlaneConstantOfFace(D);x.copy(m),n.vmult(x,x);let O=N-x.dot(e);for(this.clipFaceAgainstPlane(y,w,x,O);y.length;)y.shift();for(;w.length;)y.push(w.shift())}m.copy(this.faceNormals[b]);let E=this.getPlaneConstantOfFace(b);x.copy(m),n.vmult(x,x);let _=E-x.dot(e);for(let v=0;v<y.length;v++){let R=x.dot(y[v])+_;if(R<=r&&(console.log(`clamped: depth=${R} to minDist=${r}`),R=r),R<=o){let z=y[v];if(R<=1e-6){let D={point:z,normal:x,depth:R};a.push(D)}}}}clipFaceAgainstPlane(t,e,n,i){let r,o,a=t.length;if(a<2)return e;let c=t[t.length-1],l=t[0];r=n.dot(c)+i;for(let h=0;h<a;h++){if(l=t[h],o=n.dot(l)+i,r<0)if(o<0){let u=new M;u.copy(l),e.push(u)}else{let u=new M;c.lerp(l,r/(r-o),u),e.push(u)}else if(o<0){let u=new M;c.lerp(l,r/(r-o),u),e.push(u),e.push(l)}c=l,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new M);let n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],i[r]),t.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let r=n[i];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new M);let n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let r=this.vertices,o,a,c,l,h,u,d=new M;for(let f=0;f<r.length;f++){d.copy(r[f]),e.vmult(d,d),t.vadd(d,d);let m=d;(o===void 0||m.x<o)&&(o=m.x),(l===void 0||m.x>l)&&(l=m.x),(a===void 0||m.y<a)&&(a=m.y),(h===void 0||m.y>h)&&(h=m.y),(c===void 0||m.z<c)&&(c=m.z),(u===void 0||m.z>u)&&(u=m.z)}n.set(o,a,c),i.set(l,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new M);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let r=0;r<n;r++){let o=i[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=i[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,r=null,o=new M;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let c=i[a],l=e[n[a][0]],h=new M;t.vsub(l,h);let u=c.dot(h),d=new M;o.vsub(l,d);let f=c.dot(d);if(u<0&&f>0||u>0&&f<0)return!1}return r?1:-1}static project(t,e,n,i,r){let o=t.vertices.length,a=av,c=0,l=0,h=cv,u=t.vertices;h.setZero(),_e.vectorToLocalFrame(n,i,e,a),_e.pointToLocalFrame(n,i,h,h);let d=h.dot(a);l=c=u[0].dot(a);for(let f=1;f<o;f++){let m=u[f].dot(a);m>c&&(c=m),m<l&&(l=m)}if(l-=d,c-=d,l>c){let f=l;l=c,c=f}r[0]=c,r[1]=l}},ch=[],lh=[],ov=new M,av=new M,cv=new M,jr=class s extends Nt{constructor(t){super({type:Nt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=M,r=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],c=new ys({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=c,c.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new M),s.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<r.length;o++)Xi.set(r[o][0],r[o][1],r[o][2]),e.vmult(Xi,Xi),t.vadd(Xi,Xi),n(Xi.x,Xi.y,Xi.z)}calculateWorldAABB(t,e,n,i){let r=this.halfExtents;Kn[0].set(r.x,r.y,r.z),Kn[1].set(-r.x,r.y,r.z),Kn[2].set(-r.x,-r.y,r.z),Kn[3].set(-r.x,-r.y,-r.z),Kn[4].set(r.x,-r.y,-r.z),Kn[5].set(r.x,r.y,-r.z),Kn[6].set(-r.x,r.y,-r.z),Kn[7].set(r.x,-r.y,r.z);let o=Kn[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let c=Kn[a];e.vmult(c,c),t.vadd(c,c);let l=c.x,h=c.y,u=c.z;l>i.x&&(i.x=l),h>i.y&&(i.y=h),u>i.z&&(i.z=u),l<n.x&&(n.x=l),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},Xi=new M,Kn=[new M,new M,new M,new M,new M,new M,new M,new M],Oa={DYNAMIC:1,STATIC:2,KINEMATIC:4},Ha={AWAKE:0,SLEEPY:1,SLEEPING:2},pe=class s extends Zr{constructor(t){t===void 0&&(t={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new M,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new M,this.previousPosition=new M,this.interpolatedPosition=new M,this.initPosition=new M,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new M,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new M,this.force=new M;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?s.STATIC:s.DYNAMIC,typeof t.type==typeof s.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new M,this.quaternion=new nn,this.initQuaternion=new nn,this.previousQuaternion=new nn,this.interpolatedQuaternion=new nn,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new M,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new M,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new M,this.invInertia=new M,this.invInertiaWorld=new Ei,this.invMassSolve=0,this.invInertiaSolve=new M,this.invInertiaWorldSolve=new Ei,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new M(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new M(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Fe,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new M,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,t===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===s.AWAKE&&n<i?(this.sleepState=s.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(s.sleepyEvent)):e===s.SLEEPY&&n>i?this.wakeUp():e===s.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new M),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new M),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new M),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new M,r=new nn;return e&&i.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),c=o.boundingSphereRadius;a+c>i&&(i=a+c)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,r=lv,o=hv,a=this.quaternion,c=this.aabb,l=uv;for(let h=0;h!==i;h++){let u=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),u.calculateWorldAABB(r,o,l.lowerBound,l.upperBound),h===0?c.copy(l):c.extend(l)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=dv,i=fv;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new M),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=mv;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new M),this.type!==s.DYNAMIC)return;let n=gv,i=xv;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new M),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=e,i=yv;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let r=vv;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new M),this.type!==s.DYNAMIC)return;let n=_v,i=bv;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=Mv;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),jr.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new M;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let i=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,c=this.torque,l=this.quaternion,h=this.invMass,u=this.invInertiaWorld,d=this.linearFactor,f=h*t;i.x+=a.x*f*d.x,i.y+=a.y*f*d.y,i.z+=a.z*f*d.z;let m=u.elements,x=this.angularFactor,g=c.x*x.x,p=c.y*x.y,y=c.z*x.z;r.x+=t*(m[0]*g+m[1]*p+m[2]*y),r.y+=t*(m[3]*g+m[4]*p+m[5]*y),r.z+=t*(m[6]*g+m[7]*p+m[8]*y),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),e&&(n?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};pe.idCounter=0;pe.COLLIDE_EVENT_NAME="collide";pe.DYNAMIC=Oa.DYNAMIC;pe.STATIC=Oa.STATIC;pe.KINEMATIC=Oa.KINEMATIC;pe.AWAKE=Ha.AWAKE;pe.SLEEPY=Ha.SLEEPY;pe.SLEEPING=Ha.SLEEPING;pe.wakeupEvent={type:"wakeup"};pe.sleepyEvent={type:"sleepy"};pe.sleepEvent={type:"sleep"};var lv=new M,hv=new nn,uv=new Fe,dv=new Ei,fv=new Ei,pv=new Ei,mv=new M,gv=new M,xv=new M,yv=new M,vv=new M,_v=new M,bv=new M,Mv=new M,pr=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!(!(t.collisionFilterGroup&e.collisionFilterMask)||!(e.collisionFilterGroup&t.collisionFilterMask)||(t.type&pe.STATIC||t.sleepState===pe.SLEEPING)&&(e.type&pe.STATIC||e.sleepState===pe.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let r=wv;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=Sv,i=Ev,r=Tv,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let c=i[a].id,l=r[a].id,h=c<l?`${c},${l}`:`${l},${c}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let c=n.keys.pop(),l=n[c];t.push(i[l]),e.push(r[l]),delete n[c]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new M;t.position.vsub(e.position,n);let i=t.shapes[0],r=e.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},wv=new M;new M;new nn;new M;var Sv={keys:[]},Ev=[],Tv=[];new M;var mh=class extends pr{constructor(t,e,n,i,r){t===void 0&&(t=new M(100,100,100)),e===void 0&&(e=new M(-100,-100,-100)),n===void 0&&(n=10),i===void 0&&(i=10),r===void 0&&(r=10),super(),this.nx=n,this.ny=i,this.nz=r,this.aabbMin=t,this.aabbMax=e;let o=this.nx*this.ny*this.nz;if(o<=0)throw"GridBroadphase: Each dimension's n must be >0";this.bins=[],this.binLengths=[],this.bins.length=o,this.binLengths.length=o;for(let a=0;a<o;a++)this.bins[a]=[],this.binLengths[a]=0}collisionPairs(t,e,n){let i=t.bodies.length,r=t.bodies,o=this.aabbMax,a=this.aabbMin,c=this.nx,l=this.ny,h=this.nz,u=l*h,d=h,f=1,m=o.x,x=o.y,g=o.z,p=a.x,y=a.y,w=a.z,b=c/(m-p),I=l/(x-y),A=h/(g-w),L=(m-p)/c,E=(x-y)/l,_=(g-w)/h,v=Math.sqrt(L*L+E*E+_*_)*.5,R=Nt.types,z=R.SPHERE,D=R.PLANE;R.BOX,R.COMPOUND,R.CONVEXPOLYHEDRON;let N=this.bins,O=this.binLengths,C=this.bins.length;for(let X=0;X!==C;X++)O[X]=0;let U=Math.ceil;function F(X,K,at,rt,wt,G,ht){let yt=(X-p)*b|0,xt=(K-y)*I|0,zt=(at-w)*A|0,Ft=U((rt-p)*b),Ct=U((wt-y)*I),Yt=U((G-w)*A);yt<0?yt=0:yt>=c&&(yt=c-1),xt<0?xt=0:xt>=l&&(xt=l-1),zt<0?zt=0:zt>=h&&(zt=h-1),Ft<0?Ft=0:Ft>=c&&(Ft=c-1),Ct<0?Ct=0:Ct>=l&&(Ct=l-1),Yt<0?Yt=0:Yt>=h&&(Yt=h-1),yt*=u,xt*=d,zt*=f,Ft*=u,Ct*=d,Yt*=f;for(let ee=yt;ee<=Ft;ee+=u)for(let ge=xt;ge<=Ct;ge+=d)for(let W=zt;W<=Yt;W+=f){let Pe=ee+ge+W;N[Pe][O[Pe]++]=ht}}for(let X=0;X!==i;X++){let K=r[X],at=K.shapes[0];switch(at.type){case z:{let rt=at,wt=K.position.x,G=K.position.y,ht=K.position.z,yt=rt.radius;F(wt-yt,G-yt,ht-yt,wt+yt,G+yt,ht+yt,K);break}case D:{let rt=at;rt.worldNormalNeedsUpdate&&rt.computeWorldNormal(K.quaternion);let wt=rt.worldNormal,G=p+L*.5-K.position.x,ht=y+E*.5-K.position.y,yt=w+_*.5-K.position.z,xt=Av;xt.set(G,ht,yt);for(let zt=0,Ft=0;zt!==c;zt++,Ft+=u,xt.y=ht,xt.x+=L)for(let Ct=0,Yt=0;Ct!==l;Ct++,Yt+=d,xt.z=yt,xt.y+=E)for(let ee=0,ge=0;ee!==h;ee++,ge+=f,xt.z+=_)if(xt.dot(wt)<v){let W=Ft+Yt+ge;N[W][O[W]++]=K}break}default:{K.aabbNeedsUpdate&&K.updateAABB(),F(K.aabb.lowerBound.x,K.aabb.lowerBound.y,K.aabb.lowerBound.z,K.aabb.upperBound.x,K.aabb.upperBound.y,K.aabb.upperBound.z,K);break}}}for(let X=0;X!==C;X++){let K=O[X];if(K>1){let at=N[X];for(let rt=0;rt!==K;rt++){let wt=at[rt];for(let G=0;G!==rt;G++){let ht=at[G];this.needBroadphaseCollision(wt,ht)&&this.intersectionTest(wt,ht,e,n)}}}}this.makePairsUnique(e,n)}},Av=new M;new M;var Ia=class extends pr{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,r=i.length,o,a;for(let c=0;c!==r;c++)for(let l=0;l!==c;l++)o=i[c],a=i[l],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let r=t.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},$i=class{constructor(){this.rayFromWorld=new M,this.rayToWorld=new M,this.hitNormalWorld=new M,this.hitPointWorld=new M,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=o,this.distance=a}},sf,rf,of,af,cf,lf,hf,Va={CLOSEST:1,ANY:2,ALL:4};sf=Nt.types.SPHERE;rf=Nt.types.PLANE;of=Nt.types.BOX;af=Nt.types.CYLINDER;cf=Nt.types.CONVEXPOLYHEDRON;lf=Nt.types.HEIGHTFIELD;hf=Nt.types.TRIMESH;var Sn=class s{get[sf](){return this._intersectSphere}get[rf](){return this._intersectPlane}get[of](){return this._intersectBox}get[af](){return this._intersectConvex}get[cf](){return this._intersectConvex}get[lf](){return this._intersectHeightfield}get[hf](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new M),e===void 0&&(e=new M),this.from=t.clone(),this.to=e.clone(),this.direction=new M,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new $i,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||s.ANY,this.result=e.result||new $i,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Dd),hh.length=0,t.broadphase.aabbQuery(t,Dd,hh),this.intersectBodies(hh),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||!(this.collisionFilterGroup&t.collisionFilterMask)||!(t.collisionFilterGroup&this.collisionFilterMask))return;let i=Cv,r=Rv;for(let o=0,a=t.shapes.length;o<a;o++){let c=t.shapes[o];if(!(n&&!c.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(c,r,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let r=this.from;if(qv(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,r)}_intersectPlane(t,e,n,i,r){let o=this.from,a=this.to,c=this.direction,l=new M(0,0,1);e.vmult(l,l);let h=new M;o.vsub(n,h);let u=h.dot(l);a.vsub(n,h);let d=h.dot(l);if(u*d>0||o.distanceTo(a)<u)return;let f=l.dot(c);if(Math.abs(f)<this.precision)return;let m=new M,x=new M,g=new M;o.vsub(n,m);let p=-l.dot(m)/f;c.scale(p,x),o.vadd(x,g),this.reportIntersection(l,g,r,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,r=this.from;e.x=Math.min(i.x,r.x),e.y=Math.min(i.y,r.y),e.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(t,e,n,i,r){t.data,t.elementSize;let o=Iv;o.from.copy(this.from),o.to.copy(this.to),_e.pointToLocalFrame(n,e,o.from,o.from),_e.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=Pv,c,l,h,u;c=l=0,h=u=t.data.length-1;let d=new Fe;o.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),c=Math.max(c,a[0]),l=Math.max(l,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let f=c;f<h;f++)for(let m=l;m<u;m++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,m,d),!!d.overlapsRay(o)){if(t.getConvexTrianglePillar(f,m,!1),_e.pointToWorldFrame(n,e,t.pillarOffset,ba),this._intersectConvex(t.pillarConvex,e,ba,i,r,Bd),this.result.shouldStop)return;t.getConvexTrianglePillar(f,m,!0),_e.pointToWorldFrame(n,e,t.pillarOffset,ba),this._intersectConvex(t.pillarConvex,e,ba,i,r,Bd)}}}_intersectSphere(t,e,n,i,r){let o=this.from,a=this.to,c=t.radius,l=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),u=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-c**2,d=h**2-4*l*u,f=Lv,m=Nv;if(!(d<0))if(d===0)o.lerp(a,d,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1);else{let x=(-h-Math.sqrt(d))/(2*l),g=(-h+Math.sqrt(d))/(2*l);if(x>=0&&x<=1&&(o.lerp(a,x,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,f),f.vsub(n,m),m.normalize(),this.reportIntersection(m,f,r,i,-1))}}_intersectConvex(t,e,n,i,r,o){let a=Dv,c=Fd,l=o&&o.faceList||null,h=t.faces,u=t.vertices,d=t.faceNormals,f=this.direction,m=this.from,x=this.to,g=m.distanceTo(x),p=l?l.length:h.length,y=this.result;for(let w=0;!y.shouldStop&&w<p;w++){let b=l?l[w]:w,I=h[b],A=d[b],L=e,E=n;c.copy(u[I[0]]),L.vmult(c,c),c.vadd(E,c),c.vsub(m,c),L.vmult(A,a);let _=f.dot(a);if(Math.abs(_)<this.precision)continue;let v=a.dot(c)/_;if(!(v<0)){f.scale(v,vn),vn.vadd(m,vn),On.copy(u[I[0]]),L.vmult(On,On),E.vadd(On,On);for(let R=1;!y.shouldStop&&R<I.length-1;R++){Qn.copy(u[I[R]]),ti.copy(u[I[R+1]]),L.vmult(Qn,Qn),L.vmult(ti,ti),E.vadd(Qn,Qn),E.vadd(ti,ti);let z=vn.distanceTo(m);!(s.pointInTriangle(vn,On,Qn,ti)||s.pointInTriangle(vn,Qn,On,ti))||z>g||this.reportIntersection(a,vn,r,i,b)}}}}_intersectTrimesh(t,e,n,i,r,o){let a=Uv,c=Gv,l=Wv,h=Fd,u=zv,d=kv,f=Ov,m=Vv,x=Hv,g=t.indices;t.vertices;let p=this.from,y=this.to,w=this.direction;l.position.copy(n),l.quaternion.copy(e),_e.vectorToLocalFrame(n,e,w,u),_e.pointToLocalFrame(n,e,p,d),_e.pointToLocalFrame(n,e,y,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,f.vsub(d,u),u.normalize();let b=d.distanceSquared(f);t.tree.rayQuery(this,l,c);for(let I=0,A=c.length;!this.result.shouldStop&&I!==A;I++){let L=c[I];t.getNormal(L,a),t.getVertex(g[L*3],On),On.vsub(d,h);let E=u.dot(a),_=a.dot(h)/E;if(_<0)continue;u.scale(_,vn),vn.vadd(d,vn),t.getVertex(g[L*3+1],Qn),t.getVertex(g[L*3+2],ti);let v=vn.distanceSquared(d);!(s.pointInTriangle(vn,Qn,On,ti)||s.pointInTriangle(vn,On,Qn,ti))||v>b||(_e.vectorToWorldFrame(e,a,x),_e.pointToWorldFrame(n,e,vn,m),this.reportIntersection(x,m,r,i,L))}c.length=0}reportIntersection(t,e,n,i,r){let o=this.from,a=this.to,c=o.distanceTo(e),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case s.ALL:this.hasHit=!0,l.set(o,a,t,e,n,i,c),l.hasHit=!0,this.callback(l);break;case s.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c));break;case s.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,a,t,e,n,i,c),l.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,xs),n.vsub(e,Wr),t.vsub(e,uh);let r=xs.dot(xs),o=xs.dot(Wr),a=xs.dot(uh),c=Wr.dot(Wr),l=Wr.dot(uh),h,u;return(h=c*a-o*l)>=0&&(u=r*l-o*a)>=0&&h+u<r*c-o*o}};Sn.CLOSEST=Va.CLOSEST;Sn.ANY=Va.ANY;Sn.ALL=Va.ALL;var Dd=new Fe,hh=[],Wr=new M,uh=new M,Cv=new M,Rv=new nn,vn=new M,On=new M,Qn=new M,ti=new M;new M;new $i;var Bd={faceList:[0]},ba=new M,Iv=new Sn,Pv=[],Lv=new M,Nv=new M,Dv=new M,Bv=new M,Fv=new M,Fd=new M,Uv=new M,zv=new M,kv=new M,Ov=new M,Hv=new M,Vv=new M;new Fe;var Gv=[],Wv=new _e,xs=new M,Ma=new M;function qv(s,t,e){e.vsub(s,xs);let n=xs.dot(t);return t.scale(n,Ma),Ma.vadd(s,Ma),e.distanceTo(Ma)}var gh=class s extends pr{static checkBounds(t,e,n){let i,r;n===0?(i=t.position.x,r=e.position.x):n===1?(i=t.position.y,r=e.position.y):n===2&&(i=t.position.z,r=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,c=i+o;return r-a<c}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=i.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=i.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=i.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,r=i.length,o=this.axisIndex,a,c;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let l=i[a];for(c=a+1;c<r;c++){let h=i[c];if(this.needBroadphaseCollision(l,h)){if(!s.checkBounds(l,h,o))break;this.intersectionTest(l,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let r=t[i];r.aabbNeedsUpdate&&r.updateAABB()}e===0?s.insertionSortX(t):e===1?s.insertionSortY(t):e===2&&s.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,r=0,o=0,a=this.axisList,c=a.length,l=1/c;for(let f=0;f!==c;f++){let m=a[f],x=m.position.x;t+=x,e+=x*x;let g=m.position.y;n+=g,i+=g*g;let p=m.position.z;r+=p,o+=p*p}let h=e-t*t*l,u=i-n*n*l,d=o-r*r*l;h>u?h>d?this.axisIndex=0:this.axisIndex=2:u>d?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,r="x";i===1&&(r="y"),i===2&&(r="z");let o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){let c=o[a];c.aabbNeedsUpdate&&c.updateAABB(),c.aabb.overlaps(e)&&n.push(c)}return n}},mr=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},gr=class s{constructor(t,e,n){n===void 0&&(n={}),n=mr.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=s.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};gr.idCounter=0;var Jr=class{constructor(){this.spatial=new M,this.rotational=new M}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},Ti=class s{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=s.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Jr,this.jacobianElementB=new Jr,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,r=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*r*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,o=i.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,o=i.velocity,a=n.angularVelocity,c=i.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,o=i.vlambda,a=n.wlambda,c=i.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,c)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,o=n.torque,a=i.force,c=i.torque,l=n.invMassSolve,h=i.invMassSolve;return r.scale(l,Ud),a.scale(h,zd),n.invInertiaWorldSolve.vmult(o,kd),i.invInertiaWorldSolve.vmult(c,Od),t.multiplyVectors(Ud,kd)+e.multiplyVectors(zd,Od)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,c=i.invInertiaWorldSolve,l=r+o;return a.vmult(t.rotational,wa),l+=wa.dot(t.rotational),c.vmult(e.rotational,wa),l+=wa.dot(e.rotational),l}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,o=Xv;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Ti.idCounter=0;var Ud=new M,zd=new M,kd=new M,Od=new M,wa=new M,Xv=new M,Yi=class extends Ti{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new M,this.rj=new M,this.ni=new M}computeB(t){let e=this.a,n=this.b,i=this.bi,r=this.bj,o=this.ri,a=this.rj,c=Yv,l=$v,h=i.velocity,u=i.angularVelocity;i.force,i.torque;let d=r.velocity,f=r.angularVelocity;r.force,r.torque;let m=Zv,x=this.jacobianElementA,g=this.jacobianElementB,p=this.ni;o.cross(p,c),a.cross(p,l),p.negate(x.spatial),c.negate(x.rotational),g.spatial.copy(p),g.rotational.copy(l),m.copy(r.position),m.vadd(a,m),m.vsub(i.position,m),m.vsub(o,m);let y=p.dot(m),w=this.restitution+1,b=w*d.dot(p)-w*h.dot(p)+f.dot(l)-u.dot(c),I=this.computeGiMf();return-y*e-b*n-t*I}getImpactVelocityAlongNormal(){let t=jv,e=Jv,n=Kv,i=Qv,r=t_;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,r),this.ni.dot(r)}},Yv=new M,$v=new M,Zv=new M,jv=new M,Jv=new M,Kv=new M,Qv=new M,t_=new M,xr=class extends gr{constructor(t,e,n,i,r){e===void 0&&(e=new M),i===void 0&&(i=new M),r===void 0&&(r=1e6),super(t,n),this.pivotA=e.clone(),this.pivotB=i.clone();let o=this.equationX=new Yi(t,n),a=this.equationY=new Yi(t,n),c=this.equationZ=new Yi(t,n);this.equations.push(o,a,c),o.minForce=a.minForce=c.minForce=-r,o.maxForce=a.maxForce=c.maxForce=r,o.ni.set(1,0,0),a.ni.set(0,1,0),c.ni.set(0,0,1)}update(){let t=this.bodyA,e=this.bodyB,n=this.equationX,i=this.equationY,r=this.equationZ;t.quaternion.vmult(this.pivotA,n.ri),e.quaternion.vmult(this.pivotB,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj)}},xh=class extends Ti{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6;super(t,e,-i,i),this.axisA=n.axisA?n.axisA.clone():new M(1,0,0),this.axisB=n.axisB?n.axisB.clone():new M(0,1,0),this.angle=typeof n.angle<"u"?n.angle:0}computeB(t){let e=this.a,n=this.b,i=this.axisA,r=this.axisB,o=e_,a=n_,c=this.jacobianElementA,l=this.jacobianElementB;i.cross(r,o),r.cross(i,a),c.rotational.copy(a),l.rotational.copy(o);let h=Math.cos(this.angle)-i.dot(r),u=this.computeGW(),d=this.computeGiMf();return-h*e-u*n-t*d}},e_=new M,n_=new M,Si=class extends Ti{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6;super(t,e,-i,i),this.axisA=n.axisA?n.axisA.clone():new M(1,0,0),this.axisB=n.axisB?n.axisB.clone():new M(0,1,0),this.maxAngle=Math.PI/2}computeB(t){let e=this.a,n=this.b,i=this.axisA,r=this.axisB,o=i_,a=s_,c=this.jacobianElementA,l=this.jacobianElementB;i.cross(r,o),r.cross(i,a),c.rotational.copy(a),l.rotational.copy(o);let h=Math.cos(this.maxAngle)-i.dot(r),u=this.computeGW(),d=this.computeGiMf();return-h*e-u*n-t*d}},i_=new M,s_=new M,yh=class extends xr{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6,r=n.pivotA?n.pivotA.clone():new M,o=n.pivotB?n.pivotB.clone():new M;super(t,r,e,o,i),this.axisA=n.axisA?n.axisA.clone():new M,this.axisB=n.axisB?n.axisB.clone():new M,this.collideConnected=!!n.collideConnected,this.angle=typeof n.angle<"u"?n.angle:0;let a=this.coneEquation=new xh(t,e,n),c=this.twistEquation=new Si(t,e,n);this.twistAngle=typeof n.twistAngle<"u"?n.twistAngle:0,a.maxForce=0,a.minForce=-i,c.maxForce=0,c.minForce=-i,this.equations.push(a,c)}update(){let t=this.bodyA,e=this.bodyB,n=this.coneEquation,i=this.twistEquation;super.update(),t.vectorToWorldFrame(this.axisA,n.axisA),e.vectorToWorldFrame(this.axisB,n.axisB),this.axisA.tangents(i.axisA,i.axisA),t.vectorToWorldFrame(i.axisA,i.axisA),this.axisB.tangents(i.axisB,i.axisB),e.vectorToWorldFrame(i.axisB,i.axisB),n.angle=this.angle,i.maxAngle=this.twistAngle}};new M;new M;var vh=class extends gr{constructor(t,e,n,i){i===void 0&&(i=1e6),super(t,e),typeof n>"u"&&(n=t.position.distanceTo(e.position)),this.distance=n;let r=this.distanceEquation=new Yi(t,e);this.equations.push(r),r.minForce=-i,r.maxForce=i}update(){let t=this.bodyA,e=this.bodyB,n=this.distanceEquation,i=this.distance*.5,r=n.ni;e.position.vsub(t.position,r),r.normalize(),r.scale(i,n.ri),r.scale(-i,n.rj)}},_h=class extends xr{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6,r=new M,o=new M,a=new M;t.position.vadd(e.position,a),a.scale(.5,a),e.pointToLocalFrame(a,o),t.pointToLocalFrame(a,r),super(t,r,e,o,i),this.xA=t.vectorToLocalFrame(M.UNIT_X),this.xB=e.vectorToLocalFrame(M.UNIT_X),this.yA=t.vectorToLocalFrame(M.UNIT_Y),this.yB=e.vectorToLocalFrame(M.UNIT_Y),this.zA=t.vectorToLocalFrame(M.UNIT_Z),this.zB=e.vectorToLocalFrame(M.UNIT_Z);let c=this.rotationalEquation1=new Si(t,e,n),l=this.rotationalEquation2=new Si(t,e,n),h=this.rotationalEquation3=new Si(t,e,n);this.equations.push(c,l,h)}update(){let t=this.bodyA,e=this.bodyB;this.motorEquation;let n=this.rotationalEquation1,i=this.rotationalEquation2,r=this.rotationalEquation3;super.update(),t.vectorToWorldFrame(this.xA,n.axisA),e.vectorToWorldFrame(this.yB,n.axisB),t.vectorToWorldFrame(this.yA,i.axisA),e.vectorToWorldFrame(this.zB,i.axisB),t.vectorToWorldFrame(this.zA,r.axisA),e.vectorToWorldFrame(this.xB,r.axisB)}},r_=new M,o_=new M,Pa=class extends Ti{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,-n,n),this.axisA=new M,this.axisB=new M,this.targetVelocity=0}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.axisA,i=this.axisB,r=this.jacobianElementA,o=this.jacobianElementB;r.rotational.copy(n),i.negate(o.rotational);let a=this.computeGW()-this.targetVelocity,c=this.computeGiMf();return-a*e-t*c}},La=class extends xr{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6,r=n.pivotA?n.pivotA.clone():new M,o=n.pivotB?n.pivotB.clone():new M;super(t,r,e,o,i),(this.axisA=n.axisA?n.axisA.clone():new M(1,0,0)).normalize(),(this.axisB=n.axisB?n.axisB.clone():new M(1,0,0)).normalize(),this.collideConnected=!!n.collideConnected;let l=this.rotationalEquation1=new Si(t,e,n),h=this.rotationalEquation2=new Si(t,e,n),u=this.motorEquation=new Pa(t,e,i);u.enabled=!1,this.equations.push(l,h,u)}enableMotor(){this.motorEquation.enabled=!0}disableMotor(){this.motorEquation.enabled=!1}setMotorSpeed(t){this.motorEquation.targetVelocity=t}setMotorMaxForce(t){this.motorEquation.maxForce=t,this.motorEquation.minForce=-t}update(){let t=this.bodyA,e=this.bodyB,n=this.motorEquation,i=this.rotationalEquation1,r=this.rotationalEquation2,o=a_,a=c_,c=this.axisA,l=this.axisB;super.update(),t.quaternion.vmult(c,o),e.quaternion.vmult(l,a),o.tangents(i.axisA,r.axisA),i.axisB.copy(a),r.axisB.copy(a),this.motorEquation.enabled&&(t.quaternion.vmult(this.axisA,n.axisA),e.quaternion.vmult(this.axisB,n.axisB))}},a_=new M,c_=new M,Kr=class extends Ti{constructor(t,e,n){super(t,e,-n,n),this.ri=new M,this.rj=new M,this.t=new M}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,r=l_,o=h_,a=this.t;n.cross(a,r),i.cross(a,o);let c=this.jacobianElementA,l=this.jacobianElementB;a.negate(c.spatial),r.negate(c.rotational),l.spatial.copy(a),l.rotational.copy(o);let h=this.computeGW(),u=this.computeGiMf();return-h*e-t*u}},l_=new M,h_=new M,Qr=class s{constructor(t,e,n){n=mr.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};Qr.idCounter=0;var to=class s{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=s.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};to.idCounter=0;var bh=class{constructor(t,e,n){n===void 0&&(n={}),this.restLength=typeof n.restLength=="number"?n.restLength:1,this.stiffness=n.stiffness||100,this.damping=n.damping||1,this.bodyA=t,this.bodyB=e,this.localAnchorA=new M,this.localAnchorB=new M,n.localAnchorA&&this.localAnchorA.copy(n.localAnchorA),n.localAnchorB&&this.localAnchorB.copy(n.localAnchorB),n.worldAnchorA&&this.setWorldAnchorA(n.worldAnchorA),n.worldAnchorB&&this.setWorldAnchorB(n.worldAnchorB)}setWorldAnchorA(t){this.bodyA.pointToLocalFrame(t,this.localAnchorA)}setWorldAnchorB(t){this.bodyB.pointToLocalFrame(t,this.localAnchorB)}getWorldAnchorA(t){this.bodyA.pointToWorldFrame(this.localAnchorA,t)}getWorldAnchorB(t){this.bodyB.pointToWorldFrame(this.localAnchorB,t)}applyForce(){let t=this.stiffness,e=this.damping,n=this.restLength,i=this.bodyA,r=this.bodyB,o=u_,a=d_,c=f_,l=p_,h=b_,u=m_,d=g_,f=x_,m=y_,x=v_,g=__;this.getWorldAnchorA(u),this.getWorldAnchorB(d),u.vsub(i.position,f),d.vsub(r.position,m),d.vsub(u,o);let p=o.length();a.copy(o),a.normalize(),r.velocity.vsub(i.velocity,c),r.angularVelocity.cross(m,h),c.vadd(h,c),i.angularVelocity.cross(f,h),c.vsub(h,c),a.scale(-t*(p-n)-e*c.dot(a),l),i.force.vsub(l,i.force),r.force.vadd(l,r.force),f.cross(l,x),m.cross(l,g),i.torque.vsub(x,i.torque),r.torque.vadd(g,r.torque)}},u_=new M,d_=new M,f_=new M,p_=new M,m_=new M,g_=new M,x_=new M,y_=new M,v_=new M,__=new M,b_=new M,Na=class{constructor(t){t===void 0&&(t={}),t=mr.defaults(t,{chassisConnectionPointLocal:new M,chassisConnectionPointWorld:new M,directionLocal:new M,directionWorld:new M,axleLocal:new M,axleWorld:new M,suspensionRestLength:1,suspensionMaxLength:2,radius:1,suspensionStiffness:100,dampingCompression:10,dampingRelaxation:10,frictionSlip:10.5,forwardAcceleration:1,sideAcceleration:1,steering:0,rotation:0,deltaRotation:0,rollInfluence:.01,maxSuspensionForce:Number.MAX_VALUE,isFrontWheel:!0,clippedInvContactDotSuspension:1,suspensionRelativeVelocity:0,suspensionForce:0,slipInfo:0,skidInfo:0,suspensionLength:0,maxSuspensionTravel:1,useCustomSlidingRotationalSpeed:!1,customSlidingRotationalSpeed:-.1}),this.maxSuspensionTravel=t.maxSuspensionTravel,this.customSlidingRotationalSpeed=t.customSlidingRotationalSpeed,this.useCustomSlidingRotationalSpeed=t.useCustomSlidingRotationalSpeed,this.sliding=!1,this.chassisConnectionPointLocal=t.chassisConnectionPointLocal.clone(),this.chassisConnectionPointWorld=t.chassisConnectionPointWorld.clone(),this.directionLocal=t.directionLocal.clone(),this.directionWorld=t.directionWorld.clone(),this.axleLocal=t.axleLocal.clone(),this.axleWorld=t.axleWorld.clone(),this.suspensionRestLength=t.suspensionRestLength,this.suspensionMaxLength=t.suspensionMaxLength,this.radius=t.radius,this.suspensionStiffness=t.suspensionStiffness,this.dampingCompression=t.dampingCompression,this.dampingRelaxation=t.dampingRelaxation,this.frictionSlip=t.frictionSlip,this.forwardAcceleration=t.forwardAcceleration,this.sideAcceleration=t.sideAcceleration,this.steering=0,this.rotation=0,this.deltaRotation=0,this.rollInfluence=t.rollInfluence,this.maxSuspensionForce=t.maxSuspensionForce,this.engineForce=0,this.brake=0,this.isFrontWheel=t.isFrontWheel,this.clippedInvContactDotSuspension=1,this.suspensionRelativeVelocity=0,this.suspensionForce=0,this.slipInfo=0,this.skidInfo=0,this.suspensionLength=0,this.sideImpulse=0,this.forwardImpulse=0,this.raycastResult=new $i,this.worldTransform=new _e,this.isInContact=!1}updateWheel(t){let e=this.raycastResult;if(this.isInContact){let n=e.hitNormalWorld.dot(e.directionWorld);e.hitPointWorld.vsub(t.position,Vd),t.getVelocityAtWorldPoint(Vd,Hd);let i=e.hitNormalWorld.dot(Hd);if(n>=-.1)this.suspensionRelativeVelocity=0,this.clippedInvContactDotSuspension=1/.1;else{let r=-1/n;this.suspensionRelativeVelocity=i*r,this.clippedInvContactDotSuspension=r}}else e.suspensionLength=this.suspensionRestLength,this.suspensionRelativeVelocity=0,e.directionWorld.scale(-1,e.hitNormalWorld),this.clippedInvContactDotSuspension=1}},Hd=new M,Vd=new M,Mh=class{constructor(t){this.chassisBody=t.chassisBody,this.wheelInfos=[],this.sliding=!1,this.world=null,this.indexRightAxis=typeof t.indexRightAxis<"u"?t.indexRightAxis:2,this.indexForwardAxis=typeof t.indexForwardAxis<"u"?t.indexForwardAxis:0,this.indexUpAxis=typeof t.indexUpAxis<"u"?t.indexUpAxis:1,this.constraints=[],this.preStepCallback=()=>{},this.currentVehicleSpeedKmHour=0,this.numWheelsOnGround=0}addWheel(t){t===void 0&&(t={});let e=new Na(t),n=this.wheelInfos.length;return this.wheelInfos.push(e),n}setSteeringValue(t,e){let n=this.wheelInfos[e];n.steering=t}applyEngineForce(t,e){this.wheelInfos[e].engineForce=t}setBrake(t,e){this.wheelInfos[e].brake=t}addToWorld(t){t.addBody(this.chassisBody);let e=this;this.preStepCallback=()=>{e.updateVehicle(t.dt)},t.addEventListener("preStep",this.preStepCallback),this.world=t}getVehicleAxisWorld(t,e){e.set(t===0?1:0,t===1?1:0,t===2?1:0),this.chassisBody.vectorToWorldFrame(e,e)}updateVehicle(t){let e=this.wheelInfos,n=e.length,i=this.chassisBody;for(let u=0;u<n;u++)this.updateWheelTransform(u);this.currentVehicleSpeedKmHour=3.6*i.velocity.length();let r=new M;this.getVehicleAxisWorld(this.indexForwardAxis,r),r.dot(i.velocity)<0&&(this.currentVehicleSpeedKmHour*=-1);for(let u=0;u<n;u++)this.castRay(e[u]);this.updateSuspension(t);let o=new M,a=new M;for(let u=0;u<n;u++){let d=e[u],f=d.suspensionForce;f>d.maxSuspensionForce&&(f=d.maxSuspensionForce),d.raycastResult.hitNormalWorld.scale(f*t,o),d.raycastResult.hitPointWorld.vsub(i.position,a),i.applyImpulse(o,a)}this.updateFriction(t);let c=new M,l=new M,h=new M;for(let u=0;u<n;u++){let d=e[u];i.getVelocityAtWorldPoint(d.chassisConnectionPointWorld,h);let f=1;switch(this.indexUpAxis){case 1:f=-1;break}if(d.isInContact){this.getVehicleAxisWorld(this.indexForwardAxis,l);let m=l.dot(d.raycastResult.hitNormalWorld);d.raycastResult.hitNormalWorld.scale(m,c),l.vsub(c,l);let x=l.dot(h);d.deltaRotation=f*x*t/d.radius}(d.sliding||!d.isInContact)&&d.engineForce!==0&&d.useCustomSlidingRotationalSpeed&&(d.deltaRotation=(d.engineForce>0?1:-1)*d.customSlidingRotationalSpeed*t),Math.abs(d.brake)>Math.abs(d.engineForce)&&(d.deltaRotation=0),d.rotation+=d.deltaRotation,d.deltaRotation*=.99}}updateSuspension(t){let n=this.chassisBody.mass,i=this.wheelInfos,r=i.length;for(let o=0;o<r;o++){let a=i[o];if(a.isInContact){let c,l=a.suspensionRestLength,h=a.suspensionLength,u=l-h;c=a.suspensionStiffness*u*a.clippedInvContactDotSuspension;let d=a.suspensionRelativeVelocity,f;d<0?f=a.dampingCompression:f=a.dampingRelaxation,c-=f*d,a.suspensionForce=c*n,a.suspensionForce<0&&(a.suspensionForce=0)}else a.suspensionForce=0}}removeFromWorld(t){this.constraints,t.removeBody(this.chassisBody),t.removeEventListener("preStep",this.preStepCallback),this.world=null}castRay(t){let e=E_,n=T_;this.updateWheelTransformWorld(t);let i=this.chassisBody,r=-1,o=t.suspensionRestLength+t.radius;t.directionWorld.scale(o,e);let a=t.chassisConnectionPointWorld;a.vadd(e,n);let c=t.raycastResult;c.reset();let l=i.collisionResponse;i.collisionResponse=!1,this.world.rayTest(a,n,c),i.collisionResponse=l;let h=c.body;if(t.raycastResult.groundObject=0,h){r=c.distance,t.raycastResult.hitNormalWorld=c.hitNormalWorld,t.isInContact=!0;let u=c.distance;t.suspensionLength=u-t.radius;let d=t.suspensionRestLength-t.maxSuspensionTravel,f=t.suspensionRestLength+t.maxSuspensionTravel;t.suspensionLength<d&&(t.suspensionLength=d),t.suspensionLength>f&&(t.suspensionLength=f,t.raycastResult.reset());let m=t.raycastResult.hitNormalWorld.dot(t.directionWorld),x=new M;i.getVelocityAtWorldPoint(t.raycastResult.hitPointWorld,x);let g=t.raycastResult.hitNormalWorld.dot(x);if(m>=-.1)t.suspensionRelativeVelocity=0,t.clippedInvContactDotSuspension=1/.1;else{let p=-1/m;t.suspensionRelativeVelocity=g*p,t.clippedInvContactDotSuspension=p}}else t.suspensionLength=t.suspensionRestLength+0*t.maxSuspensionTravel,t.suspensionRelativeVelocity=0,t.directionWorld.scale(-1,t.raycastResult.hitNormalWorld),t.clippedInvContactDotSuspension=1;return r}updateWheelTransformWorld(t){t.isInContact=!1;let e=this.chassisBody;e.pointToWorldFrame(t.chassisConnectionPointLocal,t.chassisConnectionPointWorld),e.vectorToWorldFrame(t.directionLocal,t.directionWorld),e.vectorToWorldFrame(t.axleLocal,t.axleWorld)}updateWheelTransform(t){let e=M_,n=w_,i=S_,r=this.wheelInfos[t];this.updateWheelTransformWorld(r),r.directionLocal.scale(-1,e),n.copy(r.axleLocal),e.cross(n,i),i.normalize(),n.normalize();let o=r.steering,a=new nn;a.setFromAxisAngle(e,o);let c=new nn;c.setFromAxisAngle(n,r.rotation);let l=r.worldTransform.quaternion;this.chassisBody.quaternion.mult(a,l),l.mult(c,l),l.normalize();let h=r.worldTransform.position;h.copy(r.directionWorld),h.scale(r.suspensionLength,h),h.vadd(r.chassisConnectionPointWorld,h)}getWheelTransformWorld(t){return this.wheelInfos[t].worldTransform}updateFriction(t){let e=C_,n=this.wheelInfos,i=n.length,r=this.chassisBody,o=I_,a=R_;this.numWheelsOnGround=0;for(let h=0;h<i;h++){let u=n[h];u.raycastResult.body&&this.numWheelsOnGround++,u.sideImpulse=0,u.forwardImpulse=0,o[h]||(o[h]=new M),a[h]||(a[h]=new M)}for(let h=0;h<i;h++){let u=n[h],d=u.raycastResult.body;if(d){let f=a[h];this.getWheelTransformWorld(h).vectorToWorldFrame(A_[this.indexRightAxis],f);let x=u.raycastResult.hitNormalWorld,g=f.dot(x);x.scale(g,e),f.vsub(e,f),f.normalize(),x.cross(f,o[h]),o[h].normalize(),u.sideImpulse=G_(r,u.raycastResult.hitPointWorld,d,u.raycastResult.hitPointWorld,f),u.sideImpulse*=P_}}let c=1,l=.5;this.sliding=!1;for(let h=0;h<i;h++){let u=n[h],d=u.raycastResult.body,f=0;if(u.slipInfo=1,d){let x=u.brake?u.brake:0;f=B_(r,d,u.raycastResult.hitPointWorld,o[h],x),f+=u.engineForce*t;let g=x/f;u.slipInfo*=g}if(u.forwardImpulse=0,u.skidInfo=1,d){u.skidInfo=1;let m=u.suspensionForce*t*u.frictionSlip,g=m*m;u.forwardImpulse=f;let p=u.forwardImpulse*l/u.forwardAcceleration,y=u.sideImpulse*c/u.sideAcceleration,w=p*p+y*y;if(u.sliding=!1,w>g){this.sliding=!0,u.sliding=!0;let b=m/Math.sqrt(w);u.skidInfo*=b}}}if(this.sliding)for(let h=0;h<i;h++){let u=n[h];u.sideImpulse!==0&&u.skidInfo<1&&(u.forwardImpulse*=u.skidInfo,u.sideImpulse*=u.skidInfo)}for(let h=0;h<i;h++){let u=n[h],d=new M;if(u.raycastResult.hitPointWorld.vsub(r.position,d),u.forwardImpulse!==0){let f=new M;o[h].scale(u.forwardImpulse,f),r.applyImpulse(f,d)}if(u.sideImpulse!==0){let f=u.raycastResult.body,m=new M;u.raycastResult.hitPointWorld.vsub(f.position,m);let x=new M;a[h].scale(u.sideImpulse,x),r.vectorToLocalFrame(d,d),d["xyz"[this.indexUpAxis]]*=u.rollInfluence,r.vectorToWorldFrame(d,d),r.applyImpulse(x,d),x.scale(-1,x),f.applyImpulse(x,m)}}}};new M;new M;new M;var M_=new M,w_=new M,S_=new M;new Sn;new M;var E_=new M,T_=new M,A_=[new M(1,0,0),new M(0,1,0),new M(0,0,1)],C_=new M,R_=[],I_=[],P_=1,L_=new M,N_=new M,D_=new M;function B_(s,t,e,n,i){let r=0,o=e,a=L_,c=N_,l=D_;s.getVelocityAtWorldPoint(o,a),t.getVelocityAtWorldPoint(o,c),a.vsub(c,l);let h=n.dot(l),u=Gd(s,e,n),d=Gd(t,e,n),m=1/(u+d);return r=-h*m,i<r&&(r=i),r<-i&&(r=-i),r}var F_=new M,U_=new M,z_=new M,k_=new M;function Gd(s,t,e){let n=F_,i=U_,r=z_,o=k_;return t.vsub(s.position,n),n.cross(e,i),s.invInertiaWorld.vmult(i,o),o.cross(n,r),s.invMass+e.dot(r)}var O_=new M,H_=new M,V_=new M;function G_(s,t,e,n,i){if(i.lengthSquared()>1.1)return 0;let o=O_,a=H_,c=V_;s.getVelocityAtWorldPoint(t,o),e.getVelocityAtWorldPoint(n,a),o.vsub(a,c);let l=i.dot(c),h=.2,u=1/(s.invMass+e.invMass);return-h*l*u}var Da=class extends Nt{constructor(t){if(super({type:Nt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new M);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let c=o[a];n[c]=t[c]-r,i[c]=t[c]+r}}},wh=class{constructor(t){t===void 0&&(t={}),this.wheelBodies=[],this.coordinateSystem=typeof t.coordinateSystem<"u"?t.coordinateSystem.clone():new M(1,2,3),t.chassisBody?this.chassisBody=t.chassisBody:this.chassisBody=new pe({mass:1,shape:new jr(new M(5,.5,2))}),this.constraints=[],this.wheelAxes=[],this.wheelForces=[]}addWheel(t){t===void 0&&(t={});let e;t.body?e=t.body:e=new pe({mass:1,shape:new Da(1.2)}),this.wheelBodies.push(e),this.wheelForces.push(0);let n=typeof t.position<"u"?t.position.clone():new M,i=new M;this.chassisBody.pointToWorldFrame(n,i),e.position.set(i.x,i.y,i.z);let r=typeof t.axis<"u"?t.axis.clone():new M(0,0,1);this.wheelAxes.push(r);let o=new La(this.chassisBody,e,{pivotA:n,axisA:r,pivotB:M.ZERO,axisB:r,collideConnected:!1});return this.constraints.push(o),this.wheelBodies.length-1}setSteeringValue(t,e){let n=this.wheelAxes[e],i=Math.cos(t),r=Math.sin(t),o=n.x,a=n.z;this.constraints[e].axisA.set(-i*o+r*a,0,r*o+i*a)}setMotorSpeed(t,e){let n=this.constraints[e];n.enableMotor(),n.motorTargetVelocity=t}disableMotor(t){this.constraints[t].disableMotor()}setWheelForce(t,e){this.wheelForces[e]=t}applyWheelForce(t,e){let n=this.wheelAxes[e],i=this.wheelBodies[e],r=i.torque;n.scale(t,Sa),i.vectorToWorldFrame(Sa,Sa),r.vadd(Sa,r)}addToWorld(t){let e=this.constraints,n=this.wheelBodies.concat([this.chassisBody]);for(let i=0;i<n.length;i++)t.addBody(n[i]);for(let i=0;i<e.length;i++)t.addConstraint(e[i]);t.addEventListener("preStep",this._update.bind(this))}_update(){let t=this.wheelForces;for(let e=0;e<t.length;e++)this.applyWheelForce(t[e],e)}removeFromWorld(t){let e=this.constraints,n=this.wheelBodies.concat([this.chassisBody]);for(let i=0;i<n.length;i++)t.removeBody(n[i]);for(let i=0;i<e.length;i++)t.removeConstraint(e[i])}getWheelSpeed(t){let e=this.wheelAxes[t],i=this.wheelBodies[t].angularVelocity;return this.chassisBody.vectorToWorldFrame(e,Wd),i.dot(Wd)}},Sa=new M,Wd=new M,Sh=class{constructor(){this.particles=[],this.density=1,this.smoothingRadius=1,this.speedOfSound=1,this.viscosity=.01,this.eps=1e-6,this.pressures=[],this.densities=[],this.neighbors=[]}add(t){this.particles.push(t),this.neighbors.length<this.particles.length&&this.neighbors.push([])}remove(t){let e=this.particles.indexOf(t);e!==-1&&(this.particles.splice(e,1),this.neighbors.length>this.particles.length&&this.neighbors.pop())}getNeighbors(t,e){let n=this.particles.length,i=t.id,r=this.smoothingRadius*this.smoothingRadius,o=W_;for(let a=0;a!==n;a++){let c=this.particles[a];c.position.vsub(t.position,o),i!==c.id&&o.lengthSquared()<r&&e.push(c)}}update(){let t=this.particles.length,e=q_,n=this.speedOfSound,i=this.eps;for(let h=0;h!==t;h++){let u=this.particles[h],d=this.neighbors[h];d.length=0,this.getNeighbors(u,d),d.push(this.particles[h]);let f=d.length,m=0;for(let x=0;x!==f;x++){u.position.vsub(d[x].position,e);let g=e.length(),p=this.w(g);m+=d[x].mass*p}this.densities[h]=m,this.pressures[h]=n*n*(this.densities[h]-this.density)}let r=X_,o=Y_,a=$_,c=Z_,l=j_;for(let h=0;h!==t;h++){let u=this.particles[h];r.set(0,0,0),o.set(0,0,0);let d,f,m=this.neighbors[h],x=m.length;for(let g=0;g!==x;g++){let p=m[g];u.position.vsub(p.position,c);let y=c.length();d=-p.mass*(this.pressures[h]/(this.densities[h]*this.densities[h]+i)+this.pressures[g]/(this.densities[g]*this.densities[g]+i)),this.gradw(c,a),a.scale(d,a),r.vadd(a,r),p.velocity.vsub(u.velocity,l),l.scale(1/(1e-4+this.densities[h]*this.densities[g])*this.viscosity*p.mass,l),f=this.nablaw(y),l.scale(f,l),o.vadd(l,o)}o.scale(u.mass,o),r.scale(u.mass,r),u.force.vadd(o,u.force),u.force.vadd(r,u.force)}}w(t){let e=this.smoothingRadius;return 315/(64*Math.PI*e**9)*(e*e-t*t)**3}gradw(t,e){let n=t.length(),i=this.smoothingRadius;t.scale(945/(32*Math.PI*i**9)*(i*i-n*n)**2,e)}nablaw(t){let e=this.smoothingRadius;return 945/(32*Math.PI*e**9)*(e*e-t*t)*(7*t*t-3*e*e)}},W_=new M,q_=new M,X_=new M,Y_=new M,$_=new M,Z_=new M,j_=new M,Eh=class extends ys{constructor(t,e,n,i){if(t===void 0&&(t=1),e===void 0&&(e=1),n===void 0&&(n=1),i===void 0&&(i=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=i,o=[],a=[],c=[],l=[],h=[],u=Math.cos,d=Math.sin;o.push(new M(-e*d(0),-n*.5,e*u(0))),l.push(0),o.push(new M(-t*d(0),n*.5,t*u(0))),h.push(1);for(let m=0;m<r;m++){let x=2*Math.PI/r*(m+1),g=2*Math.PI/r*(m+.5);m<r-1?(o.push(new M(-e*d(x),-n*.5,e*u(x))),l.push(2*m+2),o.push(new M(-t*d(x),n*.5,t*u(x))),h.push(2*m+3),c.push([2*m,2*m+1,2*m+3,2*m+2])):c.push([2*m,2*m+1,1,0]),(r%2===1||m<r/2)&&a.push(new M(-d(g),0,u(g)))}c.push(l),a.push(new M(0,1,0));let f=[];for(let m=0;m<h.length;m++)f.push(h[h.length-m-1]);c.push(f),super({vertices:o,faces:c,axes:a}),this.type=Nt.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=n,this.numSegments=i}},Th=class extends Nt{constructor(){super({type:Nt.types.PARTICLE})}calculateLocalInertia(t,e){return e===void 0&&(e=new M),e.set(0,0,0),e}volume(){return 0}updateBoundingSphereRadius(){this.boundingSphereRadius=0}calculateWorldAABB(t,e,n,i){n.copy(t),i.copy(t)}},Ah=class extends Nt{constructor(){super({type:Nt.types.PLANE}),this.worldNormal=new M,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new M),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){vi.set(0,0,1),e.vmult(vi,vi);let r=Number.MAX_VALUE;n.set(-r,-r,-r),i.set(r,r,r),vi.x===1?i.x=t.x:vi.x===-1&&(n.x=t.x),vi.y===1?i.y=t.y:vi.y===-1&&(n.y=t.y),vi.z===1?i.z=t.z:vi.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},vi=new M,Ch=class extends Nt{constructor(t,e){e===void 0&&(e={}),e=mr.defaults(e,{maxValue:null,minValue:null,elementSize:1}),super({type:Nt.types.HEIGHTFIELD}),this.data=t,this.maxValue=e.maxValue,this.minValue=e.minValue,this.elementSize=e.elementSize,e.minValue===null&&this.updateMinValue(),e.maxValue===null&&this.updateMaxValue(),this.cacheEnabled=!0,this.pillarConvex=new ys,this.pillarOffset=new M,this.updateBoundingSphereRadius(),this._cachedPillars={}}update(){this._cachedPillars={}}updateMinValue(){let t=this.data,e=t[0][0];for(let n=0;n!==t.length;n++)for(let i=0;i!==t[n].length;i++){let r=t[n][i];r<e&&(e=r)}this.minValue=e}updateMaxValue(){let t=this.data,e=t[0][0];for(let n=0;n!==t.length;n++)for(let i=0;i!==t[n].length;i++){let r=t[n][i];r>e&&(e=r)}this.maxValue=e}setHeightValueAtIndex(t,e,n){let i=this.data;i[t][e]=n,this.clearCachedConvexTrianglePillar(t,e,!1),t>0&&(this.clearCachedConvexTrianglePillar(t-1,e,!0),this.clearCachedConvexTrianglePillar(t-1,e,!1)),e>0&&(this.clearCachedConvexTrianglePillar(t,e-1,!0),this.clearCachedConvexTrianglePillar(t,e-1,!1)),e>0&&t>0&&this.clearCachedConvexTrianglePillar(t-1,e-1,!0)}getRectMinMax(t,e,n,i,r){r===void 0&&(r=[]);let o=this.data,a=this.minValue;for(let c=t;c<=n;c++)for(let l=e;l<=i;l++){let h=o[c][l];h>a&&(a=h)}r[0]=this.minValue,r[1]=a}getIndexOfPosition(t,e,n,i){let r=this.elementSize,o=this.data,a=Math.floor(t/r),c=Math.floor(e/r);return n[0]=a,n[1]=c,i&&(a<0&&(a=0),c<0&&(c=0),a>=o.length-1&&(a=o.length-1),c>=o[0].length-1&&(c=o[0].length-1)),!(a<0||c<0||a>=o.length-1||c>=o[0].length-1)}getTriangleAt(t,e,n,i,r,o){let a=qd;this.getIndexOfPosition(t,e,a,n);let c=a[0],l=a[1],h=this.data;n&&(c=Math.min(h.length-2,Math.max(0,c)),l=Math.min(h[0].length-2,Math.max(0,l)));let u=this.elementSize,d=(t/u-c)**2+(e/u-l)**2,f=(t/u-(c+1))**2+(e/u-(l+1))**2,m=d>f;return this.getTriangle(c,l,m,i,r,o),m}getNormalAt(t,e,n,i){let r=t1,o=e1,a=n1,c=i1,l=s1;this.getTriangleAt(t,e,n,r,o,a),o.vsub(r,c),a.vsub(r,l),c.cross(l,i),i.normalize()}getAabbAtIndex(t,e,n){let{lowerBound:i,upperBound:r}=n,o=this.data,a=this.elementSize;i.set(t*a,e*a,o[t][e]),r.set((t+1)*a,(e+1)*a,o[t+1][e+1])}getHeightAt(t,e,n){let i=this.data,r=J_,o=K_,a=Q_,c=qd;this.getIndexOfPosition(t,e,c,n);let l=c[0],h=c[1];n&&(l=Math.min(i.length-2,Math.max(0,l)),h=Math.min(i[0].length-2,Math.max(0,h)));let u=this.getTriangleAt(t,e,n,r,o,a);r1(t,e,r.x,r.y,o.x,o.y,a.x,a.y,Xd);let d=Xd;return u?i[l+1][h+1]*d.x+i[l][h+1]*d.y+i[l+1][h]*d.z:i[l][h]*d.x+i[l+1][h]*d.y+i[l][h+1]*d.z}getCacheConvexTrianglePillarKey(t,e,n){return`${t}_${e}_${n?1:0}`}getCachedConvexTrianglePillar(t,e,n){return this._cachedPillars[this.getCacheConvexTrianglePillarKey(t,e,n)]}setCachedConvexTrianglePillar(t,e,n,i,r){this._cachedPillars[this.getCacheConvexTrianglePillarKey(t,e,n)]={convex:i,offset:r}}clearCachedConvexTrianglePillar(t,e,n){delete this._cachedPillars[this.getCacheConvexTrianglePillarKey(t,e,n)]}getTriangle(t,e,n,i,r,o){let a=this.data,c=this.elementSize;n?(i.set((t+1)*c,(e+1)*c,a[t+1][e+1]),r.set(t*c,(e+1)*c,a[t][e+1]),o.set((t+1)*c,e*c,a[t+1][e])):(i.set(t*c,e*c,a[t][e]),r.set((t+1)*c,e*c,a[t+1][e]),o.set(t*c,(e+1)*c,a[t][e+1]))}getConvexTrianglePillar(t,e,n){let i=this.pillarConvex,r=this.pillarOffset;if(this.cacheEnabled){let u=this.getCachedConvexTrianglePillar(t,e,n);if(u){this.pillarConvex=u.convex,this.pillarOffset=u.offset;return}i=new ys,r=new M,this.pillarConvex=i,this.pillarOffset=r}let o=this.data,a=this.elementSize,c=i.faces;i.vertices.length=6;for(let u=0;u<6;u++)i.vertices[u]||(i.vertices[u]=new M);c.length=5;for(let u=0;u<5;u++)c[u]||(c[u]=[]);let l=i.vertices,h=(Math.min(o[t][e],o[t+1][e],o[t][e+1],o[t+1][e+1])-this.minValue)/2+this.minValue;n?(r.set((t+.75)*a,(e+.75)*a,h),l[0].set(.25*a,.25*a,o[t+1][e+1]-h),l[1].set(-.75*a,.25*a,o[t][e+1]-h),l[2].set(.25*a,-.75*a,o[t+1][e]-h),l[3].set(.25*a,.25*a,-Math.abs(h)-1),l[4].set(-.75*a,.25*a,-Math.abs(h)-1),l[5].set(.25*a,-.75*a,-Math.abs(h)-1),c[0][0]=0,c[0][1]=1,c[0][2]=2,c[1][0]=5,c[1][1]=4,c[1][2]=3,c[2][0]=2,c[2][1]=5,c[2][2]=3,c[2][3]=0,c[3][0]=3,c[3][1]=4,c[3][2]=1,c[3][3]=0,c[4][0]=1,c[4][1]=4,c[4][2]=5,c[4][3]=2):(r.set((t+.25)*a,(e+.25)*a,h),l[0].set(-.25*a,-.25*a,o[t][e]-h),l[1].set(.75*a,-.25*a,o[t+1][e]-h),l[2].set(-.25*a,.75*a,o[t][e+1]-h),l[3].set(-.25*a,-.25*a,-Math.abs(h)-1),l[4].set(.75*a,-.25*a,-Math.abs(h)-1),l[5].set(-.25*a,.75*a,-Math.abs(h)-1),c[0][0]=0,c[0][1]=1,c[0][2]=2,c[1][0]=5,c[1][1]=4,c[1][2]=3,c[2][0]=0,c[2][1]=2,c[2][2]=5,c[2][3]=3,c[3][0]=1,c[3][1]=0,c[3][2]=3,c[3][3]=4,c[4][0]=4,c[4][1]=5,c[4][2]=2,c[4][3]=1),i.computeNormals(),i.computeEdges(),i.updateBoundingSphereRadius(),this.setCachedConvexTrianglePillar(t,e,n,i,r)}calculateLocalInertia(t,e){return e===void 0&&(e=new M),e.set(0,0,0),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){n.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE),i.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE)}updateBoundingSphereRadius(){let t=this.data,e=this.elementSize;this.boundingSphereRadius=new M(t.length*e,t[0].length*e,Math.max(Math.abs(this.maxValue),Math.abs(this.minValue))).length()}setHeightsFromImage(t,e){let{x:n,z:i,y:r}=e,o=document.createElement("canvas");o.width=t.width,o.height=t.height;let a=o.getContext("2d");a.drawImage(t,0,0);let c=a.getImageData(0,0,t.width,t.height),l=this.data;l.length=0,this.elementSize=Math.abs(n)/c.width;for(let h=0;h<c.height;h++){let u=[];for(let d=0;d<c.width;d++){let f=c.data[(h*c.height+d)*4],m=c.data[(h*c.height+d)*4+1],x=c.data[(h*c.height+d)*4+2],g=(f+m+x)/4/255*i;n<0?u.push(g):u.unshift(g)}r<0?l.unshift(u):l.push(u)}this.updateMaxValue(),this.updateMinValue(),this.update()}},qd=[],Xd=new M,J_=new M,K_=new M,Q_=new M,t1=new M,e1=new M,n1=new M,i1=new M,s1=new M;function r1(s,t,e,n,i,r,o,a,c){c.x=((r-a)*(s-o)+(o-i)*(t-a))/((r-a)*(e-o)+(o-i)*(n-a)),c.y=((a-n)*(s-o)+(e-o)*(t-a))/((r-a)*(e-o)+(o-i)*(n-a)),c.z=1-c.x-c.y}var Rh=class s{constructor(t){t===void 0&&(t={}),this.root=t.root||null,this.aabb=t.aabb?t.aabb.clone():new Fe,this.data=[],this.children=[]}reset(){this.children.length=this.data.length=0}insert(t,e,n){n===void 0&&(n=0);let i=this.data;if(!this.aabb.contains(t))return!1;let r=this.children,o=this.maxDepth||this.root.maxDepth;if(n<o){let a=!1;r.length||(this.subdivide(),a=!0);for(let c=0;c!==8;c++)if(r[c].insert(t,e,n+1))return!0;a&&(r.length=0)}return i.push(e),!0}subdivide(){let t=this.aabb,e=t.lowerBound,n=t.upperBound,i=this.children;i.push(new s({aabb:new Fe({lowerBound:new M(0,0,0)})}),new s({aabb:new Fe({lowerBound:new M(1,0,0)})}),new s({aabb:new Fe({lowerBound:new M(1,1,0)})}),new s({aabb:new Fe({lowerBound:new M(1,1,1)})}),new s({aabb:new Fe({lowerBound:new M(0,1,1)})}),new s({aabb:new Fe({lowerBound:new M(0,0,1)})}),new s({aabb:new Fe({lowerBound:new M(1,0,1)})}),new s({aabb:new Fe({lowerBound:new M(0,1,0)})})),n.vsub(e,ps),ps.scale(.5,ps);let r=this.root||this;for(let o=0;o!==8;o++){let a=i[o];a.root=r;let c=a.aabb.lowerBound;c.x*=ps.x,c.y*=ps.y,c.z*=ps.z,c.vadd(e,c),c.vadd(ps,a.aabb.upperBound)}}aabbQuery(t,e){this.data,this.children;let n=[this];for(;n.length;){let i=n.pop();i.aabb.overlaps(t)&&Array.prototype.push.apply(e,i.data),Array.prototype.push.apply(n,i.children)}return e}rayQuery(t,e,n){return t.getAABB(Ea),Ea.toLocalFrame(e,Ea),this.aabbQuery(Ea,n),n}removeEmptyNodes(){for(let t=this.children.length-1;t>=0;t--)this.children[t].removeEmptyNodes(),!this.children[t].children.length&&!this.children[t].data.length&&this.children.splice(t,1)}},Ih=class extends Rh{constructor(t,e){e===void 0&&(e={}),super({root:null,aabb:t}),this.maxDepth=typeof e.maxDepth<"u"?e.maxDepth:8}},ps=new M,Ea=new Fe,Ph=class s extends Nt{constructor(t,e){super({type:Nt.types.TRIMESH}),this.vertices=new Float32Array(t),this.indices=new Int16Array(e),this.normals=new Float32Array(e.length),this.aabb=new Fe,this.edges=null,this.scale=new M(1,1,1),this.tree=new Ih,this.updateEdges(),this.updateNormals(),this.updateAABB(),this.updateBoundingSphereRadius(),this.updateTree()}updateTree(){let t=this.tree;t.reset(),t.aabb.copy(this.aabb);let e=this.scale;t.aabb.lowerBound.x*=1/e.x,t.aabb.lowerBound.y*=1/e.y,t.aabb.lowerBound.z*=1/e.z,t.aabb.upperBound.x*=1/e.x,t.aabb.upperBound.y*=1/e.y,t.aabb.upperBound.z*=1/e.z;let n=new Fe,i=new M,r=new M,o=new M,a=[i,r,o];for(let c=0;c<this.indices.length/3;c++){let l=c*3;this._getUnscaledVertex(this.indices[l],i),this._getUnscaledVertex(this.indices[l+1],r),this._getUnscaledVertex(this.indices[l+2],o),n.setFromPoints(a),t.insert(n,c)}t.removeEmptyNodes()}getTrianglesInAABB(t,e){Ta.copy(t);let n=this.scale,i=n.x,r=n.y,o=n.z,a=Ta.lowerBound,c=Ta.upperBound;return a.x/=i,a.y/=r,a.z/=o,c.x/=i,c.y/=r,c.z/=o,this.tree.aabbQuery(Ta,e)}setScale(t){let e=this.scale.x===this.scale.y&&this.scale.y===this.scale.z,n=t.x===t.y&&t.y===t.z;e&&n||this.updateNormals(),this.scale.copy(t),this.updateAABB(),this.updateBoundingSphereRadius()}updateNormals(){let t=o1,e=this.normals;for(let n=0;n<this.indices.length/3;n++){let i=n*3,r=this.indices[i],o=this.indices[i+1],a=this.indices[i+2];this.getVertex(r,Zd),this.getVertex(o,jd),this.getVertex(a,Jd),s.computeNormal(jd,Zd,Jd,t),e[i]=t.x,e[i+1]=t.y,e[i+2]=t.z}}updateEdges(){let t={},e=(i,r)=>{let o=i<r?`${i}_${r}`:`${r}_${i}`;t[o]=!0};for(let i=0;i<this.indices.length/3;i++){let r=i*3,o=this.indices[r],a=this.indices[r+1],c=this.indices[r+2];e(o,a),e(a,c),e(c,o)}let n=Object.keys(t);this.edges=new Int16Array(n.length*2);for(let i=0;i<n.length;i++){let r=n[i].split("_");this.edges[2*i]=parseInt(r[0],10),this.edges[2*i+1]=parseInt(r[1],10)}}getEdgeVertex(t,e,n){let i=this.edges[t*2+(e?1:0)];this.getVertex(i,n)}getEdgeVector(t,e){let n=a1,i=c1;this.getEdgeVertex(t,0,n),this.getEdgeVertex(t,1,i),i.vsub(n,e)}static computeNormal(t,e,n,i){e.vsub(t,$d),n.vsub(e,Yd),Yd.cross($d,i),i.isZero()||i.normalize()}getVertex(t,e){let n=this.scale;return this._getUnscaledVertex(t,e),e.x*=n.x,e.y*=n.y,e.z*=n.z,e}_getUnscaledVertex(t,e){let n=t*3,i=this.vertices;return e.set(i[n],i[n+1],i[n+2])}getWorldVertex(t,e,n,i){return this.getVertex(t,i),_e.pointToWorldFrame(e,n,i,i),i}getTriangleVertices(t,e,n,i){let r=t*3;this.getVertex(this.indices[r],e),this.getVertex(this.indices[r+1],n),this.getVertex(this.indices[r+2],i)}getNormal(t,e){let n=t*3;return e.set(this.normals[n],this.normals[n+1],this.normals[n+2])}calculateLocalInertia(t,e){this.computeLocalAABB(ms);let n=ms.upperBound.x-ms.lowerBound.x,i=ms.upperBound.y-ms.lowerBound.y,r=ms.upperBound.z-ms.lowerBound.z;return e.set(1/12*t*(2*i*2*i+2*r*2*r),1/12*t*(2*n*2*n+2*r*2*r),1/12*t*(2*i*2*i+2*n*2*n))}computeLocalAABB(t){let e=t.lowerBound,n=t.upperBound,i=this.vertices.length;this.vertices;let r=l1;this.getVertex(0,r),e.copy(r),n.copy(r);for(let o=0;o!==i;o++)this.getVertex(o,r),r.x<e.x?e.x=r.x:r.x>n.x&&(n.x=r.x),r.y<e.y?e.y=r.y:r.y>n.y&&(n.y=r.y),r.z<e.z?e.z=r.z:r.z>n.z&&(n.z=r.z)}updateAABB(){this.computeLocalAABB(this.aabb)}updateBoundingSphereRadius(){let t=0,e=this.vertices,n=new M;for(let i=0,r=e.length/3;i!==r;i++){this.getVertex(i,n);let o=n.lengthSquared();o>t&&(t=o)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let r=h1,o=u1;r.position=t,r.quaternion=e,this.aabb.toWorldFrame(r,o),n.copy(o.lowerBound),i.copy(o.upperBound)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}static createTorus(t,e,n,i,r){t===void 0&&(t=1),e===void 0&&(e=.5),n===void 0&&(n=8),i===void 0&&(i=6),r===void 0&&(r=Math.PI*2);let o=[],a=[];for(let c=0;c<=n;c++)for(let l=0;l<=i;l++){let h=l/i*r,u=c/n*Math.PI*2,d=(t+e*Math.cos(u))*Math.cos(h),f=(t+e*Math.cos(u))*Math.sin(h),m=e*Math.sin(u);o.push(d,f,m)}for(let c=1;c<=n;c++)for(let l=1;l<=i;l++){let h=(i+1)*c+l-1,u=(i+1)*(c-1)+l-1,d=(i+1)*(c-1)+l,f=(i+1)*c+l;a.push(h,u,f),a.push(u,d,f)}return new s(o,a)}},o1=new M,Ta=new Fe,a1=new M,c1=new M,Yd=new M,$d=new M,Zd=new M,jd=new M,Jd=new M,ms=new Fe,l1=new M,h1=new _e,u1=new Fe,eo=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},Ba=class extends eo{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,c=e.bodies,l=c.length,h=t,u,d,f,m,x,g;if(a!==0)for(let b=0;b!==l;b++)c[b].updateSolveMassProperties();let p=f1,y=p1,w=d1;p.length=a,y.length=a,w.length=a;for(let b=0;b!==a;b++){let I=o[b];w[b]=0,y[b]=I.computeB(h),p[b]=1/I.computeC()}if(a!==0){for(let A=0;A!==l;A++){let L=c[A],E=L.vlambda,_=L.wlambda;E.set(0,0,0),_.set(0,0,0)}for(n=0;n!==i;n++){m=0;for(let A=0;A!==a;A++){let L=o[A];u=y[A],d=p[A],g=w[A],x=L.computeGWlambda(),f=d*(u-x-L.eps*g),g+f<L.minForce?f=L.minForce-g:g+f>L.maxForce&&(f=L.maxForce-g),w[A]+=f,m+=f>0?f:-f,L.addToWlambda(f)}if(m*m<r)break}for(let A=0;A!==l;A++){let L=c[A],E=L.velocity,_=L.angularVelocity;L.vlambda.vmul(L.linearFactor,L.vlambda),E.vadd(L.vlambda,E),L.wlambda.vmul(L.angularFactor,L.wlambda),_.vadd(L.wlambda,_)}let b=o.length,I=1/h;for(;b--;)o[b].multiplier=w[b]*I}return n}},d1=[],f1=[],p1=[],Lh=class extends eo{constructor(t){for(super(),this.iterations=10,this.tolerance=1e-7,this.subsolver=t,this.nodes=[],this.nodePool=[];this.nodePool.length<128;)this.nodePool.push(this.createNode())}createNode(){return{body:null,children:[],eqs:[],visited:!1}}solve(t,e){let n=m1,i=this.nodePool,r=e.bodies,o=this.equations,a=o.length,c=r.length,l=this.subsolver;for(;i.length<c;)i.push(this.createNode());n.length=c;for(let m=0;m<c;m++)n[m]=i[m];for(let m=0;m!==c;m++){let x=n[m];x.body=r[m],x.children.length=0,x.eqs.length=0,x.visited=!1}for(let m=0;m!==a;m++){let x=o[m],g=r.indexOf(x.bi),p=r.indexOf(x.bj),y=n[g],w=n[p];y.children.push(w),y.eqs.push(x),w.children.push(y),w.eqs.push(x)}let h,u=0,d=g1;l.tolerance=this.tolerance,l.iterations=this.iterations;let f=x1;for(;h=uf(n);){d.length=0,f.bodies.length=0,v1(h,_1,f.bodies,d);let m=d.length;d=d.sort(b1);for(let x=0;x!==m;x++)l.addEquation(d[x]);l.solve(t,f),l.removeAllEquations(),u++}return u}},m1=[],g1=[],x1={bodies:[]},y1=pe.STATIC;function uf(s){let t=s.length;for(let e=0;e!==t;e++){let n=s[e];if(!n.visited&&!(n.body.type&y1))return n}return!1}var Aa=[];function v1(s,t,e,n){for(Aa.push(s),s.visited=!0,t(s,e,n);Aa.length;){let i=Aa.pop(),r;for(;r=uf(i.children);)r.visited=!0,t(r,e,n),Aa.push(r)}}function _1(s,t,e){t.push(s.body);let n=s.eqs.length;for(let i=0;i!==n;i++){let r=s.eqs[i];e.includes(r)||e.push(r)}}function b1(s,t){return t.id-s.id}var Fa=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},Ua=class extends Fa{constructor(){super(...arguments),this.type=M}constructObject(){return new M}},Ne={sphereSphere:Nt.types.SPHERE,spherePlane:Nt.types.SPHERE|Nt.types.PLANE,boxBox:Nt.types.BOX|Nt.types.BOX,sphereBox:Nt.types.SPHERE|Nt.types.BOX,planeBox:Nt.types.PLANE|Nt.types.BOX,convexConvex:Nt.types.CONVEXPOLYHEDRON,sphereConvex:Nt.types.SPHERE|Nt.types.CONVEXPOLYHEDRON,planeConvex:Nt.types.PLANE|Nt.types.CONVEXPOLYHEDRON,boxConvex:Nt.types.BOX|Nt.types.CONVEXPOLYHEDRON,sphereHeightfield:Nt.types.SPHERE|Nt.types.HEIGHTFIELD,boxHeightfield:Nt.types.BOX|Nt.types.HEIGHTFIELD,convexHeightfield:Nt.types.CONVEXPOLYHEDRON|Nt.types.HEIGHTFIELD,sphereParticle:Nt.types.PARTICLE|Nt.types.SPHERE,planeParticle:Nt.types.PLANE|Nt.types.PARTICLE,boxParticle:Nt.types.BOX|Nt.types.PARTICLE,convexParticle:Nt.types.PARTICLE|Nt.types.CONVEXPOLYHEDRON,cylinderCylinder:Nt.types.CYLINDER,sphereCylinder:Nt.types.SPHERE|Nt.types.CYLINDER,planeCylinder:Nt.types.PLANE|Nt.types.CYLINDER,boxCylinder:Nt.types.BOX|Nt.types.CYLINDER,convexCylinder:Nt.types.CONVEXPOLYHEDRON|Nt.types.CYLINDER,heightfieldCylinder:Nt.types.HEIGHTFIELD|Nt.types.CYLINDER,particleCylinder:Nt.types.PARTICLE|Nt.types.CYLINDER,sphereTrimesh:Nt.types.SPHERE|Nt.types.TRIMESH,planeTrimesh:Nt.types.PLANE|Nt.types.TRIMESH},za=class{get[Ne.sphereSphere](){return this.sphereSphere}get[Ne.spherePlane](){return this.spherePlane}get[Ne.boxBox](){return this.boxBox}get[Ne.sphereBox](){return this.sphereBox}get[Ne.planeBox](){return this.planeBox}get[Ne.convexConvex](){return this.convexConvex}get[Ne.sphereConvex](){return this.sphereConvex}get[Ne.planeConvex](){return this.planeConvex}get[Ne.boxConvex](){return this.boxConvex}get[Ne.sphereHeightfield](){return this.sphereHeightfield}get[Ne.boxHeightfield](){return this.boxHeightfield}get[Ne.convexHeightfield](){return this.convexHeightfield}get[Ne.sphereParticle](){return this.sphereParticle}get[Ne.planeParticle](){return this.planeParticle}get[Ne.boxParticle](){return this.boxParticle}get[Ne.convexParticle](){return this.convexParticle}get[Ne.cylinderCylinder](){return this.convexConvex}get[Ne.sphereCylinder](){return this.sphereConvex}get[Ne.planeCylinder](){return this.planeConvex}get[Ne.boxCylinder](){return this.boxConvex}get[Ne.convexCylinder](){return this.convexConvex}get[Ne.heightfieldCylinder](){return this.heightfieldCylinder}get[Ne.particleCylinder](){return this.particleCylinder}get[Ne.sphereTrimesh](){return this.sphereTrimesh}get[Ne.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Ua,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Yi(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let c=this.currentContactMaterial;a.restitution=c.restitution,a.setSpookParams(c.contactEquationStiffness,c.contactEquationRelaxation,this.world.dt);let l=n.material||t.material,h=i.material||e.material;return l&&h&&l.restitution>=0&&h.restitution>=0&&(a.restitution=l.restitution*h.restitution),a.si=r||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,r=t.si,o=t.sj,a=this.world,c=this.currentContactMaterial,l=c.friction,h=r.material||n.material,u=o.material||i.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(l=h.friction*u.friction),l>0){let d=l*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let m=this.frictionEquationPool,x=m.length?m.pop():new Kr(n,i,d*f),g=m.length?m.pop():new Kr(n,i,d*f);return x.bi=g.bi=n,x.bj=g.bj=i,x.minForce=g.minForce=-d*f,x.maxForce=g.maxForce=d*f,x.ri.copy(t.ri),x.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(x.t,g.t),x.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),g.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),x.enabled=g.enabled=t.enabled,e.push(x,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];gs.setZero(),dr.setZero(),fr.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(gs.vadd(e.ni,gs),dr.vadd(e.ri,dr),fr.vadd(e.rj,fr)):(gs.vsub(e.ni,gs),dr.vadd(e.rj,dr),fr.vadd(e.ri,fr));let o=1/t;dr.scale(o,n.ri),fr.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),gs.normalize(),gs.tangents(n.t,i.t)}getContacts(t,e,n,i,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let c=S1,l=E1,h=M1,u=w1;for(let d=0,f=t.length;d!==f;d++){let m=t[d],x=e[d],g=null;m.material&&x.material&&(g=n.getContactMaterial(m.material,x.material)||null);let p=m.type&pe.KINEMATIC&&x.type&pe.STATIC||m.type&pe.STATIC&&x.type&pe.KINEMATIC||m.type&pe.KINEMATIC&&x.type&pe.KINEMATIC;for(let y=0;y<m.shapes.length;y++){m.quaternion.mult(m.shapeOrientations[y],c),m.quaternion.vmult(m.shapeOffsets[y],h),h.vadd(m.position,h);let w=m.shapes[y];for(let b=0;b<x.shapes.length;b++){x.quaternion.mult(x.shapeOrientations[b],l),x.quaternion.vmult(x.shapeOffsets[b],u),u.vadd(x.position,u);let I=x.shapes[b];if(!(w.collisionFilterMask&I.collisionFilterGroup&&I.collisionFilterMask&w.collisionFilterGroup)||h.distanceTo(u)>w.boundingSphereRadius+I.boundingSphereRadius)continue;let A=null;w.material&&I.material&&(A=n.getContactMaterial(w.material,I.material)||null),this.currentContactMaterial=A||g||n.defaultContactMaterial;let L=w.type|I.type,E=this[L];if(E){let _=!1;w.type<I.type?_=E.call(this,w,I,h,u,c,l,m,x,w,I,p):_=E.call(this,I,w,u,h,l,c,x,m,w,I,p),_&&p&&(n.shapeOverlapKeeper.set(w.id,I.id),n.bodyOverlapKeeper.set(m.id,x.id))}}}}}sphereSphere(t,e,n,i,r,o,a,c,l,h,u){if(u)return n.distanceSquared(i)<(t.radius+e.radius)**2;let d=this.createContactEquation(a,c,t,e,l,h);i.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(i,d.rj),d.rj.vsub(c.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,n,i,r,o,a,c,l,h,u){let d=this.createContactEquation(a,c,t,e,l,h);if(d.ni.set(0,0,1),o.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),n.vsub(i,Ca),d.ni.scale(d.ni.dot(Ca),Kd),Ca.vsub(Kd,d.rj),-Ca.dot(d.ni)<=t.radius){if(u)return!0;let f=d.ri,m=d.rj;f.vadd(n,f),f.vsub(a.position,f),m.vadd(i,m),m.vsub(c.position,m),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,u)}sphereBox(t,e,n,i,r,o,a,c,l,h,u){let d=this.v3pool,f=J1;n.vsub(i,Ra),e.getSideNormals(f,o);let m=t.radius,x=!1,g=Q1,p=tb,y=eb,w=null,b=0,I=0,A=0,L=null;for(let C=0,U=f.length;C!==U&&x===!1;C++){let F=$1;F.copy(f[C]);let X=F.length();F.normalize();let K=Ra.dot(F);if(K<X+m&&K>0){let at=Z1,rt=j1;at.copy(f[(C+1)%3]),rt.copy(f[(C+2)%3]);let wt=at.length(),G=rt.length();at.normalize(),rt.normalize();let ht=Ra.dot(at),yt=Ra.dot(rt);if(ht<wt&&ht>-wt&&yt<G&&yt>-G){let xt=Math.abs(K-X-m);if((L===null||xt<L)&&(L=xt,I=ht,A=yt,w=X,g.copy(F),p.copy(at),y.copy(rt),b++,u))return!0}}}if(b){x=!0;let C=this.createContactEquation(a,c,t,e,l,h);g.scale(-m,C.ri),C.ni.copy(g),C.ni.negate(C.ni),g.scale(w,g),p.scale(I,p),g.vadd(p,g),y.scale(A,y),g.vadd(y,C.rj),C.ri.vadd(n,C.ri),C.ri.vsub(a.position,C.ri),C.rj.vadd(i,C.rj),C.rj.vsub(c.position,C.rj),this.result.push(C),this.createFrictionEquationsFromContact(C,this.frictionResult)}let E=d.get(),_=K1;for(let C=0;C!==2&&!x;C++)for(let U=0;U!==2&&!x;U++)for(let F=0;F!==2&&!x;F++)if(E.set(0,0,0),C?E.vadd(f[0],E):E.vsub(f[0],E),U?E.vadd(f[1],E):E.vsub(f[1],E),F?E.vadd(f[2],E):E.vsub(f[2],E),i.vadd(E,_),_.vsub(n,_),_.lengthSquared()<m*m){if(u)return!0;x=!0;let X=this.createContactEquation(a,c,t,e,l,h);X.ri.copy(_),X.ri.normalize(),X.ni.copy(X.ri),X.ri.scale(m,X.ri),X.rj.copy(E),X.ri.vadd(n,X.ri),X.ri.vsub(a.position,X.ri),X.rj.vadd(i,X.rj),X.rj.vsub(c.position,X.rj),this.result.push(X),this.createFrictionEquationsFromContact(X,this.frictionResult)}d.release(E),E=null;let v=d.get(),R=d.get(),z=d.get(),D=d.get(),N=d.get(),O=f.length;for(let C=0;C!==O&&!x;C++)for(let U=0;U!==O&&!x;U++)if(C%3!==U%3){f[U].cross(f[C],v),v.normalize(),f[C].vadd(f[U],R),z.copy(n),z.vsub(R,z),z.vsub(i,z);let F=z.dot(v);v.scale(F,D);let X=0;for(;X===C%3||X===U%3;)X++;N.copy(n),N.vsub(D,N),N.vsub(R,N),N.vsub(i,N);let K=Math.abs(F),at=N.length();if(K<f[X].length()&&at<m){if(u)return!0;x=!0;let rt=this.createContactEquation(a,c,t,e,l,h);R.vadd(D,rt.rj),rt.rj.copy(rt.rj),N.negate(rt.ni),rt.ni.normalize(),rt.ri.copy(rt.rj),rt.ri.vadd(i,rt.ri),rt.ri.vsub(n,rt.ri),rt.ri.normalize(),rt.ri.scale(m,rt.ri),rt.ri.vadd(n,rt.ri),rt.ri.vsub(a.position,rt.ri),rt.rj.vadd(i,rt.rj),rt.rj.vsub(c.position,rt.rj),this.result.push(rt),this.createFrictionEquationsFromContact(rt,this.frictionResult)}}d.release(v,R,z,D,N)}planeBox(t,e,n,i,r,o,a,c,l,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,r,o,a,c,t,e,u)}convexConvex(t,e,n,i,r,o,a,c,l,h,u,d,f){let m=gb;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,i,o,m,d,f)){let x=[],g=xb;t.clipAgainstHull(n,r,e,i,o,m,-100,100,x);let p=0;for(let y=0;y!==x.length;y++){if(u)return!0;let w=this.createContactEquation(a,c,t,e,l,h),b=w.ri,I=w.rj;m.negate(w.ni),x[y].normal.negate(g),g.scale(x[y].depth,g),x[y].point.vadd(g,b),I.copy(x[y].point),b.vsub(n,b),I.vsub(i,I),b.vadd(n,b),b.vsub(a.position,b),I.vadd(i,I),I.vsub(c.position,I),this.result.push(w),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(w,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}}sphereConvex(t,e,n,i,r,o,a,c,l,h,u){let d=this.v3pool;n.vsub(i,nb);let f=e.faceNormals,m=e.faces,x=e.vertices,g=t.radius,p=!1;for(let y=0;y!==x.length;y++){let w=x[y],b=ob;o.vmult(w,b),i.vadd(b,b);let I=rb;if(b.vsub(n,I),I.lengthSquared()<g*g){if(u)return!0;p=!0;let A=this.createContactEquation(a,c,t,e,l,h);A.ri.copy(I),A.ri.normalize(),A.ni.copy(A.ri),A.ri.scale(g,A.ri),b.vsub(i,A.rj),A.ri.vadd(n,A.ri),A.ri.vsub(a.position,A.ri),A.rj.vadd(i,A.rj),A.rj.vsub(c.position,A.rj),this.result.push(A),this.createFrictionEquationsFromContact(A,this.frictionResult);return}}for(let y=0,w=m.length;y!==w&&p===!1;y++){let b=f[y],I=m[y],A=ab;o.vmult(b,A);let L=cb;o.vmult(x[I[0]],L),L.vadd(i,L);let E=lb;A.scale(-g,E),n.vadd(E,E);let _=hb;E.vsub(L,_);let v=_.dot(A),R=ub;if(n.vsub(L,R),v<0&&R.dot(A)>0){let z=[];for(let D=0,N=I.length;D!==N;D++){let O=d.get();o.vmult(x[I[D]],O),i.vadd(O,O),z.push(O)}if(Y1(z,A,n)){if(u)return!0;p=!0;let D=this.createContactEquation(a,c,t,e,l,h);A.scale(-g,D.ri),A.negate(D.ni);let N=d.get();A.scale(-v,N);let O=d.get();A.scale(-g,O),n.vsub(i,D.rj),D.rj.vadd(O,D.rj),D.rj.vadd(N,D.rj),D.rj.vadd(i,D.rj),D.rj.vsub(c.position,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),d.release(N),d.release(O),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult);for(let C=0,U=z.length;C!==U;C++)d.release(z[C]);return}else for(let D=0;D!==I.length;D++){let N=d.get(),O=d.get();o.vmult(x[I[(D+1)%I.length]],N),o.vmult(x[I[(D+2)%I.length]],O),i.vadd(N,N),i.vadd(O,O);let C=ib;O.vsub(N,C);let U=sb;C.unit(U);let F=d.get(),X=d.get();n.vsub(N,X);let K=X.dot(U);U.scale(K,F),F.vadd(N,F);let at=d.get();if(F.vsub(n,at),K>0&&K*K<C.lengthSquared()&&at.lengthSquared()<g*g){if(u)return!0;let rt=this.createContactEquation(a,c,t,e,l,h);F.vsub(i,rt.rj),F.vsub(n,rt.ni),rt.ni.normalize(),rt.ni.scale(g,rt.ri),rt.rj.vadd(i,rt.rj),rt.rj.vsub(c.position,rt.rj),rt.ri.vadd(n,rt.ri),rt.ri.vsub(a.position,rt.ri),this.result.push(rt),this.createFrictionEquationsFromContact(rt,this.frictionResult);for(let wt=0,G=z.length;wt!==G;wt++)d.release(z[wt]);d.release(N),d.release(O),d.release(F),d.release(at),d.release(X);return}d.release(N),d.release(O),d.release(F),d.release(at),d.release(X)}for(let D=0,N=z.length;D!==N;D++)d.release(z[D])}}}planeConvex(t,e,n,i,r,o,a,c,l,h,u){let d=db,f=fb;f.set(0,0,1),r.vmult(f,f);let m=0,x=pb;for(let g=0;g!==e.vertices.length;g++)if(d.copy(e.vertices[g]),o.vmult(d,d),i.vadd(d,d),d.vsub(n,x),f.dot(x)<=0){if(u)return!0;let y=this.createContactEquation(a,c,t,e,l,h),w=mb;f.scale(f.dot(x),w),d.vsub(w,w),w.vsub(n,y.ri),y.ni.copy(f),d.vsub(i,y.rj),y.ri.vadd(n,y.ri),y.ri.vsub(a.position,y.ri),y.rj.vadd(i,y.rj),y.rj.vsub(c.position,y.rj),this.result.push(y),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}boxConvex(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,u)}sphereHeightfield(t,e,n,i,r,o,a,c,l,h,u){let d=e.data,f=t.radius,m=e.elementSize,x=Rb,g=Cb;_e.pointToLocalFrame(i,o,n,g);let p=Math.floor((g.x-f)/m)-1,y=Math.ceil((g.x+f)/m)+1,w=Math.floor((g.y-f)/m)-1,b=Math.ceil((g.y+f)/m)+1;if(y<0||b<0||p>d.length||w>d[0].length)return;p<0&&(p=0),y<0&&(y=0),w<0&&(w=0),b<0&&(b=0),p>=d.length&&(p=d.length-1),y>=d.length&&(y=d.length-1),b>=d[0].length&&(b=d[0].length-1),w>=d[0].length&&(w=d[0].length-1);let I=[];e.getRectMinMax(p,w,y,b,I);let A=I[0],L=I[1];if(g.z-f>L||g.z+f<A)return;let E=this.result;for(let _=p;_<y;_++)for(let v=w;v<b;v++){let R=E.length,z=!1;if(e.getConvexTrianglePillar(_,v,!1),_e.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(z=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,c,t,e,u)),u&&z||(e.getConvexTrianglePillar(_,v,!0),_e.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(z=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,c,t,e,u)),u&&z))return!0;if(E.length-R>2)return}}boxHeightfield(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,u)}convexHeightfield(t,e,n,i,r,o,a,c,l,h,u){let d=e.data,f=e.elementSize,m=t.boundingSphereRadius,x=Tb,g=Ab,p=Eb;_e.pointToLocalFrame(i,o,n,p);let y=Math.floor((p.x-m)/f)-1,w=Math.ceil((p.x+m)/f)+1,b=Math.floor((p.y-m)/f)-1,I=Math.ceil((p.y+m)/f)+1;if(w<0||I<0||y>d.length||b>d[0].length)return;y<0&&(y=0),w<0&&(w=0),b<0&&(b=0),I<0&&(I=0),y>=d.length&&(y=d.length-1),w>=d.length&&(w=d.length-1),I>=d[0].length&&(I=d[0].length-1),b>=d[0].length&&(b=d[0].length-1);let A=[];e.getRectMinMax(y,b,w,I,A);let L=A[0],E=A[1];if(!(p.z-m>E||p.z+m<L))for(let _=y;_<w;_++)for(let v=b;v<I;v++){let R=!1;if(e.getConvexTrianglePillar(_,v,!1),_e.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(R=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,c,null,null,u,g,null)),u&&R||(e.getConvexTrianglePillar(_,v,!0),_e.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(R=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,c,null,null,u,g,null)),u&&R))return!0}}sphereParticle(t,e,n,i,r,o,a,c,l,h,u){let d=bb;if(d.set(0,0,1),i.vsub(n,d),d.lengthSquared()<=t.radius*t.radius){if(u)return!0;let m=this.createContactEquation(c,a,e,t,l,h);d.normalize(),m.rj.copy(d),m.rj.scale(t.radius,m.rj),m.ni.copy(d),m.ni.negate(m.ni),m.ri.set(0,0,0),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}planeParticle(t,e,n,i,r,o,a,c,l,h,u){let d=yb;d.set(0,0,1),a.quaternion.vmult(d,d);let f=vb;if(i.vsub(a.position,f),d.dot(f)<=0){if(u)return!0;let x=this.createContactEquation(c,a,e,t,l,h);x.ni.copy(d),x.ni.negate(x.ni),x.ri.set(0,0,0);let g=_b;d.scale(d.dot(i),g),i.vsub(g,g),x.rj.copy(g),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,i,r,o,a,c,l,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,r,o,a,c,t,e,u)}convexParticle(t,e,n,i,r,o,a,c,l,h,u){let d=-1,f=wb,m=Sb,x=null,g=Mb;if(g.copy(i),g.vsub(n,g),r.conjugate(Qd),Qd.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let p=0,y=t.faces.length;p!==y;p++){let w=[t.worldVertices[t.faces[p][0]]],b=t.worldFaceNormals[p];i.vsub(w[0],tf);let I=-b.dot(tf);if(x===null||Math.abs(I)<Math.abs(x)){if(u)return!0;x=I,d=p,f.copy(b)}}if(d!==-1){let p=this.createContactEquation(c,a,e,t,l,h);f.scale(x,m),m.vadd(i,m),m.vsub(n,m),p.rj.copy(m),f.negate(p.ni),p.ri.set(0,0,0);let y=p.ri,w=p.rj;y.vadd(i,y),y.vsub(c.position,y),w.vadd(n,w),w.vsub(a.position,w),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,r,o,a,c,l,h,u){return this.convexHeightfield(e,t,i,n,o,r,c,a,l,h,u)}particleCylinder(t,e,n,i,r,o,a,c,l,h,u){return this.convexParticle(e,t,i,n,o,r,c,a,l,h,u)}sphereTrimesh(t,e,n,i,r,o,a,c,l,h,u){let d=N1,f=D1,m=B1,x=F1,g=U1,p=z1,y=V1,w=L1,b=I1,I=G1;_e.pointToLocalFrame(i,o,n,g);let A=t.radius;y.lowerBound.set(g.x-A,g.y-A,g.z-A),y.upperBound.set(g.x+A,g.y+A,g.z+A),e.getTrianglesInAABB(y,I);let L=P1,E=t.radius*t.radius;for(let D=0;D<I.length;D++)for(let N=0;N<3;N++)if(e.getVertex(e.indices[I[D]*3+N],L),L.vsub(g,b),b.lengthSquared()<=E){if(w.copy(L),_e.pointToWorldFrame(i,o,w,L),L.vsub(n,b),u)return!0;let O=this.createContactEquation(a,c,t,e,l,h);O.ni.copy(b),O.ni.normalize(),O.ri.copy(O.ni),O.ri.scale(t.radius,O.ri),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),O.rj.copy(L),O.rj.vsub(c.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}for(let D=0;D<I.length;D++)for(let N=0;N<3;N++){e.getVertex(e.indices[I[D]*3+N],d),e.getVertex(e.indices[I[D]*3+(N+1)%3],f),f.vsub(d,m),g.vsub(f,p);let O=p.dot(m);g.vsub(d,p);let C=p.dot(m);if(C>0&&O<0&&(g.vsub(d,p),x.copy(m),x.normalize(),C=p.dot(x),x.scale(C,p),p.vadd(d,p),p.distanceTo(g)<t.radius)){if(u)return!0;let F=this.createContactEquation(a,c,t,e,l,h);p.vsub(g,F.ni),F.ni.normalize(),F.ni.scale(t.radius,F.ri),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),_e.pointToWorldFrame(i,o,p,p),p.vsub(c.position,F.rj),_e.vectorToWorldFrame(o,F.ni,F.ni),_e.vectorToWorldFrame(o,F.ri,F.ri),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}}let _=k1,v=O1,R=H1,z=R1;for(let D=0,N=I.length;D!==N;D++){e.getTriangleVertices(I[D],_,v,R),e.getNormal(I[D],z),g.vsub(_,p);let O=p.dot(z);if(z.scale(O,p),g.vsub(p,p),O=p.distanceTo(g),Sn.pointInTriangle(p,_,v,R)&&O<t.radius){if(u)return!0;let C=this.createContactEquation(a,c,t,e,l,h);p.vsub(g,C.ni),C.ni.normalize(),C.ni.scale(t.radius,C.ri),C.ri.vadd(n,C.ri),C.ri.vsub(a.position,C.ri),_e.pointToWorldFrame(i,o,p,p),p.vsub(c.position,C.rj),_e.vectorToWorldFrame(o,C.ni,C.ni),_e.vectorToWorldFrame(o,C.ri,C.ri),this.result.push(C),this.createFrictionEquationsFromContact(C,this.frictionResult)}}I.length=0}planeTrimesh(t,e,n,i,r,o,a,c,l,h,u){let d=new M,f=T1;f.set(0,0,1),r.vmult(f,f);for(let m=0;m<e.vertices.length/3;m++){e.getVertex(m,d);let x=new M;x.copy(d),_e.pointToWorldFrame(i,o,x,d);let g=A1;if(d.vsub(n,g),f.dot(g)<=0){if(u)return!0;let y=this.createContactEquation(a,c,t,e,l,h);y.ni.copy(f);let w=C1;f.scale(g.dot(f),w),d.vsub(w,w),y.ri.copy(w),y.ri.vsub(a.position,y.ri),y.rj.copy(d),y.rj.vsub(c.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}}},gs=new M,dr=new M,fr=new M,M1=new M,w1=new M,S1=new nn,E1=new nn,T1=new M,A1=new M,C1=new M,R1=new M,I1=new M;new M;var P1=new M,L1=new M,N1=new M,D1=new M,B1=new M,F1=new M,U1=new M,z1=new M,k1=new M,O1=new M,H1=new M,V1=new Fe,G1=[],Ca=new M,Kd=new M,W1=new M,q1=new M,X1=new M;function Y1(s,t,e){let n=null,i=s.length;for(let r=0;r!==i;r++){let o=s[r],a=W1;s[(r+1)%i].vsub(o,a);let c=q1;a.cross(t,c);let l=X1;e.vsub(o,l);let h=c.dot(l);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Ra=new M,$1=new M,Z1=new M,j1=new M,J1=[new M,new M,new M,new M,new M,new M],K1=new M,Q1=new M,tb=new M,eb=new M,nb=new M,ib=new M,sb=new M,rb=new M,ob=new M,ab=new M,cb=new M,lb=new M,hb=new M,ub=new M;new M;new M;var db=new M,fb=new M,pb=new M,mb=new M,gb=new M,xb=new M,yb=new M,vb=new M,_b=new M,bb=new M,Qd=new nn,Mb=new M;new M;var wb=new M,tf=new M,Sb=new M,Eb=new M,Tb=new M,Ab=[0],Cb=new M,Rb=new M,ka=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let o=i.length-1;o>=r;o--)i[o+1]=i[o];i[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,r=n.length,o=i.length,a=0;for(let c=0;c<r;c++){let l=!1,h=n[c];for(;h>i[a];)a++;l=h===i[a],l||ef(t,h)}a=0;for(let c=0;c<o;c++){let l=!1,h=i[c];for(;h>n[a];)a++;l=n[a]===h,l||ef(e,h)}}};function ef(s,t){s.push((t&4294901760)>>16,t&65535)}var dh=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`,Nh=class{constructor(){this.data={keys:[]}}get(t,e){let n=dh(t,e);return this.data[n]}set(t,e,n){let i=dh(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=dh(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},Dh=class extends Zr{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new M,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new M,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new Ia,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Ba,this.constraints=[],this.narrowphase=new za(this),this.collisionMatrix=new $r,this.collisionMatrixPrevious=new $r,this.bodyOverlapKeeper=new ka,this.shapeOverlapKeeper=new ka,this.contactmaterials=[],this.contactMaterialTable=new Nh,this.defaultMaterial=new to("default"),this.defaultContactMaterial=new Qr(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof $i?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=Sn.ALL,n.from=t,n.to=e,n.callback=i,fh.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=Sn.ANY,n.from=t,n.to=e,n.result=i,fh.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=Sn.CLOSEST,n.from=t,n.to=e,n.result=i,fh.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof pe&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let r=0;r<i.length;r++){let o=i[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Qe.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=Qe.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(Qe.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let c=this.bodies[a];c.previousPosition.lerp(c.position,o,c.interpolatedPosition),c.previousQuaternion.slerp(c.quaternion,o,c.interpolatedQuaternion),c.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=Db,i=Bb,r=this.bodies.length,o=this.bodies,a=this.solver,c=this.gravity,l=this.doProfiling,h=this.profile,u=pe.DYNAMIC,d=-1/0,f=this.constraints,m=Nb;c.length();let x=c.x,g=c.y,p=c.z,y=0;for(l&&(d=Qe.now()),y=0;y!==r;y++){let D=o[y];if(D.type===u){let N=D.force,O=D.mass;N.x+=O*x,N.y+=O*g,N.z+=O*p}}for(let D=0,N=this.subsystems.length;D!==N;D++)this.subsystems[D].update();l&&(d=Qe.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),l&&(h.broadphase=Qe.now()-d);let w=f.length;for(y=0;y!==w;y++){let D=f[y];if(!D.collideConnected)for(let N=n.length-1;N>=0;N-=1)(D.bodyA===n[N]&&D.bodyB===i[N]||D.bodyB===n[N]&&D.bodyA===i[N])&&(n.splice(N,1),i.splice(N,1))}this.collisionMatrixTick(),l&&(d=Qe.now());let b=Lb,I=e.length;for(y=0;y!==I;y++)b.push(e[y]);e.length=0;let A=this.frictionEquations.length;for(y=0;y!==A;y++)m.push(this.frictionEquations[y]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,b,this.frictionEquations,m),l&&(h.narrowphase=Qe.now()-d),l&&(d=Qe.now()),y=0;y<this.frictionEquations.length;y++)a.addEquation(this.frictionEquations[y]);let L=e.length;for(let D=0;D!==L;D++){let N=e[D],O=N.bi,C=N.bj,U=N.si,F=N.sj,X;if(O.material&&C.material?X=this.getContactMaterial(O.material,C.material)||this.defaultContactMaterial:X=this.defaultContactMaterial,X.friction,O.material&&C.material&&(O.material.friction>=0&&C.material.friction>=0&&O.material.friction*C.material.friction,O.material.restitution>=0&&C.material.restitution>=0&&(N.restitution=O.material.restitution*C.material.restitution)),a.addEquation(N),O.allowSleep&&O.type===pe.DYNAMIC&&O.sleepState===pe.SLEEPING&&C.sleepState===pe.AWAKE&&C.type!==pe.STATIC){let K=C.velocity.lengthSquared()+C.angularVelocity.lengthSquared(),at=C.sleepSpeedLimit**2;K>=at*2&&(O.wakeUpAfterNarrowphase=!0)}if(C.allowSleep&&C.type===pe.DYNAMIC&&C.sleepState===pe.SLEEPING&&O.sleepState===pe.AWAKE&&O.type!==pe.STATIC){let K=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),at=O.sleepSpeedLimit**2;K>=at*2&&(C.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(O,C,!0),this.collisionMatrixPrevious.get(O,C)||(qr.body=C,qr.contact=N,O.dispatchEvent(qr),qr.body=O,C.dispatchEvent(qr)),this.bodyOverlapKeeper.set(O.id,C.id),this.shapeOverlapKeeper.set(U.id,F.id)}for(this.emitContactEvents(),l&&(h.makeContactConstraints=Qe.now()-d,d=Qe.now()),y=0;y!==r;y++){let D=o[y];D.wakeUpAfterNarrowphase&&(D.wakeUp(),D.wakeUpAfterNarrowphase=!1)}for(w=f.length,y=0;y!==w;y++){let D=f[y];D.update();for(let N=0,O=D.equations.length;N!==O;N++){let C=D.equations[N];a.addEquation(C)}}a.solve(t,this),l&&(h.solve=Qe.now()-d),a.removeAllEquations();let E=Math.pow;for(y=0;y!==r;y++){let D=o[y];if(D.type&u){let N=E(1-D.linearDamping,t),O=D.velocity;O.scale(N,O);let C=D.angularVelocity;if(C){let U=E(1-D.angularDamping,t);C.scale(U,C)}}}this.dispatchEvent(Pb),l&&(d=Qe.now());let v=this.stepnumber%(this.quatNormalizeSkip+1)===0,R=this.quatNormalizeFast;for(y=0;y!==r;y++)o[y].integrate(t,v,R);this.clearForces(),this.broadphase.dirty=!0,l&&(h.integrate=Qe.now()-d),this.stepnumber+=1,this.dispatchEvent(Ib);let z=!0;if(this.allowSleep)for(z=!1,y=0;y!==r;y++){let D=o[y];D.sleepTick(this.time),D.sleepState!==pe.SLEEPING&&(z=!0)}this.hasActiveBodies=z}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(_i,bi),t){for(let r=0,o=_i.length;r<o;r+=2)Xr.bodyA=this.getBodyById(_i[r]),Xr.bodyB=this.getBodyById(_i[r+1]),this.dispatchEvent(Xr);Xr.bodyA=Xr.bodyB=null}if(e){for(let r=0,o=bi.length;r<o;r+=2)Yr.bodyA=this.getBodyById(bi[r]),Yr.bodyB=this.getBodyById(bi[r+1]),this.dispatchEvent(Yr);Yr.bodyA=Yr.bodyB=null}_i.length=bi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(_i,bi),n){for(let r=0,o=_i.length;r<o;r+=2){let a=this.getShapeById(_i[r]),c=this.getShapeById(_i[r+1]);Mi.shapeA=a,Mi.shapeB=c,a&&(Mi.bodyA=a.body),c&&(Mi.bodyB=c.body),this.dispatchEvent(Mi)}Mi.bodyA=Mi.bodyB=Mi.shapeA=Mi.shapeB=null}if(i){for(let r=0,o=bi.length;r<o;r+=2){let a=this.getShapeById(bi[r]),c=this.getShapeById(bi[r+1]);wi.shapeA=a,wi.shapeB=c,a&&(wi.bodyA=a.body),c&&(wi.bodyB=c.body),this.dispatchEvent(wi)}wi.bodyA=wi.bodyB=wi.shapeA=wi.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new Fe;var fh=new Sn,Qe=globalThis.performance||{};if(!Qe.now){let s=Date.now();Qe.timing&&Qe.timing.navigationStart&&(s=Qe.timing.navigationStart),Qe.now=()=>Date.now()-s}new M;var Ib={type:"postStep"},Pb={type:"preStep"},qr={type:pe.COLLIDE_EVENT_NAME,body:null,contact:null},Lb=[],Nb=[],Db=[],Bb=[],_i=[],bi=[],Xr={type:"beginContact",bodyA:null,bodyB:null},Yr={type:"endContact",bodyA:null,bodyB:null},Mi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},wi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};function hn(s,t,e,n){let i=Math.hypot(s,t,e)||1,r=Math.sin(n/2);return[s/i*r,t/i*r,e/i*r,Math.cos(n/2)]}function Rn(s,t){let[e,n,i,r]=s,[o,a,c,l]=t;return[r*o+e*l+n*c-i*a,r*a-e*c+n*l+i*o,r*c+e*a-n*o+i*l,r*l-e*o-n*a-i*c]}function Fh(s,t){let[e,n,i,r]=s,[o,a,c]=t,l=r*o+n*c-i*a,h=r*a+i*o-e*c,u=r*c+e*a-n*o,d=-e*o-n*a-i*c;return[l*r+d*-e+h*-i-u*-n,h*r+d*-n+u*-e-l*-i,u*r+d*-i+l*-n-h*-e]}function mn(s,t,e){let n=s[0],i=t[0],r=e[0],o=s[1],a=t[1],c=e[1],l=s[2],h=t[2],u=e[2],d=n+a+u,f,m,x,g;if(d>0){let p=Math.sqrt(d+1)*2;g=.25*p,f=(h-c)/p,m=(r-l)/p,x=(o-i)/p}else if(n>a&&n>u){let p=Math.sqrt(1+n-a-u)*2;g=(h-c)/p,f=.25*p,m=(i+o)/p,x=(r+l)/p}else if(a>u){let p=Math.sqrt(1+a-n-u)*2;g=(r-l)/p,f=(i+o)/p,m=.25*p,x=(c+h)/p}else{let p=Math.sqrt(1+u-n-a)*2;g=(o-i)/p,f=(r+l)/p,m=(c+h)/p,x=.25*p}return[f,m,x,g]}function ae(s,t,e){return s<t?t:s>e?e:s}function Ai(s,t,e){let n=ae((e-s)/(t-s),0,1);return n*n*(3-2*n)}function Hn(s){let t=s>>>0||2654435769,e=function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,i)=>n+(i-n)*e(),e.int=(n,i)=>Math.floor(e.range(n,i+1)),e.pick=n=>n[Math.floor(e()*n.length)%n.length],e}function Zi(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var Fb=.3,Ga=1/120,Oe=Bh;function df(s,t){return t.set(s[0],s[1],s[2],s[3]),t}var Wa=class{constructor(){this.listeners={},this.state="idle",this.course=null,this.courseId=null,this.world=null,this.balls=[],this.participants=[],this.finishOrder=[],this.time=0,this.accum=0,this.pickMode="first",this.pickN=3,this.result=null,this.kinematics=[],this.oscillators=[],this.gravityFields=[],this.wormholes=[],this.maxSpeed=16,this.stuckTimer=0,this.runSeed=1,this.layoutSeed=0,this.spawnSeed=0,this.motionClock=0,this.stats={impacts:0,boosts:0,stuck:0,rescues:0,maxSpeed:0,oob:0,teleports:0,fieldTouches:0,maxFieldDwell:0,maxWormPerBall:0},this.bodyTags=new Map}on(t,e){return this.listeners[t]=e,this}_emit(t,...e){let n=this.listeners[t];n&&n(...e)}loadCourse(t,e,n={}){this.course=t,this.courseId=t.id,this.participants=e.map(h=>({name:h.name,weight:h.weight??1})),this.maxSpeed=t.maxSpeed??16,this.stats={impacts:0,boosts:0,stuck:0,rescues:0,maxSpeed:0,oob:0,teleports:0,fieldTouches:0,maxFieldDwell:0,maxWormPerBall:0},this.result=null,this.finishOrder=[],this.time=0,this.accum=0,this.state="idle",this.kinematics=[],this.oscillators=[],this.spawnSeed=(n.spawnSeed??Math.floor(Math.random()*4294967295))>>>0,this.layoutSeed=(t.layoutSeed??n.layoutSeed??0)>>>0,this.gravityFields=(t.gravityFields||[]).map(h=>({...h,pos:h.pos.slice(),planeNormal:h.planeNormal?h.planeNormal.slice():null})),this.wormholes=(t.wormholes||[]).map(h=>({...h,entry:h.entry.slice(),exit:h.exit.slice(),exitVel:h.exitVel.slice()})),this.bodyTags=new Map,this.ballByBodyId=new Map;let i=new Oe.World({gravity:new Oe.Vec3(0,-(t.gravity??14),0),allowSleep:!0});this.world=i,i.broadphase=new Oe.SAPBroadphase(i),i.solver.iterations=t.solverIterations??8,i.solver.tolerance=.002,i.defaultContactMaterial.friction=.1,i.defaultContactMaterial.restitution=.3;let r={ball:new Oe.Material("ball"),surface:new Oe.Material("surface"),rail:new Oe.Material("rail"),bumper:new Oe.Material("bumper"),spinner:new Oe.Material("spinner"),soft:new Oe.Material("soft")};this.mats=r;let o=(h,u,d,f)=>i.addContactMaterial(new Oe.ContactMaterial(h,u,{friction:d,restitution:f,contactEquationStiffness:1e7,contactEquationRelaxation:3}));o(r.ball,r.surface,.06,.25),o(r.ball,r.rail,.04,.3),o(r.ball,r.bumper,.04,.7),o(r.ball,r.spinner,.08,.3),o(r.ball,r.soft,.02,.05),o(r.ball,r.ball,.03,.36);for(let h of t.solids){if(h.collide===!1)continue;let u=new Oe.Body({mass:0,type:h.motion?Oe.Body.KINEMATIC:Oe.Body.STATIC,material:r[h.phys?.mat??"surface"]}),d=h.shapes&&h.shapes.length?h.shapes:[h];for(let f of d){let m=this._makeShape(f),x=f.shapePos?new Oe.Vec3(...f.shapePos):new Oe.Vec3(0,0,0),g=f.shapeQuat?df(f.shapeQuat,new Oe.Quaternion):new Oe.Quaternion;u.addShape(m,x,g)}if(u.position.set(h.pos[0],h.pos[1],h.pos[2]),h.quat&&df(h.quat,u.quaternion),u.userData={kind:h.style?.kind??"solid",tag:h.phys?.tag??h.style?.kind??"solid",kick:h.phys?.kick??0,solid:h},h.style?.kind&&this.bodyTags.set(u.id,h.style.kind),h.motion){let f=h.motion;if(f.type==="spin"){let m=f.axis||[0,1,0],x=Math.hypot(m[0],m[1],m[2])||1;u.angularVelocity.set(m[0]/x*f.speed,m[1]/x*f.speed,m[2]/x*f.speed),u.linearDamping=0,u.angularDamping=0,this.kinematics.push({body:u,axis:[m[0]/x,m[1]/x,m[2]/x],speed:f.speed})}else if(f.type==="oscillate"){let m=f.axis||[1,0,0],x=Math.hypot(m[0],m[1],m[2])||1;u.linearDamping=0,u.angularDamping=0,this.oscillators.push({body:u,base:[h.pos[0],h.pos[1],h.pos[2]],axis:[m[0]/x,m[1]/x,m[2]/x],amp:f.amp??.6,freq:f.freq??1.3,phase:f.phase??0})}}h.motion||u.updateMassProperties(),i.addBody(u)}this._updateOscillators();let a=this.participants.length,c=new Oe.Sphere(Fb);this.balls=[];for(let h=0;h<a;h++){let u=this.participants[h],d=new Oe.Body({mass:1,shape:c,material:r.ball,linearDamping:.01,angularDamping:.25,allowSleep:!1});d.userData={kind:"ball",index:h};let f={idx:h,num:h+1,name:u.name,weight:u.weight??1,body:d,active:!1,finished:!1,finishTime:0,rank:0,spawn:null,lastCheck:new Oe.Vec3,lastProgress:0,stall:0,stuck:0,kickCooldown:0,lastPos:[0,0,0],impactSpeed:0,wormCooldown:0,wormCount:0,fieldDwell:new Float32Array(this.gravityFields.length)};d.addEventListener("collide",m=>this._onBallCollide(f,m)),this.balls.push(f),this.ballByBodyId.set(d.id,f),i.addBody(d)}let l=Hn((this.spawnSeed^Zi(t.id)^a*2654435761)>>>0);for(let h=0;h<a;h++){let u=t.spawn(h,a,this.balls[h].weight,l,!0),d=this.balls[h];d.spawn=u,d.body.position.set(u.pos[0],u.pos[1],u.pos[2]),d.body.previousPosition.set(u.pos[0],u.pos[1],u.pos[2]),d.body.interpolatedPosition.set(u.pos[0],u.pos[1],u.pos[2]),d.body.velocity.set(0,0,0),d.body.angularVelocity.set(0,0,0),d.body.sleep()}return this.state="idle",this}_makeShape(t){if(t.t==="box")return new Oe.Box(new Oe.Vec3(t.half[0],t.half[1],t.half[2]));if(t.t==="sphere")return new Oe.Sphere(t.r);if(t.t==="cyl")return new Oe.Cylinder(t.rTop??t.r,t.rBot??t.r,t.h,t.seg??12);throw new Error("unknown shape "+t.t)}setPick(t,e){this.pickMode=t,e!=null&&(this.pickN=Math.max(1,Math.min(100,Math.floor(e)))),t==="topN"&&(this.pickN=Math.max(1,Math.min(this.balls.length,this.pickN)))}reset(){this.loadCourse(this.course,this.participants,{})}start(t){if(!this.course||this.state==="racing")return;this.runSeed=(t??Math.floor(Math.random()*4294967295))>>>0;let e=Hn((this.runSeed^Zi(this.course.id)^this.balls.length*7919)>>>0);this.rng=e,this.time=0,this.accum=0,this.finishOrder=[],this.result=null,this.stuckTimer=0,this.stats={impacts:0,boosts:0,stuck:0,rescues:0,maxSpeed:0,oob:0,teleports:0,fieldTouches:0,maxFieldDwell:0,maxWormPerBall:0},this.speedFactor=1;for(let n of this.balls){let i=this.course.spawn(n.idx,this.balls.length,n.weight,e,!1);n.spawn=i,n.active=!0,n.finished=!1,n.rank=0,n.finishTime=0,n.stuck=0,n.stall=0,n.kickCooldown=0,n.lastProgress=0,n.lastImpactTime=-1,n.bumperHits=0,n.wormCooldown=0,n.wormCount=0,n.fieldDwell&&n.fieldDwell.fill(0);let r=n.body;this.world.bodies.includes(r)||this.world.addBody(r),r.position.set(i.pos[0],i.pos[1],i.pos[2]),r.previousPosition.set(i.pos[0],i.pos[1],i.pos[2]),r.interpolatedPosition.set(i.pos[0],i.pos[1],i.pos[2]),r.quaternion.set(0,0,0,1),r.previousQuaternion.set(0,0,0,1),r.interpolatedQuaternion.set(0,0,0,1),r.angularVelocity.set(0,0,0),r.velocity.set(i.vel[0],i.vel[1],i.vel[2]),r.force.set(0,0,0),r.torque.set(0,0,0),r.wakeUp(),n.lastCheck.set(i.pos[0],i.pos[1],i.pos[2])}this.state="racing"}advanceIdle(t){if(!this.kinematics.length&&!this.oscillators.length)return;let e=Math.min(t,.05);this.motionClock+=e;for(let n of this.kinematics){let i=hn(n.axis[0],n.axis[1],n.axis[2],n.speed*e),r=n.body.quaternion,o=[r.x,r.y,r.z,r.w],a=Rn(i,o);r.set(a[0],a[1],a[2],a[3])}this._updateOscillators()}_updateOscillators(){let t=this.motionClock;for(let e of this.oscillators){let n=e.freq*t+e.phase,i=Math.sin(n),r=Math.cos(n),o=e.body,a=e.base[0]+e.axis[0]*e.amp*i,c=e.base[1]+e.axis[1]*e.amp*i,l=e.base[2]+e.axis[2]*e.amp*i;o.position.set(a,c,l),o.previousPosition.set(a,c,l),o.interpolatedPosition.set(a,c,l);let h=e.amp*e.freq*r;o.velocity.set(e.axis[0]*h,e.axis[1]*h,e.axis[2]*h),o.aabbNeedsUpdate=!0}}_applyGravityFields(t,e){let n=this.gravityFields;if(!n||!n.length)return;let i=t.body.position,r=t.body.velocity,o=t.fieldDwell;for(let a=0;a<n.length;a++){let c=n[a],l=i.x-c.pos[0],h=i.y-c.pos[1],u=i.z-c.pos[2],d=l,f=h,m=u;if(c.planeNormal){let D=c.planeNormal,N=l*D[0]+h*D[1]+u*D[2];if(Math.abs(N)>c.thickness){o[a]>0&&(o[a]=Math.max(0,o[a]-e*2.5));continue}d-=N*D[0],f-=N*D[1],m-=N*D[2]}let x=d*d+f*f+m*m,g=c.radius;if(x>=g*g){o[a]>0&&(o[a]=Math.max(0,o[a]-e*2.5));continue}let p=Math.sqrt(x);o[a]===0&&this.stats.fieldTouches++,o[a]+=e,o[a]>this.stats.maxFieldDwell&&(this.stats.maxFieldDwell=o[a]);let y=1;if(o[a]>c.dwellStart&&(y=ae(1-(o[a]-c.dwellStart)/Math.max(.05,c.dwellEnd-c.dwellStart),0,1)),y<=0)continue;let w=ae(p/g,0,1),b=1-w*w,I=b*b;c.mode==="attract"&&p<g*.3&&(I*=p/(g*.3)*(p/(g*.3)));let A=Math.min(c.accel,6.5)*I*y;if(A<.02)continue;let L=1/Math.max(p,.001),E=c.mode==="attract"?-1:1;if((r.x*d+r.y*f+r.z*m)*L*E>c.maxRadial)continue;let v=d*L*A*E,R=f*L*A*E,z=m*L*A*E;if(c.planeNormal){let D=c.planeNormal,N=v*D[0]+R*D[1]+z*D[2];v-=N*D[0],R-=N*D[1],z-=N*D[2]}r.x+=v*e,r.y+=R*e,r.z+=z*e}}_applyWormholes(t,e){if(t.wormCooldown>0){t.wormCooldown=Math.max(0,t.wormCooldown-e);return}let n=this.wormholes;if(!n||!n.length)return;let i=t.body.position,r=t.body.velocity;for(let o=0;o<n.length;o++){let a=n[o],c=i.x-a.entry[0],l=i.y-a.entry[1],h=i.z-a.entry[2];if(c*c+l*l+h*h>a.entryR*a.entryR)continue;let u=this.rng||Math.random,d=a.exit[0]+(u()-.5)*.1,f=a.exit[1],m=a.exit[2]+(u()-.5)*.1,x=a.exitVel;i.set(d,f,m),t.body.previousPosition.set(d,f,m),t.body.interpolatedPosition.set(d,f,m),r.set(x[0]+(u()-.5)*.5,x[1]+(u()-.5)*.2,x[2]+(u()-.5)*.5),t.body.angularVelocity.set(0,0,0),t.body.force.set(0,0,0),t.body.torque.set(0,0,0),t.body.aabbNeedsUpdate=!0,t.wormCooldown=a.cooldown??1.35,t.wormCount=(t.wormCount||0)+1,t.wormCount>this.stats.maxWormPerBall&&(this.stats.maxWormPerBall=t.wormCount),t.lastCheck.set(d,f,m),t.stall=0,this.stats.teleports++,this._emit("warp",t,a);return}}advance(t,e=1){if(this.state==="racing"){this.accum+=Math.min(t,.1)*e;let n=0,i=16+Math.ceil(e*16);for(;this.accum>=Ga&&n<i&&this.state==="racing";)this._step(Ga),this.accum-=Ga,n++;return this.accum>Ga*i&&(this.accum=0),n}return this.state==="idle"&&this.advanceIdle(t),0}_step(t){let e=this.course;this.time+=t,this.motionClock+=t,this._updateOscillators();let n=this.balls;for(let r=0;r<n.length;r++){let o=n[r];if(!o.active)continue;let a=o.body;o.kickCooldown>0&&(o.kickCooldown-=t),e.forces(o,t,this),this._applyGravityFields(o,t);let c=a.velocity,l=c.x*c.x+c.y*c.y+c.z*c.z,h=this.maxSpeed;if(l>h*h){let u=h/Math.sqrt(l);c.x*=u,c.y*=u,c.z*=u,l=h*h}l>this.stats.maxSpeed*this.stats.maxSpeed&&(this.stats.maxSpeed=Math.sqrt(l))}this.world.step(t);for(let r=0;r<n.length;r++){let o=n[r];o.active&&this._applyWormholes(o,t)}let i=this.time>(e.maxTime??80);for(let r=0;r<n.length;r++){let o=n[r];if(!o.active)continue;let a=o.body.position;if(e.finish(a,o)){if(this._finishBall(o),this.state!=="racing")return;continue}let c=e.bounds;(a.y<c.min[1]-2.5||a.y>c.max[1]+4||a.x<c.min[0]-2.5||a.x>c.max[0]+2.5||a.z<c.min[2]-2.5||a.z>c.max[2]+2.5)&&(this.stats.oob++,this.stats.rescues++,this.stats.stuck++,e.rescue(o,this))}if(this.stuckTimer+=t,this.stuckTimer>=.45){let r=this.stuckTimer;this.stuckTimer=0;for(let o=0;o<n.length;o++){let a=n[o];if(!a.active)continue;let c=a.body.position,l=a.body.velocity,h=c.x-a.lastCheck.x,u=c.y-a.lastCheck.y,d=c.z-a.lastCheck.z,f=Math.hypot(h,u,d),m=Math.hypot(l.x,l.y,l.z),x=e.progress(c);f<.08&&m<.5?(a.stuck++,this.stats.stuck++,a.stuck>=3&&this.stats.rescues++,e.nudge(a,a.stuck,this)):x<=a.lastProgress+.004?(a.stall+=r,a.stall>3.5&&(a.stall=0,a.stuck=Math.max(a.stuck+1,2),this.stats.stuck++,e.nudge(a,a.stuck,this))):(a.stall=0,f>.2&&(a.stuck=0)),x>a.lastProgress&&(a.lastProgress=x),a.lastCheck.set(c.x,c.y,c.z)}}if(i&&this.state==="racing"){let r=n.filter(o=>o.active).sort((o,a)=>e.progress(a.body.position)-e.progress(o.body.position));for(let o of r)o.forced=!0,this._finishBall(o)}}_onBallCollide(t,e){if(!t.active)return;let n=e.body,i=n.userData||{},r=e.contact,o=0;try{o=Math.abs(r.getImpactVelocityAlongNormal())}catch{o=0}if(o<.6)return;this.stats.impacts++;let a=i.tag||"solid",c=i.kick||0;if(c>0&&t.kickCooldown<=0){let l=t.body.position,h=n.position,u,d,f;if(i.solid&&i.solid.motion){let g=l.x-h.x,p=l.y-h.y,y=l.z-h.z,w=n.angularVelocity;u=w.y*y-w.z*p,d=w.z*g-w.x*y,f=w.x*p-w.y*g,u+=n.velocity.x,d+=n.velocity.y,f+=n.velocity.z}else if(i.solid&&i.solid.phys&&i.solid.phys.kickAxis){let g=i.solid.phys.kickAxis,p=(l.x-h.x)*g[0]+(l.y-h.y)*g[1]+(l.z-h.z)*g[2],y=Math.abs(p)>.02?Math.sign(p):Math.random()<.5?-1:1;u=g[0]*y,d=g[1]*y,f=g[2]*y}else u=l.x-h.x,d=l.y-h.y,f=l.z-h.z;let m=Math.hypot(u,d,f)||1,x=c*ae(o/4,.35,1.25);t.body.velocity.x+=u/m*x,t.body.velocity.y+=d/m*x,t.body.velocity.z+=f/m*x,t.kickCooldown=.09,t.bumperHits=(t.bumperHits||0)+1}o>.9&&this.time-(t.lastImpactTime??-1)>.05&&(t.lastImpactTime=this.time,this._emit("impact",t,a,o,c>0,n.id))}_finishBall(t){if(t.finished)return;t.finished=!0,t.active=!1,t.finishTime=this.time,t.rank=this.finishOrder.length+1;let e=t.body.position,n=t.body.velocity;t.lastPos=[e.x,e.y,e.z],t.lastVel=[n.x,n.y,n.z],this.finishOrder.push(t);try{this.world.removeBody(t.body)}catch{}this._emit("finish",t);let i=this.pickMode==="topN"?this.pickN:this.pickMode==="last"?this.balls.length:1;this.finishOrder.length>=i&&this._end(!1)}_end(t){if(this.state==="done")return;this.state="done";let e,n=this.finishOrder;this.pickMode==="last"?e=[n[n.length-1]]:this.pickMode==="topN"?e=n.slice(0,this.pickN):e=n.slice(0,1),this.result={mode:this.pickMode,pickN:this.pickN,winners:e,order:n.slice(),time:this.time,timeout:!!t},this._emit("done",this.result)}standings(){let t=this.course,e=this.finishOrder,n=[];for(let r=0;r<e.length;r++)n.push({ball:e[r],rank:r+1,progress:1,finished:!0});let i=this.balls.filter(r=>!r.finished).map(r=>({ball:r,progress:ae(t.progress(r.body.position),0,.999)}));i.sort((r,o)=>o.progress-r.progress||r.ball.idx-o.ball.idx);for(let r=0;r<i.length;r++)n.push({ball:i[r].ball,rank:n.length+1,progress:i[r].progress,finished:!1});return n}activeCount(){return this.balls.reduce((t,e)=>t+(e.active?1:0),0)}};function yr(s,t,e,n,i){if(s._permRng!==n||s._permN!==e){let r=new Array(e);for(let o=0;o<e;o++)r[o]=o;for(let o=e-1;o>0;o--){let a=Math.floor(n()*(o+1)),c=r[o];r[o]=r[a],r[a]=c}s._perm=r,s._permRng=n,s._permN=e}return s._perm[t%e]}function vr(s,t){let e=(Zi(s)^Math.imul(t>>>0,2654435761))>>>0||2654435769;return Hn(e)}var Ut=(s,t)=>(s()*2-1)*t,Me=s=>s()<.5?-1:1,te=(s,t)=>t[Math.floor(s()*t.length)%t.length];function In(s,t){let e=Math.hypot(s[0],s[1],s[2])||1,n=[s[0]/e,s[1]/e,s[2]/e],i=t||(Math.abs(n[1])<.9?[0,1,0]:[1,0,0]),r=i[0]*n[0]+i[1]*n[1]+i[2]*n[2],o=[i[0]-r*n[0],i[1]-r*n[1],i[2]-r*n[2]];if(Math.hypot(o[0],o[1],o[2])<1e-5){o=Math.abs(n[0])<.9?[1,0,0]:[0,1,0];let h=o[0]*n[0]+o[1]*n[1]+o[2]*n[2];o=[o[0]-h*n[0],o[1]-h*n[1],o[2]-h*n[2]]}let c=Math.hypot(o[0],o[1],o[2])||1;o=[o[0]/c,o[1]/c,o[2]/c];let l=[n[1]*o[2]-n[2]*o[1],n[2]*o[0]-n[0]*o[2],n[0]*o[1]-n[1]*o[0]];return mn(o,l,n)}var Ub={attract:"#a78bfa",repel:"#4dffd2"},ff={a:"#ff5fd2",b:"#5ee7ff",c:"#ffd166",d:"#a78bfa"};function ji(s,{pos:t,quat:e,planeNormal:n=null,radius:i,polarity:r="attract",accel:o=null,thickness:a=1,dwellStart:c=1.15,dwellEnd:l=2,maxRadial:h=2.6,phase:u=0}){let d=r==="attract"?"attract":"repel",f=o??(d==="attract"?4.2:4),m={pos:t.slice(),radius:i,mode:d,accel:f,planeNormal:n?n.slice():null,thickness:a,dwellStart:c,dwellEnd:l,maxRadial:h,phase:u};return s.gravityFields.push(m),s.solids.push({t:"gravityField",collide:!1,pos:t.slice(),quat:e,style:{kind:"gravityField",radius:i,polarity:d,color:Ub[d],phase:u}}),m}function vs(s,t,{entryPos:e,entryQuat:n,entryR:i=.54,entryColor:r,exitPos:o,exitQuat:a,exitR:c=.48,exitColor:l,exitVel:h=[0,-2.5,0],cooldown:u=1.35}){let d=s.wormholes.length,f=t??d,m=r??ff.a,x=l??ff.b,g={pair:f,entry:e.slice(),entryR:i,exit:o.slice(),exitR:c,exitVel:h.slice(),cooldown:u,entryQuat:n,exitQuat:a,entryColor:m,exitColor:x};return s.wormholes.push(g),s.solids.push({t:"wormhole",collide:!1,pos:e.slice(),quat:n,style:{kind:"wormhole",role:"entry",radius:i,color:m,pair:f,phase:d*1.7}}),s.solids.push({t:"wormhole",collide:!1,pos:o.slice(),quat:a,style:{kind:"wormhole",role:"exit",radius:c,color:x,pair:f,phase:d*1.7+.9}}),g}function Ci({pos:s,arms:t=3,halfLen:e=.68,thick:n=.14,depth:i=.11,speed:r=2,axis:o=null,frameQuat:a=null,color:c="#ffd166",kick:l=.95}){let h=[];for(let d=0;d<t;d++){let f=d*2*Math.PI/t,m=[Math.cos(f)*e,Math.sin(f)*e,0],x=a?Fh(a,m):m,g=hn(0,0,1,f),p=a?Rn(a,g):g;h.push({t:"box",half:[e,n,i],shapePos:x,shapeQuat:p})}let u=o||(a?Fh(a,[0,0,1]):[0,0,1]);return{t:"bladeSpinner",shapes:h,pos:s.slice(),quat:a||[0,0,0,1],motion:{type:"spin",axis:u,speed:r},style:{kind:"bladeSpinner",arms:t,half:e,thick:n,depth:i,color:c},phys:{mat:"spinner",kick:l,tag:"spinner"}}}function _s({pos:s,quat:t=[0,0,0,1],half:e,axis:n,amp:i,freq:r=1.3,phase:o=0,color:a="#ff9de2",kick:c=.7}){let l=Math.hypot(n[0],n[1],n[2])||1;return{t:"box",half:e,pos:s.slice(),quat:t,motion:{type:"oscillate",axis:[n[0]/l,n[1]/l,n[2]/l],amp:i,freq:r,phase:o},style:{kind:"sweeper",half:e,color:a},phys:{mat:"spinner",kick:c,tag:"sweeper"}}}function Ri({pos:s,quat:t,r:e=.4,h:n=.44,color:i="#ffd166",kick:r=3.4}){return{t:"cyl",r:e,rTop:e*.92,h:n,pos:s.slice(),quat:t,style:{kind:"bumperDisc",r:e,h:n,color:i},phys:{mat:"bumper",kick:r,tag:"bumperDisc"}}}function qa({cx:s=0,cz:t=0,rimR:e,rimY:n,throatR:i,throatY:r,exp:o=.5,nseg:a=28,edges:c=[0,.085,.23,.46,.72,1],gravity:l=15}){let h=e-i,u=n-r,d=p=>r+u*Math.pow(ae((p-i)/h,0,1),o),f=p=>{if(p<=i+.001)return 0;let y=ae((p-i)/h,.02,1);return u*o*Math.pow(y,o-1)/h},m=(p,y,w)=>{let b=f(p),I=Math.sqrt(1+b*b);return[-b*y/I,1/I,-b*w/I]},x=(p,y,w)=>{let b=Math.cos(y),I=Math.sin(y),A=m(p,b,I);return{pos:[s+p*b+A[0]*w,d(p)+A[1]*w,t+p*I+A[2]*w],normal:A,tangent:[-I,0,b]}},g=[];for(let p=0;p<c.length-1;p++){let y=i+h*c[p],w=i+h*c[p+1],b=d(y),I=d(w),A=Math.hypot(w-y,I-b),L=(w-y)/A,E=(I-b)/A,_=-E,v=L,R=(y+w)/2,z=2*Math.PI*R/a*1.14;for(let D=0;D<a;D++){let N=(D+.5)*2*Math.PI/a,O=Math.cos(N),C=Math.sin(N),U=[L*O,E,L*C],F=[_*O,v,_*C],X=[-C,0,O],K=(b+I)/2;g.push({t:"box",half:[A/2+.04,.15,z/2],pos:[s+R*O+F[0]*-.15,K+F[1]*-.15,t+R*C+F[2]*-.15],quat:mn(U,F,X),style:{kind:"hidden"},phys:{mat:"surface"}})}}return g.push({t:"shell",collide:!1,pos:[s,0,t],style:{kind:"funnelShell",rimR:e,throatR:i,rimY:n,throatY:r,exp:o}}),{cx:s,cz:t,rimR:e,rimY:n,throatR:i,throatY:r,exp:o,DR:h,DY:u,g:l,yOf:d,slopeOf:f,normalAt:m,pointAt:x,solids:g}}function pf(s,{ringRadius:t,ringY:e,wallH:n=.68,nseg:i=28,wallColor:r="#3fc9ff",ringColor:o="#5ee7ff",rimGlow:a="#ffd166",throatGlow:c="#ff5fd2"}){let l=s.solids,{cx:h,cz:u}=s,d=2*Math.PI*t/i*1.1;for(let f=0;f<i;f++){let m=f*2*Math.PI/i,x=Math.cos(m),g=Math.sin(m),p=[-g,0,x];l.push({t:"box",half:[d/2,n,.14],pos:[h+t*x,e+n-.12,u+t*g],quat:mn(p,[0,1,0],[-x,0,-g]),style:{kind:"rimWall",color:r,cx:h,cz:u,radius:t+.14},phys:{mat:"rail"}})}l.push({t:"torus",collide:!1,pos:[h,e+n*2-.1,u],style:{kind:"rimRing",radius:t,tube:.07,color:o}}),l.push({t:"torus",collide:!1,pos:[h,s.rimY+.02,u],style:{kind:"rimRing",radius:s.rimR+.02,tube:.06,color:a}}),l.push({t:"torus",collide:!1,pos:[h,s.throatY+.03,u],style:{kind:"throatRing",radius:s.throatR+.04,tube:.08,color:c}}),l.push({t:"disc",collide:!1,pos:[h,s.throatY-.05,u],style:{kind:"throatGlow",radius:s.throatR*.97}})}function Uh(s,t,e,n){let i=[],r=s.solids;return t.forEach(([o,a],c)=>{let l=o+(n?Ut(n,.06):0),u=(a+(n?Ut(n,7):0))*Math.PI/180,d=Math.cos(u),f=Math.sin(u),m=s.normalAt(l,d,f),x=[s.cx+l*d+m[0]*.16,s.yOf(l)+m[1]*.16,s.cz+l*f+m[2]*.16];i.push(x),r.push({t:"sphere",r:e,pos:x,style:{kind:"bumper",r:e,color:c%2?"#ff5fd2":"#ffb347"},phys:{mat:"bumper",kick:2.6,tag:"bumper"}})}),i}function Xa(s,t){let e=s.solids;for(let n of t){let i=s.yOf(n.r0),r=s.yOf(n.r1),o=Math.hypot(n.r1-n.r0,r-i),a=(n.r1-n.r0)/o,c=(r-i)/o,l=-c,h=a,u=(n.r0+n.r1)/2,d=(i+r)/2,f=n.phase??0,m=Math.cos(f),x=Math.sin(f),g=[u+l*n.h,d+h*n.h,0],p=[g[0]*m+g[2]*x,g[1],-g[0]*x+g[2]*m],y=mn([a,c,0],[l,h,0],[0,0,1]),w=f?Rn(hn(0,1,0,f),y):y;e.push({t:"box",half:[o/2,.14,.2],pos:[s.cx,0,s.cz],shapePos:p,shapeQuat:w,motion:{type:"spin",axis:[0,1,0],speed:n.speed},style:{kind:"spinner",color:n.color,length:o},phys:{mat:"spinner",kick:n.kick??.45,tag:"spinner"}})}}function Ya(s,t,e,n,i={}){let r=t.body.position,o=t.body.velocity,a=r.x-s.cx,c=r.z-s.cz,l=Math.hypot(a,c);if(l<.05||l>s.rimR+.45||r.y<s.throatY-.45||r.y>s.rimY+1.5)return!1;let h=i.accel??9,u=i.drag??.55,d=i.agit??1.6,f=Ai(s.throatR,s.throatR+.85,l),m=1-Ai(Math.max(s.throatR+.5,s.rimR-.55),s.rimR,l)*.6,x=-c/l,g=a/l,p=o.x*x+o.z*g,y=s.slopeOf(l),w=1/Math.sqrt(1+y*y),b=Math.sqrt(s.g*l*y*w*w);if(p<.86*b){let L=h*f*m*e;o.x+=x*L,o.z+=g*L}let I=1-u*f*e;o.x-=x*p*(1-I),o.z-=g*p*(1-I);let A=n.rng||Math.random;return o.x+=(A()-.5)*d*e,o.z+=(A()-.5)*d*e,!0}function mf({layoutSeed:s=0}={}){let t=vr("funnel",s),e=11,n=qa({rimR:4.6,rimY:8,throatR:.95,throatY:3.7,exp:.5,nseg:28,edges:[0,.085,.23,.46,.72,1],gravity:e});pf(n,{ringRadius:n.rimR+.12,ringY:n.rimY,wallH:.82,nseg:28});let i=Uh(n,[[3.8,25],[3.72,115],[3.85,205],[3.78,295],[2.9,68],[2.86,158],[2.92,248],[2.88,338],[2.05,40],[2,130],[2.08,220],[2.02,310]],.4,t);Xa(n,[{r0:2.5,r1:3.95,h:.5,speed:Me(t)*(.8+t()*.3),color:te(t,["#5ee7ff","#8affc1","#a78bfa"]),phase:t()*Math.PI*2},{r0:1.75,r1:3,h:.5,speed:Me(t)*(1+t()*.4),color:te(t,["#ff7ad9","#ffb347","#ffd166"]),phase:t()*Math.PI*2},{r0:1.05,r1:2,h:.5,speed:Me(t)*(1.35+t()*.4),color:te(t,["#ffd166","#5ee7ff","#ff7ad9"]),phase:t()*Math.PI*2}]);let r=-2,o=qa({cx:r,cz:0,rimR:3.3,rimY:3.35,throatR:.9,throatY:1.72,exp:.5,nseg:24,edges:[0,.12,.32,.6,1],gravity:e});pf(o,{ringRadius:o.rimR+.12,ringY:o.rimY,wallH:.85,nseg:24,ringColor:"#ffd166",rimGlow:"#5ee7ff",throatGlow:"#ff7ad9"}),Uh(o,[[2.55,45],[2.52,135],[2.58,225],[2.5,315]],.32,t);let a=t()<.55?2:3,c=Me(t),l=.95+t()*.3,h=t()*Math.PI*2,u=[];for(let V=0;V<a;V++)u.push({r0:.95,r1:3.05,h:.42,speed:c*l*(1+(t()-.5)*.12),color:["#ffb347","#5ee7ff","#ff7ad9","#a78bfa"][V%4],phase:h+V*2*Math.PI/a});Xa(o,u);{let nt=2*Math.PI*1.04/16*1.15;for(let J=0;J<16;J++){let ct=J*2*Math.PI/16,St=Math.cos(ct),gt=Math.sin(ct),Wt=[-gt,0,St];o.solids.push({t:"box",half:[nt/2,.22,.1],pos:[r+1.04*St,1.68,1.04*gt],quat:mn(Wt,[0,1,0],[-St,0,-gt]),style:{kind:"rail",color:"#ffd166"},phys:{mat:"rail"}})}}let d=-2,f=1.35,m=3.4,x=1,g=1.45,p=.65,y=5.6,w=20,b=9,I=3.2,A=V=>x-V*g-(V>b?I:0),L=A(w-1)-p,E=A(b)-p-.4,_=E-2.55,v=L-.4,R=v-2.6,z=1.6,D=R-.45,N=(z+D)/2,O=(z-D)/2,C=n.solids,U=[];U.push({t:"box",half:[.15,O,f+.15],pos:[d-m-.15,N,0],style:{kind:"rail",axis:"y"},phys:{mat:"rail"}}),U.push({t:"box",half:[.15,O,f+.15],pos:[d+m+.15,N,0],style:{kind:"rail",axis:"y"},phys:{mat:"rail"}}),U.push({t:"box",half:[m+.3,O,.15],pos:[d,N,-f-.15],style:{kind:"rail",axis:"z"},phys:{mat:"rail"}}),U.push({t:"box",half:[m+.3,O,.15],pos:[d,N,f+.15],style:{kind:"glassWall",axis:"z"},phys:{mat:"rail"}});let F=t()<.5?1:-1,X=[],K=(V,tt,nt=0)=>({x:V.cx+V.lx[0]*(tt-V.len/2),y:V.cy+V.lx[1]*(tt-V.len/2),off:tt-V.len/2});for(let V=0;V<w;V++){let tt=(V%2===0?1:-1)*F,nt=A(V),J=nt-p,ct=(nt+J)/2,St=Math.hypot(y,p),gt=Math.atan2(p,y),Wt=tt>0?-gt:gt,qt=hn(0,0,1,Wt),ne=[tt>0?Math.cos(gt):-Math.cos(gt),-Math.sin(gt),0],k=[-Math.sin(Wt),Math.cos(Wt),0],pt=d-tt*(m-.04-y/2),Z={k:V,dir:tt,hy:nt,ly:J,cy:ct,cx:pt,len:St,ang:gt,theta:Wt,quat:qt,lx:ne,nv:k};X.push(Z),U.push({t:"box",half:[St/2,.12,f-.02],pos:[pt,ct,0],quat:qt,style:{kind:"ramp",dir:tt,color:V%2?"#45c9ff":"#3ee6a8"},phys:{mat:"surface"}});let lt=Ut(t,.3);if(U.push({t:"cyl",r:.19,h:.8,pos:[pt,ct+.34,lt],style:{kind:"peg",r:.19,h:.8,color:"#ffd166"},phys:{mat:"soft",kick:2.2,tag:"peg",kickAxis:[0,0,1]}}),V%2===1){let _t=.92+Ut(t,.08),Et=pt-ne[0]*_t+k[0]*.42,Xt=ct-ne[1]*_t+k[1]*.42;U.push({t:"box",half:[.62,.24,.12],pos:[Et,Xt,0],quat:qt,motion:{type:"spin",axis:[k[0],k[1],0],speed:Me(t)*(1.7+t()*.6)},style:{kind:"spinner",color:"#ff7ad9",length:1.24},phys:{mat:"spinner",kick:.85,tag:"spinner"}})}for(let _t of[-1,1]){let Et=St-.55,Xt=pt+ne[0]*(Et-St/2),xe=ct+ne[1]*(Et-St/2)+.3;U.push({t:"sphere",r:.26,pos:[Xt,xe,_t*(f-.2)],style:{kind:"bumper",r:.26,color:V%2?"#5ee7ff":"#ff5fd2"},phys:{mat:"bumper",kick:2,tag:"bumper"}})}}let at={solids:U,gravityFields:[],wormholes:[]},rt=te(t,[1,2]),wt=te(t,[11,12,13]),G=te(t,[0,2,4,6,8,10,12,14,16,18].filter(V=>V!==rt&&V!==wt)),ht=te(t,[0,2,4,6,8,10,12,14,16,18].filter(V=>V!==rt&&V!==wt&&V!==G)),yt=te(t,[1,3,5,7,9,11,13,15,17,19].filter(V=>V!==rt&&V!==wt&&V!==G&&V!==ht)),xt=te(t,[1,3,5,7,9,11,13,15,17,19].filter(V=>V!==rt&&V!==wt&&V!==G&&V!==ht&&V!==yt)),zt=[];for(let V of[0,2,4,6,8,11,12,14,16,18,19])V!==rt&&V!==wt&&V!==G&&V!==ht&&V!==yt&&V!==xt&&zt.push(V);let Ft=[te(t,zt.filter(V=>V<=b)),te(t,zt.filter(V=>V>b))];for(let V of[G,ht]){let tt=X[V],nt=1.95+Ut(t,.12),J=K(tt,nt);U.push(Ci({pos:[J.x+tt.nv[0]*.42,J.y+tt.nv[1]*.42,0],arms:3,halfLen:.62,thick:.14,depth:.11,speed:Me(t)*(1.7+t()*.7),axis:[0,0,1],color:te(t,["#ffd166","#ff7ad9","#5ee7ff"])}))}for(let V of[yt,xt]){let tt=X[V],nt=4.15+Ut(t,.15),J=K(tt,nt);U.push(_s({pos:[J.x+tt.nv[0]*.48,J.y+tt.nv[1]*.48,0],quat:tt.quat,half:[.26,.28,.42],axis:[0,0,1],amp:.7+t()*.08,freq:1.05+t()*.45,phase:t()*Math.PI*2,color:te(t,["#ff9de2","#ffd166","#8affc1"])}))}for(let V of Ft){let tt=X[V],nt=3.65+Ut(t,.25),J=K(tt,nt),ct=Me(t)*(.38+t()*.18);U.push(Ri({pos:[J.x+tt.nv[0]*.21,J.y+tt.nv[1]*.21,ct],quat:tt.quat,r:.34,h:.42,color:te(t,["#ffd166","#8affc1","#ff7ad9"])}))}let Ct=qa({cx:d,cz:0,rimR:3.8,rimY:E,throatR:1.1,throatY:_,exp:.5,nseg:28,edges:[0,.13,.36,.66,1],gravity:e});U.push({t:"torus",collide:!1,pos:[d,Ct.rimY+.03,0],style:{kind:"rimRing",radius:Ct.rimR+.02,tube:.06,color:"#5ee7ff"}}),U.push({t:"torus",collide:!1,pos:[d,Ct.throatY+.03,0],style:{kind:"throatRing",radius:Ct.throatR+.04,tube:.08,color:"#ffd166"}}),U.push({t:"disc",collide:!1,pos:[d,Ct.throatY-.05,0],style:{kind:"throatGlow",radius:Ct.throatR*.97}}),Xa(Ct,[{r0:1.15,r1:2.55,h:.44,speed:Me(t)*(.85+t()*.25),color:"#5ee7ff",kick:.32,phase:0},{r0:1.15,r1:2.55,h:.44,speed:Me(t)*(.85+t()*.25),color:"#ffd166",kick:.32,phase:Math.PI}]),Uh(Ct,[[2.75,35],[2.72,155],[2.78,275]],.34,t);let Yt=qa({cx:d,cz:0,rimR:3.85,rimY:v,throatR:.9,throatY:R,exp:.5,nseg:28,edges:[0,.13,.36,.66,1],gravity:e});U.push({t:"torus",collide:!1,pos:[d,Yt.rimY+.05,0],style:{kind:"rimRing",radius:2.6,tube:.05,color:"#ff7ad9"}}),Xa(Yt,[{r0:1,r1:2.4,h:.44,speed:Me(t)*(.85+t()*.25),color:"#c4b5fd",kick:.32,phase:0},{r0:1,r1:2.4,h:.44,speed:Me(t)*(.85+t()*.25),color:"#ff9de2",kick:.32,phase:Math.PI}]),U.push({t:"portal",collide:!1,pos:[d,Yt.throatY-.35,0],style:{kind:"portal",radius:.8,color:"#5ee7ff"}});let ee=t()<.5?"attract":"repel",ge=ee==="attract"?"repel":"attract",W=hn(1,0,0,-Math.PI/2);{let V=t()*Math.PI*2,tt=2.35+t()*.6,nt=n.pointAt(tt,V,.95);ji(at,{pos:nt.pos,quat:W,planeNormal:[0,1,0],radius:2.05,polarity:ee,accel:4,thickness:1.75,phase:t()*6.28});let J=t()*Math.PI*2,ct=2+t()*.45,St=Ct.pointAt(ct,J,.95);ji(at,{pos:St.pos,quat:W,planeNormal:[0,1,0],radius:1.7,polarity:ge,accel:3.8,thickness:1.55,phase:t()*6.28})}{let tt=(te(t,[0,90,180,270])+Ut(t,12))*Math.PI/180,nt=o.pointAt(2.1,tt,.52),J=In(nt.normal,nt.tangent),ct=X[rt],gt=K(ct,1.25),Wt=[gt.x+ct.nv[0]*.62,gt.y+ct.nv[1]*.62,0],qt=In(ct.nv,ct.lx);vs(at,0,{entryPos:nt.pos,entryQuat:J,entryR:.52,entryColor:"#ff5fd2",exitPos:Wt,exitQuat:qt,exitR:.46,exitColor:"#5ee7ff",exitVel:[ct.lx[0]*2.6,ct.lx[1]*2.6,0],cooldown:1.4});let ne=t()*Math.PI*2,k=Ct.pointAt(2.35,ne,.55),pt=In(k.normal,k.tangent),Z=X[wt],lt=K(Z,1.25),_t=[lt.x+Z.nv[0]*.62,lt.y+Z.nv[1]*.62,0];vs(at,1,{entryPos:k.pos,entryQuat:pt,entryR:.5,entryColor:"#ffd166",exitPos:_t,exitQuat:In(Z.nv,Z.lx),exitR:.46,exitColor:"#a78bfa",exitVel:[Z.lx[0]*2.6,Z.lx[1]*2.6,0],cooldown:1.4})}for(let V of o.solids)C.push(V);for(let V of Ct.solids)C.push(V);for(let V of U)C.push(V);for(let V of Yt.solids)C.push(V);let Pe=[4.2,3.55,2.9,2.25],ce=Pe.map(V=>Math.floor(2*Math.PI*V/.68));function Gt(V,tt){let nt=Math.cos(tt),J=Math.sin(tt),ct=n.normalAt(V,nt,J);return[V*nt+ct[0]*.32,n.yOf(V)+ct[1]*.32,V*J+ct[2]*.32]}function Jt(V){let tt=[],nt=V;for(let St=0;St<Pe.length&&nt>0;St++){let gt=Math.min(ce[St],nt);tt.push(gt),nt-=gt}let J=[],ct=[];for(let St=0;St<tt.length;St++){let gt=tt[St],Wt=Pe[St],qt=2*Math.PI/gt,ne=(St*.5+.5)*qt;for(let k=0;k<gt;k++){let pt=ne+k*qt,Z=pt;for(let _t=0;_t<40;_t++){let Et=pt+(_t===0?0:(_t%2?1:-1)*Math.ceil(_t/2)*.045*qt),Xt=Gt(Wt,Et),xe=!1;for(let we of i){let P=Xt[0]-we[0],H=Xt[1]-we[1],it=Xt[2]-we[2];if(P*P+H*H+it*it<.78*.78){xe=!0;break}}if(!xe)for(let we of ct){let P=Xt[0]-we[0],H=Xt[1]-we[1],it=Xt[2]-we[2];if(P*P+H*H+it*it<.635*.635){xe=!0;break}}if(!xe){Z=Et;break}}let lt=Gt(Wt,Z);ct.push(lt),J.push({pos:lt,th:Z,r:Wt})}}return J}let le=Yt.throatY-.35,Rt=8.9,B=V=>{let tt=Math.hypot(V.x-d,V.z);return V.y<=Ct.rimY+.05&&V.y>Ct.throatY-.3&&tt<Ct.rimR+.3},S=V=>V.y<z&&V.y>Yt.rimY+.1&&!B(V)&&Math.abs(V.x-d)<m+.25&&Math.abs(V.z)<f+.2,j=V=>{let tt=Math.hypot(V.x-r,V.z);return V.y<=n.throatY-.25&&V.y>o.throatY-.3&&tt<o.rimR+.3},ft=V=>{let tt=Math.hypot(V.x-d,V.z);return V.y<=Yt.rimY+.05&&V.y>Yt.throatY-.4&&tt<Yt.rimR+.3},mt=V=>{let tt=V<Ct.throatY?I:0;return ae(Math.round((x-V-tt)/g),0,w-1)},dt=(9.9+(Yt.throatY-1.6))/2,kt=9.9-(Yt.throatY-1.6),bt={id:"funnel",name:"\uC740\uD558 \uAE54\uB54C\uAE30",nameEn:"Galaxy Funnel",emoji:"\u{1F300}",gravity:e,maxTime:220,maxSpeed:15,bounds:{min:[-5.6,Yt.throatY-1.6,-5.2],max:[5.4,9.9,5.2]},center:[0,dt,0],view:{fitW:10.6,fitH:kt+.4,center:[0,dt,0],tilt:.5},camera:{follow:{offset:[0,.6,8.6],look:[0,-1.1,0]},orbit:{target:[0,dt,0],azimuth:.45,elevation:.28},top:{pos:[0,dt,24],target:[0,dt,0]}},solids:C,bumpers:n,gravityFields:at.gravityFields,wormholes:at.wormholes,spawn(V,tt,nt,J,ct){(!bt._layout||bt._layoutN!==tt)&&(bt._layout=Jt(tt),bt._layoutN=tt);let St=yr(bt,V,tt,J,ct),gt=bt._layout[St%bt._layout.length],Wt=gt.th,qt=Math.cos(Wt),ne=Math.sin(Wt),k=gt.pos.slice();if(!ct){let Z=(J()-.5)*.04;k=Gt(gt.r,Wt+Z)}let pt=[0,0,0];if(!ct){let Z=ae(1+.09*(nt-1),.8,1.5),lt=(2+J()*.7+(gt.r-2.5)*.1)*Z;pt=[-ne*lt,0,qt*lt]}return{pos:k,vel:pt}},forces(V,tt,nt){let J=V.body.position,ct=V.body.velocity;if(J.y>Yt.rimY+.05&&ct.y>3.8&&(ct.y=3.8),!(J.y>n.throatY-.3&&Ya(n,V,tt,nt,{accel:9,drag:.14,agit:2}))&&!(j(J)&&Ya(o,V,tt,nt,{accel:8.5,drag:.45,agit:1.6}))&&!(B(J)&&Ya(Ct,V,tt,nt,{accel:8,drag:.5,agit:1.5}))&&!(ft(J)&&Ya(Yt,V,tt,nt,{accel:8,drag:.55,agit:1.4}))&&S(J)){let St=mt(J.y),gt=X[St];Math.abs(J.y-gt.cy)<1.2&&ct.x*gt.lx[0]+ct.y*gt.lx[1]<1.2&&(ct.x+=gt.lx[0]*1.2*tt,ct.y+=gt.lx[1]*1.2*tt)}},nudge(V,tt,nt){let J=V.body.position,ct=V.body.velocity,St=nt.rng||Math.random;if(V.body.angularVelocity.set(0,0,0),J.y>n.throatY-.1){let k=Math.hypot(J.x,J.z)||1,pt=-J.z/k,Z=J.x/k;ct.x+=pt*1-J.x/k*(2.6+tt*.8),ct.z+=Z*1-J.z/k*(2.6+tt*.8),ct.y-=1.4,tt>=3&&(J.x*=.8,J.z*=.8,ct.y-=1.5);return}if(j(J)){let k=J.x-r,pt=J.z,Z=Math.hypot(k,pt)||1,lt=-pt/Z,_t=k/Z;ct.x+=lt*1-k/Z*(2.4+tt*.7),ct.z+=_t*1-pt/Z*(2.4+tt*.7),ct.y-=1.3,tt>=3&&(J.x=r+k*.75,J.z=pt*.75,ct.y-=1.4);return}if(B(J)){let k=J.x-d,pt=J.z,Z=Math.hypot(k,pt)||1,lt=-pt/Z,_t=k/Z;ct.x+=lt*1.1-k/Z*(2.4+tt*.7),ct.z+=_t*1.1-pt/Z*(2.4+tt*.7),ct.y-=1.3,tt>=3&&(J.x=d+k*.6,J.z=pt*.6,ct.y-=1.4);return}if(ft(J)){let k=J.x-d,pt=J.z,Z=Math.hypot(k,pt)||1,lt=-pt/Z,_t=k/Z;ct.x+=lt*1.1-k/Z*(2.4+tt*.7),ct.z+=_t*1.1-pt/Z*(2.4+tt*.7),ct.y-=1.3,tt>=3&&(J.x=d+k*.75,J.z=pt*.75,ct.y-=1.4);return}let gt=mt(J.y),Wt=X[gt],qt=2.4+tt*.8,ne=J.z>.05?-1:J.z<-.05?1:St()<.5?-1:1;ct.x+=Wt.lx[0]*qt,ct.y+=Wt.lx[1]*qt-.6,ct.z+=ne*(1.8+tt*.5),tt>=3&&(J.x=d+Wt.lx[0]*.4,J.y=Wt.cy+.35,J.z=ne*.6,ct.set(Wt.lx[0]*1.8,Wt.lx[1]*1.8,0))},rescue(V){let tt=V.body.position,nt=V.body.velocity;if(V.body.angularVelocity.set(0,0,0),tt.y<Yt.throatY-.25)tt.set(d+(Math.random()-.5)*.3,Yt.throatY-.5,(Math.random()-.5)*.3),nt.set(0,-2,0);else if(ft(tt)||tt.y<=Yt.rimY+.1){let J=Math.atan2(tt.z,tt.x-d),ct=2.2;tt.set(d+Math.cos(J)*ct,Yt.yOf(ct)+.4,Math.sin(J)*ct),nt.set(-Math.sin(J)*3,0,Math.cos(J)*3)}else if(B(tt)||tt.y<=Ct.rimY+.1&&tt.y>Ct.throatY-.25){let J=Math.atan2(tt.z,tt.x-d),ct=2;tt.set(d+Math.cos(J)*ct,Ct.yOf(ct)+.4,Math.sin(J)*ct),nt.set(-Math.sin(J)*3,0,Math.cos(J)*3)}else if(j(tt)||tt.y<n.throatY&&tt.y>o.rimY){let J=tt.x-r,ct=tt.z,St=Math.atan2(ct,J),gt=1.9;tt.set(r+Math.cos(St)*gt,o.yOf(gt)+.4,Math.sin(St)*gt),nt.set(-Math.sin(St)*2.8,0,Math.cos(St)*2.8)}else if(S(tt)){let J=mt(tt.y),ct=X[J];tt.set(ct.cx,ct.cy+.4,0),nt.set(ct.lx[0]*1.6,ct.lx[1]*1.6,0)}else tt.set(3,n.yOf(3)+.3,0),nt.set(0,0,2.6)},finish(V){return V.y<Yt.throatY-.35&&Math.hypot(V.x-d,V.z)<2},progress(V){let tt=Ct.throatY;return V.y>=tt?ae(.5*(Rt-V.y)/(Rt-tt),0,.5):ae(.5+.5*(tt-V.y)/(tt-le),.5,1)}};return bt}function gf({layoutSeed:s=0}={}){let t=vr("pinball",s),e=8,n=32*Math.PI/180,i=Math.cos(n),r=Math.sin(n),o=[1,0,0],a=[0,-i,r],c=[0,r,i],l=[0,0,0],h=(P,H,it)=>[l[0]+P,l[1]+a[1]*H+c[1]*it,l[2]+a[2]*H+c[2]*it],u=mn(o,[0,i,-r],c),d=P=>Rn(u,hn(0,0,1,P)),f=Rn(u,hn(1,0,0,Math.PI/2)),m=3.76,x=5.9,g=5.9,p=10.4,y={v0:10.4,v1:11,gap:1.25},w=11,b=15,I={v0:15,v1:15.6,gap:1.2},A=15.6,L=19.6,E={v0:19.6,v1:20.2,gap:1.2},_=20.2,v=24.2,R={v0:24.2,v1:24.8,gap:1.2},z=24.92,D=15.4,N=z,O=a[2]*z,C=3.4,U=1.35,F=a[1]*z-.95,X=1.45,K=.65,at=5.6,rt=12,wt=F+1.45,G=[],ht=[],yt=[],xt={solids:G,gravityFields:ht,wormholes:yt};G.push({t:"box",half:[4.3,N/2+.1,.25],pos:h(0,N/2,-.25),quat:u,style:{kind:"board",w:8.6,len:N},phys:{mat:"surface"}}),G.push({t:"box",half:[4.28,.16,.62],pos:h(0,.18,.62),quat:u,style:{kind:"rail",axis:"u"},phys:{mat:"rail"}});for(let P of[-1,1])G.push({t:"box",half:[.24,N/2+.1,.95],pos:h(P*4.02,N/2,.78),quat:u,style:{kind:"rail",axis:"v",side:P},phys:{mat:"rail"}}),G.push({t:"box",half:[.22,x/2+.2,.95],pos:h(P*4.04,x/2,.88),quat:u,style:{kind:"rail",axis:"v",side:P},phys:{mat:"rail"}});let zt=(P,H,it)=>{let st=m-it,ot=H-P,vt=Math.hypot(st,ot);for(let At of[-1,1]){let Tt=At*(m+it)/2,Vt=(P+H)/2,It=At<0?Math.atan2(-ot,st):Math.atan2(-ot,-st);G.push({t:"box",half:[vt/2+.05,.16,.85],pos:h(Tt,Vt,.62),quat:d(It),style:{kind:"funnelWall",side:At},phys:{mat:"rail"}})}};zt(y.v0,y.v1,y.gap),zt(I.v0,I.v1,I.gap),zt(E.v0,E.v1,E.gap),zt(R.v0,R.v1,R.gap);let Ft={u:te(t,[-1.45,0,1.45]),v:8.52+Ut(t,.12),arms:t()<.5?3:4,half:t()<.5?.84:.78,speed:Me(t)*(1.6+t()*.7),color:te(t,["#ffd166","#ff7ad9","#5ee7ff"])},Ct=(P,H,it,st)=>Math.hypot(P-it,H-st),Yt=[],ee=(P,H,it=.32,st=2.6)=>{Yt.push([P,H,it]),G.push({t:"cyl",r:it,rTop:it*.82,h:1,pos:h(P,H,.28),quat:f,style:{kind:"peg",r:it,h:1,color:"#5ee7ff"},phys:{mat:"bumper",kick:st,tag:"peg"}})},ge=[[6.8,[-2.9,-1.45,0,1.45,2.9]],[7.95,[-2.9,-1.45,0,1.45,2.9]],[9.1,[-2.9,-1.45,0,1.45,2.9]]];for(let[P,H]of ge){let it=P+Ut(t,.07);for(let st of H){let ot=ae(st+Ut(t,.12),-(m-.55),m-.55);Ct(ot,it,Ft.u,Ft.v)<Ft.half+.32+.26||ee(ot,it)}}for(let[P,H]of[[-1.6,12.8],[1.6,12.8],[-2.85,13.75],[2.85,13.75],[-1.3,14.2],[1.3,14.2]])ee(ae(P+Ut(t,.13),-3.2,3.2),H+Ut(t,.09),.3,2.8);let W=(P,H,it=.68,st=3)=>{G.push({t:"sphere",r:it,pos:h(P,H,.42),style:{kind:"asteroid",r:it,seed:(P*7+H*13|0)&7},phys:{mat:"bumper",kick:st,tag:"asteroid"}})};W(-3,6.55+Ut(t,.2)),W(3,6.55+Ut(t,.2)),W(-3,9+Ut(t,.2)),W(3,9+Ut(t,.2)),W(-3,13.4+Ut(t,.2)),W(3,13.4+Ut(t,.2));let Pe=(P,H=1.3,it=1.3,st="#a78bfa")=>{let ot=P+Ut(t,.15),vt=H+Ut(t,.1),At=it+Ut(t,.1),Tt=Math.hypot(vt,At);for(let Vt of[-1,1]){let It=Vt*vt/2,Pt=ot+At/2,Bt=Math.atan2(-At,Vt*vt);G.push({t:"box",half:[Tt/2,.1,.34],pos:h(It,Pt,.34),quat:d(Bt),style:{kind:"island",color:st},phys:{mat:"bumper",kick:1.3,tag:"island"}})}};Pe(11.3,1.25,1.25,"#a78bfa"),Pe(13,1.35,1.35,"#7c5cff");let ce=[],Gt=(P,H,it,st,ot)=>{ce.push({u:P,v:H,half:it,speed:st}),G.push({t:"box",half:[it,.16,.3],pos:h(P,H,.42),quat:u,motion:{type:"spin",axis:c,speed:st},style:{kind:"spinner",color:ot,length:it*2},phys:{mat:"spinner",kick:.95,tag:"spinner"}})};for(let[P,H,it]of[[0,7.4,.7],[0,9.3,.8]])Ct(P,H,Ft.u,Ft.v)<Ft.half+it+.28||Gt(P+Ut(t,.08),H+Ut(t,.06),it,Me(t)*(1.6+t()*.7),te(t,["#ffd166","#ff7ad9","#5ee7ff"]));G.push(Ci({pos:h(Ft.u,Ft.v,.42),arms:Ft.arms,halfLen:Ft.half,thick:.16,depth:.12,speed:Ft.speed,frameQuat:u,color:Ft.color})),G.push(Ci({pos:h(0,13.95+Ut(t,.06),.42),arms:t()<.6?4:3,halfLen:.78,thick:.16,depth:.12,speed:Me(t)*(1.5+t()*.6),frameQuat:u,color:te(t,["#ff7ad9","#ffd166","#a78bfa"])}));let Jt=["#5ee7ff","#ff7ad9","#8affc1"];for(let P of[-1,1]){let H=P*(2.35+Ut(t,.06)),it=12.35+Ut(t,.08);t()<.5?Gt(H,it,.9,Me(t)*(2.1+t()*.6),te(t,Jt)):G.push(Ri({pos:h(H,it,.36),quat:f,r:.42,h:.46,color:te(t,["#ffd166","#8affc1","#ff7ad9"])}))}for(let P of[-1,1]){let H=P*(2.18+Ut(t,.05)),it=8.52+Ut(t,.08);Ct(H,it,Ft.u,Ft.v)<Ft.half+.4+.26||G.push(Ri({pos:h(H,it,.36),quat:f,r:.4,h:.44,color:te(t,["#ffd166","#8affc1","#ff7ad9"])}))}G.push(_s({pos:h(0,9.8+Ut(t,.06),.45),quat:u,half:[.5,.28,.34],axis:o,amp:1.2+t()*.25,freq:1+t()*.45,phase:t()*Math.PI*2,color:te(t,["#ff9de2","#ffd166","#8affc1"])}));let le={u:te(t,[-1.4,0,1.4]),v:18.55+Ut(t,.12),arms:t()<.5?3:4,half:t()<.5?.84:.78,speed:Me(t)*(1.5+t()*.65),color:te(t,["#ffd166","#ff7ad9","#5ee7ff"])};Pe(16.55+Ut(t,.08),1.3,1.3,"#7c5cff"),Pe(17.9,1.35,1.35,"#a78bfa");for(let[P,H]of[[-1.6,17.35],[1.6,17.35],[-2.85,18.3],[2.85,18.3],[-1.3,18.75],[1.3,18.75]]){let it=ae(P+Ut(t,.13),-3.2,3.2),st=H+Ut(t,.09);Ct(it,st,le.u,le.v)<le.half+.32+.26||ee(it,st,.3,2.8)}W(-3,18.7+Ut(t,.15)),W(3,18.7+Ut(t,.15)),G.push(Ci({pos:h(le.u,le.v,.42),arms:le.arms,halfLen:le.half,thick:.16,depth:.12,speed:le.speed,frameQuat:u,color:le.color}));for(let P of[-1,1])G.push(Ri({pos:h(P*(2.55+Ut(t,.05)),19.1+Ut(t,.06),.36),quat:f,r:.4,h:.44,color:te(t,["#ffd166","#8affc1","#ff7ad9"])}));let Rt={u:te(t,[-1.45,0,1.45]),v:22.82+Ut(t,.12),arms:t()<.5?3:4,half:t()<.5?.84:.78,speed:Me(t)*(1.6+t()*.7),color:te(t,["#ffd166","#ff7ad9","#5ee7ff"])};for(let[P,H]of[[21.2,[-2.9,-1.45,0,1.45,2.9]],[22.35,[-2.9,-1.45,0,1.45,2.9]],[23.5,[-2.9,-1.45,0,1.45,2.9]]]){let it=P+Ut(t,.07);for(let st of H){let ot=ae(st+Ut(t,.12),-(m-.55),m-.55);Ct(ot,it,Rt.u,Rt.v)<Rt.half+.32+.26||ee(ot,it)}}W(-3,23.15+Ut(t,.15)),W(3,23.15+Ut(t,.15)),G.push(Ci({pos:h(Rt.u,Rt.v,.42),arms:Rt.arms,halfLen:Rt.half,thick:.16,depth:.12,speed:Rt.speed,frameQuat:u,color:Rt.color}));for(let[P,H,it]of[[0,21.78,.7],[0,23.62,.8]])Ct(P,H,Rt.u,Rt.v)<Rt.half+it+.28||Gt(P+Ut(t,.08),H+Ut(t,.06),it,Me(t)*(1.6+t()*.7),te(t,["#ffd166","#ff7ad9","#5ee7ff"]));for(let P of[-1,1]){let H=P*(2.18+Ut(t,.05)),it=22.82+Ut(t,.08);Ct(H,it,Rt.u,Rt.v)<Rt.half+.4+.26||G.push(Ri({pos:h(H,it,.36),quat:f,r:.4,h:.44,color:te(t,["#ffd166","#8affc1","#ff7ad9"])}))}G.push(_s({pos:h(0,20.52+Ut(t,.03),.45),quat:u,half:[.5,.28,.34],axis:o,amp:1.2+t()*.25,freq:1+t()*.45,phase:t()*Math.PI*2,color:te(t,["#ff9de2","#ffd166","#8affc1"])}));let B=[],S=(P,H,it,st,ot,vt,At="#5ee7ff")=>{B.push({u0:P,u1:H,v0:it,v1:st,accel:ot,cap:vt}),G.push({t:"rect",collide:!1,pos:h((P+H)/2,(it+st)/2,.035),quat:u,style:{kind:"boostPad",w:H-P,len:st-it,color:At}})};{let P=Ut(t,.4);S(-1.1+P,1.1+P,5.25,5.8,6.5,8,"#5ee7ff"),S(-1.1+P,1.1+P,6.05,6.4,6.5,8,"#5ee7ff");let H=.45+t()*.25;S(-.45-H-.6,-.45-H+.65,11.05,11.5,6.5,8,"#8affc1"),S(.45+H-.65,.45+H+.6,11.05,11.5,6.5,8,"#8affc1");let it=Ut(t,.35);S(-.8+it,.8+it,14.45,14.85,6.5,8,"#8affc1"),S(-.45-H-.6,-.45-H+.65,15.65,16.1,6.5,8,"#8affc1"),S(.45+H-.65,.45+H+.6,15.65,16.1,6.5,8,"#8affc1"),S(-.8+it,.8+it,19.05,19.45,6.5,8,"#8affc1"),S(-1.1+P,1.1+P,20.35,20.75,6.5,8,"#5ee7ff");let st=Ut(t,.35);S(-.8+st,.8+st,23.72,24.1,6.5,8,"#8affc1")}let j=[],ft=t()<.5?1:-1,mt=(P,H)=>({x:P.cx+P.lx[0]*(H-P.len/2),y:P.cy+P.lx[1]*(H-P.len/2)});{let P=(wt+(F-(rt-1)*X-K-.6))/2,H=(wt-(F-(rt-1)*X-K-.6))/2;G.push({t:"box",half:[.45,H,U+.5],pos:[-C-.45,P,O],style:{kind:"rail",axis:"y"},phys:{mat:"rail"}}),G.push({t:"box",half:[.45,H,U+.5],pos:[C+.45,P,O],style:{kind:"rail",axis:"y"},phys:{mat:"rail"}}),G.push({t:"box",half:[C+.9,H,.45],pos:[0,P,O-U-.45],style:{kind:"rail",axis:"z"},phys:{mat:"rail"}}),G.push({t:"box",half:[C+.9,H,.45],pos:[0,P,O+U+.45],style:{kind:"glassWall",axis:"z"},phys:{mat:"rail"}});for(let it=0;it<rt;it++){let st=(it%2===0?1:-1)*ft,ot=F-it*X,vt=ot-K,At=(ot+vt)/2,Tt=Math.hypot(at,K),Vt=Math.atan2(K,at),It=st>0?-Vt:Vt,Pt=hn(0,0,1,It),Bt=[st>0?Math.cos(Vt):-Math.cos(Vt),-Math.sin(Vt),0],Ht=[-Math.sin(It),Math.cos(It),0],se=-st*(C-.04-at/2);if(j.push({k:it,dir:st,hy:ot,ly:vt,cy:At,cx:se,len:Tt,ang:Vt,theta:It,quat:Pt,lx:Bt,nv:Ht}),G.push({t:"box",half:[Tt/2,.12,U-.02],pos:[se,At,O],quat:Pt,style:{kind:"ramp",dir:st,color:it%2?"#45c9ff":"#3ee6a8"},phys:{mat:"surface"}}),G.push({t:"cyl",r:.19,rTop:.16,h:.8,pos:[se,At+.34,O+Ut(t,.28)],style:{kind:"peg",r:.19,h:.8,color:"#ffd166"},phys:{mat:"soft",kick:1.4,tag:"peg",kickAxis:[0,0,1]}}),it%2===1){let ye=.92+Ut(t,.07);G.push({t:"box",half:[.6,.24,.12],pos:[se-Bt[0]*ye+Ht[0]*.42,At-Bt[1]*ye+Ht[1]*.42,O],quat:Pt,motion:{type:"spin",axis:[Ht[0],Ht[1],0],speed:Me(t)*(1.3+t()*.35)},style:{kind:"spinner",color:"#ff7ad9",length:1.2},phys:{mat:"spinner",kick:.5,tag:"spinner"}})}{let ye=st>0?-1:1,he=Tt-.6;G.push({t:"sphere",r:.25,pos:[se+Bt[0]*(he-Tt/2),At+Bt[1]*(he-Tt/2)+.3,O+ye*(U-.22)],style:{kind:"bumper",r:.25,color:it%2?"#5ee7ff":"#ff5fd2"},phys:{mat:"bumper",kick:1.8,tag:"bumper"}})}}}let dt=F-(rt-1)*X-K-.6;{let P=t()<.5?"attract":"repel",H=P==="attract"?"repel":"attract";ji(xt,{pos:h(Ut(t,.6),8.5+Ut(t,.3),.3),quat:u,planeNormal:c,radius:1.7,polarity:P,accel:4,thickness:.8,phase:t()*6.28}),ji(xt,{pos:h(Ut(t,.8),17.65+Ut(t,.35),.3),quat:u,planeNormal:c,radius:1.6,polarity:H,accel:3.8,thickness:.8,phase:t()*6.28})}{let P=[{u:Me(t)*2.35,v:19.55+Ut(t,.05),tier:0,a:"#ff5fd2",b:"#5ee7ff"},{u:Me(t)*2.4,v:24.05+Ut(t,.05),tier:1,a:"#ffd166",b:"#a78bfa"}];for(let H=0;H<P.length;H++){let it=P[H],st=h(it.u,it.v,.45),ot=In(c,o),vt=j[it.tier],At=mt(vt,1.25),Tt=[At.x+vt.nv[0]*.62,At.y+vt.nv[1]*.62,O],Vt=In(vt.nv,vt.lx);vs(xt,H,{entryPos:st,entryQuat:ot,entryR:.52,entryColor:it.a,exitPos:Tt,exitQuat:Vt,exitR:.46,exitColor:it.b,exitVel:[vt.lx[0]*2.7,vt.lx[1]*2.7,0],cooldown:1.35})}}let kt=3.85,bt=F-(rt-1)*X-K-.75,V=bt-2.3,tt=0,nt=O,J=.9,ct=kt-J,St=bt-V,gt=P=>V+St*Math.pow(ae((P-J)/ct,0,1),.5),Wt=P=>{if(P<=J+.001)return 0;let H=ae((P-J)/ct,.03,1);return St*.5*Math.pow(H,-.5)/ct};{let H=[0,.13,.36,.66,1];for(let ot=0;ot<H.length-1;ot++){let vt=J+ct*H[ot],At=J+ct*H[ot+1],Tt=gt(vt),Vt=gt(At),It=Math.hypot(At-vt,Vt-Tt),Pt=(At-vt)/It,Bt=(Vt-Tt)/It,Ht=-Bt,se=Pt,ye=(vt+At)/2,he=2*Math.PI*ye/26*1.14;for(let me=0;me<26;me++){let T=(me+.5)*2*Math.PI/26,q=Math.cos(T),Q=Math.sin(T),et=[Pt*q,Bt,Pt*Q],$=[Ht*q,se,Ht*Q],Mt=[-Q,0,q],Ot=(Tt+Vt)/2;G.push({t:"box",half:[It/2+.04,.15,he/2],pos:[tt+ye*q+$[0]*-.15,Ot+$[1]*-.15,nt+ye*Q+$[2]*-.15],quat:mn(et,$,Mt),style:{kind:"hidden"},phys:{mat:"surface"}})}}G.push({t:"shell",collide:!1,pos:[tt,0,nt],style:{kind:"funnelShell",rimR:kt,throatR:J,rimY:bt,throatY:V,exp:.5}}),G.push({t:"torus",collide:!1,pos:[tt,bt+.04,nt],style:{kind:"rimRing",radius:kt+.03,tube:.07,color:"#ff7ad9"}}),G.push({t:"torus",collide:!1,pos:[tt,V+.03,nt],style:{kind:"throatRing",radius:J+.04,tube:.07,color:"#5ee7ff"}}),G.push({t:"disc",collide:!1,pos:[tt,V-.05,nt],style:{kind:"throatGlow",radius:J*.96}});{let vt=kt+.14,At=.95,Tt=2*Math.PI*vt/24*1.1;for(let Vt=0;Vt<24;Vt++){let It=Vt*2*Math.PI/24,Pt=Math.cos(It),Bt=Math.sin(It),Ht=[-Bt,0,Pt];G.push({t:"box",half:[Tt/2,At,.14],pos:[tt+vt*Pt,bt+At-.12,nt+vt*Bt],quat:mn(Ht,[0,1,0],[-Pt,0,-Bt]),style:{kind:"rimWall",color:"#3fc9ff",cx:tt,cz:nt,radius:vt+.14},phys:{mat:"rail"}})}}let it=Me(t),st=.8+t()*.25;for(let ot of[0,Math.PI]){let Vt=gt(1),It=gt(2.7),Pt=Math.hypot(2.7-1,It-Vt),Bt=(2.7-1)/Pt,Ht=(It-Vt)/Pt,se=-Ht,ye=Bt,he=(1+2.7)/2,me=(Vt+It)/2,T=[he+se*.42,me+ye*.42,0],q=Math.cos(ot),Q=Math.sin(ot),et=mn([Bt,Ht,0],[se,ye,0],[0,0,1]);G.push({t:"box",half:[Pt/2,.13,.17],pos:[tt,0,nt],shapePos:[T[0]*q+T[2]*Q,T[1],-T[0]*Q+T[2]*q],shapeQuat:ot?Rn(hn(0,1,0,ot),et):et,motion:{type:"spin",axis:[0,1,0],speed:it*st},style:{kind:"spinner",color:ot?"#ff9de2":"#c4b5fd",length:Pt},phys:{mat:"spinner",kick:.3,tag:"spinner"}})}G.push({t:"portal",collide:!1,pos:[tt,V-.35,nt],style:{kind:"portal",radius:.82,color:"#a78bfa"}})}let qt=V-.4,ne=P=>{let H=P.y-l[1],it=P.z-l[2];return[P.x-l[0],H*a[1]+it*a[2]]},k=P=>{let H=P.y-l[1],it=P.z-l[2];return H*c[1]+it*c[2]},pt=P=>{let H=Math.hypot(P.x-tt,P.z-nt);return P.y<bt+.05&&P.y>V-.4&&H<kt+.3},Z=(P,H,it,st,ot=8,vt=.55,At=1.4)=>{let Tt=P.x-tt,Vt=P.z-nt,It=Math.hypot(Tt,Vt);if(It<.05||It>kt+.4)return;let Pt=Ai(J,J+.85,It),Bt=1-Ai(kt-.6,kt,It)*.6,Ht=-Vt/It,se=Tt/It,ye=H.x*Ht+H.z*se,he=Wt(It),me=1/Math.sqrt(1+he*he),T=Math.sqrt(e*It*he*me*me);if(ye<.86*T){let et=ot*Pt*Bt*it;H.x+=Ht*et,H.z+=se*et}let q=1-vt*Pt*it;H.x-=Ht*ye*(1-q),H.z-=se*ye*(1-q);let Q=st.rng||Math.random;H.x+=(Q()-.5)*At*it,H.z+=(Q()-.5)*At*it},lt=P=>P.y<wt&&P.y>bt+.05&&Math.abs(P.x)<C+.3&&Math.abs(P.z-O)<U+.25,_t=P=>ae(Math.round((F-P)/X),0,rt-1),Et=12,Xt=.62,xe=.62,we={id:"pinball",name:"\uC18C\uD589\uC131 \uD540\uBCFC",nameEn:"Asteroid Pinball",emoji:"\u2604\uFE0F",gravity:e,maxTime:220,maxSpeed:14,bounds:{min:[-4.9,V-1.8,-3.6],max:[4.9,4,nt+kt+.6]},center:[0,(.4+V)/2,a[2]*D],view:{fitW:9.8,fitH:.9-V+.8,center:[0,(.4+V)/2,a[2]*D],tilt:n},camera:{follow(P){return{pos:[P.x+c[0]*8.6+a[0]*-1.4,P.y+c[1]*8.6+a[1]*-1.4,P.z+c[2]*8.6+a[2]*-1.4],target:[P.x+a[0]*1.5,P.y+a[1]*1.5,P.z+a[2]*1.5]}},orbit:{target:[0,(.4+V)/2,a[2]*D],azimuth:.32,elevation:.18},top:{pos:[0,-10,26],target:[0,(.4+V)/2,a[2]*D]}},solids:G,pads:B,pegs:Yt,spinners:ce,tiers:j,gravityFields:ht,wormholes:yt,bowl:{rimR:kt,rimY:bt,throatR:J,throatY:V,cx:tt,cz:nt},spawn(P,H,it,st,ot){let vt=Math.min(Et,H),At=yr(we,P,H,st,ot),Tt=Math.floor(At/vt),Vt=At%vt,Bt=-((Math.min(vt,H-Tt*vt)-1)*Xt)/2+Vt*Xt,Ht=.72+Tt*xe;ot||(Bt+=(st()-.5)*.03,Ht+=(st()-.5)*.03),Bt=ae(Bt,-(m-.35),m-.35);let se=h(Bt,Ht,.305),ye=[0,0,0];if(!ot){let he=ae(1+.09*(it-1),.8,1.5),me=(.55+st()*1.2)*he,T=(st()-.5)*.9;ye=[o[0]*T+a[0]*me,o[1]*T+a[1]*me,o[2]*T+a[2]*me]}return{pos:se,vel:ye}},forces(P,H,it){let st=P.body.position,ot=P.body.velocity;if(st.y>bt+.05&&ot.y>3.8&&(ot.y=3.8),pt(st)){Z(st,ot,H,it,6.5,1.5,1.4);return}let[vt,At]=ne(st),Tt=k(st),Vt=ot.x*c[0]+ot.y*c[1]+ot.z*c[2];if(Vt>.35){let It=Vt-.35;ot.x-=c[0]*It,ot.y-=c[1]*It,ot.z-=c[2]*It}if(!(At<0||At>z+.5)){if(Math.abs(Tt)<.8){let It=ot.x*ot.x+ot.y*ot.y+ot.z*ot.z;for(let Pt=0;Pt<B.length;Pt++){let Bt=B[Pt];if(vt>=Bt.u0&&vt<=Bt.u1&&At>=Bt.v0&&At<=Bt.v1&&ot.x*a[0]+ot.y*a[1]+ot.z*a[2]<Bt.cap&&It<64){let se=Bt.accel*H;ot.x+=a[0]*se,ot.y+=a[1]*se,ot.z+=a[2]*se,P.boostFlag=!0}}}if(lt(st)){let It=_t(st.y),Pt=j[It];Pt&&Math.abs(st.y-Pt.cy)<1.1&&ot.x*Pt.lx[0]+ot.y*Pt.lx[1]<1.6&&(ot.x+=Pt.lx[0]*2.6*H,ot.y+=Pt.lx[1]*2.6*H)}}},nudge(P,H,it){let st=P.body.position,ot=P.body.velocity,vt=it.rng||Math.random;if(P.body.angularVelocity.set(0,0,0),pt(st)){let Pt=st.x-tt,Bt=st.z-nt,Ht=Math.hypot(Pt,Bt)||1,se=-Bt/Ht,ye=Pt/Ht;ot.x+=se*1.1-Pt/Ht*(2.3+H*.7),ot.z+=ye*1.1-Bt/Ht*(2.3+H*.7),ot.y-=1.2,H>=3&&(st.x*=.8,st.z=nt+Bt*.8,ot.y-=1.4);return}let[At,Tt]=ne(st);if(lt(st)){let Pt=_t(st.y),Bt=j[Pt],Ht=2.2+H*.8,se=st.z>O+.05?-1:st.z<O-.05?1:vt()<.5?-1:1;ot.x+=Bt.lx[0]*Ht,ot.y+=Bt.lx[1]*Ht-.6,ot.z+=se*(1.8+H*.5),H>=3&&(st.set(Bt.cx+Bt.lx[0]*.4,Bt.cy+.35,O+se*.6),ot.set(Bt.lx[0]*1.8,Bt.lx[1]*1.8,0));return}let Vt=2.2+H*.8,It=(vt()-.5)*(1.6+H*.4);if(ot.x+=a[0]*Vt+o[0]*It,ot.y+=a[1]*Vt,ot.z+=a[2]*Vt,H>=3){let Pt=ae(At*.6,-(m-.5),m-.5),Bt=ae(Tt+.6,.9,z-.5),Ht=h(Pt,Bt,.45);st.set(Ht[0],Ht[1],Ht[2]),ot.set(a[0]*1.5,a[1]*1.5,a[2]*1.5)}},rescue(P){let H=P.body.position,it=P.body.velocity;if(P.body.angularVelocity.set(0,0,0),H.y<V-.2){H.set(tt+(Math.random()-.5)*.3,V-.5,nt+(Math.random()-.5)*.3),it.set(0,-2.2,0);return}if(H.y<bt+.15){let Vt=Math.atan2(H.z-nt,H.x-tt),It=2.5;H.set(tt+Math.cos(Vt)*It,gt(It)+.4,nt+Math.sin(Vt)*It),it.set(-Math.sin(Vt)*3,0,Math.cos(Vt)*3);return}let[st,ot]=ne(H);if(lt(H)||H.y<wt){let Vt=_t(Math.min(H.y,wt-.1)),It=j[Vt];H.set(It.cx,It.cy+.4,O),it.set(It.lx[0]*1.6,It.lx[1]*1.6,0);return}let vt=ae(st%6,-2.5,2.5),At=ae(ot-.4,.9,z-.4),Tt=h(vt,At,.5);H.set(Tt[0],Tt[1],Tt[2]),it.set(a[0]*1.6,a[1]*1.6,a[2]*1.6)},finish(P){return P.y<qt&&Math.hypot(P.x-tt,P.z-nt)<2.2},progress(P){let H=z+(F-V);if(lt(P)||P.y<=bt+.25)return ae((z+(a[1]*z-P.y))/H,0,1);let[,it]=ne(P);return ae(it/H,0,1)}};return we}function xf(s,t,{cx:e=0,rimR:n,rimY:i,throatR:r,throatY:o,exp:a=.5,nseg:c=24,edges:l=[0,.12,.34,.64,1],armR0:h=1.05,armR1:u=2.35,armH:d=.42,armSpin:f=.8,armKick:m=.32,armColors:x=["#c4b5fd","#ff9de2"],innerRingR:g=0,innerRingColor:p="#a78bfa",rimColor:y="#ff7ad9",throatColor:w="#ff7ad9",glowColor:b="#ff7ad9"}){let I=n-r,A=i-o,L=_=>o+A*Math.pow(ae((_-r)/I,0,1),a),E=_=>{let v=ae((_-r)/I,.03,1);return A*a*Math.pow(v,a-1)/I};for(let _=0;_<l.length-1;_++){let v=r+I*l[_],R=r+I*l[_+1],z=L(v),D=L(R),N=Math.hypot(R-v,D-z),O=(R-v)/N,C=(D-z)/N,U=-C,F=O,X=(v+R)/2,K=2*Math.PI*X/c*1.14;for(let at=0;at<c;at++){let rt=(at+.5)*2*Math.PI/c,wt=Math.cos(rt),G=Math.sin(rt),ht=[O*wt,C,O*G],yt=[U*wt,F,U*G],xt=[-G,0,wt],zt=(z+D)/2;s.push({t:"box",half:[N/2+.04,.15,K/2],pos:[e+X*wt+yt[0]*-.15,zt+yt[1]*-.15,X*G+yt[2]*-.15],quat:mn(ht,yt,xt),style:{kind:"hidden"},phys:{mat:"surface"}})}}s.push({t:"shell",collide:!1,pos:[e,0,0],style:{kind:"funnelShell",rimR:n,throatR:r,rimY:i,throatY:o,exp:a}}),g&&s.push({t:"torus",collide:!1,pos:[e,i+.04,0],style:{kind:"rimRing",radius:g,tube:.055,color:p}}),s.push({t:"torus",collide:!1,pos:[e,i+.02,0],style:{kind:"rimRing",radius:n+.03,tube:.07,color:y}}),s.push({t:"torus",collide:!1,pos:[e,o+.03,0],style:{kind:"throatRing",radius:r+.04,tube:.07,color:w}}),s.push({t:"disc",collide:!1,pos:[e,o-.05,0],style:{kind:"throatGlow",radius:r*.96,color:b}});for(let _=0;_<x.length;_++){let v=h,R=u,z=d,D=L(v),N=L(R),O=Math.hypot(R-v,N-D),C=(R-v)/O,U=(N-D)/O,F=-U,X=C,K=(v+R)/2,at=(D+N)/2,rt=_*2*Math.PI/x.length,wt=Math.cos(rt),G=Math.sin(rt),ht=[K+F*z,at+X*z,0],yt=mn([C,U,0],[F,X,0],[0,0,1]);s.push({t:"box",half:[O/2,.13,.17],pos:[e,0,0],shapePos:[ht[0]*wt+ht[2]*G,ht[1],-ht[0]*G+ht[2]*wt],shapeQuat:rt?Rn(hn(0,1,0,rt),yt):yt,motion:{type:"spin",axis:[0,1,0],speed:f},style:{kind:"spinner",color:x[_%x.length],length:O},phys:{mat:"spinner",kick:m,tag:"spinner"}})}return{cx:e,rimR:n,rimY:i,throatR:r,throatY:o,exp:a,DR:I,DY:A,yOf:L,slope:E}}function yf(s,t,e,n,i,r,o=8,a=.5,c=1.4){let l=t.x-s.cx,h=t.z,u=Math.hypot(l,h);if(u<.05||u>s.rimR+.35)return!1;let d=Ai(s.throatR+.05,s.throatR+.75,u),f=1-Ai(s.rimR-.55,s.rimR,u)*.6,m=-h/u,x=l/u,g=e.x*m+e.z*x,p=s.slope(u),y=1/Math.sqrt(1+p*p),w=Math.sqrt(r*u*p*y*y);if(g<.86*w){let A=o*d*f*n;e.x+=m*A,e.z+=x*A}let b=1-a*d*n;e.x-=m*g*(1-b),e.z-=x*g*(1-b);let I=i.rng||Math.random;return e.x+=(I()-.5)*c*n,e.z+=(I()-.5)*c*n,!0}function vf({layoutSeed:s=0}={}){let t=vr("slalom",s),e=1.55,n=3.9,i=28,r=6,o=.62,a=1.3,c=6.4,l=10.5,h=Math.atan2(o,r),u=Math.cos(h),d=Math.sin(h),f=Math.hypot(r,o),m=o/r,x=[],g=[],p=[],y={solids:x,gravityFields:g,wormholes:p},w=t()<.5?1:-1,b=[],I=Array.from({length:i},()=>[]),A=13,L=A+1,E=3.35,_=P=>c-P*a-(P>A?E:0),v=-1*w,R=3.5,z=1.15,D=_(A)-o-.43,N=D-2.5,O=[],C=[];for(let P=0;P<i;P++)P!==L&&(P%4===0||P%4===3?O.push(P):C.push(P));let U=[0,4,8,12,16,20,24].filter(P=>P!==L),F=te(t,U),X=te(t,U.filter(P=>P!==F)),K=[3,7,15,19,23,27].filter(P=>P!==L&&P!==F&&P!==X),at=t()<.55?te(t,K):-1,rt=O.filter(P=>P!==F&&P!==at&&P!==X),wt=te(t,rt),G=te(t,rt.filter(P=>P!==wt)),ht=te(t,rt.filter(P=>P!==wt&&P!==G)),yt=new Set([wt,G,ht]),xt=te(t,[2,3,6,7]),zt=te(t,[17,18,21,22]),Ft=xt+2+(t()<.5?0:1),Ct=zt+2+(t()<.5?0:1),Yt=[0,3,4,7,8,11].filter(P=>P!==F&&P!==at&&P!==X),ee=[16,19,20,23,24].filter(P=>P!==F&&P!==at&&P!==X),ge=[te(t,Yt),te(t,ee)],W=[1,2,5,6,9,10].filter(P=>P!==xt&&P!==Ft),Pe=[17,18,21,22,25,26].filter(P=>P!==zt&&P!==Ct&&P!==L),ce=[te(t,W),te(t,Pe)];for(let P=0;P<i;P++){let H=(P%2===0?1:-1)*w,it=-H*n,st=_(P),ot=it+H*r,vt=st-o,At=H>0?-h:h,Tt=hn(0,0,1,At),Vt=[H>0?u:-u,-d,0],It=[-Math.sin(At),Math.cos(At),0],Pt=(it+ot)/2,Bt=(st+vt)/2,Ht={k:P,dir:H,xHi:it,yHi:st,xLo:ot,yLo:vt,theta:At,quat:Tt,lx:Vt,nv:It,cx:Pt,cy:Bt,kind:"gate",boost0:.45+t()*.2,boost1:0};Ht.boost1=Ht.boost0+1.1+t()*.25,b.push(Ht);let se=(he,me=0,T=0)=>[it+Vt[0]*he+It[0]*T,st+Vt[1]*he+It[1]*T,me];x.push({t:"box",half:[f/2,.12,e-.01],pos:[Pt,Bt,0],quat:Tt,style:{kind:"ramp",dir:H,color:P%2?"#5ee7ff":"#8affc1"},phys:{mat:"surface"}});for(let he of[-1,1])x.push({t:"box",collide:!1,half:[f/2,.06,.07],pos:[Pt+It[0]*.19,Bt+It[1]*.19,he*(e-.02)],quat:Tt,style:{kind:"railEdge",color:P%2?"#5ee7ff":"#8affc1"}});{let he=Ht.boost0,me=Ht.boost1,T=(he+me)/2,q=se(T,0,.035);x.push({t:"rect",collide:!1,pos:q,quat:Tt,style:{kind:"boostStrip",w:e*2-.06,len:me-he,color:P%3===0?"#ffd166":"#ff9de2"}})}let ye=P%4;if(P===L){Ht.kind="gate";let he=4.32+Ut(t,.07),me=se(he,0,.42),T=Me(t)*(1.7+t()*.7);x.push({t:"box",half:[.66,.26,.13],pos:me,quat:Tt,motion:{type:"spin",axis:[It[0],It[1],0],speed:T},style:{kind:"spinner",color:te(t,["#ff7ad9","#ffd166","#a78bfa"]),length:1.48},phys:{mat:"spinner",kick:.85,tag:"spinner"}}),I[P].push({d:he,r:.66})}else if(ye===0||ye===3)if(Ht.kind="gate",P===F||P===at||P===X){let he=3.7+Ut(t,.2),me=se(he,0,.42);x.push(Ci({pos:me,arms:3,halfLen:.66,thick:.13,depth:.11,speed:Me(t)*(1.6+t()*.6),axis:[0,0,1],color:te(t,["#ffd166","#ff7ad9","#5ee7ff"])})),I[P].push({d:he,r:.7}),Ht.kind="island"}else{let he=3.7+Ut(t,.25),me=se(he,0,.42),T=Me(t)*(1.7+t()*.7);if(x.push({t:"box",half:[.66,.26,.13],pos:me,quat:Tt,motion:{type:"spin",axis:[It[0],It[1],0],speed:T},style:{kind:"spinner",color:te(t,["#ff7ad9","#ffd166","#a78bfa"]),length:1.48},phys:{mat:"spinner",kick:.85,tag:"spinner"}}),ye===3){let q=4.55+Ut(t,.12);for(let Q of[-.62+Ut(t,.1),.62+Ut(t,.1)]){let et=se(q,Q,.36);x.push({t:"cyl",r:.19,h:.8,pos:et,quat:Tt,style:{kind:"peg",r:.19,h:.8,color:"#ffd166"},phys:{mat:"soft",kick:2.2,tag:"peg",kickAxis:[0,0,1]}})}Ht.kind="gatepeg"}}else{let he=1.95+t()*.25,me=4.25+t()*.25,T=(he+me)/2,q=it+Vt[0]*T+It[0]*.3,Q=st+Vt[1]*T+It[1]*.3;if(x.push({t:"box",half:[(me-he)/2,.46,.3],pos:[q,Q,0],quat:Tt,style:{kind:"island",color:ye===1?"#a78bfa":"#7c5cff"},phys:{mat:"bumper",kick:1.25,tag:"island"}}),Ht.kind="island",ye===2){let et=4.9+Ut(t,.08),$=se(et,0,.36);x.push({t:"cyl",r:.2,h:.8,pos:$,quat:Tt,style:{kind:"peg",r:.2,h:.8,color:"#ffd166"},phys:{mat:"soft",kick:2.3,tag:"peg",kickAxis:[0,0,1]}}),Ht.kind="islandpeg"}}if(yt.has(P)){let he=2.05+t()*.3,me=se(he,0,.48);x.push(_s({pos:me,quat:Tt,half:[.26,.3,.36],axis:[0,0,1],amp:.8+t()*.1,freq:1.1+t()*.5,phase:t()*Math.PI*2,color:te(t,["#ff9de2","#ffd166","#8affc1"])})),I[P].push({d:he,r:.32})}if(ce.includes(P)){let he=1.2+t()*.3,me=Me(t)*.62,T=se(he,me,.2);x.push(Ri({pos:T,quat:Tt,r:.34,h:.4,color:te(t,["#ffd166","#8affc1","#ff7ad9"])})),I[P].push({d:he,z:me,r:.4})}}let Gt=xf(x,t,{cx:v,rimR:R,rimY:D,throatR:z,throatY:N,exp:.5,nseg:24,edges:[0,.13,.36,.66,1],armR0:1,armR1:2.35,armH:.42,armSpin:Me(t)*(.85+t()*.25),armKick:.32,armColors:["#c4b5fd","#ff9de2","#5ee7ff"],innerRingR:2.45,innerRingColor:"#5ee7ff",rimColor:"#ffd166",throatColor:"#5ee7ff",glowColor:"#5ee7ff"});{let P=t()*Math.PI*2;for(let H of[P,P+Math.PI*.92]){let it=2.35+t()*.25,st=Math.cos(H),ot=Math.sin(H),vt=Gt.yOf(it);x.push({t:"sphere",r:.3,pos:[v+it*st,vt+.34,it*ot],style:{kind:"bumper",r:.3,color:"#ffb347"},phys:{mat:"bumper",kick:2.4,tag:"bumper"}})}}{let P=t()<.5?"attract":"repel";for(let H=0;H<2;H++){let it=ae(ge[H],0,i-1),st=b[it],ot=3.7+Ut(t,.15),vt=Ut(t,.35),At=[st.xHi+st.lx[0]*ot+st.nv[0]*.3,st.yHi+st.lx[1]*ot+st.nv[1]*.3,vt];ji(y,{pos:At,quat:In(st.nv,st.lx),planeNormal:st.nv,radius:1.5,polarity:H===0?P:P==="attract"?"repel":"attract",accel:4,thickness:.65,phase:t()*6.28})}}{let P=[{ek:xt,xk:Ft,a:"#ff5fd2",b:"#5ee7ff"},{ek:zt,xk:Ct,a:"#ffd166",b:"#a78bfa"}];for(let H=0;H<P.length;H++){let{ek:it,xk:st,a:ot,b:vt}=P[H],At=b[it],Tt=4.75+Ut(t,.1),Vt=Me(t)*1.02,It=[At.xHi+At.lx[0]*Tt+At.nv[0]*.5,At.yHi+At.lx[1]*Tt+At.nv[1]*.5,Vt],Pt=b[ae(st,0,i-1)],Bt=1.15,Ht=Ut(t,.2),se=[Pt.xHi+Pt.lx[0]*Bt+Pt.nv[0]*.65,Pt.yHi+Pt.lx[1]*Bt+Pt.nv[1]*.65,Ht];vs(y,H,{entryPos:It,entryQuat:In(At.nv,At.lx),entryR:.52,entryColor:ot,exitPos:se,exitQuat:In(Pt.nv,Pt.lx),exitR:.46,exitColor:vt,exitVel:[Pt.lx[0]*2.8,Pt.lx[1]*2.8,0],cooldown:1.35}),I[it].push({d:Tt,z:Vt,r:.52}),I[ae(st,0,i-1)].push({d:Bt,z:Ht,r:.46})}}let Jt=4.3,le=.62,Rt=b[i-1].yLo-.28,B=Rt-2.8,S=xf(x,t,{cx:0,rimR:Jt,rimY:Rt,throatR:le,throatY:B,exp:.5,nseg:24,edges:[0,.12,.34,.64,1],armR0:1.05,armR1:2.35,armH:.42,armSpin:Me(t)*(.72+t()*.2),armKick:.32,armColors:["#c4b5fd","#ff9de2"],innerRingR:2.95,innerRingColor:"#a78bfa",rimColor:"#ff7ad9",throatColor:"#ff7ad9",glowColor:"#ff7ad9"});x.push({t:"portal",collide:!1,pos:[0,B-.32,0],style:{kind:"portal",radius:.82,color:"#a78bfa"}});let j=7.05,ft=B-.5,mt=(j+ft)/2,dt=(j-ft)/2,kt=B-.5,bt=(j+kt)/2,V=(j-kt)/2;for(let P of[-1,1])x.push({t:"box",half:[.15,dt,e+.2],pos:[P*(n+.15),mt,0],style:{kind:"glassWall",axis:"x"},phys:{mat:"rail"}}),x.push({t:"box",half:[n+.3,V,.15],pos:[0,bt,P*(e+.15)],style:{kind:"glassWall",axis:"z"},phys:{mat:"rail"}}),x.push({t:"box",collide:!1,half:[.045,dt,.045],pos:[P*(n+.08),mt,P*(e+.08)],style:{kind:"railEdge",color:"#5ee7ff"}}),x.push({t:"box",collide:!1,half:[.045,dt,.045],pos:[P*(n+.08),mt,-P*(e+.08)],style:{kind:"railEdge",color:"#5ee7ff"}});let tt=(P,H)=>{let it=b[P],st=it.dir>0?H-it.xHi:it.xHi-H;return it.yHi-st*m},nt=P=>{let H=-1,it=1e9;for(let ot=0;ot<i;ot++){let vt=b[ot];if(!(vt.dir>0?P.x>=vt.xHi-.2&&P.x<=vt.xLo+.6:P.x<=vt.xHi+.2&&P.x>=vt.xLo-.6))continue;let Tt=Math.abs(P.y-tt(ot,ae(P.x,Math.min(vt.xHi,vt.xLo),Math.max(vt.xHi,vt.xLo))));Tt<1.1&&Tt<it&&(it=Tt,H=ot)}if(H>=0)return H;let st=P.y<_(L)?E:0;return ae(Math.floor((c-P.y-st)/a),0,i-1)},J=P=>P.y<=Gt.rimY+.04&&P.y>Gt.throatY-.2&&Math.hypot(P.x-Gt.cx,P.z)<Gt.rimR+.35,ct=[.42,1.05,1.68,4.42,5.02],St=[.42,1.05,1.68,3.62,4.2,4.78],gt=[.42,1.05,4.62,5.2],Wt=[.42,1.05,4.55,5.12],qt=[-1.05,-.35,.35,1.05],ne=P=>P==="gate"?ct:P==="gatepeg"?St:P==="island"?gt:Wt,k=P=>{let H=ne(b[P].kind),it=I[P];return it.length?H.filter(st=>!it.some(ot=>{let vt=ot.r+.32;return Math.abs(st-ot.d)>=vt?!1:ot.z==null?!0:qt.some(At=>Math.abs(At-ot.z)<vt)})):H},pt=b.map((P,H)=>k(H)),Z=[0];for(let P=0;P<i;P++)Z.push(Z[P]+pt[P].length*qt.length);let lt=Z[i],_t=6.75,Et=B-.35,Xt=(j+ft)/2,xe=j-ft+1.4,we={id:"slalom",name:"\uADA4\uB3C4 \uC2AC\uB77C\uB86C",nameEn:"Orbit Slalom",emoji:"\u{1F6F8}",gravity:l,maxTime:220,maxSpeed:15,bounds:{min:[-4.4,B-1.6,-2],max:[4.4,7.4,2]},center:[0,Xt,0],view:{fitW:9.6,fitH:xe,center:[0,Xt,0]},camera:{follow(P){return{pos:[P.x*.85,P.y+.9,P.z+11.2],target:[P.x*.85,P.y-.7,P.z]}},orbit:{target:[0,Xt,0],azimuth:.5,elevation:.2},top:{pos:[0,Xt,26],target:[0,Xt,0]}},solids:x,rampInfo:b,gravityFields:g,wormholes:p,vortex:{rimR:Jt,rimY:Rt,throatR:le,throatY:B},midVortex:{cx:v,rimR:R,rimY:D,throatR:z,throatY:N},slotCount:lt,spawn(P,H,it,st,ot){let vt=yr(we,P,H,st,ot)%lt,At=0;for(;At<i-1&&vt>=Z[At+1];)At++;let Tt=vt-Z[At],Vt=qt.length,It=pt[At],Pt=Math.min(It.length-1,Math.floor(Tt/Vt)),Bt=Tt%Vt,Ht=b[At],se=It[Pt],ye=qt[Bt];ot||(ye+=(st()-.5)*.06);let he=Ht.xHi+Ht.lx[0]*se+Ht.nv[0]*.305,me=Ht.yHi+Ht.lx[1]*se+Ht.nv[1]*.305,T=[0,0,0];if(!ot){let q=ae(1+.09*(it-1),.8,1.5),Q=(.5+st()*.9)*q,et=(st()-.5)*.5;T=[Ht.lx[0]*Q,Ht.lx[1]*Q,et]}return{pos:[he,me,ye],vel:T}},forces(P,H,it){let st=P.body.position,ot=P.body.velocity,vt=Math.hypot(st.x,st.z);if(st.y>c-2.6&&ot.y>3&&(ot.y=3),st.y<Rt+.04&&st.y>B-.3&&vt<Jt+.35&&vt>.05){yf(S,st,ot,H,it,l,8,.5,1.4);return}if(J(st)){yf(Gt,st,ot,H,it,l,8,.5,1.4);return}if(st.y<Rt-.5)return;let At=nt(st),Tt=b[At],Vt=st.x-Tt.xHi,It=st.y-Tt.yHi,Pt=Vt*Tt.lx[0]+It*Tt.lx[1],Bt=Vt*Tt.nv[0]+It*Tt.nv[1];if(Pt>=Tt.boost0&&Pt<=Tt.boost1&&Bt>0&&Bt<.8&&Math.abs(st.z)<e&&ot.x*Tt.lx[0]+ot.y*Tt.lx[1]<10.5){let se=12*H;ot.x+=Tt.lx[0]*se,ot.y+=Tt.lx[1]*se}},nudge(P,H,it){let st=P.body.position,ot=P.body.velocity,vt=it.rng||Math.random;if(P.body.angularVelocity.set(0,0,0),st.y<Rt-.02){let Pt=Math.hypot(st.x,st.z)||1,Bt=-st.z/Pt,Ht=st.x/Pt;ot.x+=Bt*1.1-st.x/Pt*(2.2+H*.7),ot.z+=Ht*1.1-st.z/Pt*(2.2+H*.7),ot.y-=1.2,H>=3&&(st.x*=.8,st.z*=.8,ot.y-=1.4);return}if(st.y<Gt.rimY+.02&&st.y>Gt.throatY-.3&&Math.hypot(st.x-Gt.cx,st.z)<Gt.rimR+.3){let Pt=st.x-Gt.cx,Bt=st.z,Ht=Math.hypot(Pt,Bt)||1,se=-Bt/Ht,ye=Pt/Ht;ot.x+=se*1.1-Pt/Ht*(2.2+H*.7),ot.z+=ye*1.1-Bt/Ht*(2.2+H*.7),ot.y-=1.2,H>=3&&(st.x=Gt.cx+Pt*.55,st.z=Bt*.55,ot.y-=1.4);return}let At=nt(st),Tt=b[At],Vt=2.4+H*.8,It=st.z>.05?1:st.z<-.05||vt()<.5?-1:1;if(ot.x+=Tt.lx[0]*Vt,ot.y+=Tt.lx[1]*Vt-.6,ot.z+=It*(2.2+H*.6),H>=2&&Math.abs(st.z)<.6&&(st.z=It*.95),H>=3){let Pt=ae(st.x+Tt.lx[0]*.5,Math.min(Tt.xHi,Tt.xLo),Math.max(Tt.xHi,Tt.xLo)),Bt=tt(At,Pt)+.45;st.set(Pt,Bt,It*.95),ot.set(Tt.lx[0]*1.6,Tt.lx[1]*1.6,0)}},rescue(P){let H=P.body.position,it=P.body.velocity,st=Math.hypot(H.x,H.z);if(H.y<B-.2||H.y<Rt&&st<le+.25)H.set((Math.random()-.5)*.3,B-.5,(Math.random()-.5)*.3),it.set(0,-2.5,0);else if(H.y<Rt-.02){let ot=Math.atan2(H.z,H.x),vt=2.2;H.set(Math.cos(ot)*vt,S.yOf(vt)+.4,Math.sin(ot)*vt),it.set(-Math.sin(ot)*3.2,0,Math.cos(ot)*3.2)}else if(H.y<Gt.rimY+.05&&H.y>Gt.throatY-.25&&Math.hypot(H.x-Gt.cx,H.z)<Gt.rimR+.6){let ot=Math.atan2(H.z,H.x-Gt.cx),vt=1.7;H.set(Gt.cx+Math.cos(ot)*vt,Gt.yOf(vt)+.4,Math.sin(ot)*vt),it.set(-Math.sin(ot)*3,0,Math.cos(ot)*3)}else{let ot=ae(nt(H),0,i-1),vt=b[ot],At=ae(H.x,Math.min(vt.xHi,vt.xLo),Math.max(vt.xHi,vt.xLo));H.set(At,tt(ot,At)+.42,ae(H.z,-1,1)),it.set(vt.lx[0]*1.5,vt.lx[1]*1.5-.3,0)}P.body.angularVelocity.set(0,0,0)},finish(P){return P.y<B-.35&&Math.hypot(P.x,P.z)<1.9},progress(P){let H=Gt.throatY;return P.y>=H?ae(.5*(_t-P.y)/(_t-H),0,.5):ae(.5+.5*(H-P.y)/(H-Et),.5,1)}};return we}var _f=[{id:"funnel",name:"\uC740\uD558 \uAE54\uB54C\uAE30",short:"\uAE54\uB54C\uAE30",nameEn:"Galaxy Funnel",emoji:"\u{1F300}"},{id:"pinball",name:"\uC18C\uD589\uC131 \uD540\uBCFC",short:"\uD540\uBCFC",nameEn:"Asteroid Pinball",emoji:"\u2604\uFE0F"},{id:"slalom",name:"\uADA4\uB3C4 \uC2AC\uB77C\uB86C",short:"\uC2AC\uB77C\uB86C",nameEn:"Orbit Slalom",emoji:"\u{1F6F8}"}],zb={funnel:mf,pinball:gf,slalom:vf};function bf(s,t={}){let e=zb[s];if(!e)throw new Error("unknown course: "+s);let n=(t.layoutSeed??Math.floor(Math.random()*4294967295))>>>0,i=e({layoutSeed:n});return i.layoutSeed=n,i}var Mf=["\uC218\uC131","\uAE08\uC131","\uC9C0\uAD6C","\uD654\uC131","\uBAA9\uC131","\uD1A0\uC131","\uCC9C\uC655\uC131","\uD574\uC655\uC131","\uBA85\uC655\uC131"];function no(s){let t=String(s??"").split(/[\n,，]+/).map(i=>i.replace(/\s+/g," ").trim()).filter(Boolean),e=[],n=0;for(let i of t){let r=i,o=1,a=i.match(/^(.+?)\s*[*×xX]\s*([0-9]+(?:\.[0-9]+)?)$/);if(a&&a[1].trim()&&(r=a[1].trim(),o=Math.min(5,Math.max(.25,parseFloat(a[2])))),e.length>=100){n++;continue}e.push({name:r.slice(0,14),weight:o})}return{list:e,truncated:n}}function zh(s){return`\uB9C8\uBE14 ${s}`}function kb(s){let t=[];for(let e=1;e<=s;e++)t.push(e<=Mf.length?Mf[e-1]:zh(e));return t}function io(s){return kb(s).join(`
`)}function gn(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}var ei=(s,t,e,n=1)=>`hsla(${(s%360+360)%360},${t}%,${e}%,${n})`;function He(s,t,e,n,i,r=1,o=1){s.save(),s.translate(t,e),s.scale(1,o);let a=s.createRadialGradient(0,0,0,0,0,n);a.addColorStop(0,i),a.addColorStop(.55,i),a.addColorStop(1,"rgba(0,0,0,0)"),s.globalAlpha*=r,s.fillStyle=a,s.beginPath(),s.arc(0,0,n,0,Math.PI*2),s.fill(),s.restore()}function bs(s,t,e,n,i,r=!0,o=.12){for(let a=0;a<i;a++){let c=n()*t,l=n()*e,h=.4+n()*1.3;s.fillStyle=r?`rgba(255,255,255,${o*(.4+n())})`:`rgba(0,0,10,${o*(.4+n())})`,s.beginPath(),s.arc(c,l,h,0,Math.PI*2),s.fill()}}function Vn(s,t,e,n="rgba(0,0,0,0.35)",i="rgba(0,0,0,0)",r="rgba(0,0,0,0.42)"){let o=s.createLinearGradient(0,0,0,e);o.addColorStop(0,n),o.addColorStop(.42,i),o.addColorStop(1,r),s.fillStyle=o,s.fillRect(0,0,t,e)}function so(s,t,e,n,i,r="rgba(30,28,26,0.45)",o="rgba(255,255,255,0.16)"){for(let a=0;a<i;a++){let c=n()*t,l=18+n()*(e-36),h=3+n()*n()*20,u=s.createRadialGradient(c-h*.2,l-h*.2,h*.1,c,l,h);u.addColorStop(0,r),u.addColorStop(.72,r.replace(/[\d.]+\)$/,"0.22)")),u.addColorStop(.86,o),u.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=u,s.beginPath(),s.ellipse(c,l,h,h*(.75+n()*.35),n()*3,0,Math.PI*2),s.fill()}}function ro(s,t,e,n,i,r,o,a=3){let c=o()*6.28,l=a*2*Math.PI/t;s.fillStyle=r,s.beginPath();for(let h=0;h<=t;h+=8){let u=e+Math.sin(h*l+c)*n+Math.sin(h*l*2.3+c*1.7)*n*.35;h===0?s.moveTo(h,u):s.lineTo(h,u)}for(let h=t;h>=0;h-=8){let u=e+i+Math.sin(h*l+c)*n+Math.sin(h*l*2.3+c*1.7)*n*.35;s.lineTo(h,u)}s.closePath(),s.fill()}var kh=[{num:1,kr:"\uC218\uC131",en:"Mercury",hue:30,accent:"#b9b4ac",type:"mercury"},{num:2,kr:"\uAE08\uC131",en:"Venus",hue:44,accent:"#f0c56a",type:"venus"},{num:3,kr:"\uC9C0\uAD6C",en:"Earth",hue:205,accent:"#4ea8ff",type:"earth"},{num:4,kr:"\uD654\uC131",en:"Mars",hue:16,accent:"#ff6a3d",type:"mars"},{num:5,kr:"\uBAA9\uC131",en:"Jupiter",hue:28,accent:"#ffb066",type:"jupiter"},{num:6,kr:"\uD1A0\uC131",en:"Saturn",hue:45,accent:"#ffd98a",type:"saturn"},{num:7,kr:"\uCC9C\uC655\uC131",en:"Uranus",hue:184,accent:"#7fe3ee",type:"uranus"},{num:8,kr:"\uD574\uC655\uC131",en:"Neptune",hue:224,accent:"#5a7cff",type:"neptune"},{num:9,kr:"\uBA85\uC655\uC131",en:"Pluto",hue:34,accent:"#e2c7a2",type:"pluto"}];function Ob(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#6f6b66"),i.addColorStop(.5,"#9b968f"),i.addColorStop(1,"#605c58"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let r=0;r<26;r++)He(s,n()*t,n()*e,20+n()*50,n()>.5?"rgba(60,57,54,0.35)":"rgba(190,185,176,0.28)",1,.7);so(s,t,e,n,90,"rgba(46,43,40,0.5)","rgba(230,225,215,0.2)"),bs(s,t,e,n,260,!0,.1),Vn(s,t,e)}function Hb(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#c99a4c"),i.addColorStop(.5,"#f4dfae"),i.addColorStop(1,"#b8883f"),s.fillStyle=i,s.fillRect(0,0,t,e);let r=["rgba(255,244,214,0.85)","rgba(224,176,92,0.75)","rgba(250,226,170,0.7)","rgba(196,140,58,0.55)"];for(let o=0;o<18;o++)ro(s,t,o/18*e+(n()-.5)*10,9+n()*12,6+n()*16,r[o%r.length],n,2+o%3);for(let o=0;o<8;o++)He(s,n()*t,n()*e,30+n()*60,"rgba(255,248,225,0.42)",1,.55);Vn(s,t,e,"rgba(90,60,10,0.35)","rgba(0,0,0,0)","rgba(80,50,10,0.4)")}function Vb(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#1a4fb8"),i.addColorStop(.5,"#1f6fde"),i.addColorStop(1,"#173f9c"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let a=0;a<20;a++)He(s,n()*t,n()*e,30+n()*50,"rgba(70,150,255,0.30)",1,.7);let r=["#3e8f43","#5aa64b","#2f7440","#8f9150","#a58b5a"],o=11;for(let a=0;a<o;a++){let c=n()*t,l=30+n()*(e-60),h=5+Math.floor(n()*7);for(let u=0;u<h;u++){let d=n()*6.28,f=n()*44;He(s,c+Math.cos(d)*f*1.4,l+Math.sin(d)*f*.65,10+n()*22,r[Math.floor(n()*r.length)],.92,.8)}}for(let a of[0,1]){let c=a?e:0;He(s,t*.3,c,60,"rgba(240,250,255,0.95)",1,.42),He(s,t*.8,c,52,"rgba(240,250,255,0.9)",1,.42)}for(let a=0;a<34;a++){let c=n()*t,l=16+n()*(e-32);for(let h=0;h<4;h++)He(s,c+(n()-.5)*46,l+(n()-.5)*10,9+n()*16,"rgba(255,255,255,0.5)",.8,.5)}Vn(s,t,e,"rgba(0,0,30,0.3)","rgba(0,0,0,0)","rgba(0,0,40,0.4)")}function Gb(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#a83a1c"),i.addColorStop(.5,"#d06134"),i.addColorStop(1,"#93301a"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let o=0;o<26;o++)He(s,n()*t,n()*e,20+n()*56,n()>.45?"rgba(96,34,18,0.5)":"rgba(232,130,84,0.35)",1,.7);s.strokeStyle="rgba(70,22,12,0.75)",s.lineWidth=7,s.lineCap="round",s.beginPath();let r=e*.56;s.moveTo(t*.12,r);for(let o=t*.12;o<t*.62;o+=12)r+=(n()-.5)*7,s.lineTo(o,r);s.stroke(),s.strokeStyle="rgba(250,170,120,0.25)",s.lineWidth=2,s.stroke(),He(s,t*.5,0,70,"rgba(255,248,240,0.95)",1,.36),He(s,t*.5,e,46,"rgba(255,248,240,0.85)",1,.34),so(s,t,e,n,26,"rgba(70,22,10,0.4)","rgba(255,190,150,0.18)"),bs(s,t,e,n,200,!0,.08),Vn(s,t,e,"rgba(40,10,0,0.3)","rgba(0,0,0,0)","rgba(40,10,0,0.4)")}function Wb(s,t,e,n){let i=["#d8b48a","#b7794a","#f0dcc0","#c98d55","#e8c9a0","#9c6238","#e2bf94","#f4e7d2","#c08652","#a86b40"];s.fillStyle="#d9b58c",s.fillRect(0,0,t,e);let r=0,o=0;for(;r<e;){let d=8+n()*20;ro(s,t,r,5+n()*5,d,i[o%i.length],n,2+o%3),s.globalAlpha=.25;for(let f=0;f<12;f++){s.strokeStyle=n()>.5?"#fff3e0":"#7a4a28",s.lineWidth=1+n()*2;let m=n()*t,x=r+n()*d;s.beginPath(),s.moveTo(m,x),s.bezierCurveTo(m+14,x+(n()-.5)*8,m+26,x+(n()-.5)*8,m+40,x+(n()-.5)*5),s.stroke()}s.globalAlpha=1,r+=d,o++}let a=t*.62,c=e*.64,l=46,h=25,u=s.createRadialGradient(a,c,2,a,c,l);u.addColorStop(0,"#e0674a"),u.addColorStop(.45,"#c4472c"),u.addColorStop(.8,"#9d3320"),u.addColorStop(1,"rgba(160,80,50,0)"),s.save(),s.translate(a,c),s.scale(1,h/l),s.translate(-a,-c),s.fillStyle=u,s.beginPath(),s.arc(a,c,l,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(255,220,200,0.45)",s.lineWidth=3,s.beginPath(),s.arc(a,c,l*.78,0,Math.PI*2),s.stroke(),s.restore(),Vn(s,t,e,"rgba(60,30,0,0.35)","rgba(0,0,0,0)","rgba(50,25,0,0.4)")}function qb(s,t,e,n){let i=["#e9cf96","#d8b46e","#f4e3ba","#cfa65f","#efe0bd","#dcbf84"];s.fillStyle="#e2c489",s.fillRect(0,0,t,e);let r=0,o=0;for(;r<e;){let a=10+n()*18;ro(s,t,r,3+n()*3,a,i[o%i.length],n,2+o%2),r+=a,o++}Vn(s,t,e,"rgba(80,50,0,0.32)","rgba(0,0,0,0)","rgba(70,40,0,0.42)")}function Xb(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#5cc3d6"),i.addColorStop(.5,"#93e2ea"),i.addColorStop(1,"#49a9c0"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let r=0;r<9;r++)ro(s,t,r/9*e+n()*10,3,5+n()*6,r%2?"rgba(255,255,255,0.16)":"rgba(40,140,170,0.18)",n,2);for(let r=0;r<10;r++)He(s,n()*t,n()*e,26+n()*40,"rgba(220,255,255,0.16)",1,.6);Vn(s,t,e,"rgba(0,50,70,0.32)","rgba(0,0,0,0)","rgba(0,40,60,0.4)")}function Yb(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#162f8f"),i.addColorStop(.5,"#2a55d6"),i.addColorStop(1,"#122a80"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let c=0;c<12;c++)He(s,n()*t,n()*e,24+n()*44,"rgba(90,130,255,0.22)",1,.65);s.lineCap="round";for(let c=0;c<12;c++){let l=26+n()*(e-52),h=n()*t,u=30+n()*70;s.strokeStyle=`rgba(210,230,255,${.2+n()*.3})`,s.lineWidth=2+n()*3,s.beginPath(),s.moveTo(h,l),s.quadraticCurveTo(h+u*.5,l-5,h+u,l+2),s.stroke()}let r=t*.34,o=e*.58,a=s.createRadialGradient(r,o,2,r,o,30);a.addColorStop(0,"rgba(8,16,70,0.9)"),a.addColorStop(.7,"rgba(10,20,90,0.5)"),a.addColorStop(1,"rgba(10,20,90,0)"),s.save(),s.translate(r,o),s.scale(1,.6),s.translate(-r,-o),s.fillStyle=a,s.beginPath(),s.arc(r,o,30,0,Math.PI*2),s.fill(),s.restore(),Vn(s,t,e,"rgba(0,0,40,0.32)","rgba(0,0,0,0)","rgba(0,0,40,0.42)")}function $b(s,t,e,n){let i=s.createLinearGradient(0,0,0,e);i.addColorStop(0,"#b49a78"),i.addColorStop(.5,"#e0cba6"),i.addColorStop(1,"#a58a68"),s.fillStyle=i,s.fillRect(0,0,t,e);for(let c=0;c<20;c++)He(s,n()*t,n()*e,18+n()*40,n()>.5?"rgba(120,92,64,0.42)":"rgba(245,232,210,0.4)",1,.7);let r=t*.56,o=e*.6,a=34;s.fillStyle="rgba(248,238,220,0.92)",s.beginPath(),s.moveTo(r,o+a*1.15),s.bezierCurveTo(r-a*1.5,o+a*.1,r-a*.95,o-a*.85,r,o-a*.3),s.bezierCurveTo(r+a*.95,o-a*.85,r+a*1.5,o+a*.1,r,o+a*1.15),s.fill(),so(s,t,e,n,14,"rgba(90,66,44,0.35)","rgba(255,245,225,0.18)"),Vn(s,t,e,"rgba(60,40,10,0.3)","rgba(0,0,0,0)","rgba(60,40,10,0.4)")}var Zb={mercury:Ob,venus:Hb,earth:Vb,mars:Gb,jupiter:Wb,saturn:qb,uranus:Xb,neptune:Yb,pluto:$b};function Ef(s){let n=gn(512,256),i=n.getContext("2d"),r=Hn(Zi("planet-"+s.en));return Zb[s.type](i,512,256,r),n}function jb(s){let t=(s*137.508+205)%360,e=(t+140+s*53%70)%360,n=(t+42)%360;return{h0:t,h1:e,h2:n,c0:ei(t,82,56),c1:ei(e,78,60),c2:ei(n,92,70),dark:ei(t,48,11),deep:ei(e,55,14),accent:ei(e,92,68)}}var wf=["nebula","comet","exoplanet","asteroid","cryo","lava"];function Sf(s){return wf[(s-10)%wf.length]}function Tf(s){return(s*7+3)%11<3}function Jb(s,t,e,n,i){let r=s.createLinearGradient(0,0,t,e);r.addColorStop(0,i.dark),r.addColorStop(.5,i.deep),r.addColorStop(1,i.dark),s.fillStyle=r,s.fillRect(0,0,t,e);for(let o=0;o<9;o++){let a=[i.c0,i.c1,i.c2,"rgba(255,255,255,0.85)"][o%4];He(s,n()*t,n()*e,18+n()*46,a,.55+n()*.3,.7+n()*.5)}s.strokeStyle=i.c2,s.globalAlpha=.5,s.lineWidth=3;for(let o=0;o<4;o++){s.beginPath();let a=n()*t,c=n()*e;s.moveTo(a,c),s.bezierCurveTo(a+30,c+(n()-.5)*40,a+50,c+(n()-.5)*40,a+80,c+(n()-.5)*30),s.stroke()}s.globalAlpha=1,bs(s,t,e,n,70,!0,.55)}function Kb(s,t,e,n,i){let r=s.createLinearGradient(0,0,0,e);r.addColorStop(0,i.deep),r.addColorStop(.5,i.dark),r.addColorStop(1,i.deep),s.fillStyle=r,s.fillRect(0,0,t,e),bs(s,t,e,n,50,!0,.4);let o=-.5+n()*1,a=t*(.25+n()*.5),c=e*(.3+n()*.4);s.save(),s.translate(a,c),s.rotate(o);let l=s.createLinearGradient(-90,0,90,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.35,i.c0),l.addColorStop(.5,"#ffffff"),l.addColorStop(.62,i.c2),l.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=l,s.beginPath(),s.moveTo(-90,0),s.quadraticCurveTo(0,-16,90,0),s.quadraticCurveTo(0,16,-90,0),s.fill(),s.globalAlpha=.8,s.fillStyle="#ffffff",s.beginPath(),s.arc(8,0,7,0,Math.PI*2),s.fill(),s.restore(),He(s,a,c,30,i.c2,.6,1)}function Qb(s,t,e,n,i){s.fillStyle=i.dark,s.fillRect(0,0,t,e);let r=0,o=0;for(;r<e;){let a=8+n()*18,c=[i.c0,i.c1,i.c2,i.dark,i.deep][o%5];ro(s,t,r,4+n()*5,a,c,n,2+o%3),r+=a,o++}He(s,n()*t,e*(.35+n()*.3),28+n()*16,i.c2,.7,.6),He(s,n()*t,e*(.3+n()*.4),22,i.c1,.5,.5),Vn(s,t,e,"rgba(0,0,10,0.35)","rgba(0,0,0,0)","rgba(0,0,10,0.42)")}function tM(s,t,e,n,i){let r=s.createLinearGradient(0,0,0,e);r.addColorStop(0,"#5a5348"),r.addColorStop(.5,"#8b8172"),r.addColorStop(1,"#4d463c"),s.fillStyle=r,s.fillRect(0,0,t,e);for(let o=0;o<18;o++)He(s,n()*t,n()*e,14+n()*34,n()>.5?"rgba(40,36,30,0.45)":"rgba(190,180,165,0.28)",1,.75);so(s,t,e,n,40,"rgba(30,26,22,0.55)","rgba(230,220,205,0.2)"),s.strokeStyle=i.c0,s.lineWidth=2.4,s.globalAlpha=.85,s.lineCap="round";for(let o=0;o<3;o++){let a=n()*t,c=n()*e;s.beginPath(),s.moveTo(a,c);for(let l=0;l<6;l++)a+=(n()-.5)*46,c+=(n()-.4)*30,s.lineTo(a,c);s.stroke()}s.globalAlpha=1,bs(s,t,e,n,90,!0,.16)}function eM(s,t,e,n,i){let r=s.createLinearGradient(0,0,0,e);r.addColorStop(0,ei(i.h0,45,72)),r.addColorStop(.5,ei(i.h0,30,90)),r.addColorStop(1,ei(i.h1,40,62)),s.fillStyle=r,s.fillRect(0,0,t,e);for(let o=0;o<8;o++)He(s,n()*t,n()*e,22+n()*40,"rgba(255,255,255,0.4)",1,.7);s.lineCap="round";for(let o=0;o<14;o++){s.strokeStyle=n()>.5?ei(i.h1,70,45,.55):"rgba(255,255,255,0.75)",s.lineWidth=1.2+n()*2;let a=n()*t,c=n()*e;s.beginPath(),s.moveTo(a,c);for(let l=0;l<4;l++)a+=(n()-.5)*50,c+=(n()-.5)*26,s.lineTo(a,c);s.stroke()}Vn(s,t,e,"rgba(0,20,40,0.25)","rgba(0,0,0,0)","rgba(0,20,40,0.3)")}function nM(s,t,e,n,i){s.fillStyle="#141018",s.fillRect(0,0,t,e);for(let r=0;r<14;r++)He(s,n()*t,n()*e,14+n()*30,i.deep,.8,.8);for(let r=0;r<12;r++){let o=i.c2;s.strokeStyle=o,s.lineWidth=4.5,s.globalAlpha=.25,s.lineCap="round";let a=n()*t,c=n()*e,l=[[a,c]];for(let h=0;h<5;h++)a+=(n()-.5)*44,c+=(n()-.35)*24,l.push([a,c]);for(let h of[5,2.2]){s.lineWidth=h,s.globalAlpha=h===5?.3:.95,s.strokeStyle=h===5?i.c0:o,s.beginPath(),s.moveTo(l[0][0],l[0][1]);for(let u=1;u<l.length;u++)s.lineTo(l[u][0],l[u][1]);s.stroke()}}s.globalAlpha=1,He(s,n()*t,n()*e,30,i.c0,.45,.7)}var iM={nebula:Jb,comet:Kb,exoplanet:Qb,asteroid:tM,cryo:eM,lava:nM};function Af(s){let n=gn(256,128),i=n.getContext("2d"),r=Hn(Zi("marble-"+s)),o=jb(s);return iM[Sf(s)](i,256,128,r,o),{canvas:n,palette:o,style:Sf(s)}}function Cf(s,{gap:t=!0,opacity:e=.9}={}){let r=gn(128,4),o=r.getContext("2d");o.clearRect(0,0,128,4);let a=o.createLinearGradient(0,0,128,0);a.addColorStop(0,un(s,0)),a.addColorStop(.08,un(s,.75*e)),a.addColorStop(.42,un(s,e)),t&&(a.addColorStop(.58,un(s,.15)),a.addColorStop(.64,un(s,.04)),a.addColorStop(.7,un(s,.9*e))),a.addColorStop(.9,un(s,.55*e)),a.addColorStop(1,un(s,0)),o.fillStyle=a,o.fillRect(0,0,128,4);let c=new Je(r);return c.colorSpace=Ie,c}function un(s,t){let e=new Qt(s);return`rgba(${Math.round(e.r*255)},${Math.round(e.g*255)},${Math.round(e.b*255)},${t})`}function $a(s="rgba(255,255,255,1)",t="rgba(120,200,255,0.45)"){let n=gn(128,128),i=n.getContext("2d"),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,s),r.addColorStop(.25,t),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,128,128),new Je(n)}function Rf(){let t=gn(64,64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.2,"rgba(255,255,255,0.85)"),n.addColorStop(.5,"rgba(160,200,255,0.25)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new Je(t)}function If(s,t){let n=gn(256,256),i=n.getContext("2d");for(let o=0;o<6;o++){let a=256*(.25+Math.random()*.5),c=256*(.25+Math.random()*.5);He(i,a,c,256*(.25+Math.random()*.25),o%2?s:t,.5,.7+Math.random()*.4)}let r=i.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.6,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,0.9)"),i.globalCompositeOperation="destination-out",i.fillStyle=r,i.fillRect(0,0,256,256),i.globalCompositeOperation="source-over",new Je(n)}function Pf(s,t){let n=gn(128,128),i=n.getContext("2d");i.clearRect(0,0,128,128),i.beginPath(),i.arc(128/2,128/2,52,0,Math.PI*2),i.fillStyle="rgba(4,8,24,0.86)",i.fill(),i.lineWidth=7,i.strokeStyle=t,i.stroke(),i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.font=`800 ${s>99?46:s>9?56:66}px Pretendard, system-ui, -apple-system, "Segoe UI", sans-serif`,i.fillText(String(s),128/2,128/2+4);let r=new Je(n);return r.colorSpace=Ie,r}function Lf(){let e=gn(1024,512),n=e.getContext("2d"),i=Hn(424242),r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,"#4b3cb0"),r.addColorStop(.3,"#3a34a0"),r.addColorStop(.7,"#1d2a6e"),r.addColorStop(1,"#0b1038"),n.fillStyle=r,n.fillRect(0,0,1024,512);let o=["rgba(94,231,255,0.85)","rgba(255,95,210,0.75)","rgba(255,209,102,0.7)","rgba(167,139,250,0.8)","rgba(255,255,255,0.9)"];for(let c=0;c<9;c++){let l=o[c%o.length],h=c/9*1024;for(let u=-1;u<=1;u++){let d=h+u*1024,f=-20;for(n.strokeStyle=l,n.lineCap="round";f<532;){let m=70+i()*90,x=34+i()*26,g=(i()-.5)*26;n.globalAlpha=.1+i()*.3,n.lineWidth=1.2+i()*5,n.beginPath(),n.moveTo(d,f),n.bezierCurveTo(d+m*.45,f+g,d+m*.6,f+x-g,d+m,f+x),n.stroke(),d+=m,f+=x}}}n.globalAlpha=1,n.globalAlpha=1;for(let c=0;c<520;c++){let l=i()*1024,h=i()*512,u=.6+i()*1.8;n.fillStyle=i()>.7?"rgba(255,225,170,0.9)":"rgba(210,240,255,0.85)",n.beginPath(),n.arc(l,h,u,0,Math.PI*2),n.fill()}for(let c=0;c<6;c++){let l=c/6*512+20,h=n.createLinearGradient(0,l-14,0,l+14);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.5,"rgba(140,200,255,0.16)"),h.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=h,n.fillRect(0,l-14,1024,28)}let a=new Je(e);return a.colorSpace=Ie,a.wrapS=$n,a.wrapT=ui,a.anisotropy=4,a}function Nf(s){let n=gn(512,1024),i=n.getContext("2d"),r=Hn(9911),o=i.createLinearGradient(0,0,0,1024);o.addColorStop(0,"#060a22"),o.addColorStop(.5,"#0a1233"),o.addColorStop(1,"#070b26"),i.fillStyle=o,i.fillRect(0,0,512,1024);for(let c=0;c<16;c++)He(i,r()*512,r()*1024,60+r()*120,c%2?"rgba(70,60,190,0.22)":"rgba(30,120,170,0.18)",1,.8);i.strokeStyle="rgba(94,231,255,0.10)",i.lineWidth=2;for(let c=0;c<=512;c+=64)i.beginPath(),i.moveTo(c,0),i.lineTo(c,1024),i.stroke();for(let c=0;c<=1024;c+=64)i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.stroke();i.strokeStyle="rgba(255,209,102,0.12)",i.lineWidth=3;for(let c of[150,260,380])i.beginPath(),i.arc(512/2,1024*.62,c,0,Math.PI*2),i.stroke();bs(i,512,1024,r,380,!0,.5);let a=new Je(n);return a.colorSpace=Ie,a.anisotropy=4,a}function Df(s){let n=gn(128,128),i=n.getContext("2d");i.clearRect(0,0,128,128),i.lineWidth=16,i.lineCap="round",i.lineJoin="round";for(let o=0;o<2;o++){let a=24+o*64;i.strokeStyle=s,i.globalAlpha=o===0?.95:.55,i.beginPath(),i.moveTo(18,a),i.lineTo(128/2,a+34),i.lineTo(110,a),i.stroke()}i.globalAlpha=1;let r=new Je(n);return r.colorSpace=Ie,r.wrapS=$n,r.wrapT=$n,r}function Bf(s){let e=gn(256,256),n=e.getContext("2d"),i=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);i.addColorStop(0,un(s,.05)),i.addColorStop(.2,un(s,.22)),i.addColorStop(.55,un(s,.4)),i.addColorStop(.82,un(s,.26)),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i,n.fillRect(0,0,256,256),n.strokeStyle=un(s,.95);for(let[o,a]of[[.3,4],[.55,6],[.8,3]])n.lineWidth=a,n.beginPath(),n.arc(256/2,256/2,256*.5*o,0,Math.PI*2),n.stroke();n.lineWidth=2,n.globalAlpha=.5;for(let o=0;o<16;o++){let a=o/16*Math.PI*2;n.beginPath(),n.moveTo(256/2+Math.cos(a)*256*.28,256/2+Math.sin(a)*256*.28),n.lineTo(256/2+Math.cos(a)*256*.46,256/2+Math.sin(a)*256*.46),n.stroke()}n.globalAlpha=1;let r=new Je(e);return r.colorSpace=Ie,r}function Oh(s){let e=gn(256,256),n=e.getContext("2d"),i=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.18,un(s,.95)),i.addColorStop(.5,un(s,.45)),i.addColorStop(.85,un(s,.08)),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i,n.fillRect(0,0,256,256),n.strokeStyle="rgba(255,255,255,0.75)",n.lineWidth=5,n.lineCap="round";for(let o=0;o<3;o++){n.beginPath();for(let a=0;a<=40;a++){let c=a/40,l=10+c*112,h=o*2.094+c*3.6,u=256/2+Math.cos(h)*l,d=256/2+Math.sin(h)*l;a===0?n.moveTo(u,d):n.lineTo(u,d)}n.stroke()}let r=new Je(e);return r.colorSpace=Ie,r}function Ff(s){let n=gn(256,128),i=n.getContext("2d"),r=Hn(s*7919+17),o=i.createLinearGradient(0,0,0,128);o.addColorStop(0,"#6a6157"),o.addColorStop(.5,"#9a8f80"),o.addColorStop(1,"#584f46"),i.fillStyle=o,i.fillRect(0,0,256,128);for(let c=0;c<22;c++)He(i,r()*256,r()*128,12+r()*36,r()>.5?"rgba(40,34,28,0.5)":"rgba(210,196,176,0.3)",1,.8);so(i,256,128,r,46,"rgba(28,24,20,0.6)","rgba(230,220,200,0.22)"),bs(i,256,128,r,120,!0,.15);let a=new Je(n);return a.colorSpace=Ie,a}function Uf(){let t=gn(128,128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.3,"rgba(255,120,220,0.75)"),n.addColorStop(.75,"rgba(150,80,255,0.25)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let i=new Je(t);return i.colorSpace=Ie,i}function zf(){let t=gn(32,32),e=t.getContext("2d"),n=e.createRadialGradient(32/2,32/2,0,32/2,32/2,32/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.45,"rgba(255,255,255,0.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,32,32),new Je(t)}var br=.3,Hh=new Map;function ja(s){if(Hh.has(s))return Hh.get(s);let t;if(s<=9&&kh[s-1]){let e=kh[s-1];t={num:s,name:e.kr,en:e.en,canvas:Ef(e),style:e.type,glow:e.accent,isPlanet:!0,palette:{c0:e.accent,c1:e.accent,c2:"#ffffff",dark:"#0a1030",deep:"#101840",accent:e.accent,h0:e.hue,h1:e.hue,h2:e.hue},swatch:e.accent}}else{let{canvas:e,palette:n,style:i}=Af(s);t={num:s,name:zh(s),en:"Space Marble "+s,canvas:e,palette:n,style:i,glow:n.c1,isPlanet:!1,swatch:n.c1}}return t.ring=rM(s,t),Hh.set(s,t),t}function rM(s,t){return s===6?{inner:1.4,outer:2.38,tilt:26.7,opacity:.95,gap:!0,color:"#f6dc9a"}:s===7?{inner:1.62,outer:1.88,tilt:80,opacity:.85,gap:!1,color:"#9feef5"}:s>=10&&Tf(s)?{inner:1.5,outer:2.05,tilt:12+s*37%52,opacity:.88,gap:!1,color:t.palette.accent}:null}var Za=null;function oo(){return Za||(Za={geoHi:new Un(br,28,20),geoLo:new Un(br,18,12),glowTex:$a("rgba(255,255,255,0.95)","rgba(140,190,255,0.35)"),ringTexCache:new Map,ringGeoCache:new Map},Za)}function oM(s,t){let e=s.toFixed(3)+":"+t.toFixed(3),n=oo();if(n.ringGeoCache.has(e))return n.ringGeoCache.get(e);let i=new ma(s,t,56,1),r=i.attributes.position,o=i.attributes.uv;for(let a=0;a<r.count;a++){let c=Math.hypot(r.getX(a),r.getY(a));o.setXY(a,(c-s)/(t-s),.5)}return n.ringGeoCache.set(e,i),i}function kf(s,t){let e=oo(),n=s.color+":"+s.gap+":"+s.opacity,i=e.ringTexCache.get(n);i||(i=Cf(s.color,{gap:s.gap,opacity:s.opacity}),e.ringTexCache.set(n,i));let r=new Ve({map:i,transparent:!0,side:ze,depthWrite:!1,toneMapped:!1}),o=new ie(oM(s.inner,s.outer),r);o.rotation.x=Math.PI/2;let a=new on;return a.add(o),a.rotation.z=s.tilt*Math.PI/180,a.scale.setScalar(t),a}function Of(s,{low:t=!1}={}){let e=oo(),n=new Je(s.canvas);n.colorSpace=Ie,n.anisotropy=4,n.needsUpdate=!0;let i=new Ke({map:n,roughness:.46,metalness:.05,emissive:16777215,emissiveMap:n,emissiveIntensity:.52}),r=new on,o=new ie(t?e.geoLo:e.geoHi,i);r.add(o),s.ring&&r.add(kf(s.ring,br));let a=new Jn({map:e.glowTex,color:s.glow,transparent:!0,opacity:.32,blending:We,depthWrite:!1,depthTest:!0}),c=new yi(a);c.scale.setScalar(br*3.6),r.add(c);let l=Pf(s.num,s.glow),h=new Jn({map:l,transparent:!0,depthTest:!1,depthWrite:!1}),u=new yi(h);return u.scale.set(.42,.42,1),u.renderOrder=20,{body:r,badge:u,mat:i,halo:c,badgeMat:h,tex:n}}var _r=null;function Hf(s){if(!_r){let a=new ir({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});a.setSize(220,220,!1),a.setPixelRatio(1),a.outputColorSpace=Ie,a.toneMapping=Vr,a.toneMappingExposure=1.15;let c=new sr,l=new rn(26,1,.1,20);l.position.set(0,.15,4.4),l.lookAt(0,0,0);let h=new qi(16777215,2.6);h.position.set(2.5,2.2,4);let u=new qi(6737151,1.4);u.position.set(-3,-1,-2),c.add(new cr(8952268,.9),h,u),_r={renderer:a,scene:c,camera:l,holder:new on},_r.scene.add(_r.holder)}let{renderer:t,scene:e,holder:n}=_r;n.clear();let i=new Je(s.canvas);i.colorSpace=Ie;let r=new Ke({map:i,roughness:.42,metalness:.05,emissive:16777215,emissiveMap:i,emissiveIntensity:.3}),o=new ie(new Un(1,48,32),r);return o.rotation.y=-.55,o.rotation.x=.12,n.add(o),s.ring&&n.add(kf(s.ring,1)),t.render(e,_r.camera),t.domElement.toDataURL("image/png")}var Ja=s=>new Fn(s[0],s[1],s[2],s[3]);function Vf(s,t,e){let n=new on;s.add(n);let i=[],r=[],o={},a=new Map,c=[],l=$a("rgba(255,255,255,0.95)","rgba(255,255,255,0.4)"),h=(E,_,v=.55)=>{let R=E+v;o[R]||(o[R]=new Jn({map:l,color:E,transparent:!0,opacity:v,blending:We,depthWrite:!1}));let z=new yi(o[R]);return z.scale.setScalar(_),z},u=(E,_=.75)=>new kr({color:E,transparent:!0,opacity:_,toneMapped:!1}),d=(E,_=.7,v=.25)=>new Ke({color:new Qt("#060d24").lerp(new Qt(E),.1),emissive:new Qt(E),emissiveIntensity:v,roughness:.42,metalness:.35,transparent:_<1,opacity:_}),f=E=>e&&e.bodies.find(_=>_.userData&&_.userData.solid===E)||null,m=(E,_,v,R)=>{let z=new da(new pa(_),u(v,R));E.add(z)},x={rimWalls:null},g=Lf(),p=Nf(),y=Uf(),w={},b={},I={},A={};for(let E of t.solids){let _=E.style||{},v=_.kind||"panel";if(v==="hidden")continue;let R=new on,z=E.pos||[0,0,0];R.position.set(z[0],z[1],z[2]),E.quat&&R.quaternion.copy(Ja(E.quat)),R.userData.gimmick=v,n.add(R);let N=(_.kind==="spinner"||_.kind==="bumper"||_.kind==="peg",R);(E.shapePos||E.shapeQuat)&&(N=new on,E.shapePos&&N.position.set(E.shapePos[0],E.shapePos[1],E.shapePos[2]),E.shapeQuat&&N.quaternion.copy(Ja(E.shapeQuat)),R.add(N));let O=E.motion?f(E):null;switch(E.motion&&O&&i.push({holder:R,body:O}),v){case"funnelShell":{let C=[];for(let at=0;at<=44;at++){let rt=at/44,wt=_.throatR+(_.rimR-_.throatR)*rt,G=_.throatY+(_.rimY-_.throatY)*Math.pow(rt,_.exp);C.push(new re(wt,G))}let F=new fa(C,96),X=new Ke({map:g,emissiveMap:g,emissive:16777215,emissiveIntensity:.6,roughness:.5,metalness:.25,side:ze}),K=new ie(F,X);N.add(K);for(let at of[.34,.58,.82]){let rt=_.throatR+(_.rimR-_.throatR)*at,wt=_.throatY+(_.rimY-_.throatY)*Math.pow(at,_.exp)+.05,G=new zn(rt,.035,8,96),ht=new ie(G,new Ve({color:at>.7?"#5ee7ff":"#ff7ad9",transparent:!0,opacity:.55,toneMapped:!1}));ht.rotation.x=Math.PI/2,ht.position.y=wt,N.add(ht)}r.push({tex:g,ax:.03,ay:0});break}case"rimWall":{let C=_.cx??0,U=_.cz??0,F=`${C},${U}`;if(x.rimWalls||(x.rimWalls={}),!x.rimWalls[F]){let X=_.radius??Math.hypot(E.pos[0],E.pos[2])+E.half[2],K=new or(X,X,E.half[1]*2,72,1,!0),at=new Ke({color:"#3fc9ff",emissive:"#1a7fa8",emissiveIntensity:.55,transparent:!0,opacity:.075,roughness:.15,metalness:.1,side:ze,depthWrite:!1}),rt=new ie(K,at);rt.position.set(C,E.pos[1],U),n.add(rt),x.rimWalls[F]=rt}break}case"rimRing":case"throatRing":{let C=new zn(_.radius,_.tube,10,120),U=new Ve({color:_.color,toneMapped:!1}),F=new ie(C,U);F.rotation.x=Math.PI/2,N.add(F);let X=h(_.color,_.radius*2.6,.18);N.add(X);break}case"throatGlow":case"disc":{let C=new Or(_.radius||1,48),U=new Ve({map:y,transparent:!0,opacity:.9,blending:We,depthWrite:!1,toneMapped:!1,side:ze}),F=new ie(C,U);F.rotation.x=-Math.PI/2,N.add(F),r.push({tex:y,rotate:.8,mesh:F});break}case"portal":{let C=_.radius||.8,U=_.color||"#5ee7ff",F=new ie(new zn(C,C*.12,12,64),new Ve({color:U,toneMapped:!1}));N.add(F),E.quat||(R.rotation.x=-Math.PI/2),b[U]||(b[U]=Oh(U));let X=new ie(new xi(C*2.7,C*2.7),new Ve({map:b[U],transparent:!0,blending:We,depthWrite:!1,toneMapped:!1,side:ze}));X.position.z-=.02,N.add(X),r.push({rotate:1.6,mesh:X});let K=h(U,C*7,.5);K.position.z+=.1,N.add(K);let at=h(U,C*9,.22);at.scale.set(C*3.2,C*12,1),at.position.z+=.05,N.add(at);break}case"gravityField":{let C=_.radius||1.6,U=_.color||(_.polarity==="attract"?"#a78bfa":"#4dffd2");A[U]||(A[U]=Bf(U));let F=new Ve({map:A[U],transparent:!0,opacity:.62,blending:We,depthWrite:!1,toneMapped:!1,side:ze}),X=new ie(new Or(C,48),F);N.add(X);let K=new Ve({color:U,transparent:!0,opacity:.07,blending:We,depthWrite:!1,toneMapped:!1,side:ze}),at=new ie(new Un(C*.9,20,14),K);at.scale.set(1,1,.45),N.add(at);let rt=[];for(let G=0;G<3;G++){let ht=new Ve({color:U,transparent:!0,opacity:.8,blending:We,depthWrite:!1,toneMapped:!1,side:ze}),yt=new ie(new zn(1,.022,8,64),ht);N.add(yt),rt.push(yt)}let wt=h(U,C*2.2,.32);wt.position.z+=.05,N.add(wt),r.push({kind:"field",rings:rt,disc:X,halo:at,sprite:wt,R:C,polarity:_.polarity,phase:_.phase||0});break}case"wormhole":{let C=_.radius||.5,U=_.color||"#ff5fd2",F=new Ve({color:U,toneMapped:!1}),X=new ie(new zn(C,C*.17,12,48),F);N.add(X);let K=new Ve({color:"#ffffff",transparent:!0,opacity:.55,blending:We,depthWrite:!1,toneMapped:!1}),at=new ie(new zn(C*.62,C*.06,8,40),K);at.position.z+=.02,N.add(at),b[U]||(b[U]=Oh(U));let rt=new Ve({map:b[U],transparent:!0,opacity:.98,blending:We,depthWrite:!1,toneMapped:!1,side:ze}),wt=new ie(new xi(C*3,C*3),rt);wt.position.z-=.02,N.add(wt),r.push({rotate:_.role==="entry"?2.4:-2.4,mesh:wt}),r.push({kind:"wormPulse",ring:X,ring2:at,phase:_.phase||0,R:C});let G=h(U,C*7.5,.5);G.position.z+=.06,N.add(G);let ht=h(U,C*9,.2);ht.scale.set(C*3.4,C*11,1),ht.position.z+=.04,N.add(ht);break}case"bladeSpinner":{let C=_.color||"#ffd166",U=new Ke({color:C,emissive:C,emissiveIntensity:1.1,roughness:.3,metalness:.25,toneMapped:!1});for(let K of E.shapes||[]){let at=new on;K.shapePos&&at.position.set(K.shapePos[0],K.shapePos[1],K.shapePos[2]),K.shapeQuat&&at.quaternion.copy(Ja(K.shapeQuat));let rt=new ln(K.half[0]*2,K.half[1]*2,K.half[2]*2);at.add(new ie(rt,U)),m(at,rt,"#ffffff",.8),N.add(at)}let F=new ie(new Un(.16,14,10),new Ke({color:"#ffffff",emissive:C,emissiveIntensity:1.2,toneMapped:!1}));N.add(F);let X=h(C,Math.max(.9,(_.half||.7)*3.2),.34);N.add(X);break}case"sweeper":{let C=_.color||"#ff9de2",U=new ln(E.half[0]*2,E.half[1]*2,E.half[2]*2),F=new Ke({color:new Qt("#0a1230").lerp(new Qt(C),.4),emissive:new Qt(C),emissiveIntensity:.7,roughness:.35,metalness:.4});N.add(new ie(U,F)),m(N,U,C,.95);let X=h(C,Math.max(E.half[0],E.half[2])*3.4,.36);N.add(X);break}case"bumperDisc":{let C=_.color||"#ffd166",U=_.r||.4,F=_.h||.44,X=new or(U*.9,U,F,24),K=new Ke({color:C,emissive:C,emissiveIntensity:.85,roughness:.28,metalness:.25,toneMapped:!1}),at=new ie(X,K);N.add(at);let rt=new ie(new zn(U*.94,.055,8,40),new Ve({color:"#ffffff",transparent:!0,opacity:.85,toneMapped:!1}));rt.rotation.x=Math.PI/2,rt.position.y=F/2-.02,N.add(rt);let wt=h(C,U*4.8,.55);N.add(wt),r.push({pulse:!0,sprite:wt,base:U*4.8,phase:z[0]+z[2]});let G=f(E);G&&a.set(G.id,{sprite:wt,base:U*4.8,t:0});break}case"board":{let C=new ln(E.half[0]*2,E.half[1]*2,E.half[2]*2),U=new Ke({map:p,emissiveMap:p,emissive:16777215,emissiveIntensity:.35,roughness:.55,metalness:.3,color:10466534});N.add(new ie(C,U)),m(N,C,"#5ee7ff",.6);break}case"rail":case"funnelWall":{let C=new ln(E.half[0]*2,E.half[1]*2,E.half[2]*2),U=_.color||"#5ee7ff";N.add(new ie(C,d(U,.2,.3))),m(N,C,U,.62);break}case"ramp":{let C=new ln(E.half[0]*2,E.half[1]*2,E.half[2]*2),U=_.color||"#5ee7ff";N.add(new ie(C,d(U,.9,.16))),m(N,C,U,.95);break}case"glassWall":{let C=new ln(E.half[0]*2,E.half[1]*2,E.half[2]*2),U=new Ke({color:"#3fc9ff",emissive:"#175e86",emissiveIntensity:.5,transparent:!0,opacity:.055,roughness:.1,metalness:0,side:ze,depthWrite:!1});N.add(new ie(C,U));break}case"island":{let C=new ln(E.half[0]*2,E.half[1]*2,E.half[2]*2),U=_.color||"#a78bfa";N.add(new ie(C,d(U,.85,.4))),m(N,C,U,.95);break}case"peg":{let C=new or(_.half?.1:(_.r||.3)*.8,_.r||.3,_.h||1,18),U=_.color||"#5ee7ff",F=new Ke({color:U,emissive:U,emissiveIntensity:1,roughness:.3,metalness:.2,toneMapped:!1}),X=new ie(C,F);X.rotation.z=0,N.add(X);let K=h(U,(_.r||.3)*5,.3);K.position.y=.2,N.add(K);break}case"bumper":{let C=new Un(_.r||.4,22,16),U=_.color||"#ff5fd2",F=new Ke({color:U,emissive:U,emissiveIntensity:.72,roughness:.3,metalness:.2});N.add(new ie(C,F));let X=h(U,(_.r||.4)*4.6,.6);N.add(X),r.push({pulse:!0,sprite:X,base:(_.r||.4)*4.6,phase:(z[0]||0)+(z[2]||0)});let K=f(E);K&&a.set(K.id,{sprite:X,base:(_.r||.4)*4.6,t:0});break}case"asteroid":{let C=_.seed||1;I[C]||(I[C]=Ff(C));let U=new Un(_.r||.7,26,18),F=new Ke({map:I[C],roughness:.85,metalness:.1,emissive:3351108,emissiveIntensity:.35});N.add(new ie(U,F));let X=h("#a78bfa",(_.r||.7)*3,.22);N.add(X);let K=f(E);K&&a.set(K.id,{sprite:X,base:(_.r||.7)*3,t:0});break}case"spinner":{let C=new ln(E.half[0]*2,E.half[1]*2,E.half[2]*2),U=_.color||"#ffd166",F=new Ke({color:U,emissive:U,emissiveIntensity:1.15,roughness:.3,metalness:.25,toneMapped:!1});N.add(new ie(C,F)),m(N,C,"#ffffff",.85);let X=h(U,Math.max(.9,(_.length||1.6)*.9),.32);N.add(X);break}case"boostPad":case"boostStrip":{let C=_.color||"#5ee7ff";w[C]||(w[C]=Df(C));let U=w[C].clone();U.needsUpdate=!0,U.wrapS=$n,U.wrapT=$n,U.repeat.set(Math.max(1,Math.round((_.w||2)/.9)),Math.max(1,Math.round((_.len||1)/.9)));let F=new xi(_.w||1,_.len||1),X=new Ve({map:U,transparent:!0,opacity:.85,blending:We,depthWrite:!1,toneMapped:!1,side:ze}),K=new ie(F,X);N.add(K),r.push({tex:U,ay:-1.6});let at=new ie(new xi((_.w||1)*1.05,(_.len||1)*1.05),new Ve({color:C,transparent:!0,opacity:.16,blending:We,depthWrite:!1,toneMapped:!1,side:ze}));at.position.z-=.012,N.add(at);break}case"railEdge":{let C=new ln(E.half[0]*2,E.half[1]*2,E.half[2]*2),U=new Ve({color:_.color||"#5ee7ff",toneMapped:!1,transparent:!0,opacity:.95});N.add(new ie(C,U));break}default:if(E.half){let C=new ln(E.half[0]*2,E.half[1]*2,E.half[2]*2);N.add(new ie(C,d("#5ee7ff",.6,.3))),m(N,C,"#5ee7ff",.6)}}}let L=new Fn;return{root:n,update(E,_){for(let v of i)v.holder.position.set(v.body.position.x,v.body.position.y,v.body.position.z),v.holder.quaternion.set(v.body.quaternion.x,v.body.quaternion.y,v.body.quaternion.z,v.body.quaternion.w);for(let v of r){if(v.kind==="field"){for(let z=0;z<v.rings.length;z++){let D=((_*.42+z/v.rings.length+v.phase*.11)%1+1)%1,N=v.polarity==="attract"?1.05-D*.85:.2+D*.85;v.rings[z].scale.setScalar(Math.max(.05,v.R*N)),v.rings[z].material.opacity=.85*Math.sin(D*Math.PI)}v.disc.material.opacity=.52+.14*Math.sin(_*2.4+v.phase),v.disc.rotation.z+=E*(v.polarity==="attract"?.55:-.55),v.halo.material.opacity=.05+.04*Math.sin(_*2+v.phase);let R=v.R*2.2*(1+.14*Math.sin(_*3.1+v.phase));v.sprite.scale.setScalar(R);continue}if(v.kind==="wormPulse"){let R=1+.1*Math.sin(_*4.2+v.phase);v.ring.scale.setScalar(R),v.ring2.scale.setScalar(2-R);continue}if(v.tex&&(v.ax&&(v.tex.offset.x=(v.tex.offset.x+v.ax*E)%1),v.ay&&(v.tex.offset.y=(v.tex.offset.y+v.ay*E)%1)),v.rotate&&v.mesh&&(v.mesh.rotation.z-=v.rotate*E),v.pulse&&v.sprite){let R=v.base*(1+.16*Math.sin(_*4.2+v.phase));v.sprite.scale.setScalar(R)}}for(let v of a.values())v.t>0&&(v.t=Math.max(0,v.t-E*3.6),v.sprite.scale.setScalar(v.base*(1+.9*v.t)));for(let v=c.length-1;v>=0;v--){let R=c[v];if(R.life-=E,R.life<=0){n.remove(R.mesh),R.mesh.geometry.dispose(),R.mat.dispose(),c.splice(v,1);continue}let z=1-R.life/R.maxLife;R.mesh.scale.setScalar(R.from+(R.to-R.from)*z),R.mat.opacity=.95*(1-z)*(1-z)}},flash(E){let _=a.get(E);_&&(_.t=1)},warpPulse(E){let _=[[E.entry,E.entryQuat,E.entryColor],[E.exit,E.exitQuat,E.exitColor]];for(let[v,R,z]of _){let D=new Ve({color:z||"#5ee7ff",transparent:!0,opacity:.95,blending:We,depthWrite:!1,toneMapped:!1,side:ze}),N=new ie(new zn(1,.075,8,44),D);N.position.set(v[0],v[1],v[2]),R?N.quaternion.copy(Ja(R)):N.quaternion.copy(L),N.scale.setScalar(.4),n.add(N),c.push({mesh:N,mat:D,life:.55,maxLife:.55,from:.4,to:2.3})}},dispose(){s.remove(n),n.traverse(E=>{if(E.geometry&&E.geometry.dispose(),E.material){let _=Array.isArray(E.material)?E.material:[E.material];for(let v of _)v.map&&v.map.dispose(),v.emissiveMap&&v.emissiveMap!==v.map&&v.emissiveMap.dispose(),v.dispose()}});for(let E of c)n.remove(E.mesh),E.mesh.geometry.dispose(),E.mat.dispose();c.length=0,l.dispose(),g.dispose(),p.dispose(),y.dispose();for(let E of Object.values(w))E.dispose();for(let E of Object.values(b))E.dispose();for(let E of Object.values(I))E.dispose();for(let E of Object.values(A))E.dispose()}}}function Gf(s){let t=new ir({canvas:s,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setClearColor(0,0),t.outputColorSpace=Ie,t.toneMapping=Vr,t.toneMappingExposure=1.12;let e=!1;try{let p=t.getContext(),y=p.getExtension("WEBGL_debug_renderer_info"),w=y?String(p.getParameter(y.UNMASKED_RENDERER_WEBGL)):"";e=/swiftshader|llvmpipe|software|basic render/i.test(w)}catch{e=!1}let n=new sr;n.fog=new ca(329752,.0085);let i=new rn(42,1,.1,400);i.position.set(0,0,24),n.add(new cr(5599408,.55));let r=new xa(10475775,1773888,.85);n.add(r);let o=new qi(16777215,2.1);o.position.set(6,10,14),n.add(o);let a=new qi(8023039,.7);a.position.set(-7,-4,-6),n.add(a);let c=Rf(),l=[],h=["#ffffff","#d6ecff","#ffe2b0","#ffc2ee","#a9d4ff","#b8ffe6"],u=1234567,d=()=>(u=u*1103515245+12345&2147483647,u/2147483647);[{n:950,size:.55,r0:85,op:.95},{n:420,size:1.05,r0:95,op:.85},{n:120,size:2.1,r0:105,op:.9}].forEach((p,y)=>{let w=new Float32Array(p.n*3),b=new Float32Array(p.n*3),I=new Qt;for(let _=0;_<p.n;_++){let v=d()*2-1,R=d()*Math.PI*2,z=Math.sqrt(1-v*v),D=p.r0+d()*30;w[_*3]=Math.cos(R)*z*D,w[_*3+1]=v*D*.85,w[_*3+2]=Math.sin(R)*z*D-30,I.set(h[Math.floor(d()*h.length)]);let N=.55+d()*.45;b[_*3]=I.r*N,b[_*3+1]=I.g*N,b[_*3+2]=I.b*N}let A=new qe;A.setAttribute("position",new $e(w,3)),A.setAttribute("color",new $e(b,3));let L=new us({size:p.size,map:c,vertexColors:!0,transparent:!0,opacity:p.op,depthWrite:!1,blending:We,sizeAttenuation:!0,toneMapped:!1,fog:!1}),E=new rr(A,L);E.frustumCulled=!1,n.add(E),l.push({pts:E,mat:L,base:p.op,speed:.006+y*.005,phase:y*1.7})});let m=new on,x=[{c1:"rgba(120,80,255,0.55)",c2:"rgba(40,140,255,0.45)",pos:[-48,26,-70],scale:120,op:.55},{c1:"rgba(255,80,190,0.5)",c2:"rgba(90,60,255,0.4)",pos:[55,-18,-75],scale:110,op:.45},{c1:"rgba(60,220,255,0.45)",c2:"rgba(40,90,255,0.4)",pos:[10,40,-90],scale:130,op:.4},{c1:"rgba(255,170,80,0.4)",c2:"rgba(255,90,180,0.35)",pos:[-30,-35,-80],scale:95,op:.35}];for(let p of x){let y=new Jn({map:If(p.c1,p.c2),transparent:!0,opacity:p.op,depthWrite:!1,blending:We,toneMapped:!1,fog:!1}),w=new yi(y);w.position.set(...p.pos),w.scale.setScalar(p.scale),m.add(w)}n.add(m);let g=new Vh(i,s);return{renderer:t,scene:n,camera:i,rig:g,starLayers:l,nebula:m,soft:e,key:o}}var Vh=class{constructor(t,e){this.camera=t,this.dom=e,this.mode="top",this.course=null,this.fitDist=22,this.zoom=1,this.userAz=0,this.userEl=0,this.baseAz=.4,this.baseEl=.22,this.insets={top:0,bottom:0},this.width=1,this.height=1,this.drag=null,this.lastDragAt=-10,this.time=0,this.curPos=new Y(0,0,24),this.curTarget=new Y(0,0,0),this.followCur=new Y,this.followTargetCur=new Y,this.followInit=!1,this.leader=null,this._bind()}_bind(){let t=this.dom;t.addEventListener("pointerdown",n=>{if(this.mode==="orbit"){this.drag={id:n.pointerId,x:n.clientX,y:n.clientY};try{t.setPointerCapture(n.pointerId)}catch{}}}),t.addEventListener("pointermove",n=>{if(!this.drag||n.pointerId!==this.drag.id)return;let i=n.clientX-this.drag.x,r=n.clientY-this.drag.y;this.drag.x=n.clientX,this.drag.y=n.clientY,this.userAz-=i*.006,this.userEl=Math.max(-.35-this.baseEl,Math.min(1.25-this.baseEl,this.userEl+r*.004)),this.lastDragAt=this.time});let e=n=>{this.drag&&n.pointerId===this.drag.id&&(this.drag=null,this.lastDragAt=this.time)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("wheel",n=>{this.mode!=="follow"&&(n.preventDefault(),this.zoom=Math.max(.62,Math.min(1.45,this.zoom*(1+Math.sign(n.deltaY)*.07))))},{passive:!1})}setViewport(t,e,n){this.width=t,this.height=e,n&&(this.insets=n),this.camera.aspect=t/e,this.camera.fov=t/e<.7?52:42,this.camera.updateProjectionMatrix(),this.updateFit()}setCourse(t){this.course=t;let e=t.camera?.orbit||{};this.baseAz=e.azimuth??.4,this.baseEl=e.elevation??.2,this.userAz=0,this.userEl=0,this.zoom=1,this.followInit=!1,this.updateFit()}setMode(t){this.mode=t,this.followInit=!1,this.drag=null}updateFit(){if(!this.course)return;let t=this.course.view,e=this.camera.fov*Math.PI/180,n=this.camera.aspect,i=Math.max(.35,(this.height-this.insets.top-this.insets.bottom)/this.height),r=t.fitH/2/(Math.tan(e/2)*i),o=t.fitW/2/(Math.tan(e/2)*n);this.fitDist=Math.max(r,o)*1.05}setLeader(t){this.leader=t}update(t){if(this.time+=t,!this.course)return;let e=this.camera,n=new Y(...this.course.view.center),i=e.fov*Math.PI/180,r=2*Math.tan(i/2)*this.fitDist,o=(this.insets.bottom-this.insets.top)/2/this.height*r;if(this.mode==="follow"&&this.leader&&this.follow){let h=this.follow;if(!this.followInit)this.followCur.copy(h.pos),this.followTargetCur.copy(h.target),this.followInit=!0;else{let u=1-Math.exp(-4.2*t);this.followCur.lerp(h.pos,u),this.followTargetCur.lerp(h.target,u)}e.position.copy(this.followCur),e.lookAt(this.followTargetCur),this.curPos.copy(this.followCur),this.curTarget.copy(this.followTargetCur);return}let a=new Y,c=new Y;if(this.mode==="orbit"){!this.drag&&this.time-this.lastDragAt>2.5&&(this.userAz+=t*.06);let h=this.baseAz+this.userAz,u=Math.max(-.35,Math.min(1.35,this.baseEl+this.userEl));a.copy(n),a.y+=o*.6;let d=this.fitDist*this.zoom*.98;c.set(a.x+Math.sin(h)*Math.cos(u)*d,a.y+Math.sin(u)*d,a.z+Math.cos(h)*Math.cos(u)*d)}else{a.copy(n),a.y+=o;let h=this.fitDist*this.zoom,u=this.course.view.tilt??.3;c.set(a.x,a.y+Math.sin(u)*h,a.z+Math.cos(u)*h)}let l=this.followInit===!1&&this._snapNeeded?1:1-Math.exp(-9*t);this.curPos.lerp(c,l),this.curTarget.lerp(a,l),this._snapNeeded&&(this.curPos.copy(c),this.curTarget.copy(a),this._snapNeeded=!1),e.position.copy(this.curPos),e.lookAt(this.curTarget)}snap(){this._snapNeeded=!0,this.followInit=!1}snapFollow(){this.followInit=!1}};var Gn=520,aM=new Qt,Ka=class{constructor(t){this.pos=new Float32Array(Gn*3),this.col=new Float32Array(Gn*3),this.vel=new Float32Array(Gn*3),this.life=new Float32Array(Gn),this.maxLife=new Float32Array(Gn),this.grav=new Float32Array(Gn),this.drag=new Float32Array(Gn),this.cursor=0,this.alive=0;let e=new qe;e.setAttribute("position",new $e(this.pos,3)),e.setAttribute("color",new $e(this.col,3)),this.geo=e;let n=new us({size:.26,map:zf(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:We,sizeAttenuation:!0,opacity:.95,toneMapped:!1});this.points=new rr(e,n),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points);for(let i=0;i<Gn;i++)this.pos[i*3+1]=-999}spawn(t,e,n,i,r,o,a,c,l=9,h=.6){let u=this.cursor;this.cursor=(this.cursor+1)%Gn,this.pos[u*3]=t,this.pos[u*3+1]=e,this.pos[u*3+2]=n,this.vel[u*3]=i,this.vel[u*3+1]=r,this.vel[u*3+2]=o;let d=aM.set(a);this.col[u*3]=d.r,this.col[u*3+1]=d.g,this.col[u*3+2]=d.b,this.life[u]=c,this.maxLife[u]=c,this.grav[u]=l,this.drag[u]=h}burst(t,{count:e=160,colors:n=["#5ee7ff","#ffd166","#ff5fd2","#a78bfa","#8affc1","#ffffff"],speed:i=9,up:r=1,life:o=1.7,depth:a=.6}={}){for(let c=0;c<e;c++){let l=Math.random()*Math.PI*2,h=(Math.random()-.25)*1.6,u=i*(.35+Math.random()*.85),d=Math.cos(l)*Math.cos(h)*u,f=Math.sin(l)*Math.cos(h)*u*a,m=Math.abs(Math.sin(h))*u*r+Math.random()*2.5,x=n[Math.floor(Math.random()*n.length)];this.spawn(t[0]+(Math.random()-.5)*.5,t[1]+Math.random()*.4,t[2]+(Math.random()-.5)*.5,d,m,f,x,o*(.6+Math.random()*.7),7.5,.9)}}spark(t,e,n=5,i=3.4){for(let r=0;r<n;r++){let o=Math.random()*Math.PI*2,a=Math.random()*Math.PI-Math.PI/2,c=i*(.4+Math.random()*.8);this.spawn(t[0],t[1],t[2],Math.cos(o)*Math.cos(a)*c,Math.sin(a)*c+.8,Math.sin(o)*Math.cos(a)*c,e,.38+Math.random()*.3,3.5,1.6)}}update(t){let{pos:e,vel:n,life:i,grav:r,drag:o}=this,a=0;for(let c=0;c<Gn;c++){if(i[c]<=0)continue;if(i[c]-=t,i[c]<=0){e[c*3+1]=-999;continue}a++;let l=Math.max(0,1-o[c]*t);n[c*3]*=l,n[c*3+2]*=l,n[c*3+1]=(n[c*3+1]-r[c]*t)*l,e[c*3]+=n[c*3]*t,e[c*3+1]+=n[c*3+1]*t,e[c*3+2]+=n[c*3+2]*t}this.alive=a,this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.points.visible=a>0}clear(){for(let t=0;t<Gn;t++)this.life[t]=0,this.pos[t*3+1]=-999;this.geo.attributes.position.needsUpdate=!0,this.points.visible=!1}};var Qa=class{constructor(){this.ctx=null,this.enabled=!0,this.master=null,this.lastBlip=0,this.lastWarp=0,this.blipsInWindow=0,this.windowStart=0}ensure(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return null;try{this.ctx=new t}catch{return null}this.master=this.ctx.createGain(),this.master.gain.value=.5,this.master.connect(this.ctx.destination)}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setEnabled(t){this.enabled=t,this.master&&(this.master.gain.value=t?.5:0)}_tone({freq:t=440,type:e="sine",dur:n=.12,gain:i=.08,slideTo:r=null,delay:o=0,attack:a=.005}){if(!this.enabled)return;let c=this.ensure();if(!c)return;let l=c.currentTime+o,h=c.createOscillator(),u=c.createGain();h.type=e,h.frequency.setValueAtTime(t,l),r&&h.frequency.exponentialRampToValueAtTime(Math.max(30,r),l+n),u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(i,l+a),u.gain.exponentialRampToValueAtTime(1e-4,l+n),h.connect(u),u.connect(this.master),h.start(l),h.stop(l+n+.03)}_noise({dur:t=.25,gain:e=.05,from:n=800,to:i=2600}){if(!this.enabled)return;let r=this.ensure();if(!r)return;let o=Math.floor(r.sampleRate*t),a=r.createBuffer(1,o,r.sampleRate),c=a.getChannelData(0);for(let d=0;d<o;d++)c[d]=(Math.random()*2-1)*(1-d/o);let l=r.createBufferSource();l.buffer=a;let h=r.createBiquadFilter();h.type="bandpass",h.Q.value=1.2,h.frequency.setValueAtTime(n,r.currentTime),h.frequency.exponentialRampToValueAtTime(i,r.currentTime+t);let u=r.createGain();u.gain.value=e,l.connect(h),h.connect(u),u.connect(this.master),l.start()}blip(t,e=2,n=0){if(!this.enabled)return;let i=performance.now();if(i-this.lastBlip<38||(i-this.windowStart>500&&(this.windowStart=i,this.blipsInWindow=0),this.blipsInWindow>9))return;this.lastBlip=i,this.blipsInWindow++;let r=1+(n*37%11-5)*.035,o=Math.min(1,e/7),c=({bumper:620,bumperDisc:900,sweeper:430,peg:760,spinner:520,asteroid:300,surface:240,ramp:250,board:230,rail:340,funnelWall:380,island:480,rimWall:320,solid:260,hidden:240}[t]||260)*r;t==="bumper"||t==="bumperDisc"||t==="sweeper"||t==="peg"||t==="spinner"||t==="asteroid"||t==="island"?this._tone({freq:c,slideTo:c*(t==="bumperDisc"?1.6:1.45),type:"triangle",dur:t==="bumperDisc"?.14:.11,gain:.05+o*.07}):this._tone({freq:c,slideTo:c*.82,type:"sine",dur:.07,gain:.025+o*.04})}boost(){this.enabled&&this._noise({dur:.22,gain:.035,from:600,to:3200})}warp(){if(!this.enabled)return;let t=performance.now();t-this.lastWarp<55||(this.lastWarp=t,this._noise({dur:.34,gain:.055,from:3e3,to:420}),this._tone({freq:1240,slideTo:210,type:"sine",dur:.3,gain:.085}),this._tone({freq:1860,slideTo:540,type:"triangle",dur:.17,gain:.035,delay:.02}))}count(t){this._tone({freq:t<=0?880:440+(3-t)*60,type:"triangle",dur:.16,gain:.09}),t<=0&&this._tone({freq:1320,type:"sine",dur:.3,gain:.06,delay:.02})}finish(t){this.enabled&&(t<=3?(t===1?[784,988,1175,1568]:[660,880,1100]).forEach((n,i)=>this._tone({freq:n,type:"triangle",dur:.22,gain:.075,delay:i*.07})):this._tone({freq:520,slideTo:660,type:"sine",dur:.14,gain:.05}))}fanfare(){if(!this.enabled)return;[523.25,659.25,783.99,1046.5,1318.5,1568].forEach((e,n)=>{this._tone({freq:e,type:"triangle",dur:.5,gain:.085,delay:n*.1}),this._tone({freq:e*2,type:"sine",dur:.4,gain:.03,delay:n*.1+.01})});for(let e=0;e<6;e++)this._tone({freq:2093+e*260,type:"sine",dur:.3,gain:.03,delay:.62+e*.045})}click(){this._tone({freq:700,slideTo:980,type:"triangle",dur:.06,gain:.045})}};var Dt=s=>document.getElementById(s),Xf=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Wf=new Cn,qh=Dt("stage"),Mr=Gf(qh),{renderer:Ms,scene:ws,camera:Yf,rig:sn}=Mr;oo();var Ae=new Wa,Xe=new Qa,Ii=new Ka(ws),ut={courseId:"funnel",course:null,courseView:null,marbles:[],state:"idle",speed:2,layoutSeed:0,cameraMode:"top",pickMode:"first",pickN:3,nameText:io(9),countdownTimer:null,boardTimer:0,t:0,lastWinner:null,modalTimer:null,toastTimer:null};function $f(s){return ja(s.num).swatch}function Zf(s,t=1800){let e=Dt("toast");e.textContent=s,e.classList.add("show"),clearTimeout(ut.toastTimer),ut.toastTimer=setTimeout(()=>e.classList.remove("show"),t)}function Zh(s){let t=s.solids.find(e=>e.style&&e.style.kind==="portal");return t?t.pos:s.view.center}function cM(s){ws.remove(s.obj.body),ws.remove(s.obj.badge),s.obj.mat.dispose(),s.obj.tex.dispose(),s.obj.badgeMat.map.dispose(),s.obj.badgeMat.dispose(),s.obj.halo.material.dispose()}function jh(){let s=Dt("btnSpeed"),t=ut.speed===4;s.textContent=ut.speed+"\xD7",s.classList.toggle("is-on",t),s.setAttribute("aria-pressed",String(t)),s.title=t?"4\uBC30\uC18D (\uBE60\uB974\uAC8C) \u2014 \uB204\uB974\uBA74 2\uBC30\uC18D":"2\uBC30\uC18D (\uAE30\uBCF8) \u2014 \uB204\uB974\uBA74 4\uBC30\uC18D"}function Es(s={}){Qf(),clearTimeout(ut.modalTimer),Ji(!0),ut.courseView&&(ut.courseView.dispose(),ut.courseView=null);for(let a of ut.marbles)cM(a);ut.marbles=[],ut.layoutSeed=(s.layoutSeed??Math.floor(Math.random()*4294967295))>>>0,ut.course=bf(ut.courseId,{layoutSeed:ut.layoutSeed});let e=no(ut.nameText).list;e.length>100&&(e=e.slice(0,100)),e.length<2&&(ut.nameText=io(9),e=no(ut.nameText).list);let n={};s.spawnSeed!=null&&(n.spawnSeed=s.spawnSeed),Ae.loadCourse(ut.course,e,n),Ae.setPick(ut.pickMode,Math.min(ut.pickN,e.length)),ut.courseView=Vf(ws,ut.course,Ae.world);let i=Mr.soft&&e.length>45;for(let a=0;a<e.length;a++){let c=ja(a+1),l=Of(c,{low:i});ws.add(l.body),ws.add(l.badge),ut.marbles.push({obj:l,spec:c,fade:1})}sn.setCourse(ut.course);let r=Math.max(1,Math.min(2,sn.fitDist/34)),o=(e.length>60?.3:e.length>30?.36:.42)*Math.min(1.8,r);for(let a of ut.marbles)a.obj.badge.scale.set(o,o,1),a.obj.halo.scale.setScalar(br*3.6*Math.min(1.4,r));ut.state="idle",ut.speed=2,jh(),sn.snap(),tc(0,!0),sn.update(.016),lM(),Ts()}function jf(s){if(_f.some(t=>t.id===s)&&!(s===ut.courseId&&ut.course)){ut.courseId=s;for(let t of document.querySelectorAll("#courseTabs .ctab"))t.classList.toggle("is-active",t.dataset.course===s);Es()}}function tc(s,t=!1){let e=ut.state==="idle"||ut.state==="countdown"||t;for(let n=0;n<ut.marbles.length;n++){let i=ut.marbles[n],r=Ae.balls[n];if(!r)continue;let o=r.body;if(r.finished){i.fade=Math.max(0,i.fade-s*3.4);let l=r.lastPos;i.obj.body.visible=i.fade>.02,i.obj.body.position.set(l[0],l[1],l[2]),i.obj.body.scale.setScalar(Math.max(.02,i.fade)),i.obj.badge.visible=i.fade>.25,i.obj.badge.position.set(l[0],l[1]+.8,l[2]);continue}let a=o.position;if(i.obj.body.visible=!0,i.obj.body.scale.setScalar(1),i.obj.body.position.set(a.x,a.y,a.z),e)Wf.set(.32,ut.t*.55+n*.61,.14),i.obj.body.quaternion.setFromEuler(Wf);else{let l=o.quaternion;i.obj.body.quaternion.set(l.x,l.y,l.z,l.w)}i.obj.badge.visible=!0;let c=i.spec.ring&&i.spec.ring.tilt<45?.96:.8;i.obj.badge.position.set(a.x,a.y+c,a.z)}}function qf(s){let t=$f(s.ball),e=s.finished?"\uC644\uC8FC":Math.round(s.progress*100)+"%";return`<li class="brow${s.finished?" is-win":""}"><span class="rk">${s.rank}</span><span class="sw" style="background:${t};color:${t}"></span><span class="nm">${Xf(s.ball.name)}</span><span class="pc">${e}</span></li>`}function lo(){let s=Dt("boardTop"),t=Dt("boardBottom"),e=Dt("boardSep"),n=Dt("board"),i=Ae.balls.length,r;ut.state==="idle"||ut.state==="countdown"?r=Ae.balls.map((h,u)=>({ball:h,rank:u+1,progress:0,finished:!1})):r=Ae.standings();let o,a;r.length<=4?(o=r,a=[]):r.length<=6?(o=r.slice(0,3),a=r.slice(3)):(o=r.slice(0,3),a=r.slice(-3)),s.innerHTML=o.map(qf).join(""),t.innerHTML=a.map(qf).join(""),e.hidden=a.length===0,n.classList.toggle("is-idle",ut.state==="idle"||ut.state==="countdown"),n.classList.toggle("is-racing",ut.state==="racing");let c=Dt("boardTitle"),l=Dt("boardMeta");ut.state==="idle"||ut.state==="countdown"?(c.textContent="\uCD9C\uC804 \uBA85\uB2E8",l.textContent=`${i}\uBA85`):ut.state==="racing"?(c.textContent="\uC2E4\uC2DC\uAC04 \uC21C\uC704",l.textContent=`\uB0A8\uC740 ${Ae.activeCount()}`):(c.textContent="\uCD5C\uC885 \uACB0\uACFC",l.textContent=`\uC644\uC8FC ${Ae.finishOrder.length}`)}function Jf(){return ut.pickMode==="last"?"\u{1F422} \uAF34\uCC0C \uBF51\uAE30":ut.pickMode==="topN"?`\u{1F3C1} \uC120\uCC29\uC21C ${Math.min(ut.pickN,Ae.balls.length||ut.pickN)}\uBA85`:"\u{1F3AF} 1\uB4F1 \uBF51\uAE30"}function lM(){Dt("setupCount").textContent=String(Ae.balls.length),Dt("modeChip").textContent=Jf(),lo(),Ts()}function Ts(){let s=Dt("btnStart"),t=Dt("startIco"),e=Dt("startTxt"),n=Dt("raceClock"),i=ut.state;i==="idle"?(s.classList.remove("is-racing"),s.disabled=!1,t.textContent="\u25B6",e.textContent="\uCD9C\uBC1C!",n.textContent=""):i==="countdown"?(s.classList.add("is-racing"),s.disabled=!0,t.textContent="\u2726",e.textContent="\uC900\uBE44\u2026",n.textContent=""):i==="racing"?(s.classList.add("is-racing"),s.disabled=!0,t.textContent="\u23F1",e.textContent=ut.speed===4?"4\uBC30\uC18D \uC9C8\uC8FC":"2\uBC30\uC18D \uC9C8\uC8FC",n.textContent=Ae.time.toFixed(1)+"s"):(s.classList.remove("is-racing"),s.disabled=!1,t.textContent="\u21BB",e.textContent="\uB2E4\uC2DC \uB3CC\uB9AC\uAE30",n.textContent=Ae.time.toFixed(1)+"s")}function Gh(s){let t=Dt("countdown"),e=Dt("countdownText");e.textContent=s,t.hidden=!1,e.style.animation="none",e.offsetWidth,e.style.animation=""}function Kf(){Dt("countdown").hidden=!0}function Qf(){ut.countdownTimer&&(clearInterval(ut.countdownTimer),ut.countdownTimer=null),Kf()}function ao(){if(ut.state==="countdown"||ut.state==="racing")return;ut.state==="done"&&Es(),Ji(),co(),Xe.ensure(),Xe.click(),Ii.clear();for(let t of ut.marbles)t.fade=1;ut.state="countdown",Ts(),lo();let s=3;Gh(String(s)),Xe.count(s),ut.countdownTimer=setInterval(()=>{s--,s>0?(Gh(String(s)),Xe.count(s)):s===0?(Gh("\uCD9C\uBC1C!"),Xe.count(0)):(clearInterval(ut.countdownTimer),ut.countdownTimer=null,Kf(),hM())},380)}function hM(){let s=Math.floor(Math.random()*4294967295)>>>0;Ae.start(s),ut.state="racing",ut.boardTimer=0,ut.fadeDone=!1,tc(0),Ts(),lo()}function tp(){Qf(),clearTimeout(ut.modalTimer),ut.state="idle",Es()}Ae.on("impact",(s,t,e,n,i)=>{if(Xe.blip(t,e,s.idx),i!=null&&ut.courseView&&(t==="bumper"||t==="asteroid"||t==="bumperDisc")&&ut.courseView.flash(i),n&&ut.state==="racing"&&Math.random()<.35){let r=s.body.position;Ii.spark([r.x,r.y,r.z],t==="bumper"||t==="asteroid"||t==="bumperDisc"?"#ff8fe0":"#7fe9ff",3,2.6)}});Ae.on("warp",(s,t)=>{Xe.warp(),ut.courseView&&ut.courseView.warpPulse(t),Ii.spark(t.entry,t.entryColor||"#ff9de2",8,3.4),Ii.spark(t.exit,t.exitColor||"#5ee7ff",10,4.4)});Ae.on("finish",s=>{Xe.finish(s.rank);let t=Zh(ut.course);Ii.burst([s.lastPos[0],s.lastPos[1],s.lastPos[2]],{count:26,speed:5.5,up:1,life:.9,depth:.5}),s.rank===1&&Ii.burst(t,{count:90,speed:8.5,up:1.1,life:1.5})});Ae.on("done",s=>uM(s));function uM(s){if(ut.state!=="racing")return;ut.state="done",ut.lastWinner=s,Xe.fanfare();let t=Zh(ut.course);Ii.burst(t,{count:240,speed:11,up:1.2,life:2.3,depth:.8}),Ts(),lo(),clearTimeout(ut.modalTimer),ut.modalTimer=setTimeout(()=>dM(s),520)}function dM(s){let e=s.winners[0],n=Ae.balls.length;Dt("wKicker").textContent=s.mode==="last"?"\u{1F422} \uAF34\uCC0C \uB2F9\uCCA8":s.mode==="topN"?`\u{1F3C1} \uC120\uCC29\uC21C ${s.pickN}\uBA85`:"\u{1F3C6} 1\uB4F1 \uB2F9\uCCA8";let i=Dt("wPortrait");try{i.src=Hf(ja(e.num))}catch{i.removeAttribute("src")}i.alt=e.name,Dt("wName").textContent=e.name;let r=s.time.toFixed(1);Dt("wSub").textContent=s.mode==="last"?`\uAF34\uCC0C \uC644\uC8FC ${r}\uCD08 \xB7 ${n}\uBA85 \uC911 ${n}\uC704`:s.mode==="topN"?`\uC120\uCC29\uC21C ${s.pickN}\uBA85 \xB7 ${r}\uCD08`:`\uC644\uC8FC ${r}\uCD08 \xB7 ${n}\uBA85 \uC911 1\uC704`;let o=s.order,a;s.mode==="topN"?a=o.slice(0,s.pickN):s.mode==="last"?a=o.slice(-3):a=o.slice(0,3),Dt("wList").innerHTML=a.map(l=>{let h=$f(l);return`<li><span class="r">${l.rank}\uC704</span><span class="sw" style="background:${h}"></span><span class="n">${Xf(l.name)}</span><span class="t">${l.finishTime.toFixed(1)}\uCD08</span></li>`}).join(""),Dt("wList").hidden=a.length<=1&&s.mode!=="topN",Dt("winnerBackdrop").hidden=!1;let c=Zh(ut.course);setTimeout(()=>Ii.burst(c,{count:120,speed:10,up:1,life:1.8}),120)}function Ji(s=!1){Dt("winnerBackdrop").hidden=!0,!s&&ut.state}function fM(){let s=Dt("namesInput");s.value=ut.nameText,Dt("pickN").value=String(ut.pickN),Dt("pickNField").hidden=ut.pickMode!=="topN";for(let t of document.querySelectorAll("#pickSeg button"))t.classList.toggle("is-active",t.dataset.mode===ut.pickMode);Dt("sheetError").hidden=!0,Xh(),Dt("setupBackdrop").hidden=!1}function co(){Dt("setupBackdrop").hidden=!0}function Xh(){let{list:s,truncated:t}=no(Dt("namesInput").value),e=Dt("namesInfo"),n=s.length,i=`${n}\uBA85 \xB7 1~9\uBC88\uC740 \uD0DC\uC591\uACC4 \uD589\uC131, 10\uBC88\uBD80\uD130 \uC790\uB3D9 \uC0DD\uC131 \uC6B0\uC8FC \uB9C8\uBE14`;n>9&&(i=`${n}\uBA85 \xB7 1~9\uBC88 \uD0DC\uC591\uACC4 \uD589\uC131 + ${n-9}\uAC1C \uC790\uB3D9 \uC0DD\uC131 \uC6B0\uC8FC \uB9C8\uBE14`),t>0&&(i+=` (\uCD5C\uB300 ${100}\uBA85 \u2014 ${t}\uBA85 \uC81C\uC678)`),e.textContent=i;for(let r of document.querySelectorAll("#quickPresets button"))r.classList.toggle("is-active",io(+r.dataset.n)===Dt("namesInput").value.replace(/\r/g,"").trim())}function pM(){let s=Dt("sheetError"),t=no(Dt("namesInput").value);if(t.list.length<2){s.textContent=`\uCC38\uAC00\uC790\uB97C \uCD5C\uC18C ${2}\uBA85 \uC785\uB825\uD574 \uC8FC\uC138\uC694.`,s.hidden=!1;return}let e=t.list.slice(0,100);ut.nameText=e.map(n=>n.weight!==1?`${n.name}*${n.weight}`:n.name).join(`
`),ut.pickN=Math.max(1,Math.min(e.length,Math.max(1,parseInt(Dt("pickN").value,10)||1))),s.hidden=!0,co(),Es(),Zf(t.truncated?`${100}\uBA85\uC73C\uB85C \uB9DE\uCDC4\uC5B4\uC694 \xB7 ${ut.pickMode==="last"?"\uAF34\uCC0C":ut.pickMode==="topN"?"\uC120\uCC29\uC21C "+ut.pickN+"\uBA85":"1\uB4F1"} \uBF51\uAE30`:`${e.length}\uBA85 \uC900\uBE44 \uC644\uB8CC!`)}function ep(s){ut.pickMode=s;for(let t of document.querySelectorAll("#pickSeg button"))t.classList.toggle("is-active",t.dataset.mode===s);Dt("pickNField").hidden=s!=="topN",Ae.setPick(s,ut.pickN),Dt("modeChip").textContent=Jf()}function mM(s){let t=ut.course.camera,e={x:s[0],y:s[1],z:s[2]};if(typeof t.follow=="function")return t.follow(e);let n=t.follow.offset,i=t.follow.look;return{pos:[s[0]+n[0],s[1]+n[1],s[2]+n[2]],target:[s[0]+i[0],s[1]+i[1],s[2]+i[2]]}}function np(){if(ut.state!=="racing"&&ut.state!=="done")return null;let t=Ae.standings().find(e=>!e.finished);if(t){let e=t.ball.body.position;return[e.x,e.y,e.z]}return Ae.finishOrder.length?Ae.finishOrder[Ae.finishOrder.length-1].lastPos:null}function ip(s){ut.cameraMode=s,sn.setMode(s);for(let t of document.querySelectorAll("#camSeg button"))t.classList.toggle("is-active",t.dataset.cam===s);s==="follow"&&(np()||Zf("\uCD9C\uBC1C\uD558\uBA74 \uC120\uB450 \uAD6C\uC2AC\uC744 \uCD94\uACA9\uD569\uB2C8\uB2E4"))}function Yh(){let s=window.innerWidth,t=window.innerHeight,e=Math.min(window.devicePixelRatio||1,Mr.soft?1:2);Ms.setPixelRatio(e),Ms.setSize(s,t,!1),qh.style.width=s+"px",qh.style.height=t+"px";let n=document.querySelector(".topbar").offsetHeight,i=document.querySelector(".dock").offsetHeight;sn.setViewport(s,t,{top:n,bottom:i-6}),sn.snap()}var $h=performance.now();function sp(s){let t=Math.min(.1,Math.max(.001,(s-$h)/1e3));$h=s,ut.t+=t,!ut.paused&&(ut.state==="racing"||ut.state==="idle"||ut.state==="countdown")&&Ae.advance(t,ut.state==="racing"?ut.speed:1),ut.courseView&&ut.courseView.update(t,ut.t),tc(t),Ii.update(t);for(let e of Mr.starLayers)e.mat.opacity=e.base*(.8+.2*Math.sin(ut.t*1.25+e.phase)),e.pts.rotation.y+=e.speed*t*.25;if(Mr.nebula.rotation.z+=t*.004,ut.cameraMode==="follow"){let e=np();if(e){let n=mM(e),i={pos:new Y(n.pos[0],n.pos[1],n.pos[2]),target:new Y(n.target[0],n.target[1],n.target[2])};sn.follow&&sn.follow.pos.distanceTo(i.pos)>8&&sn.snapFollow(),sn.follow=i,sn.setLeader(!0)}else sn.follow=null,sn.setLeader(null)}else sn.follow=null,sn.setLeader(null);sn.update(t),ut.state==="racing"&&(ut.boardTimer+=t,ut.boardTimer>=.2&&(ut.boardTimer=0,lo(),Ts())),Ms.render(ws,Yf),requestAnimationFrame(sp)}function gM(){Dt("courseTabs").addEventListener("click",s=>{let t=s.target.closest(".ctab");t&&(Xe.click(),jf(t.dataset.course))}),Dt("btnSetup").addEventListener("click",()=>{Xe.click(),fM()}),Dt("sheetClose").addEventListener("click",co),Dt("setupBackdrop").addEventListener("click",s=>{s.target.id==="setupBackdrop"&&co()}),Dt("namesInput").addEventListener("input",Xh),Dt("quickPresets").addEventListener("click",s=>{let t=s.target.closest("button");t&&(Dt("namesInput").value=io(+t.dataset.n),Xh())}),Dt("pickSeg").addEventListener("click",s=>{let t=s.target.closest("button");t&&ep(t.dataset.mode)}),Dt("pickNDec").addEventListener("click",()=>{let s=Dt("pickN");s.value=String(Math.max(1,(+s.value||1)-1))}),Dt("pickNInc").addEventListener("click",()=>{let s=Dt("pickN");s.value=String(Math.min(100,(+s.value||1)+1))}),Dt("pickN").addEventListener("change",()=>{let s=Dt("pickN");s.value=String(Math.max(1,Math.min(100,parseInt(s.value,10)||1)))}),Dt("btnApply").addEventListener("click",()=>{Xe.click(),pM()}),Dt("camSeg").addEventListener("click",s=>{let t=s.target.closest("button");t&&(Xe.click(),ip(t.dataset.cam))}),Dt("btnSpeed").addEventListener("click",()=>{ut.speed=ut.speed===2?4:2,jh(),Xe.click(),Ts()}),Dt("btnSound").addEventListener("click",()=>{let s=!Xe.enabled;Xe.enabled=s,Xe.setEnabled(s),Dt("btnSound").classList.toggle("is-on",s),Dt("btnSound").classList.toggle("is-off",!s),Dt("btnSound").textContent=s?"\u{1F50A}":"\u{1F507}",Dt("btnSound").setAttribute("aria-pressed",String(s));try{localStorage.setItem("planet-drop-sound",s?"1":"0")}catch{}s&&Xe.click()}),Dt("btnReset").addEventListener("click",()=>{Xe.click(),tp()}),Dt("btnStart").addEventListener("click",()=>{ut.state==="idle"?ao():ut.state==="done"&&(Ji(),ao())}),Dt("btnAgain").addEventListener("click",()=>{Xe.click(),Ji(),ao()}),Dt("btnCloseWinner").addEventListener("click",Ji),Dt("winnerBackdrop").addEventListener("click",s=>{s.target.id==="winnerBackdrop"&&Ji()}),window.addEventListener("keydown",s=>{s.key==="Escape"&&(Dt("setupBackdrop").hidden?Dt("winnerBackdrop").hidden||Ji():co()),s.code==="Space"&&Dt("setupBackdrop").hidden&&Dt("winnerBackdrop").hidden&&(s.preventDefault(),(ut.state==="idle"||ut.state==="done")&&(Ji(),ao()))}),window.addEventListener("resize",Yh),window.addEventListener("orientationchange",()=>setTimeout(Yh,120))}try{localStorage.getItem("planet-drop-sound")==="0"&&(Xe.enabled=!1,Dt("btnSound").classList.remove("is-on"),Dt("btnSound").classList.add("is-off"),Dt("btnSound").textContent="\u{1F507}",Dt("btnSound").setAttribute("aria-pressed","false"))}catch{}gM();jh();Es();Yh();requestAnimationFrame(s=>{$h=s,requestAnimationFrame(sp)});window.__planetDrop={get state(){return ut.state},get race(){return Ae},get app(){return ut},get rig(){return sn},get camera(){return Yf},setCourse:jf,beginRace:ao,resetRace:tp,setCamera:ip,setPickMode:ep,loadRace:Es,pause(s){ut.paused=!!s},applyNames(s,t){ut.nameText=s,Es(t||{})},snapshot(){let s=Ae;return{state:ut.state,course:ut.courseId,n:s.balls.length,pickMode:s.pickMode,pickN:s.pickN,time:+s.time.toFixed(2),finished:s.finishOrder.map(t=>({num:t.num,name:t.name,rank:t.rank,t:+t.finishTime.toFixed(2)})),active:s.activeCount(),stats:s.stats,cameraMode:ut.cameraMode,speed:ut.speed,seed:{layout:s.layoutSeed,spawn:s.spawnSeed},gimmicks:{fields:s.gravityFields.length,wormholes:s.wormholes.length},viewport:{w:innerWidth,h:innerHeight},scroll:{doc:document.documentElement.scrollHeight,body:document.body.scrollHeight,ih:window.innerHeight},renderer:{soft:Mr.soft,calls:Ms.info.render.calls,tris:Ms.info.render.triangles,geom:Ms.info.memory.geometries,tex:Ms.info.memory.textures}}},stepTo(s){let t=0;for(;Ae.state==="racing"&&Ae.time<s&&t++<5e3;)Ae.advance(.05,1);tc(0)}};})();
