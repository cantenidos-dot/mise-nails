var fm=Object.defineProperty;var dm=(i,t)=>{for(var e in t)fm(i,e,{get:t[e],enumerable:!0})};var Gc="160";var pm=0,Kh=1,mm=2;var Hf=1,Wc=2,Xn=3,gi=0,We=1,Ge=2;var di=0,Ts=1,Xa=2,Qh=3,tu=4,gm=5,Ni=100,xm=101,_m=102,eu=103,nu=104,vm=200,ym=201,Mm=202,bm=203,Zl=204,Jl=205,Sm=206,Em=207,wm=208,Tm=209,Am=210,Rm=211,Cm=212,Pm=213,Im=214,Lm=0,Um=1,Dm=2,Ya=3,Nm=4,zm=5,Om=6,Fm=7,kf=0,Bm=1,Hm=2,pi=0,km=1,Vm=2,Gm=3,qc=4,Wm=5,qm=6,iu="attached",Xm="detached",Vf=300,Cs=301,Ps=302,Kl=303,Ql=304,Co=306,Rn=1e3,bn=1001,tc=1002,Fe=1003,su=1004;var ul=1005;var Je=1006,Ym=1007;var ki=1008;var mi=1009,jm=1010,$m=1011,Xc=1012,Gf=1013,fi=1014,jn=1015,Mr=1016,Wf=1017,qf=1018,Fi=1020,Zm=1021,ln=1023,Jm=1024,Km=1025,Bi=1026,Is=1027,Qm=1028,Xf=1029,t0=1030,Yf=1031,jf=1033,fl=33776,dl=33777,pl=33778,ml=33779,ru=35840,au=35841,ou=35842,lu=35843,$f=36196,cu=37492,hu=37496,uu=37808,fu=37809,du=37810,pu=37811,mu=37812,gu=37813,xu=37814,_u=37815,vu=37816,yu=37817,Mu=37818,bu=37819,Su=37820,Eu=37821,gl=36492,wu=36494,Tu=36495,e0=36283,Au=36284,Ru=36285,Cu=36286;var ja=2300,$a=2301,xl=2302,Pu=2400,Iu=2401,Lu=2402;var Zf=3e3,Hi=3001,n0=3200,i0=3201,Jf=0,s0=1,cn="",ee="srgb",Zn="srgb-linear",Yc="display-p3",Po="display-p3-linear",Za="linear",ue="srgb",Ja="rec709",Ka="p3";var ns=7680;var Uu=519,r0=512,a0=513,o0=514,Kf=515,l0=516,c0=517,h0=518,u0=519,ec=35044;var Du="300 es",nc=1035,$n=2e3,Qa=2001,xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _l=Math.PI/180,ic=180/Math.PI;function An(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function f0(i,t){return(i%t+t)%t}function vl(i,t,e){return(1-e)*i+e*t}function Nu(i){return(i&i-1)===0&&i!==0}function sc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],v=s[1],_=s[4],b=s[7],P=s[2],C=s[5],T=s[8];return r[0]=a*x+o*v+l*P,r[3]=a*g+o*_+l*C,r[6]=a*p+o*b+l*T,r[1]=c*x+h*v+u*P,r[4]=c*g+h*_+u*C,r[7]=c*p+h*b+u*T,r[2]=f*x+d*v+m*P,r[5]=f*g+d*_+m*C,r[8]=f*p+d*b+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(yl.makeScale(t,e)),this}rotate(t){return this.premultiply(yl.makeRotation(-t)),this}translate(t,e){return this.premultiply(yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yl=new Jt;function Qf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function d0(){let i=to("canvas");return i.style.display="block",i}var zu={};function gr(i){i in zu||(zu[i]=!0,console.warn(i))}var Ou=new Jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Fu=new Jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),da={[Zn]:{transfer:Za,primaries:Ja,toReference:i=>i,fromReference:i=>i},[ee]:{transfer:ue,primaries:Ja,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Po]:{transfer:Za,primaries:Ka,toReference:i=>i.applyMatrix3(Fu),fromReference:i=>i.applyMatrix3(Ou)},[Yc]:{transfer:ue,primaries:Ka,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Fu),fromReference:i=>i.applyMatrix3(Ou).convertLinearToSRGB()}},p0=new Set([Zn,Po]),se={enabled:!0,_workingColorSpace:Zn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!p0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=da[t].toReference,s=da[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return da[i].primaries},getTransfer:function(i){return i===cn?Za:da[i].transfer}};function As(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ml(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,eo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{is===void 0&&(is=to("canvas")),is.width=t.width,is.height=t.height;let n=is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=As(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(As(e[n]/255)*255):e[n]=As(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},m0=0,no=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=An(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bl(s[a].image)):r.push(bl(s[a]))}else r=bl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var g0=0,Be=class i extends xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bn,s=bn,r=Je,a=ki,o=ln,l=mi,c=i.DEFAULT_ANISOTROPY,h=cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=An(),this.name="",this.source=new no(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Hi?ee:cn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case tc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case tc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ee?Hi:Zf}set encoding(t){gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Hi?ee:cn}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Vf;Be.DEFAULT_ANISOTROPY=1;var ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(d+1)/2,P=(p+1)/2,C=(h+f)/4,T=(u+x)/4,N=(m+g)/4;return _>b&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=C/n,r=T/n):b>P?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=C/s,r=N/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=T/r,s=N/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends xi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(gr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Hi?ee:cn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Be(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new no(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends rc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},io=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ac=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-o,p=l*f+c*d+h*m+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),C=Math.atan2(P,p*v);g=Math.sin(g*C)/P,o=Math.sin(o*C)/P}let b=o*v;if(l=l*g+f*b,c=c*g+d*b,h=h*g+m*b,u=u*g+x*b,g===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sl.copy(this).projectOnVector(t),this.sub(Sl)}reflect(t){return this.sub(Sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sl=new I,Bu=new Cn,Pn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),ma.subVectors(this.max,ar),ss.subVectors(t.a,ar),rs.subVectors(t.b,ar),as.subVectors(t.c,ar),oi.subVectors(rs,ss),li.subVectors(as,rs),Pi.subVectors(ss,as);let e=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Pi.z,Pi.y,oi.z,0,-oi.x,li.z,0,-li.x,Pi.z,0,-Pi.x,-oi.y,oi.x,0,-li.y,li.x,0,-Pi.y,Pi.x,0];return!El(e,ss,rs,as,ma)||(e=[1,0,0,0,1,0,0,0,1],!El(e,ss,rs,as,ma))?!1:(ga.crossVectors(oi,li),e=[ga.x,ga.y,ga.z],El(e,ss,rs,as,ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},kn=[new I,new I,new I,new I,new I,new I,new I,new I],_n=new I,pa=new Pn,ss=new I,rs=new I,as=new I,oi=new I,li=new I,Pi=new I,ar=new I,ma=new I,ga=new I,Ii=new I;function El(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ii.fromArray(i,r);let o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=t.dot(Ii),c=e.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var x0=new Pn,or=new I,wl=new I,hn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):x0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(wl)),this.expandByPoint(or.copy(t.center).sub(wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new I,Tl=new I,xa=new I,ci=new I,Al=new I,_a=new I,Rl=new I,Ls=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tl.copy(t).add(e).multiplyScalar(.5),xa.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(Tl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xa),o=ci.dot(this.direction),l=-ci.dot(xa),c=ci.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tl).addScaledVector(xa,f),d}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,r){Al.subVectors(e,t),_a.subVectors(n,t),Rl.crossVectors(Al,_a);let a=this.direction.dot(Rl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ci.subVectors(this.origin,t);let l=o*this.direction.dot(_a.crossVectors(ci,_a));if(l<0)return null;let c=o*this.direction.dot(Al.cross(ci));if(c<0||l+c>a)return null;let h=-o*ci.dot(Rl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,x,g)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),a=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_0,t,v0)}lookAt(t,e,n){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),hi.crossVectors(n,sn),hi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),hi.crossVectors(n,sn)),hi.normalize(),va.crossVectors(sn,hi),s[0]=hi.x,s[4]=va.x,s[8]=sn.x,s[1]=hi.y,s[5]=va.y,s[9]=sn.y,s[2]=hi.z,s[6]=va.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],_=n[7],b=n[11],P=n[15],C=s[0],T=s[4],N=s[8],y=s[12],E=s[1],z=s[5],Y=s[9],ot=s[13],L=s[2],O=s[6],k=s[10],tt=s[14],Q=s[3],J=s[7],at=s[11],nt=s[15];return r[0]=a*C+o*E+l*L+c*Q,r[4]=a*T+o*z+l*O+c*J,r[8]=a*N+o*Y+l*k+c*at,r[12]=a*y+o*ot+l*tt+c*nt,r[1]=h*C+u*E+f*L+d*Q,r[5]=h*T+u*z+f*O+d*J,r[9]=h*N+u*Y+f*k+d*at,r[13]=h*y+u*ot+f*tt+d*nt,r[2]=m*C+x*E+g*L+p*Q,r[6]=m*T+x*z+g*O+p*J,r[10]=m*N+x*Y+g*k+p*at,r[14]=m*y+x*ot+g*tt+p*nt,r[3]=v*C+_*E+b*L+P*Q,r[7]=v*T+_*z+b*O+P*J,r[11]=v*N+_*Y+b*k+P*at,r[15]=v*y+_*ot+b*tt+P*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+x*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+g*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],v=u*g*c-x*f*c+x*l*d-o*g*d-u*l*p+o*f*p,_=m*f*c-h*g*c-m*l*d+a*g*d+h*l*p-a*f*p,b=h*x*c-m*u*c+m*o*d-a*x*d-h*o*p+a*u*p,P=m*u*l-h*x*l-m*o*f+a*x*f+h*o*g-a*u*g,C=e*v+n*_+s*b+r*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/C;return t[0]=v*T,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*T,t[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*p+n*l*p)*T,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*T,t[4]=_*T,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*T,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*T,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*T,t[8]=b*T,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*T,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*T,t[12]=P*T,t[13]=(h*x*s-m*u*s+m*n*f-e*x*f-h*n*g+e*u*g)*T,t[14]=(m*o*s-a*x*s-m*n*l+e*x*l+a*n*g-e*o*g)*T,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,x=a*h,g=a*u,p=o*u,v=l*c,_=l*h,b=l*u,P=n.x,C=n.y,T=n.z;return s[0]=(1-(x+p))*P,s[1]=(d+b)*P,s[2]=(m-_)*P,s[3]=0,s[4]=(d-b)*C,s[5]=(1-(f+p))*C,s[6]=(g+v)*C,s[7]=0,s[8]=(m+_)*T,s[9]=(g-v)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=os.set(s[0],s[1],s[2]).length(),a=os.set(s[4],s[5],s[6]).length(),o=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);let c=1/r,h=1/a,u=1/o;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,e.setFromRotationMatrix(vn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=$n){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(o===$n)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Qa)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=$n){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h,m,x;if(o===$n)m=(a+r)*u,x=-2*u;else if(o===Qa)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},os=new I,vn=new Kt,_0=new I(0,0,0),v0=new I(1,1,1),hi=new I,va=new I,sn=new I,Hu=new Kt,ku=new Cn,Us=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ku.setFromEuler(this),this.setFromQuaternion(ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Us.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},y0=0,Vu=new I,ls=new Cn,Gn=new Kt,ya=new I,lr=new I,M0=new I,b0=new Cn,Gu=new I(1,0,0),Wu=new I(0,1,0),qu=new I(0,0,1),S0={type:"added"},E0={type:"removed"},Ee=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Us,n=new Cn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Jt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(Gu,t)}rotateY(t){return this.rotateOnAxis(Wu,t)}rotateZ(t){return this.rotateOnAxis(qu,t)}translateOnAxis(t,e){return Vu.copy(t).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gu,t)}translateY(t){return this.translateOnAxis(Wu,t)}translateZ(t){return this.translateOnAxis(qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ya.copy(t):ya.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(lr,ya,this.up):Gn.lookAt(ya,lr,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(Gn),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(S0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(E0)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,M0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,b0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ee.DEFAULT_UP=new I(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new I,Wn=new I,Cl=new I,qn=new I,cs=new I,hs=new I,Xu=new I,Pl=new I,Il=new I,Ll=new I,Ma=!1,Oi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),Wn.subVectors(n,e),Cl.subVectors(t,e);let a=yn.dot(yn),o=yn.dot(Wn),l=yn.dot(Cl),c=Wn.dot(Wn),h=Wn.dot(Cl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getUV(t,e,n,s,r,a,o,l){return Ma===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ma=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),Wn.subVectors(t,e),yn.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),yn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Ma===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ma=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;cs.subVectors(s,n),hs.subVectors(r,n),Pl.subVectors(t,n);let l=cs.dot(Pl),c=hs.dot(Pl);if(l<=0&&c<=0)return e.copy(n);Il.subVectors(t,s);let h=cs.dot(Il),u=hs.dot(Il);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(cs,a);Ll.subVectors(t,r);let d=cs.dot(Ll),m=hs.dot(Ll);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(hs,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Xu.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Xu,o);let p=1/(g+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(cs,a).addScaledVector(hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},ba={h:0,s:0,l:0};function Ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=f0(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ul(a,r,t+1/3),this.g=Ul(a,r,t),this.b=Ul(a,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ee){let n=td[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}copyLinearToSRGB(t){return this.r=Ml(t.r),this.g=Ml(t.g),this.b=Ml(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ee){return se.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Ne(Ve.r*255,0,255))*65536+Math.round(Ne(Ve.g*255,0,255))*256+Math.round(Ne(Ve.b*255,0,255))}getHexString(t=ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=ee){se.fromWorkingColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(ba);let n=vl(ui.h,ba.h,e),s=vl(ui.s,ba.s,e),r=vl(ui.l,ba.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new bt;bt.NAMES=td;var w0=0,Kn=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=An(),this.name="",this.type="Material",this.blending=Ts,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=Jl,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zl&&(n.blendSrc=this.blendSrc),this.blendDst!==Jl&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ya&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ge=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=kf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new I,Sa=new ct,qt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ec,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ec&&(t.usage=this.usage),t}};var so=class extends qt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ro=class extends qt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends qt{constructor(t,e,n){super(new Float32Array(t),e,n)}};var T0=0,on=new Kt,Dl=new Ee,us=new I,rn=new Pn,cr=new Pn,De=new I,ie=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qf(t)?ro:so)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Dl.lookAt(t),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(rn.min,cr.min),rn.expandByPoint(De),De.addVectors(rn.max,cr.max),rn.expandByPoint(De)):(rn.expandByPoint(cr.min),rn.expandByPoint(cr.max))}rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)De.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(t,c),De.add(us)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new I,h[E]=new I;let u=new I,f=new I,d=new I,m=new ct,x=new ct,g=new ct,p=new I,v=new I;function _(E,z,Y){u.fromArray(s,E*3),f.fromArray(s,z*3),d.fromArray(s,Y*3),m.fromArray(a,E*2),x.fromArray(a,z*2),g.fromArray(a,Y*2),f.sub(u),d.sub(u),x.sub(m),g.sub(m);let ot=1/(x.x*g.y-g.x*x.y);isFinite(ot)&&(p.copy(f).multiplyScalar(g.y).addScaledVector(d,-x.y).multiplyScalar(ot),v.copy(d).multiplyScalar(x.x).addScaledVector(f,-g.x).multiplyScalar(ot),c[E].add(p),c[z].add(p),c[Y].add(p),h[E].add(v),h[z].add(v),h[Y].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let E=0,z=b.length;E<z;++E){let Y=b[E],ot=Y.start,L=Y.count;for(let O=ot,k=ot+L;O<k;O+=3)_(n[O+0],n[O+1],n[O+2])}let P=new I,C=new I,T=new I,N=new I;function y(E){T.fromArray(r,E*3),N.copy(T);let z=c[E];P.copy(z),P.sub(T.multiplyScalar(T.dot(z))).normalize(),C.crossVectors(N,z);let ot=C.dot(h[E])<0?-1:1;l[E*4]=P.x,l[E*4+1]=P.y,l[E*4+2]=P.z,l[E*4+3]=ot}for(let E=0,z=b.length;E<z;++E){let Y=b[E],ot=Y.start,L=Y.count;for(let O=ot,k=ot+L;O<k;O+=3)y(n[O+0]),y(n[O+1]),y(n[O+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new qt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yu=new Kt,Li=new Ls,Ea=new hn,ju=new I,fs=new I,ds=new I,ps=new I,Nl=new I,wa=new I,Ta=new ct,Aa=new ct,Ra=new ct,$u=new I,Zu=new I,Ju=new I,Ca=new I,Pa=new I,Lt=class extends Ee{constructor(t=new ie,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Nl.fromBufferAttribute(u,t),a?wa.addScaledVector(Nl,h):wa.addScaledVector(Nl.sub(e),h))}e.add(wa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(Ea.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Ea,ju)===null||Li.origin.distanceToSquared(ju)>(t.far-t.near)**2))&&(Yu.copy(r).invert(),Li.copy(t.ray).applyMatrix4(Yu),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=v,P=_;b<P;b+=3){let C=o.getX(b),T=o.getX(b+1),N=o.getX(b+2);s=Ia(this,p,t,n,c,h,u,C,T,N),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),_=o.getX(g+1),b=o.getX(g+2);s=Ia(this,a,t,n,c,h,u,v,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=v,P=_;b<P;b+=3){let C=b,T=b+1,N=b+2;s=Ia(this,p,t,n,c,h,u,C,T,N),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=g,_=g+1,b=g+2;s=Ia(this,a,t,n,c,h,u,v,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function A0(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===gi,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pa);return c<e.near||c>e.far?null:{distance:c,point:Pa.clone(),object:i}}function Ia(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,fs),i.getVertexPosition(l,ds),i.getVertexPosition(c,ps);let h=A0(i,t,e,n,fs,ds,ps,Ca);if(h){s&&(Ta.fromBufferAttribute(s,o),Aa.fromBufferAttribute(s,l),Ra.fromBufferAttribute(s,c),h.uv=Oi.getInterpolation(Ca,fs,ds,ps,Ta,Aa,Ra,new ct)),r&&(Ta.fromBufferAttribute(r,o),Aa.fromBufferAttribute(r,l),Ra.fromBufferAttribute(r,c),h.uv1=Oi.getInterpolation(Ca,fs,ds,ps,Ta,Aa,Ra,new ct),h.uv2=h.uv1),a&&($u.fromBufferAttribute(a,o),Zu.fromBufferAttribute(a,l),Ju.fromBufferAttribute(a,c),h.normal=Oi.getInterpolation(Ca,fs,ds,ps,$u,Zu,Ju,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};Oi.getNormal(fs,ds,ps,u.normal),h.face=u}return h}var un=class i extends ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function m(x,g,p,v,_,b,P,C,T,N,y){let E=b/T,z=P/N,Y=b/2,ot=P/2,L=C/2,O=T+1,k=N+1,tt=0,Q=0,J=new I;for(let at=0;at<k;at++){let nt=at*z-ot;for(let gt=0;gt<O;gt++){let q=gt*E-Y;J[x]=q*v,J[g]=nt*_,J[p]=L,c.push(J.x,J.y,J.z),J[x]=0,J[g]=0,J[p]=C>0?1:-1,h.push(J.x,J.y,J.z),u.push(gt/T),u.push(1-at/N),tt+=1}}for(let at=0;at<N;at++)for(let nt=0;nt<T;nt++){let gt=f+nt+O*at,q=f+nt+O*(at+1),F=f+(nt+1)+O*(at+1),et=f+(nt+1)+O*at;l.push(gt,q,et),l.push(q,F,et),Q+=6}o.addGroup(d,Q,y),d+=Q,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=Ds(i[e]);for(let s in n)t[s]=n[s]}return t}function R0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ed(i){return i.getRenderTarget()===null?i.outputColorSpace:se.workingColorSpace}var C0={clone:Ds,merge:je},P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=I0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=R0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ao=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ae=class extends ao{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ic*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_l*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ic*2*Math.atan(Math.tan(_l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_l*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ms=-90,gs=1,oc=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ae(ms,gs,t,e);s.layers=this.layers,this.add(s);let r=new Ae(ms,gs,t,e);r.layers=this.layers,this.add(r);let a=new Ae(ms,gs,t,e);a.layers=this.layers,this.add(a);let o=new Ae(ms,gs,t,e);o.layers=this.layers,this.add(o);let l=new Ae(ms,gs,t,e);l.layers=this.layers,this.add(l);let c=new Ae(ms,gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},oo=class extends Be{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Cs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lc=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(gr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Hi?ee:cn),this.texture=new oo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new un(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:di});r.uniforms.tEquirect.value=e;let a=new Lt(s,r),o=e.minFilter;return e.minFilter===ki&&(e.minFilter=Je),new oc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},zl=new I,L0=new I,U0=new Jt,Mn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zl.subVectors(n,e).cross(L0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(zl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||U0.getNormalMatrix(t),s=this.coplanarPoint(zl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new hn,La=new I,Sr=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],v=s[13],_=s[14],b=s[15];if(n[0].setComponents(l-r,f-c,g-d,b-p).normalize(),n[1].setComponents(l+r,f+c,g+d,b+p).normalize(),n[2].setComponents(l+a,f+h,g+m,b+v).normalize(),n[3].setComponents(l-a,f-h,g-m,b-v).normalize(),n[4].setComponents(l-o,f-u,g-x,b-_).normalize(),e===$n)n[5].setComponents(l+o,f+u,g+x,b+_).normalize();else if(e===Qa)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(La.x=s.normal.x>0?t.max.x:t.min.x,La.y=s.normal.y>0?t.max.y:t.min.y,La.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function D0(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,d=u.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,u,f),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,m=h.updateRanges;if(i.bindBuffer(u,c),d.count===-1&&m.length===0&&i.bufferSubData(u,0,f),m.length!==0){for(let x=0,g=m.length;x<g;x++){let p=m[x];e?i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(e?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var be=class i extends ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*f-a;for(let _=0;_<c;_++){let b=_*u-r;m.push(b,-v,0),x.push(0,0,1),g.push(_/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let _=v+c*p,b=v+c*(p+1),P=v+1+c*(p+1),C=v+1+c*p;d.push(_,b,C),d.push(b,P,C)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},N0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,O0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,H0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j0=`#ifdef USE_IRIDESCENCE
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
#endif`,$0=`#ifdef USE_BUMPMAP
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,sg=`#define PI 3.141592653589793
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
} // validated`,rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ag=`uniform bool receiveShadow;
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
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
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
#endif`,Dg=`struct PhysicalMaterial {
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
}`,Ng=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,kg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qg=`#if defined( USE_POINTS_UV )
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
#endif`,Xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$g=`#ifdef USE_MORPHNORMALS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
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
#endif`,sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,Ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ax=`#ifndef saturate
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`#include <common>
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
}`,kx=`#if DEPTH_PACKING == 3200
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
}`,Vx=`#define DISTANCE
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
}`,Gx=`#define DISTANCE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,$x=`uniform vec3 diffuse;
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define LAMBERT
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
}`,Kx=`#define MATCAP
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
}`,Qx=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,e_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,o_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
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
}`,u_=`uniform vec3 color;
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
}`,f_=`uniform float rotation;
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
}`,d_=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:N0,alphahash_pars_fragment:z0,alphamap_fragment:O0,alphamap_pars_fragment:F0,alphatest_fragment:B0,alphatest_pars_fragment:H0,aomap_fragment:k0,aomap_pars_fragment:V0,batching_pars_vertex:G0,batching_vertex:W0,begin_vertex:q0,beginnormal_vertex:X0,bsdfs:Y0,iridescence_fragment:j0,bumpmap_pars_fragment:$0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:Q0,color_fragment:tg,color_pars_fragment:eg,color_pars_vertex:ng,color_vertex:ig,common:sg,cube_uv_reflection_fragment:rg,defaultnormal_vertex:ag,displacementmap_pars_vertex:og,displacementmap_vertex:lg,emissivemap_fragment:cg,emissivemap_pars_fragment:hg,colorspace_fragment:ug,colorspace_pars_fragment:fg,envmap_fragment:dg,envmap_common_pars_fragment:pg,envmap_pars_fragment:mg,envmap_pars_vertex:gg,envmap_physical_pars_fragment:Rg,envmap_vertex:xg,fog_vertex:_g,fog_pars_vertex:vg,fog_fragment:yg,fog_pars_fragment:Mg,gradientmap_pars_fragment:bg,lightmap_fragment:Sg,lightmap_pars_fragment:Eg,lights_lambert_fragment:wg,lights_lambert_pars_fragment:Tg,lights_pars_begin:Ag,lights_toon_fragment:Cg,lights_toon_pars_fragment:Pg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Lg,lights_physical_fragment:Ug,lights_physical_pars_fragment:Dg,lights_fragment_begin:Ng,lights_fragment_maps:zg,lights_fragment_end:Og,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:Hg,logdepthbuf_vertex:kg,map_fragment:Vg,map_pars_fragment:Gg,map_particle_fragment:Wg,map_particle_pars_fragment:qg,metalnessmap_fragment:Xg,metalnessmap_pars_fragment:Yg,morphcolor_vertex:jg,morphnormal_vertex:$g,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:Kg,normal_fragment_maps:Qg,normal_pars_fragment:tx,normal_pars_vertex:ex,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:sx,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:ax,iridescence_pars_fragment:ox,opaque_fragment:lx,packing:cx,premultiplied_alpha_fragment:hx,project_vertex:ux,dithering_fragment:fx,dithering_pars_fragment:dx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:gx,shadowmap_pars_vertex:xx,shadowmap_vertex:_x,shadowmask_pars_fragment:vx,skinbase_vertex:yx,skinning_pars_vertex:Mx,skinning_vertex:bx,skinnormal_vertex:Sx,specularmap_fragment:Ex,specularmap_pars_fragment:wx,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ax,transmission_fragment:Rx,transmission_pars_fragment:Cx,uv_pars_fragment:Px,uv_pars_vertex:Ix,uv_vertex:Lx,worldpos_vertex:Ux,background_vert:Dx,background_frag:Nx,backgroundCube_vert:zx,backgroundCube_frag:Ox,cube_vert:Fx,cube_frag:Bx,depth_vert:Hx,depth_frag:kx,distanceRGBA_vert:Vx,distanceRGBA_frag:Gx,equirect_vert:Wx,equirect_frag:qx,linedashed_vert:Xx,linedashed_frag:Yx,meshbasic_vert:jx,meshbasic_frag:$x,meshlambert_vert:Zx,meshlambert_frag:Jx,meshmatcap_vert:Kx,meshmatcap_frag:Qx,meshnormal_vert:t_,meshnormal_frag:e_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:a_,meshtoon_frag:o_,points_vert:l_,points_frag:c_,shadow_vert:h_,shadow_frag:u_,sprite_vert:f_,sprite_frag:d_},mt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Tn={basic:{uniforms:je([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:je([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:je([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:je([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:je([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:je([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:je([mt.points,mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:je([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:je([mt.common,mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:je([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:je([mt.sprite,mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:je([mt.common,mt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:je([mt.lights,mt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Tn.physical={uniforms:je([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Ua={r:0,b:0,g:0};function p_(i,t,e,n,s,r,a){let o=new bt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(g,p){let v=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?x(o,l):_&&_.isColor&&(x(_,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Co)?(h===void 0&&(h=new Lt(new un(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Ds(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=se.getTransfer(_.colorSpace)!==ue,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Lt(new be(2,2),new Ke({name:"BackgroundMaterial",uniforms:Ds(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=se.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function x(g,p){g.getRGB(Ua,ed(i)),n.buffers.color.setClear(Ua.r,Ua.g,Ua.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),l=p,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(o,l)},render:m}}function m_(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=g(null),c=l,h=!1;function u(L,O,k,tt,Q){let J=!1;if(a){let at=x(tt,k,O);c!==at&&(c=at,d(c.object)),J=p(L,tt,k,Q),J&&v(L,tt,k,Q)}else{let at=O.wireframe===!0;(c.geometry!==tt.id||c.program!==k.id||c.wireframe!==at)&&(c.geometry=tt.id,c.program=k.id,c.wireframe=at,J=!0)}Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(J||h)&&(h=!1,N(L,O,k,tt),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(L){return n.isWebGL2?i.bindVertexArray(L):r.bindVertexArrayOES(L)}function m(L){return n.isWebGL2?i.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function x(L,O,k){let tt=k.wireframe===!0,Q=o[L.id];Q===void 0&&(Q={},o[L.id]=Q);let J=Q[O.id];J===void 0&&(J={},Q[O.id]=J);let at=J[tt];return at===void 0&&(at=g(f()),J[tt]=at),at}function g(L){let O=[],k=[],tt=[];for(let Q=0;Q<s;Q++)O[Q]=0,k[Q]=0,tt[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:k,attributeDivisors:tt,object:L,attributes:{},index:null}}function p(L,O,k,tt){let Q=c.attributes,J=O.attributes,at=0,nt=k.getAttributes();for(let gt in nt)if(nt[gt].location>=0){let F=Q[gt],et=J[gt];if(et===void 0&&(gt==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),gt==="instanceColor"&&L.instanceColor&&(et=L.instanceColor)),F===void 0||F.attribute!==et||et&&F.data!==et.data)return!0;at++}return c.attributesNum!==at||c.index!==tt}function v(L,O,k,tt){let Q={},J=O.attributes,at=0,nt=k.getAttributes();for(let gt in nt)if(nt[gt].location>=0){let F=J[gt];F===void 0&&(gt==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),gt==="instanceColor"&&L.instanceColor&&(F=L.instanceColor));let et={};et.attribute=F,F&&F.data&&(et.data=F.data),Q[gt]=et,at++}c.attributes=Q,c.attributesNum=at,c.index=tt}function _(){let L=c.newAttributes;for(let O=0,k=L.length;O<k;O++)L[O]=0}function b(L){P(L,0)}function P(L,O){let k=c.newAttributes,tt=c.enabledAttributes,Q=c.attributeDivisors;k[L]=1,tt[L]===0&&(i.enableVertexAttribArray(L),tt[L]=1),Q[L]!==O&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,O),Q[L]=O)}function C(){let L=c.newAttributes,O=c.enabledAttributes;for(let k=0,tt=O.length;k<tt;k++)O[k]!==L[k]&&(i.disableVertexAttribArray(k),O[k]=0)}function T(L,O,k,tt,Q,J,at){at===!0?i.vertexAttribIPointer(L,O,k,Q,J):i.vertexAttribPointer(L,O,k,tt,Q,J)}function N(L,O,k,tt){if(n.isWebGL2===!1&&(L.isInstancedMesh||tt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let Q=tt.attributes,J=k.getAttributes(),at=O.defaultAttributeValues;for(let nt in J){let gt=J[nt];if(gt.location>=0){let q=Q[nt];if(q===void 0&&(nt==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),nt==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let F=q.normalized,et=q.itemSize,ht=e.get(q);if(ht===void 0)continue;let ut=ht.buffer,St=ht.type,It=ht.bytesPerElement,Et=n.isWebGL2===!0&&(St===i.INT||St===i.UNSIGNED_INT||q.gpuType===Gf);if(q.isInterleavedBufferAttribute){let U=q.data,R=U.stride,K=q.offset;if(U.isInstancedInterleavedBuffer){for(let V=0;V<gt.locationSize;V++)P(gt.location+V,U.meshPerAttribute);L.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let V=0;V<gt.locationSize;V++)b(gt.location+V);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let V=0;V<gt.locationSize;V++)T(gt.location+V,et/gt.locationSize,St,F,R*It,(K+et/gt.locationSize*V)*It,Et)}else{if(q.isInstancedBufferAttribute){for(let U=0;U<gt.locationSize;U++)P(gt.location+U,q.meshPerAttribute);L.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let U=0;U<gt.locationSize;U++)b(gt.location+U);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let U=0;U<gt.locationSize;U++)T(gt.location+U,et/gt.locationSize,St,F,et*It,et/gt.locationSize*U*It,Et)}}else if(at!==void 0){let F=at[nt];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(gt.location,F);break;case 3:i.vertexAttrib3fv(gt.location,F);break;case 4:i.vertexAttrib4fv(gt.location,F);break;default:i.vertexAttrib1fv(gt.location,F)}}}}C()}function y(){Y();for(let L in o){let O=o[L];for(let k in O){let tt=O[k];for(let Q in tt)m(tt[Q].object),delete tt[Q];delete O[k]}delete o[L]}}function E(L){if(o[L.id]===void 0)return;let O=o[L.id];for(let k in O){let tt=O[k];for(let Q in tt)m(tt[Q].object),delete tt[Q];delete O[k]}delete o[L.id]}function z(L){for(let O in o){let k=o[O];if(k[L.id]===void 0)continue;let tt=k[L.id];for(let Q in tt)m(tt[Q].object),delete tt[Q];delete k[L.id]}}function Y(){ot(),h=!0,c!==l&&(c=l,d(c.object))}function ot(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:Y,resetDefaultState:ot,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfProgram:z,initAttributes:_,enableAttribute:b,disableUnusedAttributes:C}}function g_(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,m;if(s)d=i,m="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<f;m++)this.render(h[m],u[m]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x];e.update(m,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function x_(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,b=a||t.has("OES_texture_float"),P=_&&b,C=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:b,floatVertexTextures:P,maxSamples:C}}function __(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Mn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,b=p.clippingState||null;l.value=b,b=h(m,f,_,d);for(let P=0;P!==_;++P)b[P]=e[P];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,b=d;_!==x;++_,b+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function v_(i){let t=new WeakMap;function e(a,o){return o===Kl?a.mapping=Cs:o===Ql&&(a.mapping=Ps),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Kl||o===Ql)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new lc(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var lo=class extends ao{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ss=4,Ku=[.125,.215,.35,.446,.526,.582],zi=20,Ol=new lo,Qu=new bt,Fl=null,Bl=0,Hl=0,Di=(1+Math.sqrt(5))/2,xs=1/Di,tf=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Di,xs),new I(0,Di,-xs),new I(xs,0,Di),new I(-xs,0,Di),new I(Di,xs,0),new I(-Di,xs,0)],Ns=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Fl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fl,Bl,Hl),t.scissorTest=!1,Da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:Mr,format:ln,colorSpace:Zn,depthBuffer:!1},s=ef(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ef(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y_(r)),this._blurMaterial=M_(r,t,e)}return s}_compileMaterial(t){let e=new Lt(this._lodPlanes[0],t);this._renderer.compile(e,Ol)}_sceneToCubeUV(t,e,n,s){let o=new Ae(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Qu),h.toneMapping=pi,h.autoClear=!1;let d=new ge({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),m=new Lt(new un,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(Qu),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;Da(s,v*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Cs||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Lt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Da(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ol)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=tf[(s-1)%tf.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Lt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zi-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):zi;g>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zi}`);let p=[],v=0;for(let T=0;T<zi;++T){let N=T/x,y=Math.exp(-N*N/2);p.push(y),T===0?v+=y:T<g&&(v+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let b=this._sizeLods[s],P=3*b*(s>_-Ss?s-_+Ss:0),C=4*(this._cubeSize-b);Da(e,P,C,3*b,2*b),l.setRenderTarget(e),l.render(u,Ol)}};function y_(i){let t=[],e=[],n=[],s=i,r=i-Ss+1+Ku.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ss?l=Ku[a-i+Ss-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*d),_=new Float32Array(g*m*d),b=new Float32Array(p*m*d);for(let C=0;C<d;C++){let T=C%3*2/3-1,N=C>2?0:-1,y=[T,N,0,T+2/3,N,0,T+2/3,N+1,0,T,N,0,T+2/3,N+1,0,T,N+1,0];v.set(y,x*m*C),_.set(f,g*m*C);let E=[C,C,C,C,C,C];b.set(E,p*m*C)}let P=new ie;P.setAttribute("position",new qt(v,x)),P.setAttribute("uv",new qt(_,g)),P.setAttribute("faceIndex",new qt(b,p)),t.push(P),s>Ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ef(i,t,e){let n=new Jn(i,t,e);return n.texture.mapping=Co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Da(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function M_(i,t,e){let n=new Float32Array(zi),s=new I(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function nf(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function sf(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function b_(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Kl||l===Ql,h=l===Cs||l===Ps;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Ns(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ns(i));let f=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function S_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function E_(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,b=v.length;_<b;_+=3){let P=v[_+0],C=v[_+1],T=v[_+2];f.push(P,C,C,T,T,P)}}else if(m!==void 0){let v=m.array;x=m.version;for(let _=0,b=v.length/3-1;_<b;_+=3){let P=_+0,C=_+1,T=_+2;f.push(P,C,C,T,T,P)}}else return;let g=new(Qf(f)?ro:so)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function w_(i,t,e,n){let s=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function h(d,m){i.drawElements(r,m,o,d*l),e.update(m,r,1)}function u(d,m,x){if(x===0)return;let g,p;if(s)g=i,p="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,m,o,d*l,x),e.update(m,r,x)}function f(d,m,x){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<x;p++)this.render(d[p]/l,m[p]);else{g.multiDrawElementsWEBGL(r,m,0,o,d,0,x);let p=0;for(let v=0;v<x;v++)p+=m[v];e.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function T_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function A_(i,t){return i[0]-t[0]}function R_(i,t){return Math.abs(t[1])-Math.abs(i[1])}function C_(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new ae,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=d!==void 0?d.length:0,x=r.get(h);if(x===void 0||x.count!==m){let L=function(){Y.dispose(),r.delete(h),h.removeEventListener("dispose",L)};x!==void 0&&x.texture.dispose();let v=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],N=0;v===!0&&(N=1),_===!0&&(N=2),b===!0&&(N=3);let y=h.attributes.position.count*N,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let z=new Float32Array(y*E*4*m),Y=new io(z,y,E,m);Y.type=jn,Y.needsUpdate=!0;let ot=N*4;for(let O=0;O<m;O++){let k=P[O],tt=C[O],Q=T[O],J=y*E*4*O;for(let at=0;at<k.count;at++){let nt=at*ot;v===!0&&(a.fromBufferAttribute(k,at),z[J+nt+0]=a.x,z[J+nt+1]=a.y,z[J+nt+2]=a.z,z[J+nt+3]=0),_===!0&&(a.fromBufferAttribute(tt,at),z[J+nt+4]=a.x,z[J+nt+5]=a.y,z[J+nt+6]=a.z,z[J+nt+7]=0),b===!0&&(a.fromBufferAttribute(Q,at),z[J+nt+8]=a.x,z[J+nt+9]=a.y,z[J+nt+10]=a.z,z[J+nt+11]=Q.itemSize===4?a.w:1)}}x={count:m,texture:Y,size:new ct(y,E)},r.set(h,x),h.addEventListener("dispose",L)}let g=0;for(let v=0;v<f.length;v++)g+=f[v];let p=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,m=n[h.id];if(m===void 0||m.length!==d){m=[];for(let _=0;_<d;_++)m[_]=[_,0];n[h.id]=m}for(let _=0;_<d;_++){let b=m[_];b[0]=_,b[1]=f[_]}m.sort(R_);for(let _=0;_<8;_++)_<d&&m[_][1]?(o[_][0]=m[_][0],o[_][1]=m[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(A_);let x=h.morphAttributes.position,g=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let b=o[_],P=b[0],C=b[1];P!==Number.MAX_SAFE_INTEGER&&C?(x&&h.getAttribute("morphTarget"+_)!==x[P]&&h.setAttribute("morphTarget"+_,x[P]),g&&h.getAttribute("morphNormal"+_)!==g[P]&&h.setAttribute("morphNormal"+_,g[P]),s[_]=C,p+=C):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),g&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let v=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function P_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var co=class extends Be{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:Bi,h!==Bi&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Bi&&(n=fi),n===void 0&&h===Is&&(n=Fi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Fe,this.minFilter=l!==void 0?l:Fe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},id=new Be,sd=new co(1,1);sd.compareFunction=Kf;var rd=new io,ad=new ac,od=new oo,rf=[],af=[],of=new Float32Array(16),lf=new Float32Array(9),cf=new Float32Array(4);function Vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rf[s];if(r===void 0&&(r=new Float32Array(s),rf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Io(i,t){let e=af[t];e===void 0&&(e=new Int32Array(t),af[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function N_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;cf.set(n),i.uniformMatrix2fv(this.addr,!1,cf),Ce(e,n)}}function z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;lf.set(n),i.uniformMatrix3fv(this.addr,!1,lf),Ce(e,n)}}function O_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;of.set(n),i.uniformMatrix4fv(this.addr,!1,of),Ce(e,n)}}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function V_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function X_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?sd:id;e.setTexture2D(t||r,s)}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ad,s)}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||od,s)}function $_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rd,s)}function Z_(i){switch(i){case 5126:return I_;case 35664:return L_;case 35665:return U_;case 35666:return D_;case 35674:return N_;case 35675:return z_;case 35676:return O_;case 5124:case 35670:return F_;case 35667:case 35671:return B_;case 35668:case 35672:return H_;case 35669:case 35673:return k_;case 5125:return V_;case 36294:return G_;case 36295:return W_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return $_}}function J_(i,t){i.uniform1fv(this.addr,t)}function K_(i,t){let e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function Q_(i,t){let e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function tv(i,t){let e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function ev(i,t){let e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nv(i,t){let e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function iv(i,t){let e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sv(i,t){i.uniform1iv(this.addr,t)}function rv(i,t){i.uniform2iv(this.addr,t)}function av(i,t){i.uniform3iv(this.addr,t)}function ov(i,t){i.uniform4iv(this.addr,t)}function lv(i,t){i.uniform1uiv(this.addr,t)}function cv(i,t){i.uniform2uiv(this.addr,t)}function hv(i,t){i.uniform3uiv(this.addr,t)}function uv(i,t){i.uniform4uiv(this.addr,t)}function fv(i,t,e){let n=this.cache,s=t.length,r=Io(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||id,r[a])}function dv(i,t,e){let n=this.cache,s=t.length,r=Io(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ad,r[a])}function pv(i,t,e){let n=this.cache,s=t.length,r=Io(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||od,r[a])}function mv(i,t,e){let n=this.cache,s=t.length,r=Io(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||rd,r[a])}function gv(i){switch(i){case 5126:return J_;case 35664:return K_;case 35665:return Q_;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}var cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Z_(e.type)}},hc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gv(e.type)}},uc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function hf(i,t){i.seq.push(t),i.map[t.id]=t}function xv(i,t,e){let n=i.name,s=n.length;for(kl.lastIndex=0;;){let r=kl.exec(n),a=kl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hf(e,c===void 0?new cc(o,i,t):new hc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new uc(o),hf(e,u)),e=u}}}var Rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);xv(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function uf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _v=37297,vv=0;function yv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Mv(i){let t=se.getPrimaries(se.workingColorSpace),e=se.getPrimaries(i),n;switch(t===e?n="":t===Ka&&e===Ja?n="LinearDisplayP3ToLinearSRGB":t===Ja&&e===Ka&&(n="LinearSRGBToLinearDisplayP3"),i){case Zn:case Po:return[n,"LinearTransferOETF"];case ee:case Yc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ff(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+yv(i.getShaderSource(t),a)}else return s}function bv(i,t){let e=Mv(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Sv(i,t){let e;switch(t){case km:e="Linear";break;case Vm:e="Reinhard";break;case Gm:e="OptimizedCineon";break;case qc:e="ACESFilmic";break;case qm:e="AgX";break;case Wm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Ev(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Es).join(`
`)}function wv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Es).join(`
`)}function Tv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Av(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Es(i){return i!==""}function df(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(i){return i.replace(Rv,Pv)}var Cv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Pv(i,t){let e=Xt[t];if(e===void 0){let n=Cv.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fc(e)}var Iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mf(i){return i.replace(Iv,Lv)}function Lv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gf(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Uv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Dv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Ps:t="ENVMAP_TYPE_CUBE";break;case Co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Nv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ps:t="ENVMAP_MODE_REFRACTION";break}return t}function zv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case kf:t="ENVMAP_BLENDING_MULTIPLY";break;case Bm:t="ENVMAP_BLENDING_MIX";break;case Hm:t="ENVMAP_BLENDING_ADD";break}return t}function Ov(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Fv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Uv(e),c=Dv(e),h=Nv(e),u=zv(e),f=Ov(e),d=e.isWebGL2?"":Ev(e),m=wv(e),x=Tv(r),g=s.createProgram(),p,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Es).join(`
`),p.length>0&&(p+=`
`),v=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Es).join(`
`),v.length>0&&(v+=`
`)):(p=[gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),v=[d,gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==pi?Sv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,bv("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),a=fc(a),a=df(a,e),a=pf(a,e),o=fc(o),o=df(o,e),o=pf(o,e),a=mf(a),o=mf(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=_+p+a,P=_+v+o,C=uf(s,s.VERTEX_SHADER,b),T=uf(s,s.FRAGMENT_SHADER,P);s.attachShader(g,C),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function N(Y){if(i.debug.checkShaderErrors){let ot=s.getProgramInfoLog(g).trim(),L=s.getShaderInfoLog(C).trim(),O=s.getShaderInfoLog(T).trim(),k=!0,tt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,C,T);else{let Q=ff(s,C,"vertex"),J=ff(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+ot+`
`+Q+`
`+J)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(L===""||O==="")&&(tt=!1);tt&&(Y.diagnostics={runnable:k,programLog:ot,vertexShader:{log:L,prefix:p},fragmentShader:{log:O,prefix:v}})}s.deleteShader(C),s.deleteShader(T),y=new Rs(s,g),E=Av(s,g)}let y;this.getUniforms=function(){return y===void 0&&N(this),y};let E;this.getAttributes=function(){return E===void 0&&N(this),E};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(g,_v)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=T,this}var Bv=0,dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pc(t),e.set(t,n)),n}},pc=class{constructor(t){this.id=Bv++,this.code=t,this.usedTimes=0}};function Hv(i,t,e,n,s,r,a){let o=new br,l=new dc,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return y===0?"uv":`uv${y}`}function g(y,E,z,Y,ot){let L=Y.fog,O=ot.geometry,k=y.isMeshStandardMaterial?Y.environment:null,tt=(y.isMeshStandardMaterial?e:t).get(y.envMap||k),Q=tt&&tt.mapping===Co?tt.image.height:null,J=m[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let at=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,nt=at!==void 0?at.length:0,gt=0;O.morphAttributes.position!==void 0&&(gt=1),O.morphAttributes.normal!==void 0&&(gt=2),O.morphAttributes.color!==void 0&&(gt=3);let q,F,et,ht;if(J){let qe=Tn[J];q=qe.vertexShader,F=qe.fragmentShader}else q=y.vertexShader,F=y.fragmentShader,l.update(y),et=l.getVertexShaderID(y),ht=l.getFragmentShaderID(y);let ut=i.getRenderTarget(),St=ot.isInstancedMesh===!0,It=ot.isBatchedMesh===!0,Et=!!y.map,U=!!y.matcap,R=!!tt,K=!!y.aoMap,V=!!y.lightMap,Z=!!y.bumpMap,$=!!y.normalMap,At=!!y.displacementMap,xt=!!y.emissiveMap,S=!!y.metalnessMap,M=!!y.roughnessMap,B=y.anisotropy>0,lt=y.clearcoat>0,it=y.iridescence>0,st=y.sheen>0,Mt=y.transmission>0,dt=B&&!!y.anisotropyMap,yt=lt&&!!y.clearcoatMap,Pt=lt&&!!y.clearcoatNormalMap,Bt=lt&&!!y.clearcoatRoughnessMap,rt=it&&!!y.iridescenceMap,Ot=it&&!!y.iridescenceThicknessMap,Gt=st&&!!y.sheenColorMap,Nt=st&&!!y.sheenRoughnessMap,Rt=!!y.specularMap,Tt=!!y.specularColorMap,kt=!!y.specularIntensityMap,ne=Mt&&!!y.transmissionMap,xe=Mt&&!!y.thicknessMap,$t=!!y.gradientMap,pt=!!y.alphaMap,D=y.alphaTest>0,_t=!!y.alphaHash,vt=!!y.extensions,Ft=!!O.attributes.uv1,Ut=!!O.attributes.uv2,le=!!O.attributes.uv3,ce=pi;return y.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ce=i.toneMapping),{isWebGL2:h,shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:q,fragmentShader:F,defines:y.defines,customVertexShaderID:et,customFragmentShaderID:ht,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:It,instancing:St,instancingColor:St&&ot.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Zn,map:Et,matcap:U,envMap:R,envMapMode:R&&tt.mapping,envMapCubeUVHeight:Q,aoMap:K,lightMap:V,bumpMap:Z,normalMap:$,displacementMap:f&&At,emissiveMap:xt,normalMapObjectSpace:$&&y.normalMapType===s0,normalMapTangentSpace:$&&y.normalMapType===Jf,metalnessMap:S,roughnessMap:M,anisotropy:B,anisotropyMap:dt,clearcoat:lt,clearcoatMap:yt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:Bt,iridescence:it,iridescenceMap:rt,iridescenceThicknessMap:Ot,sheen:st,sheenColorMap:Gt,sheenRoughnessMap:Nt,specularMap:Rt,specularColorMap:Tt,specularIntensityMap:kt,transmission:Mt,transmissionMap:ne,thicknessMap:xe,gradientMap:$t,opaque:y.transparent===!1&&y.blending===Ts,alphaMap:pt,alphaTest:D,alphaHash:_t,combine:y.combine,mapUv:Et&&x(y.map.channel),aoMapUv:K&&x(y.aoMap.channel),lightMapUv:V&&x(y.lightMap.channel),bumpMapUv:Z&&x(y.bumpMap.channel),normalMapUv:$&&x(y.normalMap.channel),displacementMapUv:At&&x(y.displacementMap.channel),emissiveMapUv:xt&&x(y.emissiveMap.channel),metalnessMapUv:S&&x(y.metalnessMap.channel),roughnessMapUv:M&&x(y.roughnessMap.channel),anisotropyMapUv:dt&&x(y.anisotropyMap.channel),clearcoatMapUv:yt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&x(y.sheenRoughnessMap.channel),specularMapUv:Rt&&x(y.specularMap.channel),specularColorMapUv:Tt&&x(y.specularColorMap.channel),specularIntensityMapUv:kt&&x(y.specularIntensityMap.channel),transmissionMapUv:ne&&x(y.transmissionMap.channel),thicknessMapUv:xe&&x(y.thicknessMap.channel),alphaMapUv:pt&&x(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&($||B),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Ft,vertexUv2s:Ut,vertexUv3s:le,pointsUvs:ot.isPoints===!0&&!!O.attributes.uv&&(Et||pt),fog:!!L,useFog:y.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:ot.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:gt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Et&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===ue,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ge,flipSided:y.side===We,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:vt&&y.extensions.derivatives===!0,extensionFragDepth:vt&&y.extensions.fragDepth===!0,extensionDrawBuffers:vt&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:vt&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:vt&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function p(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)E.push(z),E.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(v(E,y),_(E,y),E.push(i.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function v(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function _(y,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),y.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),y.push(o.mask)}function b(y){let E=m[y.type],z;if(E){let Y=Tn[E];z=C0.clone(Y.uniforms)}else z=y.uniforms;return z}function P(y,E){let z;for(let Y=0,ot=c.length;Y<ot;Y++){let L=c[Y];if(L.cacheKey===E){z=L,++z.usedTimes;break}}return z===void 0&&(z=new Fv(i,E,y,r),c.push(z)),z}function C(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),y.destroy()}}function T(y){l.remove(y)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:P,releaseProgram:C,releaseShaderCache:T,programs:c,dispose:N}}function kv(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Vv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _f(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Vv),n.length>1&&n.sort(f||xf),s.length>1&&s.sort(f||xf)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Gv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new _f,i.set(n,[a])):s>=r.length?(a=new _f,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new bt};break;case"SpotLight":e={position:new I,direction:new I,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function qv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xv=0;function Yv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jv(i,t){let e=new Wv,n=qv(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new Kt,o=new Kt;function l(h,u){let f=0,d=0,m=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let x=0,g=0,p=0,v=0,_=0,b=0,P=0,C=0,T=0,N=0,y=0;h.sort(Yv);let E=u===!0?Math.PI:1;for(let Y=0,ot=h.length;Y<ot;Y++){let L=h[Y],O=L.color,k=L.intensity,tt=L.distance,Q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=O.r*k*E,d+=O.g*k*E,m+=O.b*k*E;else if(L.isLightProbe){for(let J=0;J<9;J++)s.probe[J].addScaledVector(L.sh.coefficients[J],k);y++}else if(L.isDirectionalLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity*E),L.castShadow){let at=L.shadow,nt=n.get(L);nt.shadowBias=at.bias,nt.shadowNormalBias=at.normalBias,nt.shadowRadius=at.radius,nt.shadowMapSize=at.mapSize,s.directionalShadow[x]=nt,s.directionalShadowMap[x]=Q,s.directionalShadowMatrix[x]=L.shadow.matrix,b++}s.directional[x]=J,x++}else if(L.isSpotLight){let J=e.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(O).multiplyScalar(k*E),J.distance=tt,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,s.spot[p]=J;let at=L.shadow;if(L.map&&(s.spotLightMap[T]=L.map,T++,at.updateMatrices(L),L.castShadow&&N++),s.spotLightMatrix[p]=at.matrix,L.castShadow){let nt=n.get(L);nt.shadowBias=at.bias,nt.shadowNormalBias=at.normalBias,nt.shadowRadius=at.radius,nt.shadowMapSize=at.mapSize,s.spotShadow[p]=nt,s.spotShadowMap[p]=Q,C++}p++}else if(L.isRectAreaLight){let J=e.get(L);J.color.copy(O).multiplyScalar(k),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),s.rectArea[v]=J,v++}else if(L.isPointLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity*E),J.distance=L.distance,J.decay=L.decay,L.castShadow){let at=L.shadow,nt=n.get(L);nt.shadowBias=at.bias,nt.shadowNormalBias=at.normalBias,nt.shadowRadius=at.radius,nt.shadowMapSize=at.mapSize,nt.shadowCameraNear=at.camera.near,nt.shadowCameraFar=at.camera.far,s.pointShadow[g]=nt,s.pointShadowMap[g]=Q,s.pointShadowMatrix[g]=L.shadow.matrix,P++}s.point[g]=J,g++}else if(L.isHemisphereLight){let J=e.get(L);J.skyColor.copy(L.color).multiplyScalar(k*E),J.groundColor.copy(L.groundColor).multiplyScalar(k*E),s.hemi[_]=J,_++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=m;let z=s.hash;(z.directionalLength!==x||z.pointLength!==g||z.spotLength!==p||z.rectAreaLength!==v||z.hemiLength!==_||z.numDirectionalShadows!==b||z.numPointShadows!==P||z.numSpotShadows!==C||z.numSpotMaps!==T||z.numLightProbes!==y)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=v,s.point.length=g,s.hemi.length=_,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=C+T-N,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=N,s.numLightProbes=y,z.directionalLength=x,z.pointLength=g,z.spotLength=p,z.rectAreaLength=v,z.hemiLength=_,z.numDirectionalShadows=b,z.numPointShadows=P,z.numSpotShadows=C,z.numSpotMaps=T,z.numLightProbes=y,s.version=Xv++)}function c(h,u){let f=0,d=0,m=0,x=0,g=0,p=u.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let b=h[v];if(b.isDirectionalLight){let P=s.directional[f];P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),f++}else if(b.isSpotLight){let P=s.spot[m];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let P=s.rectArea[x];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(p),o.identity(),a.copy(b.matrixWorld),a.premultiply(p),o.extractRotation(a),P.halfWidth.set(b.width*.5,0,0),P.halfHeight.set(0,b.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let P=s.point[d];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let P=s.hemi[g];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(p),g++}}}return{setup:l,setupView:c,state:s}}function vf(i,t){let e=new jv(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $v(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new vf(i,t),e.set(r,[l])):a>=o.length?(l=new vf(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var mc=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gc=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jv=`uniform sampler2D shadow_pass;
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
}`;function Kv(i,t,e){let n=new Sr,s=new ct,r=new ct,a=new ae,o=new mc({depthPacking:i0}),l=new gc,c={},h=e.maxTextureSize,u={[gi]:We,[We]:gi,[Ge]:Ge},f=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Zv,fragmentShader:Jv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ie;m.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Lt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hf;let p=this.type;this.render=function(C,T,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let y=i.getRenderTarget(),E=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(di),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let ot=p!==Xn&&this.type===Xn,L=p===Xn&&this.type!==Xn;for(let O=0,k=C.length;O<k;O++){let tt=C[O],Q=tt.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let J=Q.getFrameExtents();if(s.multiply(J),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,Q.mapSize.y=r.y)),Q.map===null||ot===!0||L===!0){let nt=this.type!==Xn?{minFilter:Fe,magFilter:Fe}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Jn(s.x,s.y,nt),Q.map.texture.name=tt.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let at=Q.getViewportCount();for(let nt=0;nt<at;nt++){let gt=Q.getViewport(nt);a.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),Y.viewport(a),Q.updateMatrices(tt,nt),n=Q.getFrustum(),b(T,N,Q.camera,tt,this.type)}Q.isPointLightShadow!==!0&&this.type===Xn&&v(Q,N),Q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,E,z)};function v(C,T){let N=t.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Jn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(T,null,N,f,x,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(T,null,N,d,x,null)}function _(C,T,N,y){let E=null,z=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(z!==void 0)E=z;else if(E=N.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let Y=E.uuid,ot=T.uuid,L=c[Y];L===void 0&&(L={},c[Y]=L);let O=L[ot];O===void 0&&(O=E.clone(),L[ot]=O,T.addEventListener("dispose",P)),E=O}if(E.visible=T.visible,E.wireframe=T.wireframe,y===Xn?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:u[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,N.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let Y=i.properties.get(E);Y.light=N}return E}function b(C,T,N,y,E){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&E===Xn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);let ot=t.update(C),L=C.material;if(Array.isArray(L)){let O=ot.groups;for(let k=0,tt=O.length;k<tt;k++){let Q=O[k],J=L[Q.materialIndex];if(J&&J.visible){let at=_(C,J,y,E);C.onBeforeShadow(i,C,T,N,ot,at,Q),i.renderBufferDirect(N,null,ot,at,C,Q),C.onAfterShadow(i,C,T,N,ot,at,Q)}}}else if(L.visible){let O=_(C,L,y,E);C.onBeforeShadow(i,C,T,N,ot,O,null),i.renderBufferDirect(N,null,ot,O,C,null),C.onAfterShadow(i,C,T,N,ot,O,null)}}let Y=C.children;for(let ot=0,L=Y.length;ot<L;ot++)b(Y[ot],T,N,y,E)}function P(C){C.target.removeEventListener("dispose",P);for(let N in c){let y=c[N],E=C.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}function Qv(i,t,e){let n=e.isWebGL2;function s(){let D=!1,_t=new ae,vt=null,Ft=new ae(0,0,0,0);return{setMask:function(Ut){vt!==Ut&&!D&&(i.colorMask(Ut,Ut,Ut,Ut),vt=Ut)},setLocked:function(Ut){D=Ut},setClear:function(Ut,le,ce,Le,qe){qe===!0&&(Ut*=Le,le*=Le,ce*=Le),_t.set(Ut,le,ce,Le),Ft.equals(_t)===!1&&(i.clearColor(Ut,le,ce,Le),Ft.copy(_t))},reset:function(){D=!1,vt=null,Ft.set(-1,0,0,0)}}}function r(){let D=!1,_t=null,vt=null,Ft=null;return{setTest:function(Ut){Ut?It(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(Ut){_t!==Ut&&!D&&(i.depthMask(Ut),_t=Ut)},setFunc:function(Ut){if(vt!==Ut){switch(Ut){case Lm:i.depthFunc(i.NEVER);break;case Um:i.depthFunc(i.ALWAYS);break;case Dm:i.depthFunc(i.LESS);break;case Ya:i.depthFunc(i.LEQUAL);break;case Nm:i.depthFunc(i.EQUAL);break;case zm:i.depthFunc(i.GEQUAL);break;case Om:i.depthFunc(i.GREATER);break;case Fm:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Ut}},setLocked:function(Ut){D=Ut},setClear:function(Ut){Ft!==Ut&&(i.clearDepth(Ut),Ft=Ut)},reset:function(){D=!1,_t=null,vt=null,Ft=null}}}function a(){let D=!1,_t=null,vt=null,Ft=null,Ut=null,le=null,ce=null,Le=null,qe=null;return{setTest:function(he){D||(he?It(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(he){_t!==he&&!D&&(i.stencilMask(he),_t=he)},setFunc:function(he,Xe,wn){(vt!==he||Ft!==Xe||Ut!==wn)&&(i.stencilFunc(he,Xe,wn),vt=he,Ft=Xe,Ut=wn)},setOp:function(he,Xe,wn){(le!==he||ce!==Xe||Le!==wn)&&(i.stencilOp(he,Xe,wn),le=he,ce=Xe,Le=wn)},setLocked:function(he){D=he},setClear:function(he){qe!==he&&(i.clearStencil(he),qe=he)},reset:function(){D=!1,_t=null,vt=null,Ft=null,Ut=null,le=null,ce=null,Le=null,qe=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,f={},d={},m=new WeakMap,x=[],g=null,p=!1,v=null,_=null,b=null,P=null,C=null,T=null,N=null,y=new bt(0,0,0),E=0,z=!1,Y=null,ot=null,L=null,O=null,k=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,J=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(at)[1]),Q=J>=1):at.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),Q=J>=2);let nt=null,gt={},q=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),et=new ae().fromArray(q),ht=new ae().fromArray(F);function ut(D,_t,vt,Ft){let Ut=new Uint8Array(4),le=i.createTexture();i.bindTexture(D,le),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<vt;ce++)n&&(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)?i.texImage3D(_t,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(_t+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return le}let St={};St[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(St[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),It(i.DEPTH_TEST),l.setFunc(Ya),xt(!1),S(Kh),It(i.CULL_FACE),$(di);function It(D){f[D]!==!0&&(i.enable(D),f[D]=!0)}function Et(D){f[D]!==!1&&(i.disable(D),f[D]=!1)}function U(D,_t){return d[D]!==_t?(i.bindFramebuffer(D,_t),d[D]=_t,n&&(D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_t),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_t)),!0):!1}function R(D,_t){let vt=x,Ft=!1;if(D)if(vt=m.get(_t),vt===void 0&&(vt=[],m.set(_t,vt)),D.isWebGLMultipleRenderTargets){let Ut=D.texture;if(vt.length!==Ut.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let le=0,ce=Ut.length;le<ce;le++)vt[le]=i.COLOR_ATTACHMENT0+le;vt.length=Ut.length,Ft=!0}}else vt[0]!==i.COLOR_ATTACHMENT0&&(vt[0]=i.COLOR_ATTACHMENT0,Ft=!0);else vt[0]!==i.BACK&&(vt[0]=i.BACK,Ft=!0);Ft&&(e.isWebGL2?i.drawBuffers(vt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(vt))}function K(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let V={[Ni]:i.FUNC_ADD,[xm]:i.FUNC_SUBTRACT,[_m]:i.FUNC_REVERSE_SUBTRACT};if(n)V[eu]=i.MIN,V[nu]=i.MAX;else{let D=t.get("EXT_blend_minmax");D!==null&&(V[eu]=D.MIN_EXT,V[nu]=D.MAX_EXT)}let Z={[vm]:i.ZERO,[ym]:i.ONE,[Mm]:i.SRC_COLOR,[Zl]:i.SRC_ALPHA,[Am]:i.SRC_ALPHA_SATURATE,[wm]:i.DST_COLOR,[Sm]:i.DST_ALPHA,[bm]:i.ONE_MINUS_SRC_COLOR,[Jl]:i.ONE_MINUS_SRC_ALPHA,[Tm]:i.ONE_MINUS_DST_COLOR,[Em]:i.ONE_MINUS_DST_ALPHA,[Rm]:i.CONSTANT_COLOR,[Cm]:i.ONE_MINUS_CONSTANT_COLOR,[Pm]:i.CONSTANT_ALPHA,[Im]:i.ONE_MINUS_CONSTANT_ALPHA};function $(D,_t,vt,Ft,Ut,le,ce,Le,qe,he){if(D===di){p===!0&&(Et(i.BLEND),p=!1);return}if(p===!1&&(It(i.BLEND),p=!0),D!==gm){if(D!==v||he!==z){if((_!==Ni||C!==Ni)&&(i.blendEquation(i.FUNC_ADD),_=Ni,C=Ni),he)switch(D){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xa:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,P=null,T=null,N=null,y.set(0,0,0),E=0,v=D,z=he}return}Ut=Ut||_t,le=le||vt,ce=ce||Ft,(_t!==_||Ut!==C)&&(i.blendEquationSeparate(V[_t],V[Ut]),_=_t,C=Ut),(vt!==b||Ft!==P||le!==T||ce!==N)&&(i.blendFuncSeparate(Z[vt],Z[Ft],Z[le],Z[ce]),b=vt,P=Ft,T=le,N=ce),(Le.equals(y)===!1||qe!==E)&&(i.blendColor(Le.r,Le.g,Le.b,qe),y.copy(Le),E=qe),v=D,z=!1}function At(D,_t){D.side===Ge?Et(i.CULL_FACE):It(i.CULL_FACE);let vt=D.side===We;_t&&(vt=!vt),xt(vt),D.blending===Ts&&D.transparent===!1?$(di):$(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),o.setMask(D.colorWrite);let Ft=D.stencilWrite;c.setTest(Ft),Ft&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),B(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(D){Y!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),Y=D)}function S(D){D!==pm?(It(i.CULL_FACE),D!==ot&&(D===Kh?i.cullFace(i.BACK):D===mm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),ot=D}function M(D){D!==L&&(Q&&i.lineWidth(D),L=D)}function B(D,_t,vt){D?(It(i.POLYGON_OFFSET_FILL),(O!==_t||k!==vt)&&(i.polygonOffset(_t,vt),O=_t,k=vt)):Et(i.POLYGON_OFFSET_FILL)}function lt(D){D?It(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function it(D){D===void 0&&(D=i.TEXTURE0+tt-1),nt!==D&&(i.activeTexture(D),nt=D)}function st(D,_t,vt){vt===void 0&&(nt===null?vt=i.TEXTURE0+tt-1:vt=nt);let Ft=gt[vt];Ft===void 0&&(Ft={type:void 0,texture:void 0},gt[vt]=Ft),(Ft.type!==D||Ft.texture!==_t)&&(nt!==vt&&(i.activeTexture(vt),nt=vt),i.bindTexture(D,_t||St[D]),Ft.type=D,Ft.texture=_t)}function Mt(){let D=gt[nt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function dt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Bt(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Gt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Nt(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function kt(D){et.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),et.copy(D))}function ne(D){ht.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ht.copy(D))}function xe(D,_t){let vt=u.get(_t);vt===void 0&&(vt=new WeakMap,u.set(_t,vt));let Ft=vt.get(D);Ft===void 0&&(Ft=i.getUniformBlockIndex(_t,D.name),vt.set(D,Ft))}function $t(D,_t){let Ft=u.get(_t).get(D);h.get(_t)!==Ft&&(i.uniformBlockBinding(_t,Ft,D.__bindingPointIndex),h.set(_t,Ft))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},nt=null,gt={},d={},m=new WeakMap,x=[],g=null,p=!1,v=null,_=null,b=null,P=null,C=null,T=null,N=null,y=new bt(0,0,0),E=0,z=!1,Y=null,ot=null,L=null,O=null,k=null,et.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:It,disable:Et,bindFramebuffer:U,drawBuffers:R,useProgram:K,setBlending:$,setMaterial:At,setFlipSided:xt,setCullFace:S,setLineWidth:M,setPolygonOffset:B,setScissorTest:lt,activeTexture:it,bindTexture:st,unbindTexture:Mt,compressedTexImage2D:dt,compressedTexImage3D:yt,texImage2D:Rt,texImage3D:Tt,updateUBOMapping:xe,uniformBlockBinding:$t,texStorage2D:Gt,texStorage3D:Nt,texSubImage2D:Pt,texSubImage3D:Bt,compressedTexSubImage2D:rt,compressedTexSubImage3D:Ot,scissor:kt,viewport:ne,reset:pt}}function ty(i,t,e,n,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,M){return d?new OffscreenCanvas(S,M):to("canvas")}function x(S,M,B,lt){let it=1;if((S.width>lt||S.height>lt)&&(it=lt/Math.max(S.width,S.height)),it<1||M===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){let st=M?sc:Math.floor,Mt=st(it*S.width),dt=st(it*S.height);u===void 0&&(u=m(Mt,dt));let yt=B?m(Mt,dt):u;return yt.width=Mt,yt.height=dt,yt.getContext("2d").drawImage(S,0,0,Mt,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+Mt+"x"+dt+")."),yt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function g(S){return Nu(S.width)&&Nu(S.height)}function p(S){return o?!1:S.wrapS!==bn||S.wrapT!==bn||S.minFilter!==Fe&&S.minFilter!==Je}function v(S,M){return S.generateMipmaps&&M&&S.minFilter!==Fe&&S.minFilter!==Je}function _(S){i.generateMipmap(S)}function b(S,M,B,lt,it=!1){if(o===!1)return M;if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let st=M;if(M===i.RED&&(B===i.FLOAT&&(st=i.R32F),B===i.HALF_FLOAT&&(st=i.R16F),B===i.UNSIGNED_BYTE&&(st=i.R8)),M===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(st=i.R8UI),B===i.UNSIGNED_SHORT&&(st=i.R16UI),B===i.UNSIGNED_INT&&(st=i.R32UI),B===i.BYTE&&(st=i.R8I),B===i.SHORT&&(st=i.R16I),B===i.INT&&(st=i.R32I)),M===i.RG&&(B===i.FLOAT&&(st=i.RG32F),B===i.HALF_FLOAT&&(st=i.RG16F),B===i.UNSIGNED_BYTE&&(st=i.RG8)),M===i.RGBA){let Mt=it?Za:se.getTransfer(lt);B===i.FLOAT&&(st=i.RGBA32F),B===i.HALF_FLOAT&&(st=i.RGBA16F),B===i.UNSIGNED_BYTE&&(st=Mt===ue?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function P(S,M,B){return v(S,B)===!0||S.isFramebufferTexture&&S.minFilter!==Fe&&S.minFilter!==Je?Math.log2(Math.max(M.width,M.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?M.mipmaps.length:1}function C(S){return S===Fe||S===su||S===ul?i.NEAREST:i.LINEAR}function T(S){let M=S.target;M.removeEventListener("dispose",T),y(M),M.isVideoTexture&&h.delete(M)}function N(S){let M=S.target;M.removeEventListener("dispose",N),z(M)}function y(S){let M=n.get(S);if(M.__webglInit===void 0)return;let B=S.source,lt=f.get(B);if(lt){let it=lt[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&E(S),Object.keys(lt).length===0&&f.delete(B)}n.remove(S)}function E(S){let M=n.get(S);i.deleteTexture(M.__webglTexture);let B=S.source,lt=f.get(B);delete lt[M.__cacheKey],a.memory.textures--}function z(S){let M=S.texture,B=n.get(S),lt=n.get(M);if(lt.__webglTexture!==void 0&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(B.__webglFramebuffer[it]))for(let st=0;st<B.__webglFramebuffer[it].length;st++)i.deleteFramebuffer(B.__webglFramebuffer[it][st]);else i.deleteFramebuffer(B.__webglFramebuffer[it]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[it])}else{if(Array.isArray(B.__webglFramebuffer))for(let it=0;it<B.__webglFramebuffer.length;it++)i.deleteFramebuffer(B.__webglFramebuffer[it]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let it=0;it<B.__webglColorRenderbuffer.length;it++)B.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[it]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let it=0,st=M.length;it<st;it++){let Mt=n.get(M[it]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(M[it])}n.remove(M),n.remove(S)}let Y=0;function ot(){Y=0}function L(){let S=Y;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),Y+=1,S}function O(S){let M=[];return M.push(S.wrapS),M.push(S.wrapT),M.push(S.wrapR||0),M.push(S.magFilter),M.push(S.minFilter),M.push(S.anisotropy),M.push(S.internalFormat),M.push(S.format),M.push(S.type),M.push(S.generateMipmaps),M.push(S.premultiplyAlpha),M.push(S.flipY),M.push(S.unpackAlignment),M.push(S.colorSpace),M.join()}function k(S,M){let B=n.get(S);if(S.isVideoTexture&&At(S),S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version){let lt=S.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(B,S,M);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+M)}function tt(S,M){let B=n.get(S);if(S.version>0&&B.__version!==S.version){et(B,S,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+M)}function Q(S,M){let B=n.get(S);if(S.version>0&&B.__version!==S.version){et(B,S,M);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+M)}function J(S,M){let B=n.get(S);if(S.version>0&&B.__version!==S.version){ht(B,S,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+M)}let at={[Rn]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[tc]:i.MIRRORED_REPEAT},nt={[Fe]:i.NEAREST,[su]:i.NEAREST_MIPMAP_NEAREST,[ul]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[Ym]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},gt={[r0]:i.NEVER,[u0]:i.ALWAYS,[a0]:i.LESS,[Kf]:i.LEQUAL,[o0]:i.EQUAL,[h0]:i.GEQUAL,[l0]:i.GREATER,[c0]:i.NOTEQUAL};function q(S,M,B){if(B?(i.texParameteri(S,i.TEXTURE_WRAP_S,at[M.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,at[M.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,at[M.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,nt[M.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,nt[M.minFilter])):(i.texParameteri(S,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(S,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==bn||M.wrapT!==bn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(S,i.TEXTURE_MAG_FILTER,C(M.magFilter)),i.texParameteri(S,i.TEXTURE_MIN_FILTER,C(M.minFilter)),M.minFilter!==Fe&&M.minFilter!==Je&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,gt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let lt=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===Fe||M.minFilter!==ul&&M.minFilter!==ki||M.type===jn&&t.has("OES_texture_float_linear")===!1||o===!1&&M.type===Mr&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(S,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function F(S,M){let B=!1;S.__webglInit===void 0&&(S.__webglInit=!0,M.addEventListener("dispose",T));let lt=M.source,it=f.get(lt);it===void 0&&(it={},f.set(lt,it));let st=O(M);if(st!==S.__cacheKey){it[st]===void 0&&(it[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),it[st].usedTimes++;let Mt=it[S.__cacheKey];Mt!==void 0&&(it[S.__cacheKey].usedTimes--,Mt.usedTimes===0&&E(M)),S.__cacheKey=st,S.__webglTexture=it[st].texture}return B}function et(S,M,B){let lt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(lt=i.TEXTURE_3D);let it=F(S,M),st=M.source;e.bindTexture(lt,S.__webglTexture,i.TEXTURE0+B);let Mt=n.get(st);if(st.version!==Mt.__version||it===!0){e.activeTexture(i.TEXTURE0+B);let dt=se.getPrimaries(se.workingColorSpace),yt=M.colorSpace===cn?null:se.getPrimaries(M.colorSpace),Pt=M.colorSpace===cn||dt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Bt=p(M)&&g(M.image)===!1,rt=x(M.image,Bt,!1,s.maxTextureSize);rt=xt(M,rt);let Ot=g(rt)||o,Gt=r.convert(M.format,M.colorSpace),Nt=r.convert(M.type),Rt=b(M.internalFormat,Gt,Nt,M.colorSpace,M.isVideoTexture);q(lt,M,Ot);let Tt,kt=M.mipmaps,ne=o&&M.isVideoTexture!==!0&&Rt!==$f,xe=Mt.__version===void 0||it===!0,$t=P(M,rt,Ot);if(M.isDepthTexture)Rt=i.DEPTH_COMPONENT,o?M.type===jn?Rt=i.DEPTH_COMPONENT32F:M.type===fi?Rt=i.DEPTH_COMPONENT24:M.type===Fi?Rt=i.DEPTH24_STENCIL8:Rt=i.DEPTH_COMPONENT16:M.type===jn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Bi&&Rt===i.DEPTH_COMPONENT&&M.type!==Xc&&M.type!==fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=fi,Nt=r.convert(M.type)),M.format===Is&&Rt===i.DEPTH_COMPONENT&&(Rt=i.DEPTH_STENCIL,M.type!==Fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Fi,Nt=r.convert(M.type))),xe&&(ne?e.texStorage2D(i.TEXTURE_2D,1,Rt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Rt,rt.width,rt.height,0,Gt,Nt,null));else if(M.isDataTexture)if(kt.length>0&&Ot){ne&&xe&&e.texStorage2D(i.TEXTURE_2D,$t,Rt,kt[0].width,kt[0].height);for(let pt=0,D=kt.length;pt<D;pt++)Tt=kt[pt],ne?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Tt.width,Tt.height,Gt,Nt,Tt.data):e.texImage2D(i.TEXTURE_2D,pt,Rt,Tt.width,Tt.height,0,Gt,Nt,Tt.data);M.generateMipmaps=!1}else ne?(xe&&e.texStorage2D(i.TEXTURE_2D,$t,Rt,rt.width,rt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,Gt,Nt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Rt,rt.width,rt.height,0,Gt,Nt,rt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ne&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,Rt,kt[0].width,kt[0].height,rt.depth);for(let pt=0,D=kt.length;pt<D;pt++)Tt=kt[pt],M.format!==ln?Gt!==null?ne?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Tt.width,Tt.height,rt.depth,Gt,Tt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,Rt,Tt.width,Tt.height,rt.depth,0,Tt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Tt.width,Tt.height,rt.depth,Gt,Nt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,Rt,Tt.width,Tt.height,rt.depth,0,Gt,Nt,Tt.data)}else{ne&&xe&&e.texStorage2D(i.TEXTURE_2D,$t,Rt,kt[0].width,kt[0].height);for(let pt=0,D=kt.length;pt<D;pt++)Tt=kt[pt],M.format!==ln?Gt!==null?ne?e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Tt.width,Tt.height,Gt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,Rt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Tt.width,Tt.height,Gt,Nt,Tt.data):e.texImage2D(i.TEXTURE_2D,pt,Rt,Tt.width,Tt.height,0,Gt,Nt,Tt.data)}else if(M.isDataArrayTexture)ne?(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,Rt,rt.width,rt.height,rt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Gt,Nt,rt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,rt.width,rt.height,rt.depth,0,Gt,Nt,rt.data);else if(M.isData3DTexture)ne?(xe&&e.texStorage3D(i.TEXTURE_3D,$t,Rt,rt.width,rt.height,rt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Gt,Nt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,rt.width,rt.height,rt.depth,0,Gt,Nt,rt.data);else if(M.isFramebufferTexture){if(xe)if(ne)e.texStorage2D(i.TEXTURE_2D,$t,Rt,rt.width,rt.height);else{let pt=rt.width,D=rt.height;for(let _t=0;_t<$t;_t++)e.texImage2D(i.TEXTURE_2D,_t,Rt,pt,D,0,Gt,Nt,null),pt>>=1,D>>=1}}else if(kt.length>0&&Ot){ne&&xe&&e.texStorage2D(i.TEXTURE_2D,$t,Rt,kt[0].width,kt[0].height);for(let pt=0,D=kt.length;pt<D;pt++)Tt=kt[pt],ne?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Gt,Nt,Tt):e.texImage2D(i.TEXTURE_2D,pt,Rt,Gt,Nt,Tt);M.generateMipmaps=!1}else ne?(xe&&e.texStorage2D(i.TEXTURE_2D,$t,Rt,rt.width,rt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Gt,Nt,rt)):e.texImage2D(i.TEXTURE_2D,0,Rt,Gt,Nt,rt);v(M,Ot)&&_(lt),Mt.__version=st.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function ht(S,M,B){if(M.image.length!==6)return;let lt=F(S,M),it=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+B);let st=n.get(it);if(it.version!==st.__version||lt===!0){e.activeTexture(i.TEXTURE0+B);let Mt=se.getPrimaries(se.workingColorSpace),dt=M.colorSpace===cn?null:se.getPrimaries(M.colorSpace),yt=M.colorSpace===cn||Mt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Pt=M.isCompressedTexture||M.image[0].isCompressedTexture,Bt=M.image[0]&&M.image[0].isDataTexture,rt=[];for(let pt=0;pt<6;pt++)!Pt&&!Bt?rt[pt]=x(M.image[pt],!1,!0,s.maxCubemapSize):rt[pt]=Bt?M.image[pt].image:M.image[pt],rt[pt]=xt(M,rt[pt]);let Ot=rt[0],Gt=g(Ot)||o,Nt=r.convert(M.format,M.colorSpace),Rt=r.convert(M.type),Tt=b(M.internalFormat,Nt,Rt,M.colorSpace),kt=o&&M.isVideoTexture!==!0,ne=st.__version===void 0||lt===!0,xe=P(M,Ot,Gt);q(i.TEXTURE_CUBE_MAP,M,Gt);let $t;if(Pt){kt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Tt,Ot.width,Ot.height);for(let pt=0;pt<6;pt++){$t=rt[pt].mipmaps;for(let D=0;D<$t.length;D++){let _t=$t[D];M.format!==ln?Nt!==null?kt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,D,0,0,_t.width,_t.height,Nt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,D,Tt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,D,0,0,_t.width,_t.height,Nt,Rt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,D,Tt,_t.width,_t.height,0,Nt,Rt,_t.data)}}}else{$t=M.mipmaps,kt&&ne&&($t.length>0&&xe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Tt,rt[0].width,rt[0].height));for(let pt=0;pt<6;pt++)if(Bt){kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,rt[pt].width,rt[pt].height,Nt,Rt,rt[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Tt,rt[pt].width,rt[pt].height,0,Nt,Rt,rt[pt].data);for(let D=0;D<$t.length;D++){let vt=$t[D].image[pt].image;kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,D+1,0,0,vt.width,vt.height,Nt,Rt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,D+1,Tt,vt.width,vt.height,0,Nt,Rt,vt.data)}}else{kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Nt,Rt,rt[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Tt,Nt,Rt,rt[pt]);for(let D=0;D<$t.length;D++){let _t=$t[D];kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,D+1,0,0,Nt,Rt,_t.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,D+1,Tt,Nt,Rt,_t.image[pt])}}}v(M,Gt)&&_(i.TEXTURE_CUBE_MAP),st.__version=it.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function ut(S,M,B,lt,it,st){let Mt=r.convert(B.format,B.colorSpace),dt=r.convert(B.type),yt=b(B.internalFormat,Mt,dt,B.colorSpace);if(!n.get(M).__hasExternalTextures){let Bt=Math.max(1,M.width>>st),rt=Math.max(1,M.height>>st);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,st,yt,Bt,rt,M.depth,0,Mt,dt,null):e.texImage2D(it,st,yt,Bt,rt,0,Mt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),$(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,it,n.get(B).__webglTexture,0,Z(M)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,it,n.get(B).__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(S,M,B){if(i.bindRenderbuffer(i.RENDERBUFFER,S),M.depthBuffer&&!M.stencilBuffer){let lt=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(B||$(M)){let it=M.depthTexture;it&&it.isDepthTexture&&(it.type===jn?lt=i.DEPTH_COMPONENT32F:it.type===fi&&(lt=i.DEPTH_COMPONENT24));let st=Z(M);$(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,lt,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,st,lt,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,lt,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,S)}else if(M.depthBuffer&&M.stencilBuffer){let lt=Z(M);B&&$(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,i.DEPTH24_STENCIL8,M.width,M.height):$(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,S)}else{let lt=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let it=0;it<lt.length;it++){let st=lt[it],Mt=r.convert(st.format,st.colorSpace),dt=r.convert(st.type),yt=b(st.internalFormat,Mt,dt,st.colorSpace),Pt=Z(M);B&&$(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,yt,M.width,M.height):$(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,yt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,yt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(S,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),k(M.depthTexture,0);let lt=n.get(M.depthTexture).__webglTexture,it=Z(M);if(M.depthTexture.format===Bi)$(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(M.depthTexture.format===Is)$(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Et(S){let M=n.get(S),B=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");It(M.__webglFramebuffer,S)}else if(B){M.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[lt]),M.__webglDepthbuffer[lt]=i.createRenderbuffer(),St(M.__webglDepthbuffer[lt],S,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),St(M.__webglDepthbuffer,S,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function U(S,M,B){let lt=n.get(S);M!==void 0&&ut(lt.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Et(S)}function R(S){let M=S.texture,B=n.get(S),lt=n.get(M);S.addEventListener("dispose",N),S.isWebGLMultipleRenderTargets!==!0&&(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=M.version,a.memory.textures++);let it=S.isWebGLCubeRenderTarget===!0,st=S.isWebGLMultipleRenderTargets===!0,Mt=g(S)||o;if(it){B.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(o&&M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[dt]=[];for(let yt=0;yt<M.mipmaps.length;yt++)B.__webglFramebuffer[dt][yt]=i.createFramebuffer()}else B.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let dt=0;dt<M.mipmaps.length;dt++)B.__webglFramebuffer[dt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(st)if(s.drawBuffers){let dt=S.texture;for(let yt=0,Pt=dt.length;yt<Pt;yt++){let Bt=n.get(dt[yt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&S.samples>0&&$(S)===!1){let dt=st?M:[M];B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let yt=0;yt<dt.length;yt++){let Pt=dt[yt];B.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[yt]);let Bt=r.convert(Pt.format,Pt.colorSpace),rt=r.convert(Pt.type),Ot=b(Pt.internalFormat,Bt,rt,Pt.colorSpace,S.isXRRenderTarget===!0),Gt=Z(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Ot,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,B.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),St(B.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),q(i.TEXTURE_CUBE_MAP,M,Mt);for(let dt=0;dt<6;dt++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let yt=0;yt<M.mipmaps.length;yt++)ut(B.__webglFramebuffer[dt][yt],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,yt);else ut(B.__webglFramebuffer[dt],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);v(M,Mt)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){let dt=S.texture;for(let yt=0,Pt=dt.length;yt<Pt;yt++){let Bt=dt[yt],rt=n.get(Bt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),q(i.TEXTURE_2D,Bt,Mt),ut(B.__webglFramebuffer,S,Bt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),v(Bt,Mt)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(o?dt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(dt,lt.__webglTexture),q(dt,M,Mt),o&&M.mipmaps&&M.mipmaps.length>0)for(let yt=0;yt<M.mipmaps.length;yt++)ut(B.__webglFramebuffer[yt],S,M,i.COLOR_ATTACHMENT0,dt,yt);else ut(B.__webglFramebuffer,S,M,i.COLOR_ATTACHMENT0,dt,0);v(M,Mt)&&_(dt),e.unbindTexture()}S.depthBuffer&&Et(S)}function K(S){let M=g(S)||o,B=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let lt=0,it=B.length;lt<it;lt++){let st=B[lt];if(v(st,M)){let Mt=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,dt=n.get(st).__webglTexture;e.bindTexture(Mt,dt),_(Mt),e.unbindTexture()}}}function V(S){if(o&&S.samples>0&&$(S)===!1){let M=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],B=S.width,lt=S.height,it=i.COLOR_BUFFER_BIT,st=[],Mt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(S),yt=S.isWebGLMultipleRenderTargets===!0;if(yt)for(let Pt=0;Pt<M.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Pt=0;Pt<M.length;Pt++){st.push(i.COLOR_ATTACHMENT0+Pt),S.depthBuffer&&st.push(Mt);let Bt=dt.__ignoreDepthValues!==void 0?dt.__ignoreDepthValues:!1;if(Bt===!1&&(S.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),yt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Pt]),Bt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Mt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Mt])),yt){let rt=n.get(M[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,B,lt,0,0,B,lt,it,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Pt=0;Pt<M.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Pt]);let Bt=n.get(M[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}}function Z(S){return Math.min(s.maxSamples,S.samples)}function $(S){let M=n.get(S);return o&&S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function At(S){let M=a.render.frame;h.get(S)!==M&&(h.set(S,M),S.update())}function xt(S,M){let B=S.colorSpace,lt=S.format,it=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===nc||B!==Zn&&B!==cn&&(se.getTransfer(B)===ue?o===!1?t.has("EXT_sRGB")===!0&&lt===ln?(S.format=nc,S.minFilter=Je,S.generateMipmaps=!1):M=eo.sRGBToLinear(M):(lt!==ln||it!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}this.allocateTextureUnit=L,this.resetTextureUnits=ot,this.setTexture2D=k,this.setTexture2DArray=tt,this.setTexture3D=Q,this.setTextureCube=J,this.rebindTextures=U,this.setupRenderTarget=R,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=$}function ey(i,t,e){let n=e.isWebGL2;function s(r,a=cn){let o,l=se.getTransfer(a);if(r===mi)return i.UNSIGNED_BYTE;if(r===Wf)return i.UNSIGNED_SHORT_4_4_4_4;if(r===qf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===jm)return i.BYTE;if(r===$m)return i.SHORT;if(r===Xc)return i.UNSIGNED_SHORT;if(r===Gf)return i.INT;if(r===fi)return i.UNSIGNED_INT;if(r===jn)return i.FLOAT;if(r===Mr)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Zm)return i.ALPHA;if(r===ln)return i.RGBA;if(r===Jm)return i.LUMINANCE;if(r===Km)return i.LUMINANCE_ALPHA;if(r===Bi)return i.DEPTH_COMPONENT;if(r===Is)return i.DEPTH_STENCIL;if(r===nc)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Qm)return i.RED;if(r===Xf)return i.RED_INTEGER;if(r===t0)return i.RG;if(r===Yf)return i.RG_INTEGER;if(r===jf)return i.RGBA_INTEGER;if(r===fl||r===dl||r===pl||r===ml)if(l===ue)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===fl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===dl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===pl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ml)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===fl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===dl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===pl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ml)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ru||r===au||r===ou||r===lu)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===ru)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===au)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ou)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===lu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===$f)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===cu||r===hu)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===cu)return l===ue?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===hu)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===uu||r===fu||r===du||r===pu||r===mu||r===gu||r===xu||r===_u||r===vu||r===yu||r===Mu||r===bu||r===Su||r===Eu)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===uu)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===fu)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===du)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===pu)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===mu)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===gu)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===xu)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===_u)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===vu)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===yu)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Mu)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===bu)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Su)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Eu)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===gl||r===wu||r===Tu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===gl)return l===ue?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Tu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===e0||r===Au||r===Ru||r===Cu)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===gl)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Au)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ru)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Cu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Fi?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var xc=class extends Ae{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},de=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},ny={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_c=class extends xi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=e.getContextAttributes(),g=null,p=null,v=[],_=[],b=new ct,P=null,C=new Ae;C.layers.enable(1),C.viewport=new ae;let T=new Ae;T.layers.enable(2),T.viewport=new ae;let N=[C,T],y=new xc;y.layers.enable(1),y.layers.enable(2);let E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let F=v[q];return F===void 0&&(F=new xr,v[q]=F),F.getTargetRaySpace()},this.getControllerGrip=function(q){let F=v[q];return F===void 0&&(F=new xr,v[q]=F),F.getGripSpace()},this.getHand=function(q){let F=v[q];return F===void 0&&(F=new xr,v[q]=F),F.getHandSpace()};function Y(q){let F=_.indexOf(q.inputSource);if(F===-1)return;let et=v[F];et!==void 0&&(et.update(q.inputSource,q.frame,c||a),et.dispatchEvent({type:q.type,data:q.inputSource}))}function ot(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",ot),s.removeEventListener("inputsourceschange",L);for(let q=0;q<v.length;q++){let F=_[q];F!==null&&(_[q]=null,v[q].disconnect(F))}E=null,z=null,t.setRenderTarget(g),d=null,f=null,u=null,s=null,p=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",ot),s.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let F={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Jn(d.framebufferWidth,d.framebufferHeight,{format:ln,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let F=null,et=null,ht=null;x.depth&&(ht=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=x.stencil?Is:Bi,et=x.stencil?Fi:fi);let ut={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new Jn(f.textureWidth,f.textureHeight,{format:ln,type:mi,depthTexture:new co(f.textureWidth,f.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let St=t.properties.get(p);St.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(q){for(let F=0;F<q.removed.length;F++){let et=q.removed[F],ht=_.indexOf(et);ht>=0&&(_[ht]=null,v[ht].disconnect(et))}for(let F=0;F<q.added.length;F++){let et=q.added[F],ht=_.indexOf(et);if(ht===-1){for(let St=0;St<v.length;St++)if(St>=_.length){_.push(et),ht=St;break}else if(_[St]===null){_[St]=et,ht=St;break}if(ht===-1)break}let ut=v[ht];ut&&ut.connect(et)}}let O=new I,k=new I;function tt(q,F,et){O.setFromMatrixPosition(F.matrixWorld),k.setFromMatrixPosition(et.matrixWorld);let ht=O.distanceTo(k),ut=F.projectionMatrix.elements,St=et.projectionMatrix.elements,It=ut[14]/(ut[10]-1),Et=ut[14]/(ut[10]+1),U=(ut[9]+1)/ut[5],R=(ut[9]-1)/ut[5],K=(ut[8]-1)/ut[0],V=(St[8]+1)/St[0],Z=It*K,$=It*V,At=ht/(-K+V),xt=At*-K;F.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(xt),q.translateZ(At),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let S=It+At,M=Et+At,B=Z-xt,lt=$+(ht-xt),it=U*Et/M*S,st=R*Et/M*S;q.projectionMatrix.makePerspective(B,lt,it,st,S,M),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function Q(q,F){F===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(F.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;y.near=T.near=C.near=q.near,y.far=T.far=C.far=q.far,(E!==y.near||z!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,z=y.far);let F=q.parent,et=y.cameras;Q(y,F);for(let ht=0;ht<et.length;ht++)Q(et[ht],F);et.length===2?tt(y,C,T):y.projectionMatrix.copy(C.projectionMatrix),J(q,y,F)};function J(q,F,et){et===null?q.matrix.copy(F.matrixWorld):(q.matrix.copy(et.matrixWorld),q.matrix.invert(),q.matrix.multiply(F.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(F.projectionMatrix),q.projectionMatrixInverse.copy(F.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ic*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)};let at=null;function nt(q,F){if(h=F.getViewerPose(c||a),m=F,h!==null){let et=h.views;d!==null&&(t.setRenderTargetFramebuffer(p,d.framebuffer),t.setRenderTarget(p));let ht=!1;et.length!==y.cameras.length&&(y.cameras.length=0,ht=!0);for(let ut=0;ut<et.length;ut++){let St=et[ut],It=null;if(d!==null)It=d.getViewport(St);else{let U=u.getViewSubImage(f,St);It=U.viewport,ut===0&&(t.setRenderTargetTextures(p,U.colorTexture,f.ignoreDepthValues?void 0:U.depthStencilTexture),t.setRenderTarget(p))}let Et=N[ut];Et===void 0&&(Et=new Ae,Et.layers.enable(ut),Et.viewport=new ae,N[ut]=Et),Et.matrix.fromArray(St.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(St.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(It.x,It.y,It.width,It.height),ut===0&&(y.matrix.copy(Et.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ht===!0&&y.cameras.push(Et)}}for(let et=0;et<v.length;et++){let ht=_[et],ut=v[et];ht!==null&&ut!==void 0&&ut.update(ht,F,c||a)}at&&at(q,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),m=null}let gt=new nd;gt.setAnimationLoop(nt),this.setAnimationLoop=function(q){at=q},this.dispose=function(){}}};function iy(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ed(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,_,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===We&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===We&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p).envMap;if(v&&(g.envMap.value=v,g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*_,e(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),t.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sy(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,_){let b=_.program;n.uniformBlockBinding(v,b)}function c(v,_){let b=s[v.id];b===void 0&&(m(v),b=h(v),s[v.id]=b,v.addEventListener("dispose",g));let P=_.program;n.updateUBOMapping(v,P);let C=t.render.frame;r[v.id]!==C&&(f(v),r[v.id]=C)}function h(v){let _=u();v.__bindingPointIndex=_;let b=i.createBuffer(),P=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,P,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,b),b}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],b=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let C=0,T=b.length;C<T;C++){let N=Array.isArray(b[C])?b[C]:[b[C]];for(let y=0,E=N.length;y<E;y++){let z=N[y];if(d(z,C,y,P)===!0){let Y=z.__offset,ot=Array.isArray(z.value)?z.value:[z.value],L=0;for(let O=0;O<ot.length;O++){let k=ot[O],tt=x(k);typeof k=="number"||typeof k=="boolean"?(z.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,Y+L,z.__data)):k.isMatrix3?(z.__data[0]=k.elements[0],z.__data[1]=k.elements[1],z.__data[2]=k.elements[2],z.__data[3]=0,z.__data[4]=k.elements[3],z.__data[5]=k.elements[4],z.__data[6]=k.elements[5],z.__data[7]=0,z.__data[8]=k.elements[6],z.__data[9]=k.elements[7],z.__data[10]=k.elements[8],z.__data[11]=0):(k.toArray(z.__data,L),L+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,_,b,P){let C=v.value,T=_+"_"+b;if(P[T]===void 0)return typeof C=="number"||typeof C=="boolean"?P[T]=C:P[T]=C.clone(),!0;{let N=P[T];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return P[T]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function m(v){let _=v.uniforms,b=0,P=16;for(let T=0,N=_.length;T<N;T++){let y=Array.isArray(_[T])?_[T]:[_[T]];for(let E=0,z=y.length;E<z;E++){let Y=y[E],ot=Array.isArray(Y.value)?Y.value:[Y.value];for(let L=0,O=ot.length;L<O;L++){let k=ot[L],tt=x(k),Q=b%P;Q!==0&&P-Q<tt.boundary&&(b+=P-Q),Y.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=b,b+=tt.storage}}}let C=b%P;return C>0&&(b+=P-C),v.__size=b,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Er=class{constructor(t={}){let{canvas:e=d0(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),m=new Int32Array(4),x=null,g=null,p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ee,this._useLegacyLights=!1,this.toneMapping=pi,this.toneMappingExposure=1;let _=this,b=!1,P=0,C=0,T=null,N=-1,y=null,E=new ae,z=new ae,Y=null,ot=new bt(0),L=0,O=e.width,k=e.height,tt=1,Q=null,J=null,at=new ae(0,0,O,k),nt=new ae(0,0,O,k),gt=!1,q=new Sr,F=!1,et=!1,ht=null,ut=new Kt,St=new ct,It=new I,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function U(){return T===null?tt:1}let R=n;function K(A,H){for(let W=0;W<A.length;W++){let X=A[W],G=e.getContext(X,H);if(G!==null)return G}return null}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gc}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",D,!1),e.addEventListener("webglcontextcreationerror",_t,!1),R===null){let H=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&H.shift(),R=K(H,A),R===null)throw K(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&R instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),R.getShaderPrecisionFormat===void 0&&(R.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let V,Z,$,At,xt,S,M,B,lt,it,st,Mt,dt,yt,Pt,Bt,rt,Ot,Gt,Nt,Rt,Tt,kt,ne;function xe(){V=new S_(R),Z=new x_(R,V,t),V.init(Z),Tt=new ey(R,V,Z),$=new Qv(R,V,Z),At=new T_(R),xt=new kv,S=new ty(R,V,$,xt,Z,Tt,At),M=new v_(_),B=new b_(_),lt=new D0(R,Z),kt=new m_(R,V,lt,Z),it=new E_(R,lt,At,kt),st=new P_(R,it,lt,At),Gt=new C_(R,Z,S),Bt=new __(xt),Mt=new Hv(_,M,B,V,Z,kt,Bt),dt=new iy(_,xt),yt=new Gv,Pt=new $v(V,Z),Ot=new p_(_,M,B,$,st,f,l),rt=new Kv(_,st,Z),ne=new sy(R,At,Z,$),Nt=new g_(R,V,At,Z),Rt=new w_(R,V,At,Z),At.programs=Mt.programs,_.capabilities=Z,_.extensions=V,_.properties=xt,_.renderLists=yt,_.shadowMap=rt,_.state=$,_.info=At}xe();let $t=new _c(_,R);this.xr=$t,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let A=V.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=V.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(A){A!==void 0&&(tt=A,this.setSize(O,k,!1))},this.getSize=function(A){return A.set(O,k)},this.setSize=function(A,H,W=!0){if($t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,k=H,e.width=Math.floor(A*tt),e.height=Math.floor(H*tt),W===!0&&(e.style.width=A+"px",e.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(O*tt,k*tt).floor()},this.setDrawingBufferSize=function(A,H,W){O=A,k=H,tt=W,e.width=Math.floor(A*W),e.height=Math.floor(H*W),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(at)},this.setViewport=function(A,H,W,X){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,H,W,X),$.viewport(E.copy(at).multiplyScalar(tt).floor())},this.getScissor=function(A){return A.copy(nt)},this.setScissor=function(A,H,W,X){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,H,W,X),$.scissor(z.copy(nt).multiplyScalar(tt).floor())},this.getScissorTest=function(){return gt},this.setScissorTest=function(A){$.setScissorTest(gt=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){J=A},this.getClearColor=function(A){return A.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(A=!0,H=!0,W=!0){let X=0;if(A){let G=!1;if(T!==null){let wt=T.texture.format;G=wt===jf||wt===Yf||wt===Xf}if(G){let wt=T.texture.type,Ct=wt===mi||wt===fi||wt===Xc||wt===Fi||wt===Wf||wt===qf,zt=Ot.getClearColor(),Ht=Ot.getClearAlpha(),jt=zt.r,Vt=zt.g,Wt=zt.b;Ct?(d[0]=jt,d[1]=Vt,d[2]=Wt,d[3]=Ht,R.clearBufferuiv(R.COLOR,0,d)):(m[0]=jt,m[1]=Vt,m[2]=Wt,m[3]=Ht,R.clearBufferiv(R.COLOR,0,m))}else X|=R.COLOR_BUFFER_BIT}H&&(X|=R.DEPTH_BUFFER_BIT),W&&(X|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",D,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),yt.dispose(),Pt.dispose(),xt.dispose(),M.dispose(),B.dispose(),st.dispose(),kt.dispose(),ne.dispose(),Mt.dispose(),$t.dispose(),$t.removeEventListener("sessionstart",qe),$t.removeEventListener("sessionend",he),ht&&(ht.dispose(),ht=null),Xe.stop()};function pt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=At.autoReset,H=rt.enabled,W=rt.autoUpdate,X=rt.needsUpdate,G=rt.type;xe(),At.autoReset=A,rt.enabled=H,rt.autoUpdate=W,rt.needsUpdate=X,rt.type=G}function _t(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function vt(A){let H=A.target;H.removeEventListener("dispose",vt),Ft(H)}function Ft(A){Ut(A),xt.remove(A)}function Ut(A){let H=xt.get(A).programs;H!==void 0&&(H.forEach(function(W){Mt.releaseProgram(W)}),A.isShaderMaterial&&Mt.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,W,X,G,wt){H===null&&(H=Et);let Ct=G.isMesh&&G.matrixWorld.determinant()<0,zt=lm(A,H,W,X,G);$.setMaterial(X,Ct);let Ht=W.index,jt=1;if(X.wireframe===!0){if(Ht=it.getWireframeAttribute(W),Ht===void 0)return;jt=2}let Vt=W.drawRange,Wt=W.attributes.position,Me=Vt.start*jt,nn=(Vt.start+Vt.count)*jt;wt!==null&&(Me=Math.max(Me,wt.start*jt),nn=Math.min(nn,(wt.start+wt.count)*jt)),Ht!==null?(Me=Math.max(Me,0),nn=Math.min(nn,Ht.count)):Wt!=null&&(Me=Math.max(Me,0),nn=Math.min(nn,Wt.count));let Ue=nn-Me;if(Ue<0||Ue===1/0)return;kt.setup(G,X,zt,W,Ht);let Hn,pe=Nt;if(Ht!==null&&(Hn=lt.get(Ht),pe=Rt,pe.setIndex(Hn)),G.isMesh)X.wireframe===!0?($.setLineWidth(X.wireframeLinewidth*U()),pe.setMode(R.LINES)):pe.setMode(R.TRIANGLES);else if(G.isLine){let Zt=X.linewidth;Zt===void 0&&(Zt=1),$.setLineWidth(Zt*U()),G.isLineSegments?pe.setMode(R.LINES):G.isLineLoop?pe.setMode(R.LINE_LOOP):pe.setMode(R.LINE_STRIP)}else G.isPoints?pe.setMode(R.POINTS):G.isSprite&&pe.setMode(R.TRIANGLES);if(G.isBatchedMesh)pe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)pe.renderInstances(Me,Ue,G.count);else if(W.isInstancedBufferGeometry){let Zt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ol=Math.min(W.instanceCount,Zt);pe.renderInstances(Me,Ue,ol)}else pe.render(Me,Ue)};function le(A,H,W){A.transparent===!0&&A.side===Ge&&A.forceSinglePass===!1?(A.side=We,A.needsUpdate=!0,fa(A,H,W),A.side=gi,A.needsUpdate=!0,fa(A,H,W),A.side=Ge):fa(A,H,W)}this.compile=function(A,H,W=null){W===null&&(W=A),g=Pt.get(W),g.init(),v.push(g),W.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),A!==W&&A.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights(_._useLegacyLights);let X=new Set;return A.traverse(function(G){let wt=G.material;if(wt)if(Array.isArray(wt))for(let Ct=0;Ct<wt.length;Ct++){let zt=wt[Ct];le(zt,W,G),X.add(zt)}else le(wt,W,G),X.add(wt)}),v.pop(),g=null,X},this.compileAsync=function(A,H,W=null){let X=this.compile(A,H,W);return new Promise(G=>{function wt(){if(X.forEach(function(Ct){xt.get(Ct).currentProgram.isReady()&&X.delete(Ct)}),X.size===0){G(A);return}setTimeout(wt,10)}V.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let ce=null;function Le(A){ce&&ce(A)}function qe(){Xe.stop()}function he(){Xe.start()}let Xe=new nd;Xe.setAnimationLoop(Le),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(A){ce=A,$t.setAnimationLoop(A),A===null?Xe.stop():Xe.start()},$t.addEventListener("sessionstart",qe),$t.addEventListener("sessionend",he),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),$t.enabled===!0&&$t.isPresenting===!0&&($t.cameraAutoUpdate===!0&&$t.updateCamera(H),H=$t.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,H,T),g=Pt.get(A,v.length),g.init(),v.push(g),ut.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),q.setFromProjectionMatrix(ut),et=this.localClippingEnabled,F=Bt.init(this.clippingPlanes,et),x=yt.get(A,p.length),x.init(),p.push(x),wn(A,H,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(Q,J),this.info.render.frame++,F===!0&&Bt.beginShadows();let W=g.state.shadowsArray;if(rt.render(W,A,H),F===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ot.render(x,A),g.setupLights(_._useLegacyLights),H.isArrayCamera){let X=H.cameras;for(let G=0,wt=X.length;G<wt;G++){let Ct=X[G];Xh(x,A,Ct,Ct.viewport)}}else Xh(x,A,H);T!==null&&(S.updateMultisampleRenderTarget(T),S.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(_,A,H),kt.resetDefaultState(),N=-1,y=null,v.pop(),v.length>0?g=v[v.length-1]:g=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function wn(A,H,W,X){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||q.intersectsSprite(A)){X&&It.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ut);let Ct=st.update(A),zt=A.material;zt.visible&&x.push(A,Ct,zt,W,It.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||q.intersectsObject(A))){let Ct=st.update(A),zt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),It.copy(A.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),It.copy(Ct.boundingSphere.center)),It.applyMatrix4(A.matrixWorld).applyMatrix4(ut)),Array.isArray(zt)){let Ht=Ct.groups;for(let jt=0,Vt=Ht.length;jt<Vt;jt++){let Wt=Ht[jt],Me=zt[Wt.materialIndex];Me&&Me.visible&&x.push(A,Ct,Me,W,It.z,Wt)}}else zt.visible&&x.push(A,Ct,zt,W,It.z,null)}}let wt=A.children;for(let Ct=0,zt=wt.length;Ct<zt;Ct++)wn(wt[Ct],H,W,X)}function Xh(A,H,W,X){let G=A.opaque,wt=A.transmissive,Ct=A.transparent;g.setupLightsView(W),F===!0&&Bt.setGlobalState(_.clippingPlanes,W),wt.length>0&&om(G,wt,H,W),X&&$.viewport(E.copy(X)),G.length>0&&ua(G,H,W),wt.length>0&&ua(wt,H,W),Ct.length>0&&ua(Ct,H,W),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function om(A,H,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;let wt=Z.isWebGL2;ht===null&&(ht=new Jn(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")?Mr:mi,minFilter:ki,samples:wt?4:0})),_.getDrawingBufferSize(St),wt?ht.setSize(St.x,St.y):ht.setSize(sc(St.x),sc(St.y));let Ct=_.getRenderTarget();_.setRenderTarget(ht),_.getClearColor(ot),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear();let zt=_.toneMapping;_.toneMapping=pi,ua(A,W,X),S.updateMultisampleRenderTarget(ht),S.updateRenderTargetMipmap(ht);let Ht=!1;for(let jt=0,Vt=H.length;jt<Vt;jt++){let Wt=H[jt],Me=Wt.object,nn=Wt.geometry,Ue=Wt.material,Hn=Wt.group;if(Ue.side===Ge&&Me.layers.test(X.layers)){let pe=Ue.side;Ue.side=We,Ue.needsUpdate=!0,Yh(Me,W,X,nn,Ue,Hn),Ue.side=pe,Ue.needsUpdate=!0,Ht=!0}}Ht===!0&&(S.updateMultisampleRenderTarget(ht),S.updateRenderTargetMipmap(ht)),_.setRenderTarget(Ct),_.setClearColor(ot,L),_.toneMapping=zt}function ua(A,H,W){let X=H.isScene===!0?H.overrideMaterial:null;for(let G=0,wt=A.length;G<wt;G++){let Ct=A[G],zt=Ct.object,Ht=Ct.geometry,jt=X===null?Ct.material:X,Vt=Ct.group;zt.layers.test(W.layers)&&Yh(zt,H,W,Ht,jt,Vt)}}function Yh(A,H,W,X,G,wt){A.onBeforeRender(_,H,W,X,G,wt),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(_,H,W,X,A,wt),G.transparent===!0&&G.side===Ge&&G.forceSinglePass===!1?(G.side=We,G.needsUpdate=!0,_.renderBufferDirect(W,H,X,G,A,wt),G.side=gi,G.needsUpdate=!0,_.renderBufferDirect(W,H,X,G,A,wt),G.side=Ge):_.renderBufferDirect(W,H,X,G,A,wt),A.onAfterRender(_,H,W,X,G,wt)}function fa(A,H,W){H.isScene!==!0&&(H=Et);let X=xt.get(A),G=g.state.lights,wt=g.state.shadowsArray,Ct=G.state.version,zt=Mt.getParameters(A,G.state,wt,H,W),Ht=Mt.getProgramCacheKey(zt),jt=X.programs;X.environment=A.isMeshStandardMaterial?H.environment:null,X.fog=H.fog,X.envMap=(A.isMeshStandardMaterial?B:M).get(A.envMap||X.environment),jt===void 0&&(A.addEventListener("dispose",vt),jt=new Map,X.programs=jt);let Vt=jt.get(Ht);if(Vt!==void 0){if(X.currentProgram===Vt&&X.lightsStateVersion===Ct)return $h(A,zt),Vt}else zt.uniforms=Mt.getUniforms(A),A.onBuild(W,zt,_),A.onBeforeCompile(zt,_),Vt=Mt.acquireProgram(zt,Ht),jt.set(Ht,Vt),X.uniforms=zt.uniforms;let Wt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Wt.clippingPlanes=Bt.uniform),$h(A,zt),X.needsLights=hm(A),X.lightsStateVersion=Ct,X.needsLights&&(Wt.ambientLightColor.value=G.state.ambient,Wt.lightProbe.value=G.state.probe,Wt.directionalLights.value=G.state.directional,Wt.directionalLightShadows.value=G.state.directionalShadow,Wt.spotLights.value=G.state.spot,Wt.spotLightShadows.value=G.state.spotShadow,Wt.rectAreaLights.value=G.state.rectArea,Wt.ltc_1.value=G.state.rectAreaLTC1,Wt.ltc_2.value=G.state.rectAreaLTC2,Wt.pointLights.value=G.state.point,Wt.pointLightShadows.value=G.state.pointShadow,Wt.hemisphereLights.value=G.state.hemi,Wt.directionalShadowMap.value=G.state.directionalShadowMap,Wt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Wt.spotShadowMap.value=G.state.spotShadowMap,Wt.spotLightMatrix.value=G.state.spotLightMatrix,Wt.spotLightMap.value=G.state.spotLightMap,Wt.pointShadowMap.value=G.state.pointShadowMap,Wt.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=Vt,X.uniformsList=null,Vt}function jh(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=Rs.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function $h(A,H){let W=xt.get(A);W.outputColorSpace=H.outputColorSpace,W.batching=H.batching,W.instancing=H.instancing,W.instancingColor=H.instancingColor,W.skinning=H.skinning,W.morphTargets=H.morphTargets,W.morphNormals=H.morphNormals,W.morphColors=H.morphColors,W.morphTargetsCount=H.morphTargetsCount,W.numClippingPlanes=H.numClippingPlanes,W.numIntersection=H.numClipIntersection,W.vertexAlphas=H.vertexAlphas,W.vertexTangents=H.vertexTangents,W.toneMapping=H.toneMapping}function lm(A,H,W,X,G){H.isScene!==!0&&(H=Et),S.resetTextureUnits();let wt=H.fog,Ct=X.isMeshStandardMaterial?H.environment:null,zt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Zn,Ht=(X.isMeshStandardMaterial?B:M).get(X.envMap||Ct),jt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Vt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Wt=!!W.morphAttributes.position,Me=!!W.morphAttributes.normal,nn=!!W.morphAttributes.color,Ue=pi;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ue=_.toneMapping);let Hn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pe=Hn!==void 0?Hn.length:0,Zt=xt.get(X),ol=g.state.lights;if(F===!0&&(et===!0||A!==y)){let an=A===y&&X.id===N;Bt.setState(X,A,an)}let _e=!1;X.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==ol.state.version||Zt.outputColorSpace!==zt||G.isBatchedMesh&&Zt.batching===!1||!G.isBatchedMesh&&Zt.batching===!0||G.isInstancedMesh&&Zt.instancing===!1||!G.isInstancedMesh&&Zt.instancing===!0||G.isSkinnedMesh&&Zt.skinning===!1||!G.isSkinnedMesh&&Zt.skinning===!0||G.isInstancedMesh&&Zt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Zt.instancingColor===!1&&G.instanceColor!==null||Zt.envMap!==Ht||X.fog===!0&&Zt.fog!==wt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Bt.numPlanes||Zt.numIntersection!==Bt.numIntersection)||Zt.vertexAlphas!==jt||Zt.vertexTangents!==Vt||Zt.morphTargets!==Wt||Zt.morphNormals!==Me||Zt.morphColors!==nn||Zt.toneMapping!==Ue||Z.isWebGL2===!0&&Zt.morphTargetsCount!==pe)&&(_e=!0):(_e=!0,Zt.__version=X.version);let Ri=Zt.currentProgram;_e===!0&&(Ri=fa(X,H,G));let Zh=!1,rr=!1,ll=!1,He=Ri.getUniforms(),Ci=Zt.uniforms;if($.useProgram(Ri.program)&&(Zh=!0,rr=!0,ll=!0),X.id!==N&&(N=X.id,rr=!0),Zh||y!==A){He.setValue(R,"projectionMatrix",A.projectionMatrix),He.setValue(R,"viewMatrix",A.matrixWorldInverse);let an=He.map.cameraPosition;an!==void 0&&an.setValue(R,It.setFromMatrixPosition(A.matrixWorld)),Z.logarithmicDepthBuffer&&He.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&He.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,rr=!0,ll=!0)}if(G.isSkinnedMesh){He.setOptional(R,G,"bindMatrix"),He.setOptional(R,G,"bindMatrixInverse");let an=G.skeleton;an&&(Z.floatVertexTextures?(an.boneTexture===null&&an.computeBoneTexture(),He.setValue(R,"boneTexture",an.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(He.setOptional(R,G,"batchingTexture"),He.setValue(R,"batchingTexture",G._matricesTexture,S));let cl=W.morphAttributes;if((cl.position!==void 0||cl.normal!==void 0||cl.color!==void 0&&Z.isWebGL2===!0)&&Gt.update(G,W,Ri),(rr||Zt.receiveShadow!==G.receiveShadow)&&(Zt.receiveShadow=G.receiveShadow,He.setValue(R,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ci.envMap.value=Ht,Ci.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),rr&&(He.setValue(R,"toneMappingExposure",_.toneMappingExposure),Zt.needsLights&&cm(Ci,ll),wt&&X.fog===!0&&dt.refreshFogUniforms(Ci,wt),dt.refreshMaterialUniforms(Ci,X,tt,k,ht),Rs.upload(R,jh(Zt),Ci,S)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Rs.upload(R,jh(Zt),Ci,S),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&He.setValue(R,"center",G.center),He.setValue(R,"modelViewMatrix",G.modelViewMatrix),He.setValue(R,"normalMatrix",G.normalMatrix),He.setValue(R,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let an=X.uniformsGroups;for(let hl=0,um=an.length;hl<um;hl++)if(Z.isWebGL2){let Jh=an[hl];ne.update(Jh,Ri),ne.bind(Jh,Ri)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ri}function cm(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function hm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,H,W){xt.get(A.texture).__webglTexture=H,xt.get(A.depthTexture).__webglTexture=W;let X=xt.get(A);X.__hasExternalTextures=!0,X.__hasExternalTextures&&(X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||V.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,H){let W=xt.get(A);W.__webglFramebuffer=H,W.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,W=0){T=A,P=H,C=W;let X=!0,G=null,wt=!1,Ct=!1;if(A){let Ht=xt.get(A);Ht.__useDefaultFramebuffer!==void 0?($.bindFramebuffer(R.FRAMEBUFFER,null),X=!1):Ht.__webglFramebuffer===void 0?S.setupRenderTarget(A):Ht.__hasExternalTextures&&S.rebindTextures(A,xt.get(A.texture).__webglTexture,xt.get(A.depthTexture).__webglTexture);let jt=A.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Ct=!0);let Vt=xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Vt[H])?G=Vt[H][W]:G=Vt[H],wt=!0):Z.isWebGL2&&A.samples>0&&S.useMultisampledRTT(A)===!1?G=xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Vt)?G=Vt[W]:G=Vt,E.copy(A.viewport),z.copy(A.scissor),Y=A.scissorTest}else E.copy(at).multiplyScalar(tt).floor(),z.copy(nt).multiplyScalar(tt).floor(),Y=gt;if($.bindFramebuffer(R.FRAMEBUFFER,G)&&Z.drawBuffers&&X&&$.drawBuffers(A,G),$.viewport(E),$.scissor(z),$.setScissorTest(Y),wt){let Ht=xt.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ht.__webglTexture,W)}else if(Ct){let Ht=xt.get(A.texture),jt=H||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ht.__webglTexture,W||0,jt)}N=-1},this.readRenderTargetPixels=function(A,H,W,X,G,wt,Ct){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ct!==void 0&&(zt=zt[Ct]),zt){$.bindFramebuffer(R.FRAMEBUFFER,zt);try{let Ht=A.texture,jt=Ht.format,Vt=Ht.type;if(jt!==ln&&Tt.convert(jt)!==R.getParameter(R.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Wt=Vt===Mr&&(V.has("EXT_color_buffer_half_float")||Z.isWebGL2&&V.has("EXT_color_buffer_float"));if(Vt!==mi&&Tt.convert(Vt)!==R.getParameter(R.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Vt===jn&&(Z.isWebGL2||V.has("OES_texture_float")||V.has("WEBGL_color_buffer_float")))&&!Wt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-X&&W>=0&&W<=A.height-G&&R.readPixels(H,W,X,G,Tt.convert(jt),Tt.convert(Vt),wt)}finally{let Ht=T!==null?xt.get(T).__webglFramebuffer:null;$.bindFramebuffer(R.FRAMEBUFFER,Ht)}}},this.copyFramebufferToTexture=function(A,H,W=0){let X=Math.pow(2,-W),G=Math.floor(H.image.width*X),wt=Math.floor(H.image.height*X);S.setTexture2D(H,0),R.copyTexSubImage2D(R.TEXTURE_2D,W,0,0,A.x,A.y,G,wt),$.unbindTexture()},this.copyTextureToTexture=function(A,H,W,X=0){let G=H.image.width,wt=H.image.height,Ct=Tt.convert(W.format),zt=Tt.convert(W.type);S.setTexture2D(W,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,W.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,W.unpackAlignment),H.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,X,A.x,A.y,G,wt,Ct,zt,H.image.data):H.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,X,A.x,A.y,H.mipmaps[0].width,H.mipmaps[0].height,Ct,H.mipmaps[0].data):R.texSubImage2D(R.TEXTURE_2D,X,A.x,A.y,Ct,zt,H.image),X===0&&W.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),$.unbindTexture()},this.copyTextureToTexture3D=function(A,H,W,X,G=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let wt=A.max.x-A.min.x+1,Ct=A.max.y-A.min.y+1,zt=A.max.z-A.min.z+1,Ht=Tt.convert(X.format),jt=Tt.convert(X.type),Vt;if(X.isData3DTexture)S.setTexture3D(X,0),Vt=R.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)S.setTexture2DArray(X,0),Vt=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,X.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,X.unpackAlignment);let Wt=R.getParameter(R.UNPACK_ROW_LENGTH),Me=R.getParameter(R.UNPACK_IMAGE_HEIGHT),nn=R.getParameter(R.UNPACK_SKIP_PIXELS),Ue=R.getParameter(R.UNPACK_SKIP_ROWS),Hn=R.getParameter(R.UNPACK_SKIP_IMAGES),pe=W.isCompressedTexture?W.mipmaps[G]:W.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,pe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,A.min.x),R.pixelStorei(R.UNPACK_SKIP_ROWS,A.min.y),R.pixelStorei(R.UNPACK_SKIP_IMAGES,A.min.z),W.isDataTexture||W.isData3DTexture?R.texSubImage3D(Vt,G,H.x,H.y,H.z,wt,Ct,zt,Ht,jt,pe.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),R.compressedTexSubImage3D(Vt,G,H.x,H.y,H.z,wt,Ct,zt,Ht,pe.data)):R.texSubImage3D(Vt,G,H.x,H.y,H.z,wt,Ct,zt,Ht,jt,pe),R.pixelStorei(R.UNPACK_ROW_LENGTH,Wt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Me),R.pixelStorei(R.UNPACK_SKIP_PIXELS,nn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ue),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Hn),G===0&&X.generateMipmaps&&R.generateMipmap(Vt),$.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?S.setTextureCube(A,0):A.isData3DTexture?S.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?S.setTexture2DArray(A,0):S.setTexture2D(A,0),$.unbindTexture()},this.resetState=function(){P=0,C=0,T=null,$.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Yc?"display-p3":"srgb",e.unpackColorSpace=se.workingColorSpace===Po?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ee?Hi:Zf}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Hi?ee:Zn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},vc=class extends Er{};vc.prototype.isWebGL1Renderer=!0;var ho=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_i=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},zs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ec,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ye=new I,Vi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wr=class extends Kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_s,hr=new I,vs=new I,ys=new I,Ms=new ct,ur=new ct,ld=new Kt,Na=new I,fr=new I,za=new I,yf=new ct,Vl=new ct,Mf=new ct,uo=class extends Ee{constructor(t=new wr){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zs(e,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new Vi(n,3,0,!1)),_s.setAttribute("uv",new Vi(n,2,3,!1))}this.geometry=_s,this.material=t,this.center=new ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vs.setFromMatrixScale(this.matrixWorld),ld.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vs.multiplyScalar(-ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Oa(Na.set(-.5,-.5,0),ys,a,vs,s,r),Oa(fr.set(.5,-.5,0),ys,a,vs,s,r),Oa(za.set(.5,.5,0),ys,a,vs,s,r),yf.set(0,0),Vl.set(1,0),Mf.set(1,1);let o=t.ray.intersectTriangle(Na,fr,za,!1,hr);if(o===null&&(Oa(fr.set(-.5,.5,0),ys,a,vs,s,r),Vl.set(0,1),o=t.ray.intersectTriangle(Na,za,fr,!1,hr),o===null))return;let l=t.ray.origin.distanceTo(hr);l<t.near||l>t.far||e.push({distance:l,point:hr.clone(),uv:Oi.getInterpolation(hr,Na,fr,za,yf,Vl,Mf,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Oa(i,t,e,n,s,r){Ms.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ur.x=r*Ms.x-s*Ms.y,ur.y=s*Ms.x+r*Ms.y):ur.copy(Ms),i.copy(t),i.x+=ur.x,i.y+=ur.y,i.applyMatrix4(ld)}var bf=new I,Sf=new ae,Ef=new ae,ry=new I,wf=new Kt,Fa=new I,Gl=new hn,Tf=new Kt,Wl=new Ls,fo=class extends Lt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=iu,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gl.copy(this.boundingSphere),Gl.applyMatrix4(s),t.ray.intersectsSphere(Gl)!==!1&&(Tf.copy(s).invert(),Wl.copy(t.ray).applyMatrix4(Tf),!(this.boundingBox!==null&&Wl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Wl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ae,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Sf.fromBufferAttribute(s.attributes.skinIndex,t),Ef.fromBufferAttribute(s.attributes.skinWeight,t),bf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Ef.getComponent(r);if(a!==0){let o=Sf.getComponent(r);wf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(ry.copy(bf).applyMatrix4(wf),a)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}},Tr=class extends Ee{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ar=class extends Be{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Fe,h=Fe,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Af=new Kt,ay=new Kt,po=class i{constructor(t=[],e=[]){this.uuid=An(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:ay;Af.multiplyMatrices(o,e[r]),Af.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ar(e,t,t,ln,jn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Tr),this.bones.push(a),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Rr=class extends qt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bs=new Kt,Rf=new Kt,Ba=[],Cf=new Pn,oy=new Kt,dr=new Lt,pr=new hn,mo=class extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,oy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),Cf.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(Cf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),pr.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),Rf.multiplyMatrices(n,bs),dr.matrixWorld=Rf,dr.raycast(t,Ba);for(let a=0,o=Ba.length;a<o;a++){let l=Ba[a];l.instanceId=r,l.object=this,e.push(l)}Ba.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Cr=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pf=new Kt,yc=new Ls,Ha=new hn,ka=new I,Os=class extends Ee{constructor(t=new ie,e=new Cr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,t.ray.intersectsSphere(Ha)===!1)return;Pf.copy(s).invert(),yc.copy(t.ray).applyMatrix4(Pf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);ka.fromBufferAttribute(u,g),If(ka,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)ka.fromBufferAttribute(u,m),If(ka,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function If(i,t,e,n,s,r,a){let o=yc.distanceSqToPoint(i);if(o<e){let l=new I;yc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var Qe=class extends Be{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],a=[],o=new I,l=new Kt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Pr=class extends fn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){let n=e||new ct,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mc=class extends Pr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $c(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Va=new I,ql=new $c,Xl=new $c,Yl=new $c,bc=class extends fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Va.subVectors(s[0],s[1]).add(s[0]),c=Va);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Va),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ql.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),Xl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),Yl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Xl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Yl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ql.calc(l),Xl.calc(l),Yl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function ly(i,t){let e=1-i;return e*e*t}function cy(i,t){return 2*(1-i)*i*t}function hy(i,t){return i*i*t}function _r(i,t,e,n){return ly(i,t)+cy(i,e)+hy(i,n)}function uy(i,t){let e=1-i;return e*e*e*t}function fy(i,t){let e=1-i;return 3*e*e*i*t}function dy(i,t){return 3*(1-i)*i*i*t}function py(i,t){return i*i*i*t}function vr(i,t,e,n,s){return uy(i,t)+fy(i,e)+dy(i,n)+py(i,s)}var go=class extends fn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(t,s.x,r.x,a.x,o.x),vr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sc=class extends fn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(t,s.x,r.x,a.x,o.x),vr(t,s.y,r.y,a.y,o.y),vr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xo=class extends fn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ec=class extends fn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends fn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(t,s.x,r.x,a.x),_r(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends fn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(t,s.x,r.x,a.x),_r(t,s.y,r.y,a.y),_r(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Lf(o,l.x,c.x,h.x,u.x),Lf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Tc=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:bc,CubicBezierCurve:go,CubicBezierCurve3:Sc,EllipseCurve:Pr,LineCurve:xo,LineCurve3:Ec,QuadraticBezierCurve:_o,QuadraticBezierCurve3:wc,SplineCurve:vo}),Ac=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Tc[s.type]().fromJSON(s))}return this}},Ir=class extends Ac{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xo(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _o(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new go(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new vo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Pr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gi=class i extends ie{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,f=new ct,d=new I,m=new I,x=new I,g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let v=0;v<=e;v++){let _=n+v*h*s,b=Math.sin(_),P=Math.cos(_);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*b,u.y=t[C].y,u.z=t[C].x*P,a.push(u.x,u.y,u.z),f.x=v/e,f.y=C/(t.length-1),o.push(f.x,f.y);let T=l[3*C+0]*b,N=l[3*C+1],y=l[3*C+0]*P;c.push(T,N,y)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let b=_+v*t.length,P=b,C=b+t.length,T=b+t.length+1,N=b+1;r.push(P,C,N),r.push(T,N,C)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("uv",new Qt(o,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},yo=class i extends Gi{constructor(t=1,e=1,n=4,s=8){let r=new Ir;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Mo=class i extends ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Lr=class i extends ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function v(){let b=new I,P=new I,C=0,T=(e-t)/n;for(let N=0;N<=r;N++){let y=[],E=N/r,z=E*(e-t)+t;for(let Y=0;Y<=s;Y++){let ot=Y/s,L=ot*l+o,O=Math.sin(L),k=Math.cos(L);P.x=z*O,P.y=-E*n+g,P.z=z*k,u.push(P.x,P.y,P.z),b.set(O,T,k).normalize(),f.push(b.x,b.y,b.z),d.push(ot,1-E),y.push(m++)}x.push(y)}for(let N=0;N<s;N++)for(let y=0;y<r;y++){let E=x[y][N],z=x[y+1][N],Y=x[y+1][N+1],ot=x[y][N+1];h.push(E,z,ot),h.push(z,Y,ot),C+=6}c.addGroup(p,C,0),p+=C}function _(b){let P=m,C=new ct,T=new I,N=0,y=b===!0?t:e,E=b===!0?1:-1;for(let Y=1;Y<=s;Y++)u.push(0,g*E,0),f.push(0,E,0),d.push(.5,.5),m++;let z=m;for(let Y=0;Y<=s;Y++){let L=Y/s*l+o,O=Math.cos(L),k=Math.sin(L);T.x=y*k,T.y=g*E,T.z=y*O,u.push(T.x,T.y,T.z),f.push(0,E,0),C.x=O*.5+.5,C.y=k*.5*E+.5,d.push(C.x,C.y),m++}for(let Y=0;Y<s;Y++){let ot=P+Y,L=z+Y;b===!0?h.push(L,L+1,ot):h.push(L+1,L,ot),N+=3}c.addGroup(p,N,b===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wi=class i extends Lr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bo=class i extends ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new I,b=new I,P=new I;for(let C=0;C<e.length;C+=3)d(e[C+0],_),d(e[C+1],b),d(e[C+2],P),l(_,b,P,v)}function l(v,_,b,P){let C=P+1,T=[];for(let N=0;N<=C;N++){T[N]=[];let y=v.clone().lerp(b,N/C),E=_.clone().lerp(b,N/C),z=C-N;for(let Y=0;Y<=z;Y++)Y===0&&N===C?T[N][Y]=y:T[N][Y]=y.clone().lerp(E,Y/z)}for(let N=0;N<C;N++)for(let y=0;y<2*(C-N)-1;y++){let E=Math.floor(y/2);y%2===0?(f(T[N][E+1]),f(T[N+1][E]),f(T[N][E])):(f(T[N][E+1]),f(T[N+1][E+1]),f(T[N+1][E]))}}function c(v){let _=new I;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(v),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function h(){let v=new I;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let b=g(v)/2/Math.PI+.5,P=p(v)/Math.PI+.5;a.push(b,1-P)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let _=a[v+0],b=a[v+2],P=a[v+4],C=Math.max(_,b,P),T=Math.min(_,b,P);C>.9&&T<.1&&(_<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),P<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let b=v*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function m(){let v=new I,_=new I,b=new I,P=new I,C=new ct,T=new ct,N=new ct;for(let y=0,E=0;y<r.length;y+=9,E+=6){v.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),b.set(r[y+6],r[y+7],r[y+8]),C.set(a[E+0],a[E+1]),T.set(a[E+2],a[E+3]),N.set(a[E+4],a[E+5]),P.copy(v).add(_).add(b).divideScalar(3);let z=g(P);x(C,E+0,v,z),x(T,E+2,_,z),x(N,E+4,b,z)}}function x(v,_,b,P){P<0&&v.x===1&&(a[_]=v.x-1),b.x===0&&b.z===0&&(a[_]=P/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ur=class extends Ir{constructor(t){super(t),this.uuid=An(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ir().fromJSON(s))}return this}},my={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=yy(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)u=i[m],f=i[m+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Dr(r,a,e,o,l,d,0),a}};function cd(i,t,e,n,s){let r,a;if(s===Iy(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Uf(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Uf(r,i[r],i[r+1],a);return a&&Lo(a,a.next)&&(zr(a),a=a.next),a}function qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Lo(e,e.next)||me(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Dr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&wy(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?xy(i,n,s,r):gy(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),zr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=_y(qi(i),t,e),Dr(i,t,e,n,s,r,2)):a===2&&vy(i,t,e,n,s,r):Dr(qi(i),t,e,n,s,r,1);break}}}function gy(i){let t=i.prev,e=i,n=i.next;if(me(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ws(s,o,r,l,a,c,m.x,m.y)&&me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xy(i,t,e,n){let s=i.prev,r=i,a=i.next;if(me(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,x=o>l?o>c?o:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=Rc(d,m,t,e,n),v=Rc(x,g,t,e,n),_=i.prevZ,b=i.nextZ;for(;_&&_.z>=p&&b&&b.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&ws(o,h,l,u,c,f,_.x,_.y)&&me(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&ws(o,h,l,u,c,f,b.x,b.y)&&me(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&ws(o,h,l,u,c,f,_.x,_.y)&&me(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=v;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&ws(o,h,l,u,c,f,b.x,b.y)&&me(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function _y(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Lo(s,r)&&hd(s,n,n.next,r)&&Nr(s,r)&&Nr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),zr(n),zr(n.next),n=i=r),n=n.next}while(n!==i);return qi(n)}function vy(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ry(a,o)){let l=ud(a,o);a=qi(a,a.next),l=qi(l,l.next),Dr(a,t,e,n,s,r,0),Dr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function yy(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=cd(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Ay(c));for(s.sort(My),r=0;r<s.length;r++)e=by(s[r],e);return e}function My(i,t){return i.x-t.x}function by(i,t){let e=Sy(i,t);if(!e)return t;let n=ud(e,i);return qi(n,n.next),qi(e,e.next)}function Sy(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ws(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Nr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ey(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Ey(i,t){return me(i.prev,i,t.prev)<0&&me(t.next,i,i.next)<0}function wy(i,t,e,n){let s=i;do s.z===0&&(s.z=Rc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ty(s)}function Ty(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Rc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ay(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ws(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ry(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cy(i,t)&&(Nr(i,t)&&Nr(t,i)&&Py(i,t)&&(me(i.prev,i,t.prev)||me(i,t.prev,t))||Lo(i,t)&&me(i.prev,i,i.next)>0&&me(t.prev,t,t.next)>0)}function me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Lo(i,t){return i.x===t.x&&i.y===t.y}function hd(i,t,e,n){let s=Wa(me(i,t,e)),r=Wa(me(i,t,n)),a=Wa(me(e,n,i)),o=Wa(me(e,n,t));return!!(s!==r&&a!==o||s===0&&Ga(i,e,t)||r===0&&Ga(i,n,t)||a===0&&Ga(e,i,n)||o===0&&Ga(e,t,n))}function Ga(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wa(i){return i>0?1:i<0?-1:0}function Cy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Nr(i,t){return me(i.prev,i,i.next)<0?me(i,t,i.next)>=0&&me(i,i.prev,t)>=0:me(i,t,i.prev)<0||me(i,i.next,t)<0}function Py(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ud(i,t){let e=new Cc(i.i,i.x,i.y),n=new Cc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Uf(i,t,e,n){let s=new Cc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Iy(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var yr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Df(t),Nf(n,t);let a=t.length;e.forEach(Df);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Nf(n,e[l]);let o=my.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Df(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var So=class i extends ie{constructor(t=new Ur([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Ly,_,b=!1,P,C,T,N;p&&(_=p.getSpacedPoints(h),b=!0,f=!1,P=p.computeFrenetFrames(h,!1),C=new I,T=new I,N=new I),f||(g=0,d=0,m=0,x=0);let y=o.extractPoints(c),E=y.shape,z=y.holes;if(!yr.isClockWise(E)){E=E.reverse();for(let R=0,K=z.length;R<K;R++){let V=z[R];yr.isClockWise(V)&&(z[R]=V.reverse())}}let ot=yr.triangulateShape(E,z),L=E;for(let R=0,K=z.length;R<K;R++){let V=z[R];E=E.concat(V)}function O(R,K,V){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(K,V)}let k=E.length,tt=ot.length;function Q(R,K,V){let Z,$,At,xt=R.x-K.x,S=R.y-K.y,M=V.x-R.x,B=V.y-R.y,lt=xt*xt+S*S,it=xt*B-S*M;if(Math.abs(it)>Number.EPSILON){let st=Math.sqrt(lt),Mt=Math.sqrt(M*M+B*B),dt=K.x-S/st,yt=K.y+xt/st,Pt=V.x-B/Mt,Bt=V.y+M/Mt,rt=((Pt-dt)*B-(Bt-yt)*M)/(xt*B-S*M);Z=dt+xt*rt-R.x,$=yt+S*rt-R.y;let Ot=Z*Z+$*$;if(Ot<=2)return new ct(Z,$);At=Math.sqrt(Ot/2)}else{let st=!1;xt>Number.EPSILON?M>Number.EPSILON&&(st=!0):xt<-Number.EPSILON?M<-Number.EPSILON&&(st=!0):Math.sign(S)===Math.sign(B)&&(st=!0),st?(Z=-S,$=xt,At=Math.sqrt(lt)):(Z=xt,$=S,At=Math.sqrt(lt/2))}return new ct(Z/At,$/At)}let J=[];for(let R=0,K=L.length,V=K-1,Z=R+1;R<K;R++,V++,Z++)V===K&&(V=0),Z===K&&(Z=0),J[R]=Q(L[R],L[V],L[Z]);let at=[],nt,gt=J.concat();for(let R=0,K=z.length;R<K;R++){let V=z[R];nt=[];for(let Z=0,$=V.length,At=$-1,xt=Z+1;Z<$;Z++,At++,xt++)At===$&&(At=0),xt===$&&(xt=0),nt[Z]=Q(V[Z],V[At],V[xt]);at.push(nt),gt=gt.concat(nt)}for(let R=0;R<g;R++){let K=R/g,V=d*Math.cos(K*Math.PI/2),Z=m*Math.sin(K*Math.PI/2)+x;for(let $=0,At=L.length;$<At;$++){let xt=O(L[$],J[$],Z);ut(xt.x,xt.y,-V)}for(let $=0,At=z.length;$<At;$++){let xt=z[$];nt=at[$];for(let S=0,M=xt.length;S<M;S++){let B=O(xt[S],nt[S],Z);ut(B.x,B.y,-V)}}}let q=m+x;for(let R=0;R<k;R++){let K=f?O(E[R],gt[R],q):E[R];b?(T.copy(P.normals[0]).multiplyScalar(K.x),C.copy(P.binormals[0]).multiplyScalar(K.y),N.copy(_[0]).add(T).add(C),ut(N.x,N.y,N.z)):ut(K.x,K.y,0)}for(let R=1;R<=h;R++)for(let K=0;K<k;K++){let V=f?O(E[K],gt[K],q):E[K];b?(T.copy(P.normals[R]).multiplyScalar(V.x),C.copy(P.binormals[R]).multiplyScalar(V.y),N.copy(_[R]).add(T).add(C),ut(N.x,N.y,N.z)):ut(V.x,V.y,u/h*R)}for(let R=g-1;R>=0;R--){let K=R/g,V=d*Math.cos(K*Math.PI/2),Z=m*Math.sin(K*Math.PI/2)+x;for(let $=0,At=L.length;$<At;$++){let xt=O(L[$],J[$],Z);ut(xt.x,xt.y,u+V)}for(let $=0,At=z.length;$<At;$++){let xt=z[$];nt=at[$];for(let S=0,M=xt.length;S<M;S++){let B=O(xt[S],nt[S],Z);b?ut(B.x,B.y+_[h-1].y,_[h-1].x+V):ut(B.x,B.y,u+V)}}}F(),et();function F(){let R=s.length/3;if(f){let K=0,V=k*K;for(let Z=0;Z<tt;Z++){let $=ot[Z];St($[2]+V,$[1]+V,$[0]+V)}K=h+g*2,V=k*K;for(let Z=0;Z<tt;Z++){let $=ot[Z];St($[0]+V,$[1]+V,$[2]+V)}}else{for(let K=0;K<tt;K++){let V=ot[K];St(V[2],V[1],V[0])}for(let K=0;K<tt;K++){let V=ot[K];St(V[0]+k*h,V[1]+k*h,V[2]+k*h)}}n.addGroup(R,s.length/3-R,0)}function et(){let R=s.length/3,K=0;ht(L,K),K+=L.length;for(let V=0,Z=z.length;V<Z;V++){let $=z[V];ht($,K),K+=$.length}n.addGroup(R,s.length/3-R,1)}function ht(R,K){let V=R.length;for(;--V>=0;){let Z=V,$=V-1;$<0&&($=R.length-1);for(let At=0,xt=h+g*2;At<xt;At++){let S=k*At,M=k*(At+1),B=K+Z+S,lt=K+$+S,it=K+$+M,st=K+Z+M;It(B,lt,it,st)}}}function ut(R,K,V){l.push(R),l.push(K),l.push(V)}function St(R,K,V){Et(R),Et(K),Et(V);let Z=s.length/3,$=v.generateTopUV(n,s,Z-3,Z-2,Z-1);U($[0]),U($[1]),U($[2])}function It(R,K,V,Z){Et(R),Et(K),Et(Z),Et(K),Et(V),Et(Z);let $=s.length/3,At=v.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);U(At[0]),U(At[1]),U(At[3]),U(At[1]),U(At[2]),U(At[3])}function Et(R){s.push(l[R*3+0]),s.push(l[R*3+1]),s.push(l[R*3+2])}function U(R){r.push(R.x),r.push(R.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Uy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Tc[s.type]().fromJSON(s)),new i(n,t.options)}},Ly={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-u),new ct(f,1-m),new ct(x,1-p)]:[new ct(o,1-l),new ct(h,1-u),new ct(d,1-m),new ct(g,1-p)]}};function Uy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Eo=class i extends bo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},wo=class i extends bo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var In=class i extends ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,f=new I,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],_=p/n,b=0;p===0&&a===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let P=0;P<=e;P++){let C=P/e;u.x=-t*Math.cos(s+C*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+C*r)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(C+b,1-_),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let _=h[p][v+1],b=h[p][v],P=h[p+1][v],C=h[p+1][v+1];(p!==0||a>0)&&d.push(_,b,C),(p!==n-1||l<Math.PI)&&d.push(b,P,C)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fs=class i extends ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,v=(s+1)*d+m;a.push(x,g,v),a.push(g,p,v)}this.setIndex(a),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var we=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jf,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$e=class extends we{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function qa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Dy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pu,endingEnd:Pu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Iu:r=t,o=2*e-n;break;case Lu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Iu:a=t,l=2*n-e;break;case Lu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,b=d*g-d*x;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+v*a[c+P]+_*a[l+P]+b*a[u+P];return r}},Ic=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Lc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qa(e,this.TimeBufferType),this.values=qa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qa(t.times,Array),values:qa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ja:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case xl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return xl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Dy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=$a;var Xi=class extends Sn{};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=ja;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends Sn{};Uc.prototype.ValueTypeName="color";var Dc=class extends Sn{};Dc.prototype.ValueTypeName="number";var Nc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Or=class extends Sn{InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.DefaultInterpolation=$a;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Sn{};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=ja;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Sn{};zc.prototype.ValueTypeName="vector";var Oc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Ny=new Oc,Fc=class{constructor(t){this.manager=t!==void 0?t:Ny,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Hs=class extends Fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},jl=new Kt,zf=new I,Of=new I,To=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;zf.setFromMatrixPosition(t.matrixWorld),e.position.copy(zf),Of.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Of),e.updateMatrixWorld(),jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ff=new Kt,mr=new I,$l=new I,Bc=class extends To{constructor(){super(new Ae(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mr.setFromMatrixPosition(t.matrixWorld),n.position.copy(mr),$l.copy(n.position),$l.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt($l),n.updateMatrixWorld(),s.makeTranslation(-mr.x,-mr.y,-mr.z),Ff.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ff)}},Ao=class extends Fr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Hc=class extends To{constructor(){super(new lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Hc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Zc="\\[\\]\\.:\\/",zy=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",Oy="[^"+Zc.replace("\\.","")+"]",Fy=/((?:WC+[\/:])*)/.source.replace("WC",Jc),By=/(WCOD+)?/.source.replace("WCOD",Oy),Hy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),Vy=new RegExp("^"+Fy+By+Hy+ky+"$"),Gy=["material","materials","bones","map"],kc=class{constructor(t,e,n){let s=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zy,"")}static parseTrackName(t){let e=Vy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=kc;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W1=new Float32Array(1);var Ro=class{constructor(t,e,n=0,s=1/0){this.ray=new Ls(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Vc(t,this,n,e),n.sort(Bf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Vc(t[s],this,n,e);return n.sort(Bf),n}};function Bf(i,t){return i.distance-t.distance}function Vc(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)Vc(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);function fd(i,t=2){let e=new Er({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1});return e.debug.checkShaderErrors=!1,e.outputColorSpace=ee,e.toneMapping=qc,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=Wc,e.setPixelRatio(Math.min(devicePixelRatio||1,t)),e}function dd(i){let t=new _i,e=(a,o,l,c)=>{let h=new Lt(new un(...c),new ge({color:new bt(a).multiplyScalar(o),side:Ge}));h.position.set(...l),t.add(h)},n=new Lt(new In(20,24,16),new Ke({side:We,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 c=mix(vec3(.62,.46,.44),vec3(.78,.74,.92),smoothstep(-.5,.7,p.y));gl_FragColor=vec4(c*.82,1.);}"}));t.add(n),e("#fff6ea",9,[0,12,0],[9,.2,5]),e("#ffe2f0",5,[-13,5,4],[.2,7,5]),e("#d9e6ff",5,[12,6,-5],[.2,7,6]),e("#ffffff",6,[3,7,13],[7,3,.2]);let s=new Ns(i),r=s.fromScene(t,.025).texture;return s.dispose(),r}function pd(i,t=8,e=2048){let n=new ks("#fff0dc",3);n.castShadow=!0,n.shadow.mapSize.set(e,e);let s=n.shadow.camera;s.left=s.bottom=-t,s.right=s.top=t,s.near=1,s.far=32,n.shadow.bias=-4e-4,n.shadow.normalBias=.025,n.shadow.radius=4,i.add(n,n.target);let r=new Hs("#fff4fb","#c98a92",.35);return i.add(r),n.seguir=(a,o)=>{let l=t*2/e;a=Math.round(a/l)*l,o=Math.round(o/l)*l,n.position.set(a-5.5,13,o+6.5),n.target.position.set(a,0,o)},n.seguir(0,0),n}var yi={},Gs=[],vd=[],yd;var ze={},md=i=>new bt(i),Ln=i=>i[Math.floor(Math.random()*i.length)];async function Md(i="datos/",t=e=>e){let[e,n]=await Promise.all([fetch(t(i+"cuerpos.json")).then(r=>r.json()),fetch(t(i+"cuerpos.bin")).then(r=>r.arrayBuffer())]);Gs=e.huesos;for(let r of e.mallas){let a=new Int16Array(n,r.p,r.v*4),o=new Float32Array(r.v*3),l=new Float32Array(r.v*3),c=new Int8Array(n,r.nn,r.v*4);for(let h=0;h<r.v;h++)for(let u=0;u<3;u++)o[h*3+u]=a[h*4+u]/16e3,l[h*3+u]=c[h*4+u]/127;yi[r.n]={v:r.v,P:o,N:l,C:new Uint8Array(n,r.c,r.v*4),J:new Uint8Array(n,r.j,r.v*4),W:new Uint8Array(n,r.w,r.v*4),T:new Uint16Array(n,r.i,r.t),dedos:r.dedos,grilla:r.grilla}}yd=Wy(new we({vertexColors:!0,roughness:.66,metalness:0,envMapIntensity:.9})),vd=[["#5b3a22",1],["#2f6e4f",1],["#3a6ea5",1],["#4a2c18",0],["#2b2320",1]].map(([r,a])=>qy(r,a));let s=await Promise.all(["img/mise.png","img/m.png"].map(r=>new Promise(a=>{let o=new Image;o.onload=()=>a(o),o.onerror=()=>a(null),o.src=t(r)})));ze.mise=Qc(Uo(s[0])),ze.m=Qc(Uo(s[1]));for(let r of["robotLogo","robotM","logoVestido","logoRemera"])ze[r]=Kc(r);ze.cara=[0,1,2,3,4,5].map(r=>Kc("cara",r)),ze.robotCara=[0,1,2,3].map(r=>Kc("robotCara",r,4,1)),ze.matRobot=new ge({map:Xy(),transparent:!0,depthWrite:!1,toneMapped:!1})}var Uo=i=>{let t=new Be(i);return t.colorSpace=ee,t.anisotropy=4,t.needsUpdate=!0,t},Qc=i=>new we({map:i,transparent:!0,depthWrite:!1,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function Wy(i,t=.34){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float bor = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.2); outgoingLight += diffuseColor.rgb * bor * ${t.toFixed(2)} * vec3(1.0,.93,1.06);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"blando"+t,i}function Kc(i,t=0,e=3,n=2){let s=yi[i],[r,a]=s.grilla,o=[],l=new ie;!["cara","robotCara"].includes(i)&&(e=n=1);let h=t%e,u=n-1-Math.floor(t/e);for(let m=0;m<=a;m++)for(let x=0;x<=r;x++)o.push((h+x/r)/e,(u+m/a)/n);let f=Gs[yi[i].J[0]].a,d=yi[i].P.slice();for(let m=0;m<d.length;m+=3)d[m]-=f[0],d[m+1]-=f[1],d[m+2]-=f[2];return l.setAttribute("position",new qt(d,3)),l.setAttribute("normal",new qt(s.N,3)),l.setAttribute("uv",new Qt(o,2)),l.setIndex(new qt(s.T,1)),l}function qy(i,t){let s=document.createElement("canvas");s.width=340*3,s.height=268*2;let r=s.getContext("2d"),a=(c,h,u)=>{let f=c<170?-1:1;if(r.save(),r.translate(c,h),r.lineCap="round",u===1||u===2){if(r.strokeStyle="#33211c",r.lineWidth=8,r.beginPath(),u===2?r.arc(0,11,22,Math.PI*1.13,Math.PI*1.87):r.arc(0,-13,23,Math.PI*.16,Math.PI*.84),r.stroke(),t){r.lineWidth=5;let g=u===2?[[20,1,31,-5],[13,-8,21,-17]]:[[19,1,30,7],[12,7,19,15]];for(let[p,v,_,b]of g)r.beginPath(),r.moveTo(p*f,v),r.lineTo(_*f,b),r.stroke()}r.restore();return}let d=u===4?1.13:u===5?.82:1;r.scale(1,d),r.fillStyle="#fff",r.beginPath(),r.ellipse(0,0,25,30,0,0,7),r.fill(),r.save(),r.clip();let m=r.createRadialGradient(0,8,2,0,0,25);m.addColorStop(0,gd(i,1.75)),m.addColorStop(.6,i),m.addColorStop(1,gd(i,.45)),r.fillStyle=m,r.beginPath(),r.ellipse(-f*1.5,1,21,25,0,0,7),r.fill(),r.fillStyle="#140c0a",r.beginPath(),r.ellipse(-f*1.5,0,11,14,0,0,7),r.fill();let x=r.createLinearGradient(0,-30,0,-8);if(x.addColorStop(0,"rgba(50,25,30,.6)"),x.addColorStop(1,"rgba(50,25,30,0)"),r.fillStyle=x,r.fillRect(-30,-32,60,26),u===5&&(r.fillStyle="rgba(0,0,0,0)"),r.restore(),r.fillStyle="#fff",r.beginPath(),r.ellipse(-8,-10,7.5,8.5,0,0,7),r.fill(),r.beginPath(),r.arc(8,11,3.8,0,7),r.fill(),r.strokeStyle="#2a1815",r.lineWidth=t?8:6,r.beginPath(),r.ellipse(0,1,26,30,0,Math.PI*1.08,Math.PI*1.92),r.stroke(),t){r.lineWidth=5.5;for(let[g,p,v,_]of[[23,-14,36,-22],[17,-23,27,-35]])r.beginPath(),r.moveTo(g*f,p),r.quadraticCurveTo(v*f*.92,p-1,v*f,_),r.stroke()}r.restore()};for(let c=0;c<6;c++){r.save(),r.translate(c%3*340,Math.floor(c/3)*268),r.beginPath(),r.rect(0,0,340,268),r.clip();let h=340/2;for(let d of[-1,1]){let m=r.createRadialGradient(h+d*104,164,2,h+d*104,164,32);m.addColorStop(0,t?"rgba(255,92,110,.42)":"rgba(235,90,80,.2)"),m.addColorStop(1,"rgba(255,92,110,0)"),r.fillStyle=m,r.fillRect(h+d*104-36,128,72,72),a(h+d*72,112,c),r.strokeStyle="rgba(60,34,26,.92)",r.lineWidth=t?7:11,r.lineCap="round",r.beginPath();let[x,g]={0:[62,58],1:[62,60],2:[56,54],3:[54,68],4:[48,46],5:[74,58]}[c];r.moveTo(h+d*50,x),r.quadraticCurveTo(h+d*74,Math.min(x,g)-10,h+d*98,g+3),r.stroke()}let u=207,f=t?"#d1435b":"#a8504a";r.lineCap="round",r.lineWidth=8,r.strokeStyle=f,c===2?(r.fillStyle="#7a1f2e",r.beginPath(),r.moveTo(h-32,u-10),r.quadraticCurveTo(h,u-4,h+32,u-10),r.quadraticCurveTo(h+24,u+25,h,u+25),r.quadraticCurveTo(h-24,u+25,h-32,u-10),r.fill(),r.save(),r.clip(),r.fillStyle="#fff",r.fillRect(h-32,u-13,64,13),r.fillStyle="#f0788c",r.beginPath(),r.ellipse(h,u+23,17,10,0,0,7),r.fill(),r.restore(),r.lineWidth=6,r.stroke()):c===4?(r.fillStyle="#7a1f2e",r.beginPath(),r.ellipse(h,u+2,11,14,0,0,7),r.fill(),r.stroke()):c===3||c===5?(r.beginPath(),r.moveTo(h-19,u+8),r.quadraticCurveTo(h,u-(c===3?9:3),h+19,u+(c===3?8:3)),r.stroke()):(r.beginPath(),r.moveTo(h-23,u-5),r.quadraticCurveTo(h,u+15,h+23,u-5),r.stroke(),t&&(r.lineWidth=6,r.beginPath(),r.moveTo(h-9,u+9),r.quadraticCurveTo(h,u+13,h+9,u+9),r.stroke())),r.restore()}let o=Uo(s),l=Qc(o);return l.roughness=.5,l}var gd=(i,t)=>{let e=new bt(i);return e.r=Math.min(1,e.r*t),e.g=Math.min(1,e.g*t),e.b=Math.min(1,e.b*t),"#"+e.getHexString()};function Xy(){let e=document.createElement("canvas");e.width=256*4,e.height=180;let n=e.getContext("2d");n.strokeStyle=n.fillStyle="#5ff0ff",n.shadowColor="#19c8ff",n.lineCap="round";for(let s=0;s<4;s++){let r=s*256,a=r+256/2;n.save(),n.beginPath(),n.rect(r,0,256,180),n.clip(),n.shadowBlur=16;for(let o of[-1,1])n.lineWidth=9,n.beginPath(),s===0?(n.ellipse(a+o*54,76,15,22,0,0,7),n.fill()):s===1?(n.moveTo(a+o*38,78),n.lineTo(a+o*70,78),n.stroke()):(n.arc(a+o*54,88,20,Math.PI*1.1,Math.PI*1.9),n.stroke()),n.lineWidth=6,n.beginPath(),n.arc(a+o*54,62,30,Math.PI*1.32,Math.PI*1.68),n.stroke();n.lineWidth=7,n.beginPath(),s===2?(n.moveTo(a-26,118),n.quadraticCurveTo(a,122,a+26,118),n.quadraticCurveTo(a+18,148,a,148),n.quadraticCurveTo(a-18,148,a-26,118),n.fill()):(n.arc(a,104,25,Math.PI*.2,Math.PI*.8),n.stroke()),n.restore()}return Uo(e)}function Yy(i){let t=0,e=0;for(let[f]of i)t+=f.v,e+=f.T.length;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Uint8Array(t*4),o=new Uint8Array(t*4),l=new Uint16Array(e),c=0,h=0;for(let[f,d]of i){n.set(f.P,c*3),s.set(f.N,c*3),a.set(f.J,c*4),o.set(f.W,c*4);for(let m=0;m<f.T.length;m++)l[h+m]=f.T[m]+c;for(let m=0;m<f.v;m++){let x=d[f.C[m*4+1]]||d[0],g=f.C[m*4]/255,p=(c+m)*3;r[p]=x.r*Math.pow(g,.82),r[p+1]=x.g*g,r[p+2]=x.b*Math.pow(g,.95)}c+=f.v,h+=f.T.length}let u=new ie;return u.setAttribute("position",new qt(n,3)),u.setAttribute("normal",new qt(s,3)),u.setAttribute("color",new qt(r,3)),u.setAttribute("skinIndex",new qt(a,4)),u.setAttribute("skinWeight",new qt(o,4,!0)),u.setIndex(new qt(l,1)),u.boundingSphere=new hn(new I(0,.8,0),1.3),u}function jy(){let i=Gs.map(t=>{let e=new Tr;return e.name=t.n,e});return Gs.forEach((t,e)=>{let n=t.p>=0?Gs[t.p].a:[0,0,0];i[e].position.set(t.a[0]-n[0],t.a[1]-n[1],t.a[2]-n[2]),t.p>=0&&i[t.p].add(i[e])}),i}var Ws=class{constructor(t){let e=this.raiz=new de,n=this.B=jy(),s=[];if(this.o=t,this.t=Math.random()*9,this.pose="quieta",this.vel=0,this.carga=0,this.cara=0,this.gesto=0,this.R=n.map(()=>[0,0,0]),this.alto=0,this.robot=!!t.robot,t.robot)s.push([yi.robot,["#f1f2f6","#0d1018","#8d92a3","#3a3b47","#ffffff"].map(md)]);else{let o=[t.piel,t.ropa,t.ropa2||t.ropa,t.zapato||"#fff",t.colorPelo,t.detalle||"#ff5fa2"].map(md);s.push([yi[t.cuerpo],o]),t.pelo&&s.push([yi["pelo-"+t.pelo],o]);for(let l of t.extra||[])s.push([yi["pelo-"+l],o])}let r=this.malla=new fo(Yy(s),yd);r.castShadow=!0,r.receiveShadow=!0,r.frustumCulled=!0,r.add(n[0]),r.bind(new po(n)),e.add(r);let a=(o,l,c)=>{let h=new Lt(o,l);return h.renderOrder=2,n[c].add(h),h};t.robot?(this.mc=a(ze.robotCara[0],ze.matRobot,2),a(ze.robotLogo,ze.mise,1),a(ze.robotM,ze.m,2)):(this.mc=a(ze.cara[0],vd[t.ojos||0],2),/Delantal/.test(t.cuerpo)&&a(t.cuerpo[0]==="v"?ze.logoVestido:ze.logoRemera,ze.mise,1)),e.scale.setScalar(t.escala||1)}expresion(t){this.cara=t}mover(t){this.t+=t;let e=this.t,n=Math.min(this.vel,6),s=this.R,r=this.B,a=r.map(()=>[0,0,0]),o=0,l=Math.sin,c=n>.15,h=e*(this.robot?8.4:9.4)*(.55+Math.min(n,5)*.13),u=c?Math.min(1,.45+n*.16):0,f=this.carga;if(this.pose==="sentada")a[7][0]=a[9][0]=-1.5,a[8][0]=a[10][0]=1.42,a[7][2]=.05,a[9][2]=-.05,o=-.2,a[1][0]=.05+l(e*1.7)*.012,a[3][0]=-.95,a[5][0]=-.95,a[3][2]=-.1,a[5][2]=.1,a[4][0]=-.62,a[6][0]=-.62,a[2][1]=l(e*.7)*.16,a[2][0]=.1+l(e*.9)*.05;else if(this.pose==="atiende"||this.pose==="banco")a[7][0]=a[9][0]=-1.5,a[8][0]=a[10][0]=1.5,a[7][2]=.04,a[9][2]=-.04,o=-.2,this.pose==="atiende"?(a[1][0]=.13+l(e*1.6)*.015,a[2][0]=.24+l(e*2.2)*.04,a[2][1]=l(e*.8)*.06,a[3][0]=-.92+l(e*7)*.05,a[5][0]=-.92+l(e*7.7+1)*.05,a[4][0]=-.55+l(e*9)*.09,a[6][0]=-.55,a[3][2]=-.12,a[5][2]=.12,a[4][2]=-.24+l(e*6)*.07,a[6][2]=.24):(a[1][0]=.03+l(e*1.7)*.012,a[3][0]=a[5][0]=-.62,a[4][0]=a[6][0]=-.5,a[4][2]=-.18,a[6][2]=.18,a[2][1]=l(e*.5)*.28,a[2][0]=l(e*.8)*.04);else if(this.pose==="espera")a[7][0]=a[9][0]=-1.5,a[8][0]=a[10][0]=1.42,o=-.2,a[3][0]=a[5][0]=-.7,a[4][0]=-.9,a[6][0]=-.9,a[4][2]=-.35,a[6][2]=.35,a[2][0]=.25,a[2][1]=l(e*.5)*.2;else if(c)a[7][0]=l(h)*.72*u,a[9][0]=-l(h)*.72*u,a[8][0]=Math.max(0,-Math.cos(h))*.95*u+.06,a[10][0]=Math.max(0,Math.cos(h))*.95*u+.06,o=Math.abs(Math.cos(h))*.035*u,a[0][1]=l(h)*.09*u,a[1][1]=-l(h)*.16*u,a[1][0]=.07*u,a[1][2]=Math.cos(h)*.03,a[2][1]=l(h)*.07,a[3][0]=-l(h)*.62*u,a[5][0]=l(h)*.62*u,a[4][0]=-.45*u,a[6][0]=-.45*u;else{let p=l(e*1.9)*.02;a[1][0]=p,a[2][0]=-p+l(e*.8)*.03,a[2][1]=l(e*.55)*.2,a[2][2]=l(e*.43)*.05,a[3][2]=.05+p,a[5][2]=-.05-p,a[4][0]=a[6][0]=-.14,a[0][2]=l(e*.6)*.015}f>0&&this.pose==="quieta"&&(a[3][0]=-.62,a[5][0]=-.62,a[4][0]=-1,a[6][0]=-1,a[4][2]=-.18,a[6][2]=.18,a[1][0]-=.07,a[1][1]*=.3),this.pose==="trabaja"&&(a[1][0]=.16,a[2][0]=.22+l(e*2.2)*.04,a[3][0]=-.86+l(e*7)*.05,a[5][0]=-.86+l(e*7.7+1)*.05,a[4][0]=-.62+l(e*9)*.09,a[6][0]=-.62,a[3][2]=-.12,a[5][2]=.12,a[4][2]=-.22+l(e*6)*.06,a[6][2]=.22),this.gesto>0&&(this.gesto-=t,this.tipoG==="saluda"?(a[5][0]=-.2,a[5][2]=-2.35+l(e*11)*.1,a[6][2]=-.35+l(e*11)*.42,a[6][0]=0,a[2][2]=-.08):this.tipoG==="festeja"?(a[3][2]=2.45,a[5][2]=-2.45,a[4][2]=.3,a[6][2]=-.3,a[3][0]=a[5][0]=l(e*14)*.12,this.pose==="quieta"&&(o=Math.abs(l(e*8))*.16)):this.tipoG==="mira"&&(a[3][0]=-1.25,a[4][0]=-.7,a[4][2]=-.25,a[2][0]=.3));let d=1-Math.exp(-t*(c?20:11));for(let p=0;p<r.length;p++){for(let v=0;v<3;v++)s[p][v]+=(a[p][v]-s[p][v])*d;r[p].rotation.set(s[p][0],s[p][1],s[p][2])}this.alto+=(o-this.alto)*d,r[0].position.y=Gs[0].a[1]+this.alto;let m=e*.31%1<.035,x=this.robot?this.cara===2?2:m?1:0:m&&this.cara!==2?1:this.cara,g=(this.robot?ze.robotCara:ze.cara)[x];this.mc.geometry!==g&&(this.mc.geometry=g)}hacer(t,e=1.4){this.tipoG=t,this.gesto=e}soltar(){this.malla.geometry.dispose(),this.raiz.removeFromParent()}},$y=["#ffd9c2","#f8c9a8","#eab38c","#d59a70","#b97a50","#8d5836","#6b4028","#ffe3d3"],xd=["#2a1b16","#4a2c1c","#6d4226","#9a5f2e","#d9a441","#f0cf7e","#b23a2a","#1b1a22","#e58fc0","#8a6bd8"],Zy=["#ff6fa8","#ffb14a","#5cc8c0","#7d8cff","#c77dff","#ff7a6b","#6fce7b","#fff0f4","#ffd85c","#3f4a78","#59b7f2","#e84a6f"],Jy=["#4a68a8","#2f3a5c","#f4eee6","#3a3540","#8a6a58","#6f8fd0"],Ky=["#ffffff","#ff5f86","#2c2a35","#f3c14b","#c9d4ff"];function bd(i={}){let t=Math.random()<.1,e=!t&&Math.random()<.55;return new Ws({cuerpo:t?"varon":e?"vestido":"pantalon",pelo:t?"corto":Ln(["largo","largo","carre","rodete","cola","colitas","rulos","rulos"]),piel:Ln($y),colorPelo:Ln(t?xd.slice(0,5):xd),ropa:Ln(Zy),ropa2:Ln(Jy),zapato:Ln(Ky),detalle:Ln(["#ff5fa2","#f3c14b","#7d8cff","#2c2a35"]),ojos:t?3:Ln([0,1,2,4]),extra:t?Math.random()<.3?["lentes"]:[]:[Math.random()<.5?"aros":null,Math.random()<.22?"lentes":null,Math.random()<.2?"gorroMoño":null].filter(Boolean),escala:1+Math.random()*.07-.03,...i})}var Sd=()=>new Ws({cuerpo:"vestidoDelantal",pelo:"largo",piel:"#f8c9a8",colorPelo:"#6d3a22",ropa:"#ff6fa8",ropa2:"#ffffff",zapato:"#ffffff",detalle:"#8b5cf6",ojos:1,extra:["gorroMoño","aros"]}),_d=[["cola","#2a1b16","#d59a70",0],["rulos","#4a2c1c","#8d5836",4],["carre","#d9a441","#ffd9c2",2],["rodete","#b23a2a","#ffe3d3",1],["colitas","#1b1a22","#f8c9a8",4],["largo","#f0cf7e","#ffd9c2",2]],Ed=(i,t)=>{let e=_d[i%_d.length],n={mani:["#8b5cf6","#ffffff"],recep:["#22b8e6","#ffffff"],repo:["#3f4a78","#2f3a5c"],limp:["#37b58a","#2f5c58"]}[t]||["#8b5cf6","#fff"];return new Ws({cuerpo:t==="recep"||t==="mani"?"vestidoDelantal":"pantalonDelantal",pelo:e[0],colorPelo:e[1],piel:e[2],ojos:e[3],ropa:n[0],ropa2:n[1],zapato:"#ffffff",detalle:"#ffffff",extra:["aros"]})},wd=()=>new Ws({robot:!0,escala:.92});var Br=new I;function dn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Br.copy(t),Br[n]=0,Br.normalize();let c=.5*a/(a+o),h=1-Br.angleTo(i)/l;return Math.sign(Br[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Do=class extends un{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,l=new I,c=new I(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,m=new I,x=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),f[p+0]=dn(m,l,"z","y",r,n),f[p+1]=1-dn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),f[p+0]=1-dn(m,l,"z","y",r,n),f[p+1]=1-dn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),f[p+0]=1-dn(m,l,"x","z",r,t),f[p+1]=dn(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),f[p+0]=1-dn(m,l,"x","z",r,t),f[p+1]=1-dn(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),f[p+0]=1-dn(m,l,"x","y",r,t),f[p+1]=1-dn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),f[p+0]=dn(m,l,"x","y",r,t),f[p+1]=1-dn(m,l,"y","x",r,e);break}}};function Ad(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ie,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Td(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let m=Td(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Td(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new t(r),o=0;for(let c=0;c<i.length;++c)a.set(i[c].array,o),o+=i[c].array.length;let l=new qt(a,e,n);return s!==void 0&&(l.gpuType=s),l}var Pd=[new we({vertexColors:!0,roughness:.62}),new we({vertexColors:!0,roughness:.16,envMapIntensity:1.25}),new we({vertexColors:!0,roughness:.22,metalness:.95,envMapIntensity:1.3}),new ge({vertexColors:!0,toneMapped:!1})],eh=Pd,th=new Map,t1=(i,t,e,n)=>{n=Math.min(n,i/2-.001,t/2-.001,e/2-.001);let s=[i,t,e,n].map(r=>r.toFixed(3)).join();return th.has(s)||th.set(s,new Do(i,t,e,3,Math.max(.002,n))),th.get(s).clone()},Rd=new Kt,e1=new Cn,n1=new Us,No=new bt,Yt=class{constructor(t=!0){this.g=[[],[],[],[]],this.ao=t}mete(t,e,n,s,r,a,o=0,l=0,c=0,h=1){t.index&&(t=t.toNonIndexed());for(let x in t.attributes)["position","normal"].includes(x)||t.deleteAttribute(x);Rd.compose(new I(s,r,a),e1.setFromEuler(n1.set(o,l,c)),new I().setScalar(h)),t.applyMatrix4(Rd),No.set(e);let u=t.attributes.position.count,f=new Float32Array(u*3),d=t.attributes.position,m=t.attributes.normal;for(let x=0;x<u;x++){let g=d.getY(x),p=this.ao&&n<3?(.66+.34*Math.min(1,Math.max(0,g)/.42))*(m.getY(x)<-.5?.6:1):1;f[x*3]=No.r*Math.pow(p,.8),f[x*3+1]=No.g*p,f[x*3+2]=No.b*Math.pow(p,.92)}return t.setAttribute("color",new qt(f,3)),this.g[n].push(t),this}caja(t,e,n,s,r,a=0,o=0,l=0,c=0,h=0,u=0,f=0){return this.mete(t1(t,e,n,s),r,c,a,o+e/2,l,u,h,f)}cil(t,e,n,s,r=0,a=0,o=0,l=0,c=24,h=0,u=0){return this.mete(new Lr(e,t,n,c),s,l,r,a+n/2,o,h,0,u)}esf(t,e,n,s,r,a=0,o=1,l=1,c=1){let h=new In(t,20,14);return h.scale(o,l,c),this.mete(h,e,a,n,s,r)}toro(t,e,n,s,r,a,o=0,l=Math.PI/2,c=0,h=Math.PI*2){return this.mete(new Fs(t,e,10,30,h),n,o,s,r,a,l,c)}torno(t,e,n=0,s=0,r=0,a=0,o=26,l=1){return this.mete(new Gi(t.map(c=>new ct(...c)),o),e,a,n,s,r,0,0,0,l)}fin(t=!0){let e=new de;return this.g.forEach((n,s)=>{if(!n.length)return;let r=new Lt(Ad(n),Pd[s]);r.castShadow=t&&s<3,r.receiveShadow=s<3,e.add(r)}),e}},qs=["#d4122f","#ff5fa8","#ff8fb8","#7d5cff","#3aa7e8","#f2b632","#f6c3bf","#2f2a4a","#38b59b","#ff7a4d","#c33bd1","#f7f4f2"],Id=qs,Xs=(i,t,e,n,s,r=1,a="#2b2735")=>(i.cil(.042*r,.04*r,.062*r,t,e,n,s,1,14),i.cil(.02*r,.017*r,.062*r,a,e,n+.062*r,s,1,12),i),Cd={};function nh(i){return i%=qs.length,(Cd[i]=Cd[i]||Xs(new Yt(!1),qs[i],0,0,0,1.7).fin()).clone()}var Mi="#fff7f2";function Ld(i,t=0){let e=new Yt,n=i.mesa,s=i.acento;e.caja(1.5,.055,.62,.027,n,0,.49,0,1).caja(1.4,.06,.52,.02,s,0,.43,0);for(let r of[-1,1])e.caja(.3,.43,.5,.035,n,r*.55,0,0).caja(.24,.1,.02,.01,Mi,r*.55,.28,.25).caja(.24,.1,.02,.01,Mi,r*.55,.15,.25).esf(.014,"#e5b64c",r*.55,.33,.268,2).esf(.014,"#e5b64c",r*.55,.2,.268,2);if(e.caja(.34,.055,.2,.027,s,0,.545,-.09).caja(.36,.012,.3,.006,"#ffffff",0,.545,0),t===0&&e.caja(.2,.012,.035,.005,"#e9c48f",-.42,.545,.1,0,.5).caja(.16,.01,.03,.005,"#ff8fb8",-.45,.547,.16,0,.1),t>=1){let r=t>=2?"#ffffff":"#c9b9ae";e.caja(.16,.1,.13,.025,r,-.52,.545,.08,1).caja(.1,.03,.01,.004,t>=2?"#28c4ff":"#6b6b6b",-.52,.59,.147,t>=2?3:0).cil(.014,.01,.16,t>=2?"#8b5cf6":"#8a7a70",-.38,.555,.12,1,12,0,1.2)}t>=3&&e.caja(.3,.035,.24,.016,"#ffffff",-.2,.545,-.1,1).caja(.3,.035,.24,.016,"#ffffff",-.2,.7,-.1,1).caja(.03,.16,.24,.012,"#ffffff",-.335,.56,-.1,1).caja(.03,.16,.24,.012,"#ffffff",-.065,.56,-.1,1).caja(.22,.008,.16,.003,t>=4?"#9fe8ff":"#b06bff",-.2,.692,-.1,3),t>=5&&e.cil(.03,.03,.3,"#ffffff",.4,.545,-.18,1).caja(.2,.05,.07,.02,"#ffffff",.32,.83,-.18,1).cil(.012,.012,.02,"#ff3f7f",.24,.815,-.18,3),e.cil(.016,.016,.34,"#e5b64c",.66,.545,-.22,2).esf(.075,"#fff1c9",.6,.9,-.18,3).torno([[.1,0],[.075,.09],[.02,.12]],s,.6,.87,-.18,1);for(let r=0;r<4;r++)Xs(e,qs[(r*5+1)%12],-.18+r*.1+.3,.545,-.24,.8);return e.fin()}function Ud(i){let t=new Yt;t.cil(.2,.2,.03,"#e5b64c",0,0,0,2).cil(.035,.035,.18,"#e5b64c",0,.02,0,2,14).caja(.46,.12,.44,.055,i.tela,0,.19,0).caja(.46,.42,.1,.05,i.tela,0,.3,-.24,0,0,-.1);for(let e of[-.12,0,.12])t.esf(.014,i.acento,e,.52,-.182,1);return t.fin()}function Dd(i){let t=new Yt;for(let e=0;e<5;e++){let n=e/5*6.283;t.caja(.15,.022,.035,.01,"#cfd2dc",Math.cos(n)*.085,.035,Math.sin(n)*.085,2,-n).esf(.024,"#3a3540",Math.cos(n)*.155,.024,Math.sin(n)*.155,1)}return t.cil(.026,.026,.2,"#cfd2dc",0,.04,0,2,14).torno([[0,0],[.15,0],[.175,.025],[.175,.055],[.15,.085],[0,.09]],i.tela,0,.225,0).toro(.172,.008,"#e5b64c",0,.262,0,2),t.fin()}function Nd(i,t=8){let e=new Yt(!1),n=t*.15+.12;for(let s=0;s<3;s++){let r=s*.3;e.caja(n,.035,.17,.015,"#ffffff",0,r,0,1).caja(n-.06,.012,.012,.004,"#ffe2a8",0,r-.012,.07,3);for(let a=0;a<t;a++)Xs(e,qs[(a*5+s*4+1)%12],-n/2+.135+a*.15,r+.035,.015,1.7,(a+s)%3?"#2b2735":"#e5b64c")}for(let s of[-1,1])e.caja(.03,.78,.03,.01,"#e5b64c",s*(n/2-.03),-.04,-.06,2);return e.fin(!1)}function zd(i){let t=new Yt(!1);t.caja(1.02,1.32,.05,.16,i.acento,0,0,0,1).caja(.84,1.14,.06,.1,"#e6f3fb",0,.09,.004,1).caja(.1,.86,.062,.02,"#ffffff",-.2,.22,.005,1,0,0,-.32).caja(.05,.8,.062,.02,"#ffffff",-.04,.26,.005,1,0,0,-.32);for(let e=0;e<6;e++)for(let n of[-1,1])t.esf(.036,"#fff2c4",n*.465,.14+e*.208,.04,3);for(let e=0;e<4;e++)t.esf(.036,"#fff2c4",-.3+e*.2,1.27,.04,3);return t.fin(!1)}function Od(i){let t=new Yt;return t.cil(.2,.2,.025,"#e5b64c",0,0,0,2).cil(.025,.025,.3,"#e5b64c",0,.02,0,2,12).cil(.23,.23,.03,"#ffffff",0,.32,0,1,32),[["#ff9cc4",.1],["#8fd3f5",-.2],["#fff1a8",.3]].forEach(([e,n],s)=>t.caja(.17,.012,.22,.004,e,-.05,.35+s*.013,0,0,n)),t.cil(.03,.024,.05,"#ffffff",.12,.35,.05,1,16),t.fin()}function Fd(i,t=1.4){let e=new Yt;e.caja(t,.24,.28,.06,"#ffffff",0,0,0).caja(t+.04,.04,.32,.015,i.acento,0,.2,0,1);let n=["#ff6fa8","#ffd34d","#ffffff","#c77dff","#ff8a5c"],s=Math.round(t/.13);for(let r=0;r<s;r++)for(let a of[-1,1]){let o=-t/2+.1+r*(t-.2)/(s-1),l=a*.06,c=.27+(r*7+a)%3*.035;e.esf(.07,"#4fae63",o,.24,l,0,1,.7,1).esf(.047,n[(r*3+(a>0?1:0))%5],o+.01*a,c+.035,l,0,1,.75,1).esf(.018,"#ffe28a",o+.01*a,c+.073,l,0)}return e.fin()}function Bd(i){let t=new Yt;for(let e of[-1,1])t.caja(.62,.86,.03,.03,"#17131f",0,.02,e*.13,1,0,-e*.17).caja(.68,.05,.04,.015,i.acento,0,.84,e*.06,1);return t.fin()}function Hd(i){let t=new Yt;t.caja(.72,.2,.62,.06,i.tela,0,.1,-.42).caja(.66,.1,.54,.05,Mi,0,.27,-.4).caja(.7,.66,.15,.07,i.tela,0,.28,-.72,0,0,-.12);for(let e of[-1,1])t.caja(.13,.3,.56,.06,i.tela,e*.4,.1,-.42).caja(.12,.035,.4,.017,"#e5b64c",e*.4,.4,-.4,2);t.torno([[.2,0],[.3,.02],[.33,.2],[.3,.22],[.27,.2],[.25,.09],[0,.08]],"#ffffff",0,0,.22,1).cil(.262,.262,.01,"#7fdcf2",0,.15,.22,1).cil(.016,.016,.2,"#cfd2dc",.28,.15,.16,2).cil(.014,.014,.12,"#cfd2dc",.23,.34,.16,2,12,0,1.57);for(let[e,n,s]of[[.1,.2,.035],[-.08,.3,.028],[-.02,.12,.03],[-.14,.18,.02]])t.esf(s,"#ffffff",e,.165,n,1,1,.6,1);for(let[e,n]of[[.03,.33],[-.1,.1],[.15,.12]])t.esf(.03,"#ff7fae",e,.162,n,0,1,.3,1);return t.fin()}function kd(i){let t=new Yt,e=0;for(let n=0;n<3;n++){let s=.3+n*.24,r=.22-n*.21;t.caja(1.76,s,.22,.02,i.mesa,0,0,r).caja(1.8,.035,.24,.015,Mi,0,s,r,1).caja(1.74,.03,.012,.005,i.acento,0,s-.045,r+.112,1);for(let a=0;a<9;a++)Xs(t,qs[(e++*7+n)%12],-.74+a*.185,s+.035,r,1.75,a%3?"#2b2735":"#e5b64c")}for(let n of[-.91,.91])t.caja(.06,.86,.68,.03,i.acento,n,0,0,0);return t.fin()}function Vd(i){let t=new Yt;t.caja(1.6,.62,.5,.09,i.mesa,0,0,0).caja(1.7,.05,.6,.024,Mi,0,.62,0,1).caja(1.5,.04,.02,.008,i.acento,0,.08,.25,3).caja(1.5,.02,.02,.008,"#e5b64c",0,.56,.25,2),t.caja(.36,.25,.03,.014,"#2a2833",-.42,.74,-.02,1,0).caja(.32,.21,.006,.003,"#bfeaff",-.42,.76,-.04,3).caja(.06,.08,.05,.01,"#cfd2dc",-.42,.67,0,2).caja(.18,.012,.12,.005,"#cfd2dc",-.42,.67,0,2),t.torno([[.075,0],[.075,.012],[.066,.04],[.04,.062],[0,.066]],"#e5b64c",.12,.67,.12,2).esf(.014,"#e5b64c",.12,.745,.12,2),t.cil(.05,.06,.13,"#ffffff",.6,.67,0,1);for(let[e,n,s,r]of[[.6,.87,0,"#ff6fa8"],[.55,.84,.04,"#ffd34d"],[.65,.85,.03,"#ff9fd0"],[.61,.84,-.05,"#c77dff"]])t.esf(.05,r,e,n,s).esf(.035,"#5cae5f",e*.5+.3,n-.06,s*.6);return t.fin()}function Gd(i){let t=new Yt;t.caja(1.7,.2,.6,.07,i.tela,0,.08,0).caja(1.7,.46,.17,.08,i.tela,0,.2,-.27);for(let e of[-1,1])t.caja(.17,.36,.62,.08,i.tela,e*.82,.08,0).cil(.02,.03,.09,"#e5b64c",e*.7,0,.2,2);return t.caja(.7,.1,.46,.05,Mi,-.36,.24,.04).caja(.7,.1,.46,.05,Mi,.36,.24,.04).caja(.28,.28,.1,.05,i.acento,-.55,.33,-.12,0,.3,-.25).caja(.28,.28,.1,.05,"#ffd34d",.56,.33,-.12,0,-.3,-.25),t.fin()}function zo(i=0,t=1){let e=new Yt;e.torno([[0,0],[.13,0],[.17,.26],[.15,.27],[.13,.22],[0,.22]],["#ffffff","#ffb8cf","#b9a4ff"][i%3],0,0,0,1);let n=["#3f9d5b","#57b86c","#2f8650"];for(let r=0;r<13;r++){let a=r*2.4,o=.06+r%4*.035,l=.52+r%5*.11,c=new In(.12,12,8);c.scale(.55,1.55,.16),c.rotateX(.55+r%3*.28),c.rotateY(a),e.mete(c,n[r%3],0,Math.sin(a)*(o+.1),l,Math.cos(a)*(o+.1))}e.cil(.02,.015,.45,"#7a5638",0,.2,0);let s=e.fin();return s.scale.setScalar(t),s}function Wd(i){let t=new Yt;t.caja(1.5,.72,.5,.06,i.mesa,0,0,0).caja(1.58,.05,.58,.024,Mi,0,.72,0,1).caja(.42,.42,.32,.05,"#ff5f86",-.4,.77,-.04,1).caja(.3,.1,.02,.008,"#2b2735",-.4,1.03,.125,1).cil(.03,.03,.05,"#cfd2dc",-.4,.93,.1,2);for(let e=0;e<4;e++)t.cil(.04,.052,.08,["#fff","#ffd3e2","#d9ccff","#fff"][e],.02+e*.13,.77,.08,1,18);t.cil(.17,.17,.015,"#e5b64c",.5,.86,-.1,2).cil(.02,.04,.1,"#e5b64c",.5,.77,-.1,2);for(let e=0;e<6;e++){let n=e/6*6.28;t.esf(.045,["#ff9fc4","#fff","#c98b5b"][e%3],.5+Math.cos(n)*.1,.91,-.1+Math.sin(n)*.1,0,1,.75,1)}return t.fin()}function ih(i=1,t="#6fc27a"){let e=new Yt;e.cil(.1,.07,.9,"#8a6244",0,0,0);for(let[s,r,a,o]of[[0,1.35,0,.55],[.38,1.12,.1,.38],[-.36,1.15,-.05,.4],[.05,1.75,-.05,.4],[0,1.1,.35,.36]])e.mete(new Eo(o,3),t,0,s,r,a);let n=e.fin();return n.scale.setScalar(i),n}function qd(i){let t=new Yt;t.caja(2.1,.42,.95,.17,i,0,.16,0,1).caja(1.15,.4,.84,.17,"#3b4256",-.05,.5,0,1).caja(1,.06,.78,.03,i,-.05,.85,0,1);for(let e of[-.65,.65])for(let n of[-.44,.44])t.cil(.19,.19,.12,"#24222b",e,.13,n,0,22,Math.PI/2).cil(.1,.1,.13,"#dfe2ea",e,.125,n,2,16,Math.PI/2);for(let e of[-.3,.3])t.caja(.03,.1,.18,.012,"#fff3cf",1.05,.36,e,3).caja(.03,.09,.18,.012,"#ff4a4a",-1.05,.36,e,3);return t.fin()}function Xd(){let i=new Yt(!1);return i.mete(new Wi(.2,.3,4,1),"#ffd21f",1,0,.15,0,Math.PI,Math.PI/4).caja(.13,.26,.13,.03,"#ffd21f",0,.28,0,1),i.fin()}function Yd(){let i=new Yt(!1);return i.caja(.42,.32,.42,.04,"#8b3dff",0,0,0,1).caja(.46,.1,.46,.03,"#28c4ff",0,.3,0,1).caja(.09,.41,.47,.01,"#fff",0,0,0).caja(.47,.41,.09,.01,"#fff",0,0,0).toro(.085,.026,"#fff",.08,.47,0,0,0,.5).toro(.085,.026,"#fff",-.08,.47,0,0,0,-.5),i.fin()}function jd(){let i=new Yt(!1);i.torno([[.115,0],[.125,.07],[.115,.07],[.105,0]],"#ffcf3a",0,0,0,2,20);for(let t=0;t<6;t++){let e=t/6*6.28;i.mete(new Wi(.036,.1,8),"#ffcf3a",2,Math.cos(e)*.118,.11,Math.sin(e)*.118).esf(.018,t%2?"#ff4d8d":"#4dd2ff",Math.cos(e)*.118,.17,Math.sin(e)*.118,1)}return i.fin()}var i1=[{piso:"damero",p1:"#f6dcd0",p2:"#ee96ae",pared:"#f7a3bd",zoc:"#fbe6e0",mesa:"#fbe3d6",tela:"#f0608f",acento:"#e63a7c",fondo:"#a5dcf0",pasto:"#7cc46f"},{piso:"espiga",p1:"#d9a573",p2:"#bd8150",pared:"#86cfc0",zoc:"#f2ece4",mesa:"#f7efe8",tela:"#2fa896",acento:"#f2703c",fondo:"#ffdcc4",pasto:"#c9c3cf"},{piso:"marmol",p1:"#efe8f2",p2:"#c9b6e2",pared:"#a58be8",zoc:"#f3ecf8",mesa:"#f8f3fa",tela:"#7046dc",acento:"#d9992a",fondo:"#c9c6f2",pasto:"#d9d2ea"}],Hr=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Qe(n);return s.colorSpace=ee,s.anisotropy=8,s};function s1(i){let t=Hr(512,512,(e,n,s)=>{if(i.piso==="damero")for(let r=0;r<4;r++)for(let a=0;a<4;a++){e.fillStyle=(a+r)%2?i.p2:i.p1,e.fillRect(a*128,r*128,128,128);let o=e.createLinearGradient(a*128,r*128,a*128+128,r*128+128);o.addColorStop(0,`rgba(255,255,255,${.1+Math.random()*.12})`),o.addColorStop(1,"rgba(160,60,90,.05)"),e.fillStyle=o,e.fillRect(a*128,r*128,128,128),e.strokeStyle="rgba(190,110,130,.35)",e.lineWidth=2,e.strokeRect(a*128,r*128,128,128)}else if(i.piso==="espiga"){e.fillStyle=i.p1,e.fillRect(0,0,n,s);let r=32,a=128;for(let o=-8;o<24;o++)for(let l=-6;l<10;l++)for(let c of[0,1]){e.save();let h=l*a+o*r,u=o*r-l*a;e.translate(c?h+r:h,u);let f=new bt(i.p1).lerp(new bt(i.p2),Math.abs(Math.sin(((l*7+o*3+c*5)%16+16)%16*12.9)));e.fillStyle="#"+f.getHexString();let d=c?r:a,m=c?a:r;c&&e.translate(a-r,0),e.fillRect(0,0,d,m),e.strokeStyle="rgba(110,64,30,.28)",e.lineWidth=1.5,e.strokeRect(0,0,d,m),e.restore()}}else{e.fillStyle=i.p1,e.fillRect(0,0,n,s);for(let r=0;r<2;r++)for(let a=0;a<2;a++){e.save(),e.beginPath(),e.rect(a*256,r*256,256,256),e.clip(),e.fillStyle=(a+r)%2?i.p2:i.p1,e.fillRect(a*256,r*256,256,256);for(let o=0;o<7;o++){e.strokeStyle=`rgba(130,110,170,${.06+Math.random()*.16})`,e.lineWidth=.6+Math.random()*2.4;let l=a*256+Math.random()*256,c=r*256;for(e.beginPath(),e.moveTo(l,c);c<r*256+256;)l+=(Math.random()-.4)*60,c+=14+Math.random()*26,e.lineTo(l,c);e.stroke()}e.restore(),e.strokeStyle="#d9b665",e.lineWidth=3,e.strokeRect(a*256,r*256,256,256)}}});return t.wrapS=t.wrapT=Rn,t}var r1=()=>Hr(128,128,i=>{let t=i.createRadialGradient(64,64,8,64,64,62);t.addColorStop(0,"rgba(90,30,60,.55)"),t.addColorStop(.55,"rgba(90,30,60,.28)"),t.addColorStop(1,"rgba(90,30,60,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)}),rh;function kr(i,t,e=1){rh=rh||new ge({map:r1(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let n=new Lt(new be(i,t),rh);return n.rotation.x=-Math.PI/2,n.position.y=.006,n.renderOrder=1,n.scale.setScalar(e),n}var $d=2.9,Oo=class{constructor(t,e){let n=this.T=i1[t%3],s=3+t,r=this.raiz=new de;this.nivel=t,this.cols=s;let a=this.A=s*$d+.5,o=this.x0=-a/2,l=this.x1=a/2,c=this.z0=-6,h=this.z1=5.1,u=h-c;this.obs=[];let f=Array.from({length:s},(U,R)=>(R-(s-1)/2)*$d),d=[...f].sort((U,R)=>Math.abs(U)-Math.abs(R)||U-R);this.lugares=[...d.map(U=>({x:U,z:-1.1})),...d.map(U=>({x:U,z:-4.3}))],this.puerta={x:l-2.6-(t?1.2:0),z:h},this.rec={x:o+1.05,z:3,staff:{x:o+.46,z:3}},this.est={x:l-1.12,z:1.9,pick:{x:l-1.12,z:2.64}};let m=f.slice(1).map((U,R)=>(U+f[R])/2),x=[...m].sort((U,R)=>Math.abs(U)-Math.abs(R)||U-R)[0];this.hueco={sill:m[0],repo:m[m.length-1],cafe:x,muda:x};let g=o+1.95;this.cola=[];for(let U=0;U<2;U++)for(let R=0;R<Math.min(4,2+s-2);R++)this.cola.push({x:g+R*.74,z:3+U*.85,m:U});this.cola=this.cola.filter(U=>U.x<this.puerta.x-.55),t===0&&(this.cola=[0,1,2].map(U=>({x:g+U*.74,z:3})).concat([2,1,0].map(U=>({x:g+U*.74,z:3.85}))).filter(U=>U.x<this.puerta.x-.3+.5)),this.robot={x:l-.45,z:.75},this.sillones={x:o+.42,z:1.15},this.cafe={x:l-.42,z:3.85};let p=s1(n);p.repeat.set(a/2.6,u/2.6);let v=new Lt(new be(a,u),new we({map:p,roughness:t===1?.42:.26,envMapIntensity:.5}));v.rotation.x=-Math.PI/2,v.position.z=(c+h)/2,v.receiveShadow=!0,r.add(v);let _=new Yt(!1),b=2.5,P=.18,C=(U,R,K,V,Z,$,At)=>_.caja(U,R,K,.03,V,Z,$,At);C(a+P*2,b,P,n.pared,0,0,c-P/2),C(P,b,u,n.pared,o-P/2,0,(c+h)/2),C(P,b,u,n.pared,l+P/2,0,(c+h)/2),_.caja(a+P*2+.06,.08,P+.06,.03,"#ffffff",0,b,c-P/2);for(let U of[o-P/2,l+P/2])_.caja(P+.06,.08,u,.03,"#ffffff",U,b,(c+h)/2);_.caja(a,.62,.05,.02,n.zoc,0,0,c+.02).caja(a,.05,.08,.02,n.acento,0,.62,c+.03);for(let[U,R]of[[o+.02,1],[l-.02,-1]])_.caja(.05,.62,u,.02,n.zoc,U,0,(c+h)/2).caja(.08,.05,u,.02,n.acento,U+R*.01,.62,(c+h)/2);for(let U=0;U<s*3;U++)_.caja(.7,.4,.02,.01,"#ffffff",o+.55+U*(a-1.1)/(s*3-1),.11,c+.05);let T=this.puerta,N=(U,R)=>{R-U>.1&&_.caja(R-U,.38,P,.05,"#ffffff",(U+R)/2,0,h+P/2).caja(R-U,.05,P+.05,.02,n.acento,(U+R)/2,.38,h+P/2)};N(o-P,T.x-1.06),N(T.x+1.06,l+P);for(let U of[-1,1])_.caja(.14,1,.24,.05,n.acento,T.x+U*1.13,0,h+P/2).esf(.1,"#fff3cf",T.x+U*1.13,1.1,h+P/2,3);_.caja(1.9,.02,.75,.008,n.acento,T.x,0,h-.55).caja(1.76,.024,.6,.008,"#fff",T.x,0,h-.55);for(let U=0;U<s;U++){let R=f[U];if(!(Math.abs(R)<.1||s%2===0&&Math.abs(R)<1.5)){_.caja(1.5,1.15,.05,.06,"#ffffff",R,.98,c+.01).caja(1.34,.99,.06,.04,"#bdeaff",R,1.06,c+.015,3).caja(.05,.99,.08,.01,"#ffffff",R,1.06,c+.02).caja(1.6,.06,.14,.02,"#ffffff",R,.95,c+.06);for(let[K,V,Z]of[[-.35,1.5,.15],[-.2,1.53,.19],[.38,1.75,.13],[.25,1.72,.16]])_.esf(Z,"#ffffff",R+K,V,c+.035,3,1.3,.7,.1)}}r.add(_.fin());let y=this.cartel=new de,E=(s%2,0),z=new Yt(!1);z.caja(2.5,.98,.07,.16,"#17131f",E,1.12,c+.06,1),y.add(z.fin());let Y=new Lt(new be(1.75,1.75*282/900),new ge({map:e.mise,transparent:!0,toneMapped:!1}));Y.position.set(E,1.72,c+.15),y.add(Y);let ot=Hr(512,128,U=>{U.font="700 78px Fredoka, sans-serif",U.textAlign="center",U.textBaseline="middle",U.fillStyle="#ff7fc0",U.shadowColor="#ff3fa0",U.shadowBlur=26,U.fillText("Nails",256,68),U.shadowBlur=0,U.fillStyle="#fff0f8",U.fillText("Nails",256,68)}),L=new Lt(new be(1.3,.325),new ge({map:ot,transparent:!0,toneMapped:!1}));L.position.set(E,1.32,c+.15),y.add(L);let O=new Yt(!1);O.caja(2.62,.03,.03,.012,"#8b3dff",E,2.12,c+.13,3).caja(2.62,.03,.03,.012,"#28c4ff",E,1.06,c+.13,3).caja(.03,1.06,.03,.012,"#8b3dff",E-1.3,1.07,c+.13,3).caja(.03,1.06,.03,.012,"#28c4ff",E+1.3,1.07,c+.13,3),this.neon=O.fin(),this.neon.visible=!1,y.add(this.neon),r.add(y),this.viento={value:0};{let U=[],R=[],K=[],V=["#ff4f9a","#ffd23f","#8b5cf6","#28c4ff","#ffffff"].map(S=>new bt(S)),Z=(S,M,B,lt)=>{let it=Math.round(Math.hypot(B-S,lt-M)/.3),st=Mt=>[S+(B-S)*Mt,2.46-Math.sin(Mt*it/7%1*Math.PI)*.2,M+(lt-M)*Mt];for(let Mt=0;Mt<it;Mt++){let dt=st((Mt+.08)/it),yt=st((Mt+.92)/it),Pt=[(dt[0]+yt[0])/2,(dt[1]+yt[1])/2-.27,(dt[2]+yt[2])/2],Bt=V[Mt%5],rt=(Ot,Gt,Nt)=>Ot.map((Rt,Tt)=>Rt+(Gt[Tt]-Rt)*Nt);for(let Ot=0;Ot<4;Ot++){let Gt=rt(dt,Pt,Ot/4),Nt=rt(yt,Pt,Ot/4),Rt=rt(dt,Pt,(Ot+1)/4),Tt=rt(yt,Pt,(Ot+1)/4);for(let[kt,ne]of[[Gt,Ot],[Rt,Ot+1],[Nt,Ot],[Nt,Ot],[Rt,Ot+1],[Tt,Ot+1]])U.push(...kt),R.push(Bt.r,Bt.g,Bt.b),K.push(ne/4,Mt)}}};Z(o+.06,c+.1,l-.06,c+.1),Z(o+.1,h-.1,o+.1,c+.1),Z(l-.1,c+.1,l-.1,h-.1);let $=new ie;$.setAttribute("position",new Qt(U,3)),$.setAttribute("color",new Qt(R,3)),$.setAttribute("fa",new Qt(K,2)),$.computeVertexNormals();let At=new we({vertexColors:!0,roughness:.8,side:Ge});At.onBeforeCompile=S=>{S.uniforms.vt=this.viento,S.vertexShader=`attribute vec2 fa;uniform float vt;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float on=sin(vt*2.6+fa.y*.7-fa.x*1.6)*.075+sin(vt*4.3+fa.y*1.9)*.025;transformed.z+=(on+.05)*fa.x;transformed.x+=on*.6*fa.x*sign(-position.x);`)};let xt=new Lt($,At);xt.castShadow=!0,r.add(xt)}this.poster=(U,R,K,V)=>{let Z=new Lt(new be(.8,1.05),new we({map:U,roughness:.5}));Z.position.set(R,1.45,K),Z.rotation.y=V,r.add(Z)};let k=(U,R,K,V,Z,$,At=1.35)=>{U.position.set(R,0,K),U.rotation.y=V,r.add(U);let xt=kr(Z*At,$*At+.2);return xt.position.x=R,xt.position.z=K,r.add(xt),this.obs.push([R-Z/2,K-$/2,R+Z/2,K+$/2]),U};this.pon=k;let tt=k(Vd(n),this.rec.x,this.rec.z,Math.PI/2,.56,1.66),Q=new Lt(new be(.95,.95*282/900),new ge({map:e.mise,transparent:!0,toneMapped:!1}));Q.position.set(0,.33,.262),tt.add(Q),k(kd(n),this.est.x,this.est.z,0,1.88,.7),k(zo(0,1.1),o+.38,c+.4,0,.4,.4,2),k(zo(1,1.1),l-.38,c+.4,.8,.4,.4,2),k(zo(2,.92),l-.32,h-.27,.4,.34,.34,2);let J=Hr(256,176,U=>{let R=new bt(n.tela).lerp(new bt("#ffffff"),.5).getStyle(),K=new bt(n.tela).lerp(new bt("#ffffff"),.22).getStyle();U.fillStyle=K,U.beginPath(),U.roundRect(3,3,250,170,40),U.fill(),U.strokeStyle="#fff",U.lineWidth=5,U.beginPath(),U.roundRect(14,14,228,148,31),U.stroke(),U.fillStyle=R,U.beginPath(),U.roundRect(22,22,212,132,25),U.fill(),U.save(),U.clip(),U.strokeStyle="rgba(255,255,255,.55)",U.lineWidth=3;for(let V=-8;V<20;V++)U.beginPath(),U.moveTo(V*24,0),U.lineTo(V*24+176,176),U.moveTo(V*24,0),U.lineTo(V*24-176,176),U.stroke();U.restore()}),at=new we({map:J,transparent:!0,roughness:1,envMapIntensity:.35,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,depthWrite:!1}),nt=(U,R,K,V)=>{let Z=new Lt(new be(K,V),at);Z.rotation.x=-Math.PI/2,Z.position.set(U,.004,R),Z.receiveShadow=!0,r.add(Z)};for(let U of this.lugares)nt(U.x,U.z-.02,2.15,2.5);let gt=new Yt(!1);for(let U=0;U<s*7;U++)gt.esf(.045,U%2?"#fff0c0":"#ffd9ec",o+.25+U*(a-.5)/(s*7-1),b-.06,c+.06,3);for(let[U,R]of[[o+.03,1],[l-.03,-1]])for(let K=0;K<4;K++){let V=c+1.35+K*2.55;gt.caja(.03,.03,1.9,.01,"#ffffff",U,.82,V).caja(.03,.03,1.9,.01,"#ffffff",U,2.2,V).caja(.03,1.4,.03,.01,"#ffffff",U,.82,V-.95).caja(.03,1.4,.03,.01,"#ffffff",U,.82,V+.95)}r.add(gt.fin(!1));for(let U=0;U<s-1;U++){let R=Nd(n,6+(t>0?1:0));R.position.set(m[U],1.02,c+.12),Math.abs(m[U])>1.44&&Math.abs(m[U])<1.46&&(R.position.x+=Math.sign(m[U])*.32,R.scale.x=.78),!(Math.abs(m[U])<.2)&&r.add(R)}for(let[U,R]of[[o+.04,Math.PI/2],[l-.04,-Math.PI/2]]){let K=zd(n);K.position.set(U,.88,-4.1),K.rotation.y=R,r.add(K)}k(Od(n),o+.3,-.02,0,.34,.34,1.8);let q=(U,R,K,V,Z,$,At=.9,xt)=>{let S=new Lt(new be(U,R),new we({color:K,roughness:At,map:xt||null}));return S.rotation.x=-Math.PI/2,S.position.set(V,$,Z),S.receiveShadow=!0,r.add(S),S},F=60;q(F,F,n.pasto,0,0,-.06),q(2.26,.4,n.acento,T.x,h+P/2,-.004);let et=Hr(128,128,U=>{U.fillStyle="#d9c8bd",U.fillRect(0,0,128,128),U.fillStyle="#cbb8ad",U.fillRect(0,0,64,64),U.fillRect(64,64,64,64),U.strokeStyle="#b39f95",U.lineWidth=2;for(let R of[0,64])U.strokeRect(R,0,64,64),U.strokeRect(R,64,64,64)});et.wrapS=et.wrapT=Rn,et.repeat.set(F/1.3,2.1/1.3),q(F,2.3,"#ffffff",0,h+P+1.15,-.012,.8,et);let ht=et.clone();ht.repeat.set(1.2/1.3,11/1.3);for(let U of[o-.8,l+.8])q(1.24,13.4,"#ffffff",U,-.7,-.02,.8,ht);q(F,4.6,"#565364",0,h+P+4.6,-.05,.85);for(let U=-9;U<10;U++)q(1.3,.1,"#ffffff",U*2.7,h+P+4.6,-.04);let ut=new Yt;ut.caja(F,.1,.16,.03,"#ffffff",0,-.05,h+P+2.34),r.add(ut.fin());let St=Bd(n),It=new Lt(new be(.5,.5*282/900),new ge({map:e.mise,transparent:!0,toneMapped:!1}));It.position.set(0,.55,.165),It.rotation.x=-.17,St.add(It),St.position.set(T.x+1.64,0,h+P+.36),St.rotation.y=.12,r.add(St);for(let[U,R]of[[o,T.x-1.3],[T.x+2.05,l]]){let K=R-U;if(K<.7)continue;let V=Math.max(1,Math.round(K/1.9));for(let Z=0;Z<V;Z++){let $=Fd(n,K/V-.22);$.position.set(U+(Z+.5)*K/V,0,h+P+.17),r.add($)}}let Et=(U,R,K,V=0)=>{U.position.set(R,0,K),U.rotation.y=V,r.add(U);let Z=kr(1.7,1.7);Z.position.x=R,Z.position.z=K,r.add(Z)};for(let U of[o-1.9,l+1.9])for(let R of[-5.4,-1.6,2.4])Et(ih(.95+Math.random()*.25,t===2?"#b79be8":t===1?"#f2a36b":"#6fc27a"),U+Math.random()*.4,R);for(let U=0;U<6+s;U++)Et(ih(1.1,t===1?"#f2a36b":"#6fc27a"),(U-(5+s)/2)*2.4,c-2.1-U%2*.9);this.autos=[["#ff6f8f",1,3.6],["#5cb8f2",-1,5.7],["#ffd34d",1,3.6]].map(([U,R,K],V)=>{let Z=qd(U);return Z.position.set(V*9-9,-.04,h+P+K),R<0&&(Z.rotation.y=Math.PI),r.add(Z),{m:Z,d:R,v:2.4+V*.5}}),this.mapa()}autosMover(t){for(let e of this.autos)e.m.position.x+=e.d*e.v*t,Math.abs(e.m.position.x)>17&&(e.m.position.x=-e.d*17)}quita(t){this.obs=this.obs.filter(e=>e!==t)}mapa(){let t=this.C=.2,e=.19;this.gx=this.x0-7.4,this.gz=this.z0,this.nx=Math.ceil((this.A+14.8)/t),this.nz=Math.ceil((this.z1+2.6-this.z0)/t);let n=this.M=new Uint8Array(this.nx*this.nz);for(let s=0;s<this.nz;s++)for(let r=0;r<this.nx;r++){let a=this.gx+(r+.5)*t,o=this.gz+(s+.5)*t,l=0;if(o<this.z1+.32&&((a<this.x0+e||a>this.x1-e||o<this.z0+e)&&(l=1),o>this.z1-.16&&Math.abs(a-this.puerta.x)>.86&&(l=1)),!l){for(let c of this.obs)if(a>c[0]-e&&a<c[2]+e&&o>c[1]-e&&o<c[3]+e){l=1;break}}n[s*this.nx+r]=l}}celda(t,e){let n=Math.floor((t-this.gx)/this.C),s=Math.floor((e-this.gz)/this.C);if(n=Math.max(0,Math.min(this.nx-1,n)),s=Math.max(0,Math.min(this.nz-1,s)),!this.M[s*this.nx+n])return s*this.nx+n;for(let r=1;r<9;r++){let a=-1,o=1e9;for(let l=-r;l<=r;l++)for(let c=-r;c<=r;c++){let h=n+c,u=s+l;if(h<0||u<0||h>=this.nx||u>=this.nz||this.M[u*this.nx+h])continue;let f=c*c+l*l;f<o&&(o=f,a=u*this.nx+h)}if(a>=0)return a}return s*this.nx+n}camino(t,e,n,s){let r=this.nx,a=this.celda(t,e),o=this.celda(n,s),l=new Float32Array(this.M.length).fill(1e9),c=new Int32Array(this.M.length).fill(-1),h=[],u=o%r,f=o/r|0,d=b=>Math.hypot(b%r-u,(b/r|0)-f),m=(b,P)=>{let C=h.length;for(h.push([P,b]);C;){let T=C-1>>1;if(h[T][0]<=P)break;h[C]=h[T],C=T}h[C]=[P,b]},x=()=>{let b=h[0],P=h.pop();if(h.length){let C=0;for(;;){let T=C*2+1;if(T>=h.length||(T+1<h.length&&h[T+1][0]<h[T][0]&&T++,h[T][0]>=P[0]))break;h[C]=h[T],C=T}h[C]=P}return b};for(l[a]=0,m(a,d(a));h.length;){let[,b]=x();if(b===o)break;let P=b%r,C=b/r|0;for(let T=-1;T<=1;T++)for(let N=-1;N<=1;N++){if(!N&&!T)continue;let y=P+N,E=C+T;if(y<0||E<0||y>=r||E>=this.nz)continue;let z=E*r+y;if(this.M[z]||N&&T&&(this.M[C*r+y]||this.M[E*r+P]))continue;let Y=l[b]+(N&&T?1.414:1);Y<l[z]-1e-4&&(l[z]=Y,c[z]=b,m(z,Y+d(z)))}}let g=[[n,s]],p=o;for(;p!==-1&&p!==a;)g.push([this.gx+(p%r+.5)*this.C,this.gz+((p/r|0)+.5)*this.C]),p=c[p];g.reverse();let v=[],_=[t,e];for(let b=0;b<g.length;){let P=b;for(let C=Math.min(g.length-1,b+40);C>b;C--)if(this.recto(_,g[C])){P=C;break}v.push(g[P]),_=g[P],b=P+1}return v}recto(t,e){let n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.ceil(n/.1);for(let r=1;r<=s;r++){let a=t[0]+(e[0]-t[0])*r/s,o=t[1]+(e[1]-t[1])*r/s,l=Math.floor((a-this.gx)/this.C),c=Math.floor((o-this.gz)/this.C);if(l<0||c<0||l>=this.nx||c>=this.nz||this.M[c*this.nx+l])return!1}return!0}choca(t,e){for(let n of this.obs){let s=Math.max(n[0],Math.min(n[2],t.x)),r=Math.max(n[1],Math.min(n[3],t.z)),a=t.x-s,o=t.z-r,l=Math.hypot(a,o);if(!(l>=e))if(l>1e-5)t.x=s+a/l*e,t.z=r+o/l*e;else{let c=[t.x-n[0]+e,n[2]-t.x+e,t.z-n[1]+e,n[3]-t.z+e],h=c.indexOf(Math.min(...c));h===0?t.x=n[0]-e:h===1?t.x=n[2]+e:h===2?t.z=n[1]-e:t.z=n[3]+e}}if(!t.jug&&t.z>this.z1+.1&&Math.abs(t.x-this.puerta.x)>1.06){t.z=Math.max(t.z,this.z1+.42+e);return}t.z<this.z1+.3&&(!t.jug&&t.z>this.z1-e&&Math.abs(t.x-this.puerta.x)<1.06?t.x=Math.max(this.puerta.x-1.06+e,Math.min(this.puerta.x+1.06-e,t.x)):(t.x=Math.max(this.x0+e,Math.min(this.x1-e,t.x)),t.z=Math.max(this.z0+e,t.z>this.z1-e?t.z>this.z1+.1?this.z1+.3+e:this.z1-e:t.z)))}soltar(){this.raiz.traverse(t=>{t.geometry&&t.geometry.dispose()}),this.raiz.removeFromParent()}};var $s={};dm($s,{CHOCA:()=>hh,COL:()=>Ys,D:()=>Qn,FORMAS:()=>qr,LISO:()=>js,SOLIDOS:()=>ch,combina:()=>Un,contorno:()=>Ho,enIdioma:()=>Yr,icono:()=>Xr,nombre:()=>Vo,perfil:()=>oh,pinta:()=>ko,porId:()=>Pe,silueta:()=>jr,tono:()=>tn,url:()=>Dn});var Zd={jugar:["Abrir el salón","Open the salon","Abrir o salão"],seguir:["Seguir jugando","Keep playing","Continuar"],lema:["De tu barrio al mundo","From your block to the world","Do seu bairro para o mundo"],mini:["UN MINIJUEGO DE","A MINI GAME BY","UM MINIJOGO DA"],academia:["Academia","Academy","Academia"],mejoras:["Mejoras","Upgrades","Melhorias"],liga:["Liga","League","Liga"],nivel:["Nivel","Level","Nível"],salon:["Salón","Salon","Salão"],ajustes:["Ajustes","Settings","Ajustes"],aprender:["Aprender","Learn","Aprender"],sabes:["Ya lo sabés","Learned","Já sabe"],porU:["por clienta","per client","por cliente"],falta:["Se abre en el nivel {n}","Unlocks at level {n}","Abre no nível {n}"],max:["Al máximo","Maxed out","No máximo"],academiaS:["Cada diseño nuevo se cobra más. Tus clientas ya te lo van a pedir.","Every new design pays more. Clients will start asking for it.","Cada design novo rende mais. As clientes vão pedir."],mZap:["Zapatillas","Sneakers","Tênis"],mZapD:["Caminás más rápido","You walk faster","Você anda mais rápido"],mBan:["Bandeja","Tray","Bandeja"],mBanD:["Llevás más esmaltes","Carry more polish","Leva mais esmaltes"],mMan:["Tus manos","Your hands","Suas mãos"],mManD:["Hacés las uñas más rápido","You do nails faster","Você faz unhas mais rápido"],mMaq:["Máquinas","Machines","Máquinas"],mEqu:["Capacitar al equipo","Train the team","Treinar a equipe"],mEquD:["Tus empleadas trabajan y caminan más rápido","Staff work and walk faster","A equipe trabalha e anda mais rápido"],mPre:["Aromas y mimos","Scents & treats","Aromas e mimos"],mPreD:["Propinas más grandes","Bigger tips","Gorjetas maiores"],maq0:["Lima de mano","Hand file","Lixa manual"],maq1:["Torno usado","Second-hand drill","Motor usado"],maq2:["Torno profesional","Pro drill","Motor profissional"],maq3:["Lámpara UV","UV lamp","Cabine UV"],maq4:["Cabina LED","LED station","Cabine LED"],maq5:["Láser de precisión","Precision laser","Laser de precisão"],ahora:["Ahora","Now","Agora"],pMesa:["Mesa","Nail table","Mesa"],pPedi:["Spa de pies","Foot spa","Spa dos pés"],pRecep:["Recepcionista","Receptionist","Recepcionista"],pMani:["Manicura","Manicurist","Manicure"],pRepo:["Repositora","Restocker","Repositora"],pLimp:["Limpieza","Cleaner","Limpeza"],pSill:["Sala de espera","Waiting area","Sala de espera"],pCart:["Cartel luminoso","Neon sign","Letreiro neon"],pBarra:["Barra de café","Coffee bar","Café"],pMuda:["¡Mudanza!","Move up!","Mudança!"],g1:["Andá a la recepción y recibí a tu primera clienta","Go to the front desk and greet your first client","Vá à recepção e receba sua primeira cliente"],g2:["Agarrá esmaltes del estante","Grab polish from the shelf","Pegue esmaltes na estante"],g3:["Llevá los esmaltes a la mesa","Take the polish to the table","Leve os esmaltes até a mesa"],g4:["Quedate en la mesa y hacele las uñas","Stay at the table and do her nails","Fique na mesa e faça as unhas"],g5:["¡Juntá la plata!","Collect the cash!","Pegue o dinheiro!"],g6:["Parate en el círculo para comprar","Stand on the spot to buy","Pare no círculo para comprar"],gCompra:["Juntá {p} para: {n}","Save {p} for: {n}","Junte {p} para: {n}"],gListo:["Te alcanza para: {n}","You can buy: {n}","Já dá para comprar: {n}"],gMuda:["¡Ya podés mudarte a un salón más grande!","You can move to a bigger salon!","Você já pode ir para um salão maior!"],gLimpia:["Limpiá la mesa","Clean the table","Limpe a mesa"],vip:["¡Clienta VIP! Hacele las uñas vos misma","VIP client! Do her nails yourself","Cliente VIP! Faça as unhas você mesma"],vipB:["Hacerlas a mano","Do them by hand","Fazer à mão"],paga:["paga","pays","paga"],regalo:["¡Un regalo de MISE!","A gift from MISE!","Um presente da MISE!"],regD:["Elegí uno","Pick one","Escolha um"],regX:["Todo vale doble","Double earnings","Tudo em dobro"],regM:["Un sobre con plata","A cash envelope","Um envelope com dinheiro"],regV:["Patines","Roller skates","Patins"],seg:["{n} segundos","{n} seconds","{n} segundos"],subiste:["¡Subiste al nivel {n}!","Level {n}!","Você subiu ao nível {n}!"],nuevoD:["Nuevos diseños en la Academia","New designs in the Academy","Novos designs na Academia"],genial:["¡Genial!","Great!","Ótimo!"],cerrar:["Cerrar","Close","Fechar"],mudT:["¡Te mudás!","Moving up!","De mudança!"],mudD:["Tu salón quedó chico. Te esperan un lugar más grande, más clientas y mejores precios. Todo lo que aprendiste va con vos.","You have outgrown this place. A bigger salon, more clients and better prices await. Everything you learned comes with you.","Seu salão ficou pequeno. Um lugar maior, mais clientes e preços melhores. Tudo o que aprendeu vai com você."],mudB:["Abrir el salón nuevo","Open the new salon","Abrir o novo salão"],despues:["Después","Later","Depois"],s0:["El barrio","The neighborhood","O bairro"],s1:["La avenida","The avenue","A avenida"],s2:["El shopping","The mall","O shopping"],limar:["Limá las uñas","File the nails","Lixe as unhas"],pintar:["Pintalas","Paint them","Pinte"],disenar:["Tocá cada uña para el diseño","Tap each nail for the design","Toque em cada unha para o design"],brillo:["Tocá cada uña para el brillo","Tap each nail for the top coat","Toque em cada unha para o brilho"],lampara:["Mantené apretado para secar","Hold to cure","Segure para secar"],secar:["Secar","Cure","Secar"],quedaron:["¡Quedaron hermosas!","They look gorgeous!","Ficaram lindas!"],cobrar:["Cobrar","Collect","Receber"],eForma:["Elegí la forma","Choose the shape","Escolha o formato"],eColor:["Elegí el color","Choose the color","Escolha a cor"],eDis:["Elegí el diseño","Choose the design","Escolha o design"],mostrar:["Mostrarle","Show her","Mostrar"],pedido:["Su pedido","Her order","O pedido"],vipP:["Una clienta trae su pedido","A client brought her order","Uma cliente trouxe o pedido"],vipPB:["Ver el pedido","See the order","Ver o pedido"],per0:["«Sé muy bien lo que quiero»","“I know exactly what I want”","“Sei bem o que quero”"],per1:["«Si se te ocurre algo lindo, probá»","“If you have a nice idea, try it”","“Se tiver uma ideia bonita, tente”"],per2:["«Me encanta que me sorprendan»","“I love a good surprise”","“Adoro ser surpreendida”"],pidio:["Pidió","She asked for","Ela pediu"],hiciste:["Le hiciste","You did","Você fez"],seguirB:["Seguir","Continue","Continuar"],rJusto:["¡Tal cual lo pidió!","Exactly what she asked for!","Exatamente como ela pediu!"],rJustoD:["Te pagó completo y dejó propina.","She paid in full and left a tip.","Pagou tudo e deixou gorjeta."],rEncanto:["No era lo que pidió… ¡y le encantó!","Not what she asked for… and she loves it!","Não era o pedido… e ela adorou!"],rEncantoD:["Te arriesgaste y te pagó mucho más.","You took a risk and she paid much more.","Você arriscou e ela pagou bem mais."],rMaso:["Esperaba otra cosa","She expected something else","Ela esperava outra coisa"],rMasoD:["Se las deja, pero te pagó menos.","She will keep them, but she paid less.","Vai ficar com elas, mas pagou menos."],rOdio:["No le gustó nada","She really doesn’t like them","Ela não gostou nada"],rOdioD:["Se fue enojada. Hacer lo que pide es lo seguro.","She left upset. Doing what she asks is the safe bet.","Saiu chateada. Fazer o que ela pede é o seguro."],gRegalo:["El robot de MISE te trajo un regalo","The MISE robot has a gift for you","O robô da MISE trouxe um presente"],volviste:["¡Volviste!","Welcome back!","Você voltou!"],volvisteD:["Tu equipo siguió trabajando y juntó","Your team kept working and earned","Sua equipe continuou e ganhou"],ligaT:["Tu liga de la semana","Your league this week","Sua liga da semana"],ligaD:["Lo que ganás de lunes a domingo define tu liga.","What you earn Monday to Sunday sets your league.","O que ganha de segunda a domingo define sua liga."],ligaF:["Te faltan {p} para {l}","{p} to reach {l}","Faltam {p} para {l}"],ligaMax:["¡Estás en la liga más alta!","You are in the top league!","Você está na liga mais alta!"],mejor:["Tu mejor semana","Your best week","Sua melhor semana"],clientas:["Clientas atendidas","Clients served","Clientes atendidas"],disenos:["Diseños aprendidos","Designs learned","Designs aprendidos"],mes:["Este mes","This month","Este mês"],l0:["Bronce","Bronze","Bronze"],l1:["Plata","Silver","Prata"],l2:["Oro","Gold","Ouro"],l3:["Platino","Platinum","Platina"],l4:["Diamante","Diamond","Diamante"],sonido:["Sonidos","Sounds","Sons"],musica:["Música","Music","Música"],idioma:["Idioma","Language","Idioma"],borrar:["Empezar de cero","Start over","Começar do zero"],borrarS:["Se borra todo tu avance. ¿Empezar de cero?","This erases all your progress. Start over?","Isso apaga todo o seu progresso. Começar do zero?"],si:["Sí, borrar","Yes, erase","Sim, apagar"],no:["No, seguir igual","No, keep playing","Não, continuar"]},ji=0,Vr=["es","en","pt"];function Gr(i){let t=Vr.indexOf(String(i||"").slice(0,2));return i!==void 0&&(ji=t<0?1:t),document.documentElement.lang=Vr[ji],Vr[ji]}var ft=(i,t)=>{let e=Zd[i]?Zd[i][ji]:i;if(t)for(let n in t)e=e.replace("{"+n+"}",t[n]);return e},$i=i=>i[ji],ve=i=>{if(i=Math.floor(i),i<1e4)return"$"+i.toLocaleString(ji===1?"en-US":"es-AR");let t=["K","M","B","T"],e=-1,n=i;for(;n>=1e3&&e<3;)n/=1e3,e++;let s=n<100?(Math.floor(n*10)/10).toString():Math.floor(n).toString();return"$"+(ji===1?s:s.replace(".",","))+t[e]};var lh=Math.PI*2,Bo=i=>()=>(i=i*16807%2147483647,(i-1)/2147483646),bi=(i,t,e,n,s,...r)=>{let a=i.createLinearGradient(t,e,n,s);return r.forEach(([o,l])=>a.addColorStop(o,l)),a},a1=(i,t,e,n,s,r)=>{i.fillStyle=r,i.beginPath(),i.moveTo(0,0),i.lineTo(t,0),i.lineTo(t,e*(n+s)),i.quadraticCurveTo(t/2,e*(n-s),0,e*(n+s)),i.fill()},o1=(i,t,e,n,s,r="#ffd34d")=>{i.fillStyle=s;for(let a=0;a<5;a++){let o=a/5*lh-.3;i.beginPath(),i.ellipse(t+Math.cos(o)*n*.62,e+Math.sin(o)*n*.62,n*.5,n*.38,o,0,7),i.fill()}i.fillStyle=r,i.beginPath(),i.arc(t,e,n*.28,0,7),i.fill()},l1=(i,t,e,n,s)=>{i.fillStyle=s,i.beginPath(),i.moveTo(t,e+n),i.bezierCurveTo(t-n*1.7,e-n*.2,t-n*.7,e-n*1.2,t,e-n*.35),i.bezierCurveTo(t+n*.7,e-n*1.2,t+n*1.7,e-n*.2,t,e+n),i.fill()},Jd=(i,t,e,n,s)=>{i.fillStyle=s,i.beginPath();for(let r=0;r<8;r++){let a=r/8*lh,o=r%2?n*.28:n;i.lineTo(t+Math.sin(a)*o,e-Math.cos(a)*o)}i.fill()},Fo=(i,t,e,n,s,r,a=.6,o=2.4)=>{let l=Bo(s);for(let c=0;c<n;c++)i.fillStyle=r[Math.floor(l()*r.length)],i.globalAlpha=.45+l()*.55,i.beginPath(),i.arc(l()*t,l()*e,(a+l()*o)*t/128,0,7),i.fill();i.globalAlpha=1},c1="#f7cfcf",tn=(i,t)=>{i.length===4&&(i="#"+[...i.slice(1)].map(s=>s+s).join(""));let e=parseInt(i.slice(1),16),n=s=>Math.round(t<=1?s*t:255-(255-s)/t);return"#"+[e>>16,e>>8&255,e&255].map(s=>n(s).toString(16).padStart(2,"0")).join("")},Ys=[["#e9b7a2","Nude","Nude","Nude"],["#d4122f","Rojo","Red","Vermelho"],["#ff5fa8","Rosa chicle","Bubblegum pink","Rosa chiclete"],["#f8c8d4","Rosa bebé","Baby pink","Rosa bebê"],["#17131c","Negro","Black","Preto"],["#f8f5f3","Blanco","White","Branco"],["#b99af0","Lila","Lilac","Lilás"],["#8ccdf2","Celeste","Sky blue","Azul claro"],["#6d0f27","Bordó","Burgundy","Vinho"],["#e6127d","Fucsia","Fuchsia","Fúcsia"],["#ff6f5e","Coral","Coral","Coral"],["#0d7a5f","Esmeralda","Emerald","Esmeralda"],["#6a35c9","Violeta","Purple","Roxo"],["#16245c","Azul noche","Midnight blue","Azul noite"]].map(([i,...t],e)=>({c:i,n:t,i:e})),qr=[["Cuadrada","Square","Quadrada"],["Ovalada","Oval","Oval"],["Almendra","Almond","Amêndoa"],["Bailarina","Ballerina","Bailarina"],["Stiletto","Stiletto","Stiletto"]],Qn=[{id:"nude",n:["Nude","Nude","Nude"],niv:1,costo:0,precio:5,f:1,b:"#e9b7a2"},{id:"rojo",n:["Rojo clásico","Classic red","Vermelho clássico"],niv:1,costo:0,precio:6,f:1,b:"#d4122f"},{id:"francesita",n:["Francesita","French tips","Francesinha"],niv:1,costo:40,precio:9,f:0,b:c1,d:(i,t,e,n)=>a1(i,t,e,.24,.075,"#fff")},{id:"chicle",n:["Rosa chicle","Bubblegum pink","Rosa chiclete"],niv:2,costo:110,precio:11,f:0,b:"#ff5fa8"},{id:"lunares",n:["Lunares","Polka dots","Bolinhas"],niv:2,costo:220,precio:14,f:1,b:"#ff8fb8",d:(i,t,e,n)=>{i.fillStyle="#fff";for(let s=0;s<8;s++)for(let r=0;r<4;r++)i.beginPath(),i.arc((r+(s%2?.75:.25))*t/3.4,(s+.5)*e/8,t*.062,0,7),i.fill()}},{id:"babyboomer",n:["Baby boomer","Baby boomer ombré","Baby boomer"],niv:3,costo:420,precio:18,f:2,b:"#f6c3bf",d:(i,t,e,n)=>{i.fillStyle=bi(i,0,0,0,e,[0,"#fff"],[.28,"rgba(255,255,255,.9)"],[.72,"rgba(255,255,255,0)"]),i.fillRect(0,0,t,e)}},{id:"corazones",n:["Corazones","Little hearts","Corações"],niv:3,costo:700,precio:22,f:2,b:"#ffd9e2",d:(i,t,e,n)=>{[[.3,.2,.13],[.7,.36,.1],[.34,.55,.1],[.68,.72,.12]].forEach(([s,r,a])=>l1(i,s*t,r*e,a*t,"#e3123f"))}},{id:"leopardo",n:["Animal print","Leopard print","Oncinha"],niv:4,costo:1200,precio:28,f:3,b:"#e9b877",d:(i,t,e,n)=>{let s=Bo(77);for(let r=0;r<8;r++)for(let a=0;a<4;a++){let o=(a+.2+s()*.6+r%2*.4-.2)*t/3.6,l=(r+.3+s()*.5)*e/8,c=t*(.07+s()*.035);i.fillStyle=tn(n,.62),i.beginPath(),i.arc(o,l,c*.7,0,7),i.fill(),i.strokeStyle="#2f1a12",i.lineWidth=t*.04,i.lineCap="round";let h=s()*6;i.beginPath(),i.arc(o,l,c,h,h+1.9),i.stroke(),i.beginPath(),i.arc(o,l,c,h+2.7,h+4.6),i.stroke()}}},{id:"glitter",n:["Glitter","Glitter","Glitter"],niv:4,costo:1900,precio:34,f:2,b:"#e58ec2",ac:"glitter",d:(i,t,e,n)=>{i.fillStyle=bi(i,0,0,0,e,[0,tn(n,1.5)],[1,n]),i.fillRect(0,0,t,e),Fo(i,t,e,700,5,["#fff","#ffe7a8",tn(n,1.7),"#e9dcff","#fff6d6"])}},{id:"flores",n:["Florcitas","Daisies","Florzinhas"],niv:5,costo:3e3,precio:42,f:2,b:"#bfe3f5",d:(i,t,e,n)=>{[[.3,.16,.2],[.74,.34,.17],[.28,.55,.17],[.7,.76,.21]].forEach(([s,r,a])=>o1(i,s*t,r*e,a*t,"#fff"))}},{id:"gingham",n:["Cuadrillé","Gingham","Xadrez vichy"],niv:5,costo:4600,precio:50,f:0,b:"#fff",d:(i,t,e,n)=>{let s=n==="#ffffff"||n==="#fff";i.fillStyle="#fff",i.fillRect(0,0,t,e),i.globalAlpha=.55,i.fillStyle=s?"#ff4a80":n;let r=t/5;for(let a=0;a<5;a+=2)i.fillRect(a*r,0,r,e);for(let a=0;a*r<e;a+=2)i.fillRect(0,a*r,t,r);i.globalAlpha=1}},{id:"marmol",n:["Mármol","Marble","Mármore"],niv:6,costo:7e3,precio:62,f:3,b:"#f7f4f2",d:(i,t,e,n)=>{let s=Bo(31);for(let r=0;r<9;r++){i.strokeStyle=r%4===3?"rgba(212,170,84,.95)":`rgba(110,108,122,${.2+s()*.4})`,i.lineWidth=t*(.008+s()*.03),i.beginPath();let a=s()*t,o=-5;for(i.moveTo(a,o);o<e;)a+=(s()-.42)*t*.36,o+=e*(.06+s()*.09),i.lineTo(a,o);i.stroke()}}},{id:"cromo",n:["Cromo espejo","Mirror chrome","Cromado espelho"],niv:6,costo:11e3,precio:76,f:3,b:"#d9dbe6",ac:"cromo"},{id:"ojogato",n:["Ojo de gato","Cat eye","Olho de gato"],niv:7,costo:17e3,precio:92,f:2,b:"#3d1b6b",ac:"gato",d:(i,t,e,n)=>{i.fillStyle=bi(i,0,0,t,0,[0,tn(n,.45)],[.3,tn(n,1.25)],[.5,tn(n,3.4)],[.7,tn(n,1.25)],[1,tn(n,.45)]),i.save(),i.translate(t/2,e/2),i.rotate(.22),i.translate(-t/2,-e/2),i.fillRect(-t,-e,t*3,e*3),i.restore(),Fo(i,t,e,260,9,["#fff","#d9b8ff"],.3,1)}},{id:"acuarela",n:["Acuarela","Watercolor","Aquarela"],niv:7,costo:26e3,precio:112,f:2,b:"#fff8fb",d:(i,t,e,n)=>{[["255,130,170",.25,.2,.5],["120,190,255",.8,.42,.5],["255,214,110",.25,.62,.42],["180,140,255",.75,.85,.5]].forEach(([s,r,a,o])=>{let l=i.createRadialGradient(r*t,a*e,0,r*t,a*e,o*t);l.addColorStop(0,`rgba(${s},.85)`),l.addColorStop(.75,`rgba(${s},.5)`),l.addColorStop(1,`rgba(${s},0)`),i.fillStyle=l,i.fillRect(0,0,t,e)})}},{id:"llamas",n:["Llamas","Flames","Chamas"],niv:8,costo:4e4,precio:138,f:4,b:"#17131c",d:(i,t,e,n)=>{for(let[s,r]of[[1,"#ff3b2f"],[.78,"#ff9a1f"],[.52,"#ffe14d"]]){i.fillStyle=r,i.beginPath(),i.moveTo(0,e);for(let a=0;a<=5;a++){let o=a/5*t,l=e*(1-s*[.42,.74,.5,.86,.55,.7][a]);i.quadraticCurveTo(o-t*.13,e*(1-s*.22),o,l),i.quadraticCurveTo(o+t*.015,e*(1-s*.3),o+t*.1,e*(1-s*.24))}i.lineTo(t,e),i.fill()}}},{id:"aura",n:["Aura","Aura nails","Aura"],niv:8,costo:62e3,precio:168,f:2,b:"#ffd0e6",d:(i,t,e,n)=>{let s=n==="#ffd0e6"?"#ff3f7f":n;i.fillStyle=tn(s,2.6),i.fillRect(0,0,t,e);let r=i.createRadialGradient(t/2,e*.48,0,t/2,e*.48,t*.8);r.addColorStop(0,s),r.addColorStop(.35,tn(s,1.35)),r.addColorStop(1,tn(s,2.6)),i.fillStyle=r,i.fillRect(0,0,t,e)}},{id:"mariposas",n:["Mariposas","Butterflies","Borboletas"],niv:9,costo:95e3,precio:205,f:3,b:"#cfc4ff",d:(i,t,e,n)=>{i.fillStyle=bi(i,0,0,0,e,[0,tn(n,.82)],[1,tn(n,1.25)]),i.fillRect(0,0,t,e),[[.38,.24,.23,.3],[.66,.62,.27,-.35]].forEach(([s,r,a,o])=>{i.save(),i.translate(s*t,r*e),i.rotate(o),a*=t;for(let l of[-1,1])i.fillStyle="#2b2350",i.beginPath(),i.ellipse(l*a*.62,-a*.35,a*.62,a*.5,l*-.6,0,7),i.ellipse(l*a*.5,a*.42,a*.44,a*.38,l*.6,0,7),i.fill(),i.fillStyle="#7d6bff",i.beginPath(),i.ellipse(l*a*.62,-a*.35,a*.43,a*.33,l*-.6,0,7),i.ellipse(l*a*.5,a*.42,a*.28,a*.23,l*.6,0,7),i.fill();i.fillStyle="#2b2350",i.beginPath(),i.ellipse(0,0,a*.1,a*.62,0,0,7),i.fill(),i.restore()})}},{id:"dorado",n:["Hojas de oro","Gold foil","Folhas de ouro"],niv:9,costo:145e3,precio:250,f:3,b:"#1d3b36",ac:"oro",d:(i,t,e,n)=>{let s=Bo(12);for(let r=0;r<20;r++){let a=s()*t,o=s()*s()*e*1.1,l=t*(.05+s()*.13);i.fillStyle=["#ffe9a3","#e8b93f","#c98d1f"][r%3],i.beginPath();for(let c=0;c<7;c++){let h=c/7*lh,u=l*(.5+s()*.7);i.lineTo(a+Math.cos(h)*u,o+Math.sin(h)*u)}i.fill()}}},{id:"galaxia",n:["Galaxia","Galaxy","Galáxia"],niv:10,costo:22e4,precio:305,f:4,b:"#120b2e",ac:"gato",d:(i,t,e,n)=>{[["120,60,220",.3,.25,.8],["30,150,220",.75,.55,.7],["235,70,160",.3,.8,.7]].forEach(([s,r,a,o])=>{let l=i.createRadialGradient(r*t,a*e,0,r*t,a*e,o*t);l.addColorStop(0,`rgba(${s},.85)`),l.addColorStop(1,`rgba(${s},0)`),i.fillStyle=l,i.fillRect(0,0,t,e)}),Fo(i,t,e,150,3,["#fff","#cfe6ff"],.3,1.1),[[.3,.3,.1],[.7,.5,.13],[.4,.76,.09]].forEach(([s,r,a])=>Jd(i,s*t,r*e,a*t,"#fff"))}},{id:"perlas",n:["Perlas 3D","3D pearls","Pérolas 3D"],niv:11,costo:34e4,precio:375,f:2,b:"#fbe9e4",ac:"perla",p:[[.5,.14,.11],[.28,.24,.075],[.72,.25,.075],[.5,.34,.085],[.36,.47,.055],[.64,.48,.055],[.5,.58,.05]]},{id:"holo",n:["Holográfico","Holographic","Holográfico"],niv:12,costo:52e4,precio:460,f:3,b:"#cfd6ff",ac:"holo",d:(i,t,e,n)=>{i.globalAlpha=n==="#cfd6ff"?1:.62,i.fillStyle=bi(i,0,0,t,e,[0,"#ffb3e6"],[.2,"#b9c4ff"],[.4,"#aef5ff"],[.6,"#c9ffcf"],[.8,"#fff3ae"],[1,"#ffb9d5"]),i.fillRect(0,0,t,e),i.globalAlpha=1,Fo(i,t,e,200,8,["#fff"],.3,.9)}},{id:"strass",n:["Strass","Rhinestones","Strass"],niv:13,costo:8e5,precio:570,f:4,b:"#e2457f",ac:"strass",p:[[.5,.1,.1],[.3,.17,.08],[.7,.17,.08],[.5,.24,.09],[.36,.33,.07],[.64,.33,.07],[.5,.42,.075],[.5,.54,.06],[.5,.65,.05]]},{id:"mise",n:["Edición MISE","MISE edition","Edição MISE"],niv:14,costo:125e4,precio:720,f:3,b:"#8b3dff",ac:"cromo",d:(i,t,e,n)=>{i.fillStyle=bi(i,0,e,t,0,[0,"#8a35ff"],[.5,"#6f86ff"],[1,"#28c4ff"]),i.fillRect(0,0,t,e),i.strokeStyle="#fff",i.lineWidth=t*.1,i.lineJoin="miter",i.beginPath(),i.moveTo(t*.24,e*.6),i.lineTo(t*.24,e*.4),i.lineTo(t*.5,e*.53),i.lineTo(t*.76,e*.4),i.lineTo(t*.76,e*.6),i.stroke()}}],Pe=Object.fromEntries(Qn.map((i,t)=>[i.id,Object.assign(i,{i:t})]));function ko(i,t=128,e=224,n=document.createElement("canvas")){n.width=t,n.height=e;let s=n.getContext("2d");return s.fillStyle=i.b,s.fillRect(0,0,t,e),i.d&&i.d(s,t,e,i.b),n}var js={id:"liso",n:["Liso con brillo","Glossy, plain","Liso com brilho"],precio:6,f:1,b:"#d4122f"},ch=["nude","rojo","chicle"],Un=(i,t,e)=>{let n=i==="liso"?js:Pe[i];return Object.assign(Object.create(null),n,{f:t,b:e,clave:i+t+e})},hh={francesita:["#f8f5f3"],lunares:["#f8f5f3","#f8c8d4"],babyboomer:["#f8f5f3"],flores:["#f8f5f3","#f8c8d4"],corazones:["#d4122f","#ff6f5e","#e6127d","#6d0f27"],llamas:["#d4122f","#ff6f5e"],galaxia:["#f8f5f3","#f8c8d4","#e9b7a2"],strass:["#f8f5f3"],perlas:["#f8f5f3"]};function oh(i,t){let e=Math.pow(Math.min(1,t/.16+1e-4),.5)*.5,n=(r,a,o)=>(o=Math.min(1,Math.max(0,(o-r)/(a-r))),o*o*(3-2*o)),s=[()=>1-.06*t-(t>.95?Math.pow((t-.95)/.05,3)*.16:0),()=>t<.68?1:Math.sqrt(Math.max(0,1-((t-.68)/.32)**2)),()=>t<.4?1:Math.pow(Math.max(0,1-((t-.4)/.6)**2),.72),()=>1-.5*n(.4,1,t)-(t>.96?((t-.96)/.04)**3*.1:0),()=>1-Math.pow(n(.3,1.04,t)*1,1.02)*.97][i]();return Math.min(e*2,1)*.5*Math.max(0,s)}function Ho(i,t,e,n,s=0){i.beginPath();let r=40;for(let a=0;a<=r;a++){let o=a/r;i[a?"lineTo":"moveTo"](e/2-oh(t,o)*e*(1-s),n-o*n)}for(let a=r;a>=0;a--){let o=a/r;i.lineTo(e/2+oh(t,o)*e*(1-s),n-o*n)}i.closePath()}var Wr={};function Xr(i,t=160){let e=typeof i=="object"?i:Pe[i],n=(e.clave||e.id)+t;if(Wr[n])return Wr[n];let s=document.createElement("canvas");s.width=s.height=t;let r=s.getContext("2d"),a=t*.88,o=a*.56;if(r.translate((t-o)/2,t*.05),r.save(),r.shadowColor="rgba(60,10,60,.35)",r.shadowBlur=t*.05,r.shadowOffsetY=t*.025,Ho(r,e.f,o,a),r.fillStyle=e.b,r.fill(),r.restore(),r.save(),Ho(r,e.f,o,a),r.clip(),r.drawImage(ko(e),0,0,o,a),e.ac==="cromo"&&(r.globalAlpha=e.id==="mise"?.35:e.b==="#d9dbe6"?1:.55,r.fillStyle=bi(r,0,0,o,a,[0,"#fff"],[.22,"#9aa0b5"],[.4,"#f7f8ff"],[.56,"#6d7288"],[.75,"#e9ecf9"],[1,"#8e93a8"]),r.fillRect(0,0,o,a),r.globalAlpha=1),e.p)for(let[c,h,u]of e.p){let f=c*o,d=(1-h)*a*1,m=u*o;if(e.ac==="perla"){let x=r.createRadialGradient(f-m*.3,d-m*.35,0,f,d,m);x.addColorStop(0,"#fff"),x.addColorStop(.6,"#f3e4e8"),x.addColorStop(1,"#c4a6b4"),r.fillStyle=x,r.beginPath(),r.arc(f,d,m,0,7),r.fill()}else r.fillStyle="#dff1ff",r.beginPath(),r.arc(f,d,m,0,7),r.fill(),Jd(r,f,d,m*1.1,"#fff"),r.strokeStyle="#8fb6dd",r.lineWidth=1,r.beginPath(),r.arc(f,d,m,0,7),r.stroke()}let l=bi(r,0,0,o,0,[0,"rgba(40,0,40,.28)"],[.18,"rgba(40,0,40,0)"],[.82,"rgba(40,0,40,0)"],[1,"rgba(40,0,40,.28)"]);return r.fillStyle=l,r.fillRect(0,0,o,a),r.fillStyle="rgba(255,255,255,.62)",r.beginPath(),r.ellipse(o*.27,a*.55,o*.055,a*.25,.03,0,7),r.fill(),r.restore(),Wr[n]=s}var Dn=(i,t=160)=>{let e="u"+(i.clave||i.id||i)+t;return Wr[e]||(Wr[e]=Xr(i,t).toDataURL())},Vo=i=>$i(Pe[i].n),Yr=$i,ah={};function jr(i){if(ah[i])return ah[i];let t=document.createElement("canvas");t.width=t.height=130;let e=t.getContext("2d"),n=[92,96,108,112,118][i],s=68;e.translate(65-s/2,124-n),e.shadowColor="rgba(60,10,60,.3)",e.shadowBlur=6,e.shadowOffsetY=3,Ho(e,i,s,n);let r=e.createLinearGradient(0,0,s,0);return r.addColorStop(0,"#f0608f"),r.addColorStop(.45,"#ff93bb"),r.addColorStop(1,"#e24c80"),e.fillStyle=r,e.fill(),e.shadowColor="transparent",e.fillStyle="rgba(255,255,255,.75)",e.beginPath(),e.ellipse(s*.3,n*.6,s*.06,n*.22,0,0,7),e.fill(),ah[i]=t.toDataURL()}var te,Nn,pn,tp;var Zs=0,$r=0,Kd,ti={son:!0,mus:!0};function ep(){if(!te){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;te=new i;let t=te.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.connect(te.destination),Nn=te.createGain(),Nn.gain.value=.8,Nn.connect(t),pn=te.createGain(),pn.gain.value=0;let e=te.createBiquadFilter();e.type="lowpass",e.frequency.value=3600,pn.connect(e),e.connect(t);let n=te.sampleRate*1.5,s=te.createBuffer(1,n,te.sampleRate),r=s.getChannelData(0);for(let a=0;a<n;a++)r[a]=Math.random()*2-1;tp=s}te.state!=="running"&&te.resume(),Kd||(Zs=te.currentTime+.1,Kd=setInterval(u1,90)),dh()}function dh(){te&&(pn.gain.setTargetAtTime(ti.mus?.3:0,te.currentTime,.3),Nn.gain.setTargetAtTime(ti.son?.8:0,te.currentTime,.05))}function np(i){te&&(i?te.suspend():te.resume())}var Te=()=>te&&te.state==="running"&&ti.son;function oe(i,t=0,e=.2,n=.2,s="sine",r=.004,a=Nn,o){let l=te.createOscillator(),c=te.createGain(),h=te.currentTime+t;l.type=s,l.frequency.setValueAtTime(i,h),o&&l.frequency.exponentialRampToValueAtTime(o,h+e),c.gain.setValueAtTime(0,h),c.gain.linearRampToValueAtTime(n,h+r),c.gain.exponentialRampToValueAtTime(6e-4,h+e),l.connect(c),c.connect(a),l.start(h),l.stop(h+e+.03)}function Zi(i,t,e,n,s=1,r="bandpass",a=Nn,o){let l=te.createBufferSource(),c=te.createGain(),h=te.createBiquadFilter(),u=te.currentTime+i;l.buffer=tp,h.type=r,h.frequency.setValueAtTime(n,u),o&&h.frequency.exponentialRampToValueAtTime(o,u+t),h.Q.value=s,c.gain.setValueAtTime(0,u),c.gain.linearRampToValueAtTime(e,u+Math.min(.012,t/4)),c.gain.exponentialRampToValueAtTime(6e-4,u+t),l.connect(h),h.connect(c),c.connect(a),l.start(u,Math.random()),l.stop(u+t+.02)}var mn=(i,t,e=.12,n=.5)=>{oe(i,t,n,e),oe(i*2.76,t,n*.45,e*.28),oe(i*5.4,t,n*.2,e*.1)},uh=0,fh=0,ip=()=>{if(!Te())return;let i=te.currentTime;if(i-fh<.035)return;uh=i-fh<.5?Math.min(uh+1,22):0,fh=i;let t=1050*Math.pow(2,uh/24);oe(t,0,.07,.07,"triangle"),oe(t*1.5,.035,.16,.075,"triangle")},sp=()=>{Te()&&oe(420+Math.random()*120,0,.05,.05,"triangle")},ph=(i=1)=>{Te()&&oe(330*i,0,.09,.17,"sine",.003,Nn,760*i)},gn=()=>{Te()&&(oe(620,0,.05,.1,"triangle"),oe(930,.03,.07,.07,"triangle"))},rp=i=>{Te()&&(mn(1250+i*95,0,.06,.18),Zi(0,.03,.05,5200))},ap=i=>{Te()&&(mn(980+i*60,0,.055,.16),oe(190,0,.05,.09))},mh=()=>{Te()&&(mn(1568,0,.06,.7),mn(1244.5,.16,.055,.8))},op=()=>{if(Te())for(let i=0;i<3;i++)Zi(i*.13,.12,.09,2400+i*500,1.6)},Wo=()=>{Te()&&[1046,1318,1568,2093].forEach((i,t)=>mn(i,t*.055,.06,.4))},ei=()=>{Te()&&(Zi(0,.3,.09,700,.8,"bandpass",Nn,5200),[523,659,784,1046,1318].forEach((i,t)=>{oe(i,.05+t*.065,.32,.11,"triangle"),mn(i*2,.05+t*.065,.035,.4)}),oe(110,0,.22,.25,"sine",.004,Nn,60))},Jr=()=>{if(Te()){[523,659,784,1046].forEach((i,t)=>oe(i,t*.11,.3,.13,"triangle")),[1046,1318,1568].forEach(i=>{oe(i,.46,.95,.075,"triangle"),mn(i,.46,.05,1.1)});for(let i=0;i<9;i++)mn(1600+Math.random()*2400,.5+i*.06,.022,.3)}},Kr=()=>{Te()&&[784,988,1175,1568].forEach((i,t)=>mn(i,t*.09,.07,.5))},Qr=()=>{Te()&&(oe(240,0,.1,.1,"triangle"),oe(190,.09,.14,.1,"triangle"))},lp=()=>{Te()&&Zi(0,.085,.11,3600+Math.random()*1700,2.2)},cp=()=>{Te()&&Zi(0,.1,.03,1200+Math.random()*500,1)},hp=()=>{if(Te()){[659,784,988,1319,1568].forEach((i,t)=>{oe(i,t*.08,.4,.1,"triangle"),mn(i*2,t*.08,.05,.6)});for(let i=0;i<12;i++)mn(1800+Math.random()*1800,.4+i*.05,.03,.3)}},up=()=>{Te()&&(oe(440,0,.22,.1,"triangle"),oe(392,.2,.34,.1,"triangle"))},fp=()=>{Te()&&[392,370,349,294].forEach((i,t)=>oe(i,t*.2,t===3?.8:.24,.11,"triangle",.01,Nn,t===3?247:void 0))},dp=i=>{Te()&&(mn(1046*Math.pow(2,[0,2,4,7,9][i%5]/12),0,.09,.5),ph(1.3))},pp=i=>{Te()&&oe(220+i*260,0,.12,.035,"sawtooth")},h1=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59],[53,57,60,67],[55,59,62,65],[52,55,59,62],[57,60,64,67]],Qd=[72,74,76,79,81,84],Go=2,Zr=i=>440*Math.pow(2,(i-69)/12);function u1(){if(!te||te.state!=="running")return;Zs<te.currentTime-.3&&(Zs=te.currentTime+.05);let i=60/92/2;for(;Zs<te.currentTime+.28;){let t=Zs-te.currentTime+($r%2?i*.14:0),e=h1[Math.floor($r/8)%8],n=$r%8;ti.mus&&((n===0||n===3||n===6)&&e.forEach((s,r)=>{oe(Zr(s),t+r*.012,n?.5:1.1,n?.035:.055,"triangle",.012,pn),n||oe(Zr(s+12),t+r*.012,.5,.012,"sine",.01,pn)}),(n===0||n===5)&&oe(Zr(e[0]-12),t,.42,.17,"sine",.01,pn),(n===0||n===4)&&oe(125,t,.16,.24,"sine",.003,pn,45),(n===2||n===6)&&Zi(t,.11,.07,1900,.7,"bandpass",pn),Zi(t,.035,n%2?.018:.032,8200,.8,"highpass",pn),Math.floor($r/64)%2&&Math.random()<(n%2?.3:.55)&&(Go=Math.max(0,Math.min(5,Go+Math.floor(Math.random()*3)-1)),oe(Zr(Qd[Go]),t,.42,.05,"sine",.006,pn),oe(Zr(Qd[Go])*2,t,.15,.012,"sine",.004,pn))),$r++,Zs+=i}}var Dt=i=>document.getElementById(i),f1=window.__dir||(i=>i),Ie,ni=()=>Np(),Si=null,ta=-1,vh="",d1='<svg viewBox="0 0 20 20"><path d="M3 3l14 14M17 3L3 17"/></svg>',p1=[["#c98148","#f0b27e","#8a4f25"],["#a9b4c6","#e6ecf5","#6d7a90"],["#f0ad1c","#ffe184","#b27405"],["#58c0b7","#c5f4ee","#26857d"],["#4c9bff","#cfe9ff","#7c3aed"]],mp=i=>{let[t,e,n]=p1[i];return`<svg class="med" viewBox="0 0 100 100"><path d="M28 4h44L60 40H40z" fill="${i>3?"#8b3dff":"#ff4f9a"}"/><path d="M44 4h12v36H44z" fill="#fff" opacity=".55"/><circle cx="50" cy="62" r="33" fill="${n}"/><circle cx="50" cy="60" r="32" fill="${t}"/><circle cx="50" cy="60" r="25" fill="${e}"/><path d="M41 76V56c0-9 4-15 9-15s9 6 9 15v20z" fill="${t}"/><path d="M41 56c0-9 4-15 9-15s9 6 9 15c-5-4-13-4-18 0z" fill="#fff"/></svg>`},gp={zap:["#e3f4ff",'<path d="M3 21c0-5 1-10 1-10l6-2 4 5 10 4c4 1 5 3 5 6H3z" fill="#28a7e8"/><path d="M3 24h26v3H5c-1 0-2-1-2-3z" fill="#fff" stroke="#28a7e8" stroke-width="1.500"/><path d="M13 14l3-2M16 16l3-2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'],ban:["#ffe9f2",'<rect x="2" y="22" width="28" height="4" rx="2" fill="#c6a15a"/><rect x="5" y="12" width="7" height="10" rx="2" fill="#ff4f9a"/><rect x="7" y="6" width="3" height="7" rx="1" fill="#33203f"/><rect x="13" y="12" width="7" height="10" rx="2" fill="#8b5cf6"/><rect x="15" y="6" width="3" height="7" rx="1" fill="#33203f"/><rect x="21" y="12" width="7" height="10" rx="2" fill="#ffc62e"/><rect x="23" y="6" width="3" height="7" rx="1" fill="#33203f"/>'],man:["#fff0dc",'<path d="M9 29V16l-4-4c-1-2 1-3 3-2l4 3V5c0-3 4-3 4 0v6-8c0-3 4-3 4 0v9-7c0-2 4-2 4 0v14c0 5-2 8-4 10z" fill="#f3b48c"/><path d="M12.500 5c0-2 3-2 3 0v3h-3zM16.500 3c0-2 3-2 3 0v3h-3zM20.500 5c0-2 3-2 3 0v3h-3z" fill="#ff4f9a"/>'],maq:["#ece4ff",'<rect x="3" y="8" width="26" height="17" rx="6" fill="#8b5cf6"/><path d="M8 25v-6c0-3 3-4 8-4s8 1 8 4v6z" fill="#2a1240"/><path d="M10 17h12" stroke="#c9a6ff" stroke-width="2.500" stroke-linecap="round"/><circle cx="24" cy="12" r="1.600" fill="#7dffb2"/>'],equ:["#dff8ea",'<circle cx="11" cy="11" r="5" fill="#f3b48c"/><path d="M6 11c0-7 10-7 10 0-3-2-7-2-10 0z" fill="#6d3a22"/><path d="M3 27c0-7 3-10 8-10s8 3 8 10z" fill="#1f9d52"/><circle cx="22" cy="13" r="4" fill="#8d5836"/><path d="M18 13c0-6 8-6 8 0-2-2-6-2-8 0z" fill="#2a1b16"/><path d="M19 27c1-5 0-7 3-8 5 0 7 3 7 8z" fill="#28a7e8"/>'],pre:["#ffe7e7",'<path d="M16 28C4 20 3 13 6 9c3-3 8-2 10 2 2-4 7-5 10-2 3 4 2 11-10 19z" fill="#ff4f6e"/><path d="M9 12c1-2 3-2 4-1" stroke="#fff" stroke-width="2.200" stroke-linecap="round" fill="none"/>']},Js=i=>{if(i=Math.floor(i),i===ta)return;let t=Dt("plata");Dt("din").textContent=ve(i),i>ta&&ta>=0&&!t.classList.contains("salta")&&(t.classList.add("salta"),setTimeout(()=>t.classList.remove("salta"),230)),ta=i,xp()},xh=0;function xp(){xh||(xh=setTimeout(()=>{if(xh=0,!Ie)return;let i=ni();Dt("bAca").classList.toggle("hay",Qn.some(t=>!i.dis.includes(t.id)&&t.niv<=i.nivel&&t.costo<=i.dinero)),Dt("bMej").classList.toggle("hay",Object.keys(Ei).some(t=>i.mej[t]<Ei[t].max&&Ji(t)<=i.dinero&&_p(t))),Si&&Si.r&&Si.r(1)},250))}var _p=i=>i!=="equ"||Ie.equipo.length>0,Mh=(i,t)=>{Dt("nNum").textContent=i,Dt("nBar").style.transform=`scaleX(${Math.min(1,t)})`},vp=()=>xp(),yp=i=>{i!==vh&&(vh=i,Dt("meta").textContent=i)};function Mp(i,t){let e=(i>0?`<span>×2 · ${Math.ceil(i)}</span>`:"")+(t>0?`<span class="v">${ft("regV")} · ${Math.ceil(t)}</span>`:""),n=Dt("efec");n.dataset.s!==e&&(n.dataset.s=e,n.innerHTML=e)}var yh=[],_h=new I;function bp(i,t,e,n){let s=yh.find(r=>r.t>=1);s||(s={e:document.createElement("b")},Dt("flotan").append(s.e),yh.push(s)),Object.assign(s,{t:0,x:t,y:e,z:n}),s.e.textContent=i}function Sp(i,t){for(let e of yh){if(e.t>=1){e.e.style.opacity!=="0"&&(e.e.style.opacity="0");continue}e.t+=t/1.3,_h.set(e.x,e.y+e.t*.9,e.z).project(i);let n=Math.min(1,e.t*7);e.e.style.transform=`translate(${((_h.x+1)/2*innerWidth).toFixed(1)}px,${((1-_h.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-50%) scale(${n})`,e.e.style.opacity=e.t>.7?((1-e.t)/.3).toFixed(2):"1"}}var qo=null;function Ep(i,t){i!==qo&&(qo=i,Dt("vip").hidden=!i,i&&(Dt("vIco").innerHTML=`<img src="${Dn(i.cl.d,160)}" alt="">`,Dt("vT").textContent=ft(i.cl.ped?"vipP":"vip"),Dt("vP").textContent=ft("paga")+" "+ve(t),Dt("vB").textContent=ft(i.cl.ped?"vipPB":"vipB"),Kr()))}function wp(i){let t=Dt("mPed");if(t.hidden=!i,!i)return;let e=i.id==="liso"?js:Pe[i.id],n=Ys.find(s=>s.c===i.b);t.innerHTML=`<div class="q" aria-label="${ft("pedido")}"><span data-k="f"><img src="${jr(i.f)}" alt="">${$i(qr[i.f])}</span><span data-k="b"><i style="background:${i.b}"></i>${$i(n.n)}</span><span data-k="id"><img src="${Dn(Un(i.id,i.f,i.b),130)}" alt="">${$i(e.n)}</span></div><em>${ft("per"+i.per)}</em>`}function Tp(i,t,e,n,s,r){let a={justo:"rJusto",encanto:"rEncanto",maso:"rMaso",odio:"rOdio"}[e];({justo:ei,encanto:hp,maso:up,odio:fp})[e]();let o=zn(`<img class="cara" src="${s}" alt=""><h2>${ft(a)}</h2><p>${ft(a+"D")}</p><div class="comp">${[["pidio",i],["hiciste",t]].map(([l,c])=>`<div><img src="${Dn(Un(c.id,c.f,c.b),160)}" alt="">${ft(l)}</div>`).join("")}</div><span class="gran ${n?"":"cero"}">${ve(n)}</span><button class="boton ${n?"verde":""}" id="cOk">${ft(n?"cobrar":"seguirB")}</button>`,1);o.querySelector("#cOk").onclick=()=>{ii(),r()}}function bh(i){Dt("mano").hidden=!i,Dt("juego").hidden=i,Dt("flotan").hidden=i,i&&(Dt("vip").hidden=!0,qo=null)}function zn(i,t,e){Si={r:e,cartel:t};let n=Dt("panel");return n.className=t?"cartel":"",n.innerHTML=i,n.hidden=Dt("fondo").hidden=!1,Ph("cartel"),n.querySelectorAll(".x").forEach(s=>s.onclick=ii),n}function ii(){Si&&(Si=null,Dt("panel").hidden=Dt("fondo").hidden=!0,gn(),Ph("juego"),Ze())}var Yo=(i,t)=>`<div class="cab"><h2>${i}</h2>${t?`<span class="din">${ve(ni().dinero)}</span>`:""}<button class="x" aria-label="${ft("cerrar")}">${d1}</button></div>`;function m1(){gn();let i=t=>{let e=ni(),n=Qn;if(t){let r=document.querySelector("#panel .din");r&&(r.textContent=ve(e.dinero)),document.querySelectorAll("#panel .pre").forEach(a=>{let o=Pe[a.dataset.d];a.classList.toggle("no",o.costo>e.dinero)});return}let s=zn(Yo(ft("academia"),1)+`<p class="sub">${ft("academiaS")}</p><div class="lista"><div class="dis">${n.map(r=>{let a=e.dis.includes(r.id),o=!a&&r.niv>e.nivel;return`<div class="d ${a?"ya":o?"no":""}"><img src="${Dn(r.id,200)}" alt=""><b>${Vo(r.id)}</b><em><strong>${ve(ea(r))}</strong> ${ft("porU")}</em>${a?`<span class="ok">${ft("sabes")}</span>`:o?`<span class="f">${ft("falta",{n:r.niv})}</span>`:`<button class="pre ${r.costo>e.dinero?"no":""}" data-d="${r.id}" aria-label="${ft("aprender")} ${Vo(r.id)}">${ve(r.costo)}</button>`}</div>`}).join("")}</div></div>`,0,i);s.querySelectorAll(".pre").forEach(r=>r.onclick=()=>{if(wh(Pe[r.dataset.d])){let a=s.querySelector(".lista").scrollTop;i(),document.querySelector("#panel .lista").scrollTop=a}})};i()}function g1(){gn();let i={zap:["mZap","mZapD"],ban:["mBan","mBanD"],man:["mMan","mManD"],maq:["mMaq"],equ:["mEqu","mEquD"],pre:["mPre","mPreD"]},t=e=>{let n=ni();if(e){let r=document.querySelector("#panel .din");r&&(r.textContent=ve(n.dinero)),document.querySelectorAll("#panel .pre").forEach(a=>a.classList.toggle("no",Ji(a.dataset.k)>n.dinero));return}zn(Yo(ft("mejoras"),1)+`<div class="lista">${Object.keys(i).filter(_p).map(r=>{let a=n.mej[r],o=Ei[r].max,l=a>=o;return`<div class="fila"><span class="ic" style="background:${gp[r][0]}"><svg viewBox="0 0 32 32">${gp[r][1]}</svg></span><div class="tx"><b>${r==="maq"?ft("maq"+Math.min(o,a+(l?0:1))):ft(i[r][0])}</b><p>${r==="maq"?ft("ahora")+": "+ft("maq"+a):ft(i[r][1])}</p><div class="niv">${Array.from({length:o},(c,h)=>`<i class="${h<a?"s":""}"></i>`).join("")}</div></div>${l?`<span class="ok">${ft("max")}</span>`:`<button class="pre ${Ji(r)>n.dinero?"no":""}" data-k="${r}">${ve(Ji(r))}</button>`}</div>`}).join("")}</div>`,0,t).querySelectorAll(".pre").forEach(r=>r.onclick=()=>{Th(r.dataset.k)&&t()})};t()}function x1(){gn();let i=ni(),t=i.sem.n,e=Dp(t),n=Xo[e+1],s=Xo[e];zn(Yo(ft("ligaT"))+`<div class="lista"><div class="liga">${mp(e)}<h3>${ft("l"+e)}</h3><span class="gran">${ve(t)}</span><i class="barra"><u style="transform:scaleX(${n?Math.max(.03,(t-s)/(n-s)):1})"></u></i><p>${n?ft("ligaF",{p:ve(n-t),l:ft("l"+(e+1))}):ft("ligaMax")}</p><div class="esc">${[0,1,2,3,4].map(r=>`<div class="${r===e?"y":r<e?"g":""}">${mp(r)}${ft("l"+r)}</div>`).join("")}</div><div class="dat"><div><span>${ft("mejor")}</span><b>${ve(i.mejor)}</b></div><div><span>${ft("mes")}</span><b>${ve(i.mes.n)}</b></div><div><span>${ft("clientas")}</span><b>${i.aten}</b></div><div><span>${ft("disenos")}</span><b>${i.dis.length}/${Qn.length}</b></div></div><p class="sub" style="padding:10px 0 0">${ft("ligaD")}</p></div></div>`)}function Ap(){gn();let i=ni(),t=zn(Yo(ft("ajustes"))+`<div class="lista"><button class="aj ${i.son?"on":""}" data-a="son" role="switch" aria-checked="${!!i.son}">${ft("sonido")}<span class="sw"></span></button><button class="aj ${i.mus?"on":""}" data-a="mus" role="switch" aria-checked="${!!i.mus}">${ft("musica")}<span class="sw"></span></button><div class="aj">${ft("idioma")}<span class="idi">${Vr.map(e=>`<button class="${e===Gr()?"s":""}" data-i="${e}">${e.toUpperCase()}</button>`).join("")}</span></div><button class="aj" id="aBor" style="color:#b3233f;justify-content:center">${ft("borrar")}</button></div>`);t.querySelectorAll("[data-a]").forEach(e=>e.onclick=()=>{let n=e.dataset.a;i[n]=i[n]?0:1,ti[n]=!!i[n],dh(),e.classList.toggle("on",!!i[n]),e.setAttribute("aria-checked",!!i[n]),gn()}),t.querySelectorAll("[data-i]").forEach(e=>e.onclick=()=>{Gr(e.dataset.i),i.idi=e.dataset.i,Eh();for(let n of Ie.pads)n.dibuja();Ap()}),Dt("aBor").onclick=()=>{let e=zn(`<h2>${ft("borrar")}</h2><p>${ft("borrarS")}</p><button class="boton flaco" id="cNo">${ft("no")}</button><button class="boton rojo" id="cSi">${ft("si")}</button>`,1);e.querySelector("#cNo").onclick=ii,e.querySelector("#cSi").onclick=()=>{ii(),zp()}}}var jo=i=>`<img class="bot" src="${f1(`img/robot-${i}.webp`)}" alt="">`;function Rp(i,t,e){let n=zn(jo("festeja")+`<h2>${ft("subiste",{n:i})}</h2><span class="gran">+${ve(t)}</span>${e?`<p>${ft("nuevoD")}</p><div style="display:flex;gap:6px;justify-content:center">${Qn.filter(s=>s.niv===i).map(s=>`<img src="${Dn(s.id,200)}" width="84" height="84" alt="">`).join("")}</div>`:""}<button class="boton" id="cOk">${ft("genial")}</button>`,1);n.querySelector("#cOk").onclick=ii}function Cp(i){zn(jo("v1")+`<h2>${ft("regalo")}</h2><p>${ft("regD")}</p><div class="reg"><button data-r="x"><svg viewBox="0 0 54 54"><circle cx="27" cy="27" r="25" fill="#ffc62e"/><circle cx="27" cy="27" r="20" fill="#ffe184"/><text x="27" y="36" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="25" fill="#a05b00">×2</text></svg><b>${ft("regX")}</b><em>${ft("seg",{n:60})}</em></button><button data-r="m"><svg viewBox="0 0 54 54"><rect x="10" y="6" width="34" height="26" rx="4" fill="#35b45a"/><circle cx="27" cy="18" r="6" fill="#d9ffe2"/><path d="M4 20l23 15 23-15v24a5 5 0 01-5 5H9a5 5 0 01-5-5z" fill="#8b5cf6"/><path d="M5 47l17-15M49 47L32 32" stroke="#c9b0ff" stroke-width="2.500"/></svg><b>${ft("regM")}</b><em>${ve(Ie.sobre())}</em></button><button data-r="v"><svg viewBox="0 0 54 54"><path d="M13 5h14v15l14 5c5 2 6 6 6 10H13z" fill="#1fb6f0"/><path d="M27 12h-7M28 19l-7 2" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M11 35h37v4H11z" fill="#33203f"/><circle cx="19" cy="44" r="6" fill="#ff4f9a"/><circle cx="39" cy="44" r="6" fill="#ff4f9a"/></svg><b>${ft("regV")}</b><em>${ft("seg",{n:60})}</em></button></div>`,1).querySelectorAll("[data-r]").forEach(e=>e.onclick=()=>{ii(),i(e.dataset.r)})}function Pp(i,t){let e=zn(jo("dinero")+`<h2>${ft("volviste")}</h2><p>${ft("volvisteD")}</p><span class="gran">${ve(i)}</span><button class="boton verde" id="cOk">${ft("cobrar")}</button>`,1);e.querySelector("#cOk").onclick=()=>{ii(),t()}}function Sh(){let i=ni().salon+1,t=zn(jo("festeja")+`<h2>${ft("mudT")} ${ft("s"+i)}</h2><p>${ft("mudD")}</p><button class="boton" id="cOk">${ft("mudB")}</button>`,1);t.querySelector("#cOk").onclick=()=>{ii(),Ah()}}function Eh(){Dt("tMini").textContent=ft("mini"),Dt("tLema").textContent=ft("lema"),Dt("nTxt").textContent=ft("s"+ni().salon),Dt("bAca").children[1].textContent=ft("academia"),Dt("bMej").children[1].textContent=ft("mejoras"),Dt("bLig").children[1].textContent=ft("liga"),Dt("bAj").setAttribute("aria-label",ft("ajustes")),Dt("bNivel").setAttribute("aria-label",ft("nivel")),Dt("bJugar").textContent=ft(ni().aten?"seguir":"jugar"),vh="-"}function Ip(i){ta=-1,Js(i.dinero),Mh(i.nivel,i.xp/na(i.nivel)),Eh()}function Lp(){let i=Dt("carga");i.style.opacity=0,setTimeout(()=>i.remove(),420),Dt("bJugar").onclick=()=>{Dt("titulo").classList.add("va"),setTimeout(()=>Dt("titulo").hidden=!0,380),Dt("juego").hidden=!1,Ch()}}function Up(i){Ie=i,Eh(),Dt("iAca").src=Dn("corazones",200),Dt("bAca").onclick=m1,Dt("bMej").onclick=g1,Dt("bLig").onclick=Dt("bNivel").onclick=x1,Dt("bAj").onclick=Ap,Dt("fondo").onclick=()=>{Si&&!Si.cartel&&ii()},Dt("vip").onclick=()=>{let l=qo;l&&(gn(),Rh(l))};let t=Dt("gl"),e=Dt("pal"),n=null,s,r,a=()=>{n=null,Ie.pal.x=Ie.pal.y=0,e.style.display="none",Ie.mano.dedo(0,0,"fin")};t.addEventListener("pointerdown",l=>{if(l.preventDefault(),n===null){n=l.pointerId;try{t.setPointerCapture(n)}catch{}if(Ie.est==="mano")return Ie.mano.dedo(l.clientX,l.clientY,"ini");Ie.est==="juego"&&(s=l.clientX,r=l.clientY,e.style.display="block",e.style.left=s+"px",e.style.top=r+"px",e.firstChild.style.transform="")}}),t.addEventListener("pointermove",l=>{if(l.pointerId!==n)return;if(Ie.est==="mano")return Ie.mano.dedo(l.clientX,l.clientY,"va");if(Ie.est!=="juego")return;let c=l.clientX-s,h=l.clientY-r,u=Math.hypot(c,h),f=50;u>f&&(s+=c/u*(u-f),r+=h/u*(u-f),e.style.left=s+"px",e.style.top=r+"px",c=c/u*f,h=h/u*f),e.firstChild.style.transform=`translate(${c}px,${h}px)`;let d=u<7?0:1;Ie.pal.x=c/f*d,Ie.pal.y=h/f*d});for(let l of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(l,c=>{c.pointerId===n&&a()});let o=Dt("mBoton");o.addEventListener("pointerdown",l=>{l.preventDefault(),Ie.mano.boton(1)});for(let l of["pointerup","pointercancel","pointerleave"])o.addEventListener(l,()=>Ie.mano.boton(0));o.addEventListener("click",l=>{l.detail===0&&Ie.mano.boton(1)}),addEventListener("contextmenu",l=>l.preventDefault()),addEventListener("gesturestart",l=>l.preventDefault()),document.addEventListener("dblclick",l=>l.preventDefault())}var En=512;function y1(){let t=new Float32Array(900),e=new Float32Array(30*30),n=7,s=()=>(n=n*16807%2147483647,n/2147483647);for(let l=0;l<30*30;l++)t[l]=s(),e[l]=s();let r=Array.from({length:3},(l,c)=>{let h=4<<c;return{n:h,v:Float32Array.from({length:h*h},s)}}),a=new Uint8Array(En*En*4);for(let l=0;l<En;l++)for(let c=0;c<En;c++){let h=c/En*30,u=l/En*30,f=h|0,d=u|0,m=9,x=9;for(let b=-1;b<=1;b++)for(let P=-1;P<=1;P++){let C=(d+b+30)%30*30+(f+P+30)%30,T=f+P+t[C]-h,N=(d+b+e[C]-u)*1.25,y=Math.sqrt(T*T+N*N);y<m?(x=m,m=y):y<x&&(x=y)}let g=Math.min(1,(x-m)*3.2),p=0,v=.55;for(let{n:b,v:P}of r){let C=c/En*b,T=l/En*b,N=C|0,y=T|0,E=C-N,z=T-y;E=E*E*(3-2*E),z=z*z*(3-2*z);let Y=(ot,L)=>P[L%b*b+ot%b];p+=v*((Y(N,y)*(1-E)+Y(N+1,y)*E)*(1-z)+(Y(N,y+1)*(1-E)+Y(N+1,y+1)*E)*z),v*=.5}let _=(l*En+c)*4;a[_]=255*(g*.8+.2*(1-Math.min(1,m))),a[_+1]=255*Math.min(1,p/.96),a[_+2]=0,a[_+3]=255}let o=new Ar(a,En,En);return o.wrapS=o.wrapT=Rn,o.minFilter=ki,o.magFilter=Je,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}function Op(){let i=new $e({color:"#f0c3a4",roughness:.5,specularIntensity:.62,sheen:.28,sheenRoughness:.45,sheenColor:new bt("#ffb199"),envMapIntensity:.95}),t=i.userData.u={ruido:{value:y1()},fuerza:{value:1},rubor:{value:new bt("#e0564a")},oscura:{value:0}};return i.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=`attribute vec4 dat;attribute float arr;varying vec4 vD;varying float vS;varying vec3 vP;varying vec3 vO;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vD=dat;vS=arr*.3;vP=position;vO=normal;`),e.fragmentShader=`uniform sampler2D ruido;uniform float fuerza;uniform vec3 rubor;uniform float oscura;varying vec4 vD;varying float vS;varying vec3 vP;varying vec3 vO;
float fino(vec3 p,vec3 b){float a=0.;a+=texture2D(ruido,p.xy*6.5).r*b.z;a+=texture2D(ruido,p.zy*6.5+.37).r*b.x;a+=texture2D(ruido,p.xz*6.5+.71).r*b.y;return a+.6*texture2D(ruido,mat2(.8,.6,-.6,.8)*p.xy*2.6).r*b.z;}
float pliegue(vec3 p,float s,float d){float w=texture2D(ruido,p.xy*1.1).g*2.-1.,w2=texture2D(ruido,p.xy*3.7+.2).g*2.-1.;float e=exp(-s*s/.0021)*d;float q=(s+w*.012+w2*.004)/.0165;float f=abs(fract(q)-.5)*2.;float l=smoothstep(.0,.5,f);float r=.45+.55*sin(floor(q)*4.7+1.);return -(1.-l)*e*r;}
float alto(vec3 p,vec3 b,float s,float d){return fino(p,b)*.00026+pliegue(p,s,d)*.0031;}
`+e.fragmentShader.replace("#include <normal_fragment_maps>","vec3 bl=pow(abs(normalize(vO)),vec3(3.));bl/=(bl.x+bl.y+bl.z);float dor=vD.a*(1.-vD.b);{vec3 px=dFdx(vP),py=dFdy(vP);float sx=dFdx(vS),sy=dFdy(vS);if(abs(sx)>.04)sx=0.;if(abs(sy)>.04)sy=0.;float h0=alto(vP,bl,vS,dor),hx=alto(vP+px,bl,vS+sx,dor)-h0,hy=alto(vP+py,bl,vS+sy,dor)-h0;vec3 vx=dFdx(-vViewPosition),vy=dFdy(-vViewPosition);vec3 r1=cross(vy,normal),r2=cross(normal,vx);float dt=dot(vx,r1);vec3 gr=sign(dt)*(hx*r1+hy*r2)*fuerza;normal=normalize(abs(dt)*normal-gr);}").replace("#include <color_fragment>","{float ma=texture2D(ruido,vP.xy*.55+.13).g*.6+texture2D(ruido,vP.xy*2.1).g*.4;vec3 c=diffuseColor.rgb;c*=mix(vec3(.93,.9,.89),vec3(1.05,1.03,1.02),ma);float ru=clamp(vD.g*.95+(ma-.5)*.34,0.,1.);c=mix(c,c*mix(vec3(1.05,.66,.6),vec3(.8,.66,.62),oscura),ru*.92);vec3 lec=mix(vec3(.93,.68,.62),c*1.25,.35);c=mix(c,lec,vD.b*.8);float pl=pliegue(vP,vS,vD.a*(1.-vD.b));c*=1.+pl*vec3(.16,.27,.3);float su=texture2D(ruido,vP.xy*6.5).r;c*=mix(vec3(.955,.93,.92),vec3(1.012),su);float ao=vD.r;c*=vec3(pow(ao,.55),pow(ao,1.05),pow(ao,1.15));diffuseColor.rgb=c;}").replace("#include <opaque_fragment>",`
#if NUM_DIR_LIGHTS > 0
{float nl=dot(normalize(vNormal),directionalLights[0].direction);float bo=exp(-pow((nl-.06)/.24,2.));outgoingLight+=diffuseColor.rgb*vec3(.5,.13,.07)*bo*.42*directionalLights[0].color*.5;}
#endif
#include <opaque_fragment>`)},i}var si=i=>document.getElementById(i),ia=44,$o=18,ye=208,On=(i,t,e)=>Math.max(t,Math.min(e,i)),sa=(i,t,e)=>(e=On((e-i)/(t-i),0,1),e*e*(3-2*e)),Fp=["#ff6fa8","#5cc8c0","#7d8cff","#ffb14a","#f7ecef","#59b7f2"],M1={cromo:[.07,1],oro:[.16,.75],gato:[.1,.35],holo:[.1,.6],glitter:[.2,.3],perla:[.12,.05],strass:[.1,.1]},b1=[.42,.5,.82,.95,1.12],Bp;async function Hp(i=t=>t){let[t,e]=await Promise.all([fetch(i("datos/mano.json")).then(n=>n.json()),fetch(i("datos/mano.bin")).then(n=>n.arrayBuffer())]);Bp={c:t,b:e}}var ra=class i{constructor(t,e){this.i=e,this.d=t;let n=this.g=new de,s=c=>new I(...c);n.applyMatrix4(new Kt().makeBasis(s(t.l),s(t.e),s(t.n)).setPosition(s(t.p))),this.w=t.w*1.035,this.lb=t.lb,this.n=s(t.n),this.e=s(t.e);let r=(ia+2)*($o+3),a=[],o=$o+3;for(let c=0;c<=ia;c++)for(let h=0;h<o-1;h++){let u=c*o+h;a.push(u,u+1,u+o,u+1,u+o+1,u+o)}this.geo=new ie,this.geo.setAttribute("position",new qt(new Float32Array(r*3),3)),this.geo.setAttribute("uv",new qt(new Float32Array(r*2),2)),this.geo.setIndex(a);let l=()=>{let c=document.createElement("canvas");return[c,c.getContext("2d",{willReadFrequently:!1})]};[this.c,this.x]=l(),[this.mk,this.mx]=l(),[this.bo,this.bx]=l(),this.mat=new $e({roughness:.42,clearcoat:0,clearcoatRoughness:.035,envMapIntensity:1.15,side:Ge}),this.m=new Lt(this.geo,this.mat),this.m.castShadow=this.m.receiveShadow=!0,n.add(this.m),this.pz=new de,n.add(this.pz)}nueva(t){this.dis=t,this.lim=0,this.pin=0,this.lis=0,this.hech=0,this.pz.clear(),Object.assign(this.mat,{roughness:.42,metalness:0,clearcoat:0}),this.medidas()}medidas(){let t=this.l1=this.lb*(1+b1[this.dis.f]),e=Math.round(ye*t/(2*this.w));for(let n of[this.c,this.mk,this.bo])n.width=ye,n.height=e;this.TH=e,this.tx&&this.tx.dispose(),this.tx=new Qe(this.c),this.tx.colorSpace=ee,this.tx.anisotropy=8,this.mat.map=this.tx,this.mat.needsUpdate=!0,this.contorno(),this.forma(),this.dibuja()}largo(){return this.l1+this.lb*.13*(1-this.lim)}bordeB(t){let e=On(t/this.lb,0,.96)*10,n=Math.floor(e),s=this.d.b;return(s[n]+((s[Math.min(9,n+1)]||s[9])-s[n])*(e-n))*this.w}ancho(t,e=this.lim,n=this.largo()){let s=this.lb*.8;if(t<=s)return this.bordeB(t);let r=this.bordeB(s),a=On((t-s)/(n-s),0,1),o=this.dis.f,l=[1-.06*a-(a>.9?((a-.9)/.1)**3*.17:0),Math.sqrt(Math.max(0,1-a**2.5)),Math.pow(Math.max(0,1-a**1.75),.78),1-.46*sa(0,1,a)-(a>.95?((a-.95)/.05)**3*.1:0),Math.max(0,1-Math.pow(a,1.12))*.985+.015][o],c=1-.05*a-(a>.93?((a-.93)/.07)**2*.1:0);return r*(c*(1-e)+l*e)}z(t,e){let n=this.d.q,s=this.w/this.d.w,r=t/s,a=Math.min(e,this.lb),o=(c,h)=>n[0]+n[1]*c+n[2]*h+n[3]*c*c+n[4]*c*h+n[5]*h*h+n[6]*c*c*h+n[7]*c**4,l=o(r,a);if(e>this.lb){let c=this.lb,h=On((o(0,c)-o(0,c*.8))/(c*.2),-.35,.1),u=e-c;l+=h*u-.22*u*u/c}return l}punto(t,e,n=0){let s=this.largo(),r=t*s,a=this.ancho(r),o=e*a;r+=this.lb*.13*e*e*(1-sa(0,.35,t)),this.lim<1&&(r-=(1-this.lim)*sa(.8,1,t)*this.lb*(.05+.045*Math.sin(e*5+this.i*2)+.02*Math.sin(e*13+this.i)));let l=Math.min(1,t/.05),c=1-Math.pow(Math.abs(e),5),h=.0036+.0035*(1-e*e);return[o,r,this.z(o,r)+(-.0045+(h+.0045)*l*(r<this.lb*.92?.35+.65*c:1))+n]}forma(){let t=this.geo.attributes.position,e=this.geo.attributes.uv,n=$o+3,s=this.largo();for(let r=0;r<=ia+1;r++)for(let a=0;a<n;a++){let o=Math.min(1,r/ia),l=On((a-1)/$o*2-1,-1,1),c=a===0||a===n-1||r>ia,h=this.punto(o,l),u=r*n+a;c&&(h[2]-=.0085*sa(.72,1,h[1]/this.lb)+.001),t.setXYZ(u,...h),e.setXY(u,.5+h[0]/(2*this.w*1.02),h[1]/s)}t.needsUpdate=e.needsUpdate=!0,this.geo.computeVertexNormals(),this.geo.computeBoundingSphere()}contorno(){let t=this.bx,e=this.TH,n=this.l1,s=u=>e*(1-u/n),r=u=>ye*(.5+u/(2*this.w*1.02));t.clearRect(0,0,ye,e),t.fillStyle="#000",t.beginPath();let a=this.lb*.1,o=50,l=[];for(let u=0;u<=o;u++){let f=a+(n*1.02-a)*u/o,d=sa(this.lb*.8,this.lb*1.02,f),m=Math.sqrt(On((f-a*.55)/(this.lb*.2),0,1));l.push([this.ancho(Math.min(f,n*.999),1,n)*(.9+.25*d)*(.42+.58*m)+d*.002,f])}t.moveTo(r(-l[0][0]),s(l[0][1]));for(let[u,f]of l)t.lineTo(r(-u),s(f));for(let[u,f]of l.reverse())t.lineTo(r(u),s(f));let c=l[l.length-1][0];t.quadraticCurveTo(r(0),s(a*.25),r(-c),s(a)),t.fill();let h=t.getImageData(0,0,ye,e).data;this.pts=[];for(let u=5;u<e;u+=9)for(let f=5;f<ye;f+=9){let d=n*(1-u/e),m=this.ancho(d,1,n)*1;h[(u*ye+f)*4+3]>120&&Math.abs((f/ye-.5)*2*this.w*1.02)<m&&this.pts.push([f,u])}}dibuja(){let t=this.x,e=this.TH,n=this.l1,s=e*(1-this.lb*.9/n);t.globalCompositeOperation="source-over";let r=t.createLinearGradient(0,e,0,s);r.addColorStop(0,"#f3cfc4"),r.addColorStop(.2,"#eeb0a6"),r.addColorStop(1,"#eba49b"),t.fillStyle=r,t.fillRect(0,0,ye,e),r=t.createLinearGradient(0,s,0,0),r.addColorStop(0,"#f6ece2"),r.addColorStop(1,"#fdf8f0"),t.fillStyle=r,t.beginPath(),t.moveTo(0,0),t.lineTo(ye,0),t.lineTo(ye,s+e*.035),t.quadraticCurveTo(ye/2,s-e*.045,0,s+e*.035),t.fill(),t.fillStyle="rgba(255,240,232,.5)",t.beginPath(),t.ellipse(ye/2,e*.985,ye*.25,e*.075,0,0,7),t.fill();for(let a=0;a<14;a++)t.fillStyle=`rgba(255,255,255,${.02+a%3*.015})`,t.fillRect(ye*(a+.5)/14,0,2,e);if(this.pin>0){let a=i.a1||(i.a1=document.createElement("canvas"));a.width=ye,a.height=e;let o=a.getContext("2d");this.lis?o.drawImage(ko(this.dis,ye,e,i.a2||(i.a2=document.createElement("canvas"))),0,0):(o.fillStyle=this.dis.b,o.fillRect(0,0,ye,e)),o.globalCompositeOperation="destination-in",o.drawImage(this.bo,0,0),this.pin<1&&o.drawImage(this.mk,0,0),t.drawImage(a,0,0)}this.tx.needsUpdate=!0}pincel(t,e){let n=this.mx,s=this.TH,r=ye*(.5+t/(2*this.w*1.02)),a=s*(1-e/this.l1);n.strokeStyle="#000",n.lineWidth=ye*.5,n.lineCap="round",n.beginPath(),this.ult?n.moveTo(...this.ult):n.moveTo(r,a),n.lineTo(r+.1,a),n.stroke(),this.ult=[r,a];let o=n.getImageData(0,0,ye,s).data,l=0;for(let[c,h]of this.pts)o[(h*ye+c)*4+3]>100&&l++;this.cub=l/this.pts.length,this.pin=On(this.cub,.01,.99),this.cub>.87&&(this.pin=1,this.hech=1,this.mat.roughness=.2,this.mat.clearcoat=.75),this.dibuja()}disena(){this.lis=1,this.hech=1,this.dibuja();let t=M1[this.dis.ac]||[.14,0];Object.assign(this.mat,{roughness:t[0],metalness:t[1],clearcoat:1});for(let[e,n,s]of this.dis.p||[]){let r=s*this.w*1.65,a=n*.9+.06,o=new Lt(this.dis.ac==="perla"?new In(r,20,14):new wo(r*1.05,1),this.dis.ac==="perla"?i.mp:i.ms),l=this.punto(a,0),c=(e-.5)*2*this.w*.92,h=this.ancho(l[1]);Math.abs(c)>h*.86||(o.position.set(c,l[1],this.punto(a,c/h)[2]+r*.3),o.scale.z=.7,o.castShadow=!0,this.pz.add(o))}}centro(t=.55){return this.g.localToWorld(new I(...this.punto(t,0)))}},Zo=(i,t,e,n=1,s=1)=>{let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new Qe(r);return a.wrapS=a.wrapT=Rn,a.repeat.set(n,s),a.anisotropy=8,a},Jo=class{constructor(t,e,n){this.R=t;let s=this.E=new _i;this.cam=new Ae(24,1,.05,40),s.environment=e,s.environmentIntensity=.5,s.background=new bt("#f7dbe2"),ra.mp=new $e({color:"#fff4f2",roughness:.18,clearcoat:1}),ra.ms=new $e({color:"#dff2ff",roughness:.02,metalness:.35,flatShading:!0,envMapIntensity:2.6});let r=this.luz=new ks("#fff0df",2.55);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.near=.5,r.shadow.camera.far=14,r.shadow.radius=6,r.shadow.blurSamples=16,s.add(r,r.target,new Hs("#fff6fb","#c79ad0",.2));let{c:a,b:o}=Bp,l=a.v,c=new Int16Array(o,0,l*4),h=new Float32Array(l*3),u=new Float32Array(l);for(let F=0;F<l;F++)h[F*3]=c[F*4]/a.esc,h[F*3+1]=c[F*4+1]/a.esc,h[F*3+2]=c[F*4+2]/a.esc,u[F]=c[F*4+3]/3e4;let f=this.geo=new ie;f.setAttribute("position",new qt(h,3)),f.setAttribute("arr",new qt(u,1)),f.setAttribute("normal",new Vi(new zs(new Int8Array(o,l*8,l*4),4),3,0,!0)),f.setAttribute("dat",new qt(new Uint8Array(o,l*12,l*4),4,!0)),f.setIndex(new qt(new Uint16Array(o,l*16,a.t),1)),this.piel=Op();let d=new Lt(f,this.piel);d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1;let m=this.H=new de;m.add(d),s.add(m),m.rotation.x=-.13;let x=this.zb=-.6;this.us=a.unas.map((F,et)=>{let ht=new ra(F,et);return m.add(ht.g),ht});let g=Zo(512,512,(F,et,ht)=>{F.fillStyle="#fbeef0",F.fillRect(0,0,et,ht);let ut=5,St=()=>(ut=ut*16807%2147483647)/2147483647;for(let It=0;It<22;It++){F.strokeStyle=`rgba(${It%5===0?"214,170,120":"226,150,175"},${.08+St()*.22})`,F.lineWidth=.6+St()*3.5,F.beginPath();let Et=St()*et,U=-10;for(F.moveTo(Et,U);U<ht;)Et+=(St()-.45)*90,U+=16+St()*40,F.lineTo(Et,U);F.stroke()}},2,2);g.colorSpace=ee;let p=new Lt(new be(14,14),new $e({map:g,roughness:.22,clearcoat:.5}));p.position.z=x-.1,p.receiveShadow=!0,s.add(p);let v=Zo(256,256,(F,et,ht)=>{F.fillStyle="#777",F.fillRect(0,0,et,ht);let ut=9,St=()=>(ut=ut*16807%2147483647)/2147483647;for(let It=0;It<5200;It++){let Et=70+St()*185|0;F.strokeStyle=`rgba(${Et},${Et},${Et},.8)`,F.lineWidth=1.6;let U=St()*et,R=St()*ht;F.beginPath(),F.arc(U,R,2.4,St()*6,St()*6+3.4),F.stroke()}},5,11),_=new Yt(!1),b=new $e({color:"#c9b3f0",roughness:1,bumpMap:v,bumpScale:2.2,sheen:.6,sheenRoughness:.6,sheenColor:new bt("#efe4ff")}),P=new Lt(new un(2.75,7,.1,1,1,1),b);P.position.set(0,-1.35,x-.05),P.receiveShadow=P.castShadow=!0,s.add(P);for(let[F,et]of[[1.86,.1],[1.7,.045]]){let ht=new Lt(new un(2.75,et,.104),new we({color:"#fff5fb",roughness:.9}));ht.position.set(0,F,x-.049),ht.receiveShadow=!0,s.add(ht)}let C=new Lt(new yo(.2,1.5,12,30),new $e({color:"#ff8fb8",roughness:.75,sheen:1,sheenRoughness:.4,sheenColor:new bt("#ffd5e5")}));C.rotation.z=Math.PI/2,C.scale.set(1.35,1,1),C.position.set(-.04,.3,x+.06),C.castShadow=C.receiveShadow=!0,s.add(C);let T=new de,N=new Yt(!1);T.rotation.x=Math.PI/2,T.position.z=x-.1;for(let[F,et,ht]of[[-1.72,-1.1,"#ffffff"],[-1.86,.5,"#ffd34d"],[1.8,1.5,"#ff9cc4"]])N.cil(.24,.26,.16,"#fff7fa",F,0,et,1,36).cil(.21,.21,.02,ht,F,.15,et,1,36);for(let F=0;F<4;F++)Xs(N,Id[(F*5+2)%12],1.72+F%2*.34,0,-1.55+F*.3,3.1,F%2?"#e5b64c":"#2b2735");T.add(N.fin());let y=new Lt(new be(.62,.62*282/900),new we({map:n,transparent:!0,roughness:.4})),E=new Yt(!1).caja(.86,.03,.46,.05,"#ffffff",-1.86,0,-.4,1).fin();T.add(E),y.position.set(-1.86,.4,x-.1+.034),s.add(T,y);let z=[[.33,.02],[.405,-.01],[.42,-.1],[.41,-.3],[.395,-.42],[.46,-.5],[.52,-.72],[.55,-1.3],[.6,-4]],Y=Zo(256,64,(F,et,ht)=>{for(let ut=0;ut<32;ut++){let St=F.createLinearGradient(ut*8,0,ut*8+8,0);St.addColorStop(0,"#333"),St.addColorStop(.5,"#fff"),St.addColorStop(1,"#333"),F.fillStyle=St,F.fillRect(ut*8,0,8,ht)}},3,1),ot=this.mg=new Lt(new Gi(z.map(F=>new ct(...F)).reverse(),64),new $e({color:"#ff6fa8",roughness:.95,sheen:1,sheenRoughness:.5,sheenColor:new bt("#ffc4dc"),side:Ge,bumpMap:Y,bumpScale:1.6}));ot.position.set(-.03,-1.28,.04),ot.scale.z=.72,ot.castShadow=ot.receiveShadow=!0,m.add(ot),this.fr=new de,s.add(this.fr),this.pinc=(()=>{let F=new Yt(!1);F.caja(.17,.62,.17,.05,"#2b2735",0,.3,0,1).cil(.016,.016,.22,"#cfd2dc",0,.1,0,2,14);let et=F.fin(),ht=new Lt(new Wi(.04,.15,18,1),new we({color:"#2a2320",roughness:.8}));return ht.position.y=.075,ht.rotation.x=Math.PI,ht.scale.set(1,1,.5),this.punta=new Lt(new In(.042,18,14),new $e({roughness:.12,clearcoat:1})),this.punta.scale.set(1.05,1.5,.55),this.punta.position.y=.03,et.add(ht,this.punta),et})(),this.lima=(()=>{let F=new Yt(!1);return F.caja(.2,1.5,.035,.016,"#ff8fb8",0,0,0).caja(.17,1.3,.042,.008,"#cdb9a6",0,.1,0),F.fin()})(),this.herr=new de,this.herr.add(this.pinc,this.lima),s.add(this.herr),this.lam=new de;let L=new Ur,O=1.32,k=1.02;L.moveTo(-O,0),L.lineTo(-O,k*.5),L.bezierCurveTo(-O,k*.95,-O*.72,k,-O*.5,k),L.lineTo(O*.5,k),L.bezierCurveTo(O*.72,k,O,k*.95,O,k*.5),L.lineTo(O,0),L.lineTo(O-.14,0),L.lineTo(O-.14,k*.46),L.bezierCurveTo(O-.14,k*.82,O*.62,k-.13,O*.46,k-.13),L.lineTo(-O*.46,k-.13),L.bezierCurveTo(-O*.62,k-.13,-O+.14,k*.82,-O+.14,k*.46),L.lineTo(-O+.14,0);let tt=new $e({color:"#ffffff",roughness:.28,clearcoat:.8,clearcoatRoughness:.1}),Q=this.mAcr=new $e({color:"#7a3df0",roughness:.06,clearcoat:1,transparent:!0,opacity:.34,depthWrite:!1,emissive:"#7a2cff",emissiveIntensity:0});for(let[F,et,ht]of[[0,.16,tt],[1.62,.72,tt],[.16,1.46,Q]]){let ut=new Lt(new So(L,{depth:et,bevelEnabled:ht===tt,bevelSize:.05,bevelThickness:.05,bevelSegments:5,curveSegments:20}),ht);ut.rotation.x=Math.PI/2,ut.position.set(0,F+et,0),ut.castShadow=ht===tt,ut.receiveShadow=ht===tt,ut.renderOrder=ht===Q?4:0,this.lam.add(ut)}let J=k+.052,at=new Lt(new Fs(.27,.014,12,60),this.mAro=new ge({color:"#c9a6ff",toneMapped:!1}));at.position.set(0,1.98,J);let nt=document.createElement("canvas");nt.width=nt.height=256,this.pan=nt.getContext("2d"),this.panT=new Qe(nt),this.panT.colorSpace=ee;let gt=new Lt(new Mo(.262,48),new ge({map:this.panT,toneMapped:!1}));gt.position.set(0,1.98,J+.004),this.lam.add(at,gt),this.boca=new Lt(new be(2.25,.5),this.mBoca=new ge({transparent:!0,depthWrite:!1,blending:Xa,toneMapped:!1,map:Zo(8,64,(F,et,ht)=>{let ut=F.createLinearGradient(0,0,0,ht);ut.addColorStop(0,"rgba(150,80,255,.9)"),ut.addColorStop(1,"rgba(150,80,255,0)"),F.fillStyle=ut,F.fillRect(0,0,et,ht)})})),this.boca.position.set(0,-.28,.012),this.lam.add(this.boca),this.uv=new Ao("#8a4bff",0,4,1.4),this.uv.position.set(0,.85,.75),this.lam.add(this.uv),this.lam.position.z=x,s.add(this.lam),this.pol=Array.from({length:110},()=>({v:0}));let q=new ie;q.setAttribute("position",new qt(new Float32Array(330).fill(-99),3)),q.setAttribute("color",new qt(new Float32Array(330).fill(1),3)),this.pts=new Os(q,new Cr({size:.06,vertexColors:!0,transparent:!0,map:(()=>{let F=document.createElement("canvas");F.width=F.height=32;let et=F.getContext("2d");return et.fillStyle="#fff",et.beginPath(),et.moveTo(16,0),et.quadraticCurveTo(17,15,32,16),et.quadraticCurveTo(17,17,16,32),et.quadraticCurveTo(15,17,0,16),et.quadraticCurveTo(15,15,16,0),et.fill(),new Qe(F)})(),depthWrite:!1,toneMapped:!1})),this.pts.frustumCulled=!1,s.add(this.pts),this.ray=new Ro,this.v2=new ct,this.t=0,this.pos=new I(0,0,8),this.ob=new I,this.arr=new I(0,1,0),this.vis=3,this.medir(innerWidth,innerHeight)}medir(t,e){this.cam.aspect=t/e,this.ho=t>e,this.cam.updateProjectionMatrix()}empezar(t,e,n,s){this.ped=s||null,this.sel=s?{f:null,b:null,id:null}:null,this.dis=s?Un("liso",1,"#f3d9d0"):Object.assign(Object.create(t),{}),this.fin=n;let r=new bt(e),a=r.r*.3+r.g*.5+r.b*.2;this.piel.color.copy(r).offsetHSL(-.008,.05,-.055),this.piel.userData.u.oscura.value=On(1-a*1.9,0,1),this.piel.roughness=.5-.08*On(1-a*1.6,0,1);for(let l of this.us)l.nueva(this.dis);this.punta.material.color.set(this.dis.b),this.frasco(),this.mg.material.color.set(Fp[Math.floor(Math.random()*Fp.length)]);let o=t.d||t.p||t.ac;this.pasos=["limar","pintar",s||o?"disenar":"brillo","lampara","quedaron"],this.H.position.y=-3.4,this.lam.position.y=5,this.sec=0,this.foco=null,this.esp=0,this.intro=.95,this.nueva=1,this.ir(0)}frasco(){this.fr.clear();let t=new Yt(!1).caja(.4,.42,.26,.1,this.dis.b,0,0,0,1).cil(.08,.075,.06,"#e8e4ee",0,.41,0,1,28).caja(.19,.46,.19,.055,"#2b2735",0,.46,0,1).fin();t.rotation.z=-.42,t.position.set(.72,-1.05,this.zb+.14),this.fr.add(t)}ir(t){this.p=t;let e=this.pasos[t];for(let s of this.us)s.hech=0,s.ult=null;this.toc=0,this.foco=t<3?this.us[0]:null,si("mPed").classList.toggle("fin",t>2),this.titulo(),si("mPuntos").innerHTML=this.pasos.slice(0,4).map((s,r)=>`<i class="${r<t?"h":r===t?"a":""}"></i>`).join(""),this.apr=0;let n=si("mBoton");n.hidden=e!=="lampara"&&e!=="quedaron",n.textContent=e==="lampara"?ft("secar"):ft(this.ped?"mostrar":"cobrar"),n.className="boton "+(e==="lampara"?"uv":"verde"),this.pantalla(),e==="quedaron"?(Jr(),this.festejo()):t&&Wo(),this.opciones()}falta(){let t=this.pasos[this.p],e=this.sel;return e&&(t==="limar"&&e.f===null?"f":t==="pintar"&&e.b===null?"b":t==="disenar"&&e.id===null?"id":"")}titulo(){let t=this.pasos[this.p],e=this.falta();si("mPaso").textContent=ft(e?{f:"eForma",b:"eColor",id:"eDis"}[e]:t)}opciones(){let t=si("mOp"),e=this.pasos[this.p],n=this.sel,s={limar:"f",pintar:"b",disenar:"id"}[e];if(!n||!s||this.us.some(a=>a.hech||s==="f"&&a.lim>0||s==="b"&&a.pin>0))t.hidden=!0;else{t.hidden=!1;let a=s==="f"?qr.map((o,l)=>({v:l,n:Yr(o),h:`<img src="${jr(l)}" alt="">`})):s==="b"?this.ped.cols.map(o=>({v:o.c,n:Yr(o.n),h:`<i style="background:${o.c}"></i>`})):this.ped.diss.map(o=>({v:o,n:Yr((o==="liso"?js:Pe[o]).n),h:`<img src="${Dn(Un(o,n.f,n.b),130)}" alt="">`}));t.className=s,(this.nueva||t.dataset.c!==s)&&(t.innerHTML=a.map((o,l)=>`<button data-i="${l}" aria-label="${o.n}">${o.h}${s==="b"?"":`<span>${o.n}</span>`}</button>`).join(""),t.scrollLeft=0,t.dataset.c=s,this.nueva=0,t.querySelectorAll("button").forEach((o,l)=>{let c=()=>{n[s]=a[l].v,gn(),this.elige(),t.querySelectorAll("button").forEach(u=>u.classList.toggle("s",u===o))},h=null;o.onpointerdown=u=>{h=[u.clientX,u.clientY]},o.onpointercancel=()=>{h=null},o.onpointerup=u=>{h&&Math.hypot(u.clientX-h[0],u.clientY-h[1])<14&&c(),h=null},o.onclick=u=>{u.detail||c()}}))}let r=si("mPed");r&&r.querySelectorAll("[data-k]").forEach(a=>a.classList.toggle("y",a.dataset.k===s))}elige(){let t=this.sel,e=this.dis=Un(t.id||"liso",t.f??1,t.b||"#f3d9d0"),n=this.pasos[this.p];for(let s of this.us){let r=s.dis.f;s.dis=e,n==="limar"&&r!==e.f&&s.medidas()}this.punta.material.color.set(e.b),n==="pintar"&&this.frasco(),this.titulo()}festejo(){for(let t of this.us)this.brilla(t,12)}brilla(t,e,n=["#ffd34d","#ff7fc0","#8b5cf6","#28c4ff","#ffffff"],s){let r=t.centro(s?.97:.5),a=new bt,o=this.escP||1;for(;e--;){let l=this.pol[this.ip=((this.ip||0)+1)%110],c=Math.random()*6.28,h=(.2+Math.random()*.6)*o;Object.assign(l,{v:1,x:r.x,y:r.y,z:r.z+.02,vx:Math.cos(c)*h,vy:Math.sin(c)*h,vz:Math.random()*.4*o}),a.set(n[Math.floor(Math.random()*n.length)]),this.pts.geometry.attributes.color.setXYZ(this.ip,a.r,a.g,a.b)}this.pts.geometry.attributes.color.needsUpdate=!0}boton(t){let e=this.pasos&&this.pasos[this.p];if(e==="lampara")this.apr=t?1:0;else if(e==="quedaron"&&t){ei();let n=this.fin;this.fin=null,n&&n(1,this.sel)}}pantalla(){let t=this.pan,e=Math.ceil(30*(1-Math.min(1,this.sec||0))),n=this.apr;this.panN!==e+""+n&&(this.panN=e+""+n,t.fillStyle="#1a1030",t.fillRect(0,0,256,256),t.strokeStyle="#3a2560",t.lineWidth=16,t.beginPath(),t.arc(128,128,96,0,7),t.stroke(),t.strokeStyle="#a56bff",t.lineCap="round",t.beginPath(),t.arc(128,128,96,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(.999,this.sec||0)+.001),t.stroke(),t.fillStyle=n?"#ffffff":"#cbb0ff",t.font="600 96px Fredoka,sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e,128,136),this.panT.needsUpdate=!0)}sigue(t){dp(this.us.filter(n=>n.hech).length),this.brilla(t,8);let e=this.us.find(n=>!n.hech);e?(this.camb=.22,this.prox=e):this.esp=.5}dedo(t,e,n){if(!this.pasos)return;let s=this.pasos[this.p];if(n==="fin"){this.toc=0;for(let c of this.us)c.ult=null;return}n==="ini"&&(this.px=t,this.py=e);let r=Math.hypot(t-(this.px??t),e-(this.py??e));this.px=t,this.py=e,this.toc=1,this.v2.set(t/innerWidth*2-1,1-e/innerHeight*2),this.ray.setFromCamera(this.v2,this.cam);let a=this.foco;if(!a||this.intro>0||this.camb>0||this.esp>0||a.hech){n==="ini"&&(this.toc=0);return}let o=new Mn().setFromNormalAndCoplanarPoint(a.n.clone().applyQuaternion(this.H.quaternion),a.centro(.4)),l=this.ray.ray.intersectPlane(o,new I);if(l){if(this.hx=l.clone(),this.falta()){if(n==="ini"){Qr();let c=si("mOp");c.classList.remove("late"),c.offsetWidth,c.classList.add("late")}return}if(s==="limar"){if(r>0){let c=a.lim;a.lim=Math.min(1,a.lim+Math.min(r,40)/380),a.forma(),c||(a.dibuja(),this.opciones()),this.t>(this.tl||0)&&(this.tl=this.t+.09,lp(),this.brilla(a,3,["#fff4ea","#ffe0d0"],1))}a.lim>=1&&(a.hech=1,a.forma(),this.sigue(a))}else if(s==="pintar"){let c=a.g.worldToLocal(l.clone());if(Math.abs(c.x)<a.w*1.7&&c.y>-a.lb*.3&&c.y<a.l1*1.15){let h=a.pin;a.pincel(c.x,c.y),h||this.opciones(),this.t>(this.tl||0)&&(this.tl=this.t+.1,cp()),a.hech&&this.sigue(a)}else a.ult=null}else n==="ini"&&(s==="disenar"||s==="brillo")&&(a.disena(),a.salto=1,this.opciones(),this.sigue(a))}}paso(t){this.t+=t;let e=Math.sin,n=this.pasos[this.p],s=1-Math.exp(-t*6),r=this.H;r.position.y+=(0-r.position.y)*(1-Math.exp(-t*5)),r.updateMatrixWorld(),this.intro>0&&(this.intro-=t),this.camb>0&&(this.camb-=t,this.camb<=0&&(this.foco=this.prox)),this.esp>0&&(this.esp-=t,this.esp<=0&&this.ir(this.p+1));let a=n==="lampara";this.lam.position.y+=((a?-.12:5)-this.lam.position.y)*s;let o=a&&this.apr;this.uv.intensity+=((o?9:a?1.5:0)-this.uv.intensity)*s,this.mAcr.emissiveIntensity=this.uv.intensity*.07,this.mBoca.opacity+=((o?1:a?.3:0)-this.mBoca.opacity)*s,this.mAro.color.set(o?"#b06bff":"#dccbff"),o&&(this.sec+=t/1.8,this.t>(this.tl||0)&&(this.tl=this.t+.1,pp(this.sec)),si("mBoton").style.setProperty("--p",Math.min(1,this.sec)),this.sec>=1&&(si("mBoton").style.removeProperty("--p"),this.ir(this.p+1))),a&&this.pantalla();for(let T of this.us)if(T.salto>0){T.salto=Math.max(0,T.salto-t*3),T.m.scale.z=T.pz.scale.z=1;let N=1+e(T.salto*3.14)*.07;T.g.scale.setScalar(N)}let l=this.cam,c=Math.tan(l.fov*Math.PI/360),h=n==="quedaron",u=this.intro>0?null:this.foco,f=new I,d=new I,m=new I(0,1,0),x;if(u){let T=u.n.clone().applyQuaternion(r.quaternion),N=u.e.clone().applyQuaternion(r.quaternion);f.copy(u.centro(.5)),x=this.ho?.44:Math.max(.36/l.aspect,.6),f.addScaledVector(N,this.ho?-.012:this.sel?-.02:-.035),d.copy(T).multiplyScalar(.9).addScaledVector(N,-.22).add(new I(0,0,.25)).normalize(),m.lerp(N,.55),this.ho&&this.sel&&(f.x-=.06)}else{let T=h?e(this.t*.8)*.24:0;x=this.ho?h?2.3:2.75:Math.max((h?2:2.3)/l.aspect,3.1),f.set(-0,this.ho?.38:h?.3:.12,-.1),a&&(f.y+=this.ho?.52:.3),this.ho&&this.sel&&(f.x-=.35),d.set(e(T),-.3,Math.cos(T)).normalize()}let g=this.nueva===0&&this.ya?1-Math.exp(-t*6.5):1;this.ya=1,this.vis+=(x-this.vis)*g,this.ob.lerp(f,g),this.dir=this.dir?this.dir.lerp(d,g).normalize():d.clone(),this.arr.lerp(m,g),l.position.copy(this.ob).addScaledVector(this.dir,this.vis/2/c),l.up.copy(this.arr),l.lookAt(this.ob);let p=this.escP=On(this.vis/3.1,.15,1.1);this.pts.material.size=.075*p;let v=this.luz,_=this.vis*(this.ho?1.25:.72)+.12,b=v.shadow.camera;v.target.position.copy(this.ob),v.position.copy(this.ob).add(new I(-2.3,2.3,4.9)),Math.abs(b.right-_)>_*.04&&(b.left=-_,b.right=_,b.top=_,b.bottom=-_,b.updateProjectionMatrix(),v.shadow.normalBias=.009*_,v.shadow.bias=-4e-4),this.piel.userData.u.fuerza.value=1;let P=(n==="limar"||n==="pintar")&&u;if(this.herr.visible=!!P&&!this.falta()&&!(this.esp>0)&&!(this.camb>0),P){this.lima.visible=n==="limar",this.pinc.visible=n==="pintar";let T=u.centro(n==="limar"?.97:.45),N=u.e.clone().applyQuaternion(r.quaternion),y=new I(...u.d.l).applyQuaternion(r.quaternion),E=this.toc&&this.hx?this.hx.clone():T.clone().addScaledVector(y,e(this.t*5)*(n==="limar"?.035:.012)).addScaledVector(N,n==="limar"?.006:e(this.t*3.4)*u.lb*.5);if(n==="limar"&&this.toc){let z=u.g.worldToLocal(E.clone()).y;z<u.largo()*.93&&E.addScaledVector(N,u.largo()*.93-z)}E.addScaledVector(u.n.clone().applyQuaternion(r.quaternion),.012),this.herr.position.lerp(E,this.nh===u?1-Math.exp(-t*(this.toc?30:9)):1),this.nh=u,this.herr.quaternion.copy(l.quaternion),this.herr.scale.setScalar(.3),this.lima.rotation.set(.35,0,-1.02),this.lima.position.set(-.3,-.2,.1),this.pinc.rotation.set(.75,0,-.55),this.pinc.position.set(0,0,0)}let C=this.pts.geometry.attributes.position;this.pol.forEach((T,N)=>{if(T.v<=0){C.setXYZ(N,-99,0,0);return}T.v-=t*1.5,T.x+=T.vx*t,T.y+=T.vy*t,T.z+=T.vz*t,T.vx*=.97,T.vy*=.97,C.setXYZ(N,T.x,T.y,T.z)}),C.needsUpdate=!0}};CanvasRenderingContext2D.prototype.roundRect||(CanvasRenderingContext2D.prototype.roundRect=function(i,t,e,n,s){s=Math.min(s,e/2,n/2),this.moveTo(i+s,t),this.arcTo(i+e,t,i+e,t+n,s),this.arcTo(i+e,t+n,i,t+n,s),this.arcTo(i,t+n,i,t,s),this.arcTo(i,t,i+e,t,s),this.closePath()});var S1=i=>document.getElementById(i),Yp=new URLSearchParams(location.search),pM=Yp.has("prueba"),jp="mise-nails-1",Ih=window.__dir||(i=>i),w=window.__nails={est:"carga",S:null,clientas:[],mesas:[],equipo:[],pads:[],vel:1,doble:0,patines:0},mM=w,Hh=()=>({v:1,dinero:0,salon:0,nivel:1,xp:0,dis:["nude","rojo"],mej:{zap:0,ban:0,man:0,maq:0,equ:0,pre:0},comp:[],pag:{},sem:{k:"",n:0},mes:{k:"",n:0},mejor:0,total:0,aten:0,tut:0,ult:Date.now(),ritmo:0,vip:0,son:1,mus:1}),j,E1=()=>{try{let i=JSON.parse(localStorage.getItem(jp));return i&&i.v===1?Object.assign(Hh(),i):null}catch{return null}},Ze=()=>{if(w.est!=="carga"){j.ult=Date.now();try{localStorage.setItem(jp,JSON.stringify(j))}catch{}}},w1=()=>{let i=new Date,t=new Date(i);return t.setDate(i.getDate()-(i.getDay()+6)%7),[t.toISOString().slice(0,10),i.toISOString().slice(0,7)]},Xo=[0,5e3,6e4,8e5,1e7],Dp=i=>Xo.reduce((t,e,n)=>i>=e?n:t,0);function kh(i){let[t,e]=w1();j.sem.k!==t&&(j.sem={k:t,n:0}),j.mes.k!==e&&(j.mes={k:e,n:0}),j.dinero+=i,j.total+=i,j.sem.n+=i,j.mes.n+=i,j.mejor=Math.max(j.mejor,j.sem.n),w.ganado=(w.ganado||0)+i,Js(j.dinero)}var Ei={zap:{max:6,c:60,k:2.5},ban:{max:6,c:50,k:2.6},man:{max:6,c:90,k:2.8},maq:{max:5,c:180,k:4.4},equ:{max:8,c:300,k:2.9},pre:{max:6,c:250,k:3.3}},Ji=i=>Math.round(Ei[i].c*Math.pow(Ei[i].k,j.mej[i])/10)*10,sl=[1,2.4,6],kp=[1,13,120],T1=()=>(2.75+j.mej.zap*.22)*(w.patines>0?1.5:1),A1=()=>3+j.mej.ban,R1=()=>4.6/(1+j.mej.maq*.22),aa=()=>1+j.mej.equ*.11,ea=(i,t)=>Math.round(i.precio*sl[j.salon]*(t?1.5:1)*(1+j.mej.pre*.12)),na=i=>Math.round(5*Math.pow(i,1.62));function Vh(i){let t=(3+i)*2,e=2+(i>1?1:0),n=[],s=t-e,r=["m1","recep","w0","m2","repo","w1","sill","m3","w2","p"+s,"w3","limp",...i?["m4","w4","cafe"]:[],...i>0?["m5","w5"]:[],...i>1?["m6","w6","repo2"]:[],"w"+s,"p"+(s+1),"cart","w"+(s+1),...i>1?["p"+(s+2),"w"+(s+2)]:[]],a=25;for(let o of r)n.push({id:o,c:Math.round(a*kp[i]/5)*5}),a*=a<200?1.65:a<720?1.28:1.04;return i<2&&n.push({id:"muda",c:Math.round(a*2*kp[i]/100)*100}),n}var Qo=i=>ft({m:"pMesa",p:"pPedi",w:"pMani"}[/^[mpw]\d/.test(i)?i[0]:""]||{recep:"pRecep",repo:"pRepo",repo2:"pRepo",limp:"pLimp",sill:"pSill",cart:"pCart",cafe:"pBarra",muda:"pMuda"}[i]),oa=i=>j.comp.includes(i),gM=()=>Vh(j.salon).find(i=>!oa(i.id)),tl=S1("gl"),en=fd(tl,2),Oe=new _i,Bn=new Ae(30,1,.5,80),ts=.4,Lh=.86,Gh,la=14,Ks=0,Qs=0,Ki,Vp=new I;w.R=en;w.cam=Bn;w.escena=Oe;var rl=()=>{let i=innerWidth,t=innerHeight;en.setSize(i,t,!1),Bn.aspect=i/t;let e=Math.tan(Bn.fov*Math.PI/360);la=Math.max(3.05/(e*Bn.aspect),3.5/e*(i>t?.92:1)),la=Math.min(la,25),Bn.updateProjectionMatrix(),Ki&&Ki.medir(i,t)};addEventListener("resize",rl);addEventListener("orientationchange",()=>setTimeout(rl,300));var Ai=new mo((()=>{let i=new Yt(!1);i.caja(.25,.035,.135,.008,"#58c26a",0,0,0).caja(.07,.038,.138,.004,"#e9ffe9",0,0,0);let t;return i.fin().traverse(e=>{e.geometry&&(t=e.geometry)}),t})(),eh[0],700);Ai.castShadow=!0;Ai.frustumCulled=!1;Ai.count=0;var wi=new Ee,ca=[],xn=(()=>{let t=new ie,e=new Float32Array(420*3).fill(-99),n=new Float32Array(420*3),s=new Float32Array(420);t.setAttribute("position",new qt(e,3)),t.setAttribute("color",new qt(n,3)),t.setAttribute("tam",new qt(s,1));let r=new Ke({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"attribute float tam;attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=tam*k/-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec3 c;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;float d=pow(p.x,.55)+pow(p.y,.55);float a=1.-smoothstep(.75,1.,d);if(a<.02)discard;gl_FragColor=vec4(mix(c,vec3(1.),.35*a),a);
#include <colorspace_fragment>
}`}),a=new Os(t,r);return a.frustumCulled=!1,a.renderOrder=5,{q:a,N:420,i:0,L:Array.from({length:420},()=>({v:0}))}})();function es(i,t,e,n=14,s=["#ffd34d","#ff7fc0","#8b5cf6","#28c4ff","#ffffff"],r=1){let a=xn.q.geometry.attributes,o=new bt;for(;n--;){let l=xn.i=(xn.i+1)%xn.N,c=Math.random()*6.28,h=(.6+Math.random()*1.5)*r;Object.assign(xn.L[l],{v:1,d:.5+Math.random()*.6,x:i,y:t,z:e,vx:Math.cos(c)*h,vy:1.4+Math.random()*2.2*r,vz:Math.sin(c)*h,s:.1+Math.random()*.13}),o.set(Ln(s)),a.color.setXYZ(l,o.r,o.g,o.b)}a.color.needsUpdate=!0}function C1(i){let t=xn.q.geometry.attributes;for(let e=0;e<xn.N;e++){let n=xn.L[e];if(n.v<=0){t.tam.array[e]=0;continue}n.v-=i/n.d,n.vy-=5.2*i,n.x+=n.vx*i,n.y=Math.max(.03,n.y+n.vy*i),n.z+=n.vz*i,t.position.setXYZ(e,n.x,n.y,n.z),t.tam.array[e]=n.s*Math.sin(Math.min(1,n.v*1.4)*1.57)}t.position.needsUpdate=t.tam.needsUpdate=!0,xn.q.material.uniforms.k.value=tl.height/(2*Math.tan(Bn.fov*Math.PI/360))}function al(i,t,e,n=.42){ca.push({de:[...i],a:t,val:e,t:-Math.random()*.12,d:n,g:Math.random()*6})}function P1(i){let t=0;for(let e of w.mesas){let n=e.nB=Math.min(24,e.plata?1+Math.floor(Math.log2(1+e.plata/(6*sl[j.salon]))*3):0);for(let s=0;s<n&&t<640;s++)wi.position.set(e.cx+(s%2-.5)*.27,e.cy+Math.floor(s/4)*.037,e.cz+((s>>1)%2-.5)*.15),wi.rotation.set(0,Math.sin(s*7.3)*.12,0),wi.updateMatrix(),Ai.setMatrixAt(t++,wi.matrix)}for(let e=ca.length;e--;){let n=ca[e];n.t+=i/n.d;let s=typeof n.a=="function"?n.a():n.a;if(n.t>=1){ca.splice(e,1),n.val&&(kh(n.val),ip());continue}if(t>=700||n.t<0)continue;let r=n.t;wi.position.set(n.de[0]+(s[0]-n.de[0])*r,n.de[1]+(s[1]-n.de[1])*r+Math.sin(r*3.14)*.9,n.de[2]+(s[2]-n.de[2])*r),wi.rotation.set(r*5,n.g+r*4,0),wi.updateMatrix(),Ai.setMatrixAt(t++,wi.matrix)}Ai.count=t,Ai.instanceMatrix.needsUpdate=!0}var Uh=new Map;function Gp(i,t){let e=i+(t&&(t.clave||t.id)||"");if(Uh.has(e))return Uh.get(e);let n=document.createElement("canvas");n.width=176,n.height=200;let s=n.getContext("2d"),r=i==="vip";if(s.shadowColor="rgba(70,20,70,.35)",s.shadowBlur=12,s.shadowOffsetY=5,s.fillStyle=r?"#ffcf3a":i==="falta"?"#ffe9ef":"#ffffff",s.beginPath(),s.roundRect(16,12,144,144,46),s.fill(),s.beginPath(),s.moveTo(70,150),s.lineTo(88,184),s.lineTo(106,150),s.fill(),s.shadowColor="transparent",r&&(s.fillStyle="#fff8dd",s.beginPath(),s.roundRect(27,23,122,122,36),s.fill()),i==="quiere"||r)s.drawImage(Xr(t,240),32,28,112,112);else if(i==="falta")s.fillStyle="#ff4d8d",s.beginPath(),s.roundRect(56,74,64,62,18),s.fill(),s.fillStyle="#2b2735",s.beginPath(),s.roundRect(72,32,32,46,8),s.fill(),s.fillStyle="rgba(255,255,255,.55)",s.beginPath(),s.roundRect(64,84,9,40,5),s.fill(),s.fillStyle="#fff",s.font="700 44px Fredoka,sans-serif",s.textAlign="center",s.fillText("!",91,121);else if(i==="sucia"){s.fillStyle="#ffd34d",s.beginPath(),s.roundRect(42,72,92,52,14),s.fill(),s.fillStyle="#49c48c",s.beginPath(),s.roundRect(42,104,92,24,10),s.fill(),s.fillStyle="#bfeaff";for(let[l,c,h]of[[58,58,13],[84,46,17],[112,58,12]])s.beginPath(),s.arc(l,c,h,0,7),s.fill()}else i==="regalo"?(s.fillStyle="#8b3dff",s.beginPath(),s.roundRect(46,74,84,62,10),s.fill(),s.fillStyle="#28c4ff",s.beginPath(),s.roundRect(40,58,96,24,8),s.fill(),s.fillStyle="#fff",s.fillRect(80,58,16,78),s.strokeStyle="#ff4f9a",s.lineWidth=9,s.beginPath(),s.ellipse(70,46,15,10,.5,0,7),s.stroke(),s.beginPath(),s.ellipse(106,46,15,10,-.5,0,7),s.stroke()):i==="feliz"&&(s.fillStyle="#ff3f7f",s.beginPath(),s.moveTo(88,128),s.bezierCurveTo(14,78,52,26,88,62),s.bezierCurveTo(124,26,162,78,88,128),s.fill());let a=new Qe(n);a.colorSpace=ee;let o=new wr({map:a,depthTest:!1,transparent:!0,toneMapped:!1});return Uh.set(e,o),o}function nr(i,t,e,n){i.gl||(i.gl=new uo(Gp(t,e)),i.gl.renderOrder=9,i.gl.center.set(.5,.06),Oe.add(i.gl));let s=Gp(t,e);i.gl.material!==s&&(i.gl.material=s,i.glT=0),i.gl.visible=!0,i.glT=Math.min(1,(i.glT||0)+w.dt*5);let r=.62*(1+Math.sin(i.glT*3.14)*.25)*Math.min(1,i.glT*1.5)*(1+Math.sin(w.t*3+(i.x||0))*.025);i.gl.scale.set(r*.88,r,1),i.gl.position.set(i.gx,n,i.gz)}var Qi=i=>{i.gl&&(i.gl.visible=!1)},I1=()=>new Ke({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{p:{value:0},c:{value:new bt("#2fd07f")}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;vec4 q=modelViewMatrix*vec4(0.,0.,0.,1.);q.xy+=position.xy;gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec2 u;uniform float p;uniform vec3 c;void main(){float r=length(u),a=atan(u.x,u.y)/6.2832;if(a<0.)a+=1.;float o=fwidth(r)*1.2;float f=smoothstep(1.,1.-o,r);if(f<.01)discard;float n=smoothstep(.62,.62+o,r)*smoothstep(.93,.93-o,r);vec3 k=mix(vec3(1.),a<p?c:vec3(.86,.8,.9),n);gl_FragColor=vec4(k,f);
#include <colorspace_fragment>
}`}),$p=()=>{let i=new Lt(new be(.44,.44),I1());return i.renderOrder=10,i.visible=!1,Oe.add(i),i},L1=0,sr=class{constructor(t,e,n,s=1.7){this.id=L1++,this.p=t,this.x=e,this.z=n,this.ang=0,this.vel=s,this.r=.21,this.cam=null,this.v=0,this.y=0,t.raiz.position.set(e,0,n),Oe.add(t.raiz),this.som=kr(.62,.62),Oe.add(this.som),w.andan.push(this)}ir(t,e,n){this.cam=w.S.camino(this.x,this.z,t,e),this.dest=[t,e],this.al=n,this.trab=0}ruta(t,e){let[n,...s]=t;this.flojo=s.length>0,this.sig=s[0],this.ir(n[0],n[1],s.length?()=>this.ruta(s,e):e)}paso(t){let e=0,n=0;if(this.salto){let r=this.salto;r.t+=t/.42*(r.r||1);let a=Math.min(1,r.t),o=a*a*(3-2*a);this.x=r.de[0]+(r.a[0]-r.de[0])*o,this.z=r.de[1]+(r.a[1]-r.de[1])*o,this.y=r.y0+(r.y1-r.y0)*o+Math.sin(a*3.14)*r.h,this.giro(r.ang,t*1.6),this.v=0,a>=1&&(this.salto=null,r.al&&r.al())}else if(this.cam&&this.cam.length){let[r,a]=this.cam[0],o=r-this.x,l=a-this.z,c=Math.hypot(o,l),h=this.cam.length===1,u=h?this.flojo&&this.sig:this.cam[1];if(u&&c<(h?1.3:.5)&&(this.x-r)*(u[0]-r)+(this.z-a)*(u[1]-a)>0||c<(h?this.flojo?.4:.06:.16)){if(this.cam.shift(),!this.cam.length){this.cam=null;let d=this.al;this.al=null,d&&d()}}else{let d=Math.min(this.vel,h&&!this.flojo?c*6+.35:9);e=o/c*d,n=l/c*d;let m=0,x=1;for(let p of w.andan){if(p===this||p.fijo)continue;let v=p.x-this.x,_=p.z-this.z,b=Math.hypot(v,_);if(b>1.15||b<.001)continue;if((v*o+_*l)/(c*b)>.45){let C=o*_-l*v>=0?-1:1;m+=(p.v>.2&&p.cam?1:C)*(1-b/1.15)*1.6,b<.8&&this.est==="sale"&&p.est==="sale"?x=Math.min(x,.3):b<.5&&(x=Math.min(x,.72))}}let g=Math.hypot(e,n)||1;e=(e-n/g*m*d*.8)*x,n=(n+o/c*m*d*.8)*x,this.x+=e*t,this.z+=n*t,this.giro(Math.atan2(e,n),t),this.trab+=t,this.trab>2.2&&(this.trab=0,this.px!==void 0&&Math.hypot(this.x-this.px,this.z-this.pz)<.35&&(this.cam=w.S.camino(this.x,this.z,...this.dest)),this.px=this.x,this.pz=this.z)}}let s=Math.hypot(e,n);this.v+=(s-this.v)*Math.min(1,t*14)}giro(t,e){let n=t-this.ang;for(;n>Math.PI;)n-=6.2832;for(;n<-Math.PI;)n+=6.2832;this.ang+=n*Math.min(1,e*11)}pinta(t){let e=this.p;e.vel=this.v,e.raiz.position.set(this.x,this.y,this.z),e.raiz.rotation.y=this.ang,e.mover(t),this.som.position.x=this.x,this.som.position.z=this.z,this.som.visible=this.y<.3&&e.pose==="quieta"}saltar(t,e,n,s,r,a=.34){this.salto={t:0,de:[this.x,this.z],a:[t,e],y0:this.y,y1:n,ang:s,al:r,h:a}}soltar(){this.p.soltar(),this.som.removeFromParent(),this.gl&&this.gl.removeFromParent(),w.andan=w.andan.filter(t=>t!==this)}};function U1(){let i=w.andan;for(let t=0;t<7;t++){for(let e=0;e<i.length;e++)for(let n=e+1;n<i.length;n++){let s=i[e],r=i[n],a=s.sent||s.quieto||s.salto,o=r.sent||r.quieto||r.salto;if(a&&o)continue;let l=r.x-s.x,c=r.z-s.z,h=s.sent||r.sent?.62:.71,u=Math.hypot(l,c);if(u>=h||u<1e-5)continue;let f=a?0:s.cam||s.jug?1:.25,d=o?0:r.cam||r.jug?1:.25,m=f+d;if(!m)continue;let x=(h-u)/u;s.x-=l*x*f/m,s.z-=c*x*f/m,r.x+=l*x*d/m,r.z+=c*x*d/m}for(let e of i)!e.sent&&!e.salto&&!e.quieto&&w.S.choca(e,e.r*.9)}}var Nh=class{constructor(t,e){let n=w.S.lugares[t],s=w.S.T;Object.assign(this,{i:t,tipo:e,x:n.x,z:n.z,stock:0,cap:4,plata:0,prog:0,sucia:0,cl:null,res:null,spa:e==="p"}),this.gx=n.x,this.gz=n.z;let r=this.spa?1:.72;this.trab={x:n.x,z:n.z+r,y:.035},this.par={x:n.x,z:n.z+r+.47};{let c=Dd(s);c.position.set(n.x,0,this.trab.z),this.ban=c}w.S.obs.push([n.x-.2,this.trab.z-.2,n.x+.2,this.trab.z+.2]),this.acc=this.spa?{x:n.x+.78,z:n.z-.3}:{x:n.x+.64,z:n.z-.78},this.sill=this.spa?{x:n.x,z:n.z-.42,y:.1}:{x:n.x,z:n.z-.7,y:.03},this.cx=n.x+(this.spa?.72:.5),this.cy=this.spa?.3:.55,this.cz=n.z+(this.spa?.42:.1);let a=this.g=new de;if(a.position.set(n.x,0,n.z),w.S.raiz.add(a),this.ban.position.set(0,0,this.trab.z-n.z),a.add(this.ban),this.spa){a.add(Hd(s));let c=new Yt;c.cil(.2,.2,.03,"#fff7f2",.72,.27,.42,1).cil(.02,.02,.26,"#e5b64c",.72,.01,.42,2).cil(.12,.12,.02,"#e5b64c",.72,0,.42,2),a.add(c.fin()),w.S.obs.push([n.x-.46,n.z-.82,n.x+.46,n.z+.54]),this.r=[.72,.6]}else{this.maq();let c=Ud(s);c.position.z=-.7,a.add(c),w.S.obs.push([n.x-.75,n.z-.31,n.x+.75,n.z+.31],[n.x-.24,n.z-.98,n.x+.24,n.z-.5])}let o=kr(2.1,1.7);o.position.set(0,.006,-.1),a.add(o),this.fr=Array.from({length:4},(c,h)=>{let u=nh(h*3+1);return u.scale.setScalar(.72),u.position.set(this.spa?-.62+h%2*.13:-.02+h*.1-.3+.3,this.spa?0:.545,this.spa?.3+(h>>1)*.13:.22),u.visible=!1,a.add(u),u});let l=new Yt(!1);for(let[c,h,u]of[[-.12,.1,"#ffe3ec"],[.05,.02,"#fff"],[.16,.13,"#ffc9da"],[-.02,.17,"#f4b7c9"],[.22,.02,"#ffe9b8"]])l.esf(.035,u,c,.56,h,0,1.2,.5,1);this.mug=l.fin(!1),this.mug.visible=!1,this.spa&&this.mug.position.set(0,-.55,.62),a.add(this.mug),this.an=$p(),this.an.position.set(n.x,1.72,n.z+.1)}maq(){this.spa||(this.mm&&this.mm.removeFromParent(),this.mm=Ld(w.S.T,j.mej.maq),this.g.add(this.mm))}mover(t){let e=this.cl,n=0,s=w.yo,r=w.est==="juego"&&Math.hypot(s.x-this.trab.x,s.z-this.trab.z)<.74,a=s.mesa===this&&s.sent;this.cerca=r;let o=this.man,l=o&&o.lista;if((r||Math.hypot(s.x-this.x,s.z-this.z-.25)<1.3)&&(w.llevo>0&&this.stock<this.cap&&w.t>w.tDeja&&(w.tDeja=w.t+.13,w.llevo--,w.pila(),this.stock++,this.frascos(),ap(this.stock),j.tut===2&&ir(3)),this.plata>0&&w.est==="juego"&&this.junta()),this.sucia>0){let c=0;r&&(c+=1.5),l&&(c+=.55*aa()),this.limp&&(c+=1.7*aa()),c&&(this.sucia-=c*t/1.1,this.sl||(this.sl=1,r&&op())),this.sucia<=0&&(this.sucia=0,this.sl=0,this.mug.visible=!1,es(this.x,.65,this.z,8,["#fff","#bfeaff"])),nr(this,"sucia","",1.02),this.an.visible=!1,l&&(o.p.pose="atiende"),a&&(s.p.pose="atiende");return}e&&e.est==="sentada"&&(this.arr||this.stock>0&&(a||l)&&!(e.vip&&!w.vipAuto(this))&&(this.stock--,this.frascos(),this.arr=1),this.arr&&(a&&(n+=1+j.mej.man*.28),l&&(n+=.8*aa()),this.prog+=n*t/R1(),this.prog>=1&&this.termina(1))),this.gy=1,e&&e.est==="sentada"?this.arr?(Qi(this),this.an.visible=!0,this.an.material.uniforms.p.value=this.prog):(this.stock<=0?nr(this,"falta","",1.62):nr(this,e.vip?"vip":"quiere",e.d,1.62),this.an.visible=!1):(Qi(this),this.an.visible=!1),l&&(o.p.pose=this.arr&&e?"atiende":"banco"),a&&(s.p.pose=this.arr&&e?"atiende":"banco"),this.trabajoYo=r&&!a&&this.sucia>0}frascos(){this.fr.forEach((t,e)=>t.visible=e<this.stock)}termina(t,e,n){let s=this.cl;this.prog=0,this.arr=0;let r=e??Math.round(ea(s.d,this.spa)*t*(w.doble>0?2:1));this.plata+=r,this.cl=null,j.aten++,Qp(s.vip?3:1),n||(Wo(),es(this.x,1.2,this.z-.3,16)),this.sucia=1,this.mug.visible=!0,s.feliz(this,n),r&&bp("+"+ve(r),this.cx,1,this.cz),j.tut===3&&ir(4)}junta(){let t=Math.min(14,3+this.nB),e=this.plata;this.plata=0;for(let n=0;n<t;n++){let s=Math.floor(e*(n+1)/t)-Math.floor(e*n/t);al([this.cx,this.cy+.1,this.cz],()=>[w.yo.x,.9,w.yo.z],s,.3+n*.03)}j.tut===4&&ir(5)}};w.vipAuto=i=>i.man&&i.cl.esp>22;var Zp=()=>j.nivel>=3&&j.dis.length>=4,D1=(i,t=1)=>i[Math.min(i.length-1,Math.floor(Math.pow(Math.random(),t)*i.length))];function N1(){let i=Ys.slice(0,Math.min(Ys.length,5+j.nivel)),t=["liso",...j.dis.filter(o=>!ch.includes(o)&&o!=="mise").sort((o,l)=>Pe[l].precio-Pe[o].precio)],e=Math.random()<.14?"liso":t[1+Math.floor(Math.pow(Math.random(),1.6)*(t.length-1))],n=D1(i.filter(o=>!(hh[e]||[]).includes(o.c))).c,s=Math.floor(Math.random()*5),r=Math.random(),a=r<.36?0:r<.72?1:2;return{f:s,b:n,id:e,per:a,cols:i,diss:t,d:Un(e,s,n),base:Math.max(Pe[e]?.precio||6,Pe[t[1]].precio*.6)}}function z1(i,t,e=Math.random,n=$s){let s=(t.f!==i.f)+(t.b!==i.b)+(t.id!==i.id);if(!s)return{tipo:"justo",k:1.15};let r=c=>c==="liso"?5:n.porId[c].precio,a=(n.CHOCA[t.id]||[]).includes(t.b),o=[.17,.34,.5][i.per]-(s-1)*.05+(r(t.id)>r(i.id)*1.05?.08:r(t.id)<r(i.id)*.95?-.08:0);a&&(o*=.15);let l=e();return l<o?{tipo:"encanto",k:1.7+e()*.8}:l<o+.3?{tipo:"maso",k:.5+e()*.2}:{tipo:"odio",k:e()<.4?0:.1+e()*.12}}var zh=class extends sr{constructor(t){let e=w.S,n=e.x0-4;if(super(bd(t?{cuerpo:"vestido",ropa:"#ffcf3a",detalle:"#fff"}:{}),n,e.z1+.95,1.55+Math.random()*.3),this.est="llega",this.vip=t,this.esp=0,t){let a=jd();a.position.y=.33+.2,this.p.B[2].add(a),this.cor=a}let s=j.dis.length,r=Math.random();this.d=Pe[j.dis[r<.62?Math.max(0,s-1-Math.floor(Math.random()*3)):Math.floor(Math.random()*s)]],t&&(this.d=Pe[j.dis[s-1]],Zp()&&(this.ped=N1(),this.d=this.ped.d)),this.ruta([[e.puerta.x-.56,e.z1+.95],[e.puerta.x-.56,e.z1+.1],[e.puerta.x-.7,e.z1-.5]],()=>{mh(),this.est="cola",this.pc=-1})}mover(t){if(this.esp+=t,this.est==="sale"&&this.x>w.S.x1+6&&(this.ido=1),this.gx=this.x,this.gz=this.z,this.est==="cola"){let e=w.colaL.indexOf(this);if(e<0)w.colaL.push(this);else if(e!==this.pc&&e<w.S.cola.length){this.pc=e;let n=w.S.cola[e];this.enP=0,this.ir(n.x,n.z,()=>{this.enP=1})}this.enP&&(this.giro(-Math.PI/2,t),this.p.cara=this.esp>40?5:0),e===0&&this.enP?nr(this,this.vip?"vip":"quiere",this.d,1.62):Qi(this)}else this.est!=="sale"?Qi(this):this.fz>0?(this.fz-=t,nr(this,"feliz","",1.62)):Qi(this)}aMesa(t){w.colaL.shift(),this.flojo=!1,this.est="camina",this.p.cara=2,t.res=this,this.m=t,this.ir(t.acc.x,t.acc.z,()=>{this.saltar(t.sill.x,t.sill.z,t.sill.y,0,()=>{this.sent=1,this.quieto=1,this.p.pose="sentada",this.est="sentada",this.esp=0,t.cl=this,t.res=null},t.spa?.55:.3),setTimeout(()=>0),this.p.pose="quieta"})}feliz(t,e){this.p.cara=e?3:2,e||this.p.hacer("mira",1.1),this.est="feliz",this.esp2=0;let n=()=>{if(w.andan.some(s=>s!==this&&!s.sent&&!s.jug&&Math.hypot(s.x-t.acc.x,s.z-t.acc.z)<.62)&&(this.esp2+=.2)<4)return Oh(.2,n);this.sent=0,this.p.pose="quieta",this.saltar(t.acc.x,t.acc.z,0,Math.PI/2,()=>{this.quieto=0,t.libre=1,this.est="sale",this.fz=e?0:2.4;let s=w.S;this.ruta([[s.puerta.x+.56,s.z1-2.6],[s.puerta.x+.56,s.z1-.5],[s.puerta.x+.56,s.z1+.1],[s.puerta.x+.7,s.z1+.95],[s.puerta.x+2.4,s.z1+1.15],[s.x1+7,s.z1+1.2]],()=>{this.ido=1})},t.spa?.55:.3),t.saliendo=null};Oh(1.1,n),t.saliendo=this}},ha=[],Oh=(i,t)=>ha.push({t:w.t+i,f:t}),el=class extends sr{constructor(t,e,n){let s=w.S;super(Ed(e,t),s.puerta.x,s.z1+1,1.8),this.rol=t,this.m=n,this.llevo=0,this.t=0,this.p.cara=2,mh(),t==="mani"?(n.man=this,this.ir(n.par.x,n.par.z,()=>this.puesto())):t==="recep"?this.ir(s.rec.staff.x,s.rec.staff.z,()=>this.puesto()):this.lista=1}puesto(t){if(this.rol==="mani"){let n=this.m,s=()=>{this.sent=1,this.quieto=1,this.lista=1,this.p.pose="banco"};return w.yo.mesa===n&&nm(1),t?(this.x=n.trab.x,this.z=n.trab.z,this.y=n.trab.y,this.ang=Math.PI,s()):this.saltar(n.trab.x,n.trab.z,n.trab.y,Math.PI,s,.2)}this.lista=1,this.quieto=1,[this.x,this.z]=this.dest;let e=w.S;e.obs.push([this.x-.13,this.z-.13,this.x+.13,this.z+.13]),e.mapa();for(let n of w.andan)n.cam&&(n.cam=e.camino(n.x,n.z,...n.dest))}directo(){this.cam&&(this.rol==="mani"||this.rol==="recep")?([this.x,this.z]=this.dest,this.cam=null,this.al=null,this.puesto(1)):(this.x=w.S.est.pick.x-.9,this.z=w.S.est.pick.z+.1,this.cam=null)}mover(t){if(this.vel=1.8*aa(),this.rol==="mani"&&this.lista&&this.giro(Math.PI,t),this.rol==="recep"&&this.lista&&this.giro(Math.PI/2,t),this.rol==="repo"&&this.cam&&this.dest&&Math.hypot(this.x-this.dest[0],this.z-this.dest[1])<.33&&(this.cam=null),this.rol==="repo"&&!this.cam)if(this.t-=t,this.llevo<4&&this.mod!=="da")Math.hypot(this.x-w.S.est.pick.x-this.off(),this.z-w.S.est.pick.z)>.35?this.falta()&&this.ir(w.S.est.pick.x+this.off(),w.S.est.pick.z):(this.giro(Math.PI,t),this.t<=0&&(this.t=.28,this.llevo++,this.pila(),this.llevo>=4&&(this.mod="da")));else{let e=this.falta();if(this.ob=this.llevo?e:null,!this.llevo)this.mod="va";else if(e){let n=this.lugar(e);Math.hypot(this.x-n.x,this.z-n.z)<.4?this.t<=0&&(this.t=.2,e.stock++,e.frascos(),this.llevo--,this.pila(),this.giro(Math.atan2(e.x-this.x,e.z-this.z),1)):this.ir(n.x,n.z)}}if(this.rol==="limp"&&!this.cam)if(this.lm&&this.lm.sucia>0)this.lm.limp=1,this.p.pose="trabaja",this.giro(Math.atan2(this.lm.x-this.x,this.lm.z-this.z),t);else{this.lm&&(this.lm.limp=0,this.lm=null),this.p.pose="quieta";let e=w.mesas.filter(n=>n.sucia>.15&&!n.cerca).sort((n,s)=>er(this,n)-er(this,s))[0];if(e){this.lm=e;let n=e.spa?.82:1.05;this.ir(e.x+Wp(e)*n,e.z+(e.spa?.3:.2))}}else this.rol==="limp"&&(this.p.pose="quieta",this.lm&&this.lm.sucia<=0&&(this.lm.limp=0,this.lm=null,this.cam=null))}off(){return this.seg?.55:-.45}lugar(t){return{x:t.x+Wp(t)*(t.spa?.8:1.05),z:t.z+.3}}falta(){let t=w.equipo.find(n=>n!==this&&n.rol==="repo"&&n.ob),e=t&&this.lugar(t.ob);return w.mesas.filter(n=>{if(n.stock>=n.cap-(this.llevo?0:1))return!1;if(!e||!this.llevo)return!0;let s=this.lugar(n);return Math.hypot(s.x-e.x,s.z-e.z)>.9}).sort((n,s)=>n.stock-s.stock||er(this,n)-er(this,s))[0]}pila(){this.p.carga=this.llevo,Jp(this,this.llevo)}},Wp=i=>i.x-1.05<w.S.x0+1.9?1:-1,er=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function Jp(i,t){if(!i.band){i.band=new de;let e=new Yt(!1);e.caja(.42,.025,.3,.012,"#fff7f2",0,0,0,1),i.band.add(e.fin()),i.band.position.set(0,.7,.36),i.p.raiz.add(i.band),i.fr=[]}for(;i.fr.length<t;){let e=nh(i.fr.length*5+2),n=i.fr.length;e.position.set((n%3-1)*.13,.025+Math.floor(n/6)*.2,(Math.floor(n/3)%2-.5)*.13),i.band.add(e),i.fr.push(e)}i.fr.forEach((e,n)=>e.visible=n<t),i.band.visible=t>0}w.pila=()=>{w.yo.p.carga=w.llevo,Jp(w.yo,w.llevo)};var nl=class{constructor(t){this.d=t,this.id=t.id;let e=w.S,n=+t.id.slice(1),s=/^[mpw]\d/.test(t.id)?t.id[0]:"",r=e.lugares[n],[a,o]=s==="w"?r.z>-2?[r.x,r.z+1.97]:[r.x+.74,r.z+(w.mesas.find(c=>c.i===n&&c.spa)?1.8:1.56)]:s?[r.x,r.z]:{recep:[e.x0+.75,e.z1-.62],repo:[e.hueco.repo,1.95],repo2:[e.hueco.repo,1.95],limp:[e.x1-1.35,e.z1-.85],sill:[e.hueco.sill,1.95],cafe:[e.hueco.cafe,1.95],cart:[e.puerta.x-2.3,e.z1-.6],muda:[e.hueco.muda,1.95]}[t.id];this.x=a,this.z=o,this.falta=t.c-(j.pag[t.id]||0),this.c=document.createElement("canvas"),this.c.width=this.c.height=256,this.tx=new Qe(this.c),this.tx.colorSpace=ee,this.tx.anisotropy=4;let l=s==="m"||s==="p"||t.id==="muda"?1.3:.98;this.T=l,this.m=new Lt(new be(l,l),new ge({map:this.tx,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.m.rotation.x=-Math.PI/2,this.m.rotation.z=ts,this.m.position.set(a,.014,o),this.m.renderOrder=3,Oe.add(this.m),this.dibuja(),this.k=0}dibuja(){let t=this.c.getContext("2d"),e=1-this.falta/this.d.c,n=this.id==="muda";t.clearRect(0,0,256,256),t.fillStyle=n?"rgba(139,61,255,.9)":"rgba(52,30,66,.62)",t.beginPath(),t.roundRect(8,8,240,240,52),t.fill(),t.save(),t.clip(),t.fillStyle=n?"#28c4ff":"#2fd07f",t.fillRect(8,248-240*e,240,240*e),t.restore(),t.strokeStyle="#fff",t.lineWidth=9,t.setLineDash([26,15]),t.beginPath(),t.roundRect(12,12,232,232,48),t.stroke(),t.setLineDash([]),t.textAlign="center",t.fillStyle="#fff";let s=Qo(this.id),r=44;do t.font=`600 ${r}px Fredoka,sans-serif`,r-=2;while(t.measureText(s).width>205);t.fillText(s,128,100);let a=ve(Math.ceil(this.falta));r=66;do t.font=`700 ${r}px Fredoka,sans-serif`,r-=2;while(t.measureText(a).width>200);t.fillStyle="#ffe36b",t.fillText(a,128,178),this.tx.needsUpdate=!0}mover(t){this.k=Math.min(1,this.k+t*3);let e=this.k<1?1+Math.sin(this.k*3.14)*.15:1+(j.dinero>=this.falta?Math.sin(w.t*4.5)*.035:0);this.m.scale.setScalar(Math.min(1,this.k*1.6)*e);let n=w.yo;if(!(Math.abs(n.x-this.x)<this.T*.5&&Math.abs(n.z-this.z)<this.T*.5)||n.sent||n.salto||n.v>.5){this.en=0;return}if(this.en=(this.en||0)+t,this.en<.3||j.dinero<1)return;this.ac=(this.ac||0)+Math.max(this.d.c/1.3,22)*t;let r=Math.min(Math.floor(j.dinero),Math.ceil(this.falta),Math.floor(this.ac));r<1||(this.ac-=r,j.dinero-=r,this.falta-=r,j.pag[this.id]=this.d.c-this.falta,Js(j.dinero),w.t>(this.tb||0)&&(this.tb=w.t+.07,al([n.x,.9,n.z],[this.x,.05,this.z],0,.34),sp(),this.dibuja()),this.falta<=.01&&this.listo())}listo(){if(j.comp.push(this.id),delete j.pag[this.id],this.m.removeFromParent(),w.pads=w.pads.filter(t=>t!==this),es(this.x,.3,this.z,40,void 0,1.5),ei(),Kp(25),this.id==="muda"){Sh(),j.comp.pop(),j.muda=1,Ze();return}Fh(this.id,!0),j.tut===5&&ir(6),Qp(2),Wh(),Ze()}},Kp=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}};function Dh(i){i.scale.setScalar(.01),w.apar.push({g:i,t:0})}function Fh(i,t){let e=w.S,n=+i.slice(1),s=i[0];if(/^[mp]\d/.test(i)){let r=new Nh(n,s);if(w.mesas.push(r),t){Dh(r.g);let a=w.yo;Math.hypot(a.x-r.x,a.z-r.z)<1.4&&(a.x=r.par.x,a.z=r.par.z)}else r.stock=2,r.frascos()}else if(/^w\d/.test(i)){let r=w.mesas.find(o=>o.i===n),a=new el("mani",n,r);w.equipo.push(a),t||a.directo()}else if(i==="recep"||i==="limp"||i==="repo"||i==="repo2"){let r=new el(i==="repo2"?"repo":i,{recep:3,repo:4,repo2:1,limp:2}[i]);r.seg=i==="repo2",w.equipo.push(r),i==="recep"&&(w.recep=r),t||r.directo(),i==="repo2"&&!t&&(r.x-=.7),i==="limp"&&!t&&(r.x=0,r.z=1.2)}else if(i==="sill"){let r=e.pon(Gd(e.T),e.sillones.x,e.sillones.z,Math.PI/2,.66,1.75);t&&Dh(r)}else if(i==="cafe"){let r=e.pon(Wd(e.T),e.cafe.x,e.cafe.z,-Math.PI/2,.56,1.5);t&&Dh(r)}else i==="cart"&&(e.neon.visible=!0);if(e.mapa(),t)for(let r of w.andan)r.cam&&(r.cam=e.camino(r.x,r.z,...r.dest))}function Wh(){for(let e of w.pads)e.m.removeFromParent();if(w.pads=[],j.tut<5)return;let i=Vh(j.salon).filter(e=>!oa(e.id)),t=[];for(let e of i){if(t.length>=(j.comp.length>3?2:1))break;let n=/^w(\d+)/.exec(e.id);n&&!w.mesas.some(s=>s.i===+n[1])||e.id==="muda"&&i.length>1||t.push(e)}w.pads=t.map(e=>new nl(e))}function Qp(i){j.xp+=i;let t=0;for(;j.xp>=na(j.nivel);)j.xp-=na(j.nivel),j.nivel++,t=1;if(Mh(j.nivel,j.xp/na(j.nivel)),t){let e=Math.round(Pe[j.dis[j.dis.length-1]].precio*sl[j.salon]*6);Jr(),Kp(40);let n=w.yo;es(n.x,1.4,n.z,60,void 0,1.7),n.p.hacer("festeja",1.6),n.p.cara=2,Oh(1.8,()=>{n.p.cara=0}),Rp(j.nivel,e,Qn.some(s=>s.niv===j.nivel));for(let s=0;s<10;s++)al([n.x,2.6,n.z],()=>[w.yo.x,.9,w.yo.z],Math.floor(e*(s+1)/10)-Math.floor(e*s/10),.6+s*.05);Ze()}vp(j)}function wh(i){return j.dinero<i.costo||j.nivel<i.niv||j.dis.includes(i.id)?Qr():(j.dinero-=i.costo,j.dis.push(i.id),Js(j.dinero),ei(),Ze(),!0)}function Th(i){let t=Ji(i);if(j.mej[i]>=Ei[i].max||j.dinero<t)return Qr();if(j.dinero-=t,j.mej[i]++,Js(j.dinero),ei(),i==="maq")for(let e of w.mesas)e.maq(),es(e.x,.8,e.z,14);return Ze(),!0}function ir(i){j.tut=i,i===5&&Wh(),i>=6&&(j.tut=9),Ze()}function tm(){let i=j.tut,t=w.mesas[0];if(i===0)return[ft("g1"),w.colaL.length&&w.colaL[0].enP?{x:w.S.rec.staff.x+.05,z:w.S.rec.z}:null];if(i===1)return[ft("g2"),w.S.est.pick];if(i===2)return[ft("g3"),t.par];if(i===3)return[ft("g4"),w.yo.mesa===t?null:t.par];if(i===4)return[ft("g5"),{x:t.x+.75,z:t.z+.62}];let e=w.pads[0];return i===5&&e?j.dinero>=e.falta?[ft("g6"),e]:[ft("gCompra",{p:ve(e.falta),n:Qo(e.id)}),w.mesas.some(n=>n.plata)?{x:t.x+.75,z:t.z+.62}:null]:e?e.id==="muda"&&j.dinero>=e.falta?[ft("gMuda"),e]:j.dinero>=e.falta?[ft("gListo",{n:Qo(e.id)}),e]:[ft("gCompra",{p:ve(e.falta),n:Qo(e.id)}),null]:["",null]}var Ti,ri;function O1(i){if(!Ti){Ti=Xd(),Oe.add(Ti);let r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d");a.strokeStyle="#ffd21f",a.lineWidth=24,a.lineCap=a.lineJoin="round",a.shadowColor="rgba(80,30,80,.5)",a.shadowBlur=8,a.beginPath(),a.moveTo(26,82),a.lineTo(64,42),a.lineTo(102,82),a.stroke(),ri=new Lt(new be(.42,.42),new ge({map:new Qe(r),transparent:!0,depthWrite:!1,toneMapped:!1})),ri.rotation.order="YXZ",ri.rotation.x=-Math.PI/2,ri.renderOrder=4,Oe.add(ri)}let[t,e]=tm();yp(w.bot&&w.bot.modo==="trae"&&w.bot.esp>38&&j.tut>=9?ft("gRegalo"):t),Ti.visible=!!e;let n=w.yo;e&&(Ti.position.set(e.x,(e instanceof nl?.55:1)+Math.abs(Math.sin(w.t*4))*.22,e.z),Ti.rotation.y=w.t*2);let s=e?er(n,e):0;if(ri.visible=s>1.3,s>1.3){let r=Math.atan2(e.x-n.x,e.z-n.z),a=.62+Math.sin(w.t*7)*.07;ri.position.set(n.x+Math.sin(r)*a,.03,n.z+Math.cos(r)*a),ri.rotation.y=r+Math.PI}}function F1(i){let t=w.bot,e=w.S;t&&(t.modo==="casa"?(t.giro(-Math.PI*.3,i),Qi(t),w.tReg-=i,t.p.cara=Math.sin(w.t*.4)>.6?2:0,Math.hypot(w.yo.x-t.x,w.yo.z-t.z)<1.1&&w.t>(t.sal||0)&&(t.sal=w.t+14,t.p.hacer("saluda",1.6),t.p.cara=2),w.tReg<=0&&j.tut>=9&&w.est==="juego"&&(t.modo="trae",t.caja=t.caja||Yd(),t.caja.scale.setScalar(.8),t.caja.position.set(0,.55,.36),t.p.raiz.add(t.caja),t.caja.visible=!0,t.p.carga=1,Kr(),t.esp=45)):t.modo==="trae"&&(t.esp-=i,t.p.cara=2,t.gx=t.x,t.gz=t.z,nr(t,"regalo","",1.5),t.giro(Math.atan2(w.yo.x-t.x,w.yo.z-t.z),i),er(t,w.yo)<.95&&w.est==="juego"?(qp(),w.est="cartel",Cp(B1)):t.esp<=0&&qp()))}var qp=()=>{let i=w.bot;i.p.carga=0,i.caja.visible=!1,w.tReg=120+Math.random()*50,i.modo="casa"},em=()=>Math.max(40,Math.round(Math.max(j.ritmo*45,Pe[j.dis[j.dis.length-1]].precio*sl[j.salon]*10)));w.sobre=em;function B1(i){w.est="juego";let t=w.yo;if(i==="x")w.doble=60;else if(i==="v")w.patines=60;else{let e=em();for(let n=0;n<16;n++)al([t.x+Math.cos(n)*.8,2.4,t.z+Math.sin(n)*.8],()=>[w.yo.x,.9,w.yo.z],Math.floor(e*(n+1)/16)-Math.floor(e*n/16),.5+n*.04)}Kr(),es(t.x,1.3,t.z,40,void 0,1.4),t.p.hacer("festeja",1.1)}var ai={};function il(){for(let s of[...w.andan||[]])s.soltar();for(let s of w.mesas)s.gl&&s.gl.removeFromParent(),s.an.removeFromParent();for(let s of w.pads)s.m.removeFromParent();w.S&&w.S.soltar(),w.andan=[],w.mesas=[],w.equipo=[],w.pads=[],w.apar=[],w.colaL=[],ha.length=ca.length=0,w.recep=null,w.llevo=0,w.t=w.t||0,w.dt=.016,w.tDeja=w.tAg=0,w.nac=1,w.tReg=95,w.recP=0;let i=w.S=new Oo(j.salon,ai);Oe.add(i.raiz);let t=i.T;Oe.background=new bt(t.fondo),Oe.fog=new ho(t.fondo,26,48);let e=(s,r)=>{let a=document.createElement("canvas");a.width=256,a.height=336;let o=a.getContext("2d"),l=o.createLinearGradient(0,0,0,336);l.addColorStop(0,["#ffe3ee","#e5dcff","#d5f3ff"][r%3]),l.addColorStop(1,["#ff9dc0","#a98bff","#7fd0f5"][r%3]),o.fillStyle="#fff",o.fillRect(0,0,256,336),o.fillStyle=l,o.fillRect(12,12,232,312),s.forEach((h,u)=>{o.save(),o.translate(128,330),o.rotate((u-1)*.34),o.drawImage(Xr(h,240),-62,-268-(u===1?22:0),124,124),o.restore()}),o.drawImage(ai.miseI,68,262,120,38);let c=new Qe(a);return c.colorSpace=ee,c};i.poster(e(["flores","francesita","corazones"],0),i.x0+.06,-1.45,Math.PI/2),i.poster(e(["ojogato","cromo","galaxia"],1),i.x0+.06,.2,Math.PI/2),i.poster(e(["leopardo","llamas","dorado"],2),i.x1-.06,-1.45,-Math.PI/2),i.poster(e(["aura","mariposas","holo"],0),i.x1-.06,.2,-Math.PI/2),w.yo=new sr(Sd(),.1,1.4,3.35),w.yo.jug=1,w.yo.r=.22,Fh("m0"),j.tut<3&&(w.mesas[0].stock=0,w.mesas[0].frascos());for(let s of j.comp)Fh(s);w.recAn=$p(),w.recAn.position.set(i.rec.x,1.35,i.rec.z);let n=w.bot=new sr(wd(),i.robot.x,i.robot.z,1.9);if(n.modo="casa",n.quieto=1,Wh(),Ks=w.yo.x,Qs=w.yo.z,Oe.add(Ai,xn.q),Ti&&Oe.add(Ti,ri),j.tut>=9)for(let s=0;s<Math.min(2,w.mesas.length);s++)qh();Ip(j)}function qh(){let i=j.tut>=9&&j.aten>=5&&j.aten-(j.vip||0)>=(Zp()?6:9)&&!w.clientas.some(e=>e.vip);i&&(j.vip=j.aten);let t=new zh(i);return w.clientas.push(t),t}function Ah(){j.salon++,j.comp=[],j.pag={},j.muda=0,w.clientas=[],il(),w.est="juego",Jr(),es(0,1.6,1,90,void 0,2),Ze()}var Fn={};addEventListener("keydown",i=>{Fn[i.key.toLowerCase()]=1});addEventListener("keyup",i=>{Fn[i.key.toLowerCase()]=0});var Xp=w.pal={x:0,y:0};function H1(i,t,e,n){let s=w.yo;if(s.salto){s.paso(n);return}if(s.mesa){if(i>.2){let a=Math.cos(ts),o=Math.sin(ts);nm(0,t*a+e*o,-t*o+e*a)}return}if(s.qui=i>.06||s.v>.5?0:(s.qui||0)+n,s.qui<.1||w.est!=="juego")return;let r=w.mesas.find(a=>!a.man&&a.cl&&a.cl.est==="sentada"&&a.stock>0&&Math.hypot(s.x-a.trab.x,s.z-a.trab.z)<.74);r&&(s.mesa=r,s.v=0,s.saltar(r.trab.x,r.trab.z,r.trab.y,Math.PI,()=>{s.sent=1,s.p.pose="banco"},.16),s.salto.r=1.5)}function nm(i,t=0,e=1){let n=w.yo,s=n.mesa,r=w.S;if(!s)return;let a=[[s.par.x,s.par.z],[s.x+.64,s.trab.z+.1],[s.x-.64,s.trab.z+.1]].filter(([c,h])=>!r.M[Math.floor((h-r.gz)/r.C)*r.nx+Math.floor((c-r.gx)/r.C)]&&!w.andan.some(u=>u!==n&&!u.sent&&Math.hypot(u.x-c,u.z-h)<.4)),o=c=>(c[0]-s.trab.x)*t+(c[1]-s.trab.z)*e;i&&a.reverse();let l=i?a[0]:a.sort((c,h)=>o(h)-o(c))[0];l&&(n.mesa=null,n.sent=0,n.qui=-.25,n.p.pose="quieta",n.saltar(l[0],l[1],0,Math.atan2(t,e),null,.1),n.salto.r=2.6)}function im(i){w.dt=i,w.t+=i;let t=w.S,e=w.yo,n=Xp.x,s=Xp.y;(Fn.arrowleft||Fn.a)&&(n-=1),(Fn.arrowright||Fn.d)&&(n+=1),(Fn.arrowup||Fn.w)&&(s-=1),(Fn.arrowdown||Fn.s)&&(s+=1);let r=Math.hypot(n,s);r>1&&(n/=r,s/=r,r=1),w.est!=="juego"&&(r=n=s=0),w.doble>0&&(w.doble-=i),w.patines>0&&(w.patines-=i);for(let d=ha.length;d--;)ha[d].t<=w.t&&ha.splice(d,1)[0].f();if(H1(r,n,s,i),r>.06&&!e.salto&&!e.sent){let d=Math.cos(ts),m=Math.sin(ts),x=n*d+s*m,g=-n*m+s*d,p=T1();e.x+=x*p*i,e.z+=g*p*i,e.giro(Math.atan2(x,g),i*1.4),e.v+=(p*r-e.v)*Math.min(1,i*14)}else e.v*=Math.exp(-i*16);e.z=Math.min(e.z,t.z1-e.r),w.nac-=i;let a=w.clientas.filter(d=>["llega","cola"].includes(d.est)).length,o=Math.min(t.cola.length,j.tut<6?1:2+Math.floor(w.mesas.length/2)+(oa("sill")?1:0));w.nac<=0&&a<o&&(j.tut===0||j.tut>=4)&&w.est!=="titulo"&&(qh(),w.nac=j.tut<6?3:Math.max(1.1,6.2/(1+w.mesas.length*.42)*(oa("cart")?.75:1)*(oa("cafe")?.9:1))*(.8+Math.random()*.4));for(let d of w.andan)d.jug||d.paso(i);U1();for(let d of[...w.clientas])d.mover(i),d.ido&&(d.soltar(),w.clientas=w.clientas.filter(m=>m!==d));w.colaL=w.colaL.filter(d=>d.est==="cola");let l=w.colaL[0],c=w.mesas.filter(d=>!d.cl&&!d.res&&!d.saliendo&&d.sucia<=0).sort((d,m)=>(m.man?2:0)+(m.stock?1:0)-(d.man?2:0)-(d.stock?1:0))[0],h=w.est==="juego"&&(Math.hypot(e.x-t.rec.staff.x,e.z-t.rec.staff.z)<.62||Math.hypot(e.x-t.rec.x,e.z-t.rec.z)<.82);l&&l.enP&&c&&(h||w.recep&&w.recep.lista)?(w.recP+=i*(h?1.5:0)+i*(w.recep&&w.recep.lista?.8*aa():0),w.recAn.visible=!0,w.recAn.material.uniforms.p.value=w.recP,w.recP>=1&&(w.recP=0,l.aMesa(c),ph(),w.recep&&w.recep.p.hacer("saluda",.9),j.tut===0&&ir(1))):(w.recAn.visible=!1,l||(w.recP=0)),w.est==="juego"&&Math.hypot(e.x-t.est.pick.x,e.z-t.est.pick.z)<.85&&w.llevo<A1()&&w.t>w.tAg&&j.tut>=1&&(w.tAg=w.t+.16,w.llevo++,w.pila(),rp(w.llevo),j.tut===1&&ir(2));for(let d of w.mesas)d.saliendo&&d.saliendo.est==="sale"&&(d.saliendo=null),d.mover(i);for(let d of w.equipo)d.mover(i);for(let d of[...w.pads])w.est==="juego"&&d.mover(i);F1(i);let u=w.mesas.find(d=>d.trabajoYo);!e.sent&&!e.salto&&(e.p.pose=e.v<.3&&u&&!w.llevo?"trabaja":"quieta"),e.sent||e.salto?e.sent&&e.giro(Math.PI,i):e.v<.3&&u?e.giro(Math.atan2(u.x-e.x,u.z-e.z),i):e.v<.3&&h&&e.giro(Math.PI/2,i);let f=w.mesas.find(d=>d.cl&&d.cl.vip&&d.cl.est==="sentada"&&!d.arr&&Math.hypot(e.x-d.x,e.z-d.z)<2.1);Ep(f&&w.est==="juego"?f:null,f&&am(f));for(let d=w.apar.length;d--;){let m=w.apar[d];m.t+=i*2.6;let x=Math.min(1,m.t),g=1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2);m.g.scale.setScalar(Math.max(.01,g)),x>=1&&w.apar.splice(d,1)}t.autosMover(i),t.viento.value=w.t,P1(i),w.medR=(w.medR||0)+i,w.medR>20&&(j.ritmo=j.ritmo*.5+(w.ganado||0)/w.medR*.5,w.ganado=0,w.medR=0)}function sm(i){for(let o of w.andan)o.pinta(i);C1(i),O1(i);let t=w.yo,e=w.est==="titulo",n=1-Math.exp(-i*5),s=t.x*.94,r=t.z-.1,a=la;e&&(s=Math.sin(w.t*.13)*1.1,r=-.2,a=la*1.12),innerWidth>innerHeight&&(r+=.1),Ks+=(s-Ks)*n,Qs+=(r-Qs)*n,w.d=w.d?w.d+(a-w.d)*n:a,Vp.set(Ks,.45,Qs),Bn.position.set(Ks+Math.sin(ts)*Math.cos(Lh)*w.d,.45+Math.sin(Lh)*w.d,Qs+Math.cos(ts)*Math.cos(Lh)*w.d),Bn.lookAt(Vp),Gh.seguir(Ks,Qs),en.render(Oe,Bn),Sp(Bn,i),Mp(w.doble,w.patines)}var Bh=0,tr=[],Ko=2;function rm(i){requestAnimationFrame(rm);let t=(i-Bh)/1e3,e=Math.min(.05,t);if(Bh=i,!(document.hidden||w.frena)){if(w.est==="mano"){Ki.paso(e),en.render(Ki.E,Ki.cam);return}if(w.est!=="pausa"&&w.est!=="carga"){let n=e*w.vel;for(;n>1e-4;){let s=Math.min(n,.034);im(s),n-=s}}if(w.est!=="carga"&&sm(e),t<.2&&tr.push(t),tr.length>150){tr.sort((s,r)=>s-r);let n=tr[75]*1e3;tr=[],n>24&&!(n>31.5&&n<35)&&Ko>1.3&&(Ko=Math.max(1.3,Ko-.3),en.setPixelRatio(Math.min(devicePixelRatio,Ko)),rl())}}}var am=i=>Math.round((i.cl.ped?ea({precio:i.cl.ped.base},i.spa):ea(i.cl.d,i.spa))*6*(w.doble>0?2:1));function Rh(i){if(!i||!i.cl||i.cl.est!=="sentada")return;let t=i.cl,e=t.ped,n=am(i);w.est="mano",w.mm=i,bh(!0),wp(e),Ki.empezar(t.d,t.p.o.piel,(s,r)=>{bh(!1),i.stock=Math.max(0,i.stock-1),i.frascos();let a=e?z1(e,r):{tipo:"justo",k:1},o=Math.round(n*a.k),l=a.tipo==="odio",c=()=>{w.est="juego",l||w.yo.p.hacer("festeja",1),i.termina(0,o,l),i.cl=null,Ze()};e?(w.ult=a,Tp(e,r,a.tipo,o,k1(t,{justo:2,encanto:2,maso:5,odio:3}[a.tipo]),c)):c()},e)}function k1(i,t){let e=i.p,n=new Ae(30,1,.1,30),s=new I,r=e.gesto;e.cara=t,e.t=1,e.gesto=0;for(let m=0;m<30;m++)e.mover(.05);e.gesto=r,e.raiz.updateMatrixWorld(!0),e.B[2].getWorldPosition(s);let a=w.yo.p.raiz.visible,o=i.gl&&i.gl.visible,l=[w.yo.p.raiz,...w.equipo.map(m=>m.p.raiz)].map(m=>[m,m.visible]),c=e.raiz.rotation.y;for(let[m]of l)m.visible=!1;xn.q.visible=!1,i.m&&Qi(i.m),i.gl&&(i.gl.visible=!1);let h=s.y+.2;n.position.set(s.x+Math.sin(c+.25)*1.75,h+.18,s.z+Math.cos(c+.25)*1.75),n.lookAt(s.x,h-.02,s.z),n.updateMatrixWorld(),Gh.seguir(s.x,s.z);let u=300,f=en.getPixelRatio();en.setViewport(0,0,u/f,u/f),en.setScissor(0,0,u/f,u/f),en.setScissorTest(!0),en.render(Oe,n);let d=document.createElement("canvas");d.width=d.height=u,d.getContext("2d").drawImage(tl,0,tl.height-u,u,u,0,0,u,u),en.setScissorTest(!1),en.setViewport(0,0,innerWidth,innerHeight),xn.q.visible=!0;for(let[m,x]of l)m.visible=x;return d.toDataURL("image/jpeg",.9)}function Ch(){ep(),gn(),w.est="juego";let i=(Date.now()-j.ult)/1e3;if(w.equipo.filter(e=>e.rol==="mani").length&&i>180&&j.ritmo>0){let e=Math.round(j.ritmo*Math.min(i,7200)*.3);e>20&&(w.est="cartel",Pp(e,()=>{kh(e),ei(),w.est="juego"}))}else j.muda&&Sh();j.ult=Date.now()}function Ph(i){w.est=i}var Np=()=>j,xM=()=>j.mej.maq;function zp(){let{son:i,mus:t,idi:e}=j;j=Hh(),Object.assign(j,{son:i,mus:t,idi:e}),w.clientas=[],il(),w.est="juego",Ze()}async function V1(){j=w.P=E1()||Hh(),Object.defineProperty(w,"P",{get:()=>j,set:i=>{j=i}}),Gr(Yp.get("l")||j.idi||navigator.language||"es"),ti.son=!!j.son,ti.mus=!!j.mus,await document.fonts.load("700 40px Fredoka").catch(()=>0),ai.miseI=await new Promise(i=>{let t=new Image;t.onload=()=>i(t),t.src=Ih("img/mise.png")}),ai.mise=new Be(ai.miseI),ai.mise.colorSpace=ee,ai.mise.anisotropy=8,ai.mise.needsUpdate=!0,await Promise.all([Md("datos/",Ih),Hp(Ih)]),Oe.environment=dd(en);for(let i of eh)i.envMapIntensity&&(i.envMapIntensity*=.72);Gh=pd(Oe,7.5,2048),Ki=w.mano=new Jo(en,Oe.environment,ai.mise),Up(w,j),il(),rl(),w.est="titulo",w.montar=il,w.paso=im,w.dibujar=()=>sm(.016),w.nace=qh,w.U=$s,w.lista=Vh,w.objetivo=tm,w.guardar=Ze,w.aprender=wh,w.mejorar=Th,w.costoM=Ji,w.MEJ=Ei,w.aMano=Rh,w.jugar=Ch,w.mudar=Ah,w.gana=kh,Lp(j.aten>0),setInterval(Ze,8e3),addEventListener("visibilitychange",()=>{Ze(),np(document.hidden),Bh=performance.now(),tr=[]}),addEventListener("pagehide",Ze),requestAnimationFrame(rm),window.__listo=1}V1().catch(i=>{console.error(i)});export{Xo as LIGAS,Ei as MEJ,Rh as aMano,wh as aprender,es as chispas,Ji as costoM,mM as default,kh as gana,Ze as guardar,Ch as jugar,z1 as juzga,Dp as ligaDe,Th as mejorar,xM as mesaMaq,Ah as mudar,Qo as nombrePad,Np as partida,Ph as poner,ea as precio,zp as reiniciar,gM as siguiente,na as xpNivel};
