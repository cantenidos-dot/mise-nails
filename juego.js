var Xd=Object.defineProperty;var qd=(i,t)=>{for(var e in t)Xd(i,e,{get:t[e],enumerable:!0})};var Yl="160";var Yd=0,Kc=1,jd=2;var Ou=1,jl=2,Un=3,oi=0,He=1,Be=2;var si=0,hs=1,Qc=2,th=3,eh=4,$d=5,Ti=100,Zd=101,Jd=102,nh=103,ih=104,Kd=200,Qd=201,tp=202,ep=203,ll=204,cl=205,np=206,ip=207,sp=208,rp=209,ap=210,op=211,lp=212,cp=213,hp=214,up=0,fp=1,dp=2,pa=3,pp=4,mp=5,gp=6,_p=7,zu=0,xp=1,vp=2,ri=0,yp=1,Mp=2,bp=3,$l=4,Sp=5,Ep=6,sh="attached",Tp="detached",Fu=300,ds=301,ps=302,hl=303,ul=304,Wa=306,ms=1e3,fn=1001,fl=1002,Ie=1003,rh=1004;var wo=1005;var en=1006,wp=1007;var Qs=1008;var ai=1009,Ap=1010,Rp=1011,Zl=1012,Bu=1013,ii=1014,On=1015,tr=1016,Hu=1017,ku=1018,Ri=1020,Cp=1021,nn=1023,Pp=1024,Ip=1025,Ci=1026,gs=1027,Lp=1028,Gu=1029,Up=1030,Vu=1031,Wu=1033,Ao=33776,Ro=33777,Co=33778,Po=33779,ah=35840,oh=35841,lh=35842,ch=35843,Xu=36196,hh=37492,uh=37496,fh=37808,dh=37809,ph=37810,mh=37811,gh=37812,_h=37813,xh=37814,vh=37815,yh=37816,Mh=37817,bh=37818,Sh=37819,Eh=37820,Th=37821,Io=36492,wh=36494,Ah=36495,Dp=36283,Rh=36284,Ch=36285,Ph=36286;var ma=2300,ga=2301,Lo=2302,Ih=2400,Lh=2401,Uh=2402;var qu=3e3,Pi=3001,Np=3200,Op=3201,Yu=0,zp=1,sn="",Qt="srgb",Bn="srgb-linear",Jl="display-p3",Xa="display-p3-linear",_a="linear",ce="srgb",xa="rec709",va="p3";var ki=7680;var Dh=519,Fp=512,Bp=513,Hp=514,ju=515,kp=516,Gp=517,Vp=518,Wp=519,dl=35044;var Nh="300 es",pl=1035,zn=2e3,ya=2001,li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uo=Math.PI/180,ml=180/Math.PI;function Fn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Fe(i,t,e){return Math.max(t,Math.min(e,i))}function Xp(i,t){return(i%t+t)%t}function Do(i,t,e){return(1-e)*i+e*t}function Oh(i){return(i&i-1)===0&&i!==0}function gl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],g=n[8],_=s[0],m=s[3],d=s[6],v=s[1],x=s[4],w=s[7],P=s[2],A=s[5],R=s[8];return r[0]=a*_+o*v+l*P,r[3]=a*m+o*x+l*A,r[6]=a*d+o*w+l*R,r[1]=c*_+h*v+u*P,r[4]=c*m+h*x+u*A,r[7]=c*d+h*w+u*R,r[2]=p*_+f*v+g*P,r[5]=p*m+f*x+g*A,r[8]=p*d+f*w+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,f=c*r-a*l,g=e*u+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=p*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(No.makeScale(t,e)),this}rotate(t){return this.premultiply(No.makeRotation(-t)),this}translate(t,e){return this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},No=new qt;function $u(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qp(){let i=Ma("canvas");return i.style.display="block",i}var zh={};function Js(i){i in zh||(zh[i]=!0,console.warn(i))}var Fh=new qt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Bh=new qt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Fr={[Bn]:{transfer:_a,primaries:xa,toReference:i=>i,fromReference:i=>i},[Qt]:{transfer:ce,primaries:xa,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Xa]:{transfer:_a,primaries:va,toReference:i=>i.applyMatrix3(Bh),fromReference:i=>i.applyMatrix3(Fh)},[Jl]:{transfer:ce,primaries:va,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Bh),fromReference:i=>i.applyMatrix3(Fh).convertLinearToSRGB()}},Yp=new Set([Bn,Xa]),ne={enabled:!0,_workingColorSpace:Bn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Yp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Fr[t].toReference,s=Fr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Fr[i].primaries},getTransfer:function(i){return i===sn?_a:Fr[i].transfer}};function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gi,ba=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Gi===void 0&&(Gi=Ma("canvas")),Gi.width=t.width,Gi.height=t.height;let n=Gi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Gi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ma("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=us(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(us(e[n]/255)*255):e[n]=us(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jp=0,Sa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Fn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zo(s[a].image)):r.push(zo(s[a]))}else r=zo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $p=0,Le=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fn,s=fn,r=en,a=Qs,o=nn,l=ai,c=i.DEFAULT_ANISOTROPY,h=sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Fn(),this.name="",this.source=new Sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Js("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Pi?Qt:sn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ms:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ms:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Js("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Qt?Pi:qu}set encoding(t){Js("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Pi?Qt:sn}};Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=Fu;Le.DEFAULT_ANISOTROPY=1;var se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,w=(f+1)/2,P=(d+1)/2,A=(h+p)/4,R=(u+_)/4,N=(g+m)/4;return x>w&&x>P?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=R/n):w>P?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=A/s,r=N/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=R/r,s=N/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(p-h)/v,this.w=Math.acos((c+f+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends li{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Js("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Pi?Qt:sn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Le(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Sa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends _l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ea=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xl=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==p||c!==f||h!==g){let m=1-o,d=l*p+c*f+h*g+u*_,v=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let P=Math.sqrt(x),A=Math.atan2(P,d*v);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}let w=o*v;if(l=l*m+p*w,c=c*m+f*w,h=h*m+g*w,u=u*m+_*w,m===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],p=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*p,t[e+1]=l*g+h*p+c*u-o*f,t[e+2]=c*g+h*f+o*p-l*u,t[e+3]=h*g-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),p=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fo.copy(this).projectOnVector(t),this.sub(Fo)}reflect(t){return this.sub(Fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fo=new I,Hh=new xn,vn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(t.matrixWorld),this.union(Br)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),Hr.subVectors(this.max,ks),Vi.subVectors(t.a,ks),Wi.subVectors(t.b,ks),Xi.subVectors(t.c,ks),Kn.subVectors(Wi,Vi),Qn.subVectors(Xi,Wi),yi.subVectors(Vi,Xi);let e=[0,-Kn.z,Kn.y,0,-Qn.z,Qn.y,0,-yi.z,yi.y,Kn.z,0,-Kn.x,Qn.z,0,-Qn.x,yi.z,0,-yi.x,-Kn.y,Kn.x,0,-Qn.y,Qn.x,0,-yi.y,yi.x,0];return!Bo(e,Vi,Wi,Xi,Hr)||(e=[1,0,0,0,1,0,0,0,1],!Bo(e,Vi,Wi,Xi,Hr))?!1:(kr.crossVectors(Kn,Qn),e=[kr.x,kr.y,kr.z],Bo(e,Vi,Wi,Xi,Hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Rn=[new I,new I,new I,new I,new I,new I,new I,new I],cn=new I,Br=new vn,Vi=new I,Wi=new I,Xi=new I,Kn=new I,Qn=new I,yi=new I,ks=new I,Hr=new I,kr=new I,Mi=new I;function Bo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Mi.fromArray(i,r);let o=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=t.dot(Mi),c=e.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Zp=new vn,Gs=new I,Ho=new I,rn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(Ho)),this.expandByPoint(Gs.copy(t.center).sub(Ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Cn=new I,ko=new I,Gr=new I,ti=new I,Go=new I,Vr=new I,Vo=new I,_s=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ko.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(ko);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Gr),o=ti.dot(this.direction),l=-ti.dot(Gr),c=ti.lengthSq(),h=Math.abs(1-a*a),u,p,f,g;if(h>0)if(u=a*l-o,p=a*o-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let _=1/h;u*=_,p*=_,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ko).addScaledVector(Gr,p),f}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);let n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,s,r){Go.subVectors(e,t),Vr.subVectors(n,t),Vo.crossVectors(Go,Vr);let a=this.direction.dot(Vo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ti.subVectors(this.origin,t);let l=o*this.direction.dot(Vr.crossVectors(ti,Vr));if(l<0)return null;let c=o*this.direction.dot(Go.cross(ti));if(c<0||l+c>a)return null;let h=-o*ti.dot(Vo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,p,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,p,f,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,p,f,g,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/qi.setFromMatrixColumn(t,0).length(),r=1/qi.setFromMatrixColumn(t,1).length(),a=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=p-_*c,e[9]=-o*l,e[2]=_-p*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,g=c*h,_=c*u;e[0]=p+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,g=c*h,_=c*u;e[0]=p-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+_,e[1]=l*u,e[5]=_*c+p,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-p*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=p-_*u}else if(t.order==="XZY"){let p=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jp,t,Kp)}lookAt(t,e,n){let s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),ei.crossVectors(n,Je),ei.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),ei.crossVectors(n,Je)),ei.normalize(),Wr.crossVectors(Je,ei),s[0]=ei.x,s[4]=Wr.x,s[8]=Je.x,s[1]=ei.y,s[5]=Wr.y,s[9]=Je.y,s[2]=ei.z,s[6]=Wr.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],g=n[2],_=n[6],m=n[10],d=n[14],v=n[3],x=n[7],w=n[11],P=n[15],A=s[0],R=s[4],N=s[8],M=s[12],T=s[1],O=s[5],X=s[9],it=s[13],U=s[2],H=s[6],q=s[10],Z=s[14],j=s[3],Y=s[7],J=s[11],et=s[15];return r[0]=a*A+o*T+l*U+c*j,r[4]=a*R+o*O+l*H+c*Y,r[8]=a*N+o*X+l*q+c*J,r[12]=a*M+o*it+l*Z+c*et,r[1]=h*A+u*T+p*U+f*j,r[5]=h*R+u*O+p*H+f*Y,r[9]=h*N+u*X+p*q+f*J,r[13]=h*M+u*it+p*Z+f*et,r[2]=g*A+_*T+m*U+d*j,r[6]=g*R+_*O+m*H+d*Y,r[10]=g*N+_*X+m*q+d*J,r[14]=g*M+_*it+m*Z+d*et,r[3]=v*A+x*T+w*U+P*j,r[7]=v*R+x*O+w*H+P*Y,r[11]=v*N+x*X+w*q+P*J,r[15]=v*M+x*it+w*Z+P*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*o*p+n*c*p+s*o*f-n*l*f)+_*(+e*l*f-e*c*p+r*a*p-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+d*(-s*o*h-e*l*u+e*o*p+s*a*u-n*a*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],_=t[13],m=t[14],d=t[15],v=u*m*c-_*p*c+_*l*f-o*m*f-u*l*d+o*p*d,x=g*p*c-h*m*c-g*l*f+a*m*f+h*l*d-a*p*d,w=h*_*c-g*u*c+g*o*f-a*_*f-h*o*d+a*u*d,P=g*u*l-h*_*l-g*o*p+a*_*p+h*o*m-a*u*m,A=e*v+n*x+s*w+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=v*R,t[1]=(_*p*r-u*m*r-_*s*f+n*m*f+u*s*d-n*p*d)*R,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*d+n*l*d)*R,t[3]=(u*l*r-o*p*r-u*s*c+n*p*c+o*s*f-n*l*f)*R,t[4]=x*R,t[5]=(h*m*r-g*p*r+g*s*f-e*m*f-h*s*d+e*p*d)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*R,t[7]=(a*p*r-h*l*r+h*s*c-e*p*c-a*s*f+e*l*f)*R,t[8]=w*R,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*d-e*u*d)*R,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*d+e*o*d)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*R,t[12]=P*R,t[13]=(h*_*s-g*u*s+g*n*p-e*_*p-h*n*m+e*u*m)*R,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*p+e*o*p)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,f=r*h,g=r*u,_=a*h,m=a*u,d=o*u,v=l*c,x=l*h,w=l*u,P=n.x,A=n.y,R=n.z;return s[0]=(1-(_+d))*P,s[1]=(f+w)*P,s[2]=(g-x)*P,s[3]=0,s[4]=(f-w)*A,s[5]=(1-(p+d))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+x)*R,s[9]=(m-v)*R,s[10]=(1-(p+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=qi.set(s[0],s[1],s[2]).length(),a=qi.set(s[4],s[5],s[6]).length(),o=qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);let c=1/r,h=1/a,u=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=zn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),f,g;if(o===zn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ya)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),p=(e+t)*c,f=(n+s)*h,g,_;if(o===zn)g=(a+r)*u,_=-2*u;else if(o===ya)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qi=new I,hn=new jt,Jp=new I(0,0,0),Kp=new I(1,1,1),ei=new I,Wr=new I,Je=new I,kh=new jt,Gh=new xn,xs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qp=0,Vh=new I,Yi=new xn,Pn=new jt,Xr=new I,Vs=new I,tm=new I,em=new xn,Wh=new I(1,0,0),Xh=new I(0,1,0),qh=new I(0,0,1),nm={type:"added"},im={type:"removed"},ye=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new xs,n=new xn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new qt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Vh.copy(t).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xr.copy(t):Xr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Vs,Xr,this.up):Pn.lookAt(Xr,Vs,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(nm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(im)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ye.DEFAULT_UP=new I(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new I,In=new I,Wo=new I,Ln=new I,ji=new I,$i=new I,Yh=new I,Xo=new I,qo=new I,Yo=new I,qr=!1,Ai=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),In.subVectors(n,e),Wo.subVectors(t,e);let a=un.dot(un),o=un.dot(In),l=un.dot(Wo),c=In.dot(In),h=In.dot(Wo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getUV(t,e,n,s,r,a,o,l){return qr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),qr=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(o,Ln.z),l)}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),In.subVectors(t,e),un.cross(In).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),In.subVectors(this.a,this.b),un.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return qr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),qr=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ji.subVectors(s,n),$i.subVectors(r,n),Xo.subVectors(t,n);let l=ji.dot(Xo),c=$i.dot(Xo);if(l<=0&&c<=0)return e.copy(n);qo.subVectors(t,s);let h=ji.dot(qo),u=$i.dot(qo);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ji,a);Yo.subVectors(t,r);let f=ji.dot(Yo),g=$i.dot(Yo);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector($i,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Yh.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Yh,o);let d=1/(m+_+p);return a=_*d,o=p*d,e.copy(n).addScaledVector(ji,a).addScaledVector($i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function jo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Xp(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jo(a,r,t+1/3),this.g=jo(a,r,t),this.b=jo(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qt){let n=Zu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=Oo(t.r),this.g=Oo(t.g),this.b=Oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qt){return ne.fromWorkingColorSpace(ze.copy(this),t),Math.round(Fe(ze.r*255,0,255))*65536+Math.round(Fe(ze.g*255,0,255))*256+Math.round(Fe(ze.b*255,0,255))}getHexString(t=Qt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(ze.copy(this),e);let n=ze.r,s=ze.g,r=ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Qt){ne.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,s=ze.b;return t!==Qt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(Yr);let n=Do(ni.h,Yr.h,e),s=Do(ni.s,Yr.s,e),r=Do(ni.l,Yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new mt;mt.NAMES=Zu;var sm=0,kn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=hs,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ll&&(n.blendSrc=this.blendSrc),this.blendDst!==cl&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_e=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ve=new I,jr=new bt,Ht=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jr.fromBufferAttribute(this,e),jr.applyMatrix3(t),this.setXY(e,jr.x,jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dl&&(t.usage=this.usage),t}};var Ta=class extends Ht{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wa=class extends Ht{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Ht{constructor(t,e,n){super(new Float32Array(t),e,n)}};var rm=0,tn=new jt,$o=new ye,Zi=new I,Ke=new vn,Ws=new vn,Ae=new I,re=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($u(t)?wa:Ta)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return $o.lookAt(t),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Kt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Ke.min,Ws.min),Ke.expandByPoint(Ae),Ae.addVectors(Ke.max,Ws.max),Ke.expandByPoint(Ae)):(Ke.expandByPoint(Ws.min),Ke.expandByPoint(Ws.max))}Ke.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ae.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(t,c),Ae.add(Zi)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let T=0;T<o;T++)c[T]=new I,h[T]=new I;let u=new I,p=new I,f=new I,g=new bt,_=new bt,m=new bt,d=new I,v=new I;function x(T,O,X){u.fromArray(s,T*3),p.fromArray(s,O*3),f.fromArray(s,X*3),g.fromArray(a,T*2),_.fromArray(a,O*2),m.fromArray(a,X*2),p.sub(u),f.sub(u),_.sub(g),m.sub(g);let it=1/(_.x*m.y-m.x*_.y);isFinite(it)&&(d.copy(p).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar(it),v.copy(f).multiplyScalar(_.x).addScaledVector(p,-m.x).multiplyScalar(it),c[T].add(d),c[O].add(d),c[X].add(d),h[T].add(v),h[O].add(v),h[X].add(v))}let w=this.groups;w.length===0&&(w=[{start:0,count:n.length}]);for(let T=0,O=w.length;T<O;++T){let X=w[T],it=X.start,U=X.count;for(let H=it,q=it+U;H<q;H+=3)x(n[H+0],n[H+1],n[H+2])}let P=new I,A=new I,R=new I,N=new I;function M(T){R.fromArray(r,T*3),N.copy(R);let O=c[T];P.copy(O),P.sub(R.multiplyScalar(R.dot(O))).normalize(),A.crossVectors(N,O);let it=A.dot(h[T])<0?-1:1;l[T*4]=P.x,l[T*4+1]=P.y,l[T*4+2]=P.z,l[T*4+3]=it}for(let T=0,O=w.length;T<O;++T){let X=w[T],it=X.start,U=X.count;for(let H=it,q=it+U;H<q;H+=3)M(n[H+0]),M(n[H+1]),M(n[H+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),_=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let d=0;d<h;d++)p[g++]=c[f++]}return new Ht(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new jt,bi=new _s,$r=new rn,$h=new I,Ji=new I,Ki=new I,Qi=new I,Zo=new I,Zr=new I,Jr=new bt,Kr=new bt,Qr=new bt,Zh=new I,Jh=new I,Kh=new I,ta=new I,ea=new I,Bt=class extends ye{constructor(t=new re,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Zr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Zo.fromBufferAttribute(u,t),a?Zr.addScaledVector(Zo,h):Zr.addScaledVector(Zo.sub(e),h))}e.add(Zr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!($r.containsPoint(bi.origin)===!1&&(bi.intersectSphere($r,$h)===null||bi.origin.distanceToSquared($h)>(t.far-t.near)**2))&&(jh.copy(r).invert(),bi.copy(t.ray).applyMatrix4(jh),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let m=p[g],d=a[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=v,P=x;w<P;w+=3){let A=o.getX(w),R=o.getX(w+1),N=o.getX(w+2);s=na(this,d,t,n,c,h,u,A,R,N),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,d=_;m<d;m+=3){let v=o.getX(m),x=o.getX(m+1),w=o.getX(m+2);s=na(this,a,t,n,c,h,u,v,x,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let m=p[g],d=a[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=v,P=x;w<P;w+=3){let A=w,R=w+1,N=w+2;s=na(this,d,t,n,c,h,u,A,R,N),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,d=_;m<d;m+=3){let v=m,x=m+1,w=m+2;s=na(this,a,t,n,c,h,u,v,x,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function am(i,t,e,n,s,r,a,o){let l;if(t.side===He?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===oi,o),l===null)return null;ea.copy(o),ea.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ea);return c<e.near||c>e.far?null:{distance:c,point:ea.clone(),object:i}}function na(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ji),i.getVertexPosition(l,Ki),i.getVertexPosition(c,Qi);let h=am(i,t,e,n,Ji,Ki,Qi,ta);if(h){s&&(Jr.fromBufferAttribute(s,o),Kr.fromBufferAttribute(s,l),Qr.fromBufferAttribute(s,c),h.uv=Ai.getInterpolation(ta,Ji,Ki,Qi,Jr,Kr,Qr,new bt)),r&&(Jr.fromBufferAttribute(r,o),Kr.fromBufferAttribute(r,l),Qr.fromBufferAttribute(r,c),h.uv1=Ai.getInterpolation(ta,Ji,Ki,Qi,Jr,Kr,Qr,new bt),h.uv2=h.uv1),a&&(Zh.fromBufferAttribute(a,o),Jh.fromBufferAttribute(a,l),Kh.fromBufferAttribute(a,c),h.normal=Ai.getInterpolation(ta,Ji,Ki,Qi,Zh,Jh,Kh,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};Ai.getNormal(Ji,Ki,Qi,u.normal),h.face=u}return h}var Gn=class i extends re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function g(_,m,d,v,x,w,P,A,R,N,M){let T=w/R,O=P/N,X=w/2,it=P/2,U=A/2,H=R+1,q=N+1,Z=0,j=0,Y=new I;for(let J=0;J<q;J++){let et=J*O-it;for(let ft=0;ft<H;ft++){let C=ft*T-X;Y[_]=C*v,Y[m]=et*x,Y[d]=U,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[d]=A>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(ft/R),u.push(1-J/N),Z+=1}}for(let J=0;J<N;J++)for(let et=0;et<R;et++){let ft=p+et+H*J,C=p+et+H*(J+1),z=p+(et+1)+H*(J+1),nt=p+(et+1)+H*J;l.push(ft,C,nt),l.push(C,z,nt),j+=6}o.addGroup(f,j,M),f+=j,p+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function om(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ju(i){return i.getRenderTarget()===null?i.outputColorSpace:ne.workingColorSpace}var lm={clone:vs,merge:We},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Aa=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Re=class extends Aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ml*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Uo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ts=-90,es=1,vl=class extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(ts,es,t,e);s.layers=this.layers,this.add(s);let r=new Re(ts,es,t,e);r.layers=this.layers,this.add(r);let a=new Re(ts,es,t,e);a.layers=this.layers,this.add(a);let o=new Re(ts,es,t,e);o.layers=this.layers,this.add(o);let l=new Re(ts,es,t,e);l.layers=this.layers,this.add(l);let c=new Re(ts,es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ra=class extends Le{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ds,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yl=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Js("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Pi?Qt:sn),this.texture=new Ra(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:en}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:si});r.uniforms.tEquirect.value=e;let a=new Bt(s,r),o=e.minFilter;return e.minFilter===Qs&&(e.minFilter=en),new vl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Jo=new I,um=new I,fm=new qt,Dn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jo.subVectors(n,e).cross(um.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Jo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fm.getNormalMatrix(t),s=this.coplanarPoint(Jo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Si=new rn,ia=new I,nr=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],f=s[8],g=s[9],_=s[10],m=s[11],d=s[12],v=s[13],x=s[14],w=s[15];if(n[0].setComponents(l-r,p-c,m-f,w-d).normalize(),n[1].setComponents(l+r,p+c,m+f,w+d).normalize(),n[2].setComponents(l+a,p+h,m+g,w+v).normalize(),n[3].setComponents(l-a,p-h,m-g,w-v).normalize(),n[4].setComponents(l-o,p-u,m-_,w-x).normalize(),e===zn)n[5].setComponents(l+o,p+u,m+_,w+x).normalize();else if(e===ya)n[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ku(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function dm(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,p=c.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,p),c.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let p=h.array,f=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),f.count===-1&&g.length===0&&i.bufferSubData(u,0,p),g.length!==0){for(let _=0,m=g.length;_<m;_++){let d=g[_];e?i.bufferSubData(u,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count):i.bufferSubData(u,d.start*p.BYTES_PER_ELEMENT,p.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(u,f.offset*p.BYTES_PER_ELEMENT,p,f.offset,f.count):i.bufferSubData(u,f.offset*p.BYTES_PER_ELEMENT,p.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let p=n.get(c);(!p||p.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var Ce=class i extends re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,f=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let v=d*p-a;for(let x=0;x<c;x++){let w=x*u-r;g.push(w,-v,0),_.push(0,0,1),m.push(x/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let x=v+c*d,w=v+c*(d+1),P=v+1+c*(d+1),A=v+1+c*d;f.push(x,w,A),f.push(w,P,A)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,Fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`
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
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#endif`,d0=`struct PhysicalMaterial {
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
}`,p0=`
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,y0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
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
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R0=`#ifdef USE_MORPHNORMALS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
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
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K0=`float getShadowMask() {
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
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Fg=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:_m,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:ym,aomap_pars_fragment:Mm,batching_pars_vertex:bm,batching_vertex:Sm,begin_vertex:Em,beginnormal_vertex:Tm,bsdfs:wm,iridescence_fragment:Am,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Lm,color_fragment:Um,color_pars_fragment:Dm,color_pars_vertex:Nm,color_vertex:Om,common:zm,cube_uv_reflection_fragment:Fm,defaultnormal_vertex:Bm,displacementmap_pars_vertex:Hm,displacementmap_vertex:km,emissivemap_fragment:Gm,emissivemap_pars_fragment:Vm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:qm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:jm,envmap_pars_vertex:$m,envmap_physical_pars_fragment:o0,envmap_vertex:Zm,fog_vertex:Jm,fog_pars_vertex:Km,fog_fragment:Qm,fog_pars_fragment:t0,gradientmap_pars_fragment:e0,lightmap_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:a0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:f0,lights_physical_pars_fragment:d0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:y0,map_fragment:M0,map_pars_fragment:b0,map_particle_fragment:S0,map_particle_pars_fragment:E0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:w0,morphcolor_vertex:A0,morphnormal_vertex:R0,morphtarget_pars_vertex:C0,morphtarget_vertex:P0,normal_fragment_begin:I0,normal_fragment_maps:L0,normal_pars_fragment:U0,normal_pars_vertex:D0,normal_vertex:N0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:H0,opaque_fragment:k0,packing:G0,premultiplied_alpha_fragment:V0,project_vertex:W0,dithering_fragment:X0,dithering_pars_fragment:q0,roughnessmap_fragment:Y0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:Z0,shadowmap_vertex:J0,shadowmask_pars_fragment:K0,skinbase_vertex:Q0,skinning_pars_vertex:tg,skinning_vertex:eg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:ag,transmission_fragment:og,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:hg,uv_vertex:ug,worldpos_vertex:fg,background_vert:dg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:_g,cube_frag:xg,depth_vert:vg,depth_frag:yg,distanceRGBA_vert:Mg,distanceRGBA_frag:bg,equirect_vert:Sg,equirect_frag:Eg,linedashed_vert:Tg,linedashed_frag:wg,meshbasic_vert:Ag,meshbasic_frag:Rg,meshlambert_vert:Cg,meshlambert_frag:Pg,meshmatcap_vert:Ig,meshmatcap_frag:Lg,meshnormal_vert:Ug,meshnormal_frag:Dg,meshphong_vert:Ng,meshphong_frag:Og,meshphysical_vert:zg,meshphysical_frag:Fg,meshtoon_vert:Bg,meshtoon_frag:Hg,points_vert:kg,points_frag:Gg,shadow_vert:Vg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:qg},ot={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},_n={basic:{uniforms:We([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:We([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new mt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:We([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:We([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:We([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new mt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:We([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:We([ot.points,ot.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:We([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:We([ot.common,ot.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:We([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:We([ot.sprite,ot.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:We([ot.common,ot.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:We([ot.lights,ot.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};_n.physical={uniforms:We([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var sa={r:0,b:0,g:0};function Yg(i,t,e,n,s,r,a){let o=new mt(0),l=r===!0?0:1,c,h,u=null,p=0,f=null;function g(m,d){let v=!1,x=d.isScene===!0?d.background:null;x&&x.isTexture&&(x=(d.backgroundBlurriness>0?e:t).get(x)),x===null?_(o,l):x&&x.isColor&&(_(x,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Wa)?(h===void 0&&(h=new Bt(new Gn(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:vs(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=ne.getTransfer(x.colorSpace)!==ce,(u!==x||p!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,p=x.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Bt(new Ce(2,2),new Ye({name:"BackgroundMaterial",uniforms:vs(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=ne.getTransfer(x.colorSpace)!==ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||p!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,p=x.version,f=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,d){m.getRGB(sa,Ju(i)),n.buffers.color.setClear(sa.r,sa.g,sa.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(m,d=1){o.set(m),l=d,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(o,l)},render:g}}function jg(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(U,H,q,Z,j){let Y=!1;if(a){let J=_(Z,q,H);c!==J&&(c=J,f(c.object)),Y=d(U,Z,q,j),Y&&v(U,Z,q,j)}else{let J=H.wireframe===!0;(c.geometry!==Z.id||c.program!==q.id||c.wireframe!==J)&&(c.geometry=Z.id,c.program=q.id,c.wireframe=J,Y=!0)}j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,N(U,H,q,Z),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function p(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function _(U,H,q){let Z=q.wireframe===!0,j=o[U.id];j===void 0&&(j={},o[U.id]=j);let Y=j[H.id];Y===void 0&&(Y={},j[H.id]=Y);let J=Y[Z];return J===void 0&&(J=m(p()),Y[Z]=J),J}function m(U){let H=[],q=[],Z=[];for(let j=0;j<s;j++)H[j]=0,q[j]=0,Z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:q,attributeDivisors:Z,object:U,attributes:{},index:null}}function d(U,H,q,Z){let j=c.attributes,Y=H.attributes,J=0,et=q.getAttributes();for(let ft in et)if(et[ft].location>=0){let z=j[ft],nt=Y[ft];if(nt===void 0&&(ft==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),ft==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),z===void 0||z.attribute!==nt||nt&&z.data!==nt.data)return!0;J++}return c.attributesNum!==J||c.index!==Z}function v(U,H,q,Z){let j={},Y=H.attributes,J=0,et=q.getAttributes();for(let ft in et)if(et[ft].location>=0){let z=Y[ft];z===void 0&&(ft==="instanceMatrix"&&U.instanceMatrix&&(z=U.instanceMatrix),ft==="instanceColor"&&U.instanceColor&&(z=U.instanceColor));let nt={};nt.attribute=z,z&&z.data&&(nt.data=z.data),j[ft]=nt,J++}c.attributes=j,c.attributesNum=J,c.index=Z}function x(){let U=c.newAttributes;for(let H=0,q=U.length;H<q;H++)U[H]=0}function w(U){P(U,0)}function P(U,H){let q=c.newAttributes,Z=c.enabledAttributes,j=c.attributeDivisors;q[U]=1,Z[U]===0&&(i.enableVertexAttribArray(U),Z[U]=1),j[U]!==H&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,H),j[U]=H)}function A(){let U=c.newAttributes,H=c.enabledAttributes;for(let q=0,Z=H.length;q<Z;q++)H[q]!==U[q]&&(i.disableVertexAttribArray(q),H[q]=0)}function R(U,H,q,Z,j,Y,J){J===!0?i.vertexAttribIPointer(U,H,q,j,Y):i.vertexAttribPointer(U,H,q,Z,j,Y)}function N(U,H,q,Z){if(n.isWebGL2===!1&&(U.isInstancedMesh||Z.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let j=Z.attributes,Y=q.getAttributes(),J=H.defaultAttributeValues;for(let et in Y){let ft=Y[et];if(ft.location>=0){let C=j[et];if(C===void 0&&(et==="instanceMatrix"&&U.instanceMatrix&&(C=U.instanceMatrix),et==="instanceColor"&&U.instanceColor&&(C=U.instanceColor)),C!==void 0){let z=C.normalized,nt=C.itemSize,ut=e.get(C);if(ut===void 0)continue;let st=ut.buffer,vt=ut.type,Tt=ut.bytesPerElement,yt=n.isWebGL2===!0&&(vt===i.INT||vt===i.UNSIGNED_INT||C.gpuType===Bu);if(C.isInterleavedBufferAttribute){let wt=C.data,F=wt.stride,Ee=C.offset;if(wt.isInstancedInterleavedBuffer){for(let St=0;St<ft.locationSize;St++)P(ft.location+St,wt.meshPerAttribute);U.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let St=0;St<ft.locationSize;St++)w(ft.location+St);i.bindBuffer(i.ARRAY_BUFFER,st);for(let St=0;St<ft.locationSize;St++)R(ft.location+St,nt/ft.locationSize,vt,z,F*Tt,(Ee+nt/ft.locationSize*St)*Tt,yt)}else{if(C.isInstancedBufferAttribute){for(let wt=0;wt<ft.locationSize;wt++)P(ft.location+wt,C.meshPerAttribute);U.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let wt=0;wt<ft.locationSize;wt++)w(ft.location+wt);i.bindBuffer(i.ARRAY_BUFFER,st);for(let wt=0;wt<ft.locationSize;wt++)R(ft.location+wt,nt/ft.locationSize,vt,z,nt*Tt,nt/ft.locationSize*wt*Tt,yt)}}else if(J!==void 0){let z=J[et];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(ft.location,z);break;case 3:i.vertexAttrib3fv(ft.location,z);break;case 4:i.vertexAttrib4fv(ft.location,z);break;default:i.vertexAttrib1fv(ft.location,z)}}}}A()}function M(){X();for(let U in o){let H=o[U];for(let q in H){let Z=H[q];for(let j in Z)g(Z[j].object),delete Z[j];delete H[q]}delete o[U]}}function T(U){if(o[U.id]===void 0)return;let H=o[U.id];for(let q in H){let Z=H[q];for(let j in Z)g(Z[j].object),delete Z[j];delete H[q]}delete o[U.id]}function O(U){for(let H in o){let q=o[H];if(q[U.id]===void 0)continue;let Z=q[U.id];for(let j in Z)g(Z[j].object),delete Z[j];delete q[U.id]}}function X(){it(),h=!0,c!==l&&(c=l,f(c.object))}function it(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:X,resetDefaultState:it,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:O,initAttributes:x,enableAttribute:w,disableUnusedAttributes:A}}function $g(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,p){if(p===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,p),e.update(u,r,p)}function c(h,u,p){if(p===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<p;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,p);let g=0;for(let _=0;_<p;_++)g+=u[_];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Zg(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=p>0,w=a||t.has("OES_texture_float"),P=x&&w,A=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:w,floatVertexTextures:P,maxSamples:A}}function Jg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Dn,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,x=v*4,w=d.clippingState||null;l.value=w,w=h(g,p,x,f);for(let P=0;P!==x;++P)w[P]=e[P];d.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let d=f+_*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,w=f;x!==_;++x,w+=4)a.copy(u[x]).applyMatrix4(v,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Kg(i){let t=new WeakMap;function e(a,o){return o===hl?a.mapping=ds:o===ul&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===hl||o===ul)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new yl(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ca=class extends Aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ls=4,Qh=[.125,.215,.35,.446,.526,.582],wi=20,Ko=new Ca,tu=new mt,Qo=null,tl=0,el=0,Ei=(1+Math.sqrt(5))/2,ns=1/Ei,eu=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Ei,ns),new I(0,Ei,-ns),new I(ns,0,Ei),new I(-ns,0,Ei),new I(Ei,ns,0),new I(-Ei,ns,0)],ys=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Qo=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qo,tl,el),t.scissorTest=!1,ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qo=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:tr,format:nn,colorSpace:Bn,depthBuffer:!1},s=nu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qg(r)),this._blurMaterial=t_(r,t,e)}return s}_compileMaterial(t){let e=new Bt(this._lodPlanes[0],t);this._renderer.compile(e,Ko)}_sceneToCubeUV(t,e,n,s){let o=new Re(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(tu),h.toneMapping=ri,h.autoClear=!1;let f=new _e({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new Bt(new Gn,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(tu),_=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):v===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let x=this._cubeSize;ra(s,v*x,d>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ds||t.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=iu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Bt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ra(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ko)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=eu[(s-1)%eu.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Bt(this._lodPlanes[s],c),p=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*wi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):wi;m>wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);let d=[],v=0;for(let R=0;R<wi;++R){let N=R/_,M=Math.exp(-N*N/2);d.push(M),R===0?v+=M:R<m&&(v+=2*M)}for(let R=0;R<d.length;R++)d[R]=d[R]/v;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:x}=this;p.dTheta.value=g,p.mipInt.value=x-n;let w=this._sizeLods[s],P=3*w*(s>x-ls?s-x+ls:0),A=4*(this._cubeSize-w);ra(e,P,A,3*w,2*w),l.setRenderTarget(e),l.render(u,Ko)}};function Qg(i){let t=[],e=[],n=[],s=i,r=i-ls+1+Qh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ls?l=Qh[a-i+ls-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,d=1,v=new Float32Array(_*g*f),x=new Float32Array(m*g*f),w=new Float32Array(d*g*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,N=A>2?0:-1,M=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];v.set(M,_*g*A),x.set(p,m*g*A);let T=[A,A,A,A,A,A];w.set(T,d*g*A)}let P=new re;P.setAttribute("position",new Ht(v,_)),P.setAttribute("uv",new Ht(x,m)),P.setAttribute("faceIndex",new Ht(w,d)),t.push(P),s>ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nu(i,t,e){let n=new Hn(i,t,e);return n.texture.mapping=Wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ra(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function t_(i,t,e){let n=new Float32Array(wi),s=new I(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function iu(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function su(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Kl(){return`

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
	`}function e_(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===hl||l===ul,h=l===ds||l===ps;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new ys(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new ys(i));let p=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,p),o.addEventListener("dispose",r),p.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function n_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function i_(i,t,e,n){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let _=p.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}p.removeEventListener("dispose",a),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,d=_.length;m<d;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){let p=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let v=f.array;_=f.version;for(let x=0,w=v.length;x<w;x+=3){let P=v[x+0],A=v[x+1],R=v[x+2];p.push(P,A,A,R,R,P)}}else if(g!==void 0){let v=g.array;_=g.version;for(let x=0,w=v.length/3-1;x<w;x+=3){let P=x+0,A=x+1,R=x+2;p.push(P,A,A,R,R,P)}}else return;let m=new($u(p)?wa:Ta)(p,1);m.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let p=r.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function s_(i,t,e,n){let s=n.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,g){i.drawElements(r,g,o,f*l),e.update(g,r,1)}function u(f,g,_){if(_===0)return;let m,d;if(s)m=i,d="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,g,o,f*l,_),e.update(g,r,_)}function p(f,g,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<_;d++)this.render(f[d]/l,g[d]);else{m.multiDrawElementsWEBGL(r,g,0,o,f,0,_);let d=0;for(let v=0;v<_;v++)d+=g[v];e.update(d,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=p}function r_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function a_(i,t){return i[0]-t[0]}function o_(i,t){return Math.abs(t[1])-Math.abs(i[1])}function l_(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new se,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let p=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==g){let U=function(){X.dispose(),r.delete(h),h.removeEventListener("dispose",U)};_!==void 0&&_.texture.dispose();let v=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],N=0;v===!0&&(N=1),x===!0&&(N=2),w===!0&&(N=3);let M=h.attributes.position.count*N,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let O=new Float32Array(M*T*4*g),X=new Ea(O,M,T,g);X.type=On,X.needsUpdate=!0;let it=N*4;for(let H=0;H<g;H++){let q=P[H],Z=A[H],j=R[H],Y=M*T*4*H;for(let J=0;J<q.count;J++){let et=J*it;v===!0&&(a.fromBufferAttribute(q,J),O[Y+et+0]=a.x,O[Y+et+1]=a.y,O[Y+et+2]=a.z,O[Y+et+3]=0),x===!0&&(a.fromBufferAttribute(Z,J),O[Y+et+4]=a.x,O[Y+et+5]=a.y,O[Y+et+6]=a.z,O[Y+et+7]=0),w===!0&&(a.fromBufferAttribute(j,J),O[Y+et+8]=a.x,O[Y+et+9]=a.y,O[Y+et+10]=a.z,O[Y+et+11]=j.itemSize===4?a.w:1)}}_={count:g,texture:X,size:new bt(M,T)},r.set(h,_),h.addEventListener("dispose",U)}let m=0;for(let v=0;v<p.length;v++)m+=p[v];let d=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",p),u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let f=p===void 0?0:p.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<f;x++){let w=g[x];w[0]=x,w[1]=p[x]}g.sort(o_);for(let x=0;x<8;x++)x<f&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(a_);let _=h.morphAttributes.position,m=h.morphAttributes.normal,d=0;for(let x=0;x<8;x++){let w=o[x],P=w[0],A=w[1];P!==Number.MAX_SAFE_INTEGER&&A?(_&&h.getAttribute("morphTarget"+x)!==_[P]&&h.setAttribute("morphTarget"+x,_[P]),m&&h.getAttribute("morphNormal"+x)!==m[P]&&h.setAttribute("morphNormal"+x,m[P]),s[x]=A,d+=A):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let v=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function c_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Pa=class extends Le{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:Ci,h!==Ci&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ci&&(n=ii),n===void 0&&h===gs&&(n=Ri),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ie,this.minFilter=l!==void 0?l:Ie,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qu=new Le,tf=new Pa(1,1);tf.compareFunction=ju;var ef=new Ea,nf=new xl,sf=new Ra,ru=[],au=[],ou=new Float32Array(16),lu=new Float32Array(9),cu=new Float32Array(4);function ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ru[s];if(r===void 0&&(r=new Float32Array(s),ru[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qa(i,t){let e=au[t];e===void 0&&(e=new Int32Array(t),au[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function h_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function p_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;cu.set(n),i.uniformMatrix2fv(this.addr,!1,cu),be(e,n)}}function m_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;lu.set(n),i.uniformMatrix3fv(this.addr,!1,lu),be(e,n)}}function g_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;ou.set(n),i.uniformMatrix4fv(this.addr,!1,ou),be(e,n)}}function __(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function M_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function T_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?tf:Qu;e.setTexture2D(t||r,s)}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nf,s)}function A_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sf,s)}function R_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ef,s)}function C_(i){switch(i){case 5126:return h_;case 35664:return u_;case 35665:return f_;case 35666:return d_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return __;case 35667:case 35671:return x_;case 35668:case 35672:return v_;case 35669:case 35673:return y_;case 5125:return M_;case 36294:return b_;case 36295:return S_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return R_}}function P_(i,t){i.uniform1fv(this.addr,t)}function I_(i,t){let e=ws(t,this.size,2);i.uniform2fv(this.addr,e)}function L_(i,t){let e=ws(t,this.size,3);i.uniform3fv(this.addr,e)}function U_(i,t){let e=ws(t,this.size,4);i.uniform4fv(this.addr,e)}function D_(i,t){let e=ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N_(i,t){let e=ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function O_(i,t){let e=ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function z_(i,t){i.uniform1iv(this.addr,t)}function F_(i,t){i.uniform2iv(this.addr,t)}function B_(i,t){i.uniform3iv(this.addr,t)}function H_(i,t){i.uniform4iv(this.addr,t)}function k_(i,t){i.uniform1uiv(this.addr,t)}function G_(i,t){i.uniform2uiv(this.addr,t)}function V_(i,t){i.uniform3uiv(this.addr,t)}function W_(i,t){i.uniform4uiv(this.addr,t)}function X_(i,t,e){let n=this.cache,s=t.length,r=qa(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Qu,r[a])}function q_(i,t,e){let n=this.cache,s=t.length,r=qa(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||nf,r[a])}function Y_(i,t,e){let n=this.cache,s=t.length,r=qa(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||sf,r[a])}function j_(i,t,e){let n=this.cache,s=t.length,r=qa(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ef,r[a])}function $_(i){switch(i){case 5126:return P_;case 35664:return I_;case 35665:return L_;case 35666:return U_;case 35674:return D_;case 35675:return N_;case 35676:return O_;case 5124:case 35670:return z_;case 35667:case 35671:return F_;case 35668:case 35672:return B_;case 35669:case 35673:return H_;case 5125:return k_;case 36294:return G_;case 36295:return V_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return j_}}var Ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C_(e.type)}},bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$_(e.type)}},Sl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},nl=/(\w+)(\])?(\[|\.)?/g;function hu(i,t){i.seq.push(t),i.map[t.id]=t}function Z_(i,t,e){let n=i.name,s=n.length;for(nl.lastIndex=0;;){let r=nl.exec(n),a=nl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hu(e,c===void 0?new Ml(o,i,t):new bl(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Sl(o),hu(e,u)),e=u}}}var fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Z_(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function uu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var J_=37297,K_=0;function Q_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function tx(i){let t=ne.getPrimaries(ne.workingColorSpace),e=ne.getPrimaries(i),n;switch(t===e?n="":t===va&&e===xa?n="LinearDisplayP3ToLinearSRGB":t===xa&&e===va&&(n="LinearSRGBToLinearDisplayP3"),i){case Bn:case Xa:return[n,"LinearTransferOETF"];case Qt:case Jl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Q_(i.getShaderSource(t),a)}else return s}function ex(i,t){let e=tx(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function nx(i,t){let e;switch(t){case yp:e="Linear";break;case Mp:e="Reinhard";break;case bp:e="OptimizedCineon";break;case $l:e="ACESFilmic";break;case Ep:e="AgX";break;case Sp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ix(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(cs).join(`
`)}function sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(cs).join(`
`)}function rx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ax(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function cs(i){return i!==""}function du(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(i){return i.replace(ox,cx)}var lx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function cx(i,t){let e=Gt[t];if(e===void 0){let n=lx.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return El(e)}var hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(i){return i.replace(hx,ux)}function ux(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gu(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ou?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===jl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function dx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case ps:t="ENVMAP_TYPE_CUBE";break;case Wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function px(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ps:t="ENVMAP_MODE_REFRACTION";break}return t}function mx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zu:t="ENVMAP_BLENDING_MULTIPLY";break;case xp:t="ENVMAP_BLENDING_MIX";break;case vp:t="ENVMAP_BLENDING_ADD";break}return t}function gx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function _x(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=fx(e),c=dx(e),h=px(e),u=mx(e),p=gx(e),f=e.isWebGL2?"":ix(e),g=sx(e),_=rx(r),m=s.createProgram(),d,v,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(cs).join(`
`),d.length>0&&(d+=`
`),v=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(cs).join(`
`),v.length>0&&(v+=`
`)):(d=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),v=[f,gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Gt.tonemapping_pars_fragment:"",e.toneMapping!==ri?nx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,ex("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cs).join(`
`)),a=El(a),a=du(a,e),a=pu(a,e),o=El(o),o=du(o,e),o=pu(o,e),a=mu(a),o=mu(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let w=x+d+a,P=x+v+o,A=uu(s,s.VERTEX_SHADER,w),R=uu(s,s.FRAGMENT_SHADER,P);s.attachShader(m,A),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function N(X){if(i.debug.checkShaderErrors){let it=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(A).trim(),H=s.getShaderInfoLog(R).trim(),q=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,R);else{let j=fu(s,A,"vertex"),Y=fu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+it+`
`+j+`
`+Y)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(U===""||H==="")&&(Z=!1);Z&&(X.diagnostics={runnable:q,programLog:it,vertexShader:{log:U,prefix:d},fragmentShader:{log:H,prefix:v}})}s.deleteShader(A),s.deleteShader(R),M=new fs(s,m),T=ax(s,m)}let M;this.getUniforms=function(){return M===void 0&&N(this),M};let T;this.getAttributes=function(){return T===void 0&&N(this),T};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(m,J_)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=R,this}var xx=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wl(t),e.set(t,n)),n}},wl=class{constructor(t){this.id=xx++,this.code=t,this.usedTimes=0}};function vx(i,t,e,n,s,r,a){let o=new er,l=new Tl,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function m(M,T,O,X,it){let U=X.fog,H=it.geometry,q=M.isMeshStandardMaterial?X.environment:null,Z=(M.isMeshStandardMaterial?e:t).get(M.envMap||q),j=Z&&Z.mapping===Wa?Z.image.height:null,Y=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let J=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,et=J!==void 0?J.length:0,ft=0;H.morphAttributes.position!==void 0&&(ft=1),H.morphAttributes.normal!==void 0&&(ft=2),H.morphAttributes.color!==void 0&&(ft=3);let C,z,nt,ut;if(Y){let ke=_n[Y];C=ke.vertexShader,z=ke.fragmentShader}else C=M.vertexShader,z=M.fragmentShader,l.update(M),nt=l.getVertexShaderID(M),ut=l.getFragmentShaderID(M);let st=i.getRenderTarget(),vt=it.isInstancedMesh===!0,Tt=it.isBatchedMesh===!0,yt=!!M.map,wt=!!M.matcap,F=!!Z,Ee=!!M.aoMap,St=!!M.lightMap,It=!!M.bumpMap,xt=!!M.normalMap,Zt=!!M.displacementMap,Ut=!!M.emissiveMap,E=!!M.metalnessMap,y=!!M.roughnessMap,B=M.anisotropy>0,K=M.clearcoat>0,$=M.iridescence>0,tt=M.sheen>0,_t=M.transmission>0,lt=B&&!!M.anisotropyMap,pt=K&&!!M.clearcoatMap,At=K&&!!M.clearcoatNormalMap,zt=K&&!!M.clearcoatRoughnessMap,Q=$&&!!M.iridescenceMap,ee=$&&!!M.iridescenceThicknessMap,Yt=tt&&!!M.sheenColorMap,Nt=tt&&!!M.sheenRoughnessMap,Et=!!M.specularMap,gt=!!M.specularColorMap,kt=!!M.specularIntensityMap,te=_t&&!!M.transmissionMap,pe=_t&&!!M.thicknessMap,Wt=!!M.gradientMap,at=!!M.alphaMap,L=M.alphaTest>0,ct=!!M.alphaHash,ht=!!M.extensions,Lt=!!H.attributes.uv1,Rt=!!H.attributes.uv2,ae=!!H.attributes.uv3,oe=ri;return M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(oe=i.toneMapping),{isWebGL2:h,shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:C,fragmentShader:z,defines:M.defines,customVertexShaderID:nt,customFragmentShaderID:ut,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Tt,instancing:vt,instancingColor:vt&&it.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Bn,map:yt,matcap:wt,envMap:F,envMapMode:F&&Z.mapping,envMapCubeUVHeight:j,aoMap:Ee,lightMap:St,bumpMap:It,normalMap:xt,displacementMap:p&&Zt,emissiveMap:Ut,normalMapObjectSpace:xt&&M.normalMapType===zp,normalMapTangentSpace:xt&&M.normalMapType===Yu,metalnessMap:E,roughnessMap:y,anisotropy:B,anisotropyMap:lt,clearcoat:K,clearcoatMap:pt,clearcoatNormalMap:At,clearcoatRoughnessMap:zt,iridescence:$,iridescenceMap:Q,iridescenceThicknessMap:ee,sheen:tt,sheenColorMap:Yt,sheenRoughnessMap:Nt,specularMap:Et,specularColorMap:gt,specularIntensityMap:kt,transmission:_t,transmissionMap:te,thicknessMap:pe,gradientMap:Wt,opaque:M.transparent===!1&&M.blending===hs,alphaMap:at,alphaTest:L,alphaHash:ct,combine:M.combine,mapUv:yt&&_(M.map.channel),aoMapUv:Ee&&_(M.aoMap.channel),lightMapUv:St&&_(M.lightMap.channel),bumpMapUv:It&&_(M.bumpMap.channel),normalMapUv:xt&&_(M.normalMap.channel),displacementMapUv:Zt&&_(M.displacementMap.channel),emissiveMapUv:Ut&&_(M.emissiveMap.channel),metalnessMapUv:E&&_(M.metalnessMap.channel),roughnessMapUv:y&&_(M.roughnessMap.channel),anisotropyMapUv:lt&&_(M.anisotropyMap.channel),clearcoatMapUv:pt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:At&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&_(M.sheenRoughnessMap.channel),specularMapUv:Et&&_(M.specularMap.channel),specularColorMapUv:gt&&_(M.specularColorMap.channel),specularIntensityMapUv:kt&&_(M.specularIntensityMap.channel),transmissionMapUv:te&&_(M.transmissionMap.channel),thicknessMapUv:pe&&_(M.thicknessMap.channel),alphaMapUv:at&&_(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(xt||B),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:Lt,vertexUv2s:Rt,vertexUv3s:ae,pointsUvs:it.isPoints===!0&&!!H.attributes.uv&&(yt||at),fog:!!U,useFog:M.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:it.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ft,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,useLegacyLights:i._useLegacyLights,decodeVideoTexture:yt&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Be,flipSided:M.side===He,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:ht&&M.extensions.derivatives===!0,extensionFragDepth:ht&&M.extensions.fragDepth===!0,extensionDrawBuffers:ht&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:ht&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ht&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function d(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)T.push(O),T.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(v(T,M),x(T,M),T.push(i.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function v(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function x(M,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),M.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function w(M){let T=g[M.type],O;if(T){let X=_n[T];O=lm.clone(X.uniforms)}else O=M.uniforms;return O}function P(M,T){let O;for(let X=0,it=c.length;X<it;X++){let U=c[X];if(U.cacheKey===T){O=U,++O.usedTimes;break}}return O===void 0&&(O=new _x(i,T,M,r),c.push(O)),O}function A(M){if(--M.usedTimes===0){let T=c.indexOf(M);c[T]=c[c.length-1],c.pop(),M.destroy()}}function R(M){l.remove(M)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:w,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:N}}function yx(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Mx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _u(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,p,f,g,_,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function o(u,p,f,g,_,m){let d=a(u,p,f,g,_,m);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):e.push(d)}function l(u,p,f,g,_,m){let d=a(u,p,f,g,_,m);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||Mx),n.length>1&&n.sort(p||_u),s.length>1&&s.sort(p||_u)}function h(){for(let u=t,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function bx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new xu,i.set(n,[a])):s>=r.length?(a=new xu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new mt};break;case"SpotLight":e={position:new I,direction:new I,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Ex(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Tx=0;function wx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ax(i,t){let e=new Sx,n=Ex(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new jt,o=new jt;function l(h,u){let p=0,f=0,g=0;for(let X=0;X<9;X++)s.probe[X].set(0,0,0);let _=0,m=0,d=0,v=0,x=0,w=0,P=0,A=0,R=0,N=0,M=0;h.sort(wx);let T=u===!0?Math.PI:1;for(let X=0,it=h.length;X<it;X++){let U=h[X],H=U.color,q=U.intensity,Z=U.distance,j=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)p+=H.r*q*T,f+=H.g*q*T,g+=H.b*q*T;else if(U.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(U.sh.coefficients[Y],q);M++}else if(U.isDirectionalLight){let Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity*T),U.castShadow){let J=U.shadow,et=n.get(U);et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,s.directionalShadow[_]=et,s.directionalShadowMap[_]=j,s.directionalShadowMatrix[_]=U.shadow.matrix,w++}s.directional[_]=Y,_++}else if(U.isSpotLight){let Y=e.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(H).multiplyScalar(q*T),Y.distance=Z,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,s.spot[d]=Y;let J=U.shadow;if(U.map&&(s.spotLightMap[R]=U.map,R++,J.updateMatrices(U),U.castShadow&&N++),s.spotLightMatrix[d]=J.matrix,U.castShadow){let et=n.get(U);et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,s.spotShadow[d]=et,s.spotShadowMap[d]=j,A++}d++}else if(U.isRectAreaLight){let Y=e.get(U);Y.color.copy(H).multiplyScalar(q),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),s.rectArea[v]=Y,v++}else if(U.isPointLight){let Y=e.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity*T),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){let J=U.shadow,et=n.get(U);et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,et.shadowCameraNear=J.camera.near,et.shadowCameraFar=J.camera.far,s.pointShadow[m]=et,s.pointShadowMap[m]=j,s.pointShadowMatrix[m]=U.shadow.matrix,P++}s.point[m]=Y,m++}else if(U.isHemisphereLight){let Y=e.get(U);Y.skyColor.copy(U.color).multiplyScalar(q*T),Y.groundColor.copy(U.groundColor).multiplyScalar(q*T),s.hemi[x]=Y,x++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=f,s.ambient[2]=g;let O=s.hash;(O.directionalLength!==_||O.pointLength!==m||O.spotLength!==d||O.rectAreaLength!==v||O.hemiLength!==x||O.numDirectionalShadows!==w||O.numPointShadows!==P||O.numSpotShadows!==A||O.numSpotMaps!==R||O.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=d,s.rectArea.length=v,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=A+R-N,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=N,s.numLightProbes=M,O.directionalLength=_,O.pointLength=m,O.spotLength=d,O.rectAreaLength=v,O.hemiLength=x,O.numDirectionalShadows=w,O.numPointShadows=P,O.numSpotShadows=A,O.numSpotMaps=R,O.numLightProbes=M,s.version=Tx++)}function c(h,u){let p=0,f=0,g=0,_=0,m=0,d=u.matrixWorldInverse;for(let v=0,x=h.length;v<x;v++){let w=h[v];if(w.isDirectionalLight){let P=s.directional[p];P.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(d),p++}else if(w.isSpotLight){let P=s.spot[g];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(d),P.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(d),g++}else if(w.isRectAreaLight){let P=s.rectArea[_];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(d),o.identity(),a.copy(w.matrixWorld),a.premultiply(d),o.extractRotation(a),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let P=s.point[f];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(d),f++}else if(w.isHemisphereLight){let P=s.hemi[m];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(d),m++}}}return{setup:l,setupView:c,state:s}}function vu(i,t){let e=new Ax(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Rx(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new vu(i,t),e.set(r,[l])):a>=o.length?(l=new vu(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Al=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rl=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Px=`uniform sampler2D shadow_pass;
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
}`;function Ix(i,t,e){let n=new nr,s=new bt,r=new bt,a=new se,o=new Al({depthPacking:Op}),l=new Rl,c={},h=e.maxTextureSize,u={[oi]:He,[He]:oi,[Be]:Be},p=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Cx,fragmentShader:Px}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new re;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Bt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ou;let d=this.type;this.render=function(A,R,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),T=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),X=i.state;X.setBlending(si),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let it=d!==Un&&this.type===Un,U=d===Un&&this.type!==Un;for(let H=0,q=A.length;H<q;H++){let Z=A[H],j=Z.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let Y=j.getFrameExtents();if(s.multiply(Y),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,j.mapSize.y=r.y)),j.map===null||it===!0||U===!0){let et=this.type!==Un?{minFilter:Ie,magFilter:Ie}:{};j.map!==null&&j.map.dispose(),j.map=new Hn(s.x,s.y,et),j.map.texture.name=Z.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let J=j.getViewportCount();for(let et=0;et<J;et++){let ft=j.getViewport(et);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),X.viewport(a),j.updateMatrices(Z,et),n=j.getFrustum(),w(R,N,j.camera,Z,this.type)}j.isPointLightShadow!==!0&&this.type===Un&&v(j,N),j.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,T,O)};function v(A,R){let N=t.update(_);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Hn(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,N,p,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,N,f,_,null)}function x(A,R,N,M){let T=null,O=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)T=O;else if(T=N.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let X=T.uuid,it=R.uuid,U=c[X];U===void 0&&(U={},c[X]=U);let H=U[it];H===void 0&&(H=T.clone(),U[it]=H,R.addEventListener("dispose",P)),T=H}if(T.visible=R.visible,T.wireframe=R.wireframe,M===Un?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:u[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,N.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let X=i.properties.get(T);X.light=N}return T}function w(A,R,N,M,T){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===Un)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);let it=t.update(A),U=A.material;if(Array.isArray(U)){let H=it.groups;for(let q=0,Z=H.length;q<Z;q++){let j=H[q],Y=U[j.materialIndex];if(Y&&Y.visible){let J=x(A,Y,M,T);A.onBeforeShadow(i,A,R,N,it,J,j),i.renderBufferDirect(N,null,it,J,A,j),A.onAfterShadow(i,A,R,N,it,J,j)}}}else if(U.visible){let H=x(A,U,M,T);A.onBeforeShadow(i,A,R,N,it,H,null),i.renderBufferDirect(N,null,it,H,A,null),A.onAfterShadow(i,A,R,N,it,H,null)}}let X=A.children;for(let it=0,U=X.length;it<U;it++)w(X[it],R,N,M,T)}function P(A){A.target.removeEventListener("dispose",P);for(let N in c){let M=c[N],T=A.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}function Lx(i,t,e){let n=e.isWebGL2;function s(){let L=!1,ct=new se,ht=null,Lt=new se(0,0,0,0);return{setMask:function(Rt){ht!==Rt&&!L&&(i.colorMask(Rt,Rt,Rt,Rt),ht=Rt)},setLocked:function(Rt){L=Rt},setClear:function(Rt,ae,oe,Te,ke){ke===!0&&(Rt*=Te,ae*=Te,oe*=Te),ct.set(Rt,ae,oe,Te),Lt.equals(ct)===!1&&(i.clearColor(Rt,ae,oe,Te),Lt.copy(ct))},reset:function(){L=!1,ht=null,Lt.set(-1,0,0,0)}}}function r(){let L=!1,ct=null,ht=null,Lt=null;return{setTest:function(Rt){Rt?Tt(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(Rt){ct!==Rt&&!L&&(i.depthMask(Rt),ct=Rt)},setFunc:function(Rt){if(ht!==Rt){switch(Rt){case up:i.depthFunc(i.NEVER);break;case fp:i.depthFunc(i.ALWAYS);break;case dp:i.depthFunc(i.LESS);break;case pa:i.depthFunc(i.LEQUAL);break;case pp:i.depthFunc(i.EQUAL);break;case mp:i.depthFunc(i.GEQUAL);break;case gp:i.depthFunc(i.GREATER);break;case _p:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Rt}},setLocked:function(Rt){L=Rt},setClear:function(Rt){Lt!==Rt&&(i.clearDepth(Rt),Lt=Rt)},reset:function(){L=!1,ct=null,ht=null,Lt=null}}}function a(){let L=!1,ct=null,ht=null,Lt=null,Rt=null,ae=null,oe=null,Te=null,ke=null;return{setTest:function(le){L||(le?Tt(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(le){ct!==le&&!L&&(i.stencilMask(le),ct=le)},setFunc:function(le,Ge,gn){(ht!==le||Lt!==Ge||Rt!==gn)&&(i.stencilFunc(le,Ge,gn),ht=le,Lt=Ge,Rt=gn)},setOp:function(le,Ge,gn){(ae!==le||oe!==Ge||Te!==gn)&&(i.stencilOp(le,Ge,gn),ae=le,oe=Ge,Te=gn)},setLocked:function(le){L=le},setClear:function(le){ke!==le&&(i.clearStencil(le),ke=le)},reset:function(){L=!1,ct=null,ht=null,Lt=null,Rt=null,ae=null,oe=null,Te=null,ke=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,p={},f={},g=new WeakMap,_=[],m=null,d=!1,v=null,x=null,w=null,P=null,A=null,R=null,N=null,M=new mt(0,0,0),T=0,O=!1,X=null,it=null,U=null,H=null,q=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,Y=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(J)[1]),j=Y>=1):J.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),j=Y>=2);let et=null,ft={},C=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),nt=new se().fromArray(C),ut=new se().fromArray(z);function st(L,ct,ht,Lt){let Rt=new Uint8Array(4),ae=i.createTexture();i.bindTexture(L,ae),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<ht;oe++)n&&(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)?i.texImage3D(ct,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(ct+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return ae}let vt={};vt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(vt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Tt(i.DEPTH_TEST),l.setFunc(pa),Ut(!1),E(Kc),Tt(i.CULL_FACE),xt(si);function Tt(L){p[L]!==!0&&(i.enable(L),p[L]=!0)}function yt(L){p[L]!==!1&&(i.disable(L),p[L]=!1)}function wt(L,ct){return f[L]!==ct?(i.bindFramebuffer(L,ct),f[L]=ct,n&&(L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ct),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ct)),!0):!1}function F(L,ct){let ht=_,Lt=!1;if(L)if(ht=g.get(ct),ht===void 0&&(ht=[],g.set(ct,ht)),L.isWebGLMultipleRenderTargets){let Rt=L.texture;if(ht.length!==Rt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,oe=Rt.length;ae<oe;ae++)ht[ae]=i.COLOR_ATTACHMENT0+ae;ht.length=Rt.length,Lt=!0}}else ht[0]!==i.COLOR_ATTACHMENT0&&(ht[0]=i.COLOR_ATTACHMENT0,Lt=!0);else ht[0]!==i.BACK&&(ht[0]=i.BACK,Lt=!0);Lt&&(e.isWebGL2?i.drawBuffers(ht):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ht))}function Ee(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let St={[Ti]:i.FUNC_ADD,[Zd]:i.FUNC_SUBTRACT,[Jd]:i.FUNC_REVERSE_SUBTRACT};if(n)St[nh]=i.MIN,St[ih]=i.MAX;else{let L=t.get("EXT_blend_minmax");L!==null&&(St[nh]=L.MIN_EXT,St[ih]=L.MAX_EXT)}let It={[Kd]:i.ZERO,[Qd]:i.ONE,[tp]:i.SRC_COLOR,[ll]:i.SRC_ALPHA,[ap]:i.SRC_ALPHA_SATURATE,[sp]:i.DST_COLOR,[np]:i.DST_ALPHA,[ep]:i.ONE_MINUS_SRC_COLOR,[cl]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[ip]:i.ONE_MINUS_DST_ALPHA,[op]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[hp]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(L,ct,ht,Lt,Rt,ae,oe,Te,ke,le){if(L===si){d===!0&&(yt(i.BLEND),d=!1);return}if(d===!1&&(Tt(i.BLEND),d=!0),L!==$d){if(L!==v||le!==O){if((x!==Ti||A!==Ti)&&(i.blendEquation(i.FUNC_ADD),x=Ti,A=Ti),le)switch(L){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qc:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,P=null,R=null,N=null,M.set(0,0,0),T=0,v=L,O=le}return}Rt=Rt||ct,ae=ae||ht,oe=oe||Lt,(ct!==x||Rt!==A)&&(i.blendEquationSeparate(St[ct],St[Rt]),x=ct,A=Rt),(ht!==w||Lt!==P||ae!==R||oe!==N)&&(i.blendFuncSeparate(It[ht],It[Lt],It[ae],It[oe]),w=ht,P=Lt,R=ae,N=oe),(Te.equals(M)===!1||ke!==T)&&(i.blendColor(Te.r,Te.g,Te.b,ke),M.copy(Te),T=ke),v=L,O=!1}function Zt(L,ct){L.side===Be?yt(i.CULL_FACE):Tt(i.CULL_FACE);let ht=L.side===He;ct&&(ht=!ht),Ut(ht),L.blending===hs&&L.transparent===!1?xt(si):xt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),l.setFunc(L.depthFunc),l.setTest(L.depthTest),l.setMask(L.depthWrite),o.setMask(L.colorWrite);let Lt=L.stencilWrite;c.setTest(Lt),Lt&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),B(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(L){X!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),X=L)}function E(L){L!==Yd?(Tt(i.CULL_FACE),L!==it&&(L===Kc?i.cullFace(i.BACK):L===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),it=L}function y(L){L!==U&&(j&&i.lineWidth(L),U=L)}function B(L,ct,ht){L?(Tt(i.POLYGON_OFFSET_FILL),(H!==ct||q!==ht)&&(i.polygonOffset(ct,ht),H=ct,q=ht)):yt(i.POLYGON_OFFSET_FILL)}function K(L){L?Tt(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function $(L){L===void 0&&(L=i.TEXTURE0+Z-1),et!==L&&(i.activeTexture(L),et=L)}function tt(L,ct,ht){ht===void 0&&(et===null?ht=i.TEXTURE0+Z-1:ht=et);let Lt=ft[ht];Lt===void 0&&(Lt={type:void 0,texture:void 0},ft[ht]=Lt),(Lt.type!==L||Lt.texture!==ct)&&(et!==ht&&(i.activeTexture(ht),et=ht),i.bindTexture(L,ct||vt[L]),Lt.type=L,Lt.texture=ct)}function _t(){let L=ft[et];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function lt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function At(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Yt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Nt(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function gt(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function kt(L){nt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),nt.copy(L))}function te(L){ut.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ut.copy(L))}function pe(L,ct){let ht=u.get(ct);ht===void 0&&(ht=new WeakMap,u.set(ct,ht));let Lt=ht.get(L);Lt===void 0&&(Lt=i.getUniformBlockIndex(ct,L.name),ht.set(L,Lt))}function Wt(L,ct){let Lt=u.get(ct).get(L);h.get(ct)!==Lt&&(i.uniformBlockBinding(ct,Lt,L.__bindingPointIndex),h.set(ct,Lt))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},et=null,ft={},f={},g=new WeakMap,_=[],m=null,d=!1,v=null,x=null,w=null,P=null,A=null,R=null,N=null,M=new mt(0,0,0),T=0,O=!1,X=null,it=null,U=null,H=null,q=null,nt.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Tt,disable:yt,bindFramebuffer:wt,drawBuffers:F,useProgram:Ee,setBlending:xt,setMaterial:Zt,setFlipSided:Ut,setCullFace:E,setLineWidth:y,setPolygonOffset:B,setScissorTest:K,activeTexture:$,bindTexture:tt,unbindTexture:_t,compressedTexImage2D:lt,compressedTexImage3D:pt,texImage2D:Et,texImage3D:gt,updateUBOMapping:pe,uniformBlockBinding:Wt,texStorage2D:Yt,texStorage3D:Nt,texSubImage2D:At,texSubImage3D:zt,compressedTexSubImage2D:Q,compressedTexSubImage3D:ee,scissor:kt,viewport:te,reset:at}}function Ux(i,t,e,n,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return f?new OffscreenCanvas(E,y):Ma("canvas")}function _(E,y,B,K){let $=1;if((E.width>K||E.height>K)&&($=K/Math.max(E.width,E.height)),$<1||y===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let tt=y?gl:Math.floor,_t=tt($*E.width),lt=tt($*E.height);u===void 0&&(u=g(_t,lt));let pt=B?g(_t,lt):u;return pt.width=_t,pt.height=lt,pt.getContext("2d").drawImage(E,0,0,_t,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+_t+"x"+lt+")."),pt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function m(E){return Oh(E.width)&&Oh(E.height)}function d(E){return o?!1:E.wrapS!==fn||E.wrapT!==fn||E.minFilter!==Ie&&E.minFilter!==en}function v(E,y){return E.generateMipmaps&&y&&E.minFilter!==Ie&&E.minFilter!==en}function x(E){i.generateMipmap(E)}function w(E,y,B,K,$=!1){if(o===!1)return y;if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let tt=y;if(y===i.RED&&(B===i.FLOAT&&(tt=i.R32F),B===i.HALF_FLOAT&&(tt=i.R16F),B===i.UNSIGNED_BYTE&&(tt=i.R8)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(tt=i.R8UI),B===i.UNSIGNED_SHORT&&(tt=i.R16UI),B===i.UNSIGNED_INT&&(tt=i.R32UI),B===i.BYTE&&(tt=i.R8I),B===i.SHORT&&(tt=i.R16I),B===i.INT&&(tt=i.R32I)),y===i.RG&&(B===i.FLOAT&&(tt=i.RG32F),B===i.HALF_FLOAT&&(tt=i.RG16F),B===i.UNSIGNED_BYTE&&(tt=i.RG8)),y===i.RGBA){let _t=$?_a:ne.getTransfer(K);B===i.FLOAT&&(tt=i.RGBA32F),B===i.HALF_FLOAT&&(tt=i.RGBA16F),B===i.UNSIGNED_BYTE&&(tt=_t===ce?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function P(E,y,B){return v(E,B)===!0||E.isFramebufferTexture&&E.minFilter!==Ie&&E.minFilter!==en?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function A(E){return E===Ie||E===rh||E===wo?i.NEAREST:i.LINEAR}function R(E){let y=E.target;y.removeEventListener("dispose",R),M(y),y.isVideoTexture&&h.delete(y)}function N(E){let y=E.target;y.removeEventListener("dispose",N),O(y)}function M(E){let y=n.get(E);if(y.__webglInit===void 0)return;let B=E.source,K=p.get(B);if(K){let $=K[y.__cacheKey];$.usedTimes--,$.usedTimes===0&&T(E),Object.keys(K).length===0&&p.delete(B)}n.remove(E)}function T(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let B=E.source,K=p.get(B);delete K[y.__cacheKey],a.memory.textures--}function O(E){let y=E.texture,B=n.get(E),K=n.get(y);if(K.__webglTexture!==void 0&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(B.__webglFramebuffer[$]))for(let tt=0;tt<B.__webglFramebuffer[$].length;tt++)i.deleteFramebuffer(B.__webglFramebuffer[$][tt]);else i.deleteFramebuffer(B.__webglFramebuffer[$]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[$])}else{if(Array.isArray(B.__webglFramebuffer))for(let $=0;$<B.__webglFramebuffer.length;$++)i.deleteFramebuffer(B.__webglFramebuffer[$]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let $=0;$<B.__webglColorRenderbuffer.length;$++)B.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[$]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let $=0,tt=y.length;$<tt;$++){let _t=n.get(y[$]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(y[$])}n.remove(y),n.remove(E)}let X=0;function it(){X=0}function U(){let E=X;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),X+=1,E}function H(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function q(E,y){let B=n.get(E);if(E.isVideoTexture&&Zt(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(B,E,y);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function Z(E,y){let B=n.get(E);if(E.version>0&&B.__version!==E.version){nt(B,E,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function j(E,y){let B=n.get(E);if(E.version>0&&B.__version!==E.version){nt(B,E,y);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function Y(E,y){let B=n.get(E);if(E.version>0&&B.__version!==E.version){ut(B,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}let J={[ms]:i.REPEAT,[fn]:i.CLAMP_TO_EDGE,[fl]:i.MIRRORED_REPEAT},et={[Ie]:i.NEAREST,[rh]:i.NEAREST_MIPMAP_NEAREST,[wo]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[wp]:i.LINEAR_MIPMAP_NEAREST,[Qs]:i.LINEAR_MIPMAP_LINEAR},ft={[Fp]:i.NEVER,[Wp]:i.ALWAYS,[Bp]:i.LESS,[ju]:i.LEQUAL,[Hp]:i.EQUAL,[Vp]:i.GEQUAL,[kp]:i.GREATER,[Gp]:i.NOTEQUAL};function C(E,y,B){if(B?(i.texParameteri(E,i.TEXTURE_WRAP_S,J[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,J[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,J[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,et[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,et[y.minFilter])):(i.texParameteri(E,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(E,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(y.wrapS!==fn||y.wrapT!==fn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(E,i.TEXTURE_MAG_FILTER,A(y.magFilter)),i.texParameteri(E,i.TEXTURE_MIN_FILTER,A(y.minFilter)),y.minFilter!==Ie&&y.minFilter!==en&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ft[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let K=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===Ie||y.minFilter!==wo&&y.minFilter!==Qs||y.type===On&&t.has("OES_texture_float_linear")===!1||o===!1&&y.type===tr&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(i.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function z(E,y){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",R));let K=y.source,$=p.get(K);$===void 0&&($={},p.set(K,$));let tt=H(y);if(tt!==E.__cacheKey){$[tt]===void 0&&($[tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),$[tt].usedTimes++;let _t=$[E.__cacheKey];_t!==void 0&&($[E.__cacheKey].usedTimes--,_t.usedTimes===0&&T(y)),E.__cacheKey=tt,E.__webglTexture=$[tt].texture}return B}function nt(E,y,B){let K=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=i.TEXTURE_3D);let $=z(E,y),tt=y.source;e.bindTexture(K,E.__webglTexture,i.TEXTURE0+B);let _t=n.get(tt);if(tt.version!==_t.__version||$===!0){e.activeTexture(i.TEXTURE0+B);let lt=ne.getPrimaries(ne.workingColorSpace),pt=y.colorSpace===sn?null:ne.getPrimaries(y.colorSpace),At=y.colorSpace===sn||lt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let zt=d(y)&&m(y.image)===!1,Q=_(y.image,zt,!1,s.maxTextureSize);Q=Ut(y,Q);let ee=m(Q)||o,Yt=r.convert(y.format,y.colorSpace),Nt=r.convert(y.type),Et=w(y.internalFormat,Yt,Nt,y.colorSpace,y.isVideoTexture);C(K,y,ee);let gt,kt=y.mipmaps,te=o&&y.isVideoTexture!==!0&&Et!==Xu,pe=_t.__version===void 0||$===!0,Wt=P(y,Q,ee);if(y.isDepthTexture)Et=i.DEPTH_COMPONENT,o?y.type===On?Et=i.DEPTH_COMPONENT32F:y.type===ii?Et=i.DEPTH_COMPONENT24:y.type===Ri?Et=i.DEPTH24_STENCIL8:Et=i.DEPTH_COMPONENT16:y.type===On&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Ci&&Et===i.DEPTH_COMPONENT&&y.type!==Zl&&y.type!==ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=ii,Nt=r.convert(y.type)),y.format===gs&&Et===i.DEPTH_COMPONENT&&(Et=i.DEPTH_STENCIL,y.type!==Ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Ri,Nt=r.convert(y.type))),pe&&(te?e.texStorage2D(i.TEXTURE_2D,1,Et,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,Et,Q.width,Q.height,0,Yt,Nt,null));else if(y.isDataTexture)if(kt.length>0&&ee){te&&pe&&e.texStorage2D(i.TEXTURE_2D,Wt,Et,kt[0].width,kt[0].height);for(let at=0,L=kt.length;at<L;at++)gt=kt[at],te?e.texSubImage2D(i.TEXTURE_2D,at,0,0,gt.width,gt.height,Yt,Nt,gt.data):e.texImage2D(i.TEXTURE_2D,at,Et,gt.width,gt.height,0,Yt,Nt,gt.data);y.generateMipmaps=!1}else te?(pe&&e.texStorage2D(i.TEXTURE_2D,Wt,Et,Q.width,Q.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,Yt,Nt,Q.data)):e.texImage2D(i.TEXTURE_2D,0,Et,Q.width,Q.height,0,Yt,Nt,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){te&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,Et,kt[0].width,kt[0].height,Q.depth);for(let at=0,L=kt.length;at<L;at++)gt=kt[at],y.format!==nn?Yt!==null?te?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,gt.width,gt.height,Q.depth,Yt,gt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Et,gt.width,gt.height,Q.depth,0,gt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,gt.width,gt.height,Q.depth,Yt,Nt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Et,gt.width,gt.height,Q.depth,0,Yt,Nt,gt.data)}else{te&&pe&&e.texStorage2D(i.TEXTURE_2D,Wt,Et,kt[0].width,kt[0].height);for(let at=0,L=kt.length;at<L;at++)gt=kt[at],y.format!==nn?Yt!==null?te?e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,gt.width,gt.height,Yt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Et,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?e.texSubImage2D(i.TEXTURE_2D,at,0,0,gt.width,gt.height,Yt,Nt,gt.data):e.texImage2D(i.TEXTURE_2D,at,Et,gt.width,gt.height,0,Yt,Nt,gt.data)}else if(y.isDataArrayTexture)te?(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,Et,Q.width,Q.height,Q.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Yt,Nt,Q.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,Q.width,Q.height,Q.depth,0,Yt,Nt,Q.data);else if(y.isData3DTexture)te?(pe&&e.texStorage3D(i.TEXTURE_3D,Wt,Et,Q.width,Q.height,Q.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Yt,Nt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,Et,Q.width,Q.height,Q.depth,0,Yt,Nt,Q.data);else if(y.isFramebufferTexture){if(pe)if(te)e.texStorage2D(i.TEXTURE_2D,Wt,Et,Q.width,Q.height);else{let at=Q.width,L=Q.height;for(let ct=0;ct<Wt;ct++)e.texImage2D(i.TEXTURE_2D,ct,Et,at,L,0,Yt,Nt,null),at>>=1,L>>=1}}else if(kt.length>0&&ee){te&&pe&&e.texStorage2D(i.TEXTURE_2D,Wt,Et,kt[0].width,kt[0].height);for(let at=0,L=kt.length;at<L;at++)gt=kt[at],te?e.texSubImage2D(i.TEXTURE_2D,at,0,0,Yt,Nt,gt):e.texImage2D(i.TEXTURE_2D,at,Et,Yt,Nt,gt);y.generateMipmaps=!1}else te?(pe&&e.texStorage2D(i.TEXTURE_2D,Wt,Et,Q.width,Q.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Yt,Nt,Q)):e.texImage2D(i.TEXTURE_2D,0,Et,Yt,Nt,Q);v(y,ee)&&x(K),_t.__version=tt.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ut(E,y,B){if(y.image.length!==6)return;let K=z(E,y),$=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let tt=n.get($);if($.version!==tt.__version||K===!0){e.activeTexture(i.TEXTURE0+B);let _t=ne.getPrimaries(ne.workingColorSpace),lt=y.colorSpace===sn?null:ne.getPrimaries(y.colorSpace),pt=y.colorSpace===sn||_t===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let At=y.isCompressedTexture||y.image[0].isCompressedTexture,zt=y.image[0]&&y.image[0].isDataTexture,Q=[];for(let at=0;at<6;at++)!At&&!zt?Q[at]=_(y.image[at],!1,!0,s.maxCubemapSize):Q[at]=zt?y.image[at].image:y.image[at],Q[at]=Ut(y,Q[at]);let ee=Q[0],Yt=m(ee)||o,Nt=r.convert(y.format,y.colorSpace),Et=r.convert(y.type),gt=w(y.internalFormat,Nt,Et,y.colorSpace),kt=o&&y.isVideoTexture!==!0,te=tt.__version===void 0||K===!0,pe=P(y,ee,Yt);C(i.TEXTURE_CUBE_MAP,y,Yt);let Wt;if(At){kt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,gt,ee.width,ee.height);for(let at=0;at<6;at++){Wt=Q[at].mipmaps;for(let L=0;L<Wt.length;L++){let ct=Wt[L];y.format!==nn?Nt!==null?kt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,L,0,0,ct.width,ct.height,Nt,ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,L,gt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,L,0,0,ct.width,ct.height,Nt,Et,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,L,gt,ct.width,ct.height,0,Nt,Et,ct.data)}}}else{Wt=y.mipmaps,kt&&te&&(Wt.length>0&&pe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,gt,Q[0].width,Q[0].height));for(let at=0;at<6;at++)if(zt){kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Q[at].width,Q[at].height,Nt,Et,Q[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,gt,Q[at].width,Q[at].height,0,Nt,Et,Q[at].data);for(let L=0;L<Wt.length;L++){let ht=Wt[L].image[at].image;kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,L+1,0,0,ht.width,ht.height,Nt,Et,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,L+1,gt,ht.width,ht.height,0,Nt,Et,ht.data)}}else{kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Nt,Et,Q[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,gt,Nt,Et,Q[at]);for(let L=0;L<Wt.length;L++){let ct=Wt[L];kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,L+1,0,0,Nt,Et,ct.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,L+1,gt,Nt,Et,ct.image[at])}}}v(y,Yt)&&x(i.TEXTURE_CUBE_MAP),tt.__version=$.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function st(E,y,B,K,$,tt){let _t=r.convert(B.format,B.colorSpace),lt=r.convert(B.type),pt=w(B.internalFormat,_t,lt,B.colorSpace);if(!n.get(y).__hasExternalTextures){let zt=Math.max(1,y.width>>tt),Q=Math.max(1,y.height>>tt);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,tt,pt,zt,Q,y.depth,0,_t,lt,null):e.texImage2D($,tt,pt,zt,Q,0,_t,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),xt(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,$,n.get(B).__webglTexture,0,It(y)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,$,n.get(B).__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(E,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer&&!y.stencilBuffer){let K=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(B||xt(y)){let $=y.depthTexture;$&&$.isDepthTexture&&($.type===On?K=i.DEPTH_COMPONENT32F:$.type===ii&&(K=i.DEPTH_COMPONENT24));let tt=It(y);xt(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,K,y.width,y.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,K,y.width,y.height)}else i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,E)}else if(y.depthBuffer&&y.stencilBuffer){let K=It(y);B&&xt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,K,i.DEPTH24_STENCIL8,y.width,y.height):xt(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,K,i.DEPTH24_STENCIL8,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,E)}else{let K=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let $=0;$<K.length;$++){let tt=K[$],_t=r.convert(tt.format,tt.colorSpace),lt=r.convert(tt.type),pt=w(tt.internalFormat,_t,lt,tt.colorSpace),At=It(y);B&&xt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,pt,y.width,y.height):xt(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,pt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,pt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);let K=n.get(y.depthTexture).__webglTexture,$=It(y);if(y.depthTexture.format===Ci)xt(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(y.depthTexture.format===gs)xt(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function yt(E){let y=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Tt(y.__webglFramebuffer,E)}else if(B){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]=i.createRenderbuffer(),vt(y.__webglDepthbuffer[K],E,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=i.createRenderbuffer(),vt(y.__webglDepthbuffer,E,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(E,y,B){let K=n.get(E);y!==void 0&&st(K.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&yt(E)}function F(E){let y=E.texture,B=n.get(E),K=n.get(y);E.addEventListener("dispose",N),E.isWebGLMultipleRenderTargets!==!0&&(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=y.version,a.memory.textures++);let $=E.isWebGLCubeRenderTarget===!0,tt=E.isWebGLMultipleRenderTargets===!0,_t=m(E)||o;if($){B.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(o&&y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[lt]=[];for(let pt=0;pt<y.mipmaps.length;pt++)B.__webglFramebuffer[lt][pt]=i.createFramebuffer()}else B.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(o&&y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let lt=0;lt<y.mipmaps.length;lt++)B.__webglFramebuffer[lt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(tt)if(s.drawBuffers){let lt=E.texture;for(let pt=0,At=lt.length;pt<At;pt++){let zt=n.get(lt[pt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&E.samples>0&&xt(E)===!1){let lt=tt?y:[y];B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pt=0;pt<lt.length;pt++){let At=lt[pt];B.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[pt]);let zt=r.convert(At.format,At.colorSpace),Q=r.convert(At.type),ee=w(At.internalFormat,zt,Q,At.colorSpace,E.isXRRenderTarget===!0),Yt=It(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,ee,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,B.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),C(i.TEXTURE_CUBE_MAP,y,_t);for(let lt=0;lt<6;lt++)if(o&&y.mipmaps&&y.mipmaps.length>0)for(let pt=0;pt<y.mipmaps.length;pt++)st(B.__webglFramebuffer[lt][pt],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,pt);else st(B.__webglFramebuffer[lt],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);v(y,_t)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(tt){let lt=E.texture;for(let pt=0,At=lt.length;pt<At;pt++){let zt=lt[pt],Q=n.get(zt);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture),C(i.TEXTURE_2D,zt,_t),st(B.__webglFramebuffer,E,zt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),v(zt,_t)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(o?lt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(lt,K.__webglTexture),C(lt,y,_t),o&&y.mipmaps&&y.mipmaps.length>0)for(let pt=0;pt<y.mipmaps.length;pt++)st(B.__webglFramebuffer[pt],E,y,i.COLOR_ATTACHMENT0,lt,pt);else st(B.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,lt,0);v(y,_t)&&x(lt),e.unbindTexture()}E.depthBuffer&&yt(E)}function Ee(E){let y=m(E)||o,B=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let K=0,$=B.length;K<$;K++){let tt=B[K];if(v(tt,y)){let _t=E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,lt=n.get(tt).__webglTexture;e.bindTexture(_t,lt),x(_t),e.unbindTexture()}}}function St(E){if(o&&E.samples>0&&xt(E)===!1){let y=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],B=E.width,K=E.height,$=i.COLOR_BUFFER_BIT,tt=[],_t=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(E),pt=E.isWebGLMultipleRenderTargets===!0;if(pt)for(let At=0;At<y.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let At=0;At<y.length;At++){tt.push(i.COLOR_ATTACHMENT0+At),E.depthBuffer&&tt.push(_t);let zt=lt.__ignoreDepthValues!==void 0?lt.__ignoreDepthValues:!1;if(zt===!1&&(E.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),pt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[At]),zt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[_t]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_t])),pt){let Q=n.get(y[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,B,K,0,0,B,K,$,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let At=0;At<y.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,lt.__webglColorRenderbuffer[At]);let zt=n.get(y[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}}function It(E){return Math.min(s.maxSamples,E.samples)}function xt(E){let y=n.get(E);return o&&E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Zt(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Ut(E,y){let B=E.colorSpace,K=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===pl||B!==Bn&&B!==sn&&(ne.getTransfer(B)===ce?o===!1?t.has("EXT_sRGB")===!0&&K===nn?(E.format=pl,E.minFilter=en,E.generateMipmaps=!1):y=ba.sRGBToLinear(y):(K!==nn||$!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}this.allocateTextureUnit=U,this.resetTextureUnits=it,this.setTexture2D=q,this.setTexture2DArray=Z,this.setTexture3D=j,this.setTextureCube=Y,this.rebindTextures=wt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=xt}function Dx(i,t,e){let n=e.isWebGL2;function s(r,a=sn){let o,l=ne.getTransfer(a);if(r===ai)return i.UNSIGNED_BYTE;if(r===Hu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===ku)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Ap)return i.BYTE;if(r===Rp)return i.SHORT;if(r===Zl)return i.UNSIGNED_SHORT;if(r===Bu)return i.INT;if(r===ii)return i.UNSIGNED_INT;if(r===On)return i.FLOAT;if(r===tr)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Cp)return i.ALPHA;if(r===nn)return i.RGBA;if(r===Pp)return i.LUMINANCE;if(r===Ip)return i.LUMINANCE_ALPHA;if(r===Ci)return i.DEPTH_COMPONENT;if(r===gs)return i.DEPTH_STENCIL;if(r===pl)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Lp)return i.RED;if(r===Gu)return i.RED_INTEGER;if(r===Up)return i.RG;if(r===Vu)return i.RG_INTEGER;if(r===Wu)return i.RGBA_INTEGER;if(r===Ao||r===Ro||r===Co||r===Po)if(l===ce)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Ao)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ro)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Co)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Po)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Ao)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ro)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Co)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Po)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ah||r===oh||r===lh||r===ch)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===ah)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===oh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===lh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ch)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Xu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===hh||r===uh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===hh)return l===ce?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===uh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===fh||r===dh||r===ph||r===mh||r===gh||r===_h||r===xh||r===vh||r===yh||r===Mh||r===bh||r===Sh||r===Eh||r===Th)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===fh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===dh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ph)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===mh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===gh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_h)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===xh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===vh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===yh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Mh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Sh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Eh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Th)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Io||r===wh||r===Ah)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Io)return l===ce?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ah)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Dp||r===Rh||r===Ch||r===Ph)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Io)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Rh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ch)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ph)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ri?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Cl=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ue=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nx={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pl=class extends li{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null,_=e.getContextAttributes(),m=null,d=null,v=[],x=[],w=new bt,P=null,A=new Re;A.layers.enable(1),A.viewport=new se;let R=new Re;R.layers.enable(2),R.viewport=new se;let N=[A,R],M=new Cl;M.layers.enable(1),M.layers.enable(2);let T=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let z=v[C];return z===void 0&&(z=new Ks,v[C]=z),z.getTargetRaySpace()},this.getControllerGrip=function(C){let z=v[C];return z===void 0&&(z=new Ks,v[C]=z),z.getGripSpace()},this.getHand=function(C){let z=v[C];return z===void 0&&(z=new Ks,v[C]=z),z.getHandSpace()};function X(C){let z=x.indexOf(C.inputSource);if(z===-1)return;let nt=v[z];nt!==void 0&&(nt.update(C.inputSource,C.frame,c||a),nt.dispatchEvent({type:C.type,data:C.inputSource}))}function it(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",U);for(let C=0;C<v.length;C++){let z=x[C];z!==null&&(x[C]=null,v[C].disconnect(z))}T=null,O=null,t.setRenderTarget(m),f=null,p=null,u=null,s=null,d=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){o=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(C){c=C},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",it),s.addEventListener("inputsourceschange",U),_.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let z={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),d=new Hn(f.framebufferWidth,f.framebufferHeight,{format:nn,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let z=null,nt=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=_.stencil?gs:Ci,nt=_.stencil?Ri:ii);let st={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(st),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),d=new Hn(p.textureWidth,p.textureHeight,{format:nn,type:ai,depthTexture:new Pa(p.textureWidth,p.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let vt=t.properties.get(d);vt.__ignoreDepthValues=p.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(C){for(let z=0;z<C.removed.length;z++){let nt=C.removed[z],ut=x.indexOf(nt);ut>=0&&(x[ut]=null,v[ut].disconnect(nt))}for(let z=0;z<C.added.length;z++){let nt=C.added[z],ut=x.indexOf(nt);if(ut===-1){for(let vt=0;vt<v.length;vt++)if(vt>=x.length){x.push(nt),ut=vt;break}else if(x[vt]===null){x[vt]=nt,ut=vt;break}if(ut===-1)break}let st=v[ut];st&&st.connect(nt)}}let H=new I,q=new I;function Z(C,z,nt){H.setFromMatrixPosition(z.matrixWorld),q.setFromMatrixPosition(nt.matrixWorld);let ut=H.distanceTo(q),st=z.projectionMatrix.elements,vt=nt.projectionMatrix.elements,Tt=st[14]/(st[10]-1),yt=st[14]/(st[10]+1),wt=(st[9]+1)/st[5],F=(st[9]-1)/st[5],Ee=(st[8]-1)/st[0],St=(vt[8]+1)/vt[0],It=Tt*Ee,xt=Tt*St,Zt=ut/(-Ee+St),Ut=Zt*-Ee;z.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(Ut),C.translateZ(Zt),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert();let E=Tt+Zt,y=yt+Zt,B=It-Ut,K=xt+(ut-Ut),$=wt*yt/y*E,tt=F*yt/y*E;C.projectionMatrix.makePerspective(B,K,$,tt,E,y),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}function j(C,z){z===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(z.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;M.near=R.near=A.near=C.near,M.far=R.far=A.far=C.far,(T!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,O=M.far);let z=C.parent,nt=M.cameras;j(M,z);for(let ut=0;ut<nt.length;ut++)j(nt[ut],z);nt.length===2?Z(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),Y(C,M,z)};function Y(C,z,nt){nt===null?C.matrix.copy(z.matrixWorld):(C.matrix.copy(nt.matrixWorld),C.matrix.invert(),C.matrix.multiply(z.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(z.projectionMatrix),C.projectionMatrixInverse.copy(z.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=ml*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(C){l=C,p!==null&&(p.fixedFoveation=C),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=C)};let J=null;function et(C,z){if(h=z.getViewerPose(c||a),g=z,h!==null){let nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(d,f.framebuffer),t.setRenderTarget(d));let ut=!1;nt.length!==M.cameras.length&&(M.cameras.length=0,ut=!0);for(let st=0;st<nt.length;st++){let vt=nt[st],Tt=null;if(f!==null)Tt=f.getViewport(vt);else{let wt=u.getViewSubImage(p,vt);Tt=wt.viewport,st===0&&(t.setRenderTargetTextures(d,wt.colorTexture,p.ignoreDepthValues?void 0:wt.depthStencilTexture),t.setRenderTarget(d))}let yt=N[st];yt===void 0&&(yt=new Re,yt.layers.enable(st),yt.viewport=new se,N[st]=yt),yt.matrix.fromArray(vt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(vt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),st===0&&(M.matrix.copy(yt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ut===!0&&M.cameras.push(yt)}}for(let nt=0;nt<v.length;nt++){let ut=x[nt],st=v[nt];ut!==null&&st!==void 0&&st.update(ut,z,c||a)}J&&J(C,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let ft=new Ku;ft.setAnimationLoop(et),this.setAnimationLoop=function(C){J=C},this.dispose=function(){}}};function Ox(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Ju(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,x,w){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,w)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,v,x):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===He&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===He&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=t.get(d).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*x,e(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=x*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),t.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===He&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zx(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,x){let w=x.program;n.uniformBlockBinding(v,w)}function c(v,x){let w=s[v.id];w===void 0&&(g(v),w=h(v),s[v.id]=w,v.addEventListener("dispose",m));let P=x.program;n.updateUBOMapping(v,P);let A=t.render.frame;r[v.id]!==A&&(p(v),r[v.id]=A)}function h(v){let x=u();v.__bindingPointIndex=x;let w=i.createBuffer(),P=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,w),w}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let x=s[v.id],w=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,R=w.length;A<R;A++){let N=Array.isArray(w[A])?w[A]:[w[A]];for(let M=0,T=N.length;M<T;M++){let O=N[M];if(f(O,A,M,P)===!0){let X=O.__offset,it=Array.isArray(O.value)?O.value:[O.value],U=0;for(let H=0;H<it.length;H++){let q=it[H],Z=_(q);typeof q=="number"||typeof q=="boolean"?(O.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,X+U,O.__data)):q.isMatrix3?(O.__data[0]=q.elements[0],O.__data[1]=q.elements[1],O.__data[2]=q.elements[2],O.__data[3]=0,O.__data[4]=q.elements[3],O.__data[5]=q.elements[4],O.__data[6]=q.elements[5],O.__data[7]=0,O.__data[8]=q.elements[6],O.__data[9]=q.elements[7],O.__data[10]=q.elements[8],O.__data[11]=0):(q.toArray(O.__data,U),U+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,x,w,P){let A=v.value,R=x+"_"+w;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{let N=P[R];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return P[R]=A,!0}else if(N.equals(A)===!1)return N.copy(A),!0}return!1}function g(v){let x=v.uniforms,w=0,P=16;for(let R=0,N=x.length;R<N;R++){let M=Array.isArray(x[R])?x[R]:[x[R]];for(let T=0,O=M.length;T<O;T++){let X=M[T],it=Array.isArray(X.value)?X.value:[X.value];for(let U=0,H=it.length;U<H;U++){let q=it[U],Z=_(q),j=w%P;j!==0&&P-j<Z.boundary&&(w+=P-j),X.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=w,w+=Z.storage}}}let A=w%P;return A>0&&(w+=P-A),v.__size=w,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let w=a.indexOf(x.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var ir=class{constructor(t={}){let{canvas:e=qp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=a;let f=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,d=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qt,this._useLegacyLights=!1,this.toneMapping=ri,this.toneMappingExposure=1;let x=this,w=!1,P=0,A=0,R=null,N=-1,M=null,T=new se,O=new se,X=null,it=new mt(0),U=0,H=e.width,q=e.height,Z=1,j=null,Y=null,J=new se(0,0,H,q),et=new se(0,0,H,q),ft=!1,C=new nr,z=!1,nt=!1,ut=null,st=new jt,vt=new bt,Tt=new I,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function wt(){return R===null?Z:1}let F=n;function Ee(b,D){for(let G=0;G<b.length;G++){let V=b[G],k=e.getContext(V,D);if(k!==null)return k}return null}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yl}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",L,!1),e.addEventListener("webglcontextcreationerror",ct,!1),F===null){let D=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&D.shift(),F=Ee(D,b),F===null)throw Ee(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&F instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let St,It,xt,Zt,Ut,E,y,B,K,$,tt,_t,lt,pt,At,zt,Q,ee,Yt,Nt,Et,gt,kt,te;function pe(){St=new n_(F),It=new Zg(F,St,t),St.init(It),gt=new Dx(F,St,It),xt=new Lx(F,St,It),Zt=new r_(F),Ut=new yx,E=new Ux(F,St,xt,Ut,It,gt,Zt),y=new Kg(x),B=new e_(x),K=new dm(F,It),kt=new jg(F,St,K,It),$=new i_(F,K,Zt,kt),tt=new c_(F,$,K,Zt),Yt=new l_(F,It,E),zt=new Jg(Ut),_t=new vx(x,y,B,St,It,kt,zt),lt=new Ox(x,Ut),pt=new bx,At=new Rx(St,It),ee=new Yg(x,y,B,xt,tt,p,l),Q=new Ix(x,tt,It),te=new zx(F,Zt,It,xt),Nt=new $g(F,St,Zt,It),Et=new s_(F,St,Zt,It),Zt.programs=_t.programs,x.capabilities=It,x.extensions=St,x.properties=Ut,x.renderLists=pt,x.shadowMap=Q,x.state=xt,x.info=Zt}pe();let Wt=new Pl(x,F);this.xr=Wt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=St.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=St.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(b){b!==void 0&&(Z=b,this.setSize(H,q,!1))},this.getSize=function(b){return b.set(H,q)},this.setSize=function(b,D,G=!0){if(Wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=b,q=D,e.width=Math.floor(b*Z),e.height=Math.floor(D*Z),G===!0&&(e.style.width=b+"px",e.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(H*Z,q*Z).floor()},this.setDrawingBufferSize=function(b,D,G){H=b,q=D,Z=G,e.width=Math.floor(b*G),e.height=Math.floor(D*G),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(T)},this.getViewport=function(b){return b.copy(J)},this.setViewport=function(b,D,G,V){b.isVector4?J.set(b.x,b.y,b.z,b.w):J.set(b,D,G,V),xt.viewport(T.copy(J).multiplyScalar(Z).floor())},this.getScissor=function(b){return b.copy(et)},this.setScissor=function(b,D,G,V){b.isVector4?et.set(b.x,b.y,b.z,b.w):et.set(b,D,G,V),xt.scissor(O.copy(et).multiplyScalar(Z).floor())},this.getScissorTest=function(){return ft},this.setScissorTest=function(b){xt.setScissorTest(ft=b)},this.setOpaqueSort=function(b){j=b},this.setTransparentSort=function(b){Y=b},this.getClearColor=function(b){return b.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(b=!0,D=!0,G=!0){let V=0;if(b){let k=!1;if(R!==null){let dt=R.texture.format;k=dt===Wu||dt===Vu||dt===Gu}if(k){let dt=R.texture.type,Mt=dt===ai||dt===ii||dt===Zl||dt===Ri||dt===Hu||dt===ku,Ct=ee.getClearColor(),Dt=ee.getClearAlpha(),Vt=Ct.r,Ot=Ct.g,Ft=Ct.b;Mt?(f[0]=Vt,f[1]=Ot,f[2]=Ft,f[3]=Dt,F.clearBufferuiv(F.COLOR,0,f)):(g[0]=Vt,g[1]=Ot,g[2]=Ft,g[3]=Dt,F.clearBufferiv(F.COLOR,0,g))}else V|=F.COLOR_BUFFER_BIT}D&&(V|=F.DEPTH_BUFFER_BIT),G&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",L,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),pt.dispose(),At.dispose(),Ut.dispose(),y.dispose(),B.dispose(),tt.dispose(),kt.dispose(),te.dispose(),_t.dispose(),Wt.dispose(),Wt.removeEventListener("sessionstart",ke),Wt.removeEventListener("sessionend",le),ut&&(ut.dispose(),ut=null),Ge.stop()};function at(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let b=Zt.autoReset,D=Q.enabled,G=Q.autoUpdate,V=Q.needsUpdate,k=Q.type;pe(),Zt.autoReset=b,Q.enabled=D,Q.autoUpdate=G,Q.needsUpdate=V,Q.type=k}function ct(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ht(b){let D=b.target;D.removeEventListener("dispose",ht),Lt(D)}function Lt(b){Rt(b),Ut.remove(b)}function Rt(b){let D=Ut.get(b).programs;D!==void 0&&(D.forEach(function(G){_t.releaseProgram(G)}),b.isShaderMaterial&&_t.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,G,V,k,dt){D===null&&(D=yt);let Mt=k.isMesh&&k.matrixWorld.determinant()<0,Ct=kd(b,D,G,V,k);xt.setMaterial(V,Mt);let Dt=G.index,Vt=1;if(V.wireframe===!0){if(Dt=$.getWireframeAttribute(G),Dt===void 0)return;Vt=2}let Ot=G.drawRange,Ft=G.attributes.position,ge=Ot.start*Vt,Ze=(Ot.start+Ot.count)*Vt;dt!==null&&(ge=Math.max(ge,dt.start*Vt),Ze=Math.min(Ze,(dt.start+dt.count)*Vt)),Dt!==null?(ge=Math.max(ge,0),Ze=Math.min(Ze,Dt.count)):Ft!=null&&(ge=Math.max(ge,0),Ze=Math.min(Ze,Ft.count));let we=Ze-ge;if(we<0||we===1/0)return;kt.setup(k,V,Ct,G,Dt);let An,fe=Nt;if(Dt!==null&&(An=K.get(Dt),fe=Et,fe.setIndex(An)),k.isMesh)V.wireframe===!0?(xt.setLineWidth(V.wireframeLinewidth*wt()),fe.setMode(F.LINES)):fe.setMode(F.TRIANGLES);else if(k.isLine){let Xt=V.linewidth;Xt===void 0&&(Xt=1),xt.setLineWidth(Xt*wt()),k.isLineSegments?fe.setMode(F.LINES):k.isLineLoop?fe.setMode(F.LINE_LOOP):fe.setMode(F.LINE_STRIP)}else k.isPoints?fe.setMode(F.POINTS):k.isSprite&&fe.setMode(F.TRIANGLES);if(k.isBatchedMesh)fe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)fe.renderInstances(ge,we,k.count);else if(G.isInstancedBufferGeometry){let Xt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,bo=Math.min(G.instanceCount,Xt);fe.renderInstances(ge,we,bo)}else fe.render(ge,we)};function ae(b,D,G){b.transparent===!0&&b.side===Be&&b.forceSinglePass===!1?(b.side=He,b.needsUpdate=!0,zr(b,D,G),b.side=oi,b.needsUpdate=!0,zr(b,D,G),b.side=Be):zr(b,D,G)}this.compile=function(b,D,G=null){G===null&&(G=b),m=At.get(G),m.init(),v.push(m),G.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),b!==G&&b.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights(x._useLegacyLights);let V=new Set;return b.traverse(function(k){let dt=k.material;if(dt)if(Array.isArray(dt))for(let Mt=0;Mt<dt.length;Mt++){let Ct=dt[Mt];ae(Ct,G,k),V.add(Ct)}else ae(dt,G,k),V.add(dt)}),v.pop(),m=null,V},this.compileAsync=function(b,D,G=null){let V=this.compile(b,D,G);return new Promise(k=>{function dt(){if(V.forEach(function(Mt){Ut.get(Mt).currentProgram.isReady()&&V.delete(Mt)}),V.size===0){k(b);return}setTimeout(dt,10)}St.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let oe=null;function Te(b){oe&&oe(b)}function ke(){Ge.stop()}function le(){Ge.start()}let Ge=new Ku;Ge.setAnimationLoop(Te),typeof self<"u"&&Ge.setContext(self),this.setAnimationLoop=function(b){oe=b,Wt.setAnimationLoop(b),b===null?Ge.stop():Ge.start()},Wt.addEventListener("sessionstart",ke),Wt.addEventListener("sessionend",le),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Wt.enabled===!0&&Wt.isPresenting===!0&&(Wt.cameraAutoUpdate===!0&&Wt.updateCamera(D),D=Wt.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,D,R),m=At.get(b,v.length),m.init(),v.push(m),st.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),C.setFromProjectionMatrix(st),nt=this.localClippingEnabled,z=zt.init(this.clippingPlanes,nt),_=pt.get(b,d.length),_.init(),d.push(_),gn(b,D,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(j,Y),this.info.render.frame++,z===!0&&zt.beginShadows();let G=m.state.shadowsArray;if(Q.render(G,b,D),z===!0&&zt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ee.render(_,b),m.setupLights(x._useLegacyLights),D.isArrayCamera){let V=D.cameras;for(let k=0,dt=V.length;k<dt;k++){let Mt=V[k];qc(_,b,Mt,Mt.viewport)}}else qc(_,b,D);R!==null&&(E.updateMultisampleRenderTarget(R),E.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(x,b,D),kt.resetDefaultState(),N=-1,M=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,d.pop(),d.length>0?_=d[d.length-1]:_=null};function gn(b,D,G,V){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||C.intersectsSprite(b)){V&&Tt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(st);let Mt=tt.update(b),Ct=b.material;Ct.visible&&_.push(b,Mt,Ct,G,Tt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||C.intersectsObject(b))){let Mt=tt.update(b),Ct=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Tt.copy(b.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Tt.copy(Mt.boundingSphere.center)),Tt.applyMatrix4(b.matrixWorld).applyMatrix4(st)),Array.isArray(Ct)){let Dt=Mt.groups;for(let Vt=0,Ot=Dt.length;Vt<Ot;Vt++){let Ft=Dt[Vt],ge=Ct[Ft.materialIndex];ge&&ge.visible&&_.push(b,Mt,ge,G,Tt.z,Ft)}}else Ct.visible&&_.push(b,Mt,Ct,G,Tt.z,null)}}let dt=b.children;for(let Mt=0,Ct=dt.length;Mt<Ct;Mt++)gn(dt[Mt],D,G,V)}function qc(b,D,G,V){let k=b.opaque,dt=b.transmissive,Mt=b.transparent;m.setupLightsView(G),z===!0&&zt.setGlobalState(x.clippingPlanes,G),dt.length>0&&Hd(k,dt,D,G),V&&xt.viewport(T.copy(V)),k.length>0&&Or(k,D,G),dt.length>0&&Or(dt,D,G),Mt.length>0&&Or(Mt,D,G),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Hd(b,D,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let dt=It.isWebGL2;ut===null&&(ut=new Hn(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")?tr:ai,minFilter:Qs,samples:dt?4:0})),x.getDrawingBufferSize(vt),dt?ut.setSize(vt.x,vt.y):ut.setSize(gl(vt.x),gl(vt.y));let Mt=x.getRenderTarget();x.setRenderTarget(ut),x.getClearColor(it),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear();let Ct=x.toneMapping;x.toneMapping=ri,Or(b,G,V),E.updateMultisampleRenderTarget(ut),E.updateRenderTargetMipmap(ut);let Dt=!1;for(let Vt=0,Ot=D.length;Vt<Ot;Vt++){let Ft=D[Vt],ge=Ft.object,Ze=Ft.geometry,we=Ft.material,An=Ft.group;if(we.side===Be&&ge.layers.test(V.layers)){let fe=we.side;we.side=He,we.needsUpdate=!0,Yc(ge,G,V,Ze,we,An),we.side=fe,we.needsUpdate=!0,Dt=!0}}Dt===!0&&(E.updateMultisampleRenderTarget(ut),E.updateRenderTargetMipmap(ut)),x.setRenderTarget(Mt),x.setClearColor(it,U),x.toneMapping=Ct}function Or(b,D,G){let V=D.isScene===!0?D.overrideMaterial:null;for(let k=0,dt=b.length;k<dt;k++){let Mt=b[k],Ct=Mt.object,Dt=Mt.geometry,Vt=V===null?Mt.material:V,Ot=Mt.group;Ct.layers.test(G.layers)&&Yc(Ct,D,G,Dt,Vt,Ot)}}function Yc(b,D,G,V,k,dt){b.onBeforeRender(x,D,G,V,k,dt),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(x,D,G,V,b,dt),k.transparent===!0&&k.side===Be&&k.forceSinglePass===!1?(k.side=He,k.needsUpdate=!0,x.renderBufferDirect(G,D,V,k,b,dt),k.side=oi,k.needsUpdate=!0,x.renderBufferDirect(G,D,V,k,b,dt),k.side=Be):x.renderBufferDirect(G,D,V,k,b,dt),b.onAfterRender(x,D,G,V,k,dt)}function zr(b,D,G){D.isScene!==!0&&(D=yt);let V=Ut.get(b),k=m.state.lights,dt=m.state.shadowsArray,Mt=k.state.version,Ct=_t.getParameters(b,k.state,dt,D,G),Dt=_t.getProgramCacheKey(Ct),Vt=V.programs;V.environment=b.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(b.isMeshStandardMaterial?B:y).get(b.envMap||V.environment),Vt===void 0&&(b.addEventListener("dispose",ht),Vt=new Map,V.programs=Vt);let Ot=Vt.get(Dt);if(Ot!==void 0){if(V.currentProgram===Ot&&V.lightsStateVersion===Mt)return $c(b,Ct),Ot}else Ct.uniforms=_t.getUniforms(b),b.onBuild(G,Ct,x),b.onBeforeCompile(Ct,x),Ot=_t.acquireProgram(Ct,Dt),Vt.set(Dt,Ot),V.uniforms=Ct.uniforms;let Ft=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ft.clippingPlanes=zt.uniform),$c(b,Ct),V.needsLights=Vd(b),V.lightsStateVersion=Mt,V.needsLights&&(Ft.ambientLightColor.value=k.state.ambient,Ft.lightProbe.value=k.state.probe,Ft.directionalLights.value=k.state.directional,Ft.directionalLightShadows.value=k.state.directionalShadow,Ft.spotLights.value=k.state.spot,Ft.spotLightShadows.value=k.state.spotShadow,Ft.rectAreaLights.value=k.state.rectArea,Ft.ltc_1.value=k.state.rectAreaLTC1,Ft.ltc_2.value=k.state.rectAreaLTC2,Ft.pointLights.value=k.state.point,Ft.pointLightShadows.value=k.state.pointShadow,Ft.hemisphereLights.value=k.state.hemi,Ft.directionalShadowMap.value=k.state.directionalShadowMap,Ft.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ft.spotShadowMap.value=k.state.spotShadowMap,Ft.spotLightMatrix.value=k.state.spotLightMatrix,Ft.spotLightMap.value=k.state.spotLightMap,Ft.pointShadowMap.value=k.state.pointShadowMap,Ft.pointShadowMatrix.value=k.state.pointShadowMatrix),V.currentProgram=Ot,V.uniformsList=null,Ot}function jc(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=fs.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function $c(b,D){let G=Ut.get(b);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function kd(b,D,G,V,k){D.isScene!==!0&&(D=yt),E.resetTextureUnits();let dt=D.fog,Mt=V.isMeshStandardMaterial?D.environment:null,Ct=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Bn,Dt=(V.isMeshStandardMaterial?B:y).get(V.envMap||Mt),Vt=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ot=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ft=!!G.morphAttributes.position,ge=!!G.morphAttributes.normal,Ze=!!G.morphAttributes.color,we=ri;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(we=x.toneMapping);let An=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,fe=An!==void 0?An.length:0,Xt=Ut.get(V),bo=m.state.lights;if(z===!0&&(nt===!0||b!==M)){let Qe=b===M&&V.id===N;zt.setState(V,b,Qe)}let me=!1;V.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==bo.state.version||Xt.outputColorSpace!==Ct||k.isBatchedMesh&&Xt.batching===!1||!k.isBatchedMesh&&Xt.batching===!0||k.isInstancedMesh&&Xt.instancing===!1||!k.isInstancedMesh&&Xt.instancing===!0||k.isSkinnedMesh&&Xt.skinning===!1||!k.isSkinnedMesh&&Xt.skinning===!0||k.isInstancedMesh&&Xt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Xt.instancingColor===!1&&k.instanceColor!==null||Xt.envMap!==Dt||V.fog===!0&&Xt.fog!==dt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==zt.numPlanes||Xt.numIntersection!==zt.numIntersection)||Xt.vertexAlphas!==Vt||Xt.vertexTangents!==Ot||Xt.morphTargets!==Ft||Xt.morphNormals!==ge||Xt.morphColors!==Ze||Xt.toneMapping!==we||It.isWebGL2===!0&&Xt.morphTargetsCount!==fe)&&(me=!0):(me=!0,Xt.__version=V.version);let xi=Xt.currentProgram;me===!0&&(xi=zr(V,D,k));let Zc=!1,Hs=!1,So=!1,Ne=xi.getUniforms(),vi=Xt.uniforms;if(xt.useProgram(xi.program)&&(Zc=!0,Hs=!0,So=!0),V.id!==N&&(N=V.id,Hs=!0),Zc||M!==b){Ne.setValue(F,"projectionMatrix",b.projectionMatrix),Ne.setValue(F,"viewMatrix",b.matrixWorldInverse);let Qe=Ne.map.cameraPosition;Qe!==void 0&&Qe.setValue(F,Tt.setFromMatrixPosition(b.matrixWorld)),It.logarithmicDepthBuffer&&Ne.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ne.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Hs=!0,So=!0)}if(k.isSkinnedMesh){Ne.setOptional(F,k,"bindMatrix"),Ne.setOptional(F,k,"bindMatrixInverse");let Qe=k.skeleton;Qe&&(It.floatVertexTextures?(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ne.setValue(F,"boneTexture",Qe.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(Ne.setOptional(F,k,"batchingTexture"),Ne.setValue(F,"batchingTexture",k._matricesTexture,E));let Eo=G.morphAttributes;if((Eo.position!==void 0||Eo.normal!==void 0||Eo.color!==void 0&&It.isWebGL2===!0)&&Yt.update(k,G,xi),(Hs||Xt.receiveShadow!==k.receiveShadow)&&(Xt.receiveShadow=k.receiveShadow,Ne.setValue(F,"receiveShadow",k.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(vi.envMap.value=Dt,vi.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),Hs&&(Ne.setValue(F,"toneMappingExposure",x.toneMappingExposure),Xt.needsLights&&Gd(vi,So),dt&&V.fog===!0&&lt.refreshFogUniforms(vi,dt),lt.refreshMaterialUniforms(vi,V,Z,q,ut),fs.upload(F,jc(Xt),vi,E)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(fs.upload(F,jc(Xt),vi,E),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ne.setValue(F,"center",k.center),Ne.setValue(F,"modelViewMatrix",k.modelViewMatrix),Ne.setValue(F,"normalMatrix",k.normalMatrix),Ne.setValue(F,"modelMatrix",k.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Qe=V.uniformsGroups;for(let To=0,Wd=Qe.length;To<Wd;To++)if(It.isWebGL2){let Jc=Qe[To];te.update(Jc,xi),te.bind(Jc,xi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return xi}function Gd(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function Vd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,D,G){Ut.get(b.texture).__webglTexture=D,Ut.get(b.depthTexture).__webglTexture=G;let V=Ut.get(b);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||St.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,D){let G=Ut.get(b);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,G=0){R=b,P=D,A=G;let V=!0,k=null,dt=!1,Mt=!1;if(b){let Dt=Ut.get(b);Dt.__useDefaultFramebuffer!==void 0?(xt.bindFramebuffer(F.FRAMEBUFFER,null),V=!1):Dt.__webglFramebuffer===void 0?E.setupRenderTarget(b):Dt.__hasExternalTextures&&E.rebindTextures(b,Ut.get(b.texture).__webglTexture,Ut.get(b.depthTexture).__webglTexture);let Vt=b.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Mt=!0);let Ot=Ut.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ot[D])?k=Ot[D][G]:k=Ot[D],dt=!0):It.isWebGL2&&b.samples>0&&E.useMultisampledRTT(b)===!1?k=Ut.get(b).__webglMultisampledFramebuffer:Array.isArray(Ot)?k=Ot[G]:k=Ot,T.copy(b.viewport),O.copy(b.scissor),X=b.scissorTest}else T.copy(J).multiplyScalar(Z).floor(),O.copy(et).multiplyScalar(Z).floor(),X=ft;if(xt.bindFramebuffer(F.FRAMEBUFFER,k)&&It.drawBuffers&&V&&xt.drawBuffers(b,k),xt.viewport(T),xt.scissor(O),xt.setScissorTest(X),dt){let Dt=Ut.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,Dt.__webglTexture,G)}else if(Mt){let Dt=Ut.get(b.texture),Vt=D||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.__webglTexture,G||0,Vt)}N=-1},this.readRenderTargetPixels=function(b,D,G,V,k,dt,Mt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ct=Ct[Mt]),Ct){xt.bindFramebuffer(F.FRAMEBUFFER,Ct);try{let Dt=b.texture,Vt=Dt.format,Ot=Dt.type;if(Vt!==nn&&gt.convert(Vt)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ft=Ot===tr&&(St.has("EXT_color_buffer_half_float")||It.isWebGL2&&St.has("EXT_color_buffer_float"));if(Ot!==ai&&gt.convert(Ot)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ot===On&&(It.isWebGL2||St.has("OES_texture_float")||St.has("WEBGL_color_buffer_float")))&&!Ft){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-V&&G>=0&&G<=b.height-k&&F.readPixels(D,G,V,k,gt.convert(Vt),gt.convert(Ot),dt)}finally{let Dt=R!==null?Ut.get(R).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,Dt)}}},this.copyFramebufferToTexture=function(b,D,G=0){let V=Math.pow(2,-G),k=Math.floor(D.image.width*V),dt=Math.floor(D.image.height*V);E.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,b.x,b.y,k,dt),xt.unbindTexture()},this.copyTextureToTexture=function(b,D,G,V=0){let k=D.image.width,dt=D.image.height,Mt=gt.convert(G.format),Ct=gt.convert(G.type);E.setTexture2D(G,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment),D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,V,b.x,b.y,k,dt,Mt,Ct,D.image.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,V,b.x,b.y,D.mipmaps[0].width,D.mipmaps[0].height,Mt,D.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,V,b.x,b.y,Mt,Ct,D.image),V===0&&G.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),xt.unbindTexture()},this.copyTextureToTexture3D=function(b,D,G,V,k=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let dt=b.max.x-b.min.x+1,Mt=b.max.y-b.min.y+1,Ct=b.max.z-b.min.z+1,Dt=gt.convert(V.format),Vt=gt.convert(V.type),Ot;if(V.isData3DTexture)E.setTexture3D(V,0),Ot=F.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)E.setTexture2DArray(V,0),Ot=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);let Ft=F.getParameter(F.UNPACK_ROW_LENGTH),ge=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ze=F.getParameter(F.UNPACK_SKIP_PIXELS),we=F.getParameter(F.UNPACK_SKIP_ROWS),An=F.getParameter(F.UNPACK_SKIP_IMAGES),fe=G.isCompressedTexture?G.mipmaps[k]:G.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,fe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,b.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,b.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,b.min.z),G.isDataTexture||G.isData3DTexture?F.texSubImage3D(Ot,k,D.x,D.y,D.z,dt,Mt,Ct,Dt,Vt,fe.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),F.compressedTexSubImage3D(Ot,k,D.x,D.y,D.z,dt,Mt,Ct,Dt,fe.data)):F.texSubImage3D(Ot,k,D.x,D.y,D.z,dt,Mt,Ct,Dt,Vt,fe),F.pixelStorei(F.UNPACK_ROW_LENGTH,Ft),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ge),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ze),F.pixelStorei(F.UNPACK_SKIP_ROWS,we),F.pixelStorei(F.UNPACK_SKIP_IMAGES,An),k===0&&V.generateMipmaps&&F.generateMipmap(Ot),xt.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),xt.unbindTexture()},this.resetState=function(){P=0,A=0,R=null,xt.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Jl?"display-p3":"srgb",e.unpackColorSpace=ne.workingColorSpace===Xa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Qt?Pi:qu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Pi?Qt:Bn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Il=class extends ir{};Il.prototype.isWebGL1Renderer=!0;var Ia=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new mt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ci=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},La=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ve=new I,sr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Nn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ht(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rr=class extends kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},is,Xs=new I,ss=new I,rs=new I,as=new bt,qs=new bt,rf=new jt,aa=new I,Ys=new I,oa=new I,yu=new bt,il=new bt,Mu=new bt,Ua=class extends ye{constructor(t=new rr){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new La(e,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new sr(n,3,0,!1)),is.setAttribute("uv",new sr(n,2,3,!1))}this.geometry=is,this.material=t,this.center=new bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),rf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-rs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;la(aa.set(-.5,-.5,0),rs,a,ss,s,r),la(Ys.set(.5,-.5,0),rs,a,ss,s,r),la(oa.set(.5,.5,0),rs,a,ss,s,r),yu.set(0,0),il.set(1,0),Mu.set(1,1);let o=t.ray.intersectTriangle(aa,Ys,oa,!1,Xs);if(o===null&&(la(Ys.set(-.5,.5,0),rs,a,ss,s,r),il.set(0,1),o=t.ray.intersectTriangle(aa,oa,Ys,!1,Xs),o===null))return;let l=t.ray.origin.distanceTo(Xs);l<t.near||l>t.far||e.push({distance:l,point:Xs.clone(),uv:Ai.getInterpolation(Xs,aa,Ys,oa,yu,il,Mu,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function la(i,t,e,n,s,r){as.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qs.x=r*as.x-s*as.y,qs.y=s*as.x+r*as.y):qs.copy(as),i.copy(t),i.x+=qs.x,i.y+=qs.y,i.applyMatrix4(rf)}var bu=new I,Su=new se,Eu=new se,Fx=new I,Tu=new jt,ca=new I,sl=new rn,wu=new jt,rl=new _s,Da=class extends Bt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sh,this.bindMatrix=new jt,this.bindMatrixInverse=new jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new vn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ca),this.boundingBox.expandByPoint(ca)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ca),this.boundingSphere.expandByPoint(ca)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sl.copy(this.boundingSphere),sl.applyMatrix4(s),t.ray.intersectsSphere(sl)!==!1&&(wu.copy(s).invert(),rl.copy(t.ray).applyMatrix4(wu),!(this.boundingBox!==null&&rl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,rl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new se,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===sh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Su.fromBufferAttribute(s.attributes.skinIndex,t),Eu.fromBufferAttribute(s.attributes.skinWeight,t),bu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Eu.getComponent(r);if(a!==0){let o=Su.getComponent(r);Tu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Fx.copy(bu).applyMatrix4(Tu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}},ar=class extends ye{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ll=class extends Le{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ie,h=Ie,u,p){super(null,a,o,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Au=new jt,Bx=new jt,Na=class i{constructor(t=[],e=[]){this.uuid=Fn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Bx;Au.multiplyMatrices(o,e[r]),Au.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ll(e,t,t,nn,On);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ar),this.bones.push(a),this.boneInverses.push(new jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},or=class extends Ht{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},os=new jt,Ru=new jt,ha=[],Cu=new vn,Hx=new jt,js=new Bt,$s=new rn,Oa=class extends Bt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new or(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Cu.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(Cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),$s.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union($s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),t.ray.intersectsSphere($s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,os),Ru.multiplyMatrices(n,os),js.matrixWorld=Ru,js.raycast(t,ha);for(let a=0,o=ha.length;a<o;a++){let l=ha[a];l.instanceId=r,l.object=this,e.push(l)}ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new or(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var lr=class extends kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pu=new jt,Ul=new _s,ua=new rn,fa=new I,Ms=class extends ye{constructor(t=new re,e=new lr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,t.ray.intersectsSphere(ua)===!1)return;Pu.copy(s).invert(),Ul.copy(t.ray).applyMatrix4(Pu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=p,_=f;g<_;g++){let m=c.getX(g);fa.fromBufferAttribute(u,m),Iu(fa,m,l,s,t,e,this)}}else{let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=p,_=f;g<_;g++)fa.fromBufferAttribute(u,g),Iu(fa,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Iu(i,t,e,n,s,r,a){let o=Ul.distanceSqToPoint(i);if(o<e){let l=new I;Ul.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var an=class extends Le{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bs=class i extends re{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Fe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,p=new bt,f=new I,g=new I,_=new I,m=0,d=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,f.x=d*1,f.y=-m,f.z=d*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,f.x=d*1,f.y=-m,f.z=d*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=e;v++){let x=n+v*h*s,w=Math.sin(x),P=Math.cos(x);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*w,u.y=t[A].y,u.z=t[A].x*P,a.push(u.x,u.y,u.z),p.x=v/e,p.y=A/(t.length-1),o.push(p.x,p.y);let R=l[3*A+0]*w,N=l[3*A+1],M=l[3*A+0]*P;c.push(R,N,M)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){let w=x+v*t.length,P=w,A=w+t.length,R=w+t.length+1,N=w+1;r.push(P,A,N),r.push(R,N,A)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var cr=class i extends re{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],g=0,_=[],m=n/2,d=0;v(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(f,2));function v(){let w=new I,P=new I,A=0,R=(e-t)/n;for(let N=0;N<=r;N++){let M=[],T=N/r,O=T*(e-t)+t;for(let X=0;X<=s;X++){let it=X/s,U=it*l+o,H=Math.sin(U),q=Math.cos(U);P.x=O*H,P.y=-T*n+m,P.z=O*q,u.push(P.x,P.y,P.z),w.set(H,R,q).normalize(),p.push(w.x,w.y,w.z),f.push(it,1-T),M.push(g++)}_.push(M)}for(let N=0;N<s;N++)for(let M=0;M<r;M++){let T=_[M][N],O=_[M+1][N],X=_[M+1][N+1],it=_[M][N+1];h.push(T,O,it),h.push(O,X,it),A+=6}c.addGroup(d,A,0),d+=A}function x(w){let P=g,A=new bt,R=new I,N=0,M=w===!0?t:e,T=w===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,m*T,0),p.push(0,T,0),f.push(.5,.5),g++;let O=g;for(let X=0;X<=s;X++){let U=X/s*l+o,H=Math.cos(U),q=Math.sin(U);R.x=M*q,R.y=m*T,R.z=M*H,u.push(R.x,R.y,R.z),p.push(0,T,0),A.x=H*.5+.5,A.y=q*.5*T+.5,f.push(A.x,A.y),g++}for(let X=0;X<s;X++){let it=P+X,U=O+X;w===!0?h.push(U,U+1,it):h.push(U+1,U,it),N+=3}c.addGroup(d,N,w===!0?1:2),d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hr=class i extends cr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},za=class i extends re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let x=new I,w=new I,P=new I;for(let A=0;A<e.length;A+=3)f(e[A+0],x),f(e[A+1],w),f(e[A+2],P),l(x,w,P,v)}function l(v,x,w,P){let A=P+1,R=[];for(let N=0;N<=A;N++){R[N]=[];let M=v.clone().lerp(w,N/A),T=x.clone().lerp(w,N/A),O=A-N;for(let X=0;X<=O;X++)X===0&&N===A?R[N][X]=M:R[N][X]=M.clone().lerp(T,X/O)}for(let N=0;N<A;N++)for(let M=0;M<2*(A-N)-1;M++){let T=Math.floor(M/2);M%2===0?(p(R[N][T+1]),p(R[N+1][T]),p(R[N][T])):(p(R[N][T+1]),p(R[N+1][T+1]),p(R[N+1][T]))}}function c(v){let x=new I;for(let w=0;w<r.length;w+=3)x.x=r[w+0],x.y=r[w+1],x.z=r[w+2],x.normalize().multiplyScalar(v),r[w+0]=x.x,r[w+1]=x.y,r[w+2]=x.z}function h(){let v=new I;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let w=m(v)/2/Math.PI+.5,P=d(v)/Math.PI+.5;a.push(w,1-P)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let x=a[v+0],w=a[v+2],P=a[v+4],A=Math.max(x,w,P),R=Math.min(x,w,P);A>.9&&R<.1&&(x<.2&&(a[v+0]+=1),w<.2&&(a[v+2]+=1),P<.2&&(a[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function f(v,x){let w=v*3;x.x=t[w+0],x.y=t[w+1],x.z=t[w+2]}function g(){let v=new I,x=new I,w=new I,P=new I,A=new bt,R=new bt,N=new bt;for(let M=0,T=0;M<r.length;M+=9,T+=6){v.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),w.set(r[M+6],r[M+7],r[M+8]),A.set(a[T+0],a[T+1]),R.set(a[T+2],a[T+3]),N.set(a[T+4],a[T+5]),P.copy(v).add(x).add(w).divideScalar(3);let O=m(P);_(A,T+0,v,O),_(R,T+2,x,O),_(N,T+4,w,O)}}function _(v,x,w,P){P<0&&v.x===1&&(a[x]=v.x-1),w.x===0&&w.z===0&&(a[x]=P/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Fa=class i extends za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ba=class i extends za{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var yn=class i extends re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,p=new I,f=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){let v=[],x=d/n,w=0;d===0&&a===0?w=.5/e:d===n&&l===Math.PI&&(w=-.5/e);for(let P=0;P<=e;P++){let A=P/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),m.push(A+w,1-x),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let x=h[d][v+1],w=h[d][v],P=h[d+1][v],A=h[d+1][v+1];(d!==0||a>0)&&f.push(x,w,A),(d!==n-1||l<Math.PI)&&f.push(w,P,A)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ha=class i extends re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new I,u=new I,p=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,d=(s+1)*(f-1)+g,v=(s+1)*f+g;a.push(_,m,v),a.push(m,d,v)}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Xe=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vn=class extends Xe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function da(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function kx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dl=class extends Ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lh:r=t,o=2*e-n;break;case Uh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:a=t,l=2*n-e;break;case Uh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,d=-p*m+2*p*_-p*g,v=(1+p)*m+(-1.5-2*p)*_+(-.5+p)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,w=f*m-f*_;for(let P=0;P!==o;++P)r[P]=d*a[h+P]+v*a[c+P]+x*a[l+P]+w*a[u+P];return r}},Nl=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},Ol=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=da(e,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:da(t.times,Array),values:da(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ma:e=this.InterpolantFactoryMethodDiscrete;break;case ga:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&kx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,p=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[p+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,p=a*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=ga;var Ii=class extends dn{};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=ma;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends dn{};zl.prototype.ValueTypeName="color";var Fl=class extends dn{};Fl.prototype.ValueTypeName="number";var Bl=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ur=class extends dn{InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};ur.prototype.ValueTypeName="quaternion";ur.prototype.DefaultInterpolation=ga;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends dn{};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=ma;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends dn{};Hl.prototype.ValueTypeName="vector";var kl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Gx=new kl,Gl=class{constructor(t){this.manager=t!==void 0?t:Gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Es=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},al=new jt,Lu=new I,Uu=new I,ka=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lu),Uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uu),e.updateMatrixWorld(),al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Du=new jt,Zs=new I,ol=new I,Vl=class extends ka{constructor(){super(new Re(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Zs),ol.copy(n.position),ol.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ol),n.updateMatrixWorld(),s.makeTranslation(-Zs.x,-Zs.y,-Zs.z),Du.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du)}},Ga=class extends fr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Wl=class extends ka{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Wl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ql="\\[\\]\\.:\\/",Vx=new RegExp("["+Ql+"]","g"),tc="[^"+Ql+"]",Wx="[^"+Ql.replace("\\.","")+"]",Xx=/((?:WC+[\/:])*)/.source.replace("WC",tc),qx=/(WCOD+)?/.source.replace("WCOD",Wx),Yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc),jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc),$x=new RegExp("^"+Xx+qx+Yx+jx+"$"),Zx=["material","materials","bones","map"],Xl=class{constructor(t,e,n){let s=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vx,"")}static parseTrackName(t){let e=$x.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=Xl;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yv=new Float32Array(1);var Va=class{constructor(t,e,n=0,s=1/0){this.ray=new _s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return ql(t,this,n,e),n.sort(Nu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ql(t[s],this,n,e);return n.sort(Nu),n}};function Nu(i,t){return i.distance-t.distance}function ql(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)ql(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yl);function af(i,t=2){let e=new ir({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1});return e.debug.checkShaderErrors=!1,e.outputColorSpace=Qt,e.toneMapping=$l,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=jl,e.setPixelRatio(Math.min(devicePixelRatio||1,t)),e}function of(i){let t=new ci,e=(a,o,l,c)=>{let h=new Bt(new Gn(...c),new _e({color:new mt(a).multiplyScalar(o),side:Be}));h.position.set(...l),t.add(h)},n=new Bt(new yn(20,24,16),new Ye({side:He,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 c=mix(vec3(.62,.46,.44),vec3(.78,.74,.92),smoothstep(-.5,.7,p.y));gl_FragColor=vec4(c*.82,1.);}"}));t.add(n),e("#fff6ea",9,[0,12,0],[9,.2,5]),e("#ffe2f0",5,[-13,5,4],[.2,7,5]),e("#d9e6ff",5,[12,6,-5],[.2,7,6]),e("#ffffff",6,[3,7,13],[7,3,.2]);let s=new ys(i),r=s.fromScene(t,.025).texture;return s.dispose(),r}function lf(i,t=8,e=2048){let n=new Ts("#fff0dc",3);n.castShadow=!0,n.shadow.mapSize.set(e,e);let s=n.shadow.camera;s.left=s.bottom=-t,s.right=s.top=t,s.near=1,s.far=32,n.shadow.bias=-4e-4,n.shadow.normalBias=.025,n.shadow.radius=4,i.add(n,n.target);let r=new Es("#fff4fb","#c98a92",.35);return i.add(r),n.seguir=(a,o)=>{let l=t*2/e;a=Math.round(a/l)*l,o=Math.round(o/l)*l,n.position.set(a-5.5,13,o+6.5),n.target.position.set(a,0,o)},n.seguir(0,0),n}var Wn={},As=[],df=[],pf;var Pe={},cf=i=>new mt(i),Mn=i=>i[Math.floor(Math.random()*i.length)];async function mf(i="datos/",t=e=>e){let[e,n]=await Promise.all([fetch(t(i+"cuerpos.json")).then(r=>r.json()),fetch(t(i+"cuerpos.bin")).then(r=>r.arrayBuffer())]);As=e.huesos;for(let r of e.mallas){let a=new Int16Array(n,r.p,r.v*4),o=new Float32Array(r.v*3),l=new Float32Array(r.v*3),c=new Int8Array(n,r.nn,r.v*4);for(let h=0;h<r.v;h++)for(let u=0;u<3;u++)o[h*3+u]=a[h*4+u]/16e3,l[h*3+u]=c[h*4+u]/127;Wn[r.n]={v:r.v,P:o,N:l,C:new Uint8Array(n,r.c,r.v*4),J:new Uint8Array(n,r.j,r.v*4),W:new Uint8Array(n,r.w,r.v*4),T:new Uint16Array(n,r.i,r.t),dedos:r.dedos,grilla:r.grilla}}pf=Jx(new Xe({vertexColors:!0,roughness:.66,metalness:0,envMapIntensity:.9})),df=[["#5b3a22",1],["#2f6e4f",1],["#3a6ea5",1],["#4a2c18",0],["#2b2320",1]].map(([r,a])=>Kx(r,a));let s=await Promise.all(["img/mise.png","img/m.png"].map(r=>new Promise(a=>{let o=new Image;o.onload=()=>a(o),o.onerror=()=>a(null),o.src=t(r)})));Pe.mise=nc(Ya(s[0])),Pe.m=nc(Ya(s[1]));for(let r of["robotLogo","robotM","logoVestido","logoRemera"])Pe[r]=ec(r);Pe.cara=[0,1,2,3,4,5].map(r=>ec("cara",r)),Pe.robotCara=[0,1,2,3].map(r=>ec("robotCara",r,4,1)),Pe.matRobot=new _e({map:Qx(),transparent:!0,depthWrite:!1,toneMapped:!1})}var gf=i=>Wn[i],Ya=i=>{let t=new Le(i);return t.colorSpace=Qt,t.anisotropy=4,t.needsUpdate=!0,t},nc=i=>new Xe({map:i,transparent:!0,depthWrite:!1,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function Jx(i,t=.34){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float bor = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.2); outgoingLight += diffuseColor.rgb * bor * ${t.toFixed(2)} * vec3(1.0,.93,1.06);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"blando"+t,i}function ec(i,t=0,e=3,n=2){let s=Wn[i],[r,a]=s.grilla,o=[],l=new re;!["cara","robotCara"].includes(i)&&(e=n=1);let h=t%e,u=n-1-Math.floor(t/e);for(let g=0;g<=a;g++)for(let _=0;_<=r;_++)o.push((h+_/r)/e,(u+g/a)/n);let p=As[Wn[i].J[0]].a,f=Wn[i].P.slice();for(let g=0;g<f.length;g+=3)f[g]-=p[0],f[g+1]-=p[1],f[g+2]-=p[2];return l.setAttribute("position",new Ht(f,3)),l.setAttribute("normal",new Ht(s.N,3)),l.setAttribute("uv",new Kt(o,2)),l.setIndex(new Ht(s.T,1)),l}function Kx(i,t){let s=document.createElement("canvas");s.width=340*3,s.height=268*2;let r=s.getContext("2d"),a=(c,h,u)=>{let p=c<170?-1:1;if(r.save(),r.translate(c,h),r.lineCap="round",u===1||u===2){if(r.strokeStyle="#33211c",r.lineWidth=8,r.beginPath(),u===2?r.arc(0,11,22,Math.PI*1.13,Math.PI*1.87):r.arc(0,-13,23,Math.PI*.16,Math.PI*.84),r.stroke(),t){r.lineWidth=5;let m=u===2?[[20,1,31,-5],[13,-8,21,-17]]:[[19,1,30,7],[12,7,19,15]];for(let[d,v,x,w]of m)r.beginPath(),r.moveTo(d*p,v),r.lineTo(x*p,w),r.stroke()}r.restore();return}let f=u===4?1.13:u===5?.82:1;r.scale(1,f),r.fillStyle="#fff",r.beginPath(),r.ellipse(0,0,25,30,0,0,7),r.fill(),r.save(),r.clip();let g=r.createRadialGradient(0,8,2,0,0,25);g.addColorStop(0,hf(i,1.75)),g.addColorStop(.6,i),g.addColorStop(1,hf(i,.45)),r.fillStyle=g,r.beginPath(),r.ellipse(-p*1.5,1,21,25,0,0,7),r.fill(),r.fillStyle="#140c0a",r.beginPath(),r.ellipse(-p*1.5,0,11,14,0,0,7),r.fill();let _=r.createLinearGradient(0,-30,0,-8);if(_.addColorStop(0,"rgba(50,25,30,.6)"),_.addColorStop(1,"rgba(50,25,30,0)"),r.fillStyle=_,r.fillRect(-30,-32,60,26),u===5&&(r.fillStyle="rgba(0,0,0,0)"),r.restore(),r.fillStyle="#fff",r.beginPath(),r.ellipse(-8,-10,7.5,8.5,0,0,7),r.fill(),r.beginPath(),r.arc(8,11,3.8,0,7),r.fill(),r.strokeStyle="#2a1815",r.lineWidth=t?8:6,r.beginPath(),r.ellipse(0,1,26,30,0,Math.PI*1.08,Math.PI*1.92),r.stroke(),t){r.lineWidth=5.5;for(let[m,d,v,x]of[[23,-14,36,-22],[17,-23,27,-35]])r.beginPath(),r.moveTo(m*p,d),r.quadraticCurveTo(v*p*.92,d-1,v*p,x),r.stroke()}r.restore()};for(let c=0;c<6;c++){r.save(),r.translate(c%3*340,Math.floor(c/3)*268),r.beginPath(),r.rect(0,0,340,268),r.clip();let h=340/2;for(let f of[-1,1]){let g=r.createRadialGradient(h+f*104,164,2,h+f*104,164,32);g.addColorStop(0,t?"rgba(255,92,110,.42)":"rgba(235,90,80,.2)"),g.addColorStop(1,"rgba(255,92,110,0)"),r.fillStyle=g,r.fillRect(h+f*104-36,128,72,72),a(h+f*72,112,c),r.strokeStyle="rgba(60,34,26,.92)",r.lineWidth=t?7:11,r.lineCap="round",r.beginPath();let[_,m]={0:[62,58],1:[62,60],2:[56,54],3:[54,68],4:[48,46],5:[74,58]}[c];r.moveTo(h+f*50,_),r.quadraticCurveTo(h+f*74,Math.min(_,m)-10,h+f*98,m+3),r.stroke()}let u=207,p=t?"#d1435b":"#a8504a";r.lineCap="round",r.lineWidth=8,r.strokeStyle=p,c===2?(r.fillStyle="#7a1f2e",r.beginPath(),r.moveTo(h-32,u-10),r.quadraticCurveTo(h,u-4,h+32,u-10),r.quadraticCurveTo(h+24,u+25,h,u+25),r.quadraticCurveTo(h-24,u+25,h-32,u-10),r.fill(),r.save(),r.clip(),r.fillStyle="#fff",r.fillRect(h-32,u-13,64,13),r.fillStyle="#f0788c",r.beginPath(),r.ellipse(h,u+23,17,10,0,0,7),r.fill(),r.restore(),r.lineWidth=6,r.stroke()):c===4?(r.fillStyle="#7a1f2e",r.beginPath(),r.ellipse(h,u+2,11,14,0,0,7),r.fill(),r.stroke()):c===3||c===5?(r.beginPath(),r.moveTo(h-19,u+8),r.quadraticCurveTo(h,u-(c===3?9:3),h+19,u+(c===3?8:3)),r.stroke()):(r.beginPath(),r.moveTo(h-23,u-5),r.quadraticCurveTo(h,u+15,h+23,u-5),r.stroke(),t&&(r.lineWidth=6,r.beginPath(),r.moveTo(h-9,u+9),r.quadraticCurveTo(h,u+13,h+9,u+9),r.stroke())),r.restore()}let o=Ya(s),l=nc(o);return l.roughness=.5,l}var hf=(i,t)=>{let e=new mt(i);return e.r=Math.min(1,e.r*t),e.g=Math.min(1,e.g*t),e.b=Math.min(1,e.b*t),"#"+e.getHexString()};function Qx(){let e=document.createElement("canvas");e.width=256*4,e.height=180;let n=e.getContext("2d");n.strokeStyle=n.fillStyle="#5ff0ff",n.shadowColor="#19c8ff",n.lineCap="round";for(let s=0;s<4;s++){let r=s*256,a=r+256/2;n.save(),n.beginPath(),n.rect(r,0,256,180),n.clip(),n.shadowBlur=16;for(let o of[-1,1])n.lineWidth=9,n.beginPath(),s===0?(n.ellipse(a+o*54,76,15,22,0,0,7),n.fill()):s===1?(n.moveTo(a+o*38,78),n.lineTo(a+o*70,78),n.stroke()):(n.arc(a+o*54,88,20,Math.PI*1.1,Math.PI*1.9),n.stroke()),n.lineWidth=6,n.beginPath(),n.arc(a+o*54,62,30,Math.PI*1.32,Math.PI*1.68),n.stroke();n.lineWidth=7,n.beginPath(),s===2?(n.moveTo(a-26,118),n.quadraticCurveTo(a,122,a+26,118),n.quadraticCurveTo(a+18,148,a,148),n.quadraticCurveTo(a-18,148,a-26,118),n.fill()):(n.arc(a,104,25,Math.PI*.2,Math.PI*.8),n.stroke()),n.restore()}return Ya(e)}function tv(i){let t=0,e=0;for(let[p]of i)t+=p.v,e+=p.T.length;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Uint8Array(t*4),o=new Uint8Array(t*4),l=new Uint16Array(e),c=0,h=0;for(let[p,f]of i){n.set(p.P,c*3),s.set(p.N,c*3),a.set(p.J,c*4),o.set(p.W,c*4);for(let g=0;g<p.T.length;g++)l[h+g]=p.T[g]+c;for(let g=0;g<p.v;g++){let _=f[p.C[g*4+1]]||f[0],m=p.C[g*4]/255,d=(c+g)*3;r[d]=_.r*Math.pow(m,.82),r[d+1]=_.g*m,r[d+2]=_.b*Math.pow(m,.95)}c+=p.v,h+=p.T.length}let u=new re;return u.setAttribute("position",new Ht(n,3)),u.setAttribute("normal",new Ht(s,3)),u.setAttribute("color",new Ht(r,3)),u.setAttribute("skinIndex",new Ht(a,4)),u.setAttribute("skinWeight",new Ht(o,4,!0)),u.setIndex(new Ht(l,1)),u.boundingSphere=new rn(new I(0,.8,0),1.3),u}function ev(){let i=As.map(t=>{let e=new ar;return e.name=t.n,e});return As.forEach((t,e)=>{let n=t.p>=0?As[t.p].a:[0,0,0];i[e].position.set(t.a[0]-n[0],t.a[1]-n[1],t.a[2]-n[2]),t.p>=0&&i[t.p].add(i[e])}),i}var Rs=class{constructor(t){let e=this.raiz=new ue,n=this.B=ev(),s=[];if(this.o=t,this.t=Math.random()*9,this.pose="quieta",this.vel=0,this.carga=0,this.cara=0,this.gesto=0,this.R=n.map(()=>[0,0,0]),this.alto=0,this.robot=!!t.robot,t.robot)s.push([Wn.robot,["#f1f2f6","#0d1018","#8d92a3","#3a3b47","#ffffff"].map(cf)]);else{let o=[t.piel,t.ropa,t.ropa2||t.ropa,t.zapato||"#fff",t.colorPelo,t.detalle||"#ff5fa2"].map(cf);s.push([Wn[t.cuerpo],o]),t.pelo&&s.push([Wn["pelo-"+t.pelo],o]);for(let l of t.extra||[])s.push([Wn["pelo-"+l],o])}let r=this.malla=new Da(tv(s),pf);r.castShadow=!0,r.receiveShadow=!0,r.frustumCulled=!0,r.add(n[0]),r.bind(new Na(n)),e.add(r);let a=(o,l,c)=>{let h=new Bt(o,l);return h.renderOrder=2,n[c].add(h),h};t.robot?(this.mc=a(Pe.robotCara[0],Pe.matRobot,2),a(Pe.robotLogo,Pe.mise,1),a(Pe.robotM,Pe.m,2)):(this.mc=a(Pe.cara[0],df[t.ojos||0],2),/Delantal/.test(t.cuerpo)&&a(t.cuerpo[0]==="v"?Pe.logoVestido:Pe.logoRemera,Pe.mise,1)),e.scale.setScalar(t.escala||1)}expresion(t){this.cara=t}mover(t){this.t+=t;let e=this.t,n=Math.min(this.vel,6),s=this.R,r=this.B,a=r.map(()=>[0,0,0]),o=0,l=Math.sin,c=n>.15,h=e*(this.robot?8.4:9.4)*(.55+Math.min(n,5)*.13),u=c?Math.min(1,.45+n*.16):0,p=this.carga;if(this.pose==="sentada")a[7][0]=a[9][0]=-1.5,a[8][0]=a[10][0]=1.42,a[7][2]=.05,a[9][2]=-.05,o=-.2,a[1][0]=.05+l(e*1.7)*.012,a[3][0]=-.95,a[5][0]=-.95,a[3][2]=-.1,a[5][2]=.1,a[4][0]=-.62,a[6][0]=-.62,a[2][1]=l(e*.7)*.16,a[2][0]=.1+l(e*.9)*.05;else if(this.pose==="espera")a[7][0]=a[9][0]=-1.5,a[8][0]=a[10][0]=1.42,o=-.2,a[3][0]=a[5][0]=-.7,a[4][0]=-.9,a[6][0]=-.9,a[4][2]=-.35,a[6][2]=.35,a[2][0]=.25,a[2][1]=l(e*.5)*.2;else if(c)a[7][0]=l(h)*.72*u,a[9][0]=-l(h)*.72*u,a[8][0]=Math.max(0,-Math.cos(h))*.95*u+.06,a[10][0]=Math.max(0,Math.cos(h))*.95*u+.06,o=Math.abs(Math.cos(h))*.035*u,a[0][1]=l(h)*.09*u,a[1][1]=-l(h)*.16*u,a[1][0]=.07*u,a[1][2]=Math.cos(h)*.03,a[2][1]=l(h)*.07,a[3][0]=-l(h)*.62*u,a[5][0]=l(h)*.62*u,a[4][0]=-.45*u,a[6][0]=-.45*u;else{let d=l(e*1.9)*.02;a[1][0]=d,a[2][0]=-d+l(e*.8)*.03,a[2][1]=l(e*.55)*.2,a[2][2]=l(e*.43)*.05,a[3][2]=.05+d,a[5][2]=-.05-d,a[4][0]=a[6][0]=-.14,a[0][2]=l(e*.6)*.015}p>0&&this.pose==="quieta"&&(a[3][0]=-.62,a[5][0]=-.62,a[4][0]=-1,a[6][0]=-1,a[4][2]=-.18,a[6][2]=.18,a[1][0]-=.07,a[1][1]*=.3),this.pose==="trabaja"&&(a[1][0]=.16,a[2][0]=.22+l(e*2.2)*.04,a[3][0]=-.86+l(e*7)*.05,a[5][0]=-.86+l(e*7.7+1)*.05,a[4][0]=-.62+l(e*9)*.09,a[6][0]=-.62,a[3][2]=-.12,a[5][2]=.12,a[4][2]=-.22+l(e*6)*.06,a[6][2]=.22),this.gesto>0&&(this.gesto-=t,this.tipoG==="saluda"?(a[5][0]=-.2,a[5][2]=-2.35+l(e*11)*.1,a[6][2]=-.35+l(e*11)*.42,a[6][0]=0,a[2][2]=-.08):this.tipoG==="festeja"?(a[3][2]=2.45,a[5][2]=-2.45,a[4][2]=.3,a[6][2]=-.3,a[3][0]=a[5][0]=l(e*14)*.12,this.pose==="quieta"&&(o=Math.abs(l(e*8))*.16)):this.tipoG==="mira"&&(a[3][0]=-1.25,a[4][0]=-.7,a[4][2]=-.25,a[2][0]=.3));let f=1-Math.exp(-t*(c?20:11));for(let d=0;d<r.length;d++){for(let v=0;v<3;v++)s[d][v]+=(a[d][v]-s[d][v])*f;r[d].rotation.set(s[d][0],s[d][1],s[d][2])}this.alto+=(o-this.alto)*f,r[0].position.y=As[0].a[1]+this.alto;let g=e*.31%1<.035,_=this.robot?this.cara===2?2:g?1:0:g&&this.cara!==2?1:this.cara,m=(this.robot?Pe.robotCara:Pe.cara)[_];this.mc.geometry!==m&&(this.mc.geometry=m)}hacer(t,e=1.4){this.tipoG=t,this.gesto=e}soltar(){this.malla.geometry.dispose(),this.raiz.removeFromParent()}},nv=["#ffd9c2","#f8c9a8","#eab38c","#d59a70","#b97a50","#8d5836","#6b4028","#ffe3d3"],uf=["#2a1b16","#4a2c1c","#6d4226","#9a5f2e","#d9a441","#f0cf7e","#b23a2a","#1b1a22","#e58fc0","#8a6bd8"],iv=["#ff6fa8","#ffb14a","#5cc8c0","#7d8cff","#c77dff","#ff7a6b","#6fce7b","#fff0f4","#ffd85c","#3f4a78","#59b7f2","#e84a6f"],sv=["#4a68a8","#2f3a5c","#f4eee6","#3a3540","#8a6a58","#6f8fd0"],rv=["#ffffff","#ff5f86","#2c2a35","#f3c14b","#c9d4ff"];function _f(i={}){let t=Math.random()<.1,e=!t&&Math.random()<.55;return new Rs({cuerpo:t?"varon":e?"vestido":"pantalon",pelo:t?"corto":Mn(["largo","largo","carre","rodete","cola","colitas","rulos","rulos"]),piel:Mn(nv),colorPelo:Mn(t?uf.slice(0,5):uf),ropa:Mn(iv),ropa2:Mn(sv),zapato:Mn(rv),detalle:Mn(["#ff5fa2","#f3c14b","#7d8cff","#2c2a35"]),ojos:t?3:Mn([0,1,2,4]),extra:t?Math.random()<.3?["lentes"]:[]:[Math.random()<.5?"aros":null,Math.random()<.22?"lentes":null,Math.random()<.2?"gorroMoño":null].filter(Boolean),escala:1+Math.random()*.07-.03,...i})}var xf=()=>new Rs({cuerpo:"vestidoDelantal",pelo:"largo",piel:"#f8c9a8",colorPelo:"#6d3a22",ropa:"#ff6fa8",ropa2:"#ffffff",zapato:"#ffffff",detalle:"#8b5cf6",ojos:1,extra:["gorroMoño","aros"]}),ff=[["cola","#2a1b16","#d59a70",0],["rulos","#4a2c1c","#8d5836",4],["carre","#d9a441","#ffd9c2",2],["rodete","#b23a2a","#ffe3d3",1],["colitas","#1b1a22","#f8c9a8",4],["largo","#f0cf7e","#ffd9c2",2]],vf=(i,t)=>{let e=ff[i%ff.length],n={mani:["#8b5cf6","#ffffff"],recep:["#22b8e6","#ffffff"],repo:["#3f4a78","#2f3a5c"],limp:["#37b58a","#2f5c58"]}[t]||["#8b5cf6","#fff"];return new Rs({cuerpo:t==="recep"||t==="mani"?"vestidoDelantal":"pantalonDelantal",pelo:e[0],colorPelo:e[1],piel:e[2],ojos:e[3],ropa:n[0],ropa2:n[1],zapato:"#ffffff",detalle:"#ffffff",extra:["aros"]})},yf=()=>new Rs({robot:!0,escala:.92});var dr=new I;function on(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;dr.copy(t),dr[n]=0,dr.normalize();let c=.5*a/(a+o),h=1-dr.angleTo(i)/l;return Math.sign(dr[e])===1?h*c:o/(a+o)+c+c*(1-h)}var ja=class extends Gn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,l=new I,c=new I(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,f=h.length/6,g=new I,_=.5/s;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),p[d+0]=on(g,l,"z","y",r,n),p[d+1]=1-on(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),p[d+0]=1-on(g,l,"z","y",r,n),p[d+1]=1-on(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),p[d+0]=1-on(g,l,"x","z",r,t),p[d+1]=on(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),p[d+0]=1-on(g,l,"x","z",r,t),p[d+1]=1-on(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),p[d+0]=1-on(g,l,"x","y",r,t),p[d+1]=1-on(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),p[d+0]=on(g,l,"x","y",r,t),p[d+1]=1-on(g,l,"y","x",r,e);break}}};function bf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new re,c=0;for(let h=0;h<i.length;++h){let u=i[h],p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Mf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][p]);let g=Mf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Mf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new t(r),o=0;for(let c=0;c<i.length;++c)a.set(i[c].array,o),o+=i[c].array.length;let l=new Ht(a,e,n);return s!==void 0&&(l.gpuType=s),l}var Tf=[new Xe({vertexColors:!0,roughness:.62}),new Xe({vertexColors:!0,roughness:.16,envMapIntensity:1.25}),new Xe({vertexColors:!0,roughness:.22,metalness:.95,envMapIntensity:1.3}),new _e({vertexColors:!0,toneMapped:!1})],sc=Tf,ic=new Map,ov=(i,t,e,n)=>{n=Math.min(n,i/2-.001,t/2-.001,e/2-.001);let s=[i,t,e,n].map(r=>r.toFixed(3)).join();return ic.has(s)||ic.set(s,new ja(i,t,e,3,Math.max(.002,n))),ic.get(s).clone()},Sf=new jt,lv=new xn,cv=new xs,$a=new mt,Jt=class{constructor(t=!0){this.g=[[],[],[],[]],this.ao=t}mete(t,e,n,s,r,a,o=0,l=0,c=0,h=1){t.index&&(t=t.toNonIndexed());for(let _ in t.attributes)["position","normal"].includes(_)||t.deleteAttribute(_);Sf.compose(new I(s,r,a),lv.setFromEuler(cv.set(o,l,c)),new I().setScalar(h)),t.applyMatrix4(Sf),$a.set(e);let u=t.attributes.position.count,p=new Float32Array(u*3),f=t.attributes.position,g=t.attributes.normal;for(let _=0;_<u;_++){let m=f.getY(_),d=this.ao&&n<3?(.66+.34*Math.min(1,Math.max(0,m)/.42))*(g.getY(_)<-.5?.6:1):1;p[_*3]=$a.r*Math.pow(d,.8),p[_*3+1]=$a.g*d,p[_*3+2]=$a.b*Math.pow(d,.92)}return t.setAttribute("color",new Ht(p,3)),this.g[n].push(t),this}caja(t,e,n,s,r,a=0,o=0,l=0,c=0,h=0,u=0,p=0){return this.mete(ov(t,e,n,s),r,c,a,o+e/2,l,u,h,p)}cil(t,e,n,s,r=0,a=0,o=0,l=0,c=24,h=0,u=0){return this.mete(new cr(e,t,n,c),s,l,r,a+n/2,o,h,0,u)}esf(t,e,n,s,r,a=0,o=1,l=1,c=1){let h=new yn(t,20,14);return h.scale(o,l,c),this.mete(h,e,a,n,s,r)}toro(t,e,n,s,r,a,o=0,l=Math.PI/2,c=0,h=Math.PI*2){return this.mete(new Ha(t,e,10,30,h),n,o,s,r,a,l,c)}torno(t,e,n=0,s=0,r=0,a=0,o=26,l=1){return this.mete(new bs(t.map(c=>new bt(...c)),o),e,a,n,s,r,0,0,0,l)}fin(t=!0){let e=new ue;return this.g.forEach((n,s)=>{if(!n.length)return;let r=new Bt(bf(n),Tf[s]);r.castShadow=t&&s<3,r.receiveShadow=s<3,e.add(r)}),e}},Za=["#d4122f","#ff5fa8","#ff8fb8","#7d5cff","#3aa7e8","#f2b632","#f6c3bf","#2f2a4a","#38b59b","#ff7a4d","#c33bd1","#f7f4f2"];var rc=(i,t,e,n,s,r=1,a="#2b2735")=>(i.cil(.042*r,.04*r,.062*r,t,e,n,s,1,14),i.cil(.02*r,.017*r,.062*r,a,e,n+.062*r,s,1,12),i),Ef={};function ac(i){return i%=Za.length,(Ef[i]=Ef[i]||rc(new Jt(!1),Za[i],0,0,0,1.7).fin()).clone()}var hi="#fff7f2";function wf(i,t=0){let e=new Jt,n=i.mesa,s=i.acento;e.caja(1.5,.055,.62,.027,n,0,.49,0,1).caja(1.4,.06,.52,.02,s,0,.43,0);for(let r of[-1,1])e.caja(.3,.43,.5,.035,n,r*.55,0,0).caja(.24,.1,.02,.01,hi,r*.55,.28,.25).caja(.24,.1,.02,.01,hi,r*.55,.15,.25).esf(.014,"#e5b64c",r*.55,.33,.268,2).esf(.014,"#e5b64c",r*.55,.2,.268,2);if(e.caja(.34,.055,.2,.027,s,0,.545,-.09).caja(.36,.012,.3,.006,"#ffffff",0,.545,0),t===0&&e.caja(.2,.012,.035,.005,"#e9c48f",-.42,.545,.1,0,.5).caja(.16,.01,.03,.005,"#ff8fb8",-.45,.547,.16,0,.1),t>=1){let r=t>=2?"#ffffff":"#c9b9ae";e.caja(.16,.1,.13,.025,r,-.52,.545,.08,1).caja(.1,.03,.01,.004,t>=2?"#28c4ff":"#6b6b6b",-.52,.59,.147,t>=2?3:0).cil(.014,.01,.16,t>=2?"#8b5cf6":"#8a7a70",-.38,.555,.12,1,12,0,1.2)}t>=3&&e.caja(.3,.035,.24,.016,"#ffffff",-.2,.545,-.1,1).caja(.3,.035,.24,.016,"#ffffff",-.2,.7,-.1,1).caja(.03,.16,.24,.012,"#ffffff",-.335,.56,-.1,1).caja(.03,.16,.24,.012,"#ffffff",-.065,.56,-.1,1).caja(.22,.008,.16,.003,t>=4?"#9fe8ff":"#b06bff",-.2,.692,-.1,3),t>=5&&e.cil(.03,.03,.3,"#ffffff",.4,.545,-.18,1).caja(.2,.05,.07,.02,"#ffffff",.32,.83,-.18,1).cil(.012,.012,.02,"#ff3f7f",.24,.815,-.18,3),e.cil(.016,.016,.34,"#e5b64c",.66,.545,-.22,2).esf(.075,"#fff1c9",.6,.9,-.18,3).torno([[.1,0],[.075,.09],[.02,.12]],s,.6,.87,-.18,1);for(let r=0;r<4;r++)rc(e,Za[(r*5+1)%12],-.18+r*.1+.3,.545,-.24,.8);return e.fin()}function Af(i){let t=new Jt;t.cil(.2,.2,.03,"#e5b64c",0,0,0,2).cil(.035,.035,.18,"#e5b64c",0,.02,0,2,14).caja(.46,.12,.44,.055,i.tela,0,.19,0).caja(.46,.42,.1,.05,i.tela,0,.3,-.24,0,0,-.1);for(let e of[-.12,0,.12])t.esf(.014,i.acento,e,.52,-.182,1);return t.fin()}function Rf(i){let t=new Jt;t.caja(.72,.2,.62,.06,i.tela,0,.1,-.42).caja(.66,.1,.54,.05,hi,0,.27,-.4).caja(.7,.66,.15,.07,i.tela,0,.28,-.72,0,0,-.12);for(let e of[-1,1])t.caja(.13,.3,.56,.06,i.tela,e*.4,.1,-.42).caja(.12,.035,.4,.017,"#e5b64c",e*.4,.4,-.4,2);t.torno([[.2,0],[.3,.02],[.33,.2],[.3,.22],[.27,.2],[.25,.09],[0,.08]],"#ffffff",0,0,.22,1).cil(.262,.262,.01,"#7fdcf2",0,.15,.22,1).cil(.016,.016,.2,"#cfd2dc",.28,.15,.16,2).cil(.014,.014,.12,"#cfd2dc",.23,.34,.16,2,12,0,1.57);for(let[e,n,s]of[[.1,.2,.035],[-.08,.3,.028],[-.02,.12,.03],[-.14,.18,.02]])t.esf(s,"#ffffff",e,.165,n,1,1,.6,1);for(let[e,n]of[[.03,.33],[-.1,.1],[.15,.12]])t.esf(.03,"#ff7fae",e,.162,n,0,1,.3,1);return t.fin()}function Cf(i){let t=new Jt,e=0;for(let n=0;n<3;n++){let s=.3+n*.24,r=.22-n*.21;t.caja(1.76,s,.22,.02,i.mesa,0,0,r).caja(1.8,.035,.24,.015,hi,0,s,r,1).caja(1.74,.03,.012,.005,i.acento,0,s-.045,r+.112,1);for(let a=0;a<9;a++)rc(t,Za[(e++*7+n)%12],-.74+a*.185,s+.035,r,1.75,a%3?"#2b2735":"#e5b64c")}for(let n of[-.91,.91])t.caja(.06,.86,.68,.03,i.acento,n,0,0,0);return t.fin()}function Pf(i){let t=new Jt;t.caja(1.6,.62,.5,.09,i.mesa,0,0,0).caja(1.7,.05,.6,.024,hi,0,.62,0,1).caja(1.5,.04,.02,.008,i.acento,0,.08,.25,3).caja(1.5,.02,.02,.008,"#e5b64c",0,.56,.25,2),t.caja(.36,.25,.03,.014,"#2a2833",-.42,.74,-.02,1,0).caja(.32,.21,.006,.003,"#bfeaff",-.42,.76,-.04,3).caja(.06,.08,.05,.01,"#cfd2dc",-.42,.67,0,2).caja(.18,.012,.12,.005,"#cfd2dc",-.42,.67,0,2),t.torno([[.075,0],[.075,.012],[.066,.04],[.04,.062],[0,.066]],"#e5b64c",.12,.67,.12,2).esf(.014,"#e5b64c",.12,.745,.12,2),t.cil(.05,.06,.13,"#ffffff",.6,.67,0,1);for(let[e,n,s,r]of[[.6,.87,0,"#ff6fa8"],[.55,.84,.04,"#ffd34d"],[.65,.85,.03,"#ff9fd0"],[.61,.84,-.05,"#c77dff"]])t.esf(.05,r,e,n,s).esf(.035,"#5cae5f",e*.5+.3,n-.06,s*.6);return t.fin()}function If(i){let t=new Jt;t.caja(1.7,.2,.6,.07,i.tela,0,.08,0).caja(1.7,.46,.17,.08,i.tela,0,.2,-.27);for(let e of[-1,1])t.caja(.17,.36,.62,.08,i.tela,e*.82,.08,0).cil(.02,.03,.09,"#e5b64c",e*.7,0,.2,2);return t.caja(.7,.1,.46,.05,hi,-.36,.24,.04).caja(.7,.1,.46,.05,hi,.36,.24,.04).caja(.28,.28,.1,.05,i.acento,-.55,.33,-.12,0,.3,-.25).caja(.28,.28,.1,.05,"#ffd34d",.56,.33,-.12,0,-.3,-.25),t.fin()}function Ja(i=0,t=1){let e=new Jt;e.torno([[0,0],[.13,0],[.17,.26],[.15,.27],[.13,.22],[0,.22]],["#ffffff","#ffb8cf","#b9a4ff"][i%3],0,0,0,1);let n=["#3f9d5b","#57b86c","#2f8650"];for(let r=0;r<13;r++){let a=r*2.4,o=.06+r%4*.035,l=.52+r%5*.11,c=new yn(.12,12,8);c.scale(.55,1.55,.16),c.rotateX(.55+r%3*.28),c.rotateY(a),e.mete(c,n[r%3],0,Math.sin(a)*(o+.1),l,Math.cos(a)*(o+.1))}e.cil(.02,.015,.45,"#7a5638",0,.2,0);let s=e.fin();return s.scale.setScalar(t),s}function Lf(i){let t=new Jt;t.caja(1.5,.72,.5,.06,i.mesa,0,0,0).caja(1.58,.05,.58,.024,hi,0,.72,0,1).caja(.42,.42,.32,.05,"#ff5f86",-.4,.77,-.04,1).caja(.3,.1,.02,.008,"#2b2735",-.4,1.03,.125,1).cil(.03,.03,.05,"#cfd2dc",-.4,.93,.1,2);for(let e=0;e<4;e++)t.cil(.04,.052,.08,["#fff","#ffd3e2","#d9ccff","#fff"][e],.02+e*.13,.77,.08,1,18);t.cil(.17,.17,.015,"#e5b64c",.5,.86,-.1,2).cil(.02,.04,.1,"#e5b64c",.5,.77,-.1,2);for(let e=0;e<6;e++){let n=e/6*6.28;t.esf(.045,["#ff9fc4","#fff","#c98b5b"][e%3],.5+Math.cos(n)*.1,.91,-.1+Math.sin(n)*.1,0,1,.75,1)}return t.fin()}function oc(i=1,t="#6fc27a"){let e=new Jt;e.cil(.1,.07,.9,"#8a6244",0,0,0);for(let[s,r,a,o]of[[0,1.35,0,.55],[.38,1.12,.1,.38],[-.36,1.15,-.05,.4],[.05,1.75,-.05,.4],[0,1.1,.35,.36]])e.mete(new Fa(o,3),t,0,s,r,a);let n=e.fin();return n.scale.setScalar(i),n}function Uf(i){let t=new Jt;t.caja(2.1,.42,.95,.17,i,0,.16,0,1).caja(1.15,.4,.84,.17,"#3b4256",-.05,.5,0,1).caja(1,.06,.78,.03,i,-.05,.85,0,1);for(let e of[-.65,.65])for(let n of[-.44,.44])t.cil(.19,.19,.12,"#24222b",e,.13,n,0,22,Math.PI/2).cil(.1,.1,.13,"#dfe2ea",e,.125,n,2,16,Math.PI/2);for(let e of[-.3,.3])t.caja(.03,.1,.18,.012,"#fff3cf",1.05,.36,e,3).caja(.03,.09,.18,.012,"#ff4a4a",-1.05,.36,e,3);return t.fin()}function Df(){let i=new Jt(!1);return i.mete(new hr(.2,.3,4,1),"#ffd21f",1,0,.15,0,Math.PI,Math.PI/4).caja(.13,.26,.13,.03,"#ffd21f",0,.28,0,1),i.fin()}function Nf(){let i=new Jt(!1);return i.caja(.42,.32,.42,.04,"#8b3dff",0,0,0,1).caja(.46,.1,.46,.03,"#28c4ff",0,.3,0,1).caja(.09,.41,.47,.01,"#fff",0,0,0).caja(.47,.41,.09,.01,"#fff",0,0,0).toro(.085,.026,"#fff",.08,.47,0,0,0,.5).toro(.085,.026,"#fff",-.08,.47,0,0,0,-.5),i.fin()}function Of(){let i=new Jt(!1);i.torno([[.115,0],[.125,.07],[.115,.07],[.105,0]],"#ffcf3a",0,0,0,2,20);for(let t=0;t<6;t++){let e=t/6*6.28;i.mete(new hr(.036,.1,8),"#ffcf3a",2,Math.cos(e)*.118,.11,Math.sin(e)*.118).esf(.018,t%2?"#ff4d8d":"#4dd2ff",Math.cos(e)*.118,.17,Math.sin(e)*.118,1)}return i.fin()}var hv=[{piso:"damero",p1:"#f6dcd0",p2:"#ee96ae",pared:"#f7a3bd",zoc:"#fbe6e0",mesa:"#fbe3d6",tela:"#f0608f",acento:"#e63a7c",fondo:"#a5dcf0",pasto:"#7cc46f"},{piso:"espiga",p1:"#d9a573",p2:"#bd8150",pared:"#86cfc0",zoc:"#f2ece4",mesa:"#f7efe8",tela:"#2fa896",acento:"#f2703c",fondo:"#ffdcc4",pasto:"#c9c3cf"},{piso:"marmol",p1:"#efe8f2",p2:"#c9b6e2",pared:"#a58be8",zoc:"#f3ecf8",mesa:"#f8f3fa",tela:"#7046dc",acento:"#d9992a",fondo:"#c9c6f2",pasto:"#d9d2ea"}],Ka=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new an(n);return s.colorSpace=Qt,s.anisotropy=8,s};function uv(i){let t=Ka(512,512,(e,n,s)=>{if(i.piso==="damero")for(let r=0;r<4;r++)for(let a=0;a<4;a++){e.fillStyle=(a+r)%2?i.p2:i.p1,e.fillRect(a*128,r*128,128,128);let o=e.createLinearGradient(a*128,r*128,a*128+128,r*128+128);o.addColorStop(0,`rgba(255,255,255,${.1+Math.random()*.12})`),o.addColorStop(1,"rgba(160,60,90,.05)"),e.fillStyle=o,e.fillRect(a*128,r*128,128,128),e.strokeStyle="rgba(190,110,130,.35)",e.lineWidth=2,e.strokeRect(a*128,r*128,128,128)}else if(i.piso==="espiga"){e.fillStyle=i.p1,e.fillRect(0,0,n,s);let r=32,a=128;for(let o=-8;o<24;o++)for(let l=-6;l<10;l++)for(let c of[0,1]){e.save();let h=l*a+o*r,u=o*r-l*a;e.translate(c?h+r:h,u);let p=new mt(i.p1).lerp(new mt(i.p2),Math.abs(Math.sin(((l*7+o*3+c*5)%16+16)%16*12.9)));e.fillStyle="#"+p.getHexString();let f=c?r:a,g=c?a:r;c&&e.translate(a-r,0),e.fillRect(0,0,f,g),e.strokeStyle="rgba(110,64,30,.28)",e.lineWidth=1.5,e.strokeRect(0,0,f,g),e.restore()}}else{e.fillStyle=i.p1,e.fillRect(0,0,n,s);for(let r=0;r<2;r++)for(let a=0;a<2;a++){e.save(),e.beginPath(),e.rect(a*256,r*256,256,256),e.clip(),e.fillStyle=(a+r)%2?i.p2:i.p1,e.fillRect(a*256,r*256,256,256);for(let o=0;o<7;o++){e.strokeStyle=`rgba(130,110,170,${.06+Math.random()*.16})`,e.lineWidth=.6+Math.random()*2.4;let l=a*256+Math.random()*256,c=r*256;for(e.beginPath(),e.moveTo(l,c);c<r*256+256;)l+=(Math.random()-.4)*60,c+=14+Math.random()*26,e.lineTo(l,c);e.stroke()}e.restore(),e.strokeStyle="#d9b665",e.lineWidth=3,e.strokeRect(a*256,r*256,256,256)}}});return t.wrapS=t.wrapT=ms,t}var fv=()=>Ka(128,128,i=>{let t=i.createRadialGradient(64,64,8,64,64,62);t.addColorStop(0,"rgba(90,30,60,.55)"),t.addColorStop(.55,"rgba(90,30,60,.28)"),t.addColorStop(1,"rgba(90,30,60,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)}),cc;function pr(i,t,e=1){cc=cc||new _e({map:fv(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let n=new Bt(new Ce(i,t),cc);return n.rotation.x=-Math.PI/2,n.position.y=.006,n.renderOrder=1,n.scale.setScalar(e),n}var Qa=class{constructor(t,e){let n=this.T=hv[t%3],s=3+t,r=this.raiz=new ue;this.nivel=t,this.cols=s;let a=this.A=s*2.6+.5,o=this.x0=-a/2,l=this.x1=a/2,c=this.z0=-4.7,h=this.z1=4.4,u=h-c;this.obs=[];let p=Array.from({length:s},(C,z)=>(z-(s-1)/2)*2.6),f=[...p].sort((C,z)=>Math.abs(C)-Math.abs(z)||C-z);this.lugares=[...f.map(C=>({x:C,z:-.55})),...f.map(C=>({x:C,z:-3.15}))],this.puerta={x:l-2.6-(t?1.2:0),z:h},this.rec={x:o+1.05,z:2.35,staff:{x:o+.48,z:2.35}},this.est={x:l-1.12,z:1.4,pick:{x:l-1.12,z:2.14}};let g=o+1.95;this.cola=[];for(let C=0;C<2;C++)for(let z=0;z<Math.min(4,2+s-2);z++)this.cola.push({x:g+z*.74,z:2.35+C*.85,m:C});this.cola=this.cola.filter(C=>C.x<this.puerta.x-.55),t===0&&(this.cola=[0,1,2].map(C=>({x:g+C*.74,z:2.35})).concat([2,1,0].map(C=>({x:g+C*.74,z:3.2}))).filter(C=>C.x<this.puerta.x-.3+.5)),this.robot={x:o+.75,z:h-.3},this.sillones={x:o+1.2,z:1.05},this.cafe={x:l-.42,z:3.55};let _=uv(n);_.repeat.set(a/2.6,u/2.6);let m=new Bt(new Ce(a,u),new Xe({map:_,roughness:t===1?.42:.26,envMapIntensity:.5}));m.rotation.x=-Math.PI/2,m.position.z=(c+h)/2,m.receiveShadow=!0,r.add(m);let d=new Jt(!1),v=2.5,x=.18,w=(C,z,nt,ut,st,vt,Tt)=>d.caja(C,z,nt,.03,ut,st,vt,Tt);w(a+x*2,v,x,n.pared,0,0,c-x/2),w(x,v,u,n.pared,o-x/2,0,(c+h)/2),w(x,v,u,n.pared,l+x/2,0,(c+h)/2),d.caja(a+x*2+.06,.08,x+.06,.03,"#ffffff",0,v,c-x/2);for(let C of[o-x/2,l+x/2])d.caja(x+.06,.08,u,.03,"#ffffff",C,v,(c+h)/2);d.caja(a,.62,.05,.02,n.zoc,0,0,c+.02).caja(a,.05,.08,.02,n.acento,0,.62,c+.03);for(let[C,z]of[[o+.02,1],[l-.02,-1]])d.caja(.05,.62,u,.02,n.zoc,C,0,(c+h)/2).caja(.08,.05,u,.02,n.acento,C+z*.01,.62,(c+h)/2);for(let C=0;C<s*3;C++)d.caja(.7,.4,.02,.01,"#ffffff",o+.55+C*(a-1.1)/(s*3-1),.11,c+.05);let P=this.puerta,A=(C,z)=>{z-C>.1&&d.caja(z-C,.38,x,.05,"#ffffff",(C+z)/2,0,h+x/2).caja(z-C,.05,x+.05,.02,n.acento,(C+z)/2,.38,h+x/2)};A(o-x,P.x-.68),A(P.x+.68,l+x);for(let C of[-1,1])d.caja(.14,1,.24,.05,n.acento,P.x+C*.74,0,h+x/2).esf(.1,"#fff3cf",P.x+C*.74,1.1,h+x/2,3);d.caja(1.2,.02,.75,.008,n.acento,P.x,0,h-.55).caja(1.06,.024,.6,.008,"#fff",P.x,0,h-.55);for(let C=0;C<s;C++){let z=p[C];if(!(Math.abs(z)<.1||s%2===0&&Math.abs(z)<1.5)){d.caja(1.5,1.15,.05,.06,"#ffffff",z,.98,c+.01).caja(1.34,.99,.06,.04,"#bdeaff",z,1.06,c+.015,3).caja(.05,.99,.08,.01,"#ffffff",z,1.06,c+.02).caja(1.6,.06,.14,.02,"#ffffff",z,.95,c+.06);for(let[nt,ut,st]of[[-.35,1.5,.15],[-.2,1.53,.19],[.38,1.75,.13],[.25,1.72,.16]])d.esf(st,"#ffffff",z+nt,ut,c+.035,3,1.3,.7,.1)}}r.add(d.fin());let R=this.cartel=new ue,N=(s%2,0),M=new Jt(!1);M.caja(2.5,.98,.07,.16,"#17131f",N,1.12,c+.06,1),R.add(M.fin());let T=new Bt(new Ce(1.75,1.75*282/900),new _e({map:e.mise,transparent:!0,toneMapped:!1}));T.position.set(N,1.72,c+.15),R.add(T);let O=Ka(512,128,C=>{C.font="700 78px Fredoka, sans-serif",C.textAlign="center",C.textBaseline="middle",C.fillStyle="#ff7fc0",C.shadowColor="#ff3fa0",C.shadowBlur=26,C.fillText("Nails",256,68),C.shadowBlur=0,C.fillStyle="#fff0f8",C.fillText("Nails",256,68)}),X=new Bt(new Ce(1.3,.325),new _e({map:O,transparent:!0,toneMapped:!1}));X.position.set(N,1.32,c+.15),R.add(X);let it=new Jt(!1);it.caja(2.62,.03,.03,.012,"#8b3dff",N,2.12,c+.13,3).caja(2.62,.03,.03,.012,"#28c4ff",N,1.06,c+.13,3).caja(.03,1.06,.03,.012,"#8b3dff",N-1.3,1.07,c+.13,3).caja(.03,1.06,.03,.012,"#28c4ff",N+1.3,1.07,c+.13,3),this.neon=it.fin(),this.neon.visible=!1,R.add(this.neon),r.add(R),this.viento={value:0};{let C=[],z=[],nt=[],ut=["#ff4f9a","#ffd23f","#8b5cf6","#28c4ff","#ffffff"].map(wt=>new mt(wt)),st=(wt,F,Ee,St)=>{let It=Math.round(Math.hypot(Ee-wt,St-F)/.3),xt=Zt=>[wt+(Ee-wt)*Zt,2.46-Math.sin(Zt*It/7%1*Math.PI)*.2,F+(St-F)*Zt];for(let Zt=0;Zt<It;Zt++){let Ut=xt((Zt+.08)/It),E=xt((Zt+.92)/It),y=[(Ut[0]+E[0])/2,(Ut[1]+E[1])/2-.27,(Ut[2]+E[2])/2],B=ut[Zt%5],K=($,tt,_t)=>$.map((lt,pt)=>lt+(tt[pt]-lt)*_t);for(let $=0;$<4;$++){let tt=K(Ut,y,$/4),_t=K(E,y,$/4),lt=K(Ut,y,($+1)/4),pt=K(E,y,($+1)/4);for(let[At,zt]of[[tt,$],[lt,$+1],[_t,$],[_t,$],[lt,$+1],[pt,$+1]])C.push(...At),z.push(B.r,B.g,B.b),nt.push(zt/4,Zt)}}};st(o+.06,c+.1,l-.06,c+.1),st(o+.1,h-.1,o+.1,c+.1),st(l-.1,c+.1,l-.1,h-.1);let vt=new re;vt.setAttribute("position",new Kt(C,3)),vt.setAttribute("color",new Kt(z,3)),vt.setAttribute("fa",new Kt(nt,2)),vt.computeVertexNormals();let Tt=new Xe({vertexColors:!0,roughness:.8,side:Be});Tt.onBeforeCompile=wt=>{wt.uniforms.vt=this.viento,wt.vertexShader=`attribute vec2 fa;uniform float vt;
`+wt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float on=sin(vt*2.6+fa.y*.7-fa.x*1.6)*.075+sin(vt*4.3+fa.y*1.9)*.025;transformed.z+=(on+.05)*fa.x;transformed.x+=on*.6*fa.x*sign(-position.x);`)};let yt=new Bt(vt,Tt);yt.castShadow=!0,r.add(yt)}this.poster=(C,z,nt,ut)=>{let st=new Bt(new Ce(.8,1.05),new Xe({map:C,roughness:.5}));st.position.set(z,1.45,nt),st.rotation.y=ut,r.add(st)};let U=(C,z,nt,ut,st,vt,Tt=1.35)=>{C.position.set(z,0,nt),C.rotation.y=ut,r.add(C);let yt=pr(st*Tt,vt*Tt+.2);return yt.position.x=z,yt.position.z=nt,r.add(yt),this.obs.push([z-st/2,nt-vt/2,z+st/2,nt+vt/2]),C};this.pon=U;let H=U(Pf(n),this.rec.x,this.rec.z,Math.PI/2,.56,1.66),q=new Bt(new Ce(.95,.95*282/900),new _e({map:e.mise,transparent:!0,toneMapped:!1}));q.position.set(0,.33,.262),H.add(q),U(Cf(n),this.est.x,this.est.z,0,1.88,.7),U(Ja(0,1.1),o+.38,c+.4,0,.4,.4,2),U(Ja(1,1.1),l-.38,c+.4,.8,.4,.4,2),U(Ja(2),l-.36,.35,.4,.4,.4,2);let Z=(C,z,nt,ut,st,vt,Tt=.9,yt)=>{let wt=new Bt(new Ce(C,z),new Xe({color:nt,roughness:Tt,map:yt||null}));return wt.rotation.x=-Math.PI/2,wt.position.set(ut,vt,st),wt.receiveShadow=!0,r.add(wt),wt},j=60;Z(j,j,n.pasto,0,0,-.06),Z(1.5,.4,n.acento,P.x,h+x/2,-.004);let Y=Ka(128,128,C=>{C.fillStyle="#d9c8bd",C.fillRect(0,0,128,128),C.fillStyle="#cbb8ad",C.fillRect(0,0,64,64),C.fillRect(64,64,64,64),C.strokeStyle="#b39f95",C.lineWidth=2;for(let z of[0,64])C.strokeRect(z,0,64,64),C.strokeRect(z,64,64,64)});Y.wrapS=Y.wrapT=ms,Y.repeat.set(j/1.3,2.1/1.3),Z(j,2.3,"#ffffff",0,h+x+1.15,-.012,.8,Y);let J=Y.clone();J.repeat.set(1.2/1.3,11/1.3);for(let C of[o-.8,l+.8])Z(1.24,12,"#ffffff",C,-.7,-.02,.8,J);Z(j,4.6,"#565364",0,h+x+4.6,-.05,.85);for(let C=-9;C<10;C++)Z(1.3,.1,"#ffffff",C*2.7,h+x+4.6,-.04);let et=new Jt;et.caja(j,.1,.16,.03,"#ffffff",0,-.05,h+x+2.34),r.add(et.fin());let ft=(C,z,nt,ut=0)=>{C.position.set(z,0,nt),C.rotation.y=ut,r.add(C);let st=pr(1.7,1.7);st.position.x=z,st.position.z=nt,r.add(st)};for(let C of[o-1.9,l+1.9])for(let z of[-4.4,-.9,2.6])ft(oc(.95+Math.random()*.25,t===2?"#b79be8":t===1?"#f2a36b":"#6fc27a"),C+Math.random()*.4,z);for(let C=0;C<6+s;C++)ft(oc(1.1,t===1?"#f2a36b":"#6fc27a"),(C-(5+s)/2)*2.4,c-2.1-C%2*.9);this.autos=[["#ff6f8f",1,3.6],["#5cb8f2",-1,5.7],["#ffd34d",1,3.6]].map(([C,z,nt],ut)=>{let st=Uf(C);return st.position.set(ut*9-9,-.04,h+x+nt),z<0&&(st.rotation.y=Math.PI),r.add(st),{m:st,d:z,v:2.4+ut*.5}}),this.mapa()}autosMover(t){for(let e of this.autos)e.m.position.x+=e.d*e.v*t,Math.abs(e.m.position.x)>17&&(e.m.position.x=-e.d*17)}quita(t){this.obs=this.obs.filter(e=>e!==t)}mapa(){let t=this.C=.2,e=.19;this.gx=this.x0-7.4,this.gz=this.z0,this.nx=Math.ceil((this.A+14.8)/t),this.nz=Math.ceil((this.z1+2.6-this.z0)/t);let n=this.M=new Uint8Array(this.nx*this.nz);for(let s=0;s<this.nz;s++)for(let r=0;r<this.nx;r++){let a=this.gx+(r+.5)*t,o=this.gz+(s+.5)*t,l=0;if(o<this.z1+.32&&((a<this.x0+e||a>this.x1-e||o<this.z0+e)&&(l=1),o>this.z1-.16&&Math.abs(a-this.puerta.x)>.5&&(l=1)),!l){for(let c of this.obs)if(a>c[0]-e&&a<c[2]+e&&o>c[1]-e&&o<c[3]+e){l=1;break}}n[s*this.nx+r]=l}}celda(t,e){let n=Math.floor((t-this.gx)/this.C),s=Math.floor((e-this.gz)/this.C);if(n=Math.max(0,Math.min(this.nx-1,n)),s=Math.max(0,Math.min(this.nz-1,s)),!this.M[s*this.nx+n])return s*this.nx+n;for(let r=1;r<9;r++){let a=-1,o=1e9;for(let l=-r;l<=r;l++)for(let c=-r;c<=r;c++){let h=n+c,u=s+l;if(h<0||u<0||h>=this.nx||u>=this.nz||this.M[u*this.nx+h])continue;let p=c*c+l*l;p<o&&(o=p,a=u*this.nx+h)}if(a>=0)return a}return s*this.nx+n}camino(t,e,n,s){let r=this.nx,a=this.celda(t,e),o=this.celda(n,s),l=new Float32Array(this.M.length).fill(1e9),c=new Int32Array(this.M.length).fill(-1),h=[],u=o%r,p=o/r|0,f=w=>Math.hypot(w%r-u,(w/r|0)-p),g=(w,P)=>{let A=h.length;for(h.push([P,w]);A;){let R=A-1>>1;if(h[R][0]<=P)break;h[A]=h[R],A=R}h[A]=[P,w]},_=()=>{let w=h[0],P=h.pop();if(h.length){let A=0;for(;;){let R=A*2+1;if(R>=h.length||(R+1<h.length&&h[R+1][0]<h[R][0]&&R++,h[R][0]>=P[0]))break;h[A]=h[R],A=R}h[A]=P}return w};for(l[a]=0,g(a,f(a));h.length;){let[,w]=_();if(w===o)break;let P=w%r,A=w/r|0;for(let R=-1;R<=1;R++)for(let N=-1;N<=1;N++){if(!N&&!R)continue;let M=P+N,T=A+R;if(M<0||T<0||M>=r||T>=this.nz)continue;let O=T*r+M;if(this.M[O]||N&&R&&(this.M[A*r+M]||this.M[T*r+P]))continue;let X=l[w]+(N&&R?1.414:1);X<l[O]-1e-4&&(l[O]=X,c[O]=w,g(O,X+f(O)))}}let m=[[n,s]],d=o;for(;d!==-1&&d!==a;)m.push([this.gx+(d%r+.5)*this.C,this.gz+((d/r|0)+.5)*this.C]),d=c[d];m.reverse();let v=[],x=[t,e];for(let w=0;w<m.length;){let P=w;for(let A=Math.min(m.length-1,w+40);A>w;A--)if(this.recto(x,m[A])){P=A;break}v.push(m[P]),x=m[P],w=P+1}return v}recto(t,e){let n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.ceil(n/.1);for(let r=1;r<=s;r++){let a=t[0]+(e[0]-t[0])*r/s,o=t[1]+(e[1]-t[1])*r/s,l=Math.floor((a-this.gx)/this.C),c=Math.floor((o-this.gz)/this.C);if(l<0||c<0||l>=this.nx||c>=this.nz||this.M[c*this.nx+l])return!1}return!0}choca(t,e){for(let n of this.obs){let s=Math.max(n[0],Math.min(n[2],t.x)),r=Math.max(n[1],Math.min(n[3],t.z)),a=t.x-s,o=t.z-r,l=Math.hypot(a,o);if(!(l>=e))if(l>1e-5)t.x=s+a/l*e,t.z=r+o/l*e;else{let c=[t.x-n[0]+e,n[2]-t.x+e,t.z-n[1]+e,n[3]-t.z+e],h=c.indexOf(Math.min(...c));h===0?t.x=n[0]-e:h===1?t.x=n[2]+e:h===2?t.z=n[1]-e:t.z=n[3]+e}}t.z<this.z1+.3&&(t.z>this.z1-e&&Math.abs(t.x-this.puerta.x)<.67?t.x=Math.max(this.puerta.x-.67+e,Math.min(this.puerta.x+.67-e,t.x)):(t.x=Math.max(this.x0+e,Math.min(this.x1-e,t.x)),t.z=Math.max(this.z0+e,t.z>this.z1-e?t.z>this.z1+.1?this.z1+.3+e:this.z1-e:t.z)))}soltar(){this.raiz.traverse(t=>{t.geometry&&t.geometry.dispose()}),this.raiz.removeFromParent()}};var vr={};qd(vr,{D:()=>Xn,FORMAS:()=>_v,contorno:()=>hc,icono:()=>xr,nombre:()=>io,perfil:()=>Cs,pinta:()=>no,porId:()=>pn,url:()=>Ps});var zf={jugar:["Abrir el salón","Open the salon","Abrir o salão"],seguir:["Seguir jugando","Keep playing","Continuar"],lema:["De tu barrio al mundo","From your block to the world","Do seu bairro para o mundo"],mini:["UN MINIJUEGO DE","A MINI GAME BY","UM MINIJOGO DA"],academia:["Academia","Academy","Academia"],mejoras:["Mejoras","Upgrades","Melhorias"],liga:["Liga","League","Liga"],nivel:["Nivel","Level","Nível"],salon:["Salón","Salon","Salão"],ajustes:["Ajustes","Settings","Ajustes"],aprender:["Aprender","Learn","Aprender"],sabes:["Ya lo sabés","Learned","Já sabe"],porU:["por clienta","per client","por cliente"],falta:["Se abre en el nivel {n}","Unlocks at level {n}","Abre no nível {n}"],max:["Al máximo","Maxed out","No máximo"],academiaS:["Cada diseño nuevo se cobra más. Tus clientas ya te lo van a pedir.","Every new design pays more. Clients will start asking for it.","Cada design novo rende mais. As clientes vão pedir."],mZap:["Zapatillas","Sneakers","Tênis"],mZapD:["Caminás más rápido","You walk faster","Você anda mais rápido"],mBan:["Bandeja","Tray","Bandeja"],mBanD:["Llevás más esmaltes","Carry more polish","Leva mais esmaltes"],mMan:["Tus manos","Your hands","Suas mãos"],mManD:["Hacés las uñas más rápido","You do nails faster","Você faz unhas mais rápido"],mMaq:["Máquinas","Machines","Máquinas"],mEqu:["Capacitar al equipo","Train the team","Treinar a equipe"],mEquD:["Tus empleadas trabajan y caminan más rápido","Staff work and walk faster","A equipe trabalha e anda mais rápido"],mPre:["Aromas y mimos","Scents & treats","Aromas e mimos"],mPreD:["Propinas más grandes","Bigger tips","Gorjetas maiores"],maq0:["Lima de mano","Hand file","Lixa manual"],maq1:["Torno usado","Second-hand drill","Motor usado"],maq2:["Torno profesional","Pro drill","Motor profissional"],maq3:["Lámpara UV","UV lamp","Cabine UV"],maq4:["Cabina LED","LED station","Cabine LED"],maq5:["Láser de precisión","Precision laser","Laser de precisão"],ahora:["Ahora","Now","Agora"],pMesa:["Mesa","Nail table","Mesa"],pPedi:["Spa de pies","Foot spa","Spa dos pés"],pRecep:["Recepcionista","Receptionist","Recepcionista"],pMani:["Manicura","Manicurist","Manicure"],pRepo:["Repositora","Restocker","Repositora"],pLimp:["Limpieza","Cleaner","Limpeza"],pSill:["Sala de espera","Waiting area","Sala de espera"],pCart:["Cartel luminoso","Neon sign","Letreiro neon"],pBarra:["Barra de café","Coffee bar","Café"],pMuda:["¡Mudanza!","Move up!","Mudança!"],g1:["Andá a la recepción y recibí a tu primera clienta","Go to the front desk and greet your first client","Vá à recepção e receba sua primeira cliente"],g2:["Agarrá esmaltes del estante","Grab polish from the shelf","Pegue esmaltes na estante"],g3:["Llevá los esmaltes a la mesa","Take the polish to the table","Leve os esmaltes até a mesa"],g4:["Quedate en la mesa y hacele las uñas","Stay at the table and do her nails","Fique na mesa e faça as unhas"],g5:["¡Juntá la plata!","Collect the cash!","Pegue o dinheiro!"],g6:["Parate en el círculo para comprar","Stand on the spot to buy","Pare no círculo para comprar"],gCompra:["Juntá {p} para: {n}","Save {p} for: {n}","Junte {p} para: {n}"],gListo:["Te alcanza para: {n}","You can buy: {n}","Já dá para comprar: {n}"],gMuda:["¡Ya podés mudarte a un salón más grande!","You can move to a bigger salon!","Você já pode ir para um salão maior!"],gLimpia:["Limpiá la mesa","Clean the table","Limpe a mesa"],vip:["¡Clienta VIP! Hacele las uñas vos misma","VIP client! Do her nails yourself","Cliente VIP! Faça as unhas você mesma"],vipB:["Hacerlas a mano","Do them by hand","Fazer à mão"],paga:["paga","pays","paga"],regalo:["¡Un regalo de MISE!","A gift from MISE!","Um presente da MISE!"],regD:["Elegí uno","Pick one","Escolha um"],regX:["Todo vale doble","Double earnings","Tudo em dobro"],regM:["Un sobre con plata","A cash envelope","Um envelope com dinheiro"],regV:["Patines","Roller skates","Patins"],seg:["{n} segundos","{n} seconds","{n} segundos"],subiste:["¡Subiste al nivel {n}!","Level {n}!","Você subiu ao nível {n}!"],nuevoD:["Nuevos diseños en la Academia","New designs in the Academy","Novos designs na Academia"],genial:["¡Genial!","Great!","Ótimo!"],cerrar:["Cerrar","Close","Fechar"],mudT:["¡Te mudás!","Moving up!","De mudança!"],mudD:["Tu salón quedó chico. Te esperan un lugar más grande, más clientas y mejores precios. Todo lo que aprendiste va con vos.","You have outgrown this place. A bigger salon, more clients and better prices await. Everything you learned comes with you.","Seu salão ficou pequeno. Um lugar maior, mais clientes e preços melhores. Tudo o que aprendeu vai com você."],mudB:["Abrir el salón nuevo","Open the new salon","Abrir o novo salão"],despues:["Después","Later","Depois"],s0:["El barrio","The neighborhood","O bairro"],s1:["La avenida","The avenue","A avenida"],s2:["El shopping","The mall","O shopping"],limar:["Limá las uñas","File the nails","Lixe as unhas"],pintar:["Pintalas","Paint them","Pinte"],disenar:["Tocá cada uña para el diseño","Tap each nail for the design","Toque em cada unha para o design"],brillo:["Tocá cada uña para el brillo","Tap each nail for the top coat","Toque em cada unha para o brilho"],lampara:["Mantené apretado para secar","Hold to cure","Segure para secar"],secar:["Secar","Cure","Secar"],quedaron:["¡Quedaron hermosas!","They look gorgeous!","Ficaram lindas!"],cobrar:["Cobrar","Collect","Receber"],volviste:["¡Volviste!","Welcome back!","Você voltou!"],volvisteD:["Tu equipo siguió trabajando y juntó","Your team kept working and earned","Sua equipe continuou e ganhou"],ligaT:["Tu liga de la semana","Your league this week","Sua liga da semana"],ligaD:["Lo que ganás de lunes a domingo define tu liga.","What you earn Monday to Sunday sets your league.","O que ganha de segunda a domingo define sua liga."],ligaF:["Te faltan {p} para {l}","{p} to reach {l}","Faltam {p} para {l}"],ligaMax:["¡Estás en la liga más alta!","You are in the top league!","Você está na liga mais alta!"],mejor:["Tu mejor semana","Your best week","Sua melhor semana"],clientas:["Clientas atendidas","Clients served","Clientes atendidas"],disenos:["Diseños aprendidos","Designs learned","Designs aprendidos"],mes:["Este mes","This month","Este mês"],l0:["Bronce","Bronze","Bronze"],l1:["Plata","Silver","Prata"],l2:["Oro","Gold","Ouro"],l3:["Platino","Platinum","Platina"],l4:["Diamante","Diamond","Diamante"],sonido:["Sonidos","Sounds","Sons"],musica:["Música","Music","Música"],idioma:["Idioma","Language","Idioma"],borrar:["Empezar de cero","Start over","Começar do zero"],borrarS:["Se borra todo tu avance. ¿Empezar de cero?","This erases all your progress. Start over?","Isso apaga todo o seu progresso. Começar do zero?"],si:["Sí, borrar","Yes, erase","Sim, apagar"],no:["No, seguir igual","No, keep playing","Não, continuar"]},Di=0,mr=["es","en","pt"];function gr(i){let t=mr.indexOf(String(i||"").slice(0,2));return i!==void 0&&(Di=t<0?1:t),document.documentElement.lang=mr[Di],mr[Di]}var rt=(i,t)=>{let e=zf[i]?zf[i][Di]:i;if(t)for(let n in t)e=e.replace("{"+n+"}",t[n]);return e},Ff=i=>i[Di],xe=i=>{if(i=Math.floor(i),i<1e4)return"$"+i.toLocaleString(Di===1?"en-US":"es-AR");let t=["K","M","B","T"],e=-1,n=i;for(;n>=1e3&&e<3;)n/=1e3,e++;let s=n<100?(Math.floor(n*10)/10).toString():Math.floor(n).toString();return"$"+(Di===1?s:s.replace(".",","))+t[e]};var uc=Math.PI*2,eo=i=>()=>(i=i*16807%2147483647,(i-1)/2147483646),ui=(i,t,e,n,s,...r)=>{let a=i.createLinearGradient(t,e,n,s);return r.forEach(([o,l])=>a.addColorStop(o,l)),a},dv=(i,t,e,n,s,r)=>{i.fillStyle=r,i.beginPath(),i.moveTo(0,0),i.lineTo(t,0),i.lineTo(t,e*(n+s)),i.quadraticCurveTo(t/2,e*(n-s),0,e*(n+s)),i.fill()},pv=(i,t,e,n,s,r="#ffd34d")=>{i.fillStyle=s;for(let a=0;a<5;a++){let o=a/5*uc-.3;i.beginPath(),i.ellipse(t+Math.cos(o)*n*.62,e+Math.sin(o)*n*.62,n*.5,n*.38,o,0,7),i.fill()}i.fillStyle=r,i.beginPath(),i.arc(t,e,n*.28,0,7),i.fill()},mv=(i,t,e,n,s)=>{i.fillStyle=s,i.beginPath(),i.moveTo(t,e+n),i.bezierCurveTo(t-n*1.7,e-n*.2,t-n*.7,e-n*1.2,t,e-n*.35),i.bezierCurveTo(t+n*.7,e-n*1.2,t+n*1.7,e-n*.2,t,e+n),i.fill()},Bf=(i,t,e,n,s)=>{i.fillStyle=s,i.beginPath();for(let r=0;r<8;r++){let a=r/8*uc,o=r%2?n*.28:n;i.lineTo(t+Math.sin(a)*o,e-Math.cos(a)*o)}i.fill()},to=(i,t,e,n,s,r,a=.6,o=2.4)=>{let l=eo(s);for(let c=0;c<n;c++)i.fillStyle=r[Math.floor(l()*r.length)],i.globalAlpha=.45+l()*.55,i.beginPath(),i.arc(l()*t,l()*e,(a+l()*o)*t/128,0,7),i.fill();i.globalAlpha=1};var gv="#f7cfcf",_v=["cuadrada","ovalada","almendra","bailarina","stiletto"],Xn=[{id:"nude",n:["Nude","Nude","Nude"],niv:1,costo:0,precio:5,f:1,b:"#e9b7a2"},{id:"rojo",n:["Rojo clásico","Classic red","Vermelho clássico"],niv:1,costo:0,precio:6,f:1,b:"#d4122f"},{id:"francesita",n:["Francesita","French tips","Francesinha"],niv:1,costo:40,precio:9,f:0,b:gv,d:(i,t,e)=>dv(i,t,e,.24,.075,"#fff")},{id:"chicle",n:["Rosa chicle","Bubblegum pink","Rosa chiclete"],niv:2,costo:110,precio:11,f:0,b:"#ff5fa8"},{id:"lunares",n:["Lunares","Polka dots","Bolinhas"],niv:2,costo:220,precio:14,f:1,b:"#ff8fb8",d:(i,t,e)=>{i.fillStyle="#fff";for(let n=0;n<8;n++)for(let s=0;s<4;s++)i.beginPath(),i.arc((s+(n%2?.75:.25))*t/3.4,(n+.5)*e/8,t*.062,0,7),i.fill()}},{id:"babyboomer",n:["Baby boomer","Baby boomer ombré","Baby boomer"],niv:3,costo:420,precio:18,f:2,b:"#f6c3bf",d:(i,t,e)=>{i.fillStyle=ui(i,0,0,0,e,[0,"#fff"],[.28,"rgba(255,255,255,.9)"],[.72,"rgba(255,255,255,0)"]),i.fillRect(0,0,t,e)}},{id:"corazones",n:["Corazones","Little hearts","Corações"],niv:3,costo:700,precio:22,f:2,b:"#ffd9e2",d:(i,t,e)=>{[[.3,.2,.13],[.7,.36,.1],[.34,.55,.1],[.68,.72,.12]].forEach(([n,s,r])=>mv(i,n*t,s*e,r*t,"#e3123f"))}},{id:"leopardo",n:["Animal print","Leopard print","Oncinha"],niv:4,costo:1200,precio:28,f:3,b:"#e9b877",d:(i,t,e)=>{let n=eo(77);for(let s=0;s<8;s++)for(let r=0;r<4;r++){let a=(r+.2+n()*.6+s%2*.4-.2)*t/3.6,o=(s+.3+n()*.5)*e/8,l=t*(.07+n()*.035);i.fillStyle="#b0713a",i.beginPath(),i.arc(a,o,l*.7,0,7),i.fill(),i.strokeStyle="#2f1a12",i.lineWidth=t*.04,i.lineCap="round";let c=n()*6;i.beginPath(),i.arc(a,o,l,c,c+1.9),i.stroke(),i.beginPath(),i.arc(a,o,l,c+2.7,c+4.6),i.stroke()}}},{id:"glitter",n:["Glitter","Glitter","Glitter"],niv:4,costo:1900,precio:34,f:2,b:"#e58ec2",ac:"glitter",d:(i,t,e)=>{i.fillStyle=ui(i,0,0,0,e,[0,"#ffd2ee"],[1,"#d76fb4"]),i.fillRect(0,0,t,e),to(i,t,e,700,5,["#fff","#ffe7a8","#ff9fd8","#c9b3ff","#fff6d6"])}},{id:"flores",n:["Florcitas","Daisies","Florzinhas"],niv:5,costo:3e3,precio:42,f:2,b:"#bfe3f5",d:(i,t,e)=>{[[.3,.16,.2],[.74,.34,.17],[.28,.55,.17],[.7,.76,.21]].forEach(([n,s,r])=>pv(i,n*t,s*e,r*t,"#fff"))}},{id:"gingham",n:["Cuadrillé","Gingham","Xadrez vichy"],niv:5,costo:4600,precio:50,f:0,b:"#fff",d:(i,t,e)=>{i.fillStyle="rgba(255,74,128,.5)";let n=t/5;for(let s=0;s<5;s+=2)i.fillRect(s*n,0,n,e);for(let s=0;s*n<e;s+=2)i.fillRect(0,s*n,t,n)}},{id:"marmol",n:["Mármol","Marble","Mármore"],niv:6,costo:7e3,precio:62,f:3,b:"#f7f4f2",d:(i,t,e)=>{let n=eo(31);for(let s=0;s<9;s++){i.strokeStyle=s%4===3?"rgba(212,170,84,.95)":`rgba(110,108,122,${.2+n()*.4})`,i.lineWidth=t*(.008+n()*.03),i.beginPath();let r=n()*t,a=-5;for(i.moveTo(r,a);a<e;)r+=(n()-.42)*t*.36,a+=e*(.06+n()*.09),i.lineTo(r,a);i.stroke()}}},{id:"cromo",n:["Cromo espejo","Mirror chrome","Cromado espelho"],niv:6,costo:11e3,precio:76,f:3,b:"#d9dbe6",ac:"cromo"},{id:"ojogato",n:["Ojo de gato","Cat eye","Olho de gato"],niv:7,costo:17e3,precio:92,f:2,b:"#3d1b6b",ac:"gato",d:(i,t,e)=>{i.fillStyle=ui(i,0,0,t,0,[0,"#1c0b3c"],[.3,"#5b2aa0"],[.5,"#e3c6ff"],[.7,"#5b2aa0"],[1,"#1c0b3c"]),i.save(),i.translate(t/2,e/2),i.rotate(.22),i.translate(-t/2,-e/2),i.fillRect(-t,-e,t*3,e*3),i.restore(),to(i,t,e,260,9,["#fff","#d9b8ff"],.3,1)}},{id:"acuarela",n:["Acuarela","Watercolor","Aquarela"],niv:7,costo:26e3,precio:112,f:2,b:"#fff8fb",d:(i,t,e)=>{[["255,130,170",.25,.2,.5],["120,190,255",.8,.42,.5],["255,214,110",.25,.62,.42],["180,140,255",.75,.85,.5]].forEach(([n,s,r,a])=>{let o=i.createRadialGradient(s*t,r*e,0,s*t,r*e,a*t);o.addColorStop(0,`rgba(${n},.85)`),o.addColorStop(.75,`rgba(${n},.5)`),o.addColorStop(1,`rgba(${n},0)`),i.fillStyle=o,i.fillRect(0,0,t,e)})}},{id:"llamas",n:["Llamas","Flames","Chamas"],niv:8,costo:4e4,precio:138,f:4,b:"#17131c",d:(i,t,e)=>{for(let[n,s]of[[1,"#ff3b2f"],[.78,"#ff9a1f"],[.52,"#ffe14d"]]){i.fillStyle=s,i.beginPath(),i.moveTo(0,e);for(let r=0;r<=5;r++){let a=r/5*t,o=e*(1-n*[.42,.74,.5,.86,.55,.7][r]);i.quadraticCurveTo(a-t*.13,e*(1-n*.22),a,o),i.quadraticCurveTo(a+t*.015,e*(1-n*.3),a+t*.1,e*(1-n*.24))}i.lineTo(t,e),i.fill()}}},{id:"aura",n:["Aura","Aura nails","Aura"],niv:8,costo:62e3,precio:168,f:2,b:"#ffd0e6",d:(i,t,e)=>{i.fillStyle="#ffc2df",i.fillRect(0,0,t,e);let n=i.createRadialGradient(t/2,e*.48,0,t/2,e*.48,t*.72);n.addColorStop(0,"#ff3f7f"),n.addColorStop(.38,"#ff7a5c"),n.addColorStop(.72,"rgba(255,196,120,.85)"),n.addColorStop(1,"rgba(255,194,223,0)"),i.fillStyle=n,i.fillRect(0,0,t,e)}},{id:"mariposas",n:["Mariposas","Butterflies","Borboletas"],niv:9,costo:95e3,precio:205,f:3,b:"#cfc4ff",d:(i,t,e)=>{i.fillStyle=ui(i,0,0,0,e,[0,"#8fb8ff"],[1,"#e9d5ff"]),i.fillRect(0,0,t,e),[[.38,.24,.23,.3],[.66,.62,.27,-.35]].forEach(([n,s,r,a])=>{i.save(),i.translate(n*t,s*e),i.rotate(a),r*=t;for(let o of[-1,1])i.fillStyle="#2b2350",i.beginPath(),i.ellipse(o*r*.62,-r*.35,r*.62,r*.5,o*-.6,0,7),i.ellipse(o*r*.5,r*.42,r*.44,r*.38,o*.6,0,7),i.fill(),i.fillStyle="#7d6bff",i.beginPath(),i.ellipse(o*r*.62,-r*.35,r*.43,r*.33,o*-.6,0,7),i.ellipse(o*r*.5,r*.42,r*.28,r*.23,o*.6,0,7),i.fill();i.fillStyle="#2b2350",i.beginPath(),i.ellipse(0,0,r*.1,r*.62,0,0,7),i.fill(),i.restore()})}},{id:"dorado",n:["Hojas de oro","Gold foil","Folhas de ouro"],niv:9,costo:145e3,precio:250,f:3,b:"#1d3b36",ac:"oro",d:(i,t,e)=>{let n=eo(12);for(let s=0;s<20;s++){let r=n()*t,a=n()*n()*e*1.1,o=t*(.05+n()*.13);i.fillStyle=["#ffe9a3","#e8b93f","#c98d1f"][s%3],i.beginPath();for(let l=0;l<7;l++){let c=l/7*uc,h=o*(.5+n()*.7);i.lineTo(r+Math.cos(c)*h,a+Math.sin(c)*h)}i.fill()}}},{id:"galaxia",n:["Galaxia","Galaxy","Galáxia"],niv:10,costo:22e4,precio:305,f:4,b:"#120b2e",ac:"gato",d:(i,t,e)=>{[["120,60,220",.3,.25,.8],["30,150,220",.75,.55,.7],["235,70,160",.3,.8,.7]].forEach(([n,s,r,a])=>{let o=i.createRadialGradient(s*t,r*e,0,s*t,r*e,a*t);o.addColorStop(0,`rgba(${n},.85)`),o.addColorStop(1,`rgba(${n},0)`),i.fillStyle=o,i.fillRect(0,0,t,e)}),to(i,t,e,150,3,["#fff","#cfe6ff"],.3,1.1),[[.3,.3,.1],[.7,.5,.13],[.4,.76,.09]].forEach(([n,s,r])=>Bf(i,n*t,s*e,r*t,"#fff"))}},{id:"perlas",n:["Perlas 3D","3D pearls","Pérolas 3D"],niv:11,costo:34e4,precio:375,f:2,b:"#fbe9e4",ac:"perla",p:[[.5,.14,.11],[.28,.24,.075],[.72,.25,.075],[.5,.34,.085],[.36,.47,.055],[.64,.48,.055],[.5,.58,.05]]},{id:"holo",n:["Holográfico","Holographic","Holográfico"],niv:12,costo:52e4,precio:460,f:3,b:"#cfd6ff",ac:"holo",d:(i,t,e)=>{i.fillStyle=ui(i,0,0,t,e,[0,"#ffb3e6"],[.2,"#b9c4ff"],[.4,"#aef5ff"],[.6,"#c9ffcf"],[.8,"#fff3ae"],[1,"#ffb9d5"]),i.fillRect(0,0,t,e),to(i,t,e,200,8,["#fff"],.3,.9)}},{id:"strass",n:["Strass","Rhinestones","Strass"],niv:13,costo:8e5,precio:570,f:4,b:"#e2457f",ac:"strass",p:[[.5,.1,.1],[.3,.17,.08],[.7,.17,.08],[.5,.24,.09],[.36,.33,.07],[.64,.33,.07],[.5,.42,.075],[.5,.54,.06],[.5,.65,.05]]},{id:"mise",n:["Edición MISE","MISE edition","Edição MISE"],niv:14,costo:125e4,precio:720,f:3,b:"#8b3dff",ac:"cromo",d:(i,t,e)=>{i.fillStyle=ui(i,0,e,t,0,[0,"#8a35ff"],[.5,"#6f86ff"],[1,"#28c4ff"]),i.fillRect(0,0,t,e),i.strokeStyle="#fff",i.lineWidth=t*.1,i.lineJoin="miter",i.beginPath(),i.moveTo(t*.24,e*.6),i.lineTo(t*.24,e*.4),i.lineTo(t*.5,e*.53),i.lineTo(t*.76,e*.4),i.lineTo(t*.76,e*.6),i.stroke()}}],pn=Object.fromEntries(Xn.map((i,t)=>[i.id,Object.assign(i,{i:t})]));function no(i,t=128,e=224,n=document.createElement("canvas")){n.width=t,n.height=e;let s=n.getContext("2d");return s.fillStyle=i.b,s.fillRect(0,0,t,e),i.d&&i.d(s,t,e),n}function Cs(i,t){let e=Math.pow(Math.min(1,t/.16+1e-4),.5)*.5,n=(r,a,o)=>(o=Math.min(1,Math.max(0,(o-r)/(a-r))),o*o*(3-2*o)),s=[()=>1-.06*t-(t>.95?Math.pow((t-.95)/.05,3)*.16:0),()=>t<.68?1:Math.sqrt(Math.max(0,1-((t-.68)/.32)**2)),()=>t<.4?1:Math.pow(Math.max(0,1-((t-.4)/.6)**2),.72),()=>1-.5*n(.4,1,t)-(t>.96?((t-.96)/.04)**3*.1:0),()=>1-Math.pow(n(.3,1.04,t)*1,1.02)*.97][i]();return Math.min(e*2,1)*.5*Math.max(0,s)}function hc(i,t,e,n,s=0){i.beginPath();let r=40;for(let a=0;a<=r;a++){let o=a/r;i[a?"lineTo":"moveTo"](e/2-Cs(t,o)*e*(1-s),n-o*n)}for(let a=r;a>=0;a--){let o=a/r;i.lineTo(e/2+Cs(t,o)*e*(1-s),n-o*n)}i.closePath()}var _r={};function xr(i,t=160){let e=i+t;if(_r[e])return _r[e];let n=pn[i],s=document.createElement("canvas");s.width=s.height=t;let r=s.getContext("2d"),a=t*.88,o=a*.56;if(r.translate((t-o)/2,t*.05),r.save(),r.shadowColor="rgba(60,10,60,.35)",r.shadowBlur=t*.05,r.shadowOffsetY=t*.025,hc(r,n.f,o,a),r.fillStyle=n.b,r.fill(),r.restore(),r.save(),hc(r,n.f,o,a),r.clip(),r.drawImage(no(n),0,0,o,a),n.ac==="cromo"&&(r.globalAlpha=n.id==="mise"?.35:1,r.fillStyle=ui(r,0,0,o,a,[0,"#fff"],[.22,"#9aa0b5"],[.4,"#f7f8ff"],[.56,"#6d7288"],[.75,"#e9ecf9"],[1,"#8e93a8"]),r.fillRect(0,0,o,a),r.globalAlpha=1),n.p)for(let[c,h,u]of n.p){let p=c*o,f=(1-h)*a*1,g=u*o;if(n.ac==="perla"){let _=r.createRadialGradient(p-g*.3,f-g*.35,0,p,f,g);_.addColorStop(0,"#fff"),_.addColorStop(.6,"#f3e4e8"),_.addColorStop(1,"#c4a6b4"),r.fillStyle=_,r.beginPath(),r.arc(p,f,g,0,7),r.fill()}else r.fillStyle="#dff1ff",r.beginPath(),r.arc(p,f,g,0,7),r.fill(),Bf(r,p,f,g*1.1,"#fff"),r.strokeStyle="#8fb6dd",r.lineWidth=1,r.beginPath(),r.arc(p,f,g,0,7),r.stroke()}let l=ui(r,0,0,o,0,[0,"rgba(40,0,40,.28)"],[.18,"rgba(40,0,40,0)"],[.82,"rgba(40,0,40,0)"],[1,"rgba(40,0,40,.28)"]);return r.fillStyle=l,r.fillRect(0,0,o,a),r.fillStyle="rgba(255,255,255,.62)",r.beginPath(),r.ellipse(o*.27,a*.55,o*.055,a*.25,.03,0,7),r.fill(),r.restore(),_r[e]=s}var Ps=(i,t=160)=>{let e="u"+i+t;return _r[e]||(_r[e]=xr(i,t).toDataURL())},io=i=>Ff(pn[i].n);var $t,qn,ln,Gf;var Is=0,yr=0,Hf,Yn={son:!0,mus:!0};function Vf(){if(!$t){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;$t=new i;let t=$t.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.connect($t.destination),qn=$t.createGain(),qn.gain.value=.8,qn.connect(t),ln=$t.createGain(),ln.gain.value=0;let e=$t.createBiquadFilter();e.type="lowpass",e.frequency.value=3600,ln.connect(e),e.connect(t);let n=$t.sampleRate*1.5,s=$t.createBuffer(1,n,$t.sampleRate),r=s.getChannelData(0);for(let a=0;a<n;a++)r[a]=Math.random()*2-1;Gf=s}$t.state!=="running"&&$t.resume(),Hf||(Is=$t.currentTime+.1,Hf=setInterval(vv,90)),pc()}function pc(){$t&&(ln.gain.setTargetAtTime(Yn.mus?.3:0,$t.currentTime,.3),qn.gain.setTargetAtTime(Yn.son?.8:0,$t.currentTime,.05))}function Wf(i){$t&&(i?$t.suspend():$t.resume())}var Ue=()=>$t&&$t.state==="running"&&Yn.son;function de(i,t=0,e=.2,n=.2,s="sine",r=.004,a=qn,o){let l=$t.createOscillator(),c=$t.createGain(),h=$t.currentTime+t;l.type=s,l.frequency.setValueAtTime(i,h),o&&l.frequency.exponentialRampToValueAtTime(o,h+e),c.gain.setValueAtTime(0,h),c.gain.linearRampToValueAtTime(n,h+r),c.gain.exponentialRampToValueAtTime(6e-4,h+e),l.connect(c),c.connect(a),l.start(h),l.stop(h+e+.03)}function Ni(i,t,e,n,s=1,r="bandpass",a=qn,o){let l=$t.createBufferSource(),c=$t.createGain(),h=$t.createBiquadFilter(),u=$t.currentTime+i;l.buffer=Gf,h.type=r,h.frequency.setValueAtTime(n,u),o&&h.frequency.exponentialRampToValueAtTime(o,u+t),h.Q.value=s,c.gain.setValueAtTime(0,u),c.gain.linearRampToValueAtTime(e,u+Math.min(.012,t/4)),c.gain.exponentialRampToValueAtTime(6e-4,u+t),l.connect(h),h.connect(c),c.connect(a),l.start(u,Math.random()),l.stop(u+t+.02)}var bn=(i,t,e=.12,n=.5)=>{de(i,t,n,e),de(i*2.76,t,n*.45,e*.28),de(i*5.4,t,n*.2,e*.1)},fc=0,dc=0,Xf=()=>{if(!Ue())return;let i=$t.currentTime;if(i-dc<.035)return;fc=i-dc<.5?Math.min(fc+1,22):0,dc=i;let t=1050*Math.pow(2,fc/24);de(t,0,.07,.07,"triangle"),de(t*1.5,.035,.16,.075,"triangle")},qf=()=>{Ue()&&de(420+Math.random()*120,0,.05,.05,"triangle")},mc=(i=1)=>{Ue()&&de(330*i,0,.09,.17,"sine",.003,qn,760*i)},Sn=()=>{Ue()&&(de(620,0,.05,.1,"triangle"),de(930,.03,.07,.07,"triangle"))},Yf=i=>{Ue()&&(bn(1250+i*95,0,.06,.18),Ni(0,.03,.05,5200))},jf=i=>{Ue()&&(bn(980+i*60,0,.055,.16),de(190,0,.05,.09))},gc=()=>{Ue()&&(bn(1568,0,.06,.7),bn(1244.5,.16,.055,.8))},$f=()=>{if(Ue())for(let i=0;i<3;i++)Ni(i*.13,.12,.09,2400+i*500,1.6)},ro=()=>{Ue()&&[1046,1318,1568,2093].forEach((i,t)=>bn(i,t*.055,.06,.4))},Oi=()=>{Ue()&&(Ni(0,.3,.09,700,.8,"bandpass",qn,5200),[523,659,784,1046,1318].forEach((i,t)=>{de(i,.05+t*.065,.32,.11,"triangle"),bn(i*2,.05+t*.065,.035,.4)}),de(110,0,.22,.25,"sine",.004,qn,60))},br=()=>{if(Ue()){[523,659,784,1046].forEach((i,t)=>de(i,t*.11,.3,.13,"triangle")),[1046,1318,1568].forEach(i=>{de(i,.46,.95,.075,"triangle"),bn(i,.46,.05,1.1)});for(let i=0;i<9;i++)bn(1600+Math.random()*2400,.5+i*.06,.022,.3)}},Sr=()=>{Ue()&&[784,988,1175,1568].forEach((i,t)=>bn(i,t*.09,.07,.5))},_c=()=>{Ue()&&(de(240,0,.1,.1,"triangle"),de(190,.09,.14,.1,"triangle"))},Zf=()=>{Ue()&&Ni(0,.085,.11,3600+Math.random()*1700,2.2)},Jf=()=>{Ue()&&Ni(0,.1,.03,1200+Math.random()*500,1)},ao=i=>{Ue()&&(bn(1046*Math.pow(2,[0,2,4,7,9][i%5]/12),0,.09,.5),mc(1.3))},Kf=i=>{Ue()&&de(220+i*260,0,.12,.035,"sawtooth")},xv=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59],[53,57,60,67],[55,59,62,65],[52,55,59,62],[57,60,64,67]],kf=[72,74,76,79,81,84],so=2,Mr=i=>440*Math.pow(2,(i-69)/12);function vv(){if(!$t||$t.state!=="running")return;Is<$t.currentTime-.3&&(Is=$t.currentTime+.05);let i=60/92/2;for(;Is<$t.currentTime+.28;){let t=Is-$t.currentTime+(yr%2?i*.14:0),e=xv[Math.floor(yr/8)%8],n=yr%8;Yn.mus&&((n===0||n===3||n===6)&&e.forEach((s,r)=>{de(Mr(s),t+r*.012,n?.5:1.1,n?.035:.055,"triangle",.012,ln),n||de(Mr(s+12),t+r*.012,.5,.012,"sine",.01,ln)}),(n===0||n===5)&&de(Mr(e[0]-12),t,.42,.17,"sine",.01,ln),(n===0||n===4)&&de(125,t,.16,.24,"sine",.003,ln,45),(n===2||n===6)&&Ni(t,.11,.07,1900,.7,"bandpass",ln),Ni(t,.035,n%2?.018:.032,8200,.8,"highpass",ln),Math.floor(yr/64)%2&&Math.random()<(n%2?.3:.55)&&(so=Math.max(0,Math.min(5,so+Math.floor(Math.random()*3)-1)),de(Mr(kf[so]),t,.42,.05,"sine",.006,ln),de(Mr(kf[so])*2,t,.15,.012,"sine",.004,ln))),yr++,Is+=i}}var Pt=i=>document.getElementById(i),yv=window.__dir||(i=>i),Se,jn=()=>_d(),fi=null,Er=-1,Mc="",Mv='<svg viewBox="0 0 20 20"><path d="M3 3l14 14M17 3L3 17"/></svg>',bv=[["#c98148","#f0b27e","#8a4f25"],["#a9b4c6","#e6ecf5","#6d7a90"],["#f0ad1c","#ffe184","#b27405"],["#58c0b7","#c5f4ee","#26857d"],["#4c9bff","#cfe9ff","#7c3aed"]],Qf=i=>{let[t,e,n]=bv[i];return`<svg class="med" viewBox="0 0 100 100"><path d="M28 4h44L60 40H40z" fill="${i>3?"#8b3dff":"#ff4f9a"}"/><path d="M44 4h12v36H44z" fill="#fff" opacity=".55"/><circle cx="50" cy="62" r="33" fill="${n}"/><circle cx="50" cy="60" r="32" fill="${t}"/><circle cx="50" cy="60" r="25" fill="${e}"/><path d="M41 76V56c0-9 4-15 9-15s9 6 9 15v20z" fill="${t}"/><path d="M41 56c0-9 4-15 9-15s9 6 9 15c-5-4-13-4-18 0z" fill="#fff"/></svg>`},td={zap:["#e3f4ff",'<path d="M3 21c0-5 1-10 1-10l6-2 4 5 10 4c4 1 5 3 5 6H3z" fill="#28a7e8"/><path d="M3 24h26v3H5c-1 0-2-1-2-3z" fill="#fff" stroke="#28a7e8" stroke-width="1.500"/><path d="M13 14l3-2M16 16l3-2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'],ban:["#ffe9f2",'<rect x="2" y="22" width="28" height="4" rx="2" fill="#c6a15a"/><rect x="5" y="12" width="7" height="10" rx="2" fill="#ff4f9a"/><rect x="7" y="6" width="3" height="7" rx="1" fill="#33203f"/><rect x="13" y="12" width="7" height="10" rx="2" fill="#8b5cf6"/><rect x="15" y="6" width="3" height="7" rx="1" fill="#33203f"/><rect x="21" y="12" width="7" height="10" rx="2" fill="#ffc62e"/><rect x="23" y="6" width="3" height="7" rx="1" fill="#33203f"/>'],man:["#fff0dc",'<path d="M9 29V16l-4-4c-1-2 1-3 3-2l4 3V5c0-3 4-3 4 0v6-8c0-3 4-3 4 0v9-7c0-2 4-2 4 0v14c0 5-2 8-4 10z" fill="#f3b48c"/><path d="M12.500 5c0-2 3-2 3 0v3h-3zM16.500 3c0-2 3-2 3 0v3h-3zM20.500 5c0-2 3-2 3 0v3h-3z" fill="#ff4f9a"/>'],maq:["#ece4ff",'<rect x="3" y="8" width="26" height="17" rx="6" fill="#8b5cf6"/><path d="M8 25v-6c0-3 3-4 8-4s8 1 8 4v6z" fill="#2a1240"/><path d="M10 17h12" stroke="#c9a6ff" stroke-width="2.500" stroke-linecap="round"/><circle cx="24" cy="12" r="1.600" fill="#7dffb2"/>'],equ:["#dff8ea",'<circle cx="11" cy="11" r="5" fill="#f3b48c"/><path d="M6 11c0-7 10-7 10 0-3-2-7-2-10 0z" fill="#6d3a22"/><path d="M3 27c0-7 3-10 8-10s8 3 8 10z" fill="#1f9d52"/><circle cx="22" cy="13" r="4" fill="#8d5836"/><path d="M18 13c0-6 8-6 8 0-2-2-6-2-8 0z" fill="#2a1b16"/><path d="M19 27c1-5 0-7 3-8 5 0 7 3 7 8z" fill="#28a7e8"/>'],pre:["#ffe7e7",'<path d="M16 28C4 20 3 13 6 9c3-3 8-2 10 2 2-4 7-5 10-2 3 4 2 11-10 19z" fill="#ff4f6e"/><path d="M9 12c1-2 3-2 4-1" stroke="#fff" stroke-width="2.200" stroke-linecap="round" fill="none"/>']},Ls=i=>{if(i=Math.floor(i),i===Er)return;let t=Pt("plata");Pt("din").textContent=xe(i),i>Er&&Er>=0&&!t.classList.contains("salta")&&(t.classList.add("salta"),setTimeout(()=>t.classList.remove("salta"),230)),Er=i,ed()},vc=0;function ed(){vc||(vc=setTimeout(()=>{if(vc=0,!Se)return;let i=jn();Pt("bAca").classList.toggle("hay",Xn.some(t=>!i.dis.includes(t.id)&&t.niv<=i.nivel&&t.costo<=i.dinero)),Pt("bMej").classList.toggle("hay",Object.keys(pi).some(t=>i.mej[t]<pi[t].max&&zi(t)<=i.dinero&&nd(t))),fi&&fi.r&&fi.r(1)},250))}var nd=i=>i!=="equ"||Se.equipo.length>0,Sc=(i,t)=>{Pt("nNum").textContent=i,Pt("nBar").style.transform=`scaleX(${Math.min(1,t)})`},id=()=>ed(),sd=i=>{i!==Mc&&(Mc=i,Pt("meta").textContent=i)};function rd(i,t){let e=(i>0?`<span>×2 · ${Math.ceil(i)}</span>`:"")+(t>0?`<span class="v">${rt("regV")} · ${Math.ceil(t)}</span>`:""),n=Pt("efec");n.dataset.s!==e&&(n.dataset.s=e,n.innerHTML=e)}var bc=[],yc=new I;function ad(i,t,e,n){let s=bc.find(r=>r.t>=1);s||(s={e:document.createElement("b")},Pt("flotan").append(s.e),bc.push(s)),Object.assign(s,{t:0,x:t,y:e,z:n}),s.e.textContent=i}function od(i,t){for(let e of bc){if(e.t>=1){e.e.style.opacity!=="0"&&(e.e.style.opacity="0");continue}e.t+=t/1.3,yc.set(e.x,e.y+e.t*.9,e.z).project(i);let n=Math.min(1,e.t*7);e.e.style.transform=`translate(${((yc.x+1)/2*innerWidth).toFixed(1)}px,${((1-yc.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-50%) scale(${n})`,e.e.style.opacity=e.t>.7?((1-e.t)/.3).toFixed(2):"1"}}var oo=null;function ld(i,t){i!==oo&&(oo=i,Pt("vip").hidden=!i,i&&(Pt("vIco").innerHTML=`<img src="${Ps(i.cl.d.id,160)}" alt="">`,Pt("vT").textContent=rt("vip"),Pt("vP").textContent=rt("paga")+" "+xe(t),Pt("vB").textContent=rt("vipB"),Sr()))}function Ec(i){Pt("mano").hidden=!i,Pt("juego").hidden=i,Pt("flotan").hidden=i,i&&(Pt("vip").hidden=!0,oo=null)}function $n(i,t,e){fi={r:e,cartel:t};let n=Pt("panel");return n.className=t?"cartel":"",n.innerHTML=i,n.hidden=Pt("fondo").hidden=!1,Lc("cartel"),n.querySelectorAll(".x").forEach(s=>s.onclick=di),n}function di(){fi&&(fi=null,Pt("panel").hidden=Pt("fondo").hidden=!0,Sn(),Lc("juego"),qe())}var co=(i,t)=>`<div class="cab"><h2>${i}</h2>${t?`<span class="din">${xe(jn().dinero)}</span>`:""}<button class="x" aria-label="${rt("cerrar")}">${Mv}</button></div>`;function Sv(){Sn();let i=t=>{let e=jn(),n=Xn;if(t){let r=document.querySelector("#panel .din");r&&(r.textContent=xe(e.dinero)),document.querySelectorAll("#panel .pre").forEach(a=>{let o=pn[a.dataset.d];a.classList.toggle("no",o.costo>e.dinero)});return}let s=$n(co(rt("academia"),1)+`<p class="sub">${rt("academiaS")}</p><div class="lista"><div class="dis">${n.map(r=>{let a=e.dis.includes(r.id),o=!a&&r.niv>e.nivel;return`<div class="d ${a?"ya":o?"no":""}"><img src="${Ps(r.id,200)}" alt=""><b>${io(r.id)}</b><em><strong>${xe(uo(r))}</strong> ${rt("porU")}</em>${a?`<span class="ok">${rt("sabes")}</span>`:o?`<span class="f">${rt("falta",{n:r.niv})}</span>`:`<button class="pre ${r.costo>e.dinero?"no":""}" data-d="${r.id}" aria-label="${rt("aprender")} ${io(r.id)}">${xe(r.costo)}</button>`}</div>`}).join("")}</div></div>`,0,i);s.querySelectorAll(".pre").forEach(r=>r.onclick=()=>{if(Ac(pn[r.dataset.d])){let a=s.querySelector(".lista").scrollTop;i(),document.querySelector("#panel .lista").scrollTop=a}})};i()}function Ev(){Sn();let i={zap:["mZap","mZapD"],ban:["mBan","mBanD"],man:["mMan","mManD"],maq:["mMaq"],equ:["mEqu","mEquD"],pre:["mPre","mPreD"]},t=e=>{let n=jn();if(e){let r=document.querySelector("#panel .din");r&&(r.textContent=xe(n.dinero)),document.querySelectorAll("#panel .pre").forEach(a=>a.classList.toggle("no",zi(a.dataset.k)>n.dinero));return}$n(co(rt("mejoras"),1)+`<div class="lista">${Object.keys(i).filter(nd).map(r=>{let a=n.mej[r],o=pi[r].max,l=a>=o;return`<div class="fila"><span class="ic" style="background:${td[r][0]}"><svg viewBox="0 0 32 32">${td[r][1]}</svg></span><div class="tx"><b>${r==="maq"?rt("maq"+Math.min(o,a+(l?0:1))):rt(i[r][0])}</b><p>${r==="maq"?rt("ahora")+": "+rt("maq"+a):rt(i[r][1])}</p><div class="niv">${Array.from({length:o},(c,h)=>`<i class="${h<a?"s":""}"></i>`).join("")}</div></div>${l?`<span class="ok">${rt("max")}</span>`:`<button class="pre ${zi(r)>n.dinero?"no":""}" data-k="${r}">${xe(zi(r))}</button>`}</div>`}).join("")}</div>`,0,t).querySelectorAll(".pre").forEach(r=>r.onclick=()=>{Rc(r.dataset.k)&&t()})};t()}function Tv(){Sn();let i=jn(),t=i.sem.n,e=gd(t),n=lo[e+1],s=lo[e];$n(co(rt("ligaT"))+`<div class="lista"><div class="liga">${Qf(e)}<h3>${rt("l"+e)}</h3><span class="gran">${xe(t)}</span><i class="barra"><u style="transform:scaleX(${n?Math.max(.03,(t-s)/(n-s)):1})"></u></i><p>${n?rt("ligaF",{p:xe(n-t),l:rt("l"+(e+1))}):rt("ligaMax")}</p><div class="esc">${[0,1,2,3,4].map(r=>`<div class="${r===e?"y":r<e?"g":""}">${Qf(r)}${rt("l"+r)}</div>`).join("")}</div><div class="dat"><div><span>${rt("mejor")}</span><b>${xe(i.mejor)}</b></div><div><span>${rt("mes")}</span><b>${xe(i.mes.n)}</b></div><div><span>${rt("clientas")}</span><b>${i.aten}</b></div><div><span>${rt("disenos")}</span><b>${i.dis.length}/${Xn.length}</b></div></div><p class="sub" style="padding:10px 0 0">${rt("ligaD")}</p></div></div>`)}function cd(){Sn();let i=jn(),t=$n(co(rt("ajustes"))+`<div class="lista"><button class="aj ${i.son?"on":""}" data-a="son" role="switch" aria-checked="${!!i.son}">${rt("sonido")}<span class="sw"></span></button><button class="aj ${i.mus?"on":""}" data-a="mus" role="switch" aria-checked="${!!i.mus}">${rt("musica")}<span class="sw"></span></button><div class="aj">${rt("idioma")}<span class="idi">${mr.map(e=>`<button class="${e===gr()?"s":""}" data-i="${e}">${e.toUpperCase()}</button>`).join("")}</span></div><button class="aj" id="aBor" style="color:#b3233f;justify-content:center">${rt("borrar")}</button></div>`);t.querySelectorAll("[data-a]").forEach(e=>e.onclick=()=>{let n=e.dataset.a;i[n]=i[n]?0:1,Yn[n]=!!i[n],pc(),e.classList.toggle("on",!!i[n]),e.setAttribute("aria-checked",!!i[n]),Sn()}),t.querySelectorAll("[data-i]").forEach(e=>e.onclick=()=>{gr(e.dataset.i),i.idi=e.dataset.i,wc();for(let n of Se.pads)n.dibuja();cd()}),Pt("aBor").onclick=()=>{let e=$n(`<h2>${rt("borrar")}</h2><p>${rt("borrarS")}</p><button class="boton flaco" id="cNo">${rt("no")}</button><button class="boton rojo" id="cSi">${rt("si")}</button>`,1);e.querySelector("#cNo").onclick=di,e.querySelector("#cSi").onclick=()=>{di(),xd()}}}var ho=i=>`<img class="bot" src="${yv(`img/robot-${i}.webp`)}" alt="">`;function hd(i,t,e){let n=$n(ho("festeja")+`<h2>${rt("subiste",{n:i})}</h2><span class="gran">+${xe(t)}</span>${e?`<p>${rt("nuevoD")}</p><div style="display:flex;gap:6px;justify-content:center">${Xn.filter(s=>s.niv===i).map(s=>`<img src="${Ps(s.id,200)}" width="84" height="84" alt="">`).join("")}</div>`:""}<button class="boton" id="cOk">${rt("genial")}</button>`,1);n.querySelector("#cOk").onclick=di}function ud(i){$n(ho("v1")+`<h2>${rt("regalo")}</h2><p>${rt("regD")}</p><div class="reg"><button data-r="x"><svg viewBox="0 0 54 54"><circle cx="27" cy="27" r="25" fill="#ffc62e"/><circle cx="27" cy="27" r="20" fill="#ffe184"/><text x="27" y="36" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="25" fill="#a05b00">×2</text></svg><b>${rt("regX")}</b><em>${rt("seg",{n:60})}</em></button><button data-r="m"><svg viewBox="0 0 54 54"><rect x="10" y="6" width="34" height="26" rx="4" fill="#35b45a"/><circle cx="27" cy="18" r="6" fill="#d9ffe2"/><path d="M4 20l23 15 23-15v24a5 5 0 01-5 5H9a5 5 0 01-5-5z" fill="#8b5cf6"/><path d="M5 47l17-15M49 47L32 32" stroke="#c9b0ff" stroke-width="2.500"/></svg><b>${rt("regM")}</b><em>${xe(Se.sobre())}</em></button><button data-r="v"><svg viewBox="0 0 54 54"><path d="M13 5h14v15l14 5c5 2 6 6 6 10H13z" fill="#1fb6f0"/><path d="M27 12h-7M28 19l-7 2" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M11 35h37v4H11z" fill="#33203f"/><circle cx="19" cy="44" r="6" fill="#ff4f9a"/><circle cx="39" cy="44" r="6" fill="#ff4f9a"/></svg><b>${rt("regV")}</b><em>${rt("seg",{n:60})}</em></button></div>`,1).querySelectorAll("[data-r]").forEach(e=>e.onclick=()=>{di(),i(e.dataset.r)})}function fd(i,t){let e=$n(ho("dinero")+`<h2>${rt("volviste")}</h2><p>${rt("volvisteD")}</p><span class="gran">${xe(i)}</span><button class="boton verde" id="cOk">${rt("cobrar")}</button>`,1);e.querySelector("#cOk").onclick=()=>{di(),t()}}function Tc(){let i=jn().salon+1,t=$n(ho("festeja")+`<h2>${rt("mudT")} ${rt("s"+i)}</h2><p>${rt("mudD")}</p><button class="boton" id="cOk">${rt("mudB")}</button>`,1);t.querySelector("#cOk").onclick=()=>{di(),Cc()}}function wc(){Pt("tMini").textContent=rt("mini"),Pt("tLema").textContent=rt("lema"),Pt("nTxt").textContent=rt("s"+jn().salon),Pt("bAca").children[1].textContent=rt("academia"),Pt("bMej").children[1].textContent=rt("mejoras"),Pt("bLig").children[1].textContent=rt("liga"),Pt("bAj").setAttribute("aria-label",rt("ajustes")),Pt("bNivel").setAttribute("aria-label",rt("nivel")),Pt("bJugar").textContent=rt(jn().aten?"seguir":"jugar"),Mc="-"}function dd(i){Er=-1,Ls(i.dinero),Sc(i.nivel,i.xp/Tr(i.nivel)),wc()}function pd(){let i=Pt("carga");i.style.opacity=0,setTimeout(()=>i.remove(),420),Pt("bJugar").onclick=()=>{Pt("titulo").classList.add("va"),setTimeout(()=>Pt("titulo").hidden=!0,380),Pt("juego").hidden=!1,Ic()}}function md(i){Se=i,wc(),Pt("iAca").src=Ps("corazones",200),Pt("bAca").onclick=Sv,Pt("bMej").onclick=Ev,Pt("bLig").onclick=Pt("bNivel").onclick=Tv,Pt("bAj").onclick=cd,Pt("fondo").onclick=()=>{fi&&!fi.cartel&&di()},Pt("vip").onclick=()=>{let l=oo;l&&(Sn(),Pc(l))};let t=Pt("gl"),e=Pt("pal"),n=null,s,r,a=()=>{n=null,Se.pal.x=Se.pal.y=0,e.style.display="none",Se.mano.dedo(0,0,"fin")};t.addEventListener("pointerdown",l=>{if(l.preventDefault(),n===null){n=l.pointerId;try{t.setPointerCapture(n)}catch{}if(Se.est==="mano")return Se.mano.dedo(l.clientX,l.clientY,"ini");Se.est==="juego"&&(s=l.clientX,r=l.clientY,e.style.display="block",e.style.left=s+"px",e.style.top=r+"px",e.firstChild.style.transform="")}}),t.addEventListener("pointermove",l=>{if(l.pointerId!==n)return;if(Se.est==="mano")return Se.mano.dedo(l.clientX,l.clientY,"va");if(Se.est!=="juego")return;let c=l.clientX-s,h=l.clientY-r,u=Math.hypot(c,h),p=50;u>p&&(s+=c/u*(u-p),r+=h/u*(u-p),e.style.left=s+"px",e.style.top=r+"px",c=c/u*p,h=h/u*p),e.firstChild.style.transform=`translate(${c}px,${h}px)`;let f=u<7?0:1;Se.pal.x=c/p*f,Se.pal.y=h/p*f});for(let l of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(l,c=>{c.pointerId===n&&a()});let o=Pt("mBoton");o.addEventListener("pointerdown",l=>{l.preventDefault(),Se.mano.boton(1)});for(let l of["pointerup","pointercancel","pointerleave"])o.addEventListener(l,()=>Se.mano.boton(0));o.addEventListener("click",l=>{l.detail===0&&Se.mano.boton(1)}),addEventListener("contextmenu",l=>l.preventDefault()),addEventListener("gesturestart",l=>l.preventDefault()),document.addEventListener("dblclick",l=>l.preventDefault())}var wr=i=>document.getElementById(i),Us=20,mn=12,je=144,$e=256,vd=["#ff6fa8","#5cc8c0","#7d8cff","#ffb14a","#f7ecef","#59b7f2"],Rv={cromo:[.07,1],oro:[.16,.75],gato:[.1,.35],holo:[.1,.6],glitter:[.2,.3],perla:[.12,.05],strass:[.1,.1]},Cv=(i,t,e)=>.92+.1*Math.sin(t*7+e)+.07*Math.sin(t*15+e*2.3),Ar=class i{constructor(t,e){this.i=e,this.d=t;let n=this.g=new ue;n.position.set(t.x,t.y,t.z),n.rotation.order="ZXY",n.rotation.z=t.ang,n.rotation.x=-t.cae,this.r=t.r;let s=(Us+1)*(mn+1),r=new Float32Array(s*2),a=[];for(let o=0;o<=Us;o++)for(let l=0;l<=mn;l++){let c=o*(mn+1)+l;r[c*2]=l/mn,r[c*2+1]=o/Us,o<Us&&l<mn&&a.push(c,c+1,c+mn+1,c+1,c+mn+2,c+mn+1)}this.geo=new re,this.geo.setAttribute("position",new Ht(new Float32Array(s*3),3)),this.geo.setAttribute("uv",new Ht(r,2)),this.geo.setIndex(a),this.c=document.createElement("canvas"),this.c.width=je,this.c.height=$e,this.x=this.c.getContext("2d"),this.tx=new an(this.c),this.tx.colorSpace=Qt,this.tx.anisotropy=8,this.mat=new Vn({map:this.tx,roughness:.45,side:Be,clearcoat:0,clearcoatRoughness:.04,envMapIntensity:1.1}),this.m=new Bt(this.geo,this.mat),this.m.castShadow=!0,n.add(this.m),this.mk=document.createElement("canvas"),this.mk.width=je,this.mk.height=$e,this.mx=this.mk.getContext("2d",{willReadFrequently:!0}),this.pz=new ue,n.add(this.pz),this.toque=new Bt(new Ce(t.r*4.2,t.r*6),new _e({visible:!1})),this.toque.position.set(0,t.r*.4,t.r*1.02),this.toque.userData.u=this,n.add(this.toque)}nueva(t){for(this.dis=t,this.lim=0,this.pin=0,this.lis=0,this.hech=0,this.mx.clearRect(0,0,je,$e);this.pz.children.length;)this.pz.remove(this.pz.children[0]);this.col=new mt(t.b),Object.assign(this.mat,{roughness:.45,metalness:0,clearcoat:0}),this.forma(),this.dibuja()}largo(){return this.r*(3.5+[0,.1,.45,.55,.75][this.dis.f]*this.lim)}punto(t,e,n=0){let s=this.largo(),r=this.lim,a=Cs(this.dis.f,t),l=(Math.min(1,Math.pow(t/.16+1e-4,.5))*.5*(1-r)+a*r)*2,c=this.r*1.02,h=-this.r*1.55,u=e*l*1.02,p=h+t*s;r<1&&(p-=(1-r)*s*Math.max(0,t-.72)/.28*(1-Cv(t,e,this.i*2))*1.6);let f=Math.pow(Math.max(0,t-.45),2)*s*.16;return[Math.sin(u)*(c+n),p,Math.cos(u)*(c*.62+n)+c*.42+Math.sin(Math.min(1,t*2.2)*1.57)*this.r*.07-f]}forma(){let t=this.geo.attributes.position;for(let e=0;e<=Us;e++)for(let n=0;n<=mn;n++){let s=this.punto(e/Us,n/mn*2-1);t.setXYZ(e*(mn+1)+n,...s)}t.needsUpdate=!0,this.geo.computeVertexNormals(),this.geo.computeBoundingSphere()}dibuja(){let t=this.x,e=this.piel||"#f6c6b4",n=t.createLinearGradient(0,$e,0,0);if(n.addColorStop(0,"#f7d3cb"),n.addColorStop(.12,"#f3b7b0"),n.addColorStop(.7,"#f1aaa6"),n.addColorStop(.8,"#fbeee6"),n.addColorStop(1,"#fff8f0"),t.globalCompositeOperation="source-over",t.fillStyle=n,t.fillRect(0,0,je,$e),t.fillStyle="rgba(255,245,240,.75)",t.beginPath(),t.ellipse(je/2,$e*.985,je*.27,$e*.1,0,0,7),t.fill(),this.pin>0){let s=i.aux||(i.aux=document.createElement("canvas"));s.width=je,s.height=$e;let r=s.getContext("2d");this.lis?r.drawImage(no(this.dis,je,$e,i.a2||(i.a2=document.createElement("canvas"))),0,0):(r.fillStyle=this.dis.b,r.fillRect(0,0,je,$e)),this.pin<1&&(r.globalCompositeOperation="destination-in",r.drawImage(this.mk,0,0)),t.drawImage(s,0,0)}this.tx.needsUpdate=!0}pincel(t,e){let n=this.mx,s=(t+1)/2*je,r=(1-e)*$e;n.strokeStyle=n.fillStyle="#000",n.lineWidth=je*.6,n.lineCap="round",n.beginPath(),this.ult&&Math.hypot(this.ult[0]-s,this.ult[1]-r)<$e*.8?n.moveTo(...this.ult):n.moveTo(s,r),n.lineTo(s+.1,r),n.stroke(),this.ult=[s,r];let a=n.getImageData(0,0,je,$e).data,o=0,l=0;for(let c=8;c<$e;c+=12)for(let h=8;h<je;h+=12)o++,a[(c*je+h)*4+3]>100&&l++;this.cub=l/o,this.pin=Math.min(.99,Math.max(.01,this.cub)),this.cub>.8&&(this.pin=1,this.hech=1,this.mat.roughness=.16,this.mat.clearcoat=.7),this.dibuja()}disena(){this.lis=1,this.hech=1,this.dibuja();let t=Rv[this.dis.ac]||[.12,0];Object.assign(this.mat,{roughness:t[0],metalness:t[1],clearcoat:1});for(let[e,n,s]of this.dis.p||[]){let r=s*this.r*1.7,a=new Bt(this.dis.ac==="perla"?new yn(r,18,12):new Ba(r*1.05,1),this.dis.ac==="perla"?i.mp:i.ms);a.position.set(...this.punto(n,e*2-1,r*.25)),a.scale.z=.7,this.pz.add(a)}}},fo=class{constructor(t,e,n){this.R=t;let s=this.E=new ci;this.cam=new Re(24,1,.1,40),s.environment=e,s.environmentIntensity=.7,s.background=new mt("#ffd9e8"),Ar.mp=new Vn({color:"#fff4f2",roughness:.18,clearcoat:1}),Ar.ms=new Vn({color:"#dff2ff",roughness:.02,metalness:.35,flatShading:!0,envMapIntensity:2.6});let r=new Ts("#fff1e2",1.75);r.position.set(-2.4,3.6,5),r.target.position.set(0,.7,0),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-2.6,right:2.6,top:2.8,bottom:-2.8,near:1,far:14}),r.shadow.bias=-6e-4,r.shadow.normalBias=.012,r.shadow.radius=5,s.add(r,r.target,new Es("#fff4fb","#b98adf",.3));let a=gf("mano"),o=new re;o.setAttribute("position",new Ht(a.P,3)),o.setAttribute("normal",new Ht(a.N,3));let l=this.C=new Float32Array(a.v*3);this.oc=a.C,o.setAttribute("color",new Ht(l,3)),o.setIndex(new Ht(a.T,1)),this.geo=o;let c=new Bt(o,new Vn({vertexColors:!0,roughness:.55,sheen:.5,sheenRoughness:.5,sheenColor:new mt("#ff9a86")}));c.castShadow=c.receiveShadow=!0;let h=this.H=new ue;h.add(c),s.add(h),o.computeBoundingBox();let u=o.boundingBox.min.z;this.us=a.dedos.map((v,x)=>{let w=new Ar(v,x);return h.add(w.g),w});let p=new Jt(!1),f=new ue;f.rotation.x=Math.PI/2,f.position.z=u-.005,p.caja(14,.1,14,.03,"#ee86a8",0,-.16,0).caja(2.62,.06,7,.03,"#a98be8",0,-.062,1.35).caja(2.62,.064,.1,.01,"#fff2f7",0,-.062,-1.9).caja(2.62,.064,.05,.01,"#fff2f7",0,-.062,-1.74);for(let[v,x,w]of[[-1.72,-1.2,"#ffffff"],[-1.9,.4,"#ffd34d"],[1.75,.9,"#ffffff"]])p.cil(.2,.23,.12,"#fff2f7",v,-.06,x,1,30).cil(.19,.19,.02,w,v,.045,x,1,30);let g=this.mg=new Bt(new bs([[.3,0],[.335,-.03],[.35,-.12],[.335,-.2],[.32,-.24],[.4,-.34],[.44,-.6],[.46,-1.2],[.5,-4]].map(v=>new bt(...v)).reverse(),40),new Vn({color:"#ff6fa8",roughness:.85,sheen:1,sheenColor:new mt("#ffc4dc"),side:Be}));g.position.set(.02,-.52,.02),g.scale.z=.74,g.castShadow=g.receiveShadow=!0,f.add(p.fin()),s.add(f),h.add(g),this.zb=u,this.fr=new ue,s.add(this.fr),this.pinc=(()=>{let v=new Jt(!1);v.caja(.13,.5,.13,.04,"#2b2735",0,.26,0,1).cil(.014,.014,.2,"#cfd2dc",0,.08,0,2,12);let x=v.fin();return this.punta=new Bt(new yn(.034,14,10),new Vn({roughness:.15,clearcoat:1})),this.punta.scale.set(1.1,2.1,.6),this.punta.position.y=.05,x.add(this.punta),x})(),this.lima=(()=>{let v=new Jt(!1);return v.caja(.15,.95,.028,.013,"#ff8fb8",0,0,0).caja(.12,.78,.034,.008,"#d9c4b0",0,.1,0),v.fin()})(),this.herr=new ue,this.herr.add(this.pinc,this.lima),s.add(this.herr),this.lam=new ue;let _=new Jt(!1);_.caja(2.3,.2,1.5,.09,"#ffffff",0,.62,0,1).caja(.16,.72,1.5,.07,"#ffffff",-1.1,0,0,1).caja(.16,.72,1.5,.07,"#ffffff",1.1,0,0,1).caja(1.9,.02,1.2,.008,"#b48bff",0,.612,0,3).caja(1.5,.022,.62,.05,"#17131f",0,.806,-.02,1).caja(1.7,.024,.03,.01,"#8b3dff",0,.806,.56,3).caja(1.7,.024,.03,.01,"#28c4ff",0,.806,-.58,3);let m=_.fin();m.rotation.x=Math.PI/2,m.position.z=u,this.lam.add(m);{let v=new Bt(new Ce(1.2,.376),new _e({map:n,transparent:!0,toneMapped:!1}));v.position.set(0,.02,u+.832),this.lam.add(v)}this.uv=new Ga("#8a4bff",0,4,1.4),this.uv.position.set(0,-.1,.55),this.lam.add(this.uv),s.add(this.lam),this.pol=Array.from({length:90},()=>({v:0}));let d=new re;d.setAttribute("position",new Ht(new Float32Array(270).fill(-99),3)),d.setAttribute("color",new Ht(new Float32Array(270).fill(1),3)),this.pts=new Ms(d,new lr({size:.06,vertexColors:!0,transparent:!0,map:(()=>{let v=document.createElement("canvas");v.width=v.height=32;let x=v.getContext("2d");return x.fillStyle="#fff",x.beginPath(),x.moveTo(16,0),x.quadraticCurveTo(17,15,32,16),x.quadraticCurveTo(17,17,16,32),x.quadraticCurveTo(15,17,0,16),x.quadraticCurveTo(15,15,16,0),x.fill(),new an(v)})(),depthWrite:!1,toneMapped:!1})),this.pts.frustumCulled=!1,s.add(this.pts),this.ray=new Va,this.v2=new bt,this.t=0,this.medir(innerWidth,innerHeight)}medir(t,e){let n=this.cam;n.aspect=t/e;let s=Math.tan(n.fov*Math.PI/360),r=t>e,a=r?2.1:2.9;this.d=Math.max(a/2/s,1.8/2/(s*n.aspect)),this.my=r?.98:.74,n.updateProjectionMatrix()}empezar(t,e,n){this.dis=t,this.fin=n;let s=new mt(e).offsetHSL(-.008,.16,-.045),r=new mt("#e8705f");for(let o=0;o<this.oc.length/4;o++){let l=this.oc[o*4]/255;this.C[o*3]=s.r*Math.pow(l,.7),this.C[o*3+1]=s.g*l*(.98+.02*r.g),this.C[o*3+2]=s.b*Math.pow(l,.97)}this.geo.attributes.color.needsUpdate=!0;for(let o of this.us)o.nueva(t);this.punta.material.color.set(t.b),this.fr.clear();let a=new Jt(!1).caja(.36,.4,.24,.09,t.b,0,0,0,1).cil(.075,.07,.06,"#e8e4ee",0,.39,0,1,26).caja(.17,.4,.17,.05,"#2b2735",0,.44,0,1).fin();a.rotation.z=-.42,a.position.set(.62,-.62,this.zb+.13),this.fr.add(a),this.mg.material.color.set(vd[Math.floor(Math.random()*vd.length)]),this.pasos=["limar","pintar",t.d||t.p||t.ac?"disenar":"brillo","lampara","quedaron"],this.H.position.y=-2.4,this.lam.position.set(-.09,4.4,0),this.sec=0,this.k=0,this.ir(0)}ir(t){this.p=t;let e=this.pasos[t];for(let s of this.us)s.hech=0,s.ult=null;wr("mPaso").textContent=rt(e),wr("mPuntos").innerHTML=this.pasos.slice(0,4).map((s,r)=>`<i class="${r<t?"h":r===t?"a":""}"></i>`).join(""),this.apr=0;let n=wr("mBoton");n.hidden=e!=="lampara"&&e!=="quedaron",n.textContent=e==="lampara"?rt("secar"):rt("cobrar"),n.className="boton "+(e==="lampara"?"uv":"verde"),e==="quedaron"?(br(),this.festejo()):t&&ro()}festejo(){for(let t of this.us)this.brilla(t,12)}brilla(t,e,n=["#ffd34d","#ff7fc0","#8b5cf6","#28c4ff","#ffffff"],s){let r=t.g.position,a=new mt;for(;e--;){let o=this.pol[this.ip=((this.ip||0)+1)%90],l=Math.random()*6.28,c=.2+Math.random()*.6;Object.assign(o,{v:1,x:r.x+this.H.position.x,y:r.y+this.H.position.y+t.r*(s?1.8:.4),z:r.z+.16,vx:Math.cos(l)*c,vy:Math.sin(l)*c,vz:Math.random()*.4}),a.set(n[Math.floor(Math.random()*n.length)]),this.pts.geometry.attributes.color.setXYZ(this.ip,a.r,a.g,a.b)}this.pts.geometry.attributes.color.needsUpdate=!0}boton(t){let e=this.pasos[this.p];if(e==="lampara")this.apr=t?1:0;else if(e==="quedaron"&&t){Oi();let n=this.fin;this.fin=null,n&&n(1)}}dedo(t,e,n){if(!this.pasos)return;let s=this.pasos[this.p];if(n==="fin"){this.toc=0;for(let f of this.us)f.ult=null;return}this.toc=1,this.v2.set(t/innerWidth*2-1,1-e/innerHeight*2),this.ray.setFromCamera(this.v2,this.cam);let r=this.ray.ray,a=(.32-r.origin.z)/r.direction.z;this.hx=r.origin.x+r.direction.x*a,this.hy=r.origin.y+r.direction.y*a;let o=this.ray.intersectObjects(this.us.map(f=>f.toque),!1)[0],l=o&&o.object.userData.u;if(!l||this.H.position.y<-.2)return;let c=l.g.worldToLocal(o.point.clone()),h=(c.y+l.r*1.55)/l.largo(),u=(()=>{let f=Math.min(1,Math.max(0,h)),g=Math.min(1,Math.pow(f/.16+1e-4,.5))*.5;return Math.max(.12,(g*(1-l.lim)+Cs(l.dis.f,f)*l.lim)*2)})(),p=Math.asin(Math.max(-1,Math.min(1,c.x/(l.r*1.02))))/(u*1.02);if(s==="limar"&&!l.hech){let f=Math.hypot(t-(this.px??t),e-(this.py??e));l.lim=Math.min(1,l.lim+Math.min(f,40)/330),f>3&&(l.forma(),this.t>(this.tl||0)&&(this.tl=this.t+.09,Zf(),this.brilla(l,2,["#fff4ea","#ffe0d0"],1))),l.lim>=1&&(l.hech=1,ao(this.us.filter(g=>g.hech).length),this.brilla(l,6))}else s==="pintar"&&!l.hech?(l.pincel(Math.max(-1,Math.min(1,p)),Math.max(0,Math.min(1,h))),this.t>(this.tl||0)&&(this.tl=this.t+.1,Jf()),l.hech&&(ao(this.us.filter(f=>f.hech).length),this.brilla(l,6))):(s==="disenar"||s==="brillo")&&!l.hech&&(l.disena(),ao(this.us.filter(f=>f.hech).length),this.brilla(l,9),l.salto=1);this.px=t,this.py=e,s!=="lampara"&&s!=="quedaron"&&this.us.every(f=>f.hech)&&(this.esp=.55)}paso(t){this.t+=t;let e=Math.sin,n=this.pasos[this.p],s=1-Math.exp(-t*6);this.H.position.y+=(0-this.H.position.y)*s,this.H.rotation.y=e(this.t*.8)*.012,this.esp>0&&(this.esp-=t,this.esp<=0&&this.ir(this.p+1));let r=n==="lampara";this.lam.position.y+=((r?1.18:4.4)-this.lam.position.y)*s;let a=r&&this.apr;this.uv.intensity+=((a?5:r?1:0)-this.uv.intensity)*s,a&&(this.sec+=t/1.8,this.t>(this.tl||0)&&(this.tl=this.t+.1,Kf(this.sec)),wr("mBoton").style.setProperty("--p",Math.min(1,this.sec)),this.sec>=1&&(wr("mBoton").style.removeProperty("--p"),this.ir(this.p+1)));for(let g of this.us)g.salto>0&&(g.salto=Math.max(0,g.salto-t*3),g.g.scale.setScalar(1+e(g.salto*3.14)*.16));let o=n==="limar"||n==="pintar";if(this.herr.visible=o&&!(this.esp>0),o){this.lima.visible=n==="limar",this.pinc.visible=n==="pintar";let g,_,m=this.us.find(x=>!x.hech)||this.us[0],d=m.g.position;this.toc?(g=this.hx,_=this.hy):(g=d.x+e(this.t*5)*(n==="limar"?.1:.02),_=d.y+this.H.position.y+(n==="limar"?m.r*1.7:e(this.t*3.4)*m.r*1.1));let v=1-Math.exp(-t*(this.toc?30:9));this.herr.position.x+=(g-this.herr.position.x)*v,this.herr.position.y+=(_-this.herr.position.y)*v,this.herr.position.z=d.z+.13,this.lima.rotation.set(.45,0,-.95),this.lima.position.set(-.34,-.24,.12),this.pinc.rotation.set(.95,0,-.5)}let l=this.pts.geometry.attributes.position;this.pol.forEach((g,_)=>{if(g.v<=0){l.setXYZ(_,-99,0,0);return}g.v-=t*1.5,g.x+=g.vx*t,g.y+=g.vy*t,g.z+=g.vz*t,g.vx*=.97,g.vy*=.97,l.setXYZ(_,g.x,g.y,g.z)}),l.needsUpdate=!0;let c=n==="quedaron",h=this.d*(c?.92:1),u=this.my+(c?.22:0);this.dd=this.dd?this.dd+(h-this.dd)*s*.5:h,this.yy=this.yy===void 0?u:this.yy+(u-this.yy)*s*.5;let p=c?e(this.t*.9)*.22:0,f=-.09;this.cam.position.set(f+e(p)*this.dd,this.yy-this.dd*.3,Math.cos(p)*this.dd*.955),this.cam.up.set(0,1,0),this.cam.lookAt(f,this.yy,.05)}};CanvasRenderingContext2D.prototype.roundRect||(CanvasRenderingContext2D.prototype.roundRect=function(i,t,e,n,s){s=Math.min(s,e/2,n/2),this.moveTo(i+s,t),this.arcTo(i+e,t,i+e,t+n,s),this.arcTo(i+e,t+n,i,t+n,s),this.arcTo(i,t+n,i,t,s),this.arcTo(i,t,i+e,t,s),this.closePath()});var Pv=i=>document.getElementById(i),Ad=new URLSearchParams(location.search),_y=Ad.has("prueba"),Rd="mise-nails-1",yd=window.__dir||(i=>i),S=window.__nails={est:"carga",S:null,clientas:[],mesas:[],equipo:[],pads:[],vel:1,doble:0,patines:0},xy=S,kc=()=>({v:1,dinero:0,salon:0,nivel:1,xp:0,dis:["nude","rojo"],mej:{zap:0,ban:0,man:0,maq:0,equ:0,pre:0},comp:[],pag:{},sem:{k:"",n:0},mes:{k:"",n:0},mejor:0,total:0,aten:0,tut:0,ult:Date.now(),ritmo:0,vip:0,son:1,mus:1}),W,Iv=()=>{try{let i=JSON.parse(localStorage.getItem(Rd));return i&&i.v===1?Object.assign(kc(),i):null}catch{return null}},qe=()=>{if(S.est!=="carga"){W.ult=Date.now();try{localStorage.setItem(Rd,JSON.stringify(W))}catch{}}},Lv=()=>{let i=new Date,t=new Date(i);return t.setDate(i.getDate()-(i.getDay()+6)%7),[t.toISOString().slice(0,10),i.toISOString().slice(0,7)]},lo=[0,5e3,6e4,8e5,1e7],gd=i=>lo.reduce((t,e,n)=>i>=e?n:t,0);function Gc(i){let[t,e]=Lv();W.sem.k!==t&&(W.sem={k:t,n:0}),W.mes.k!==e&&(W.mes={k:e,n:0}),W.dinero+=i,W.total+=i,W.sem.n+=i,W.mes.n+=i,W.mejor=Math.max(W.mejor,W.sem.n),S.ganado=(S.ganado||0)+i,Ls(W.dinero)}var pi={zap:{max:6,c:60,k:2.5},ban:{max:6,c:50,k:2.6},man:{max:6,c:90,k:2.8},maq:{max:5,c:180,k:4.4},equ:{max:8,c:300,k:2.9},pre:{max:6,c:250,k:3.3}},zi=i=>Math.round(pi[i].c*Math.pow(pi[i].k,W.mej[i])/10)*10,vo=[1,2.4,6],Md=[1,13,120],Uv=()=>(2.75+W.mej.zap*.22)*(S.patines>0?1.5:1),Dv=()=>3+W.mej.ban,Nv=()=>4.6/(1+W.mej.maq*.22),Rr=()=>1+W.mej.equ*.11,uo=(i,t)=>Math.round(i.precio*vo[W.salon]*(t?1.5:1)*(1+W.mej.pre*.12)),Tr=i=>Math.round(5*Math.pow(i,1.62));function Vc(i){let t=(3+i)*2,e=2+(i>1?1:0),n=[],s=t-e,r=["m1","recep","w0","m2","repo","w1","sill","m3","w2","p"+s,"w3","limp",...i?["m4","w4","cafe"]:[],...i>0?["m5","w5"]:[],...i>1?["m6","w6","repo2"]:[],"w"+s,"p"+(s+1),"cart","w"+(s+1),...i>1?["p"+(s+2),"w"+(s+2)]:[]],a=25;for(let o of r)n.push({id:o,c:Math.round(a*Md[i]/5)*5}),a*=a<200?1.65:a<720?1.28:1.04;return i<2&&n.push({id:"muda",c:Math.round(a*2*Md[i]/100)*100}),n}var mo=i=>rt({m:"pMesa",p:"pPedi",w:"pMani"}[/^[mpw]\d/.test(i)?i[0]:""]||{recep:"pRecep",repo:"pRepo",repo2:"pRepo",limp:"pLimp",sill:"pSill",cart:"pCart",cafe:"pBarra",muda:"pMuda"}[i]),Cr=i=>W.comp.includes(i),vy=()=>Vc(W.salon).find(i=>!Cr(i.id)),Cd=Pv("gl"),Bi=af(Cd,2),De=new ci,wn=new Re(30,1,.5,80),Nr=.4,Uc=.86,Pd,Pr=14,Ds=0,Ns=0,Fi,bd=new I;S.R=Bi;S.cam=wn;S.escena=De;var yo=()=>{let i=innerWidth,t=innerHeight;Bi.setSize(i,t,!1),wn.aspect=i/t;let e=Math.tan(wn.fov*Math.PI/360);Pr=Math.max(3.05/(e*wn.aspect),3.5/e*(i>t?.92:1)),Pr=Math.min(Pr,25),wn.updateProjectionMatrix(),Fi&&Fi.medir(i,t)};addEventListener("resize",yo);addEventListener("orientationchange",()=>setTimeout(yo,300));var _i=new Oa((()=>{let i=new Jt(!1);i.caja(.25,.035,.135,.008,"#58c26a",0,0,0).caja(.07,.038,.138,.004,"#e9ffe9",0,0,0);let t;return i.fin().traverse(e=>{e.geometry&&(t=e.geometry)}),t})(),sc[0],700);_i.castShadow=!0;_i.frustumCulled=!1;_i.count=0;var mi=new ye,Ir=[],Tn=(()=>{let t=new re,e=new Float32Array(420*3).fill(-99),n=new Float32Array(420*3),s=new Float32Array(420);t.setAttribute("position",new Ht(e,3)),t.setAttribute("color",new Ht(n,3)),t.setAttribute("tam",new Ht(s,1));let r=new Ye({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"attribute float tam;attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=tam*k/-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec3 c;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;float d=pow(p.x,.55)+pow(p.y,.55);float a=1.-smoothstep(.75,1.,d);if(a<.02)discard;gl_FragColor=vec4(mix(c,vec3(1.),.35*a),a);
#include <colorspace_fragment>
}`}),a=new Ms(t,r);return a.frustumCulled=!1,a.renderOrder=5,{q:a,N:420,i:0,L:Array.from({length:420},()=>({v:0}))}})();function Hi(i,t,e,n=14,s=["#ffd34d","#ff7fc0","#8b5cf6","#28c4ff","#ffffff"],r=1){let a=Tn.q.geometry.attributes,o=new mt;for(;n--;){let l=Tn.i=(Tn.i+1)%Tn.N,c=Math.random()*6.28,h=(.6+Math.random()*1.5)*r;Object.assign(Tn.L[l],{v:1,d:.5+Math.random()*.6,x:i,y:t,z:e,vx:Math.cos(c)*h,vy:1.4+Math.random()*2.2*r,vz:Math.sin(c)*h,s:.1+Math.random()*.13}),o.set(Mn(s)),a.color.setXYZ(l,o.r,o.g,o.b)}a.color.needsUpdate=!0}function Ov(i){let t=Tn.q.geometry.attributes;for(let e=0;e<Tn.N;e++){let n=Tn.L[e];if(n.v<=0){t.tam.array[e]=0;continue}n.v-=i/n.d,n.vy-=5.2*i,n.x+=n.vx*i,n.y=Math.max(.03,n.y+n.vy*i),n.z+=n.vz*i,t.position.setXYZ(e,n.x,n.y,n.z),t.tam.array[e]=n.s*Math.sin(Math.min(1,n.v*1.4)*1.57)}t.position.needsUpdate=t.tam.needsUpdate=!0,Tn.q.material.uniforms.k.value=Cd.height/(2*Math.tan(wn.fov*Math.PI/360))}function Mo(i,t,e,n=.42){Ir.push({de:[...i],a:t,val:e,t:-Math.random()*.12,d:n,g:Math.random()*6})}function zv(i){let t=0;for(let e of S.mesas){let n=e.nB=Math.min(24,e.plata?1+Math.floor(Math.log2(1+e.plata/(6*vo[W.salon]))*3):0);for(let s=0;s<n&&t<640;s++)mi.position.set(e.cx+(s%2-.5)*.27,e.cy+Math.floor(s/4)*.037,e.cz+((s>>1)%2-.5)*.15),mi.rotation.set(0,Math.sin(s*7.3)*.12,0),mi.updateMatrix(),_i.setMatrixAt(t++,mi.matrix)}for(let e=Ir.length;e--;){let n=Ir[e];n.t+=i/n.d;let s=typeof n.a=="function"?n.a():n.a;if(n.t>=1){Ir.splice(e,1),n.val&&(Gc(n.val),Xf());continue}if(t>=700||n.t<0)continue;let r=n.t;mi.position.set(n.de[0]+(s[0]-n.de[0])*r,n.de[1]+(s[1]-n.de[1])*r+Math.sin(r*3.14)*.9,n.de[2]+(s[2]-n.de[2])*r),mi.rotation.set(r*5,n.g+r*4,0),mi.updateMatrix(),_i.setMatrixAt(t++,mi.matrix)}_i.count=t,_i.instanceMatrix.needsUpdate=!0}var Dc=new Map;function Sd(i,t){let e=i+(t||"");if(Dc.has(e))return Dc.get(e);let n=document.createElement("canvas");n.width=176,n.height=200;let s=n.getContext("2d"),r=i==="vip";if(s.shadowColor="rgba(70,20,70,.35)",s.shadowBlur=12,s.shadowOffsetY=5,s.fillStyle=r?"#ffcf3a":i==="falta"?"#ffe9ef":"#ffffff",s.beginPath(),s.roundRect(16,12,144,144,46),s.fill(),s.beginPath(),s.moveTo(70,150),s.lineTo(88,184),s.lineTo(106,150),s.fill(),s.shadowColor="transparent",r&&(s.fillStyle="#fff8dd",s.beginPath(),s.roundRect(27,23,122,122,36),s.fill()),i==="quiere"||r)s.drawImage(xr(t,240),32,28,112,112);else if(i==="falta")s.fillStyle="#ff4d8d",s.beginPath(),s.roundRect(56,74,64,62,18),s.fill(),s.fillStyle="#2b2735",s.beginPath(),s.roundRect(72,32,32,46,8),s.fill(),s.fillStyle="rgba(255,255,255,.55)",s.beginPath(),s.roundRect(64,84,9,40,5),s.fill(),s.fillStyle="#fff",s.font="700 44px Fredoka,sans-serif",s.textAlign="center",s.fillText("!",91,121);else if(i==="sucia"){s.fillStyle="#ffd34d",s.beginPath(),s.roundRect(42,72,92,52,14),s.fill(),s.fillStyle="#49c48c",s.beginPath(),s.roundRect(42,104,92,24,10),s.fill(),s.fillStyle="#bfeaff";for(let[l,c,h]of[[58,58,13],[84,46,17],[112,58,12]])s.beginPath(),s.arc(l,c,h,0,7),s.fill()}else i==="feliz"&&(s.fillStyle="#ff3f7f",s.beginPath(),s.moveTo(88,128),s.bezierCurveTo(14,78,52,26,88,62),s.bezierCurveTo(124,26,162,78,88,128),s.fill());let a=new an(n);a.colorSpace=Qt;let o=new rr({map:a,depthTest:!1,transparent:!0,toneMapped:!1});return Dc.set(e,o),o}function Lr(i,t,e,n){i.gl||(i.gl=new Ua(Sd(t,e)),i.gl.renderOrder=9,i.gl.center.set(.5,.06),De.add(i.gl));let s=Sd(t,e);i.gl.material!==s&&(i.gl.material=s,i.glT=0),i.gl.visible=!0,i.glT=Math.min(1,(i.glT||0)+S.dt*5);let r=.62*(1+Math.sin(i.glT*3.14)*.25)*Math.min(1,i.glT*1.5)*(1+Math.sin(S.t*3+(i.x||0))*.025);i.gl.scale.set(r*.88,r,1),i.gl.position.set(i.gx,n,i.gz)}var Ur=i=>{i.gl&&(i.gl.visible=!1)},Fv=()=>new Ye({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{p:{value:0},c:{value:new mt("#2fd07f")}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;vec4 q=modelViewMatrix*vec4(0.,0.,0.,1.);q.xy+=position.xy;gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec2 u;uniform float p;uniform vec3 c;void main(){float r=length(u),a=atan(u.x,u.y)/6.2832;if(a<0.)a+=1.;float o=fwidth(r)*1.2;float f=smoothstep(1.,1.-o,r);if(f<.01)discard;float n=smoothstep(.62,.62+o,r)*smoothstep(.93,.93-o,r);vec3 k=mix(vec3(1.),a<p?c:vec3(.86,.8,.9),n);gl_FragColor=vec4(k,f);
#include <colorspace_fragment>
}`}),Id=()=>{let i=new Bt(new Ce(.44,.44),Fv());return i.renderOrder=10,i.visible=!1,De.add(i),i},Bv=0,Bs=class{constructor(t,e,n,s=1.7){this.id=Bv++,this.p=t,this.x=e,this.z=n,this.ang=0,this.vel=s,this.r=.21,this.cam=null,this.v=0,this.y=0,t.raiz.position.set(e,0,n),De.add(t.raiz),this.som=pr(.62,.62),De.add(this.som),S.andan.push(this)}ir(t,e,n){this.cam=S.S.camino(this.x,this.z,t,e),this.dest=[t,e],this.al=n,this.trab=0}ruta(t,e){let[n,...s]=t;this.flojo=s.length>0,this.ir(n[0],n[1],s.length?()=>this.ruta(s,e):e)}paso(t){let e=0,n=0;if(this.salto){let r=this.salto;r.t+=t/.42;let a=Math.min(1,r.t),o=a*a*(3-2*a);this.x=r.de[0]+(r.a[0]-r.de[0])*o,this.z=r.de[1]+(r.a[1]-r.de[1])*o,this.y=r.y0+(r.y1-r.y0)*o+Math.sin(a*3.14)*r.h,this.giro(r.ang,t*1.6),this.v=0,a>=1&&(this.salto=null,r.al&&r.al())}else if(this.cam&&this.cam.length){let[r,a]=this.cam[0],o=r-this.x,l=a-this.z,c=Math.hypot(o,l),h=this.cam.length===1;if(c<(h?this.flojo?.24:.06:.16)){if(this.cam.shift(),!this.cam.length){this.cam=null;let u=this.al;this.al=null,u&&u()}}else{let u=Math.min(this.vel,h&&!this.flojo?c*6+.35:9);e=o/c*u,n=l/c*u;let p=0,f=1;for(let _ of S.andan){if(_===this||_.fijo)continue;let m=_.x-this.x,d=_.z-this.z,v=Math.hypot(m,d);if(v>.95||v<.001)continue;if((m*o+d*l)/(c*v)>.45){let w=o*d-l*m>=0?-1:1;p+=(_.v>.2&&_.cam?1:w)*(1-v/.95)*1.5,v<.62&&this.est==="sale"&&_.est==="sale"?f=Math.min(f,.3):v<.5&&(f=Math.min(f,.72))}}let g=Math.hypot(e,n)||1;e=(e-n/g*p*u*.8)*f,n=(n+o/c*p*u*.8)*f,this.x+=e*t,this.z+=n*t,this.giro(Math.atan2(e,n),t),this.trab+=t,this.trab>2.2&&(this.trab=0,this.px!==void 0&&Math.hypot(this.x-this.px,this.z-this.pz)<.35&&(this.cam=S.S.camino(this.x,this.z,...this.dest)),this.px=this.x,this.pz=this.z)}}let s=Math.hypot(e,n);this.v+=(s-this.v)*Math.min(1,t*14)}giro(t,e){let n=t-this.ang;for(;n>Math.PI;)n-=6.2832;for(;n<-Math.PI;)n+=6.2832;this.ang+=n*Math.min(1,e*11)}pinta(t){let e=this.p;e.vel=this.v,e.raiz.position.set(this.x,this.y,this.z),e.raiz.rotation.y=this.ang,e.mover(t),this.som.position.x=this.x,this.som.position.z=this.z,this.som.visible=this.y<.3&&e.pose==="quieta"}saltar(t,e,n,s,r,a=.34){this.salto={t:0,de:[this.x,this.z],a:[t,e],y0:this.y,y1:n,ang:s,al:r,h:a}}soltar(){this.p.soltar(),this.som.removeFromParent(),this.gl&&this.gl.removeFromParent(),S.andan=S.andan.filter(t=>t!==this)}};function Hv(){let i=S.andan;for(let t=0;t<7;t++){for(let e=0;e<i.length;e++)for(let n=e+1;n<i.length;n++){let s=i[e],r=i[n];if(s.sent&&!s.salto||r.sent&&!r.salto||s.salto&&r.salto)continue;let a=r.x-s.x,o=r.z-s.z,l=s.r+r.r,c=Math.hypot(a,o);if(c>=l||c<1e-5)continue;let h=s.quieto||s.salto?0:s.cam||s.jug?1:.25,u=r.quieto||r.salto?0:r.cam||r.jug?1:.25,p=h+u;if(!p)continue;let f=(l-c)/c;s.x-=a*f*h/p,s.z-=o*f*h/p,r.x+=a*f*u/p,r.z+=o*f*u/p}for(let e of i)!e.sent&&!e.salto&&!e.quieto&&S.S.choca(e,e.r*.9)}}var Oc=class{constructor(t,e){let n=S.S.lugares[t],s=S.S.T;Object.assign(this,{i:t,tipo:e,x:n.x,z:n.z,stock:0,cap:4,plata:0,prog:0,sucia:0,cl:null,res:null,spa:e==="p"}),this.gx=n.x,this.gz=n.z,this.trab={x:n.x,z:n.z+(this.spa?.86:.6)},this.acc=this.spa?{x:n.x+.78,z:n.z-.3}:{x:n.x+.64,z:n.z-.78},this.sill=this.spa?{x:n.x,z:n.z-.42,y:.1}:{x:n.x,z:n.z-.7,y:.03},this.cx=n.x+(this.spa?.72:.5),this.cy=this.spa?.3:.55,this.cz=n.z+(this.spa?.42:.1);let r=this.g=new ue;if(r.position.set(n.x,0,n.z),S.S.raiz.add(r),this.spa){r.add(Rf(s));let l=new Jt;l.cil(.2,.2,.03,"#fff7f2",.72,.27,.42,1).cil(.02,.02,.26,"#e5b64c",.72,.01,.42,2).cil(.12,.12,.02,"#e5b64c",.72,0,.42,2),r.add(l.fin()),S.S.obs.push([n.x-.46,n.z-.82,n.x+.46,n.z+.54]),this.r=[.72,.6]}else{this.maq();let l=Af(s);l.position.z=-.7,r.add(l),S.S.obs.push([n.x-.75,n.z-.31,n.x+.75,n.z+.31],[n.x-.24,n.z-.98,n.x+.24,n.z-.5])}let a=pr(2.1,1.7);a.position.set(0,.006,-.1),r.add(a),this.fr=Array.from({length:4},(l,c)=>{let h=ac(c*3+1);return h.scale.setScalar(.72),h.position.set(this.spa?-.62+c%2*.13:-.02+c*.1-.3+.3,this.spa?0:.545,this.spa?.3+(c>>1)*.13:.22),h.visible=!1,r.add(h),h});let o=new Jt(!1);for(let[l,c,h]of[[-.12,.1,"#ffe3ec"],[.05,.02,"#fff"],[.16,.13,"#ffc9da"],[-.02,.17,"#f4b7c9"],[.22,.02,"#ffe9b8"]])o.esf(.035,h,l,.56,c,0,1.2,.5,1);this.mug=o.fin(!1),this.mug.visible=!1,this.spa&&this.mug.position.set(0,-.55,.62),r.add(this.mug),this.an=Id(),this.an.position.set(n.x,1.72,n.z+.1)}maq(){this.spa||(this.mm&&this.mm.removeFromParent(),this.mm=wf(S.S.T,W.mej.maq),this.g.add(this.mm))}mover(t){let e=this.cl,n=0,s=S.yo,r=S.est==="juego"&&Math.hypot(s.x-this.trab.x,s.z-this.trab.z)<.72;this.cerca=r;let a=this.man,o=a&&a.lista;if((r||Math.hypot(s.x-this.x,s.z-this.z)<1.25)&&(S.llevo>0&&this.stock<this.cap&&S.t>S.tDeja&&(S.tDeja=S.t+.13,S.llevo--,S.pila(),this.stock++,this.frascos(),jf(this.stock),W.tut===2&&Fs(3)),this.plata>0&&S.est==="juego"&&this.junta()),this.sucia>0){let l=0;r&&(l+=1.5),o&&(l+=.55*Rr()),this.limp&&(l+=1.7*Rr()),l&&(this.sucia-=l*t/1.1,this.sl||(this.sl=1,r&&$f())),this.sucia<=0&&(this.sucia=0,this.sl=0,this.mug.visible=!1,Hi(this.x,.65,this.z,8,["#fff","#bfeaff"])),Lr(this,"sucia","",1.02),this.an.visible=!1,a&&(a.p.pose="trabaja");return}e&&e.est==="sentada"&&(this.arr||this.stock>0&&(r||o)&&!(e.vip&&!S.vipAuto(this))&&(this.stock--,this.frascos(),this.arr=1),this.arr&&(r&&(n+=1+W.mej.man*.28),o&&(n+=.8*Rr()),this.prog+=n*t/Nv(),this.prog>=1&&this.termina(1))),this.gy=1,e&&e.est==="sentada"?this.arr?(Ur(this),this.an.visible=!0,this.an.material.uniforms.p.value=this.prog):(this.stock<=0?Lr(this,"falta","",1.62):Lr(this,e.vip?"vip":"quiere",e.d.id,1.62),this.an.visible=!1):(Ur(this),this.an.visible=!1),a&&a.lista&&(a.p.pose=this.arr&&e?"trabaja":"quieta"),this.trabajoYo=r&&(this.arr&&e||this.sucia>0)}frascos(){this.fr.forEach((t,e)=>t.visible=e<this.stock)}termina(t){let e=this.cl;this.prog=0,this.arr=0;let n=Math.round(uo(e.d,this.spa)*t*(S.doble>0?2:1));this.plata+=n,this.cl=null,W.aten++,Dd(e.vip?3:1),ro(),Hi(this.x,1.2,this.z-.3,16),this.sucia=1,this.mug.visible=!0,e.feliz(this),ad("+"+xe(n),this.cx,1,this.cz),W.tut===3&&Fs(4)}junta(){let t=Math.min(14,3+this.nB),e=this.plata;this.plata=0;for(let n=0;n<t;n++){let s=Math.floor(e*(n+1)/t)-Math.floor(e*n/t);Mo([this.cx,this.cy+.1,this.cz],()=>[S.yo.x,.9,S.yo.z],s,.3+n*.03)}W.tut===4&&Fs(5)}};S.vipAuto=i=>i.man&&i.cl.esp>22;var zc=class extends Bs{constructor(t){let e=S.S,n=e.x1+6;if(super(_f(t?{cuerpo:"vestido",ropa:"#ffcf3a",detalle:"#fff"}:{}),n,e.z1+.95,1.55+Math.random()*.3),this.est="llega",this.vip=t,this.esp=0,t){let a=Of();a.position.y=.33+.2,this.p.B[2].add(a),this.cor=a}let s=W.dis.length,r=Math.random();this.d=pn[W.dis[r<.62?Math.max(0,s-1-Math.floor(Math.random()*3)):Math.floor(Math.random()*s)]],t&&(this.d=pn[W.dis[s-1]]),this.ruta([[e.puerta.x+.33,e.z1+.7],[e.puerta.x+.3,e.z1+.1],[e.puerta.x+.32,e.z1-.5]],()=>{gc(),this.est="cola",this.pc=-1})}mover(t){if(this.esp+=t,this.est==="sale"&&this.x<S.S.x0-6&&(this.ido=1),this.gx=this.x,this.gz=this.z,this.est==="cola"){let e=S.colaL.indexOf(this);if(e<0)S.colaL.push(this);else if(e!==this.pc&&e<S.S.cola.length){this.pc=e;let n=S.S.cola[e];this.enP=0,this.ir(n.x,n.z,()=>{this.enP=1})}this.enP&&(this.giro(-Math.PI/2,t),this.p.cara=this.esp>40?5:0),e===0&&this.enP?Lr(this,this.vip?"vip":"quiere",this.d.id,1.62):Ur(this)}else this.est!=="sale"?Ur(this):this.fz>0?(this.fz-=t,Lr(this,"feliz","",1.62)):Ur(this)}aMesa(t){S.colaL.shift(),this.flojo=!1,this.est="camina",this.p.cara=2,t.res=this,this.m=t,this.ir(t.acc.x,t.acc.z,()=>{this.saltar(t.sill.x,t.sill.z,t.sill.y,0,()=>{this.sent=1,this.quieto=1,this.p.pose="sentada",this.est="sentada",this.esp=0,t.cl=this,t.res=null},t.spa?.55:.3),setTimeout(()=>0),this.p.pose="quieta"})}feliz(t){this.p.cara=2,this.p.hacer("mira",1.1),this.est="feliz",this.esp2=0;let e=()=>{if(S.andan.some(n=>n!==this&&!n.sent&&!n.jug&&Math.hypot(n.x-t.acc.x,n.z-t.acc.z)<.44)&&(this.esp2+=.2)<4)return Fc(.2,e);this.sent=0,this.p.pose="quieta",this.saltar(t.acc.x,t.acc.z,0,Math.PI/2,()=>{this.quieto=0,t.libre=1,this.est="sale",this.fz=2.4;let n=S.S;this.ruta([[n.puerta.x-.36,n.z1-.5],[n.puerta.x-.3,n.z1+.1],[n.puerta.x-.36,n.z1+.72],[n.x0-7,n.z1+1.2]],()=>{this.ido=1})},t.spa?.55:.3),t.saliendo=null};Fc(1.1,e),t.saliendo=this}},Dr=[],Fc=(i,t)=>Dr.push({t:S.t+i,f:t}),go=class extends Bs{constructor(t,e,n){let s=S.S;super(vf(e,t),s.puerta.x,s.z1+1,1.8),this.rol=t,this.m=n,this.llevo=0,this.t=0,this.p.cara=2,gc(),t==="mani"?(n.man=this,this.ir(n.trab.x,n.trab.z,()=>this.puesto())):t==="recep"?this.ir(s.rec.staff.x,s.rec.staff.z,()=>this.puesto()):this.lista=1}puesto(){this.lista=1,this.quieto=1,[this.x,this.z]=this.dest;let t=S.S;t.obs.push([this.x-.13,this.z-.13,this.x+.13,this.z+.13]),t.mapa();for(let e of S.andan)e.cam&&(e.cam=t.camino(e.x,e.z,...e.dest))}directo(){this.cam&&(this.rol==="mani"||this.rol==="recep")?([this.x,this.z]=this.dest,this.cam=null,this.al=null,this.puesto()):(this.x=S.S.est.pick.x-.9,this.z=2.2,this.cam=null)}mover(t){if(this.vel=1.8*Rr(),this.rol==="mani"&&this.lista&&this.giro(Math.PI,t),this.rol==="recep"&&this.lista&&this.giro(Math.PI/2,t),this.rol==="repo"&&this.cam&&this.dest&&Math.hypot(this.x-this.dest[0],this.z-this.dest[1])<.33&&(this.cam=null),this.rol==="repo"&&!this.cam)if(this.t-=t,this.llevo<4&&this.mod!=="da")Math.hypot(this.x-S.S.est.pick.x-this.off(),this.z-S.S.est.pick.z)>.35?this.falta()&&this.ir(S.S.est.pick.x+this.off(),S.S.est.pick.z):(this.giro(Math.PI,t),this.t<=0&&(this.t=.28,this.llevo++,this.pila(),this.llevo>=4&&(this.mod="da")));else{let e=this.falta();if(this.ob=this.llevo?e:null,!this.llevo)this.mod="va";else if(e){let n=e.man?this.lugar(e):{x:e.trab.x-.5,z:e.trab.z+.1};Math.hypot(this.x-n.x,this.z-n.z)<.4?this.t<=0&&(this.t=.2,e.stock++,e.frascos(),this.llevo--,this.pila(),this.giro(Math.atan2(e.x-this.x,e.z-this.z),1)):this.ir(n.x,n.z)}}if(this.rol==="limp"&&!this.cam)if(this.lm&&this.lm.sucia>0)this.lm.limp=1,this.p.pose="trabaja",this.giro(Math.atan2(this.lm.x-this.x,this.lm.z-this.z),t);else{this.lm&&(this.lm.limp=0,this.lm=null),this.p.pose="quieta";let e=S.mesas.filter(n=>n.sucia>.15&&!n.cerca).sort((n,s)=>zs(this,n)-zs(this,s))[0];if(e){this.lm=e;let n=e.spa?.82:1.05;this.ir(e.x+Ed(e)*n,e.z+(e.spa?.3:.2))}}else this.rol==="limp"&&(this.p.pose="quieta",this.lm&&this.lm.sucia<=0&&(this.lm.limp=0,this.lm=null,this.cam=null))}off(){return this.seg?.55:-.45}lugar(t){return{x:t.x+Ed(t)*(t.spa?.8:1.05),z:t.z+.3}}falta(){let t=S.equipo.find(n=>n!==this&&n.rol==="repo"&&n.ob),e=t&&this.lugar(t.ob);return S.mesas.filter(n=>{if(n.stock>=n.cap-(this.llevo?0:1))return!1;if(!e||!this.llevo)return!0;let s=this.lugar(n);return Math.hypot(s.x-e.x,s.z-e.z)>.9}).sort((n,s)=>n.stock-s.stock||zs(this,n)-zs(this,s))[0]}pila(){this.p.carga=this.llevo,Ld(this,this.llevo)}},Ed=i=>i.x-1.05<S.S.x0+1.9?1:-1,zs=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function Ld(i,t){if(!i.band){i.band=new ue;let e=new Jt(!1);e.caja(.42,.025,.3,.012,"#fff7f2",0,0,0,1),i.band.add(e.fin()),i.band.position.set(0,.7,.36),i.p.raiz.add(i.band),i.fr=[]}for(;i.fr.length<t;){let e=ac(i.fr.length*5+2),n=i.fr.length;e.position.set((n%3-1)*.13,.025+Math.floor(n/6)*.2,(Math.floor(n/3)%2-.5)*.13),i.band.add(e),i.fr.push(e)}i.fr.forEach((e,n)=>e.visible=n<t),i.band.visible=t>0}S.pila=()=>{S.yo.p.carga=S.llevo,Ld(S.yo,S.llevo)};var _o=class{constructor(t){this.d=t,this.id=t.id;let e=S.S,n=+t.id.slice(1),s=/^[mpw]\d/.test(t.id)?t.id[0]:"",r=e.lugares[n],[a,o]=s==="w"?[r.x,r.z+(t.id&&S.mesas.find(c=>c.i===n&&c.spa)?1.42:1.2)]:s?[r.x,r.z]:{recep:[e.x0+1.95,1],repo:[e.x1-2.75,1.75],repo2:[e.x1-2.75,1.75],limp:[e.x1-1.2,3.35],sill:[e.sillones.x+.2,e.sillones.z],cafe:[e.cafe.x-.6,e.cafe.z-.1],cart:[0,1.45],muda:[0,1.45]}[t.id];this.x=a,this.z=o,this.falta=t.c-(W.pag[t.id]||0),this.c=document.createElement("canvas"),this.c.width=this.c.height=256,this.tx=new an(this.c),this.tx.colorSpace=Qt,this.tx.anisotropy=4;let l=s==="m"||s==="p"||t.id==="muda"?1.35:1.08;this.T=l,this.m=new Bt(new Ce(l,l),new _e({map:this.tx,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.m.rotation.x=-Math.PI/2,this.m.rotation.z=Nr,this.m.position.set(a,.014,o),this.m.renderOrder=3,De.add(this.m),this.dibuja(),this.k=0}dibuja(){let t=this.c.getContext("2d"),e=1-this.falta/this.d.c,n=this.id==="muda";t.clearRect(0,0,256,256),t.fillStyle=n?"rgba(139,61,255,.9)":"rgba(52,30,66,.62)",t.beginPath(),t.roundRect(8,8,240,240,52),t.fill(),t.save(),t.clip(),t.fillStyle=n?"#28c4ff":"#2fd07f",t.fillRect(8,248-240*e,240,240*e),t.restore(),t.strokeStyle="#fff",t.lineWidth=9,t.setLineDash([26,15]),t.beginPath(),t.roundRect(12,12,232,232,48),t.stroke(),t.setLineDash([]),t.textAlign="center",t.fillStyle="#fff";let s=mo(this.id),r=44;do t.font=`600 ${r}px Fredoka,sans-serif`,r-=2;while(t.measureText(s).width>205);t.fillText(s,128,100);let a=xe(Math.ceil(this.falta));r=66;do t.font=`700 ${r}px Fredoka,sans-serif`,r-=2;while(t.measureText(a).width>200);t.fillStyle="#ffe36b",t.fillText(a,128,178),this.tx.needsUpdate=!0}mover(t){this.k=Math.min(1,this.k+t*3);let e=this.k<1?1+Math.sin(this.k*3.14)*.15:1+(W.dinero>=this.falta?Math.sin(S.t*4.5)*.035:0);this.m.scale.setScalar(Math.min(1,this.k*1.6)*e);let n=S.yo;if(!(Math.abs(n.x-this.x)<this.T*.5&&Math.abs(n.z-this.z)<this.T*.5)){this.en=0,this.av=0;return}if(this.en=(this.en||0)+t,this.en<.28||n.v>1.2&&this.en<.6||W.dinero<1)return;this.ac=(this.ac||0)+Math.max(this.d.c/1.3,22)*t;let r=Math.min(Math.floor(W.dinero),Math.ceil(this.falta),Math.floor(this.ac));r<1||(this.ac-=r,W.dinero-=r,this.falta-=r,W.pag[this.id]=this.d.c-this.falta,Ls(W.dinero),S.t>(this.tb||0)&&(this.tb=S.t+.07,Mo([n.x,.9,n.z],[this.x,.05,this.z],0,.34),qf(),this.dibuja()),this.falta<=.01&&this.listo())}listo(){if(W.comp.push(this.id),delete W.pag[this.id],this.m.removeFromParent(),S.pads=S.pads.filter(t=>t!==this),Hi(this.x,.3,this.z,40,void 0,1.5),Oi(),Ud(25),this.id==="muda"){Tc(),W.comp.pop(),W.muda=1,qe();return}Bc(this.id,!0),W.tut===5&&Fs(6),Dd(2),Wc(),qe()}},Ud=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}};function Nc(i){i.scale.setScalar(.01),S.apar.push({g:i,t:0})}function Bc(i,t){let e=S.S,n=+i.slice(1),s=i[0];if(/^[mp]\d/.test(i)){let r=new Oc(n,s);if(S.mesas.push(r),t){Nc(r.g);let a=S.yo;Math.hypot(a.x-r.x,a.z-r.z)<1&&(a.x=r.trab.x,a.z=r.trab.z+.15)}else r.stock=2,r.frascos()}else if(/^w\d/.test(i)){let r=S.mesas.find(o=>o.i===n),a=new go("mani",n,r);S.equipo.push(a),t||a.directo()}else if(i==="recep"||i==="limp"||i==="repo"||i==="repo2"){let r=new go(i==="repo2"?"repo":i,{recep:3,repo:4,repo2:1,limp:2}[i]);r.seg=i==="repo2",S.equipo.push(r),i==="recep"&&(S.recep=r),t||r.directo(),i==="repo2"&&!t&&(r.x-=.7),i==="limp"&&!t&&(r.x=0,r.z=1.7)}else if(i==="sill"){let r=e.pon(If(e.T),e.sillones.x,e.sillones.z-.1,0,1.75,.66);t&&Nc(r);let a=S.yo;a&&Math.abs(a.x-e.sillones.x)<1&&Math.abs(a.z-e.sillones.z)<.6&&(a.z=e.sillones.z+.7)}else if(i==="cafe"){let r=e.pon(Lf(e.T),e.cafe.x,e.cafe.z,-Math.PI/2,.56,1.5);t&&Nc(r)}else i==="cart"&&(e.neon.visible=!0);if(e.mapa(),t)for(let r of S.andan)r.cam&&(r.cam=e.camino(r.x,r.z,...r.dest))}function Wc(){for(let e of S.pads)e.m.removeFromParent();if(S.pads=[],W.tut<5)return;let i=Vc(W.salon).filter(e=>!Cr(e.id)),t=[];for(let e of i){if(t.length>=(W.comp.length>3?2:1))break;let n=/^w(\d+)/.exec(e.id);n&&!S.mesas.some(s=>s.i===+n[1])||e.id==="muda"&&i.length>1||t.push(e)}S.pads=t.map(e=>new _o(e))}function Dd(i){W.xp+=i;let t=0;for(;W.xp>=Tr(W.nivel);)W.xp-=Tr(W.nivel),W.nivel++,t=1;if(Sc(W.nivel,W.xp/Tr(W.nivel)),t){let e=Math.round(pn[W.dis[W.dis.length-1]].precio*vo[W.salon]*6);br(),Ud(40);let n=S.yo;Hi(n.x,1.4,n.z,60,void 0,1.7),n.p.hacer("festeja",1.6),n.p.cara=2,Fc(1.8,()=>{n.p.cara=0}),hd(W.nivel,e,Xn.some(s=>s.niv===W.nivel));for(let s=0;s<10;s++)Mo([n.x,2.6,n.z],()=>[S.yo.x,.9,S.yo.z],Math.floor(e*(s+1)/10)-Math.floor(e*s/10),.6+s*.05);qe()}id(W)}function Ac(i){return W.dinero<i.costo||W.nivel<i.niv||W.dis.includes(i.id)?_c():(W.dinero-=i.costo,W.dis.push(i.id),Ls(W.dinero),Oi(),qe(),!0)}function Rc(i){let t=zi(i);if(W.mej[i]>=pi[i].max||W.dinero<t)return _c();if(W.dinero-=t,W.mej[i]++,Ls(W.dinero),Oi(),i==="maq")for(let e of S.mesas)e.maq(),Hi(e.x,.8,e.z,14);return qe(),!0}function Fs(i){W.tut=i,i===5&&Wc(),i>=6&&(W.tut=9),qe()}function Nd(){let i=W.tut,t=S.mesas[0];if(i===0)return[rt("g1"),S.colaL.length&&S.colaL[0].enP?{x:S.S.rec.staff.x+.05,z:S.S.rec.z}:null];if(i===1)return[rt("g2"),S.S.est.pick];if(i===2)return[rt("g3"),t.trab];if(i===3)return[rt("g4"),t.trab];if(i===4)return[rt("g5"),{x:t.cx,z:t.trab.z}];let e=S.pads[0];return i===5&&e?W.dinero>=e.falta?[rt("g6"),e]:[rt("gCompra",{p:xe(e.falta),n:mo(e.id)}),S.mesas.some(n=>n.plata)?{x:t.cx,z:t.trab.z}:null]:e?e.id==="muda"&&W.dinero>=e.falta?[rt("gMuda"),e]:W.dinero>=e.falta?[rt("gListo",{n:mo(e.id)}),e]:[rt("gCompra",{p:xe(e.falta),n:mo(e.id)}),null]:["",null]}var gi,Zn;function kv(i){if(!gi){gi=Df(),De.add(gi);let r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d");a.strokeStyle="#ffd21f",a.lineWidth=24,a.lineCap=a.lineJoin="round",a.shadowColor="rgba(80,30,80,.5)",a.shadowBlur=8,a.beginPath(),a.moveTo(26,82),a.lineTo(64,42),a.lineTo(102,82),a.stroke(),Zn=new Bt(new Ce(.42,.42),new _e({map:new an(r),transparent:!0,depthWrite:!1,toneMapped:!1})),Zn.rotation.order="YXZ",Zn.rotation.x=-Math.PI/2,Zn.renderOrder=4,De.add(Zn)}let[t,e]=Nd();sd(t),gi.visible=!!e;let n=S.yo;e&&(gi.position.set(e.x,(e instanceof _o?.55:1)+Math.abs(Math.sin(S.t*4))*.22,e.z),gi.rotation.y=S.t*2);let s=e?zs(n,e):0;if(Zn.visible=s>1.3,s>1.3){let r=Math.atan2(e.x-n.x,e.z-n.z),a=.62+Math.sin(S.t*7)*.07;Zn.position.set(n.x+Math.sin(r)*a,.03,n.z+Math.cos(r)*a),Zn.rotation.y=r+Math.PI}}function Gv(i){let t=S.bot,e=S.S;t&&(t.modo==="casa"?(t.cam||t.giro(Math.PI*.28,i),S.tReg-=i,t.p.cara=Math.sin(S.t*.4)>.6?2:0,Math.hypot(S.yo.x-t.x,S.yo.z-t.z)<1.1&&S.t>(t.sal||0)&&(t.sal=S.t+14,t.p.hacer("saluda",1.6),t.p.cara=2),S.tReg<=0&&W.tut>=9&&S.est==="juego"&&(t.modo="trae",t.quieto=0,t.caja=t.caja||Nf(),t.caja.scale.setScalar(.8),t.caja.position.set(0,.55,.36),t.p.raiz.add(t.caja),t.caja.visible=!0,t.p.carga=1,Sr(),t.ir(0,1.55),t.esp=34)):t.modo==="trae"&&(t.esp-=i,t.p.cara=2,t.cam||t.giro(Math.atan2(S.yo.x-t.x,S.yo.z-t.z),i),zs(t,S.yo)<.85&&S.est==="juego"?(t.modo="vuelve",Td(),S.est="cartel",ud(Vv)):t.esp<=0&&(t.modo="vuelve",Td())))}var Td=()=>{let i=S.bot;i.p.carga=0,i.caja.visible=!1,S.tReg=120+Math.random()*50,i.ir(S.S.robot.x,S.S.robot.z,()=>{i.modo="casa",i.quieto=1})},Od=()=>Math.max(40,Math.round(Math.max(W.ritmo*45,pn[W.dis[W.dis.length-1]].precio*vo[W.salon]*10)));S.sobre=Od;function Vv(i){S.est="juego";let t=S.yo;if(i==="x")S.doble=60;else if(i==="v")S.patines=60;else{let e=Od();for(let n=0;n<16;n++)Mo([t.x+Math.cos(n)*.8,2.4,t.z+Math.sin(n)*.8],()=>[S.yo.x,.9,S.yo.z],Math.floor(e*(n+1)/16)-Math.floor(e*n/16),.5+n*.04)}Sr(),Hi(t.x,1.3,t.z,40,void 0,1.4),t.p.hacer("festeja",1.1)}var Jn={};function xo(){for(let s of[...S.andan||[]])s.soltar();for(let s of S.mesas)s.gl&&s.gl.removeFromParent(),s.an.removeFromParent();for(let s of S.pads)s.m.removeFromParent();S.S&&S.S.soltar(),S.andan=[],S.mesas=[],S.equipo=[],S.pads=[],S.apar=[],S.colaL=[],Dr.length=Ir.length=0,S.recep=null,S.llevo=0,S.t=S.t||0,S.dt=.016,S.tDeja=S.tAg=0,S.nac=1,S.tReg=95,S.recP=0;let i=S.S=new Qa(W.salon,Jn);De.add(i.raiz);let t=i.T;De.background=new mt(t.fondo),De.fog=new Ia(t.fondo,26,48);let e=(s,r)=>{let a=document.createElement("canvas");a.width=256,a.height=336;let o=a.getContext("2d"),l=o.createLinearGradient(0,0,0,336);l.addColorStop(0,["#ffe3ee","#e5dcff","#d5f3ff"][r%3]),l.addColorStop(1,["#ff9dc0","#a98bff","#7fd0f5"][r%3]),o.fillStyle="#fff",o.fillRect(0,0,256,336),o.fillStyle=l,o.fillRect(12,12,232,312),s.forEach((h,u)=>{o.save(),o.translate(128,330),o.rotate((u-1)*.34),o.drawImage(xr(h,240),-62,-268-(u===1?22:0),124,124),o.restore()}),o.drawImage(Jn.miseI,68,262,120,38);let c=new an(a);return c.colorSpace=Qt,c};i.poster(e(["flores","francesita","corazones"],0),i.x0+.03,-1.6,Math.PI/2),i.poster(e(["ojogato","cromo","galaxia"],1),i.x0+.03,-.2,Math.PI/2),i.poster(e(["leopardo","llamas","dorado"],2),i.x1-.03,-1.6,-Math.PI/2),i.poster(e(["aura","mariposas","holo"],0),i.x1-.03,-.3,-Math.PI/2),S.yo=new Bs(xf(),.1,1.6,3),S.yo.jug=1,S.yo.r=.22,Bc("m0"),W.tut<3&&(S.mesas[0].stock=0,S.mesas[0].frascos());for(let s of W.comp)Bc(s);S.recAn=Id(),S.recAn.position.set(i.rec.x,1.35,i.rec.z);let n=S.bot=new Bs(yf(),i.robot.x,i.robot.z,1.9);if(n.modo="casa",n.quieto=1,Wc(),Ds=S.yo.x,Ns=S.yo.z,De.add(_i,Tn.q),gi&&De.add(gi,Zn),W.tut>=9)for(let s=0;s<Math.min(2,S.mesas.length);s++)Xc();dd(W)}function Xc(){let i=W.tut>=9&&W.aten>=5&&W.aten-(W.vip||0)>=9&&!S.clientas.some(e=>e.vip);i&&(W.vip=W.aten);let t=new zc(i);return S.clientas.push(t),t}function Cc(){W.salon++,W.comp=[],W.pag={},W.muda=0,S.clientas=[],xo(),S.est="juego",br(),Hi(0,1.6,1,90,void 0,2),qe()}var En={};addEventListener("keydown",i=>{En[i.key.toLowerCase()]=1});addEventListener("keyup",i=>{En[i.key.toLowerCase()]=0});var wd=S.pal={x:0,y:0};function zd(i){S.dt=i,S.t+=i;let t=S.S,e=S.yo,n=wd.x,s=wd.y;(En.arrowleft||En.a)&&(n-=1),(En.arrowright||En.d)&&(n+=1),(En.arrowup||En.w)&&(s-=1),(En.arrowdown||En.s)&&(s+=1);let r=Math.hypot(n,s);r>1&&(n/=r,s/=r,r=1),S.est!=="juego"&&(r=n=s=0),S.doble>0&&(S.doble-=i),S.patines>0&&(S.patines-=i);for(let f=Dr.length;f--;)Dr[f].t<=S.t&&Dr.splice(f,1)[0].f();if(r>.06){let f=Math.cos(Nr),g=Math.sin(Nr),_=n*f+s*g,m=-n*g+s*f,d=Uv();e.x+=_*d*i,e.z+=m*d*i,e.giro(Math.atan2(_,m),i*1.4),e.v+=(d*r-e.v)*Math.min(1,i*14)}else e.v*=Math.exp(-i*16);e.z=Math.min(e.z,t.z1+1.9),S.nac-=i;let a=S.clientas.filter(f=>["llega","cola"].includes(f.est)).length,o=Math.min(t.cola.length,W.tut<6?1:2+Math.floor(S.mesas.length/2)+(Cr("sill")?1:0));S.nac<=0&&a<o&&(W.tut===0||W.tut>=4)&&S.est!=="titulo"&&(Xc(),S.nac=W.tut<6?3:Math.max(1.1,6.2/(1+S.mesas.length*.42)*(Cr("cart")?.75:1)*(Cr("cafe")?.9:1))*(.8+Math.random()*.4));for(let f of S.andan)f.jug||f.paso(i);Hv();for(let f of[...S.clientas])f.mover(i),f.ido&&(f.soltar(),S.clientas=S.clientas.filter(g=>g!==f));S.colaL=S.colaL.filter(f=>f.est==="cola");let l=S.colaL[0],c=S.mesas.filter(f=>!f.cl&&!f.res&&!f.saliendo&&f.sucia<=0).sort((f,g)=>(g.man?2:0)+(g.stock?1:0)-(f.man?2:0)-(f.stock?1:0))[0],h=S.est==="juego"&&(Math.hypot(e.x-t.rec.staff.x,e.z-t.rec.staff.z)<.62||Math.hypot(e.x-t.rec.x,e.z-t.rec.z)<.82);l&&l.enP&&c&&(h||S.recep&&S.recep.lista)?(S.recP+=i*(h?1.5:0)+i*(S.recep&&S.recep.lista?.8*Rr():0),S.recAn.visible=!0,S.recAn.material.uniforms.p.value=S.recP,S.recP>=1&&(S.recP=0,l.aMesa(c),mc(),S.recep&&S.recep.p.hacer("saluda",.9),W.tut===0&&Fs(1))):(S.recAn.visible=!1,l||(S.recP=0)),S.est==="juego"&&Math.hypot(e.x-t.est.pick.x,e.z-t.est.pick.z)<.85&&S.llevo<Dv()&&S.t>S.tAg&&W.tut>=1&&(S.tAg=S.t+.16,S.llevo++,S.pila(),Yf(S.llevo),W.tut===1&&Fs(2));for(let f of S.mesas)f.saliendo&&f.saliendo.est==="sale"&&(f.saliendo=null),f.mover(i);for(let f of S.equipo)f.mover(i);for(let f of[...S.pads])S.est==="juego"&&f.mover(i);Gv(i);let u=S.mesas.find(f=>f.trabajoYo);e.p.pose=e.v<.3&&u&&!S.llevo?"trabaja":"quieta",e.v<.3&&u?e.giro(Math.atan2(u.x-e.x,u.z-e.z),i):e.v<.3&&h&&e.giro(Math.PI/2,i);let p=S.mesas.find(f=>f.cl&&f.cl.vip&&f.cl.est==="sentada"&&!f.arr&&Math.hypot(e.x-f.x,e.z-f.z)<1.9);ld(p&&S.est==="juego"?p:null,p&&uo(p.cl.d,p.spa)*6*(S.doble>0?2:1));for(let f=S.apar.length;f--;){let g=S.apar[f];g.t+=i*2.6;let _=Math.min(1,g.t),m=1+2.4*Math.pow(_-1,3)+1.4*Math.pow(_-1,2);g.g.scale.setScalar(Math.max(.01,m)),_>=1&&S.apar.splice(f,1)}t.autosMover(i),t.viento.value=S.t,zv(i),S.medR=(S.medR||0)+i,S.medR>20&&(W.ritmo=W.ritmo*.5+(S.ganado||0)/S.medR*.5,S.ganado=0,S.medR=0)}function Fd(i){for(let o of S.andan)o.pinta(i);Ov(i),kv(i);let t=S.yo,e=S.est==="titulo",n=1-Math.exp(-i*5),s=t.x*.94,r=t.z-.1,a=Pr;e&&(s=Math.sin(S.t*.13)*1.1,r=-.2,a=Pr*1.12),innerWidth>innerHeight&&(r+=.1),Ds+=(s-Ds)*n,Ns+=(r-Ns)*n,S.d=S.d?S.d+(a-S.d)*n:a,bd.set(Ds,.45,Ns),wn.position.set(Ds+Math.sin(Nr)*Math.cos(Uc)*S.d,.45+Math.sin(Uc)*S.d,Ns+Math.cos(Nr)*Math.cos(Uc)*S.d),wn.lookAt(bd),Pd.seguir(Ds,Ns),Bi.render(De,wn),od(wn,i),rd(S.doble,S.patines)}var Hc=0,Os=[],po=2;function Bd(i){requestAnimationFrame(Bd);let t=(i-Hc)/1e3,e=Math.min(.05,t);if(Hc=i,!(document.hidden||S.frena)){if(S.est==="mano"){Fi.paso(e),Bi.render(Fi.E,Fi.cam);return}if(S.est!=="pausa"&&S.est!=="carga"){let n=e*S.vel;for(;n>1e-4;){let s=Math.min(n,.034);zd(s),n-=s}}if(S.est!=="carga"&&Fd(e),t<.2&&Os.push(t),Os.length>150){Os.sort((s,r)=>s-r);let n=Os[75]*1e3;Os=[],n>24&&!(n>31.5&&n<35)&&po>1.3&&(po=Math.max(1.3,po-.3),Bi.setPixelRatio(Math.min(devicePixelRatio,po)),yo())}}}function Pc(i){!i||!i.cl||(S.est="mano",S.mm=i,Ec(!0),Fi.empezar(i.cl.d,i.cl.p.o.piel,t=>{S.est="juego",Ec(!1),i.stock=Math.max(0,i.stock-1),i.frascos(),i.termina(6*t),Wv(i),qe()}))}var Wv=i=>{S.yo.p.hacer("festeja",1),i.cl=null};function Ic(){Vf(),Sn(),S.est="juego";let i=(Date.now()-W.ult)/1e3;if(S.equipo.filter(e=>e.rol==="mani").length&&i>180&&W.ritmo>0){let e=Math.round(W.ritmo*Math.min(i,7200)*.3);e>20&&(S.est="cartel",fd(e,()=>{Gc(e),Oi(),S.est="juego"}))}else W.muda&&Tc();W.ult=Date.now()}function Lc(i){S.est=i}var _d=()=>W,yy=()=>W.mej.maq;function xd(){let{son:i,mus:t,idi:e}=W;W=kc(),Object.assign(W,{son:i,mus:t,idi:e}),S.clientas=[],xo(),S.est="juego",qe()}async function Xv(){W=S.P=Iv()||kc(),Object.defineProperty(S,"P",{get:()=>W,set:i=>{W=i}}),gr(Ad.get("l")||W.idi||navigator.language||"es"),Yn.son=!!W.son,Yn.mus=!!W.mus,await document.fonts.load("700 40px Fredoka").catch(()=>0),Jn.miseI=await new Promise(i=>{let t=new Image;t.onload=()=>i(t),t.src=yd("img/mise.png")}),Jn.mise=new Le(Jn.miseI),Jn.mise.colorSpace=Qt,Jn.mise.anisotropy=8,Jn.mise.needsUpdate=!0,await mf("datos/",yd),De.environment=of(Bi);for(let i of sc)i.envMapIntensity&&(i.envMapIntensity*=.72);Pd=lf(De,7.5,2048),Fi=S.mano=new fo(Bi,De.environment,Jn.mise),md(S,W),xo(),yo(),S.est="titulo",S.montar=xo,S.paso=zd,S.dibujar=()=>Fd(.016),S.nace=Xc,S.U=vr,S.lista=Vc,S.objetivo=Nd,S.guardar=qe,S.aprender=Ac,S.mejorar=Rc,S.costoM=zi,S.MEJ=pi,S.aMano=Pc,S.jugar=Ic,S.mudar=Cc,S.gana=Gc,pd(W.aten>0),setInterval(qe,8e3),addEventListener("visibilitychange",()=>{qe(),Wf(document.hidden),Hc=performance.now(),Os=[]}),addEventListener("pagehide",qe),requestAnimationFrame(Bd),window.__listo=1}Xv().catch(i=>{console.error(i)});export{lo as LIGAS,pi as MEJ,Pc as aMano,Ac as aprender,Hi as chispas,zi as costoM,xy as default,Gc as gana,qe as guardar,Ic as jugar,gd as ligaDe,Rc as mejorar,yy as mesaMaq,Cc as mudar,mo as nombrePad,_d as partida,Lc as poner,uo as precio,xd as reiniciar,vy as siguiente,Tr as xpNivel};
