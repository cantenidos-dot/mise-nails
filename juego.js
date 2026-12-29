var ug=Object.defineProperty;var fg=(i,t)=>{for(var e in t)ug(i,e,{get:t[e],enumerable:!0})};var Xh="160";var dg=0,Ef=1,pg=2;var hp=1,jh=2,li=3,Ii=0,Fe=1,Re=2;var Ci=0,Ks=1,fi=2,wf=3,Tf=4,mg=5,es=100,gg=101,vg=102,Af=103,Rf=104,xg=200,_g=201,yg=202,Mg=203,Qc=204,th=205,bg=206,Sg=207,Eg=208,wg=209,Tg=210,Ag=211,Rg=212,Cg=213,Pg=214,Ig=0,Lg=1,zg=2,Po=3,Ug=4,Dg=5,Ng=6,Fg=7,up=0,Og=1,Bg=2,Pi=0,Hg=1,kg=2,Vg=3,Yh=4,Gg=5,Wg=6,Cf="attached",qg="detached",fp=300,er=301,nr=302,eh=303,nh=304,ul=306,di=1e3,Un=1001,ih=1002,Ze=1003,Pf=1004;var pc=1005;var qe=1006,Xg=1007;var pi=1008;var Dn=1009,jg=1010,Yg=1011,$h=1012,dp=1013,Ri=1014,hi=1015,Li=1016,pp=1017,mp=1018,ss=1020,$g=1021,yn=1023,Zg=1024,Jg=1025,rs=1026,ir=1027,Kg=1028,gp=1029,Qg=1030,vp=1031,xp=1033,mc=33776,gc=33777,vc=33778,xc=33779,If=35840,Lf=35841,zf=35842,Uf=35843,_p=36196,Df=37492,Nf=37496,Ff=37808,Of=37809,Bf=37810,Hf=37811,kf=37812,Vf=37813,Gf=37814,Wf=37815,qf=37816,Xf=37817,jf=37818,Yf=37819,$f=37820,Zf=37821,_c=36492,Jf=36494,Kf=36495,tv=36283,Qf=36284,td=36285,ed=36286;var Io=2300,Lo=2301,yc=2302,nd=2400,id=2401,sd=2402;var yp=3e3,as=3001,ev=3200,nv=3201,Mp=0,iv=1,Mn="",ne="srgb",mi="srgb-linear",Zh="display-p3",fl="display-p3-linear",zo="linear",ve="srgb",Uo="rec709",Do="p3";var Rs=7680;var rd=519,sv=512,rv=513,av=514,bp=515,ov=516,lv=517,cv=518,hv=519,sh=35044;var No="300 es",rh=1035,ui=2e3,Fo=2001,zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,ah=180/Math.PI;function Wn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function Xe(i,t,e){return Math.max(t,Math.min(e,i))}function uv(i,t){return(i%t+t)%t}function bc(i,t,e){return(1-e)*i+e*t}function ad(i){return(i&i-1)===0&&i!==0}function oh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ci(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function he(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],_=s[1],x=s[4],M=s[7],P=s[2],E=s[5],T=s[8];return r[0]=a*v+o*_+l*P,r[3]=a*g+o*x+l*E,r[6]=a*p+o*M+l*T,r[1]=c*v+h*_+u*P,r[4]=c*g+h*x+u*E,r[7]=c*p+h*M+u*T,r[2]=f*v+d*_+m*P,r[5]=f*g+d*x+m*E,r[8]=f*p+d*M+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Sc.makeScale(t,e)),this}rotate(t){return this.premultiply(Sc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sc=new te;function Sp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fv(){let i=Oo("canvas");return i.style.display="block",i}var od={};function jr(i){i in od||(od[i]=!0,console.warn(i))}var ld=new te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),cd=new te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Za={[mi]:{transfer:zo,primaries:Uo,toReference:i=>i,fromReference:i=>i},[ne]:{transfer:ve,primaries:Uo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[fl]:{transfer:zo,primaries:Do,toReference:i=>i.applyMatrix3(cd),fromReference:i=>i.applyMatrix3(ld)},[Zh]:{transfer:ve,primaries:Do,toReference:i=>i.convertSRGBToLinear().applyMatrix3(cd),fromReference:i=>i.applyMatrix3(ld).convertLinearToSRGB()}},dv=new Set([mi,fl]),ce={enabled:!0,_workingColorSpace:mi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!dv.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Za[t].toReference,s=Za[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Za[i].primaries},getTransfer:function(i){return i===Mn?zo:Za[i].transfer}};function Qs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ec(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cs,Bo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Cs===void 0&&(Cs=Oo("canvas")),Cs.width=t.width,Cs.height=t.height;let n=Cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qs(e[n]/255)*255):e[n]=Qs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pv=0,Ho=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=Wn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wc(s[a].image)):r.push(wc(s[a]))}else r=wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mv=0,Je=class i extends zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Un,s=Un,r=qe,a=pi,o=yn,l=Dn,c=i.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=Wn(),this.name="",this.source=new Ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(jr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===as?ne:Mn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case ih:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case ih:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return jr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ne?as:yp}set encoding(t){jr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===as?ne:Mn}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=fp;Je.DEFAULT_ANISOTROPY=1;var le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,M=(d+1)/2,P=(p+1)/2,E=(h+f)/4,T=(u+v)/4,D=(m+g)/4;return x>M&&x>P?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=E/n,r=T/n):M>P?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=D/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=T/r,s=D/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lh=class extends zi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(jr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===as?ne:Mn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Je(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ho(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends lh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ko=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ch=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==m){let g=1-o,p=l*f+c*d+h*m+u*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let P=Math.sqrt(x),E=Math.atan2(P,p*_);g=Math.sin(g*E)/P,o=Math.sin(o*E)/P}let M=o*_;if(l=l*g+f*M,c=c*g+d*M,h=h*g+m*M,u=u*g+v*M,g===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new I,hd=new qn,Xn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),Ka.subVectors(this.max,Fr),Ps.subVectors(t.a,Fr),Is.subVectors(t.b,Fr),Ls.subVectors(t.c,Fr),Si.subVectors(Is,Ps),Ei.subVectors(Ls,Is),Zi.subVectors(Ps,Ls);let e=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-Zi.z,Zi.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,Zi.z,0,-Zi.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-Zi.y,Zi.x,0];return!Ac(e,Ps,Is,Ls,Ka)||(e=[1,0,0,0,1,0,0,0,1],!Ac(e,Ps,Is,Ls,Ka))?!1:(Qa.crossVectors(Si,Ei),e=[Qa.x,Qa.y,Qa.z],Ac(e,Ps,Is,Ls,Ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ii=[new I,new I,new I,new I,new I,new I,new I,new I],Pn=new I,Ja=new Xn,Ps=new I,Is=new I,Ls=new I,Si=new I,Ei=new I,Zi=new I,Fr=new I,Ka=new I,Qa=new I,Ji=new I;function Ac(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var gv=new Xn,Or=new I,Rc=new I,Sn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Rc)),this.expandByPoint(Or.copy(t.center).sub(Rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},si=new I,Cc=new I,to=new I,wi=new I,Pc=new I,eo=new I,Ic=new I,sr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Cc.copy(t).add(e).multiplyScalar(.5),to.copy(e).sub(t).normalize(),wi.copy(this.origin).sub(Cc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(to),o=wi.dot(this.direction),l=-wi.dot(to),c=wi.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cc).addScaledVector(to,f),d}intersectSphere(t,e){si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){Pc.subVectors(e,t),eo.subVectors(n,t),Ic.crossVectors(Pc,eo);let a=this.direction.dot(Ic),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wi.subVectors(this.origin,t);let l=o*this.direction.dot(eo.crossVectors(wi,eo));if(l<0)return null;let c=o*this.direction.dot(Pc.cross(wi));if(c<0||l+c>a)return null;let h=-o*wi.dot(Ic);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,v,g)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),a=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vv,t,xv)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ti.crossVectors(n,dn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ti.crossVectors(n,dn)),Ti.normalize(),no.crossVectors(dn,Ti),s[0]=Ti.x,s[4]=no.x,s[8]=dn.x,s[1]=Ti.y,s[5]=no.y,s[9]=dn.y,s[2]=Ti.z,s[6]=no.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],x=n[7],M=n[11],P=n[15],E=s[0],T=s[4],D=s[8],b=s[12],w=s[1],F=s[5],X=s[9],it=s[13],C=s[2],U=s[6],B=s[10],J=s[14],Z=s[3],$=s[7],et=s[11],st=s[15];return r[0]=a*E+o*w+l*C+c*Z,r[4]=a*T+o*F+l*U+c*$,r[8]=a*D+o*X+l*B+c*et,r[12]=a*b+o*it+l*J+c*st,r[1]=h*E+u*w+f*C+d*Z,r[5]=h*T+u*F+f*U+d*$,r[9]=h*D+u*X+f*B+d*et,r[13]=h*b+u*it+f*J+d*st,r[2]=m*E+v*w+g*C+p*Z,r[6]=m*T+v*F+g*U+p*$,r[10]=m*D+v*X+g*B+p*et,r[14]=m*b+v*it+g*J+p*st,r[3]=_*E+x*w+M*C+P*Z,r[7]=_*T+x*F+M*U+P*$,r[11]=_*D+x*X+M*B+P*et,r[15]=_*b+x*it+M*J+P*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+v*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+g*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],_=u*g*c-v*f*c+v*l*d-o*g*d-u*l*p+o*f*p,x=m*f*c-h*g*c-m*l*d+a*g*d+h*l*p-a*f*p,M=h*v*c-m*u*c+m*o*d-a*v*d-h*o*p+a*u*p,P=m*u*l-h*v*l-m*o*f+a*v*f+h*o*g-a*u*g,E=e*_+n*x+s*M+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=_*T,t[1]=(v*f*r-u*g*r-v*s*d+n*g*d+u*s*p-n*f*p)*T,t[2]=(o*g*r-v*l*r+v*s*c-n*g*c-o*s*p+n*l*p)*T,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*T,t[4]=x*T,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*T,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*T,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*T,t[8]=M*T,t[9]=(m*u*r-h*v*r-m*n*d+e*v*d+h*n*p-e*u*p)*T,t[10]=(a*v*r-m*o*r+m*n*c-e*v*c-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*T,t[12]=P*T,t[13]=(h*v*s-m*u*s+m*n*f-e*v*f-h*n*g+e*u*g)*T,t[14]=(m*o*s-a*v*s-m*n*l+e*v*l+a*n*g-e*o*g)*T,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,v=a*h,g=a*u,p=o*u,_=l*c,x=l*h,M=l*u,P=n.x,E=n.y,T=n.z;return s[0]=(1-(v+p))*P,s[1]=(d+M)*P,s[2]=(m-x)*P,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+p))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(m+x)*T,s[9]=(g-_)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=zs.set(s[0],s[1],s[2]).length(),a=zs.set(s[4],s[5],s[6]).length(),o=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);let c=1/r,h=1/a,u=1/o;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ui){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(o===ui)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Fo)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ui){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h,m,v;if(o===ui)m=(a+r)*u,v=-2*u;else if(o===Fo)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zs=new I,In=new Wt,vv=new I(0,0,0),xv=new I(1,1,1),Ti=new I,no=new I,dn=new I,ud=new Wt,fd=new qn,rr=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ud.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ud,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fd.setFromEuler(this),this.setFromQuaternion(fd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rr.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_v=0,dd=new I,Us=new qn,ri=new Wt,io=new I,Br=new I,yv=new I,Mv=new qn,pd=new I(1,0,0),md=new I(0,1,0),gd=new I(0,0,1),bv={type:"added"},Sv={type:"removed"},Ce=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new rr,n=new qn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new te}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(pd,t)}rotateY(t){return this.rotateOnAxis(md,t)}rotateZ(t){return this.rotateOnAxis(gd,t)}translateOnAxis(t,e){return dd.copy(t).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pd,t)}translateY(t){return this.translateOnAxis(md,t)}translateZ(t){return this.translateOnAxis(gd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?io.copy(t):io.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Br,io,this.up):ri.lookAt(io,Br,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(ri),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(bv)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sv)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,yv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Mv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new I(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new I,ai=new I,Lc=new I,oi=new I,Ds=new I,Ns=new I,vd=new I,zc=new I,Uc=new I,Dc=new I,so=!1,is=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ai.subVectors(n,e),Lc.subVectors(t,e);let a=Ln.dot(Ln),o=Ln.dot(ai),l=Ln.dot(Lc),c=ai.dot(ai),h=ai.dot(Lc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getUV(t,e,n,s,r,a,o,l){return so===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),so=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ai.subVectors(t,e),Ln.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Ln.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return so===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),so=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ds.subVectors(s,n),Ns.subVectors(r,n),zc.subVectors(t,n);let l=Ds.dot(zc),c=Ns.dot(zc);if(l<=0&&c<=0)return e.copy(n);Uc.subVectors(t,s);let h=Ds.dot(Uc),u=Ns.dot(Uc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ds,a);Dc.subVectors(t,r);let d=Ds.dot(Dc),m=Ns.dot(Dc);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ns,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return vd.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(vd,o);let p=1/(g+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(Ds,a).addScaledVector(Ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Nc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=uv(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Nc(a,r,t+1/3),this.g=Nc(a,r,t),this.b=Nc(a,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ne){let n=Ep[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}copyLinearToSRGB(t){return this.r=Ec(t.r),this.g=Ec(t.g),this.b=Ec(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ne){return ce.fromWorkingColorSpace(tn.copy(this),t),Math.round(Xe(tn.r*255,0,255))*65536+Math.round(Xe(tn.g*255,0,255))*256+Math.round(Xe(tn.b*255,0,255))}getHexString(t=ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=ne){ce.fromWorkingColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(ro);let n=bc(Ai.h,ro.h,e),s=bc(Ai.s,ro.s,e),r=bc(Ai.l,ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new xt;xt.NAMES=Ep;var Ev=0,Nn=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=Ks,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=th,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qc&&(n.blendSrc=this.blendSrc),this.blendDst!==th&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Po&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xe=class extends Nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new I,ao=new rt,qt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sh&&(t.usage=this.usage),t}};var Vo=class extends qt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Go=class extends qt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends qt{constructor(t,e,n){super(new Float32Array(t),e,n)}};var wv=0,_n=new Wt,Fc=new Ce,Fs=new I,pn=new Xn,Hr=new Xn,We=new I,ie=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sp(t)?Go:Vo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Yt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(pn.min,Hr.min),pn.expandByPoint(We),We.addVectors(pn.max,Hr.max),pn.expandByPoint(We)):(pn.expandByPoint(Hr.min),pn.expandByPoint(Hr.max))}pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)We.fromBufferAttribute(o,c),l&&(Fs.fromBufferAttribute(t,c),We.add(Fs)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<o;w++)c[w]=new I,h[w]=new I;let u=new I,f=new I,d=new I,m=new rt,v=new rt,g=new rt,p=new I,_=new I;function x(w,F,X){u.fromArray(s,w*3),f.fromArray(s,F*3),d.fromArray(s,X*3),m.fromArray(a,w*2),v.fromArray(a,F*2),g.fromArray(a,X*2),f.sub(u),d.sub(u),v.sub(m),g.sub(m);let it=1/(v.x*g.y-g.x*v.y);isFinite(it)&&(p.copy(f).multiplyScalar(g.y).addScaledVector(d,-v.y).multiplyScalar(it),_.copy(d).multiplyScalar(v.x).addScaledVector(f,-g.x).multiplyScalar(it),c[w].add(p),c[F].add(p),c[X].add(p),h[w].add(_),h[F].add(_),h[X].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let w=0,F=M.length;w<F;++w){let X=M[w],it=X.start,C=X.count;for(let U=it,B=it+C;U<B;U+=3)x(n[U+0],n[U+1],n[U+2])}let P=new I,E=new I,T=new I,D=new I;function b(w){T.fromArray(r,w*3),D.copy(T);let F=c[w];P.copy(F),P.sub(T.multiplyScalar(T.dot(F))).normalize(),E.crossVectors(D,F);let it=E.dot(h[w])<0?-1:1;l[w*4]=P.x,l[w*4+1]=P.y,l[w*4+2]=P.z,l[w*4+3]=it}for(let w=0,F=M.length;w<F;++w){let X=M[w],it=X.start,C=X.count;for(let U=it,B=it+C;U<B;U+=3)b(n[U+0]),b(n[U+1]),b(n[U+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new qt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xd=new Wt,Ki=new sr,oo=new Sn,_d=new I,Os=new I,Bs=new I,Hs=new I,Oc=new I,lo=new I,co=new rt,ho=new rt,uo=new rt,yd=new I,Md=new I,bd=new I,fo=new I,po=new I,At=class extends Ce{constructor(t=new ie,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Oc.fromBufferAttribute(u,t),a?lo.addScaledVector(Oc,h):lo.addScaledVector(Oc.sub(e),h))}e.add(lo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(oo.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(oo,_d)===null||Ki.origin.distanceToSquared(_d)>(t.far-t.near)**2))&&(xd.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(xd),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,P=x;M<P;M+=3){let E=o.getX(M),T=o.getX(M+1),D=o.getX(M+2);s=mo(this,p,t,n,c,h,u,E,T,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=o.getX(g),x=o.getX(g+1),M=o.getX(g+2);s=mo(this,a,t,n,c,h,u,_,x,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,P=x;M<P;M+=3){let E=M,T=M+1,D=M+2;s=mo(this,p,t,n,c,h,u,E,T,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=g,x=g+1,M=g+2;s=mo(this,a,t,n,c,h,u,_,x,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Tv(i,t,e,n,s,r,a,o){let l;if(t.side===Fe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ii,o),l===null)return null;po.copy(o),po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(po);return c<e.near||c>e.far?null:{distance:c,point:po.clone(),object:i}}function mo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Os),i.getVertexPosition(l,Bs),i.getVertexPosition(c,Hs);let h=Tv(i,t,e,n,Os,Bs,Hs,fo);if(h){s&&(co.fromBufferAttribute(s,o),ho.fromBufferAttribute(s,l),uo.fromBufferAttribute(s,c),h.uv=is.getInterpolation(fo,Os,Bs,Hs,co,ho,uo,new rt)),r&&(co.fromBufferAttribute(r,o),ho.fromBufferAttribute(r,l),uo.fromBufferAttribute(r,c),h.uv1=is.getInterpolation(fo,Os,Bs,Hs,co,ho,uo,new rt),h.uv2=h.uv1),a&&(yd.fromBufferAttribute(a,o),Md.fromBufferAttribute(a,l),bd.fromBufferAttribute(a,c),h.normal=is.getInterpolation(fo,Os,Bs,Hs,yd,Md,bd,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};is.getNormal(Os,Bs,Hs,u.normal),h.face=u}return h}var an=class i extends ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function m(v,g,p,_,x,M,P,E,T,D,b){let w=M/T,F=P/D,X=M/2,it=P/2,C=E/2,U=T+1,B=D+1,J=0,Z=0,$=new I;for(let et=0;et<B;et++){let st=et*F-it;for(let gt=0;gt<U;gt++){let j=gt*w-X;$[v]=j*_,$[g]=st*x,$[p]=C,c.push($.x,$.y,$.z),$[v]=0,$[g]=0,$[p]=E>0?1:-1,h.push($.x,$.y,$.z),u.push(gt/T),u.push(1-et/D),J+=1}}for(let et=0;et<D;et++)for(let st=0;st<T;st++){let gt=f+st+U*et,j=f+st+U*(et+1),O=f+(st+1)+U*(et+1),L=f+(st+1)+U*et;l.push(gt,j,L),l.push(j,O,L),Z+=6}o.addGroup(d,Z,b),d+=Z,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=ar(i[e]);for(let s in n)t[s]=n[s]}return t}function Av(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wp(i){return i.getRenderTarget()===null?i.outputColorSpace:ce.workingColorSpace}var Rv={clone:ar,merge:rn},Cv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends Nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cv,this.fragmentShader=Pv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=Av(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},or=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ze=class extends or{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ah*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ah*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ks=-90,Vs=1,hh=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(ks,Vs,t,e);s.layers=this.layers,this.add(s);let r=new ze(ks,Vs,t,e);r.layers=this.layers,this.add(r);let a=new ze(ks,Vs,t,e);a.layers=this.layers,this.add(a);let o=new ze(ks,Vs,t,e);o.layers=this.layers,this.add(o);let l=new ze(ks,Vs,t,e);l.layers=this.layers,this.add(l);let c=new ze(ks,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Wo=class extends Je{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:er,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},uh=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(jr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===as?ne:Mn),this.texture=new Wo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Ci});r.uniforms.tEquirect.value=e;let a=new At(s,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=qe),new hh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Bc=new I,Iv=new I,Lv=new te,zn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bc.subVectors(n,e).cross(Iv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Bc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lv.getNormalMatrix(t),s=this.coplanarPoint(Bc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new Sn,go=new I,Qr=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],v=s[10],g=s[11],p=s[12],_=s[13],x=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,g-d,M-p).normalize(),n[1].setComponents(l+r,f+c,g+d,M+p).normalize(),n[2].setComponents(l+a,f+h,g+m,M+_).normalize(),n[3].setComponents(l-a,f-h,g-m,M-_).normalize(),n[4].setComponents(l-o,f-u,g-v,M-x).normalize(),e===ui)n[5].setComponents(l+o,f+u,g+v,M+x).normalize();else if(e===Fo)n[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Tp(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zv(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,d=u.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,u,f),c.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,m=h.updateRanges;if(i.bindBuffer(u,c),d.count===-1&&m.length===0&&i.bufferSubData(u,0,f),m.length!==0){for(let v=0,g=m.length;v<g;v++){let p=m[v];e?i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(e?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var Me=class i extends ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let _=p*f-a;for(let x=0;x<c;x++){let M=x*u-r;m.push(M,-_,0),v.push(0,0,1),g.push(x/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let x=_+c*p,M=_+c*(p+1),P=_+1+c*(p+1),E=_+1+c*p;d.push(x,M,E),d.push(M,P,E)}this.setIndex(d),this.setAttribute("position",new Yt(m,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Uv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dv=`#ifdef USE_ALPHAHASH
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
#endif`,Nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ov=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Bv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hv=`#ifdef USE_AOMAP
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
#endif`,kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vv=`#ifdef USE_BATCHING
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
#endif`,Gv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Wv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jv=`#ifdef USE_IRIDESCENCE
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
#endif`,Yv=`#ifdef USE_BUMPMAP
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
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,t1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,n1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,i1=`#define PI 3.141592653589793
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
} // validated`,s1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,r1=`vec3 transformedNormal = objectNormal;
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
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h1="gl_FragColor = linearToOutputTexel( gl_FragColor );",u1=`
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
}`,f1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g1=`#ifdef USE_ENVMAP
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
#endif`,v1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M1=`#ifdef USE_GRADIENTMAP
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
}`,b1=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,S1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T1=`uniform bool receiveShadow;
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
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,R1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L1=`PhysicalMaterial material;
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
#endif`,z1=`struct PhysicalMaterial {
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
}`,U1=`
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
#endif`,D1=`#if defined( RE_IndirectDiffuse )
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
#endif`,N1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,H1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,k1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W1=`#if defined( USE_POINTS_UV )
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
#endif`,q1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y1=`#ifdef USE_MORPHNORMALS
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
#endif`,$1=`#ifdef USE_MORPHTARGETS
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
#endif`,Z1=`#ifdef USE_MORPHTARGETS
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
#endif`,J1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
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
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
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
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,Mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,Hx=`#if DEPTH_PACKING == 3200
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
}`,kx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,$x=`#define LAMBERT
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define MATCAP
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
}`,Kx=`#define MATCAP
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
}`,Qx=`#define NORMAL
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
}`,t_=`#define NORMAL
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
}`,e_=`#define PHONG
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
}`,n_=`#define PHONG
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
}`,i_=`#define STANDARD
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
}`,s_=`#define STANDARD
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
}`,r_=`#define TOON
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
}`,a_=`#define TOON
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
}`,o_=`uniform float size;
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
}`,l_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,h_=`uniform vec3 color;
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
}`,u_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Uv,alphahash_pars_fragment:Dv,alphamap_fragment:Nv,alphamap_pars_fragment:Fv,alphatest_fragment:Ov,alphatest_pars_fragment:Bv,aomap_fragment:Hv,aomap_pars_fragment:kv,batching_pars_vertex:Vv,batching_vertex:Gv,begin_vertex:Wv,beginnormal_vertex:qv,bsdfs:Xv,iridescence_fragment:jv,bumpmap_pars_fragment:Yv,clipping_planes_fragment:$v,clipping_planes_pars_fragment:Zv,clipping_planes_pars_vertex:Jv,clipping_planes_vertex:Kv,color_fragment:Qv,color_pars_fragment:t1,color_pars_vertex:e1,color_vertex:n1,common:i1,cube_uv_reflection_fragment:s1,defaultnormal_vertex:r1,displacementmap_pars_vertex:a1,displacementmap_vertex:o1,emissivemap_fragment:l1,emissivemap_pars_fragment:c1,colorspace_fragment:h1,colorspace_pars_fragment:u1,envmap_fragment:f1,envmap_common_pars_fragment:d1,envmap_pars_fragment:p1,envmap_pars_vertex:m1,envmap_physical_pars_fragment:A1,envmap_vertex:g1,fog_vertex:v1,fog_pars_vertex:x1,fog_fragment:_1,fog_pars_fragment:y1,gradientmap_pars_fragment:M1,lightmap_fragment:b1,lightmap_pars_fragment:S1,lights_lambert_fragment:E1,lights_lambert_pars_fragment:w1,lights_pars_begin:T1,lights_toon_fragment:R1,lights_toon_pars_fragment:C1,lights_phong_fragment:P1,lights_phong_pars_fragment:I1,lights_physical_fragment:L1,lights_physical_pars_fragment:z1,lights_fragment_begin:U1,lights_fragment_maps:D1,lights_fragment_end:N1,logdepthbuf_fragment:F1,logdepthbuf_pars_fragment:O1,logdepthbuf_pars_vertex:B1,logdepthbuf_vertex:H1,map_fragment:k1,map_pars_fragment:V1,map_particle_fragment:G1,map_particle_pars_fragment:W1,metalnessmap_fragment:q1,metalnessmap_pars_fragment:X1,morphcolor_vertex:j1,morphnormal_vertex:Y1,morphtarget_pars_vertex:$1,morphtarget_vertex:Z1,normal_fragment_begin:J1,normal_fragment_maps:K1,normal_pars_fragment:Q1,normal_pars_vertex:tx,normal_vertex:ex,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:rx,iridescence_pars_fragment:ax,opaque_fragment:ox,packing:lx,premultiplied_alpha_fragment:cx,project_vertex:hx,dithering_fragment:ux,dithering_pars_fragment:fx,roughnessmap_fragment:dx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:vx,shadowmask_pars_fragment:xx,skinbase_vertex:_x,skinning_pars_vertex:yx,skinning_vertex:Mx,skinnormal_vertex:bx,specularmap_fragment:Sx,specularmap_pars_fragment:Ex,tonemapping_fragment:wx,tonemapping_pars_fragment:Tx,transmission_fragment:Ax,transmission_pars_fragment:Rx,uv_pars_fragment:Cx,uv_pars_vertex:Px,uv_vertex:Ix,worldpos_vertex:Lx,background_vert:zx,background_frag:Ux,backgroundCube_vert:Dx,backgroundCube_frag:Nx,cube_vert:Fx,cube_frag:Ox,depth_vert:Bx,depth_frag:Hx,distanceRGBA_vert:kx,distanceRGBA_frag:Vx,equirect_vert:Gx,equirect_frag:Wx,linedashed_vert:qx,linedashed_frag:Xx,meshbasic_vert:jx,meshbasic_frag:Yx,meshlambert_vert:$x,meshlambert_frag:Zx,meshmatcap_vert:Jx,meshmatcap_frag:Kx,meshnormal_vert:Qx,meshnormal_frag:t_,meshphong_vert:e_,meshphong_frag:n_,meshphysical_vert:i_,meshphysical_frag:s_,meshtoon_vert:r_,meshtoon_frag:a_,points_vert:o_,points_frag:l_,shadow_vert:c_,shadow_frag:h_,sprite_vert:u_,sprite_frag:f_},mt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Gn={basic:{uniforms:rn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:rn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new xt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:rn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:rn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:rn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new xt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:rn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:rn([mt.points,mt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:rn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:rn([mt.common,mt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:rn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:rn([mt.sprite,mt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:rn([mt.common,mt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:rn([mt.lights,mt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Gn.physical={uniforms:rn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var vo={r:0,b:0,g:0};function d_(i,t,e,n,s,r,a){let o=new xt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(g,p){let _=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?v(o,l):x&&x.isColor&&(v(x,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===ul)?(h===void 0&&(h=new At(new an(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:ar(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ce.getTransfer(x.colorSpace)!==ve,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new At(new Me(2,2),new we({name:"BackgroundMaterial",uniforms:ar(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ce.getTransfer(x.colorSpace)!==ve,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function v(g,p){g.getRGB(vo,wp(i)),n.buffers.color.setClear(vo.r,vo.g,vo.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),l=p,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,v(o,l)},render:m}}function p_(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=g(null),c=l,h=!1;function u(C,U,B,J,Z){let $=!1;if(a){let et=v(J,B,U);c!==et&&(c=et,d(c.object)),$=p(C,J,B,Z),$&&_(C,J,B,Z)}else{let et=U.wireframe===!0;(c.geometry!==J.id||c.program!==B.id||c.wireframe!==et)&&(c.geometry=J.id,c.program=B.id,c.wireframe=et,$=!0)}Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,D(C,U,B,J),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(C){return n.isWebGL2?i.bindVertexArray(C):r.bindVertexArrayOES(C)}function m(C){return n.isWebGL2?i.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function v(C,U,B){let J=B.wireframe===!0,Z=o[C.id];Z===void 0&&(Z={},o[C.id]=Z);let $=Z[U.id];$===void 0&&($={},Z[U.id]=$);let et=$[J];return et===void 0&&(et=g(f()),$[J]=et),et}function g(C){let U=[],B=[],J=[];for(let Z=0;Z<s;Z++)U[Z]=0,B[Z]=0,J[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:J,object:C,attributes:{},index:null}}function p(C,U,B,J){let Z=c.attributes,$=U.attributes,et=0,st=B.getAttributes();for(let gt in st)if(st[gt].location>=0){let O=Z[gt],L=$[gt];if(L===void 0&&(gt==="instanceMatrix"&&C.instanceMatrix&&(L=C.instanceMatrix),gt==="instanceColor"&&C.instanceColor&&(L=C.instanceColor)),O===void 0||O.attribute!==L||L&&O.data!==L.data)return!0;et++}return c.attributesNum!==et||c.index!==J}function _(C,U,B,J){let Z={},$=U.attributes,et=0,st=B.getAttributes();for(let gt in st)if(st[gt].location>=0){let O=$[gt];O===void 0&&(gt==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),gt==="instanceColor"&&C.instanceColor&&(O=C.instanceColor));let L={};L.attribute=O,O&&O.data&&(L.data=O.data),Z[gt]=L,et++}c.attributes=Z,c.attributesNum=et,c.index=J}function x(){let C=c.newAttributes;for(let U=0,B=C.length;U<B;U++)C[U]=0}function M(C){P(C,0)}function P(C,U){let B=c.newAttributes,J=c.enabledAttributes,Z=c.attributeDivisors;B[C]=1,J[C]===0&&(i.enableVertexAttribArray(C),J[C]=1),Z[C]!==U&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,U),Z[C]=U)}function E(){let C=c.newAttributes,U=c.enabledAttributes;for(let B=0,J=U.length;B<J;B++)U[B]!==C[B]&&(i.disableVertexAttribArray(B),U[B]=0)}function T(C,U,B,J,Z,$,et){et===!0?i.vertexAttribIPointer(C,U,B,Z,$):i.vertexAttribPointer(C,U,B,J,Z,$)}function D(C,U,B,J){if(n.isWebGL2===!1&&(C.isInstancedMesh||J.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let Z=J.attributes,$=B.getAttributes(),et=U.defaultAttributeValues;for(let st in $){let gt=$[st];if(gt.location>=0){let j=Z[st];if(j===void 0&&(st==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),st==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let O=j.normalized,L=j.itemSize,V=e.get(j);if(V===void 0)continue;let K=V.buffer,ft=V.type,bt=V.bytesPerElement,dt=n.isWebGL2===!0&&(ft===i.INT||ft===i.UNSIGNED_INT||j.gpuType===dp);if(j.isInterleavedBufferAttribute){let It=j.data,z=It.stride,ht=j.offset;if(It.isInstancedInterleavedBuffer){for(let Q=0;Q<gt.locationSize;Q++)P(gt.location+Q,It.meshPerAttribute);C.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let Q=0;Q<gt.locationSize;Q++)M(gt.location+Q);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Q=0;Q<gt.locationSize;Q++)T(gt.location+Q,L/gt.locationSize,ft,O,z*bt,(ht+L/gt.locationSize*Q)*bt,dt)}else{if(j.isInstancedBufferAttribute){for(let It=0;It<gt.locationSize;It++)P(gt.location+It,j.meshPerAttribute);C.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let It=0;It<gt.locationSize;It++)M(gt.location+It);i.bindBuffer(i.ARRAY_BUFFER,K);for(let It=0;It<gt.locationSize;It++)T(gt.location+It,L/gt.locationSize,ft,O,L*bt,L/gt.locationSize*It*bt,dt)}}else if(et!==void 0){let O=et[st];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(gt.location,O);break;case 3:i.vertexAttrib3fv(gt.location,O);break;case 4:i.vertexAttrib4fv(gt.location,O);break;default:i.vertexAttrib1fv(gt.location,O)}}}}E()}function b(){X();for(let C in o){let U=o[C];for(let B in U){let J=U[B];for(let Z in J)m(J[Z].object),delete J[Z];delete U[B]}delete o[C]}}function w(C){if(o[C.id]===void 0)return;let U=o[C.id];for(let B in U){let J=U[B];for(let Z in J)m(J[Z].object),delete J[Z];delete U[B]}delete o[C.id]}function F(C){for(let U in o){let B=o[U];if(B[C.id]===void 0)continue;let J=B[C.id];for(let Z in J)m(J[Z].object),delete J[Z];delete B[C.id]}}function X(){it(),h=!0,c!==l&&(c=l,d(c.object))}function it(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:X,resetDefaultState:it,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:F,initAttributes:x,enableAttribute:M,disableUnusedAttributes:E}}function m_(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,m;if(s)d=i,m="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<f;m++)this.render(h[m],u[m]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=u[v];e.update(m,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function g_(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,M=a||t.has("OES_texture_float"),P=x&&M,E=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:P,maxSamples:E}}function v_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new zn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,x=_*4,M=p.clippingState||null;l.value=M,M=h(m,f,x,d);for(let P=0;P!==x;++P)M[P]=e[P];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,M=d;x!==v;++x,M+=4)a.copy(u[x]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function x_(i){let t=new WeakMap;function e(a,o){return o===eh?a.mapping=er:o===nh&&(a.mapping=nr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===eh||o===nh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new uh(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qo=class extends or{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$s=4,Sd=[.125,.215,.35,.446,.526,.582],ns=20,Hc=new qo,Ed=new xt,kc=null,Vc=0,Gc=0,ts=(1+Math.sqrt(5))/2,Gs=1/ts,wd=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,ts,Gs),new I(0,ts,-Gs),new I(Gs,0,ts),new I(-Gs,0,ts),new I(ts,Gs,0),new I(-ts,Gs,0)],os=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){kc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kc,Vc,Gc),t.scissorTest=!1,xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:Li,format:yn,colorSpace:mi,depthBuffer:!1},s=Td(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Td(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=__(r)),this._blurMaterial=y_(r,t,e)}return s}_compileMaterial(t){let e=new At(this._lodPlanes[0],t);this._renderer.compile(e,Hc)}_sceneToCubeUV(t,e,n,s){let o=new ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ed),h.toneMapping=Pi,h.autoClear=!1;let d=new xe({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),m=new At(new an,d),v=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(Ed),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let x=this._cubeSize;xo(s,_*x,p>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===er||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ad());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new At(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;xo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Hc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=wd[(s-1)%wd.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new At(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ns-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):ns;g>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ns}`);let p=[],_=0;for(let T=0;T<ns;++T){let D=T/v,b=Math.exp(-D*D/2);p.push(b),T===0?_+=b:T<g&&(_+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;let M=this._sizeLods[s],P=3*M*(s>x-$s?s-x+$s:0),E=4*(this._cubeSize-M);xo(e,P,E,3*M,2*M),l.setRenderTarget(e),l.render(u,Hc)}};function __(i){let t=[],e=[],n=[],s=i,r=i-$s+1+Sd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-$s?l=Sd[a-i+$s-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*d),x=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let E=0;E<d;E++){let T=E%3*2/3-1,D=E>2?0:-1,b=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];_.set(b,v*m*E),x.set(f,g*m*E);let w=[E,E,E,E,E,E];M.set(w,p*m*E)}let P=new ie;P.setAttribute("position",new qt(_,v)),P.setAttribute("uv",new qt(x,g)),P.setAttribute("faceIndex",new qt(M,p)),t.push(P),s>$s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Td(i,t,e){let n=new bn(i,t,e);return n.texture.mapping=ul,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function y_(i,t,e){let n=new Float32Array(ns),s=new I(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ad(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Rd(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Jh(){return`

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
	`}function M_(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===eh||l===nh,h=l===er||l===nr;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new os(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new os(i));let f=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function b_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function S_(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let x=0,M=_.length;x<M;x+=3){let P=_[x+0],E=_[x+1],T=_[x+2];f.push(P,E,E,T,T,P)}}else if(m!==void 0){let _=m.array;v=m.version;for(let x=0,M=_.length/3-1;x<M;x+=3){let P=x+0,E=x+1,T=x+2;f.push(P,E,E,T,T,P)}}else return;let g=new(Sp(f)?Go:Vo)(f,1);g.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function E_(i,t,e,n){let s=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function h(d,m){i.drawElements(r,m,o,d*l),e.update(m,r,1)}function u(d,m,v){if(v===0)return;let g,p;if(s)g=i,p="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,m,o,d*l,v),e.update(m,r,v)}function f(d,m,v){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<v;p++)this.render(d[p]/l,m[p]);else{g.multiDrawElementsWEBGL(r,m,0,o,d,0,v);let p=0;for(let _=0;_<v;_++)p+=m[_];e.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function w_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function T_(i,t){return i[0]-t[0]}function A_(i,t){return Math.abs(t[1])-Math.abs(i[1])}function R_(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new le,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=d!==void 0?d.length:0,v=r.get(h);if(v===void 0||v.count!==m){let C=function(){X.dispose(),r.delete(h),h.removeEventListener("dispose",C)};v!==void 0&&v.texture.dispose();let _=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],E=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],D=0;_===!0&&(D=1),x===!0&&(D=2),M===!0&&(D=3);let b=h.attributes.position.count*D,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let F=new Float32Array(b*w*4*m),X=new ko(F,b,w,m);X.type=hi,X.needsUpdate=!0;let it=D*4;for(let U=0;U<m;U++){let B=P[U],J=E[U],Z=T[U],$=b*w*4*U;for(let et=0;et<B.count;et++){let st=et*it;_===!0&&(a.fromBufferAttribute(B,et),F[$+st+0]=a.x,F[$+st+1]=a.y,F[$+st+2]=a.z,F[$+st+3]=0),x===!0&&(a.fromBufferAttribute(J,et),F[$+st+4]=a.x,F[$+st+5]=a.y,F[$+st+6]=a.z,F[$+st+7]=0),M===!0&&(a.fromBufferAttribute(Z,et),F[$+st+8]=a.x,F[$+st+9]=a.y,F[$+st+10]=a.z,F[$+st+11]=Z.itemSize===4?a.w:1)}}v={count:m,texture:X,size:new rt(b,w)},r.set(h,v),h.addEventListener("dispose",C)}let g=0;for(let _=0;_<f.length;_++)g+=f[_];let p=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let d=f===void 0?0:f.length,m=n[h.id];if(m===void 0||m.length!==d){m=[];for(let x=0;x<d;x++)m[x]=[x,0];n[h.id]=m}for(let x=0;x<d;x++){let M=m[x];M[0]=x,M[1]=f[x]}m.sort(A_);for(let x=0;x<8;x++)x<d&&m[x][1]?(o[x][0]=m[x][0],o[x][1]=m[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(T_);let v=h.morphAttributes.position,g=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let M=o[x],P=M[0],E=M[1];P!==Number.MAX_SAFE_INTEGER&&E?(v&&h.getAttribute("morphTarget"+x)!==v[P]&&h.setAttribute("morphTarget"+x,v[P]),g&&h.getAttribute("morphNormal"+x)!==g[P]&&h.setAttribute("morphNormal"+x,g[P]),s[x]=E,p+=E):(v&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),g&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let _=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function C_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Xo=class extends Je{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:rs,h!==rs&&h!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===rs&&(n=Ri),n===void 0&&h===ir&&(n=ss),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ze,this.minFilter=l!==void 0?l:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ap=new Je,Rp=new Xo(1,1);Rp.compareFunction=bp;var Cp=new ko,Pp=new ch,Ip=new Wo,Cd=[],Pd=[],Id=new Float32Array(16),Ld=new Float32Array(9),zd=new Float32Array(4);function mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cd[s];if(r===void 0&&(r=new Float32Array(s),Cd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dl(i,t){let e=Pd[t];e===void 0&&(e=new Int32Array(t),Pd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function U_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;zd.set(n),i.uniformMatrix2fv(this.addr,!1,zd),Be(e,n)}}function D_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Ld.set(n),i.uniformMatrix3fv(this.addr,!1,Ld),Be(e,n)}}function N_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Id.set(n),i.uniformMatrix4fv(this.addr,!1,Id),Be(e,n)}}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function k_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Rp:Ap;e.setTexture2D(t||r,s)}function X_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pp,s)}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ip,s)}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cp,s)}function $_(i){switch(i){case 5126:return P_;case 35664:return I_;case 35665:return L_;case 35666:return z_;case 35674:return U_;case 35675:return D_;case 35676:return N_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return B_;case 35669:case 35673:return H_;case 5125:return k_;case 36294:return V_;case 36295:return G_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return Y_}}function Z_(i,t){i.uniform1fv(this.addr,t)}function J_(i,t){let e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function K_(i,t){let e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function Q_(i,t){let e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function ty(i,t){let e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ey(i,t){let e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ny(i,t){let e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function iy(i,t){i.uniform1iv(this.addr,t)}function sy(i,t){i.uniform2iv(this.addr,t)}function ry(i,t){i.uniform3iv(this.addr,t)}function ay(i,t){i.uniform4iv(this.addr,t)}function oy(i,t){i.uniform1uiv(this.addr,t)}function ly(i,t){i.uniform2uiv(this.addr,t)}function cy(i,t){i.uniform3uiv(this.addr,t)}function hy(i,t){i.uniform4uiv(this.addr,t)}function uy(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ap,r[a])}function fy(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Pp,r[a])}function dy(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ip,r[a])}function py(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cp,r[a])}function my(i){switch(i){case 5126:return Z_;case 35664:return J_;case 35665:return K_;case 35666:return Q_;case 35674:return ty;case 35675:return ey;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return ay;case 5125:return oy;case 36294:return ly;case 36295:return cy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}var fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$_(e.type)}},dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=my(e.type)}},ph=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function Ud(i,t){i.seq.push(t),i.map[t.id]=t}function gy(i,t,e){let n=i.name,s=n.length;for(Wc.lastIndex=0;;){let r=Wc.exec(n),a=Wc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ud(e,c===void 0?new fh(o,i,t):new dh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ph(o),Ud(e,u)),e=u}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);gy(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Dd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vy=37297,xy=0;function _y(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function yy(i){let t=ce.getPrimaries(ce.workingColorSpace),e=ce.getPrimaries(i),n;switch(t===e?n="":t===Do&&e===Uo?n="LinearDisplayP3ToLinearSRGB":t===Uo&&e===Do&&(n="LinearSRGBToLinearDisplayP3"),i){case mi:case fl:return[n,"LinearTransferOETF"];case ne:case Zh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Nd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+_y(i.getShaderSource(t),a)}else return s}function My(i,t){let e=yy(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function by(i,t){let e;switch(t){case Hg:e="Linear";break;case kg:e="Reinhard";break;case Vg:e="OptimizedCineon";break;case Yh:e="ACESFilmic";break;case Wg:e="AgX";break;case Gg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Sy(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zs).join(`
`)}function Ey(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Zs).join(`
`)}function wy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ty(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zs(i){return i!==""}function Fd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Od(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(i){return i.replace(Ay,Cy)}var Ry=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Cy(i,t){let e=kt[t];if(e===void 0){let n=Ry.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return mh(e)}var Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(i){return i.replace(Py,Iy)}function Iy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hd(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ly(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===jh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function zy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case ul:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Uy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case nr:t="ENVMAP_MODE_REFRACTION";break}return t}function Dy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case up:t="ENVMAP_BLENDING_MULTIPLY";break;case Og:t="ENVMAP_BLENDING_MIX";break;case Bg:t="ENVMAP_BLENDING_ADD";break}return t}function Ny(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Fy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ly(e),c=zy(e),h=Uy(e),u=Dy(e),f=Ny(e),d=e.isWebGL2?"":Sy(e),m=Ey(e),v=wy(r),g=s.createProgram(),p,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Zs).join(`
`),p.length>0&&(p+=`
`),_=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Zs).join(`
`),_.length>0&&(_+=`
`)):(p=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),_=[d,Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?kt.tonemapping_pars_fragment:"",e.toneMapping!==Pi?by("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,My("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),a=mh(a),a=Fd(a,e),a=Od(a,e),o=mh(o),o=Fd(o,e),o=Od(o,e),a=Bd(a),o=Bd(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===No?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===No?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=x+p+a,P=x+_+o,E=Dd(s,s.VERTEX_SHADER,M),T=Dd(s,s.FRAGMENT_SHADER,P);s.attachShader(g,E),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function D(X){if(i.debug.checkShaderErrors){let it=s.getProgramInfoLog(g).trim(),C=s.getShaderInfoLog(E).trim(),U=s.getShaderInfoLog(T).trim(),B=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,T);else{let Z=Nd(s,E,"vertex"),$=Nd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+it+`
`+Z+`
`+$)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(C===""||U==="")&&(J=!1);J&&(X.diagnostics={runnable:B,programLog:it,vertexShader:{log:C,prefix:p},fragmentShader:{log:U,prefix:_}})}s.deleteShader(E),s.deleteShader(T),b=new tr(s,g),w=Ty(s,g)}let b;this.getUniforms=function(){return b===void 0&&D(this),b};let w;this.getAttributes=function(){return w===void 0&&D(this),w};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,vy)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=T,this}var Oy=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vh(t),e.set(t,n)),n}},vh=class{constructor(t){this.id=Oy++,this.code=t,this.usedTimes=0}};function By(i,t,e,n,s,r,a){let o=new Kr,l=new gh,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return b===0?"uv":`uv${b}`}function g(b,w,F,X,it){let C=X.fog,U=it.geometry,B=b.isMeshStandardMaterial?X.environment:null,J=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),Z=J&&J.mapping===ul?J.image.height:null,$=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let et=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,st=et!==void 0?et.length:0,gt=0;U.morphAttributes.position!==void 0&&(gt=1),U.morphAttributes.normal!==void 0&&(gt=2),U.morphAttributes.color!==void 0&&(gt=3);let j,O,L,V;if($){let en=Gn[$];j=en.vertexShader,O=en.fragmentShader}else j=b.vertexShader,O=b.fragmentShader,l.update(b),L=l.getVertexShaderID(b),V=l.getFragmentShaderID(b);let K=i.getRenderTarget(),ft=it.isInstancedMesh===!0,bt=it.isBatchedMesh===!0,dt=!!b.map,It=!!b.matcap,z=!!J,ht=!!b.aoMap,Q=!!b.lightMap,ut=!!b.bumpMap,tt=!!b.normalMap,Pt=!!b.displacementMap,St=!!b.emissiveMap,A=!!b.metalnessMap,S=!!b.roughnessMap,H=b.anisotropy>0,at=b.clearcoat>0,ot=b.iridescence>0,nt=b.sheen>0,_t=b.transmission>0,vt=H&&!!b.anisotropyMap,wt=at&&!!b.clearcoatMap,Lt=at&&!!b.clearcoatNormalMap,Bt=at&&!!b.clearcoatRoughnessMap,lt=ot&&!!b.iridescenceMap,se=ot&&!!b.iridescenceThicknessMap,ee=nt&&!!b.sheenColorMap,Gt=nt&&!!b.sheenRoughnessMap,Ut=!!b.specularMap,Rt=!!b.specularColorMap,Zt=!!b.specularIntensityMap,oe=_t&&!!b.transmissionMap,Te=_t&&!!b.thicknessMap,Kt=!!b.gradientMap,pt=!!b.alphaMap,N=b.alphaTest>0,yt=!!b.alphaHash,Mt=!!b.extensions,Ot=!!U.attributes.uv1,Dt=!!U.attributes.uv2,fe=!!U.attributes.uv3,de=Pi;return b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(de=i.toneMapping),{isWebGL2:h,shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:j,fragmentShader:O,defines:b.defines,customVertexShaderID:L,customFragmentShaderID:V,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:bt,instancing:ft,instancingColor:ft&&it.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:mi,map:dt,matcap:It,envMap:z,envMapMode:z&&J.mapping,envMapCubeUVHeight:Z,aoMap:ht,lightMap:Q,bumpMap:ut,normalMap:tt,displacementMap:f&&Pt,emissiveMap:St,normalMapObjectSpace:tt&&b.normalMapType===iv,normalMapTangentSpace:tt&&b.normalMapType===Mp,metalnessMap:A,roughnessMap:S,anisotropy:H,anisotropyMap:vt,clearcoat:at,clearcoatMap:wt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Bt,iridescence:ot,iridescenceMap:lt,iridescenceThicknessMap:se,sheen:nt,sheenColorMap:ee,sheenRoughnessMap:Gt,specularMap:Ut,specularColorMap:Rt,specularIntensityMap:Zt,transmission:_t,transmissionMap:oe,thicknessMap:Te,gradientMap:Kt,opaque:b.transparent===!1&&b.blending===Ks,alphaMap:pt,alphaTest:N,alphaHash:yt,combine:b.combine,mapUv:dt&&v(b.map.channel),aoMapUv:ht&&v(b.aoMap.channel),lightMapUv:Q&&v(b.lightMap.channel),bumpMapUv:ut&&v(b.bumpMap.channel),normalMapUv:tt&&v(b.normalMap.channel),displacementMapUv:Pt&&v(b.displacementMap.channel),emissiveMapUv:St&&v(b.emissiveMap.channel),metalnessMapUv:A&&v(b.metalnessMap.channel),roughnessMapUv:S&&v(b.roughnessMap.channel),anisotropyMapUv:vt&&v(b.anisotropyMap.channel),clearcoatMapUv:wt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:se&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&v(b.sheenRoughnessMap.channel),specularMapUv:Ut&&v(b.specularMap.channel),specularColorMapUv:Rt&&v(b.specularColorMap.channel),specularIntensityMapUv:Zt&&v(b.specularIntensityMap.channel),transmissionMapUv:oe&&v(b.transmissionMap.channel),thicknessMapUv:Te&&v(b.thicknessMap.channel),alphaMapUv:pt&&v(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(tt||H),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:Ot,vertexUv2s:Dt,vertexUv3s:fe,pointsUvs:it.isPoints===!0&&!!U.attributes.uv&&(dt||pt),fog:!!C,useFog:b.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:it.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:gt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,useLegacyLights:i._useLegacyLights,decodeVideoTexture:dt&&b.map.isVideoTexture===!0&&ce.getTransfer(b.map.colorSpace)===ve,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Re,flipSided:b.side===Fe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:Mt&&b.extensions.derivatives===!0,extensionFragDepth:Mt&&b.extensions.fragDepth===!0,extensionDrawBuffers:Mt&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:Mt&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Mt&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let F in b.defines)w.push(F),w.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(_(w,b),x(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function _(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function x(b,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function M(b){let w=m[b.type],F;if(w){let X=Gn[w];F=Rv.clone(X.uniforms)}else F=b.uniforms;return F}function P(b,w){let F;for(let X=0,it=c.length;X<it;X++){let C=c[X];if(C.cacheKey===w){F=C,++F.usedTimes;break}}return F===void 0&&(F=new Fy(i,w,b,r),c.push(F)),F}function E(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),b.destroy()}}function T(b){l.remove(b)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:P,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:D}}function Hy(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function ky(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function kd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,m,v,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),t++,p}function o(u,f,d,m,v,g){let p=a(u,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,v,g){let p=a(u,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||ky),n.length>1&&n.sort(f||kd),s.length>1&&s.sort(f||kd)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Vy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Vd,i.set(n,[a])):s>=r.length?(a=new Vd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new xt};break;case"SpotLight":e={position:new I,direction:new I,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Wy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var qy=0;function Xy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jy(i,t){let e=new Gy,n=Wy(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new Wt,o=new Wt;function l(h,u){let f=0,d=0,m=0;for(let X=0;X<9;X++)s.probe[X].set(0,0,0);let v=0,g=0,p=0,_=0,x=0,M=0,P=0,E=0,T=0,D=0,b=0;h.sort(Xy);let w=u===!0?Math.PI:1;for(let X=0,it=h.length;X<it;X++){let C=h[X],U=C.color,B=C.intensity,J=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=U.r*B*w,d+=U.g*B*w,m+=U.b*B*w;else if(C.isLightProbe){for(let $=0;$<9;$++)s.probe[$].addScaledVector(C.sh.coefficients[$],B);b++}else if(C.isDirectionalLight){let $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity*w),C.castShadow){let et=C.shadow,st=n.get(C);st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,s.directionalShadow[v]=st,s.directionalShadowMap[v]=Z,s.directionalShadowMatrix[v]=C.shadow.matrix,M++}s.directional[v]=$,v++}else if(C.isSpotLight){let $=e.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(U).multiplyScalar(B*w),$.distance=J,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,s.spot[p]=$;let et=C.shadow;if(C.map&&(s.spotLightMap[T]=C.map,T++,et.updateMatrices(C),C.castShadow&&D++),s.spotLightMatrix[p]=et.matrix,C.castShadow){let st=n.get(C);st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,s.spotShadow[p]=st,s.spotShadowMap[p]=Z,E++}p++}else if(C.isRectAreaLight){let $=e.get(C);$.color.copy(U).multiplyScalar(B),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),s.rectArea[_]=$,_++}else if(C.isPointLight){let $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity*w),$.distance=C.distance,$.decay=C.decay,C.castShadow){let et=C.shadow,st=n.get(C);st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,st.shadowCameraNear=et.camera.near,st.shadowCameraFar=et.camera.far,s.pointShadow[g]=st,s.pointShadowMap[g]=Z,s.pointShadowMatrix[g]=C.shadow.matrix,P++}s.point[g]=$,g++}else if(C.isHemisphereLight){let $=e.get(C);$.skyColor.copy(C.color).multiplyScalar(B*w),$.groundColor.copy(C.groundColor).multiplyScalar(B*w),s.hemi[x]=$,x++}}_>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=m;let F=s.hash;(F.directionalLength!==v||F.pointLength!==g||F.spotLength!==p||F.rectAreaLength!==_||F.hemiLength!==x||F.numDirectionalShadows!==M||F.numPointShadows!==P||F.numSpotShadows!==E||F.numSpotMaps!==T||F.numLightProbes!==b)&&(s.directional.length=v,s.spot.length=p,s.rectArea.length=_,s.point.length=g,s.hemi.length=x,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=E+T-D,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=b,F.directionalLength=v,F.pointLength=g,F.spotLength=p,F.rectAreaLength=_,F.hemiLength=x,F.numDirectionalShadows=M,F.numPointShadows=P,F.numSpotShadows=E,F.numSpotMaps=T,F.numLightProbes=b,s.version=qy++)}function c(h,u){let f=0,d=0,m=0,v=0,g=0,p=u.matrixWorldInverse;for(let _=0,x=h.length;_<x;_++){let M=h[_];if(M.isDirectionalLight){let P=s.directional[f];P.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),f++}else if(M.isSpotLight){let P=s.spot[m];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let P=s.rectArea[v];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),o.identity(),a.copy(M.matrixWorld),a.premultiply(p),o.extractRotation(a),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let P=s.point[d];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let P=s.hemi[g];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(p),g++}}}return{setup:l,setupView:c,state:s}}function Gd(i,t){let e=new jy(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Yy(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Gd(i,t),e.set(r,[l])):a>=o.length?(l=new Gd(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var xh=class extends Nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ev,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_h=class extends Nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zy=`uniform sampler2D shadow_pass;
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
}`;function Jy(i,t,e){let n=new Qr,s=new rt,r=new rt,a=new le,o=new xh({depthPacking:nv}),l=new _h,c={},h=e.maxTextureSize,u={[Ii]:Fe,[Fe]:Ii,[Re]:Re},f=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:$y,fragmentShader:Zy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ie;m.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new At(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hp;let p=this.type;this.render=function(E,T,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),w=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Ci),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let it=p!==li&&this.type===li,C=p===li&&this.type!==li;for(let U=0,B=E.length;U<B;U++){let J=E[U],Z=J.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let $=Z.getFrameExtents();if(s.multiply($),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,Z.mapSize.y=r.y)),Z.map===null||it===!0||C===!0){let st=this.type!==li?{minFilter:Ze,magFilter:Ze}:{};Z.map!==null&&Z.map.dispose(),Z.map=new bn(s.x,s.y,st),Z.map.texture.name=J.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let et=Z.getViewportCount();for(let st=0;st<et;st++){let gt=Z.getViewport(st);a.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),X.viewport(a),Z.updateMatrices(J,st),n=Z.getFrustum(),M(T,D,Z.camera,J,this.type)}Z.isPointLightShadow!==!0&&this.type===li&&_(Z,D),Z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,w,F)};function _(E,T){let D=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new bn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,D,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,D,d,v,null)}function x(E,T,D,b){let w=null,F=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)w=F;else if(w=D.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let X=w.uuid,it=T.uuid,C=c[X];C===void 0&&(C={},c[X]=C);let U=C[it];U===void 0&&(U=w.clone(),C[it]=U,T.addEventListener("dispose",P)),w=U}if(w.visible=T.visible,w.wireframe=T.wireframe,b===li?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,D.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let X=i.properties.get(w);X.light=D}return w}function M(E,T,D,b,w){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===li)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let it=t.update(E),C=E.material;if(Array.isArray(C)){let U=it.groups;for(let B=0,J=U.length;B<J;B++){let Z=U[B],$=C[Z.materialIndex];if($&&$.visible){let et=x(E,$,b,w);E.onBeforeShadow(i,E,T,D,it,et,Z),i.renderBufferDirect(D,null,it,et,E,Z),E.onAfterShadow(i,E,T,D,it,et,Z)}}}else if(C.visible){let U=x(E,C,b,w);E.onBeforeShadow(i,E,T,D,it,U,null),i.renderBufferDirect(D,null,it,U,E,null),E.onAfterShadow(i,E,T,D,it,U,null)}}let X=E.children;for(let it=0,C=X.length;it<C;it++)M(X[it],T,D,b,w)}function P(E){E.target.removeEventListener("dispose",P);for(let D in c){let b=c[D],w=E.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function Ky(i,t,e){let n=e.isWebGL2;function s(){let N=!1,yt=new le,Mt=null,Ot=new le(0,0,0,0);return{setMask:function(Dt){Mt!==Dt&&!N&&(i.colorMask(Dt,Dt,Dt,Dt),Mt=Dt)},setLocked:function(Dt){N=Dt},setClear:function(Dt,fe,de,Ve,en){en===!0&&(Dt*=Ve,fe*=Ve,de*=Ve),yt.set(Dt,fe,de,Ve),Ot.equals(yt)===!1&&(i.clearColor(Dt,fe,de,Ve),Ot.copy(yt))},reset:function(){N=!1,Mt=null,Ot.set(-1,0,0,0)}}}function r(){let N=!1,yt=null,Mt=null,Ot=null;return{setTest:function(Dt){Dt?bt(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Dt){yt!==Dt&&!N&&(i.depthMask(Dt),yt=Dt)},setFunc:function(Dt){if(Mt!==Dt){switch(Dt){case Ig:i.depthFunc(i.NEVER);break;case Lg:i.depthFunc(i.ALWAYS);break;case zg:i.depthFunc(i.LESS);break;case Po:i.depthFunc(i.LEQUAL);break;case Ug:i.depthFunc(i.EQUAL);break;case Dg:i.depthFunc(i.GEQUAL);break;case Ng:i.depthFunc(i.GREATER);break;case Fg:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Dt}},setLocked:function(Dt){N=Dt},setClear:function(Dt){Ot!==Dt&&(i.clearDepth(Dt),Ot=Dt)},reset:function(){N=!1,yt=null,Mt=null,Ot=null}}}function a(){let N=!1,yt=null,Mt=null,Ot=null,Dt=null,fe=null,de=null,Ve=null,en=null;return{setTest:function(pe){N||(pe?bt(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(pe){yt!==pe&&!N&&(i.stencilMask(pe),yt=pe)},setFunc:function(pe,nn,Vn){(Mt!==pe||Ot!==nn||Dt!==Vn)&&(i.stencilFunc(pe,nn,Vn),Mt=pe,Ot=nn,Dt=Vn)},setOp:function(pe,nn,Vn){(fe!==pe||de!==nn||Ve!==Vn)&&(i.stencilOp(pe,nn,Vn),fe=pe,de=nn,Ve=Vn)},setLocked:function(pe){N=pe},setClear:function(pe){en!==pe&&(i.clearStencil(pe),en=pe)},reset:function(){N=!1,yt=null,Mt=null,Ot=null,Dt=null,fe=null,de=null,Ve=null,en=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,f={},d={},m=new WeakMap,v=[],g=null,p=!1,_=null,x=null,M=null,P=null,E=null,T=null,D=null,b=new xt(0,0,0),w=0,F=!1,X=null,it=null,C=null,U=null,B=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,$=0,et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(et)[1]),Z=$>=1):et.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),Z=$>=2);let st=null,gt={},j=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),L=new le().fromArray(j),V=new le().fromArray(O);function K(N,yt,Mt,Ot){let Dt=new Uint8Array(4),fe=i.createTexture();i.bindTexture(N,fe),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let de=0;de<Mt;de++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(yt,0,i.RGBA,1,1,Ot,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(yt+de,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return fe}let ft={};ft[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ft[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),bt(i.DEPTH_TEST),l.setFunc(Po),St(!1),A(Ef),bt(i.CULL_FACE),tt(Ci);function bt(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function dt(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function It(N,yt){return d[N]!==yt?(i.bindFramebuffer(N,yt),d[N]=yt,n&&(N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=yt),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=yt)),!0):!1}function z(N,yt){let Mt=v,Ot=!1;if(N)if(Mt=m.get(yt),Mt===void 0&&(Mt=[],m.set(yt,Mt)),N.isWebGLMultipleRenderTargets){let Dt=N.texture;if(Mt.length!==Dt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,de=Dt.length;fe<de;fe++)Mt[fe]=i.COLOR_ATTACHMENT0+fe;Mt.length=Dt.length,Ot=!0}}else Mt[0]!==i.COLOR_ATTACHMENT0&&(Mt[0]=i.COLOR_ATTACHMENT0,Ot=!0);else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Ot=!0);Ot&&(e.isWebGL2?i.drawBuffers(Mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Mt))}function ht(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let Q={[es]:i.FUNC_ADD,[gg]:i.FUNC_SUBTRACT,[vg]:i.FUNC_REVERSE_SUBTRACT};if(n)Q[Af]=i.MIN,Q[Rf]=i.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(Q[Af]=N.MIN_EXT,Q[Rf]=N.MAX_EXT)}let ut={[xg]:i.ZERO,[_g]:i.ONE,[yg]:i.SRC_COLOR,[Qc]:i.SRC_ALPHA,[Tg]:i.SRC_ALPHA_SATURATE,[Eg]:i.DST_COLOR,[bg]:i.DST_ALPHA,[Mg]:i.ONE_MINUS_SRC_COLOR,[th]:i.ONE_MINUS_SRC_ALPHA,[wg]:i.ONE_MINUS_DST_COLOR,[Sg]:i.ONE_MINUS_DST_ALPHA,[Ag]:i.CONSTANT_COLOR,[Rg]:i.ONE_MINUS_CONSTANT_COLOR,[Cg]:i.CONSTANT_ALPHA,[Pg]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(N,yt,Mt,Ot,Dt,fe,de,Ve,en,pe){if(N===Ci){p===!0&&(dt(i.BLEND),p=!1);return}if(p===!1&&(bt(i.BLEND),p=!0),N!==mg){if(N!==_||pe!==F){if((x!==es||E!==es)&&(i.blendEquation(i.FUNC_ADD),x=es,E=es),pe)switch(N){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFunc(i.ONE,i.ONE);break;case wf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,P=null,T=null,D=null,b.set(0,0,0),w=0,_=N,F=pe}return}Dt=Dt||yt,fe=fe||Mt,de=de||Ot,(yt!==x||Dt!==E)&&(i.blendEquationSeparate(Q[yt],Q[Dt]),x=yt,E=Dt),(Mt!==M||Ot!==P||fe!==T||de!==D)&&(i.blendFuncSeparate(ut[Mt],ut[Ot],ut[fe],ut[de]),M=Mt,P=Ot,T=fe,D=de),(Ve.equals(b)===!1||en!==w)&&(i.blendColor(Ve.r,Ve.g,Ve.b,en),b.copy(Ve),w=en),_=N,F=!1}function Pt(N,yt){N.side===Re?dt(i.CULL_FACE):bt(i.CULL_FACE);let Mt=N.side===Fe;yt&&(Mt=!Mt),St(Mt),N.blending===Ks&&N.transparent===!1?tt(Ci):tt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),o.setMask(N.colorWrite);let Ot=N.stencilWrite;c.setTest(Ot),Ot&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),H(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(N){X!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),X=N)}function A(N){N!==dg?(bt(i.CULL_FACE),N!==it&&(N===Ef?i.cullFace(i.BACK):N===pg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),it=N}function S(N){N!==C&&(Z&&i.lineWidth(N),C=N)}function H(N,yt,Mt){N?(bt(i.POLYGON_OFFSET_FILL),(U!==yt||B!==Mt)&&(i.polygonOffset(yt,Mt),U=yt,B=Mt)):dt(i.POLYGON_OFFSET_FILL)}function at(N){N?bt(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function ot(N){N===void 0&&(N=i.TEXTURE0+J-1),st!==N&&(i.activeTexture(N),st=N)}function nt(N,yt,Mt){Mt===void 0&&(st===null?Mt=i.TEXTURE0+J-1:Mt=st);let Ot=gt[Mt];Ot===void 0&&(Ot={type:void 0,texture:void 0},gt[Mt]=Ot),(Ot.type!==N||Ot.texture!==yt)&&(st!==Mt&&(i.activeTexture(Mt),st=Mt),i.bindTexture(N,yt||ft[N]),Ot.type=N,Ot.texture=yt)}function _t(){let N=gt[st];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function vt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Gt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Zt(N){L.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),L.copy(N))}function oe(N){V.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),V.copy(N))}function Te(N,yt){let Mt=u.get(yt);Mt===void 0&&(Mt=new WeakMap,u.set(yt,Mt));let Ot=Mt.get(N);Ot===void 0&&(Ot=i.getUniformBlockIndex(yt,N.name),Mt.set(N,Ot))}function Kt(N,yt){let Ot=u.get(yt).get(N);h.get(yt)!==Ot&&(i.uniformBlockBinding(yt,Ot,N.__bindingPointIndex),h.set(yt,Ot))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},st=null,gt={},d={},m=new WeakMap,v=[],g=null,p=!1,_=null,x=null,M=null,P=null,E=null,T=null,D=null,b=new xt(0,0,0),w=0,F=!1,X=null,it=null,C=null,U=null,B=null,L.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:bt,disable:dt,bindFramebuffer:It,drawBuffers:z,useProgram:ht,setBlending:tt,setMaterial:Pt,setFlipSided:St,setCullFace:A,setLineWidth:S,setPolygonOffset:H,setScissorTest:at,activeTexture:ot,bindTexture:nt,unbindTexture:_t,compressedTexImage2D:vt,compressedTexImage3D:wt,texImage2D:Ut,texImage3D:Rt,updateUBOMapping:Te,uniformBlockBinding:Kt,texStorage2D:ee,texStorage3D:Gt,texSubImage2D:Lt,texSubImage3D:Bt,compressedTexSubImage2D:lt,compressedTexSubImage3D:se,scissor:Zt,viewport:oe,reset:pt}}function Qy(i,t,e,n,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return d?new OffscreenCanvas(A,S):Oo("canvas")}function v(A,S,H,at){let ot=1;if((A.width>at||A.height>at)&&(ot=at/Math.max(A.width,A.height)),ot<1||S===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let nt=S?oh:Math.floor,_t=nt(ot*A.width),vt=nt(ot*A.height);u===void 0&&(u=m(_t,vt));let wt=H?m(_t,vt):u;return wt.width=_t,wt.height=vt,wt.getContext("2d").drawImage(A,0,0,_t,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+_t+"x"+vt+")."),wt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function g(A){return ad(A.width)&&ad(A.height)}function p(A){return o?!1:A.wrapS!==Un||A.wrapT!==Un||A.minFilter!==Ze&&A.minFilter!==qe}function _(A,S){return A.generateMipmaps&&S&&A.minFilter!==Ze&&A.minFilter!==qe}function x(A){i.generateMipmap(A)}function M(A,S,H,at,ot=!1){if(o===!1)return S;if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let nt=S;if(S===i.RED&&(H===i.FLOAT&&(nt=i.R32F),H===i.HALF_FLOAT&&(nt=i.R16F),H===i.UNSIGNED_BYTE&&(nt=i.R8)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(nt=i.R8UI),H===i.UNSIGNED_SHORT&&(nt=i.R16UI),H===i.UNSIGNED_INT&&(nt=i.R32UI),H===i.BYTE&&(nt=i.R8I),H===i.SHORT&&(nt=i.R16I),H===i.INT&&(nt=i.R32I)),S===i.RG&&(H===i.FLOAT&&(nt=i.RG32F),H===i.HALF_FLOAT&&(nt=i.RG16F),H===i.UNSIGNED_BYTE&&(nt=i.RG8)),S===i.RGBA){let _t=ot?zo:ce.getTransfer(at);H===i.FLOAT&&(nt=i.RGBA32F),H===i.HALF_FLOAT&&(nt=i.RGBA16F),H===i.UNSIGNED_BYTE&&(nt=_t===ve?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function P(A,S,H){return _(A,H)===!0||A.isFramebufferTexture&&A.minFilter!==Ze&&A.minFilter!==qe?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function E(A){return A===Ze||A===Pf||A===pc?i.NEAREST:i.LINEAR}function T(A){let S=A.target;S.removeEventListener("dispose",T),b(S),S.isVideoTexture&&h.delete(S)}function D(A){let S=A.target;S.removeEventListener("dispose",D),F(S)}function b(A){let S=n.get(A);if(S.__webglInit===void 0)return;let H=A.source,at=f.get(H);if(at){let ot=at[S.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&w(A),Object.keys(at).length===0&&f.delete(H)}n.remove(A)}function w(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let H=A.source,at=f.get(H);delete at[S.__cacheKey],a.memory.textures--}function F(A){let S=A.texture,H=n.get(A),at=n.get(S);if(at.__webglTexture!==void 0&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(H.__webglFramebuffer[ot]))for(let nt=0;nt<H.__webglFramebuffer[ot].length;nt++)i.deleteFramebuffer(H.__webglFramebuffer[ot][nt]);else i.deleteFramebuffer(H.__webglFramebuffer[ot]);H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer[ot])}else{if(Array.isArray(H.__webglFramebuffer))for(let ot=0;ot<H.__webglFramebuffer.length;ot++)i.deleteFramebuffer(H.__webglFramebuffer[ot]);else i.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&i.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let ot=0;ot<H.__webglColorRenderbuffer.length;ot++)H.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(H.__webglColorRenderbuffer[ot]);H.__webglDepthRenderbuffer&&i.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let ot=0,nt=S.length;ot<nt;ot++){let _t=n.get(S[ot]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(S[ot])}n.remove(S),n.remove(A)}let X=0;function it(){X=0}function C(){let A=X;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function U(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function B(A,S){let H=n.get(A);if(A.isVideoTexture&&Pt(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){let at=A.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(H,A,S);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function J(A,S){let H=n.get(A);if(A.version>0&&H.__version!==A.version){L(H,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function Z(A,S){let H=n.get(A);if(A.version>0&&H.__version!==A.version){L(H,A,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function $(A,S){let H=n.get(A);if(A.version>0&&H.__version!==A.version){V(H,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let et={[di]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[ih]:i.MIRRORED_REPEAT},st={[Ze]:i.NEAREST,[Pf]:i.NEAREST_MIPMAP_NEAREST,[pc]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[Xg]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},gt={[sv]:i.NEVER,[hv]:i.ALWAYS,[rv]:i.LESS,[bp]:i.LEQUAL,[av]:i.EQUAL,[cv]:i.GEQUAL,[ov]:i.GREATER,[lv]:i.NOTEQUAL};function j(A,S,H){if(H?(i.texParameteri(A,i.TEXTURE_WRAP_S,et[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,et[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,et[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,st[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,st[S.minFilter])):(i.texParameteri(A,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(A,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(S.wrapS!==Un||S.wrapT!==Un)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(A,i.TEXTURE_MAG_FILTER,E(S.magFilter)),i.texParameteri(A,i.TEXTURE_MIN_FILTER,E(S.minFilter)),S.minFilter!==Ze&&S.minFilter!==qe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,gt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let at=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===Ze||S.minFilter!==pc&&S.minFilter!==pi||S.type===hi&&t.has("OES_texture_float_linear")===!1||o===!1&&S.type===Li&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(i.texParameterf(A,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function O(A,S){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",T));let at=S.source,ot=f.get(at);ot===void 0&&(ot={},f.set(at,ot));let nt=U(S);if(nt!==A.__cacheKey){ot[nt]===void 0&&(ot[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ot[nt].usedTimes++;let _t=ot[A.__cacheKey];_t!==void 0&&(ot[A.__cacheKey].usedTimes--,_t.usedTimes===0&&w(S)),A.__cacheKey=nt,A.__webglTexture=ot[nt].texture}return H}function L(A,S,H){let at=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=i.TEXTURE_3D);let ot=O(A,S),nt=S.source;e.bindTexture(at,A.__webglTexture,i.TEXTURE0+H);let _t=n.get(nt);if(nt.version!==_t.__version||ot===!0){e.activeTexture(i.TEXTURE0+H);let vt=ce.getPrimaries(ce.workingColorSpace),wt=S.colorSpace===Mn?null:ce.getPrimaries(S.colorSpace),Lt=S.colorSpace===Mn||vt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Bt=p(S)&&g(S.image)===!1,lt=v(S.image,Bt,!1,s.maxTextureSize);lt=St(S,lt);let se=g(lt)||o,ee=r.convert(S.format,S.colorSpace),Gt=r.convert(S.type),Ut=M(S.internalFormat,ee,Gt,S.colorSpace,S.isVideoTexture);j(at,S,se);let Rt,Zt=S.mipmaps,oe=o&&S.isVideoTexture!==!0&&Ut!==_p,Te=_t.__version===void 0||ot===!0,Kt=P(S,lt,se);if(S.isDepthTexture)Ut=i.DEPTH_COMPONENT,o?S.type===hi?Ut=i.DEPTH_COMPONENT32F:S.type===Ri?Ut=i.DEPTH_COMPONENT24:S.type===ss?Ut=i.DEPTH24_STENCIL8:Ut=i.DEPTH_COMPONENT16:S.type===hi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===rs&&Ut===i.DEPTH_COMPONENT&&S.type!==$h&&S.type!==Ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Ri,Gt=r.convert(S.type)),S.format===ir&&Ut===i.DEPTH_COMPONENT&&(Ut=i.DEPTH_STENCIL,S.type!==ss&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=ss,Gt=r.convert(S.type))),Te&&(oe?e.texStorage2D(i.TEXTURE_2D,1,Ut,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,lt.width,lt.height,0,ee,Gt,null));else if(S.isDataTexture)if(Zt.length>0&&se){oe&&Te&&e.texStorage2D(i.TEXTURE_2D,Kt,Ut,Zt[0].width,Zt[0].height);for(let pt=0,N=Zt.length;pt<N;pt++)Rt=Zt[pt],oe?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Rt.width,Rt.height,ee,Gt,Rt.data):e.texImage2D(i.TEXTURE_2D,pt,Ut,Rt.width,Rt.height,0,ee,Gt,Rt.data);S.generateMipmaps=!1}else oe?(Te&&e.texStorage2D(i.TEXTURE_2D,Kt,Ut,lt.width,lt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,ee,Gt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,lt.width,lt.height,0,ee,Gt,lt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){oe&&Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,Ut,Zt[0].width,Zt[0].height,lt.depth);for(let pt=0,N=Zt.length;pt<N;pt++)Rt=Zt[pt],S.format!==yn?ee!==null?oe?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Rt.width,Rt.height,lt.depth,ee,Rt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,Ut,Rt.width,Rt.height,lt.depth,0,Rt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Rt.width,Rt.height,lt.depth,ee,Gt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,Ut,Rt.width,Rt.height,lt.depth,0,ee,Gt,Rt.data)}else{oe&&Te&&e.texStorage2D(i.TEXTURE_2D,Kt,Ut,Zt[0].width,Zt[0].height);for(let pt=0,N=Zt.length;pt<N;pt++)Rt=Zt[pt],S.format!==yn?ee!==null?oe?e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Rt.width,Rt.height,ee,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,Ut,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Rt.width,Rt.height,ee,Gt,Rt.data):e.texImage2D(i.TEXTURE_2D,pt,Ut,Rt.width,Rt.height,0,ee,Gt,Rt.data)}else if(S.isDataArrayTexture)oe?(Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,Ut,lt.width,lt.height,lt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,ee,Gt,lt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,lt.width,lt.height,lt.depth,0,ee,Gt,lt.data);else if(S.isData3DTexture)oe?(Te&&e.texStorage3D(i.TEXTURE_3D,Kt,Ut,lt.width,lt.height,lt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,ee,Gt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,lt.width,lt.height,lt.depth,0,ee,Gt,lt.data);else if(S.isFramebufferTexture){if(Te)if(oe)e.texStorage2D(i.TEXTURE_2D,Kt,Ut,lt.width,lt.height);else{let pt=lt.width,N=lt.height;for(let yt=0;yt<Kt;yt++)e.texImage2D(i.TEXTURE_2D,yt,Ut,pt,N,0,ee,Gt,null),pt>>=1,N>>=1}}else if(Zt.length>0&&se){oe&&Te&&e.texStorage2D(i.TEXTURE_2D,Kt,Ut,Zt[0].width,Zt[0].height);for(let pt=0,N=Zt.length;pt<N;pt++)Rt=Zt[pt],oe?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,ee,Gt,Rt):e.texImage2D(i.TEXTURE_2D,pt,Ut,ee,Gt,Rt);S.generateMipmaps=!1}else oe?(Te&&e.texStorage2D(i.TEXTURE_2D,Kt,Ut,lt.width,lt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ee,Gt,lt)):e.texImage2D(i.TEXTURE_2D,0,Ut,ee,Gt,lt);_(S,se)&&x(at),_t.__version=nt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function V(A,S,H){if(S.image.length!==6)return;let at=O(A,S),ot=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);let nt=n.get(ot);if(ot.version!==nt.__version||at===!0){e.activeTexture(i.TEXTURE0+H);let _t=ce.getPrimaries(ce.workingColorSpace),vt=S.colorSpace===Mn?null:ce.getPrimaries(S.colorSpace),wt=S.colorSpace===Mn||_t===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Lt=S.isCompressedTexture||S.image[0].isCompressedTexture,Bt=S.image[0]&&S.image[0].isDataTexture,lt=[];for(let pt=0;pt<6;pt++)!Lt&&!Bt?lt[pt]=v(S.image[pt],!1,!0,s.maxCubemapSize):lt[pt]=Bt?S.image[pt].image:S.image[pt],lt[pt]=St(S,lt[pt]);let se=lt[0],ee=g(se)||o,Gt=r.convert(S.format,S.colorSpace),Ut=r.convert(S.type),Rt=M(S.internalFormat,Gt,Ut,S.colorSpace),Zt=o&&S.isVideoTexture!==!0,oe=nt.__version===void 0||at===!0,Te=P(S,se,ee);j(i.TEXTURE_CUBE_MAP,S,ee);let Kt;if(Lt){Zt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Rt,se.width,se.height);for(let pt=0;pt<6;pt++){Kt=lt[pt].mipmaps;for(let N=0;N<Kt.length;N++){let yt=Kt[N];S.format!==yn?Gt!==null?Zt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,N,0,0,yt.width,yt.height,Gt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,N,Rt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,N,0,0,yt.width,yt.height,Gt,Ut,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,N,Rt,yt.width,yt.height,0,Gt,Ut,yt.data)}}}else{Kt=S.mipmaps,Zt&&oe&&(Kt.length>0&&Te++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Rt,lt[0].width,lt[0].height));for(let pt=0;pt<6;pt++)if(Bt){Zt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,lt[pt].width,lt[pt].height,Gt,Ut,lt[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Rt,lt[pt].width,lt[pt].height,0,Gt,Ut,lt[pt].data);for(let N=0;N<Kt.length;N++){let Mt=Kt[N].image[pt].image;Zt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,N+1,0,0,Mt.width,Mt.height,Gt,Ut,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,N+1,Rt,Mt.width,Mt.height,0,Gt,Ut,Mt.data)}}else{Zt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Gt,Ut,lt[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Rt,Gt,Ut,lt[pt]);for(let N=0;N<Kt.length;N++){let yt=Kt[N];Zt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,N+1,0,0,Gt,Ut,yt.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,N+1,Rt,Gt,Ut,yt.image[pt])}}}_(S,ee)&&x(i.TEXTURE_CUBE_MAP),nt.__version=ot.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function K(A,S,H,at,ot,nt){let _t=r.convert(H.format,H.colorSpace),vt=r.convert(H.type),wt=M(H.internalFormat,_t,vt,H.colorSpace);if(!n.get(S).__hasExternalTextures){let Bt=Math.max(1,S.width>>nt),lt=Math.max(1,S.height>>nt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,nt,wt,Bt,lt,S.depth,0,_t,vt,null):e.texImage2D(ot,nt,wt,Bt,lt,0,_t,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),tt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,ot,n.get(H).__webglTexture,0,ut(S)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,ot,n.get(H).__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(A,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer&&!S.stencilBuffer){let at=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(H||tt(S)){let ot=S.depthTexture;ot&&ot.isDepthTexture&&(ot.type===hi?at=i.DEPTH_COMPONENT32F:ot.type===Ri&&(at=i.DEPTH_COMPONENT24));let nt=ut(S);tt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,at,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,at,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,at,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,A)}else if(S.depthBuffer&&S.stencilBuffer){let at=ut(S);H&&tt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,i.DEPTH24_STENCIL8,S.width,S.height):tt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,A)}else{let at=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ot=0;ot<at.length;ot++){let nt=at[ot],_t=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),wt=M(nt.internalFormat,_t,vt,nt.colorSpace),Lt=ut(S);H&&tt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,wt,S.width,S.height):tt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,wt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,wt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let at=n.get(S.depthTexture).__webglTexture,ot=ut(S);if(S.depthTexture.format===rs)tt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(S.depthTexture.format===ir)tt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function dt(A){let S=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");bt(S.__webglFramebuffer,A)}else if(H){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]=i.createRenderbuffer(),ft(S.__webglDepthbuffer[at],A,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),ft(S.__webglDepthbuffer,A,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(A,S,H){let at=n.get(A);S!==void 0&&K(at.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&dt(A)}function z(A){let S=A.texture,H=n.get(A),at=n.get(S);A.addEventListener("dispose",D),A.isWebGLMultipleRenderTargets!==!0&&(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=S.version,a.memory.textures++);let ot=A.isWebGLCubeRenderTarget===!0,nt=A.isWebGLMultipleRenderTargets===!0,_t=g(A)||o;if(ot){H.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(o&&S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[vt]=[];for(let wt=0;wt<S.mipmaps.length;wt++)H.__webglFramebuffer[vt][wt]=i.createFramebuffer()}else H.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let vt=0;vt<S.mipmaps.length;vt++)H.__webglFramebuffer[vt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(nt)if(s.drawBuffers){let vt=A.texture;for(let wt=0,Lt=vt.length;wt<Lt;wt++){let Bt=n.get(vt[wt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&tt(A)===!1){let vt=nt?S:[S];H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let wt=0;wt<vt.length;wt++){let Lt=vt[wt];H.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[wt]);let Bt=r.convert(Lt.format,Lt.colorSpace),lt=r.convert(Lt.type),se=M(Lt.internalFormat,Bt,lt,Lt.colorSpace,A.isXRRenderTarget===!0),ee=ut(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,se,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,H.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),j(i.TEXTURE_CUBE_MAP,S,_t);for(let vt=0;vt<6;vt++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)K(H.__webglFramebuffer[vt][wt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,wt);else K(H.__webglFramebuffer[vt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);_(S,_t)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){let vt=A.texture;for(let wt=0,Lt=vt.length;wt<Lt;wt++){let Bt=vt[wt],lt=n.get(Bt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),j(i.TEXTURE_2D,Bt,_t),K(H.__webglFramebuffer,A,Bt,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),_(Bt,_t)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?vt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(vt,at.__webglTexture),j(vt,S,_t),o&&S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)K(H.__webglFramebuffer[wt],A,S,i.COLOR_ATTACHMENT0,vt,wt);else K(H.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,vt,0);_(S,_t)&&x(vt),e.unbindTexture()}A.depthBuffer&&dt(A)}function ht(A){let S=g(A)||o,H=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let at=0,ot=H.length;at<ot;at++){let nt=H[at];if(_(nt,S)){let _t=A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,vt=n.get(nt).__webglTexture;e.bindTexture(_t,vt),x(_t),e.unbindTexture()}}}function Q(A){if(o&&A.samples>0&&tt(A)===!1){let S=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],H=A.width,at=A.height,ot=i.COLOR_BUFFER_BIT,nt=[],_t=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(A),wt=A.isWebGLMultipleRenderTargets===!0;if(wt)for(let Lt=0;Lt<S.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Lt=0;Lt<S.length;Lt++){nt.push(i.COLOR_ATTACHMENT0+Lt),A.depthBuffer&&nt.push(_t);let Bt=vt.__ignoreDepthValues!==void 0?vt.__ignoreDepthValues:!1;if(Bt===!1&&(A.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),wt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Lt]),Bt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[_t]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_t])),wt){let lt=n.get(S[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,H,at,0,0,H,at,ot,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Lt=0;Lt<S.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Lt]);let Bt=n.get(S[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}}function ut(A){return Math.min(s.maxSamples,A.samples)}function tt(A){let S=n.get(A);return o&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Pt(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function St(A,S){let H=A.colorSpace,at=A.format,ot=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===rh||H!==mi&&H!==Mn&&(ce.getTransfer(H)===ve?o===!1?t.has("EXT_sRGB")===!0&&at===yn?(A.format=rh,A.minFilter=qe,A.generateMipmaps=!1):S=Bo.sRGBToLinear(S):(at!==yn||ot!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}this.allocateTextureUnit=C,this.resetTextureUnits=it,this.setTexture2D=B,this.setTexture2DArray=J,this.setTexture3D=Z,this.setTextureCube=$,this.rebindTextures=It,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=tt}function tM(i,t,e){let n=e.isWebGL2;function s(r,a=Mn){let o,l=ce.getTransfer(a);if(r===Dn)return i.UNSIGNED_BYTE;if(r===pp)return i.UNSIGNED_SHORT_4_4_4_4;if(r===mp)return i.UNSIGNED_SHORT_5_5_5_1;if(r===jg)return i.BYTE;if(r===Yg)return i.SHORT;if(r===$h)return i.UNSIGNED_SHORT;if(r===dp)return i.INT;if(r===Ri)return i.UNSIGNED_INT;if(r===hi)return i.FLOAT;if(r===Li)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===$g)return i.ALPHA;if(r===yn)return i.RGBA;if(r===Zg)return i.LUMINANCE;if(r===Jg)return i.LUMINANCE_ALPHA;if(r===rs)return i.DEPTH_COMPONENT;if(r===ir)return i.DEPTH_STENCIL;if(r===rh)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Kg)return i.RED;if(r===gp)return i.RED_INTEGER;if(r===Qg)return i.RG;if(r===vp)return i.RG_INTEGER;if(r===xp)return i.RGBA_INTEGER;if(r===mc||r===gc||r===vc||r===xc)if(l===ve)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===mc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===gc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===vc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===xc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===mc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===gc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===vc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===xc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===If||r===Lf||r===zf||r===Uf)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===If)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Lf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===zf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Uf)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===_p)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Df||r===Nf)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Df)return l===ve?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Nf)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ff||r===Of||r===Bf||r===Hf||r===kf||r===Vf||r===Gf||r===Wf||r===qf||r===Xf||r===jf||r===Yf||r===$f||r===Zf)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ff)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Of)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Bf)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Hf)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===kf)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Vf)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Gf)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Wf)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===qf)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Xf)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===jf)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Yf)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===$f)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Zf)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===_c||r===Jf||r===Kf)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===_c)return l===ve?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Jf)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Kf)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===tv||r===Qf||r===td||r===ed)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===_c)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Qf)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===td)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ed)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ss?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var yh=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ye=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},eM={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Mh=class extends zi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,v=e.getContextAttributes(),g=null,p=null,_=[],x=[],M=new rt,P=null,E=new ze;E.layers.enable(1),E.viewport=new le;let T=new ze;T.layers.enable(2),T.viewport=new le;let D=[E,T],b=new yh;b.layers.enable(1),b.layers.enable(2);let w=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let O=_[j];return O===void 0&&(O=new Yr,_[j]=O),O.getTargetRaySpace()},this.getControllerGrip=function(j){let O=_[j];return O===void 0&&(O=new Yr,_[j]=O),O.getGripSpace()},this.getHand=function(j){let O=_[j];return O===void 0&&(O=new Yr,_[j]=O),O.getHandSpace()};function X(j){let O=x.indexOf(j.inputSource);if(O===-1)return;let L=_[O];L!==void 0&&(L.update(j.inputSource,j.frame,c||a),L.dispatchEvent({type:j.type,data:j.inputSource}))}function it(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",C);for(let j=0;j<_.length;j++){let O=x[j];O!==null&&(x[j]=null,_[j].disconnect(O))}w=null,F=null,t.setRenderTarget(g),d=null,f=null,u=null,s=null,p=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",it),s.addEventListener("inputsourceschange",C),v.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let O={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new bn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let O=null,L=null,V=null;v.depth&&(V=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=v.stencil?ir:rs,L=v.stencil?ss:Ri);let K={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(K),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new bn(f.textureWidth,f.textureHeight,{format:yn,type:Dn,depthTexture:new Xo(f.textureWidth,f.textureHeight,L,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});let ft=t.properties.get(p);ft.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function C(j){for(let O=0;O<j.removed.length;O++){let L=j.removed[O],V=x.indexOf(L);V>=0&&(x[V]=null,_[V].disconnect(L))}for(let O=0;O<j.added.length;O++){let L=j.added[O],V=x.indexOf(L);if(V===-1){for(let ft=0;ft<_.length;ft++)if(ft>=x.length){x.push(L),V=ft;break}else if(x[ft]===null){x[ft]=L,V=ft;break}if(V===-1)break}let K=_[V];K&&K.connect(L)}}let U=new I,B=new I;function J(j,O,L){U.setFromMatrixPosition(O.matrixWorld),B.setFromMatrixPosition(L.matrixWorld);let V=U.distanceTo(B),K=O.projectionMatrix.elements,ft=L.projectionMatrix.elements,bt=K[14]/(K[10]-1),dt=K[14]/(K[10]+1),It=(K[9]+1)/K[5],z=(K[9]-1)/K[5],ht=(K[8]-1)/K[0],Q=(ft[8]+1)/ft[0],ut=bt*ht,tt=bt*Q,Pt=V/(-ht+Q),St=Pt*-ht;O.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(St),j.translateZ(Pt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let A=bt+Pt,S=dt+Pt,H=ut-St,at=tt+(V-St),ot=It*dt/S*A,nt=z*dt/S*A;j.projectionMatrix.makePerspective(H,at,ot,nt,A,S),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function Z(j,O){O===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(O.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;b.near=T.near=E.near=j.near,b.far=T.far=E.far=j.far,(w!==b.near||F!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),w=b.near,F=b.far);let O=j.parent,L=b.cameras;Z(b,O);for(let V=0;V<L.length;V++)Z(L[V],O);L.length===2?J(b,E,T):b.projectionMatrix.copy(E.projectionMatrix),$(j,b,O)};function $(j,O,L){L===null?j.matrix.copy(O.matrixWorld):(j.matrix.copy(L.matrixWorld),j.matrix.invert(),j.matrix.multiply(O.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(O.projectionMatrix),j.projectionMatrixInverse.copy(O.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ah*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)};let et=null;function st(j,O){if(h=O.getViewerPose(c||a),m=O,h!==null){let L=h.views;d!==null&&(t.setRenderTargetFramebuffer(p,d.framebuffer),t.setRenderTarget(p));let V=!1;L.length!==b.cameras.length&&(b.cameras.length=0,V=!0);for(let K=0;K<L.length;K++){let ft=L[K],bt=null;if(d!==null)bt=d.getViewport(ft);else{let It=u.getViewSubImage(f,ft);bt=It.viewport,K===0&&(t.setRenderTargetTextures(p,It.colorTexture,f.ignoreDepthValues?void 0:It.depthStencilTexture),t.setRenderTarget(p))}let dt=D[K];dt===void 0&&(dt=new ze,dt.layers.enable(K),dt.viewport=new le,D[K]=dt),dt.matrix.fromArray(ft.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(ft.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(bt.x,bt.y,bt.width,bt.height),K===0&&(b.matrix.copy(dt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),V===!0&&b.cameras.push(dt)}}for(let L=0;L<_.length;L++){let V=x[L],K=_[L];V!==null&&K!==void 0&&K.update(V,O,c||a)}et&&et(j,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),m=null}let gt=new Tp;gt.setAnimationLoop(st),this.setAnimationLoop=function(j){et=j},this.dispose=function(){}}};function nM(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,wp(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Fe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Fe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p).envMap;if(_&&(g.envMap.value=_,g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*x,e(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),t.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fe&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iM(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,x){let M=x.program;n.uniformBlockBinding(_,M)}function c(_,x){let M=s[_.id];M===void 0&&(m(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",g));let P=x.program;n.updateUBOMapping(_,P);let E=t.render.frame;r[_.id]!==E&&(f(_),r[_.id]=E)}function h(_){let x=u();_.__bindingPointIndex=x;let M=i.createBuffer(),P=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let x=s[_.id],M=_.uniforms,P=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,T=M.length;E<T;E++){let D=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,w=D.length;b<w;b++){let F=D[b];if(d(F,E,b,P)===!0){let X=F.__offset,it=Array.isArray(F.value)?F.value:[F.value],C=0;for(let U=0;U<it.length;U++){let B=it[U],J=v(B);typeof B=="number"||typeof B=="boolean"?(F.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,X+C,F.__data)):B.isMatrix3?(F.__data[0]=B.elements[0],F.__data[1]=B.elements[1],F.__data[2]=B.elements[2],F.__data[3]=0,F.__data[4]=B.elements[3],F.__data[5]=B.elements[4],F.__data[6]=B.elements[5],F.__data[7]=0,F.__data[8]=B.elements[6],F.__data[9]=B.elements[7],F.__data[10]=B.elements[8],F.__data[11]=0):(B.toArray(F.__data,C),C+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,x,M,P){let E=_.value,T=x+"_"+M;if(P[T]===void 0)return typeof E=="number"||typeof E=="boolean"?P[T]=E:P[T]=E.clone(),!0;{let D=P[T];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return P[T]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function m(_){let x=_.uniforms,M=0,P=16;for(let T=0,D=x.length;T<D;T++){let b=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,F=b.length;w<F;w++){let X=b[w],it=Array.isArray(X.value)?X.value:[X.value];for(let C=0,U=it.length;C<U;C++){let B=it[C],J=v(B),Z=M%P;Z!==0&&P-Z<J.boundary&&(M+=P-Z),X.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=M,M+=J.storage}}}let E=M%P;return E>0&&(M+=P-E),_.__size=M,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){let x=_.target;x.removeEventListener("dispose",g);let M=a.indexOf(x.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ta=class{constructor(t={}){let{canvas:e=fv(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),m=new Int32Array(4),v=null,g=null,p=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ne,this._useLegacyLights=!1,this.toneMapping=Pi,this.toneMappingExposure=1;let x=this,M=!1,P=0,E=0,T=null,D=-1,b=null,w=new le,F=new le,X=null,it=new xt(0),C=0,U=e.width,B=e.height,J=1,Z=null,$=null,et=new le(0,0,U,B),st=new le(0,0,U,B),gt=!1,j=new Qr,O=!1,L=!1,V=null,K=new Wt,ft=new rt,bt=new I,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function It(){return T===null?J:1}let z=n;function ht(R,k){for(let W=0;W<R.length;W++){let Y=R[W],G=e.getContext(Y,k);if(G!==null)return G}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xh}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){let k=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&k.shift(),z=ht(k,R),z===null)throw ht(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Q,ut,tt,Pt,St,A,S,H,at,ot,nt,_t,vt,wt,Lt,Bt,lt,se,ee,Gt,Ut,Rt,Zt,oe;function Te(){Q=new b_(z),ut=new g_(z,Q,t),Q.init(ut),Rt=new tM(z,Q,ut),tt=new Ky(z,Q,ut),Pt=new w_(z),St=new Hy,A=new Qy(z,Q,tt,St,ut,Rt,Pt),S=new x_(x),H=new M_(x),at=new zv(z,ut),Zt=new p_(z,Q,at,ut),ot=new S_(z,at,Pt,Zt),nt=new C_(z,ot,at,Pt),ee=new R_(z,ut,A),Bt=new v_(St),_t=new By(x,S,H,Q,ut,Zt,Bt),vt=new nM(x,St),wt=new Vy,Lt=new Yy(Q,ut),se=new d_(x,S,H,tt,nt,f,l),lt=new Jy(x,nt,ut),oe=new iM(z,Pt,ut,tt),Gt=new m_(z,Q,Pt,ut),Ut=new E_(z,Q,Pt,ut),Pt.programs=_t.programs,x.capabilities=ut,x.extensions=Q,x.properties=St,x.renderLists=wt,x.shadowMap=lt,x.state=tt,x.info=Pt}Te();let Kt=new Mh(x,z);this.xr=Kt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=Q.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Q.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R!==void 0&&(J=R,this.setSize(U,B,!1))},this.getSize=function(R){return R.set(U,B)},this.setSize=function(R,k,W=!0){if(Kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,B=k,e.width=Math.floor(R*J),e.height=Math.floor(k*J),W===!0&&(e.style.width=R+"px",e.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(U*J,B*J).floor()},this.setDrawingBufferSize=function(R,k,W){U=R,B=k,J=W,e.width=Math.floor(R*W),e.height=Math.floor(k*W),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(et)},this.setViewport=function(R,k,W,Y){R.isVector4?et.set(R.x,R.y,R.z,R.w):et.set(R,k,W,Y),tt.viewport(w.copy(et).multiplyScalar(J).floor())},this.getScissor=function(R){return R.copy(st)},this.setScissor=function(R,k,W,Y){R.isVector4?st.set(R.x,R.y,R.z,R.w):st.set(R,k,W,Y),tt.scissor(F.copy(st).multiplyScalar(J).floor())},this.getScissorTest=function(){return gt},this.setScissorTest=function(R){tt.setScissorTest(gt=R)},this.setOpaqueSort=function(R){Z=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor.apply(se,arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha.apply(se,arguments)},this.clear=function(R=!0,k=!0,W=!0){let Y=0;if(R){let G=!1;if(T!==null){let Tt=T.texture.format;G=Tt===xp||Tt===vp||Tt===gp}if(G){let Tt=T.texture.type,zt=Tt===Dn||Tt===Ri||Tt===$h||Tt===ss||Tt===pp||Tt===mp,Ft=se.getClearColor(),Ht=se.getClearAlpha(),Jt=Ft.r,jt=Ft.g,$t=Ft.b;zt?(d[0]=Jt,d[1]=jt,d[2]=$t,d[3]=Ht,z.clearBufferuiv(z.COLOR,0,d)):(m[0]=Jt,m[1]=jt,m[2]=$t,m[3]=Ht,z.clearBufferiv(z.COLOR,0,m))}else Y|=z.COLOR_BUFFER_BIT}k&&(Y|=z.DEPTH_BUFFER_BIT),W&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),wt.dispose(),Lt.dispose(),St.dispose(),S.dispose(),H.dispose(),nt.dispose(),Zt.dispose(),oe.dispose(),_t.dispose(),Kt.dispose(),Kt.removeEventListener("sessionstart",en),Kt.removeEventListener("sessionend",pe),V&&(V.dispose(),V=null),nn.stop()};function pt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=Pt.autoReset,k=lt.enabled,W=lt.autoUpdate,Y=lt.needsUpdate,G=lt.type;Te(),Pt.autoReset=R,lt.enabled=k,lt.autoUpdate=W,lt.needsUpdate=Y,lt.type=G}function yt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Mt(R){let k=R.target;k.removeEventListener("dispose",Mt),Ot(k)}function Ot(R){Dt(R),St.remove(R)}function Dt(R){let k=St.get(R).programs;k!==void 0&&(k.forEach(function(W){_t.releaseProgram(W)}),R.isShaderMaterial&&_t.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,W,Y,G,Tt){k===null&&(k=dt);let zt=G.isMesh&&G.matrixWorld.determinant()<0,Ft=og(R,k,W,Y,G);tt.setMaterial(Y,zt);let Ht=W.index,Jt=1;if(Y.wireframe===!0){if(Ht=ot.getWireframeAttribute(W),Ht===void 0)return;Jt=2}let jt=W.drawRange,$t=W.attributes.position,Le=jt.start*Jt,fn=(jt.start+jt.count)*Jt;Tt!==null&&(Le=Math.max(Le,Tt.start*Jt),fn=Math.min(fn,(Tt.start+Tt.count)*Jt)),Ht!==null?(Le=Math.max(Le,0),fn=Math.min(fn,Ht.count)):$t!=null&&(Le=Math.max(Le,0),fn=Math.min(fn,$t.count));let Ge=fn-Le;if(Ge<0||Ge===1/0)return;Zt.setup(G,Y,Ft,W,Ht);let ni,Se=Gt;if(Ht!==null&&(ni=at.get(Ht),Se=Ut,Se.setIndex(ni)),G.isMesh)Y.wireframe===!0?(tt.setLineWidth(Y.wireframeLinewidth*It()),Se.setMode(z.LINES)):Se.setMode(z.TRIANGLES);else if(G.isLine){let Qt=Y.linewidth;Qt===void 0&&(Qt=1),tt.setLineWidth(Qt*It()),G.isLineSegments?Se.setMode(z.LINES):G.isLineLoop?Se.setMode(z.LINE_LOOP):Se.setMode(z.LINE_STRIP)}else G.isPoints?Se.setMode(z.POINTS):G.isSprite&&Se.setMode(z.TRIANGLES);if(G.isBatchedMesh)Se.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)Se.renderInstances(Le,Ge,G.count);else if(W.isInstancedBufferGeometry){let Qt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,hc=Math.min(W.instanceCount,Qt);Se.renderInstances(Le,Ge,hc)}else Se.render(Le,Ge)};function fe(R,k,W){R.transparent===!0&&R.side===Re&&R.forceSinglePass===!1?(R.side=Fe,R.needsUpdate=!0,$a(R,k,W),R.side=Ii,R.needsUpdate=!0,$a(R,k,W),R.side=Re):$a(R,k,W)}this.compile=function(R,k,W=null){W===null&&(W=R),g=Lt.get(W),g.init(),_.push(g),W.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),R!==W&&R.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights(x._useLegacyLights);let Y=new Set;return R.traverse(function(G){let Tt=G.material;if(Tt)if(Array.isArray(Tt))for(let zt=0;zt<Tt.length;zt++){let Ft=Tt[zt];fe(Ft,W,G),Y.add(Ft)}else fe(Tt,W,G),Y.add(Tt)}),_.pop(),g=null,Y},this.compileAsync=function(R,k,W=null){let Y=this.compile(R,k,W);return new Promise(G=>{function Tt(){if(Y.forEach(function(zt){St.get(zt).currentProgram.isReady()&&Y.delete(zt)}),Y.size===0){G(R);return}setTimeout(Tt,10)}Q.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let de=null;function Ve(R){de&&de(R)}function en(){nn.stop()}function pe(){nn.start()}let nn=new Tp;nn.setAnimationLoop(Ve),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(R){de=R,Kt.setAnimationLoop(R),R===null?nn.stop():nn.start()},Kt.addEventListener("sessionstart",en),Kt.addEventListener("sessionend",pe),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Kt.enabled===!0&&Kt.isPresenting===!0&&(Kt.cameraAutoUpdate===!0&&Kt.updateCamera(k),k=Kt.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,k,T),g=Lt.get(R,_.length),g.init(),_.push(g),K.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),j.setFromProjectionMatrix(K),L=this.localClippingEnabled,O=Bt.init(this.clippingPlanes,L),v=wt.get(R,p.length),v.init(),p.push(v),Vn(R,k,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(Z,$),this.info.render.frame++,O===!0&&Bt.beginShadows();let W=g.state.shadowsArray;if(lt.render(W,R,k),O===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),se.render(v,R),g.setupLights(x._useLegacyLights),k.isArrayCamera){let Y=k.cameras;for(let G=0,Tt=Y.length;G<Tt;G++){let zt=Y[G];xf(v,R,zt,zt.viewport)}}else xf(v,R,k);T!==null&&(A.updateMultisampleRenderTarget(T),A.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(x,R,k),Zt.resetDefaultState(),D=-1,b=null,_.pop(),_.length>0?g=_[_.length-1]:g=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Vn(R,k,W,Y){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||j.intersectsSprite(R)){Y&&bt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(K);let zt=nt.update(R),Ft=R.material;Ft.visible&&v.push(R,zt,Ft,W,bt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||j.intersectsObject(R))){let zt=nt.update(R),Ft=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),bt.copy(R.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),bt.copy(zt.boundingSphere.center)),bt.applyMatrix4(R.matrixWorld).applyMatrix4(K)),Array.isArray(Ft)){let Ht=zt.groups;for(let Jt=0,jt=Ht.length;Jt<jt;Jt++){let $t=Ht[Jt],Le=Ft[$t.materialIndex];Le&&Le.visible&&v.push(R,zt,Le,W,bt.z,$t)}}else Ft.visible&&v.push(R,zt,Ft,W,bt.z,null)}}let Tt=R.children;for(let zt=0,Ft=Tt.length;zt<Ft;zt++)Vn(Tt[zt],k,W,Y)}function xf(R,k,W,Y){let G=R.opaque,Tt=R.transmissive,zt=R.transparent;g.setupLightsView(W),O===!0&&Bt.setGlobalState(x.clippingPlanes,W),Tt.length>0&&ag(G,Tt,k,W),Y&&tt.viewport(w.copy(Y)),G.length>0&&Ya(G,k,W),Tt.length>0&&Ya(Tt,k,W),zt.length>0&&Ya(zt,k,W),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function ag(R,k,W,Y){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;let Tt=ut.isWebGL2;V===null&&(V=new bn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?Li:Dn,minFilter:pi,samples:Tt?4:0})),x.getDrawingBufferSize(ft),Tt?V.setSize(ft.x,ft.y):V.setSize(oh(ft.x),oh(ft.y));let zt=x.getRenderTarget();x.setRenderTarget(V),x.getClearColor(it),C=x.getClearAlpha(),C<1&&x.setClearColor(16777215,.5),x.clear();let Ft=x.toneMapping;x.toneMapping=Pi,Ya(R,W,Y),A.updateMultisampleRenderTarget(V),A.updateRenderTargetMipmap(V);let Ht=!1;for(let Jt=0,jt=k.length;Jt<jt;Jt++){let $t=k[Jt],Le=$t.object,fn=$t.geometry,Ge=$t.material,ni=$t.group;if(Ge.side===Re&&Le.layers.test(Y.layers)){let Se=Ge.side;Ge.side=Fe,Ge.needsUpdate=!0,_f(Le,W,Y,fn,Ge,ni),Ge.side=Se,Ge.needsUpdate=!0,Ht=!0}}Ht===!0&&(A.updateMultisampleRenderTarget(V),A.updateRenderTargetMipmap(V)),x.setRenderTarget(zt),x.setClearColor(it,C),x.toneMapping=Ft}function Ya(R,k,W){let Y=k.isScene===!0?k.overrideMaterial:null;for(let G=0,Tt=R.length;G<Tt;G++){let zt=R[G],Ft=zt.object,Ht=zt.geometry,Jt=Y===null?zt.material:Y,jt=zt.group;Ft.layers.test(W.layers)&&_f(Ft,k,W,Ht,Jt,jt)}}function _f(R,k,W,Y,G,Tt){R.onBeforeRender(x,k,W,Y,G,Tt),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(x,k,W,Y,R,Tt),G.transparent===!0&&G.side===Re&&G.forceSinglePass===!1?(G.side=Fe,G.needsUpdate=!0,x.renderBufferDirect(W,k,Y,G,R,Tt),G.side=Ii,G.needsUpdate=!0,x.renderBufferDirect(W,k,Y,G,R,Tt),G.side=Re):x.renderBufferDirect(W,k,Y,G,R,Tt),R.onAfterRender(x,k,W,Y,G,Tt)}function $a(R,k,W){k.isScene!==!0&&(k=dt);let Y=St.get(R),G=g.state.lights,Tt=g.state.shadowsArray,zt=G.state.version,Ft=_t.getParameters(R,G.state,Tt,k,W),Ht=_t.getProgramCacheKey(Ft),Jt=Y.programs;Y.environment=R.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(R.isMeshStandardMaterial?H:S).get(R.envMap||Y.environment),Jt===void 0&&(R.addEventListener("dispose",Mt),Jt=new Map,Y.programs=Jt);let jt=Jt.get(Ht);if(jt!==void 0){if(Y.currentProgram===jt&&Y.lightsStateVersion===zt)return Mf(R,Ft),jt}else Ft.uniforms=_t.getUniforms(R),R.onBuild(W,Ft,x),R.onBeforeCompile(Ft,x),jt=_t.acquireProgram(Ft,Ht),Jt.set(Ht,jt),Y.uniforms=Ft.uniforms;let $t=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($t.clippingPlanes=Bt.uniform),Mf(R,Ft),Y.needsLights=cg(R),Y.lightsStateVersion=zt,Y.needsLights&&($t.ambientLightColor.value=G.state.ambient,$t.lightProbe.value=G.state.probe,$t.directionalLights.value=G.state.directional,$t.directionalLightShadows.value=G.state.directionalShadow,$t.spotLights.value=G.state.spot,$t.spotLightShadows.value=G.state.spotShadow,$t.rectAreaLights.value=G.state.rectArea,$t.ltc_1.value=G.state.rectAreaLTC1,$t.ltc_2.value=G.state.rectAreaLTC2,$t.pointLights.value=G.state.point,$t.pointLightShadows.value=G.state.pointShadow,$t.hemisphereLights.value=G.state.hemi,$t.directionalShadowMap.value=G.state.directionalShadowMap,$t.directionalShadowMatrix.value=G.state.directionalShadowMatrix,$t.spotShadowMap.value=G.state.spotShadowMap,$t.spotLightMatrix.value=G.state.spotLightMatrix,$t.spotLightMap.value=G.state.spotLightMap,$t.pointShadowMap.value=G.state.pointShadowMap,$t.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.currentProgram=jt,Y.uniformsList=null,jt}function yf(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=tr.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Mf(R,k){let W=St.get(R);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function og(R,k,W,Y,G){k.isScene!==!0&&(k=dt),A.resetTextureUnits();let Tt=k.fog,zt=Y.isMeshStandardMaterial?k.environment:null,Ft=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:mi,Ht=(Y.isMeshStandardMaterial?H:S).get(Y.envMap||zt),Jt=Y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,jt=!!W.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),$t=!!W.morphAttributes.position,Le=!!W.morphAttributes.normal,fn=!!W.morphAttributes.color,Ge=Pi;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ge=x.toneMapping);let ni=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Se=ni!==void 0?ni.length:0,Qt=St.get(Y),hc=g.state.lights;if(O===!0&&(L===!0||R!==b)){let xn=R===b&&Y.id===D;Bt.setState(Y,R,xn)}let Ae=!1;Y.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==hc.state.version||Qt.outputColorSpace!==Ft||G.isBatchedMesh&&Qt.batching===!1||!G.isBatchedMesh&&Qt.batching===!0||G.isInstancedMesh&&Qt.instancing===!1||!G.isInstancedMesh&&Qt.instancing===!0||G.isSkinnedMesh&&Qt.skinning===!1||!G.isSkinnedMesh&&Qt.skinning===!0||G.isInstancedMesh&&Qt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Qt.instancingColor===!1&&G.instanceColor!==null||Qt.envMap!==Ht||Y.fog===!0&&Qt.fog!==Tt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==Bt.numPlanes||Qt.numIntersection!==Bt.numIntersection)||Qt.vertexAlphas!==Jt||Qt.vertexTangents!==jt||Qt.morphTargets!==$t||Qt.morphNormals!==Le||Qt.morphColors!==fn||Qt.toneMapping!==Ge||ut.isWebGL2===!0&&Qt.morphTargetsCount!==Se)&&(Ae=!0):(Ae=!0,Qt.__version=Y.version);let Yi=Qt.currentProgram;Ae===!0&&(Yi=$a(Y,k,G));let bf=!1,Nr=!1,uc=!1,Ke=Yi.getUniforms(),$i=Qt.uniforms;if(tt.useProgram(Yi.program)&&(bf=!0,Nr=!0,uc=!0),Y.id!==D&&(D=Y.id,Nr=!0),bf||b!==R){Ke.setValue(z,"projectionMatrix",R.projectionMatrix),Ke.setValue(z,"viewMatrix",R.matrixWorldInverse);let xn=Ke.map.cameraPosition;xn!==void 0&&xn.setValue(z,bt.setFromMatrixPosition(R.matrixWorld)),ut.logarithmicDepthBuffer&&Ke.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ke.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Nr=!0,uc=!0)}if(G.isSkinnedMesh){Ke.setOptional(z,G,"bindMatrix"),Ke.setOptional(z,G,"bindMatrixInverse");let xn=G.skeleton;xn&&(ut.floatVertexTextures?(xn.boneTexture===null&&xn.computeBoneTexture(),Ke.setValue(z,"boneTexture",xn.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(Ke.setOptional(z,G,"batchingTexture"),Ke.setValue(z,"batchingTexture",G._matricesTexture,A));let fc=W.morphAttributes;if((fc.position!==void 0||fc.normal!==void 0||fc.color!==void 0&&ut.isWebGL2===!0)&&ee.update(G,W,Yi),(Nr||Qt.receiveShadow!==G.receiveShadow)&&(Qt.receiveShadow=G.receiveShadow,Ke.setValue(z,"receiveShadow",G.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&($i.envMap.value=Ht,$i.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),Nr&&(Ke.setValue(z,"toneMappingExposure",x.toneMappingExposure),Qt.needsLights&&lg($i,uc),Tt&&Y.fog===!0&&vt.refreshFogUniforms($i,Tt),vt.refreshMaterialUniforms($i,Y,J,B,V),tr.upload(z,yf(Qt),$i,A)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(tr.upload(z,yf(Qt),$i,A),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ke.setValue(z,"center",G.center),Ke.setValue(z,"modelViewMatrix",G.modelViewMatrix),Ke.setValue(z,"normalMatrix",G.normalMatrix),Ke.setValue(z,"modelMatrix",G.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let xn=Y.uniformsGroups;for(let dc=0,hg=xn.length;dc<hg;dc++)if(ut.isWebGL2){let Sf=xn[dc];oe.update(Sf,Yi),oe.bind(Sf,Yi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Yi}function lg(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function cg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,k,W){St.get(R.texture).__webglTexture=k,St.get(R.depthTexture).__webglTexture=W;let Y=St.get(R);Y.__hasExternalTextures=!0,Y.__hasExternalTextures&&(Y.__autoAllocateDepthBuffer=W===void 0,Y.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,k){let W=St.get(R);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,W=0){T=R,P=k,E=W;let Y=!0,G=null,Tt=!1,zt=!1;if(R){let Ht=St.get(R);Ht.__useDefaultFramebuffer!==void 0?(tt.bindFramebuffer(z.FRAMEBUFFER,null),Y=!1):Ht.__webglFramebuffer===void 0?A.setupRenderTarget(R):Ht.__hasExternalTextures&&A.rebindTextures(R,St.get(R.texture).__webglTexture,St.get(R.depthTexture).__webglTexture);let Jt=R.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(zt=!0);let jt=St.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(jt[k])?G=jt[k][W]:G=jt[k],Tt=!0):ut.isWebGL2&&R.samples>0&&A.useMultisampledRTT(R)===!1?G=St.get(R).__webglMultisampledFramebuffer:Array.isArray(jt)?G=jt[W]:G=jt,w.copy(R.viewport),F.copy(R.scissor),X=R.scissorTest}else w.copy(et).multiplyScalar(J).floor(),F.copy(st).multiplyScalar(J).floor(),X=gt;if(tt.bindFramebuffer(z.FRAMEBUFFER,G)&&ut.drawBuffers&&Y&&tt.drawBuffers(R,G),tt.viewport(w),tt.scissor(F),tt.setScissorTest(X),Tt){let Ht=St.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ht.__webglTexture,W)}else if(zt){let Ht=St.get(R.texture),Jt=k||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.__webglTexture,W||0,Jt)}D=-1},this.readRenderTargetPixels=function(R,k,W,Y,G,Tt,zt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&zt!==void 0&&(Ft=Ft[zt]),Ft){tt.bindFramebuffer(z.FRAMEBUFFER,Ft);try{let Ht=R.texture,Jt=Ht.format,jt=Ht.type;if(Jt!==yn&&Rt.convert(Jt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let $t=jt===Li&&(Q.has("EXT_color_buffer_half_float")||ut.isWebGL2&&Q.has("EXT_color_buffer_float"));if(jt!==Dn&&Rt.convert(jt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(jt===hi&&(ut.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!$t){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-Y&&W>=0&&W<=R.height-G&&z.readPixels(k,W,Y,G,Rt.convert(Jt),Rt.convert(jt),Tt)}finally{let Ht=T!==null?St.get(T).__webglFramebuffer:null;tt.bindFramebuffer(z.FRAMEBUFFER,Ht)}}},this.copyFramebufferToTexture=function(R,k,W=0){let Y=Math.pow(2,-W),G=Math.floor(k.image.width*Y),Tt=Math.floor(k.image.height*Y);A.setTexture2D(k,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,R.x,R.y,G,Tt),tt.unbindTexture()},this.copyTextureToTexture=function(R,k,W,Y=0){let G=k.image.width,Tt=k.image.height,zt=Rt.convert(W.format),Ft=Rt.convert(W.type);A.setTexture2D(W,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment),k.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Y,R.x,R.y,G,Tt,zt,Ft,k.image.data):k.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Y,R.x,R.y,k.mipmaps[0].width,k.mipmaps[0].height,zt,k.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,Y,R.x,R.y,zt,Ft,k.image),Y===0&&W.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),tt.unbindTexture()},this.copyTextureToTexture3D=function(R,k,W,Y,G=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Tt=R.max.x-R.min.x+1,zt=R.max.y-R.min.y+1,Ft=R.max.z-R.min.z+1,Ht=Rt.convert(Y.format),Jt=Rt.convert(Y.type),jt;if(Y.isData3DTexture)A.setTexture3D(Y,0),jt=z.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)A.setTexture2DArray(Y,0),jt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);let $t=z.getParameter(z.UNPACK_ROW_LENGTH),Le=z.getParameter(z.UNPACK_IMAGE_HEIGHT),fn=z.getParameter(z.UNPACK_SKIP_PIXELS),Ge=z.getParameter(z.UNPACK_SKIP_ROWS),ni=z.getParameter(z.UNPACK_SKIP_IMAGES),Se=W.isCompressedTexture?W.mipmaps[G]:W.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,Se.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,R.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,R.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,R.min.z),W.isDataTexture||W.isData3DTexture?z.texSubImage3D(jt,G,k.x,k.y,k.z,Tt,zt,Ft,Ht,Jt,Se.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(jt,G,k.x,k.y,k.z,Tt,zt,Ft,Ht,Se.data)):z.texSubImage3D(jt,G,k.x,k.y,k.z,Tt,zt,Ft,Ht,Jt,Se),z.pixelStorei(z.UNPACK_ROW_LENGTH,$t),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Le),z.pixelStorei(z.UNPACK_SKIP_PIXELS,fn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ge),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ni),G===0&&Y.generateMipmaps&&z.generateMipmap(jt),tt.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?A.setTextureCube(R,0):R.isData3DTexture?A.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?A.setTexture2DArray(R,0):A.setTexture2D(R,0),tt.unbindTexture()},this.resetState=function(){P=0,E=0,T=null,tt.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Zh?"display-p3":"srgb",e.unpackColorSpace=ce.workingColorSpace===fl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ne?as:yp}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===as?ne:mi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},bh=class extends ta{};bh.prototype.isWebGL1Renderer=!0;var jo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new xt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fn=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},lr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new I,ls=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ci(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ea=class extends Nn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ws,kr=new I,qs=new I,Xs=new I,js=new rt,Vr=new rt,Lp=new Wt,_o=new I,Gr=new I,yo=new I,Wd=new rt,qc=new rt,qd=new rt,Yo=class extends Ce{constructor(t=new ea){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lr(e,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new ls(n,3,0,!1)),Ws.setAttribute("uv",new ls(n,2,3,!1))}this.geometry=Ws,this.material=t,this.center=new rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),Lp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Xs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Mo(_o.set(-.5,-.5,0),Xs,a,qs,s,r),Mo(Gr.set(.5,-.5,0),Xs,a,qs,s,r),Mo(yo.set(.5,.5,0),Xs,a,qs,s,r),Wd.set(0,0),qc.set(1,0),qd.set(1,1);let o=t.ray.intersectTriangle(_o,Gr,yo,!1,kr);if(o===null&&(Mo(Gr.set(-.5,.5,0),Xs,a,qs,s,r),qc.set(0,1),o=t.ray.intersectTriangle(_o,yo,Gr,!1,kr),o===null))return;let l=t.ray.origin.distanceTo(kr);l<t.near||l>t.far||e.push({distance:l,point:kr.clone(),uv:is.getInterpolation(kr,_o,Gr,yo,Wd,qc,qd,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Mo(i,t,e,n,s,r){js.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Vr.x=r*js.x-s*js.y,Vr.y=s*js.x+r*js.y):Vr.copy(js),i.copy(t),i.x+=Vr.x,i.y+=Vr.y,i.applyMatrix4(Lp)}var Xd=new I,jd=new le,Yd=new le,sM=new I,$d=new Wt,bo=new I,Xc=new Sn,Zd=new Wt,jc=new sr,$o=class extends At{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cf,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bo),this.boundingBox.expandByPoint(bo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,bo),this.boundingSphere.expandByPoint(bo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xc.copy(this.boundingSphere),Xc.applyMatrix4(s),t.ray.intersectsSphere(Xc)!==!1&&(Zd.copy(s).invert(),jc.copy(t.ray).applyMatrix4(Zd),!(this.boundingBox!==null&&jc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,jc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Cf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;jd.fromBufferAttribute(s.attributes.skinIndex,t),Yd.fromBufferAttribute(s.attributes.skinWeight,t),Xd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Yd.getComponent(r);if(a!==0){let o=jd.getComponent(r);$d.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(sM.copy(Xd).applyMatrix4($d),a)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}},na=class extends Ce{constructor(){super(),this.isBone=!0,this.type="Bone"}},cs=class extends Je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ze,h=Ze,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jd=new Wt,rM=new Wt,Zo=class i{constructor(t=[],e=[]){this.uuid=Wn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:rM;Jd.multiplyMatrices(o,e[r]),Jd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new cs(e,t,t,yn,hi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new na),this.bones.push(a),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},hs=class extends qt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new Wt,Kd=new Wt,So=[],Qd=new Xn,aM=new Wt,Wr=new At,qr=new Sn,Ui=class extends At{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,aM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Qd.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Qd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),qr.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),Kd.multiplyMatrices(n,Ys),Wr.matrixWorld=Kd,Wr.raycast(t,So);for(let a=0,o=So.length;a<o;a++){let l=So[a];l.instanceId=r,l.object=this,e.push(l)}So.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ia=class extends Nn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tp=new Wt,Sh=new sr,Eo=new Sn,wo=new I,cr=class extends Ce{constructor(t=new ie,e=new ia){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;tp.copy(s).invert(),Sh.copy(t.ray).applyMatrix4(tp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,v=d;m<v;m++){let g=c.getX(m);wo.fromBufferAttribute(u,g),ep(wo,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,v=d;m<v;m++)wo.fromBufferAttribute(u,m),ep(wo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ep(i,t,e,n,s,r,a){let o=Sh.distanceSqToPoint(i);if(o<e){let l=new I;Sh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var je=class extends Je{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],a=[],o=new I,l=new Wt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},sa=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){let n=e||new rt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Eh=class extends sa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var To=new I,Yc=new Kh,$c=new Kh,Zc=new Kh,wh=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(To.subVectors(s[0],s[1]).add(s[0]),c=To);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(To.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=To),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Yc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,g),$c.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,g),Zc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Yc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),$c.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Zc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Yc.calc(l),$c.calc(l),Zc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function np(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function oM(i,t){let e=1-i;return e*e*t}function lM(i,t){return 2*(1-i)*i*t}function cM(i,t){return i*i*t}function $r(i,t,e,n){return oM(i,t)+lM(i,e)+cM(i,n)}function hM(i,t){let e=1-i;return e*e*e*t}function uM(i,t){let e=1-i;return 3*e*e*i*t}function fM(i,t){return 3*(1-i)*i*i*t}function dM(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return hM(i,t)+uM(i,e)+fM(i,n)+dM(i,s)}var Jo=class extends En{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Th=class extends En{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y),Zr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ko=class extends En{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ah=class extends En{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends En{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rh=class extends En{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y),$r(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(np(o,l.x,c.x,h.x,u.x),np(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Ch=Object.freeze({__proto__:null,ArcCurve:Eh,CatmullRomCurve3:wh,CubicBezierCurve:Jo,CubicBezierCurve3:Th,EllipseCurve:sa,LineCurve:Ko,LineCurve3:Ah,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:Rh,SplineCurve:tl}),Ph=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ch[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ch[s.type]().fromJSON(s))}return this}},ra=class extends Ph{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ko(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Qo(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Jo(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new tl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new sa(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},us=class i extends ie{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,f=new rt,d=new I,m=new I,v=new I,g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=e;_++){let x=n+_*h*s,M=Math.sin(x),P=Math.cos(x);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*M,u.y=t[E].y,u.z=t[E].x*P,a.push(u.x,u.y,u.z),f.x=_/e,f.y=E/(t.length-1),o.push(f.x,f.y);let T=l[3*E+0]*M,D=l[3*E+1],b=l[3*E+0]*P;c.push(T,D,b)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let M=x+_*t.length,P=M,E=M+t.length,T=M+t.length+1,D=M+1;r.push(P,E,D),r.push(T,D,E)}this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("uv",new Yt(o,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},el=class i extends us{constructor(t=1,e=1,n=4,s=8){let r=new ra;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},nl=class i extends ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fs=class i extends ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],g=n/2,p=0;_(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function _(){let M=new I,P=new I,E=0,T=(e-t)/n;for(let D=0;D<=r;D++){let b=[],w=D/r,F=w*(e-t)+t;for(let X=0;X<=s;X++){let it=X/s,C=it*l+o,U=Math.sin(C),B=Math.cos(C);P.x=F*U,P.y=-w*n+g,P.z=F*B,u.push(P.x,P.y,P.z),M.set(U,T,B).normalize(),f.push(M.x,M.y,M.z),d.push(it,1-w),b.push(m++)}v.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){let w=v[b][D],F=v[b+1][D],X=v[b+1][D+1],it=v[b][D+1];h.push(w,F,it),h.push(F,X,it),E+=6}c.addGroup(p,E,0),p+=E}function x(M){let P=m,E=new rt,T=new I,D=0,b=M===!0?t:e,w=M===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),m++;let F=m;for(let X=0;X<=s;X++){let C=X/s*l+o,U=Math.cos(C),B=Math.sin(C);T.x=b*B,T.y=g*w,T.z=b*U,u.push(T.x,T.y,T.z),f.push(0,w,0),E.x=U*.5+.5,E.y=B*.5*w+.5,d.push(E.x,E.y),m++}for(let X=0;X<s;X++){let it=P+X,C=F+X;M===!0?h.push(C,C+1,it):h.push(C+1,C,it),D+=3}c.addGroup(p,D,M===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ds=class i extends fs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},il=class i extends ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let x=new I,M=new I,P=new I;for(let E=0;E<e.length;E+=3)d(e[E+0],x),d(e[E+1],M),d(e[E+2],P),l(x,M,P,_)}function l(_,x,M,P){let E=P+1,T=[];for(let D=0;D<=E;D++){T[D]=[];let b=_.clone().lerp(M,D/E),w=x.clone().lerp(M,D/E),F=E-D;for(let X=0;X<=F;X++)X===0&&D===E?T[D][X]=b:T[D][X]=b.clone().lerp(w,X/F)}for(let D=0;D<E;D++)for(let b=0;b<2*(E-D)-1;b++){let w=Math.floor(b/2);b%2===0?(f(T[D][w+1]),f(T[D+1][w]),f(T[D][w])):(f(T[D][w+1]),f(T[D+1][w+1]),f(T[D+1][w]))}}function c(_){let x=new I;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(_),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){let _=new I;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let M=g(_)/2/Math.PI+.5,P=p(_)/Math.PI+.5;a.push(M,1-P)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){let x=a[_+0],M=a[_+2],P=a[_+4],E=Math.max(x,M,P),T=Math.min(x,M,P);E>.9&&T<.1&&(x<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,x){let M=_*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function m(){let _=new I,x=new I,M=new I,P=new I,E=new rt,T=new rt,D=new rt;for(let b=0,w=0;b<r.length;b+=9,w+=6){_.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),E.set(a[w+0],a[w+1]),T.set(a[w+2],a[w+3]),D.set(a[w+4],a[w+5]),P.copy(_).add(x).add(M).divideScalar(3);let F=g(P);v(E,w+0,_,F),v(T,w+2,x,F),v(D,w+4,M,F)}}function v(_,x,M,P){P<0&&_.x===1&&(a[x]=_.x-1),M.x===0&&M.z===0&&(a[x]=P/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var aa=class extends ra{constructor(t){super(t),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ra().fromJSON(s))}return this}},pM={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=zp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=_M(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)u=i[m],f=i[m+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return oa(r,a,e,o,l,d,0),a}};function zp(i,t,e,n,s){let r,a;if(s===PM(i,t,e,n)>0)for(r=t;r<e;r+=n)a=ip(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=ip(r,i[r],i[r+1],a);return a&&pl(a,a.next)&&(ca(a),a=a.next),a}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pl(e,e.next)||Ee(e.prev,e,e.next)===0)){if(ca(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&EM(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?gM(i,n,s,r):mM(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ca(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=vM(ps(i),t,e),oa(i,t,e,n,s,r,2)):a===2&&xM(i,t,e,n,s,r):oa(ps(i),t,e,n,s,r,1);break}}}function mM(i){let t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Js(s,o,r,l,a,c,m.x,m.y)&&Ee(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gM(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ee(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,v=o>l?o>c?o:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=Ih(d,m,t,e,n),_=Ih(v,g,t,e,n),x=i.prevZ,M=i.nextZ;for(;x&&x.z>=p&&M&&M.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&Js(o,h,l,u,c,f,x.x,x.y)&&Ee(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Js(o,h,l,u,c,f,M.x,M.y)&&Ee(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&Js(o,h,l,u,c,f,x.x,x.y)&&Ee(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Js(o,h,l,u,c,f,M.x,M.y)&&Ee(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function vM(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!pl(s,r)&&Up(s,n,n.next,r)&&la(s,r)&&la(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ca(n),ca(n.next),n=i=r),n=n.next}while(n!==i);return ps(n)}function xM(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&AM(a,o)){let l=Dp(a,o);a=ps(a,a.next),l=ps(l,l.next),oa(a,t,e,n,s,r,0),oa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function _M(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=zp(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(TM(c));for(s.sort(yM),r=0;r<s.length;r++)e=MM(s[r],e);return e}function yM(i,t){return i.x-t.x}function MM(i,t){let e=bM(i,t);if(!e)return t;let n=Dp(e,i);return ps(n,n.next),ps(e,e.next)}function bM(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Js(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),la(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&SM(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function SM(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function EM(i,t,e,n){let s=i;do s.z===0&&(s.z=Ih(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wM(s)}function wM(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Ih(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function TM(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Js(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function AM(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!RM(i,t)&&(la(i,t)&&la(t,i)&&CM(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||pl(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pl(i,t){return i.x===t.x&&i.y===t.y}function Up(i,t,e,n){let s=Ro(Ee(i,t,e)),r=Ro(Ee(i,t,n)),a=Ro(Ee(e,n,i)),o=Ro(Ee(e,n,t));return!!(s!==r&&a!==o||s===0&&Ao(i,e,t)||r===0&&Ao(i,n,t)||a===0&&Ao(e,i,n)||o===0&&Ao(e,t,n))}function Ao(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ro(i){return i>0?1:i<0?-1:0}function RM(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Up(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function la(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function CM(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Dp(i,t){let e=new Lh(i.i,i.x,i.y),n=new Lh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ip(i,t,e,n){let s=new Lh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ca(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function PM(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Jr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];sp(t),rp(n,t);let a=t.length;e.forEach(sp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,rp(n,e[l]);let o=pM.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function sp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var sl=class i extends ie{constructor(t=new aa([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:IM,x,M=!1,P,E,T,D;p&&(x=p.getSpacedPoints(h),M=!0,f=!1,P=p.computeFrenetFrames(h,!1),E=new I,T=new I,D=new I),f||(g=0,d=0,m=0,v=0);let b=o.extractPoints(c),w=b.shape,F=b.holes;if(!Jr.isClockWise(w)){w=w.reverse();for(let z=0,ht=F.length;z<ht;z++){let Q=F[z];Jr.isClockWise(Q)&&(F[z]=Q.reverse())}}let it=Jr.triangulateShape(w,F),C=w;for(let z=0,ht=F.length;z<ht;z++){let Q=F[z];w=w.concat(Q)}function U(z,ht,Q){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(ht,Q)}let B=w.length,J=it.length;function Z(z,ht,Q){let ut,tt,Pt,St=z.x-ht.x,A=z.y-ht.y,S=Q.x-z.x,H=Q.y-z.y,at=St*St+A*A,ot=St*H-A*S;if(Math.abs(ot)>Number.EPSILON){let nt=Math.sqrt(at),_t=Math.sqrt(S*S+H*H),vt=ht.x-A/nt,wt=ht.y+St/nt,Lt=Q.x-H/_t,Bt=Q.y+S/_t,lt=((Lt-vt)*H-(Bt-wt)*S)/(St*H-A*S);ut=vt+St*lt-z.x,tt=wt+A*lt-z.y;let se=ut*ut+tt*tt;if(se<=2)return new rt(ut,tt);Pt=Math.sqrt(se/2)}else{let nt=!1;St>Number.EPSILON?S>Number.EPSILON&&(nt=!0):St<-Number.EPSILON?S<-Number.EPSILON&&(nt=!0):Math.sign(A)===Math.sign(H)&&(nt=!0),nt?(ut=-A,tt=St,Pt=Math.sqrt(at)):(ut=St,tt=A,Pt=Math.sqrt(at/2))}return new rt(ut/Pt,tt/Pt)}let $=[];for(let z=0,ht=C.length,Q=ht-1,ut=z+1;z<ht;z++,Q++,ut++)Q===ht&&(Q=0),ut===ht&&(ut=0),$[z]=Z(C[z],C[Q],C[ut]);let et=[],st,gt=$.concat();for(let z=0,ht=F.length;z<ht;z++){let Q=F[z];st=[];for(let ut=0,tt=Q.length,Pt=tt-1,St=ut+1;ut<tt;ut++,Pt++,St++)Pt===tt&&(Pt=0),St===tt&&(St=0),st[ut]=Z(Q[ut],Q[Pt],Q[St]);et.push(st),gt=gt.concat(st)}for(let z=0;z<g;z++){let ht=z/g,Q=d*Math.cos(ht*Math.PI/2),ut=m*Math.sin(ht*Math.PI/2)+v;for(let tt=0,Pt=C.length;tt<Pt;tt++){let St=U(C[tt],$[tt],ut);K(St.x,St.y,-Q)}for(let tt=0,Pt=F.length;tt<Pt;tt++){let St=F[tt];st=et[tt];for(let A=0,S=St.length;A<S;A++){let H=U(St[A],st[A],ut);K(H.x,H.y,-Q)}}}let j=m+v;for(let z=0;z<B;z++){let ht=f?U(w[z],gt[z],j):w[z];M?(T.copy(P.normals[0]).multiplyScalar(ht.x),E.copy(P.binormals[0]).multiplyScalar(ht.y),D.copy(x[0]).add(T).add(E),K(D.x,D.y,D.z)):K(ht.x,ht.y,0)}for(let z=1;z<=h;z++)for(let ht=0;ht<B;ht++){let Q=f?U(w[ht],gt[ht],j):w[ht];M?(T.copy(P.normals[z]).multiplyScalar(Q.x),E.copy(P.binormals[z]).multiplyScalar(Q.y),D.copy(x[z]).add(T).add(E),K(D.x,D.y,D.z)):K(Q.x,Q.y,u/h*z)}for(let z=g-1;z>=0;z--){let ht=z/g,Q=d*Math.cos(ht*Math.PI/2),ut=m*Math.sin(ht*Math.PI/2)+v;for(let tt=0,Pt=C.length;tt<Pt;tt++){let St=U(C[tt],$[tt],ut);K(St.x,St.y,u+Q)}for(let tt=0,Pt=F.length;tt<Pt;tt++){let St=F[tt];st=et[tt];for(let A=0,S=St.length;A<S;A++){let H=U(St[A],st[A],ut);M?K(H.x,H.y+x[h-1].y,x[h-1].x+Q):K(H.x,H.y,u+Q)}}}O(),L();function O(){let z=s.length/3;if(f){let ht=0,Q=B*ht;for(let ut=0;ut<J;ut++){let tt=it[ut];ft(tt[2]+Q,tt[1]+Q,tt[0]+Q)}ht=h+g*2,Q=B*ht;for(let ut=0;ut<J;ut++){let tt=it[ut];ft(tt[0]+Q,tt[1]+Q,tt[2]+Q)}}else{for(let ht=0;ht<J;ht++){let Q=it[ht];ft(Q[2],Q[1],Q[0])}for(let ht=0;ht<J;ht++){let Q=it[ht];ft(Q[0]+B*h,Q[1]+B*h,Q[2]+B*h)}}n.addGroup(z,s.length/3-z,0)}function L(){let z=s.length/3,ht=0;V(C,ht),ht+=C.length;for(let Q=0,ut=F.length;Q<ut;Q++){let tt=F[Q];V(tt,ht),ht+=tt.length}n.addGroup(z,s.length/3-z,1)}function V(z,ht){let Q=z.length;for(;--Q>=0;){let ut=Q,tt=Q-1;tt<0&&(tt=z.length-1);for(let Pt=0,St=h+g*2;Pt<St;Pt++){let A=B*Pt,S=B*(Pt+1),H=ht+ut+A,at=ht+tt+A,ot=ht+tt+S,nt=ht+ut+S;bt(H,at,ot,nt)}}}function K(z,ht,Q){l.push(z),l.push(ht),l.push(Q)}function ft(z,ht,Q){dt(z),dt(ht),dt(Q);let ut=s.length/3,tt=_.generateTopUV(n,s,ut-3,ut-2,ut-1);It(tt[0]),It(tt[1]),It(tt[2])}function bt(z,ht,Q,ut){dt(z),dt(ht),dt(ut),dt(ht),dt(Q),dt(ut);let tt=s.length/3,Pt=_.generateSideWallUV(n,s,tt-6,tt-3,tt-2,tt-1);It(Pt[0]),It(Pt[1]),It(Pt[3]),It(Pt[1]),It(Pt[2]),It(Pt[3])}function dt(z){s.push(l[z*3+0]),s.push(l[z*3+1]),s.push(l[z*3+2])}function It(z){r.push(z.x),r.push(z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return LM(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ch[s.type]().fromJSON(s)),new i(n,t.options)}},IM={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-u),new rt(f,1-m),new rt(v,1-p)]:[new rt(o,1-l),new rt(h,1-u),new rt(d,1-m),new rt(g,1-p)]}};function LM(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hr=class i extends il{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},rl=class i extends il{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var mn=class i extends ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,f=new I,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let _=[],x=p/n,M=0;p===0&&a===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let P=0;P<=e;P++){let E=P/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+x*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(E+M,1-x),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let x=h[p][_+1],M=h[p][_],P=h[p+1][_],E=h[p+1][_+1];(p!==0||a>0)&&d.push(x,M,E),(p!==n-1||l<Math.PI)&&d.push(M,P,E)}this.setIndex(d),this.setAttribute("position",new Yt(m,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ur=class i extends ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let v=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,_=(s+1)*d+m;a.push(v,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var al=class extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ue=class extends Nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mp,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},on=class extends ue{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Co(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zh=class extends fr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nd,endingEnd:nd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case id:r=t,o=2*e-n;break;case sd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case id:a=t,l=2*n-e;break;case sd:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,x=(-1-d)*g+(1.5+d)*v+.5*m,M=d*g-d*v;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+_*a[c+P]+x*a[l+P]+M*a[u+P];return r}},Uh=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Dh=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Co(e,this.TimeBufferType),this.values=Co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Co(t.times,Array),values:Co(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Io:e=this.InterpolantFactoryMethodDiscrete;break;case Lo:e=this.InterpolantFactoryMethodLinear;break;case yc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&zM(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[f+m]||v!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Lo;var ms=class extends On{};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Io;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Nh=class extends On{};Nh.prototype.ValueTypeName="color";var Fh=class extends On{};Fh.prototype.ValueTypeName="number";var Oh=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ha=class extends On{InterpolantFactoryMethodLinear(t){return new Oh(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.DefaultInterpolation=Lo;ha.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends On{};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Io;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bh=class extends On{};Bh.prototype.ValueTypeName="vector";var Hh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},UM=new Hh,kh=class{constructor(t){this.manager=t!==void 0?t:UM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};kh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},dr=class extends ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Jc=new Wt,ap=new I,op=new I,ol=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ap.setFromMatrixPosition(t.matrixWorld),e.position.copy(ap),op.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(op),e.updateMatrixWorld(),Jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var lp=new Wt,Xr=new I,Kc=new I,Vh=class extends ol{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xr),Kc.copy(n.position),Kc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Kc),n.updateMatrixWorld(),s.makeTranslation(-Xr.x,-Xr.y,-Xr.z),lp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lp)}},ll=class extends ua{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Gh=class extends ol{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Gh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var cl=class extends ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Qh="\\[\\]\\.:\\/",DM=new RegExp("["+Qh+"]","g"),tu="[^"+Qh+"]",NM="[^"+Qh.replace("\\.","")+"]",FM=/((?:WC+[\/:])*)/.source.replace("WC",tu),OM=/(WCOD+)?/.source.replace("WCOD",NM),BM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),HM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),kM=new RegExp("^"+FM+OM+BM+HM+"$"),VM=["material","materials","bones","map"],Wh=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(DM,"")}static parseTrackName(t){let e=kM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);VM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Wh;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n2=new Float32Array(1);var hl=class{constructor(t,e,n=0,s=1/0){this.ray=new sr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return qh(t,this,n,e),n.sort(cp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)qh(t[s],this,n,e);return n.sort(cp),n}};function cp(i,t){return i.distance-t.distance}function qh(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)qh(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xh);var jn=(i=0,t=0,e=0)=>new I(i,t,e),Bn=i=>new xt(i),be=i=>({value:i}),Ct={mzK:be(0),mzT:be(0),mzNoche:be(0),mzNub:be(0),mzMoj:be(0),mzLlu:be(0),mzOjo:be(new Wt),mzCaja:be(new le(-5,-6,5,5)),mzLam:be([jn(0,2.4,0),jn(0,2.4,0),jn(0,2.4,0)]),mzLamC:be(Bn("#ffd9b8")),mzFar:be([jn(0,-99,0),jn(0,-99,0),jn(0,-99,0),jn(0,-99,0)]),mzFarC:be(Bn("#ffc184")),mzSol:be(jn(0,1,0)),mzLuna:be(jn(0,-1,0)),mzSolC:be(Bn("#fff")),mzCen:be(Bn("#48a0ee")),mzHor:be(Bn("#cfeaff")),mzNuL:be(Bn("#fff")),mzNuS:be(Bn("#b9c9e6")),mzCub:be(.45),mzEsp:be(null),mzEspM:be(new Wt),mzEspK:be(0),mzGrano:be(null)},fa=`float mzH(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float mzR(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mzH(i),mzH(i+vec2(1.,0.)),f.x),mix(mzH(i+vec2(0.,1.)),mzH(i+vec2(1.,1.)),f.x),f.y);}
float mzF(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*mzR(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}
`,ml=kt;ml.lights_pars_begin+=`
uniform float mzK,mzT,mzNoche,mzNub,mzMoj,mzLlu,mzEspK;uniform mat4 mzOjo,mzEspM;uniform vec4 mzCaja;uniform vec3 mzLam[3],mzFar[4],mzLamC,mzFarC;uniform sampler2D mzEsp,mzGrano;
${fa}`;ml.lights_fragment_begin=`vec3 mzW=(mzOjo*vec4(-vViewPosition,1.)).xyz;
`+ml.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
		if(mzNub>0.)directLight.color*=1.-mzNub*smoothstep(.42,.72,mzR(mzW.xz*.17+mzT*vec2(.09,.03))*.65+mzR(mzW.xz*.43+mzT*vec2(.12,.05))*.35);`)+`
#if defined( RE_Direct ) && defined( RE_IndirectDiffuse )
if(mzK>0.){
	float lat=min(mzW.x-mzCaja.x,mzCaja.z-mzW.x),fon=mzW.z-mzCaja.y,fre=mzW.z-mzCaja.w,ad=smoothstep(-.02,.03,min(lat,fon));   // las paredes tapan; por el frente abierto la luz sale a la vereda
	ad*=fre>0.?exp(-fre*.55)*.8:1.;
	if(ad>.004)for(int i=0;i<3;i++){vec3 l=mzLam[i]-mzW;float d2=dot(l,l);directLight.visible=true;directLight.direction=normalize((viewMatrix*vec4(l,0.)).xyz);directLight.color=mzLamC*(mzK*ad*4.3/(1.4+d2*.34));RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}
	irradiance+=mzLamC*(mzK*ad*1.0);
	for(int i=0;i<4;i++){vec3 l=mzFar[i]-mzW;float d2=dot(l,l);if(d2>90.)continue;float d=sqrt(d2),k=smoothstep(.12,.75,l.y/d)*3.4/(1.+d2*.16)*(1.-smoothstep(50.,90.,d2))*(1.-smoothstep(-.02,.03,min(min(lat,fon),-fre)));if(k<.003)continue;directLight.visible=true;directLight.direction=normalize((viewMatrix*vec4(l,0.)).xyz);directLight.color=mzFarC*(mzK*k);RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}
}
#endif
`;ml.opaque_fragment+=`
#ifdef OPAQUE
gl_FragColor.a=1./gl_FragCoord.w;
#endif
`;var Hn=i=>{for(let t in Ct)i.uniforms[t]=Ct[t]};Nn.prototype.onBeforeCompile=function(i){Hn(i)};function Fp(i){let t=i.blendFunc.bind(i);return i.blendFuncSeparate=(e=>(n,s,r,a)=>e(n,s,i.ZERO,i.ONE))(i.blendFuncSeparate.bind(i)),i.blendFunc=(e,n)=>i.blendFuncSeparate(e,n,i.ZERO,i.ONE),t}var GM=`uniform vec3 mzSol,mzLuna,mzSolC,mzCen,mzHor,mzNuL,mzNuS;uniform float mzCub;
vec3 mzCielo(vec3 d){
	float y=max(d.y,0.),so=max(dot(d,mzSol),0.),lu=dot(d,mzLuna),dia=1.-mzNoche;
	vec3 c=mix(mzHor,mzCen,pow(smoothstep(0.,.62,y),.55));
	c+=mzSolC*(pow(so,6.)*.16+pow(so,40.)*.35)*(1.-mzCub*.4);
	if(mzNoche>.45){vec3 q=d*60.;vec2 g=vec2(atan(d.x,-d.z)*38.,d.y*46.),i=floor(g);float h=mzH(i+3.7);vec2 o=fract(g)-.5-.32*(vec2(mzH(i+9.1),mzH(i+21.3))*2.-1.);float t=.65+.35*sin(mzT*(1.2+h*2.5)+h*40.);c+=vec3(.86,.92,1.)*step(.72,h)*smoothstep(.13,.0,length(o))*(h-.6)*3.4*t*smoothstep(.02,.25,y)*smoothstep(.45,.95,mzNoche);}
	float disco=smoothstep(.99915,.99945,so);c=mix(c,mzSolC*7.,disco*step(0.,mzSol.y+.12));
	if(lu>.99){vec3 r=normalize(cross(vec3(0.,1.,0.),mzLuna)),a=cross(mzLuna,r);vec2 p=vec2(dot(d,r),dot(d,a))/.052;float l=length(p);c+=vec3(.55,.66,1.)*exp(-max(l-1.,0.)*1.35)*.28*mzNoche;if(l<1.04){float z=sqrt(max(0.,1.-l*l)),som=smoothstep(-.25,.55,dot(vec3(p,z),normalize(vec3(.62,.34,.5)))),cr=mzF(p*2.3+4.)*.55+mzR(p*6.5)*.2;c=mix(c,vec3(1.,.97,.9)*(1.5-cr*.95)*(.10+som)*1.25,smoothstep(1.03,.985,l)*smoothstep(.0,.5,mzNoche+.12));}}
	if(d.y>.015){vec2 p=d.xz/(d.y+.22)*1.15+mzT*vec2(.011,.003);float n=mzF(p),e=mzF(p*2.7+3.)*.32,k=smoothstep(.62-mzCub*.42,.86-mzCub*.30,n+e-.13);vec2 s=normalize(mzSol.xz-d.xz*.2+1e-4)*.16;float lz=clamp((n-mzF(p+s))*2.6+.52,0.,1.);vec3 q=mix(mzNuS,mzNuL,lz)+mzSolC*pow(so,10.)*.5*(1.-k*.6);c=mix(c,q,k*smoothstep(.015,.16,d.y)*.94);}
	return c;}
`,Op=`uniform float mzT,mzNoche;
`+fa+GM,gl=class{constructor(t){let e=new we({side:Fe,depthWrite:!1,depthTest:!0,fog:!1,uniforms:{...Ct},vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:Op+`varying vec3 vD;void main(){gl_FragColor=vec4(mzCielo(normalize(vD)),60.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.me=new At(new mn(10,32,20),e),this.me.frustumCulled=!1,this.me.renderOrder=-10,t.add(this.me)}},Np,Bp=()=>Np=Np||new we({uniforms:{...Ct},vertexShader:"varying vec3 vP;varying vec2 vU;void main(){vU=uv;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:Op+`varying vec3 vP;varying vec2 vU;void main(){vec3 v=normalize(vP-cameraPosition);vec3 d=normalize(vec3(v.x*.8+(vU.x-.5)*.35,.07+vU.y*.55+(v.y+.6)*.25,-1.));vec3 c=mzCielo(d);float r=smoothstep(.0,.02,abs(fract((vU.x*1.1+vU.y*.7+v.x*.9)*.8)-.5)-.40);c+=r*.07;gl_FragColor=vec4(c,1./gl_FragCoord.w);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),eu=[[0,"#070d30","#26306e","#9fb8ff",.8,"#7f95ec","#4a3a6e",.4,"#4a5790","#1a2250",1,1.06],[5,"#0a1138","#2d3676","#9fb8ff",.8,"#7f95ec","#4a3a6e",.4,"#4a5790","#1a2250",1,1.06],[6.2,"#3f57ad","#ffa98c","#ffae78",1.7,"#ffcab8","#a87a9a",.62,"#ffd0b0","#8d7fb8",.5,.94],[7.6,"#4aa0ea","#ffe6cc","#ffe0b4",2.7,"#eef4ff","#c9969a",.42,"#fff6ea","#b5bfe0",0,.78],[12.5,"#2683e6","#a9dbff","#fff3df",3.15,"#f2f8ff","#cf9aa0",.4,"#ffffff","#b4c6e6",0,.71],[16.6,"#348ce2","#ffeccb","#ffe2ae",3,"#fff2e4","#cf9490",.42,"#fff4e0","#c0b9d8",0,.76],[18.4,"#4e58b8","#ff9d68","#ff9a55",2.6,"#ffc0a8","#a06a94",.58,"#ffbd8c","#8a5f9e",.28,.97],[19.4,"#27296f","#e0628a","#ff8a78",1.35,"#c79ae0","#6d4a80",.55,"#ff9aa0","#4d3f82",.72,1.08],[20.6,"#0a1240","#3a3a86","#9fb8ff",.8,"#8296ec","#4a3a6e",.42,"#56609c","#1c2454",1,1.06],[24,"#070d30","#26306e","#9fb8ff",.8,"#7f95ec","#4a3a6e",.4,"#4a5790","#1a2250",1,1.06]].map(i=>i.map((t,e)=>typeof t=="string"?Bn(t):t)),vs=(i,t,e)=>i+(t-i)*e,nu=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),Et={h:9,exp:1,hemi:Bn("#fff"),suelo:Bn("#fff"),hemiK:.4,luz:Bn("#fff"),luzK:3,dir:jn(-.38,.85,.42),noche:0,llu:0,moj:0,tLlu:0,prox:0,dura:360};function Hp(i){let t=Et.h>21||Et.h<5?1.35:1;Et.h=(Et.h+i*24/Et.dura*t)%24}function vl(i){let t=Et.h,e=0;for(;eu[e+1][0]<t;)e++;let n=eu[e],s=eu[e+1],r=(t-n[0])/(s[0]-n[0]),a=(_,x)=>_.copy(n[x]).lerp(s[x],r);Ct.mzT.value=i,a(Ct.mzCen.value,1),a(Ct.mzHor.value,2),a(Et.luz,3),Et.luzK=vs(n[4],s[4],r),a(Et.hemi,5),a(Et.suelo,6),Et.hemiK=vs(n[7],s[7],r),a(Ct.mzNuL.value,8),a(Ct.mzNuS.value,9),Et.noche=vs(n[10],s[10],r),Et.exp=vs(n[11],s[11],r);let o=(t-5.7)/13.6,l=o*Math.PI,c=Ct.mzSol.value.set(Math.cos(l)*.92,Math.sin(l)*.86,-.55+Math.sin(l)*.2).normalize(),h=(t-18.6+24)%24/11.6,u=h*Math.PI,f=Ct.mzLuna.value.set(Math.cos(u)*-.62,.12+Math.sin(u)*.55,-.86).normalize();h>1.03&&f.set(0,-1,0);let d=Math.sin(Math.max(0,Math.min(1,o))*Math.PI),m=nu(.62,.82,Et.noche),v=vs(c.x*.95,.42,m),g=vs(vs(-.12,.5,nu(.15,.7,d)),.4,m);Et.dir.set(v,Math.max(.74,d*1.1),g).normalize();let p=Et.llu;if(Ct.mzSolC.value.copy(Et.luz).multiplyScalar((1-m)*(1-p*.8)),Ct.mzNoche.value=Et.noche,Ct.mzK.value=nu(.12,.72,Math.max(Et.noche,p*.45)),Ct.mzNub.value=.34*(1-Et.noche*.8)*(1-p*.7),Ct.mzLlu.value=p,Ct.mzMoj.value=Et.moj,Ct.mzCub.value=.27+.12*Math.sin(i*.011)+p*.5,p>0){let _=(x,M)=>{let P=x.r*.3+x.g*.55+x.b*.15;x.lerp(new xt(P*.82,P*.88,P),M*p)};_(Ct.mzCen.value,.75),_(Ct.mzHor.value,.7),_(Ct.mzNuL.value,.6),_(Et.luz,.5),Et.luzK*=1-.5*p,Et.hemiK*=1+.35*p,Ct.mzNuL.value.multiplyScalar(1-.3*p)}}function kp(i){Et.prox-=i,Et.prox<=0&&(Et.vaLl=!Et.vaLl,Et.prox=Et.vaLl?42:170+Math.random()*120);let t=Et.vaLl?1:0;Et.llu+=Math.max(-i*.12,Math.min(i*.12,t-Et.llu)),Et.moj+=Et.llu>.3?i*.11:-i*.022,Et.moj=Math.max(0,Math.min(1,Et.moj))}Et.prox=150;function Vp(i,t=2){let e=new ta({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1});return e.debug.checkShaderErrors=!1,e.outputColorSpace=ne,e.toneMapping=Yh,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=jh,e.setPixelRatio(Math.min(devicePixelRatio||1,t)),e}function Gp(i){let t=new Fn,e=(a,o,l,c)=>{let h=new At(new an(...c),new xe({color:new xt(a).multiplyScalar(o),side:Re}));h.position.set(...l),t.add(h)},n=new At(new mn(20,24,16),new we({side:Fe,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 c=mix(vec3(.62,.46,.44),vec3(.78,.74,.92),smoothstep(-.5,.7,p.y));gl_FragColor=vec4(c*.82,1.);}"}));t.add(n),e("#fff6ea",9,[0,12,0],[9,.2,5]),e("#ffe2f0",5,[-13,5,4],[.2,7,5]),e("#d9e6ff",5,[12,6,-5],[.2,7,6]),e("#ffffff",6,[3,7,13],[7,3,.2]);let s=new os(i),r=s.fromScene(t,.025).texture;return s.dispose(),r}var Di;function Wp(i){if(!Di){let n=new Fn,s=new At(new mn(20,24,16),new we({side:Fe,uniforms:{...Ct,uP:{value:new xt("#c98f98")}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 mzCen,mzHor,uP,mzSolC,mzSol;uniform float mzNoche;void main(){vec3 c=mix(mix(mzHor,vec3(.8,.7,.8),.45)*.8,mix(mzCen,vec3(.78,.74,.92),.5),smoothstep(0.,.8,p.y));c=mix(uP*(.62-.42*mzNoche),c,smoothstep(-.12,.10,p.y));c+=mzSolC*pow(max(dot(p,mzSol),0.),24.)*2.5;gl_FragColor=vec4(c,1.);}"}));n.add(s);let r=[],a=(o,l,c,h,u)=>{let f=new At(new an(...u),new xe({side:Re}));f.position.set(...h),n.add(f),r.push([f.material,new xt(o),new xt(l),c])};a("#fff6ea","#ffd2a8",9,[0,12,0],[9,.2,5]),a("#ffe2f0","#ff6fc0",5,[-13,5,4],[.2,7,5]),a("#d9e6ff","#5f7dff",5,[12,6,-5],[.2,7,6]),a("#ffffff","#ffc890",6,[3,7,13],[7,3,.2]),Di={s:n,L:r,g:new os(i)}}let t=Et.noche;for(let[n,s,r,a]of Di.L)n.color.copy(s).lerp(r,t).multiplyScalar(a*(1-.74*t)*(1-.3*Et.llu));let e=Di.rt;return Di.rt=Di.g.fromScene(Di.s,.025),e&&e.dispose(),Di.rt.texture}function qp(i,t=8,e=2048){let n=new pr("#fff0dc",3);n.castShadow=!0,n.shadow.mapSize.set(e,e);let s=n.shadow.camera;s.left=s.bottom=-t,s.right=s.top=t,s.near=1,s.far=32,n.shadow.bias=-4e-4,n.shadow.normalBias=.025,n.shadow.radius=4,i.add(n,n.target);let r=new dr("#fff4fb","#c98a92",.35);return i.add(r),n.hemi=r,n.seguir=(a,o)=>{let l=t*2/e;a=Math.round(a/l)*l,o=Math.round(o/l)*l,n.position.set(a+Et.dir.x*16,Et.dir.y*16,o+Et.dir.z*16),n.target.position.set(a,0,o)},n.seguir(0,0),n}var WM="precision highp float;in vec3 position;out vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",gr=(i,t={},e={})=>new al({glslVersion:No,depthTest:!1,depthWrite:!1,vertexShader:WM,fragmentShader:"precision highp float;in vec2 v;out vec4 o;uniform sampler2D uA;uniform vec2 uPx;"+i,uniforms:{uA:{value:null},uPx:{value:new rt},...t},...e}),iu=5,xl=class{constructor(t){this.R=t;let e=t.extensions.has("EXT_color_buffer_half_float")||t.extensions.has("EXT_color_buffer_float");this.anda=e,this.w=this.h=0,this.ao=!0;let n=r=>new bn(8,8,{depthBuffer:!1,minFilter:qe,magFilter:qe,type:Li,...r});this.esc=n({depthBuffer:!0,samples:4}),this.b=Array.from({length:iu},()=>n({})),this.oc=n({type:Dn}),this.oc2=n({type:Dn}),this.mFil=gr("void main(){vec3 c=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec2 d=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.);vec3 q=min(texture(uA,v+d*uPx).rgb,vec3(14.));float b=max(q.r,max(q.g,q.b)),k=1./(1.+b);q*=max(0.,b-1.02)/max(b,1e-4);c+=q*k;w+=k;}o=vec4(c/w,1.);}"),this.mBaj=gr("void main(){vec3 c=texture(uA,v).rgb*4.;for(int i=0;i<4;i++){vec2 d=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.);c+=texture(uA,v+d*uPx).rgb*2.;}o=vec4(c/12.,1.);}"),this.mSub=gr("uniform float uK;void main(){vec3 c=texture(uA,v).rgb*4.;for(int i=0;i<4;i++){vec2 d=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.);c+=texture(uA,v+d*uPx).rgb+2.*texture(uA,v+vec2(i<2?d.x:0.,i<2?0.:d.y)*(i==1?-1.:1.)*uPx*(i==2?-1.:1.)).rgb;}o=vec4(c/16.*uK,1.);}",{uK:{value:1}},{transparent:!0,blending:fi}),this.mOc=gr(`uniform vec2 uF;uniform float uR;vec3 pos(vec2 q){return vec3((q*2.-1.)*uF,-1.)*texture(uA,q).a;}
      void main(){float z=texture(uA,v).a;if(z>40.){o=vec4(1.);return;}vec3 p=pos(v);vec2 e=uPx*1.5;vec3 a=pos(v+vec2(e.x,0.))-p,b=p-pos(v-vec2(e.x,0.)),c=pos(v+vec2(0.,e.y))-p,d=p-pos(v-vec2(0.,e.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
      float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283,s=0.;for(int i=0;i<10;i++){float k=(float(i)+.5)/10.,t=g+float(i)*2.39996;vec2 q=v+vec2(cos(t),sin(t))*sqrt(k)*uR/(z*uF);vec3 w=pos(q)-p;float l=dot(w,w);s+=max(0.,dot(n,w)-.012*z*.12)/(l+.012)*max(0.,1.-l/(uR*uR*1.7));}o=vec4(clamp(1.-s*.085,0.,1.),clamp(z/40.,0.,1.),0.,1.);}`,{uF:{value:new rt},uR:{value:.42}}),this.mSua=gr("uniform vec2 uD;void main(){vec2 c=texture(uA,v).rg;float s=c.r,w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec2 q=texture(uA,v+uD*uPx*float(i)).rg;float k=exp(-abs(q.g-c.g)*260.)*(1.-abs(float(i))*.18);s+=q.r*k;w+=k;}o=vec4(s/w,c.g,0.,1.);}",{uD:{value:new rt}}),this.mFin=gr(`uniform sampler2D uB,uO;uniform float uE,uK,uN,uT,uL,uC;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      vec3 aces(vec3 c){c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
      void main(){vec3 c=texture(uA,v).rgb;float a=mix(1.,texture(uO,v).r,uC);c*=mix(vec3(.20,.09,.20),vec3(1.),a);vec3 b=texture(uB,v).rgb;c+=b*uK;
        c=aces(c*uE/.6);float g=dot(c,vec3(.3,.55,.15));
        c=mix(vec3(g),c,1.13-uL*.10);c=mix(c,c*c*(3.-2.*c),.20);                                          // más vivo y con un poco más de contraste
        c=mix(c,c*vec3(.94,.98,1.07)+vec3(.0,.004,.016)*(1.-g),uN*.7);                                       // de noche, sombras azuladas
        vec2 q=v-.5;c*=1.-dot(q,q)*(.24+.24*uN);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),c));c+=(h(gl_FragCoord.xy+fract(uT)*137.)-.5)*.013;o=vec4(c,1.);}`,{uB:{value:null},uO:{value:null},uE:{value:1},uK:{value:.6},uN:{value:0},uT:Ct.mzT,uL:{value:0},uC:{value:1}});let s=new ie;s.setAttribute("position",new qt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.q=new At(s,this.mFin),this.q.frustumCulled=!1,this.s=new Fn,this.s.add(this.q),this.c=new or,this.tam=new rt}medir(){let t=this.R.getDrawingBufferSize(this.tam),e=Math.max(16,t.x),n=Math.max(16,t.y);e===this.w&&n===this.h||(this.w=e,this.h=n,this.esc.setSize(e,n),this.R.properties.get(this.esc).__ignoreDepthValues=!0,this.b.forEach((s,r)=>s.setSize(Math.max(2,e>>r+1),Math.max(2,n>>r+1))),this.oc.setSize(e>>1,n>>1),this.oc2.setSize(e>>1,n>>1))}pasar(t,e,n){t.uniforms.uA.value=e.texture,t.uniforms.uPx.value.set(1/e.width,1/e.height),this.q.material=t,this.R.setRenderTarget(n),this.R.render(this.s,this.c)}dibujar(t,e){let n=this.R,s=this.b,r=this.mFin.uniforms;this.medir(),n.setRenderTarget(this.esc),n.render(t,e);let a=n.autoClear,o=n.shadowMap.autoUpdate;if(n.autoClear=!1,n.shadowMap.autoUpdate=!1,this.ao){let l=Math.tan(e.fov*Math.PI/360);this.mOc.uniforms.uF.value.set(l*e.aspect,l),this.pasar(this.mOc,this.esc,this.oc),this.mSua.uniforms.uD.value.set(1,0),this.pasar(this.mSua,this.oc,this.oc2),this.mSua.uniforms.uD.value.set(0,1),this.pasar(this.mSua,this.oc2,this.oc)}this.pasar(this.mFil,this.esc,s[0]);for(let l=1;l<iu;l++)this.pasar(this.mBaj,s[l-1],s[l]);for(let l=iu-1;l>0;l--)this.mSub.uniforms.uK.value=[0,.75,.8,.85,.85][l],this.pasar(this.mSub,s[l],s[l-1]);r.uB.value=s[0].texture,r.uO.value=this.oc.texture,r.uC.value=this.ao?1:0,r.uE.value=Et.exp,r.uN.value=Et.noche,r.uL.value=Et.llu,r.uK.value=.42+.3*Et.noche,this.pasar(this.mFin,this.esc,null),n.autoClear=a,n.shadowMap.autoUpdate=o}},_l=class{constructor(t,e){this.R=t,this.es=e,this.k=.5,this.activo=!0,this.cam=new ze,this.rt=new bn(8,8,{depthBuffer:!0,generateMipmaps:!0,minFilter:pi,magFilter:qe,type:Li}),this.nada=new cs(new Uint8Array([0,0,0,255]),1,1),this.nada.needsUpdate=!0,this.ses=new Wt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.v=new I,this.t=new I,Ct.mzEsp.value=this.nada,this.w=this.h=0,this.fuera=[]}paso(t){if(!this.activo){Ct.mzEspK.value=0,Ct.mzEsp.value=this.nada;return}let e=this.R,n=Math.max(64,Math.round(e.domElement.width*this.k)),s=Math.max(64,Math.round(e.domElement.height*this.k));(n!==this.w||s!==this.h)&&(this.rt.setSize(n,s),this.w=n,this.h=s);let r=this.cam,a=t.position;r.projectionMatrix.copy(t.projectionMatrix),r.projectionMatrixInverse.copy(t.projectionMatrixInverse),r.position.set(a.x,-a.y,a.z),t.getWorldDirection(this.v),this.t.copy(a).add(this.v),this.t.y*=-1,r.up.set(0,1,0).applyQuaternion(t.quaternion),r.up.y*=-1,r.lookAt(this.t),r.updateMatrixWorld(!0),Ct.mzEspM.value.copy(this.ses).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let o=this.fuera.map(l=>l.visible);for(let l of this.fuera)l.visible=!1;Ct.mzEsp.value=this.nada,Ct.mzEspK.value=0,Ct.mzOjo.value.copy(r.matrixWorld),e.setRenderTarget(this.rt),e.render(this.es,r),e.setRenderTarget(null),this.fuera.forEach((l,c)=>{l.visible=o[c]}),Ct.mzEsp.value=this.rt.texture,Ct.mzEspK.value=1}};var au=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d",{willReadFrequently:!0})]},ma=7,qM=()=>(ma=ma*16807%2147483647)/2147483647,ou=(i,t)=>{let e=new je(i);return t&&(e.colorSpace=ne),e.wrapS=e.wrapT=di,e.anisotropy=8,e};function xr(i,t){let e=new Float32Array(i*i),n=1,s=0;for(let r of t){let a=Float32Array.from({length:r*r},qM),o=i/r;for(let l=0;l<i;l++){let c=l/o,h=c|0,u=c-h,f=u*u*(3-2*u),d=(h+1)%r*r,m=h*r;for(let v=0;v<i;v++){let g=v/o,p=g|0,_=g-p,x=_*_*(3-2*_),M=(p+1)%r;e[l*i+v]+=n*((a[m+p]*(1-x)+a[m+M]*x)*(1-f)+(a[d+p]*(1-x)+a[d+M]*x)*f)}}s+=n,n*=.55}for(let r=0;r<e.length;r++)e[r]/=s;return e}function yl(i,t,e){let[n,s]=au(t,t),r=s.createImageData(t,t),a=r.data;for(let o=0;o<t;o++)for(let l=0;l<t;l++){let c=(i[o*t+(l+1)%t]-i[o*t+(l+t-1)%t])*e,h=(i[(o+1)%t*t+l]-i[(o+t-1)%t*t+l])*e,u=1/Math.hypot(c,h,1),f=(o*t+l)*4;a[f]=127.5-c*u*127.5,a[f+1]=127.5+h*u*127.5,a[f+2]=127.5+u*127.5,a[f+3]=255}return s.putImageData(r,0,0),ou(n)}var ga=(i,t,e)=>{let[n,s]=au(t,t),r=s.createImageData(t,t),a=r.data;for(let o=0;o<t*t;o++){let l=e(i[o],o%t,o/t|0);a[o*4]=a[o*4+1]=a[o*4+2]=Math.max(0,Math.min(255,l*255)),a[o*4+3]=255}return s.putImageData(r,0,0),ou(n)},da=(i,t,e)=>{let[n,s]=au(i,i),r=s.createImageData(i,i),a=r.data;for(let o=0;o<i*i;o++){let l=e(t[o],o%i,o/i|0);a[o*4]=l[0],a[o*4+1]=l[1],a[o*4+2]=l[2],a[o*4+3]=255}return s.putImageData(r,0,0),ou(n,!0)},pa=i=>{let t=new xt(i),e=t.getHex();return[e>>16,e>>8&255,e&255]},vr=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function Xp(){ma=11;let i=128,t=xr(i,[8,16,32,64]);Ct.mzGrano.value=ga(t,i,e=>e)}var su={};function jp(i){if(su[i.piso])return su[i.piso];ma=21;let t=512,e=xr(t,[4,8,16,32]),n=xr(t,[32,64,128]),s=new Float32Array(t*t),r=pa(i.p1),a=pa(i.p2),o,l;if(i.piso==="espiga"){let u=new Int32Array(t*t),f=new Float32Array(t*t),d=new Float32Array(t*t);for(let v=0;v<t;v++)for(let g=0;g<t;g++){let p=g%256,_=v%256,x=0,M=0,P=0,E=_/32|0,T=((p-E*32)%256+256)%256;if(T<128)x=T,M=_%32,P=E*2+(g/256|0)*31+(v/256|0)*57;else{let b=p/32|0,w=((_-b*32+256*2-128+32*0)%256+256)%256;x=w%128,M=p%32,P=100+b*2+(w/128|0)+(g/256|0)*13+(v/256|0)*71}let D=v*t+g;u[D]=P,f[D]=x,d[D]=M}let m=v=>{let g=Math.sin(v*12.9898)*43758.5453;return g-Math.floor(g)};o=da(t,e,(v,g,p)=>{let _=p*t+g,x=m(u[_]),M=Math.sin((d[_]*.55+Math.sin(f[_]*.045+x*9)*3.2+v*7)*1.5)*.5+.5,P=Math.min(d[_],31-d[_],f[_],127-f[_]),E=Math.min(1,P/1.6);s[_]=E*.8+M*.1+n[_]*.08;let T=vr(r,a,.1+x*.62+M*.22*(1-v*.4)),D=(.55+.45*E)*(.92+n[_]*.16);return[T[0]*D,T[1]*D,T[2]*D]}),l=ga(e,t,(v,g,p)=>.3+v*.2+(1-s[p*t+g])*.35)}else{let c=i.piso==="marmol",h=128,u=c?1.4:2.6;o=da(t,e,(f,d,m)=>{let v=m*t+d,g=d%h,p=m%h,_=(d/h|0)+(m/h|0),x=Math.min(g,p,h-1-g,h-1-p),M=Math.min(1,Math.max(0,(x-u+1)/2.4)),P=Math.sin((d/h|0)*3.1+(m/h|0)*7.7)*.5+.5;s[v]=M*.9+e[v]*.04;let E=_%2?a:r;if(c){let b=Math.pow(1-Math.abs(Math.sin(d*.012+m*.019+f*5.2+P*6)),9);E=vr(E,_%2?[150,126,196]:[188,172,210],b*.75+n[v]*.12)}else E=vr(E,[255,255,255],f*.16+P*.06);let T=.965+n[v]*.06,D=c?[214,180,108]:[206,138,152];return E=[E[0]*T,E[1]*T,E[2]*T],vr(D,E,M)}),l=ga(e,t,(f,d,m)=>XM(.62,.15+f*.16,s[m*t+d]>.5?1:0))}return su[i.piso]={map:o,normalMap:yl(s,t,i.piso==="marmol"?1.6:2.4),roughnessMap:l}}var XM=(i,t,e)=>i+(t-i)*e;function va(i,t,e=0){let n=new ue(i);return n.onBeforeCompile=s=>{Hn(s),s.uniforms.mzBri={value:t},s.uniforms.mzCha={value:e},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float mzBri,mzCha;`).replace("#include <lights_physical_fragment>",`float mzAg=0.,mzPo=0.;vec3 mzQ=(mzOjo*vec4(-vViewPosition,1.)).xyz;
        if(mzCha>0.&&mzMoj>0.){mzPo=smoothstep(.50,.62,mzF(mzQ.xz*.42)+.10*mzMoj)*mzMoj*mzCha;mzAg=mzMoj*mzCha;diffuseColor.rgb*=1.-.42*mzAg;roughnessFactor=mix(mix(roughnessFactor,.34,mzAg*.8),.04,mzPo);vec3 nw=vec3(0.);
          if(mzLlu>.02)for(int i=0;i<2;i++){vec2 g=mzQ.xz*(2.6+float(i)*1.7)+float(i)*3.3,c=floor(g),f=fract(g)-.5;float h=mzH(c+float(i)*7.),t=fract(mzT*1.25+h);vec2 q=f-(vec2(mzH(c+3.1),mzH(c+8.4))-.5)*.5;float l=length(q),a=sin((l-t*.42)*44.)*smoothstep(.09,.0,abs(l-t*.42))*(1.-t)*mzLlu;nw.xz+=q/max(l,1e-3)*a*.34;}
          vec3 up=normalize((viewMatrix*vec4(nw.x,1.,nw.z,0.)).xyz);normal=normalize(mix(normal,up,max(mzPo,mzAg*.35)));}
        #include <lights_physical_fragment>`).replace("#include <opaque_fragment>",`if(mzEspK>0.){vec4 q=mzEspM*vec4(mzW.x,0.,mzW.z,1.);vec3 nw=(mzOjo*vec4(normal,0.)).xyz;vec2 uv=q.xy/q.w+nw.xz*.055;float ru=clamp(roughnessFactor,0.,1.);vec3 re=textureLod(mzEsp,uv,ru*7.5).rgb;float f=pow(1.-saturate(dot(normal,normalize(vViewPosition))),4.);float k=(mzBri*(1.-ru*.75)+mix(0.,.13,mzAg)+mzPo*.34)*(1.+f*2.6);outgoingLight=mix(outgoingLight,re,min(.8,k)*mzEspK);}
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"suelo",n}var ru;function Yp(){if(ru)return ru;ma=33;let i=512,t=xr(i,[4,8,16]),e=xr(i,[64,128,256]),n=xr(i,[16,32,64]),s={map:da(i,e,(c,h,u)=>{let f=t[u*i+h],d=74+c*62+f*26-(c>.66?-26:0);return[d*.96,d*.95,d*1.08]}),normalMap:yl(e,i,3.2),roughnessMap:ga(e,i,c=>.78+c*.2)},r=new Float32Array(i*i),a=128,o={map:da(i,t,(c,h,u)=>{let f=u*i+h,d=h%a,m=u%a,v=(h/a|0)*5+(u/a|0)*3,g=Math.min(d,m,a-1-d,a-1-m),p=Math.min(1,Math.max(0,(g-1.5)/2.5)),_=d%42.6,x=m%42.6,M=Math.min(1,Math.min(_,42.6-_,x,42.6-x)/2.4);r[f]=p*.7+M*.22+e[f]*.12;let P=(.84+Math.sin(v*4.1)*.035+c*.12+e[f]*.1)*(.62+.38*p)*(.88+.12*M);return[226*P,206*P,196*P]})};return o.normalMap=yl(r,i,2.6),o.roughnessMap=ga(e,i,c=>.62+c*.3),ru={asf:s,ver:o,pas:(c,h,u)=>{let f=pa(c),d=pa(h),m=pa(u);return{map:da(i,n,(v,g,p)=>vr(vr(f,d,v),m,t[p*i+g]*.5*e[p*i+g]*1.4)),normalMap:yl(n,i,3),roughness:1}}}}var Ml=(i,t,e)=>{let n={};for(let s in i)i[s]&&i[s].isTexture?(n[s]=i[s].clone(),n[s].repeat.set(t,e),n[s].needsUpdate=!0):n[s]=i[s];return n};function $p(i,t=1){return i.onBeforeCompile=e=>{Hn(e),e.uniforms.mzGk={value:t},e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float mzGk;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  {vec3 p=(mzOjo*vec4(-vViewPosition,1.)).xyz,b=abs((mzOjo*vec4(normal,0.)).xyz);b=pow(b,vec3(4.));b/=b.x+b.y+b.z;float g=texture2D(mzGrano,p.zy*1.3).r*b.x+texture2D(mzGrano,p.xz*1.3).r*b.y+texture2D(mzGrano,p.xy*1.3).r*b.z;float h=g*.0055*mzGk;vec3 vx=dFdx(-vViewPosition),vy=dFdy(-vViewPosition);vec3 r1=cross(vy,normal),r2=cross(normal,vx);float dt=dot(vx,r1);vec3 gr=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2);normal=normalize(abs(dt)*normal-gr);diffuseColor.rgb*=1.+(g-.5)*.11*mzGk;roughnessFactor=clamp(roughnessFactor+(g-.5)*.3*mzGk,.04,1.);}`)},i.customProgramCacheKey=()=>"grano",i}function Zp(i){return i.onBeforeCompile=t=>{Hn(t),t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  {vec2 c=floor(vec2(mzW.x+mzW.z*.7,mzW.y)*vec2(.83,.62));float h=mzH(c+2.3),on=smoothstep(h*.55+.18,h*.55+.42,mzNoche)*step(.30,h);totalEmissiveRadiance+=mix(vec3(1.,.62,.28),vec3(1.,.80,.55),mzH(c+9.))*on*(1.1+.8*h);}`)},i.customProgramCacheKey=()=>"vidrio",i}var xa=new I;function Tn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;xa.copy(t),xa[n]=0,xa.normalize();let c=.5*a/(a+o),h=1-xa.angleTo(i)/l;return Math.sign(xa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var bl=class extends an{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,l=new I,c=new I(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,m=new I,v=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),f[p+0]=Tn(m,l,"z","y",r,n),f[p+1]=1-Tn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),f[p+0]=1-Tn(m,l,"z","y",r,n),f[p+1]=1-Tn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),f[p+0]=1-Tn(m,l,"x","z",r,t),f[p+1]=Tn(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),f[p+0]=1-Tn(m,l,"x","z",r,t),f[p+1]=1-Tn(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),f[p+0]=1-Tn(m,l,"x","y",r,t),f[p+1]=1-Tn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),f[p+0]=Tn(m,l,"x","y",r,t),f[p+1]=1-Tn(m,l,"y","x",r,e);break}}};function Kp(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ie,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Jp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);let m=Jp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Jp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new t(r),o=0;for(let c=0;c<i.length;++c)a.set(i[c].array,o),o+=i[c].array.length;let l=new qt(a,e,n);return s!==void 0&&(l.gpuType=s),l}var em=[$p(new ue({vertexColors:!0,roughness:.62})),new ue({vertexColors:!0,roughness:.16,envMapIntensity:1.25}),new ue({vertexColors:!0,roughness:.22,metalness:.95,envMapIntensity:1.3}),new xe({vertexColors:!0,toneMapped:!1}),Zp(new ue({vertexColors:!0,roughness:.07,metalness:.35,envMapIntensity:1.6}))],El=em,lu=new Map,jM=(i,t,e,n,s=3)=>{n=Math.min(n,i/2-.001,t/2-.001,e/2-.001);let r=s+","+[i,t,e,n].map(a=>a.toFixed(3)).join();return lu.has(r)||lu.set(r,new bl(i,t,e,s,Math.max(.002,n))),lu.get(r).clone()},Qp=new Wt,YM=new qn,$M=new rr,Sl=new xt,Xt=class{constructor(t=!0){this.g=[[],[],[],[],[]],this.ao=t}mete(t,e,n,s,r,a,o=0,l=0,c=0,h=1){t.index&&(t=t.toNonIndexed());for(let v in t.attributes)["position","normal"].includes(v)||t.deleteAttribute(v);Qp.compose(new I(s,r,a),YM.setFromEuler($M.set(o,l,c)),new I().setScalar(h)),t.applyMatrix4(Qp),Sl.set(e);let u=t.attributes.position.count,f=new Float32Array(u*3),d=t.attributes.position,m=t.attributes.normal;for(let v=0;v<u;v++){let g=d.getY(v),p=this.ao&&n<3?(.66+.34*Math.min(1,Math.max(0,g)/.42))*(m.getY(v)<-.5?.6:1):1;f[v*3]=Sl.r*Math.pow(p,.8),f[v*3+1]=Sl.g*p,f[v*3+2]=Sl.b*Math.pow(p,.92)}return t.setAttribute("color",new qt(f,3)),this.g[n].push(t),this}caja(t,e,n,s,r,a=0,o=0,l=0,c=0,h=0,u=0,f=0){return this.mete(jM(t,e,n,s,this.seg),r,c,a,o+e/2,l,u,h,f)}cil(t,e,n,s,r=0,a=0,o=0,l=0,c=24,h=0,u=0){return this.mete(new fs(e,t,n,c),s,l,r,a+n/2,o,h,0,u)}esf(t,e,n,s,r,a=0,o=1,l=1,c=1){let h=new mn(t,20,14);return h.scale(o,l,c),this.mete(h,e,a,n,s,r)}toro(t,e,n,s,r,a,o=0,l=Math.PI/2,c=0,h=Math.PI*2){return this.mete(new ur(t,e,10,30,h),n,o,s,r,a,l,c)}torno(t,e,n=0,s=0,r=0,a=0,o=26,l=1){return this.mete(new us(t.map(c=>new rt(...c)),o),e,a,n,s,r,0,0,0,l)}fin(t=!0){let e=new ye;return this.g.forEach((n,s)=>{if(!n.length)return;let r=new At(Kp(n),em[s]);r.castShadow=t&&s!==3,r.receiveShadow=s!==3,e.add(r)}),e}},_r=["#d4122f","#ff5fa8","#ff8fb8","#7d5cff","#3aa7e8","#f2b632","#f6c3bf","#2f2a4a","#38b59b","#ff7a4d","#c33bd1","#f7f4f2"],nm=_r,yr=(i,t,e,n,s,r=1,a="#2b2735")=>(i.cil(.042*r,.04*r,.062*r,t,e,n,s,1,14),i.cil(.02*r,.017*r,.062*r,a,e,n+.062*r,s,1,12),i),tm={};function cu(i){return i%=_r.length,(tm[i]=tm[i]||yr(new Xt(!1),_r[i],0,0,0,1.7).fin()).clone()}var Ni="#fff7f2";function im(i,t=0){let e=new Xt,n=i.mesa,s=i.acento;e.caja(1.5,.055,.62,.027,n,0,.49,0,1).caja(1.4,.06,.52,.02,s,0,.43,0);for(let r of[-1,1])e.caja(.3,.43,.5,.035,n,r*.55,0,0).caja(.24,.1,.02,.01,Ni,r*.55,.28,.25).caja(.24,.1,.02,.01,Ni,r*.55,.15,.25).esf(.014,"#e5b64c",r*.55,.33,.268,2).esf(.014,"#e5b64c",r*.55,.2,.268,2);if(e.caja(.34,.055,.2,.027,s,0,.545,-.09).caja(.36,.012,.3,.006,"#ffffff",0,.545,0),t===0&&e.caja(.2,.012,.035,.005,"#e9c48f",-.42,.545,.1,0,.5).caja(.16,.01,.03,.005,"#ff8fb8",-.45,.547,.16,0,.1),t>=1){let r=t>=2?"#ffffff":"#c9b9ae";e.caja(.16,.1,.13,.025,r,-.52,.545,.08,1).caja(.1,.03,.01,.004,t>=2?"#28c4ff":"#6b6b6b",-.52,.59,.147,t>=2?3:0).cil(.014,.01,.16,t>=2?"#8b5cf6":"#8a7a70",-.38,.555,.12,1,12,0,1.2)}t>=3&&e.caja(.3,.035,.24,.016,"#ffffff",-.2,.545,-.1,1).caja(.3,.035,.24,.016,"#ffffff",-.2,.7,-.1,1).caja(.03,.16,.24,.012,"#ffffff",-.335,.56,-.1,1).caja(.03,.16,.24,.012,"#ffffff",-.065,.56,-.1,1).caja(.22,.008,.16,.003,t>=4?"#9fe8ff":"#b06bff",-.2,.692,-.1,3),t>=5&&e.cil(.03,.03,.3,"#ffffff",.4,.545,-.18,1).caja(.2,.05,.07,.02,"#ffffff",.32,.83,-.18,1).cil(.012,.012,.02,"#ff3f7f",.24,.815,-.18,3),e.cil(.016,.016,.34,"#e5b64c",.66,.545,-.22,2).esf(.075,"#fff1c9",.6,.9,-.18,3).torno([[.1,0],[.075,.09],[.02,.12]],s,.6,.87,-.18,1);for(let r=0;r<4;r++)yr(e,_r[(r*5+1)%12],-.18+r*.1+.3,.545,-.24,.8);return e.fin()}function sm(i){let t=new Xt;t.cil(.2,.2,.03,"#e5b64c",0,0,0,2).cil(.035,.035,.18,"#e5b64c",0,.02,0,2,14).caja(.46,.12,.44,.055,i.tela,0,.19,0).caja(.46,.42,.1,.05,i.tela,0,.3,-.24,0,0,-.1);for(let e of[-.12,0,.12])t.esf(.014,i.acento,e,.52,-.182,1);return t.fin()}function rm(i){let t=new Xt;for(let e=0;e<5;e++){let n=e/5*6.283;t.caja(.15,.022,.035,.01,"#cfd2dc",Math.cos(n)*.085,.035,Math.sin(n)*.085,2,-n).esf(.024,"#3a3540",Math.cos(n)*.155,.024,Math.sin(n)*.155,1)}return t.cil(.026,.026,.2,"#cfd2dc",0,.04,0,2,14).torno([[0,0],[.15,0],[.175,.025],[.175,.055],[.15,.085],[0,.09]],i.tela,0,.225,0).toro(.172,.008,"#e5b64c",0,.262,0,2),t.fin()}function am(i,t=8){let e=new Xt(!1),n=t*.15+.12;for(let s=0;s<3;s++){let r=s*.3;e.caja(n,.035,.17,.015,"#ffffff",0,r,0,1).caja(n-.06,.012,.012,.004,"#ffe2a8",0,r-.012,.07,3);for(let a=0;a<t;a++)yr(e,_r[(a*5+s*4+1)%12],-n/2+.135+a*.15,r+.035,.015,1.7,(a+s)%3?"#2b2735":"#e5b64c")}for(let s of[-1,1])e.caja(.03,.78,.03,.01,"#e5b64c",s*(n/2-.03),-.04,-.06,2);return e.fin(!1)}function om(i){let t=new Xt(!1);t.caja(1.02,1.32,.05,.16,i.acento,0,0,0,1).caja(.84,1.14,.06,.1,"#e6f3fb",0,.09,.004,1).caja(.1,.86,.062,.02,"#ffffff",-.2,.22,.005,1,0,0,-.32).caja(.05,.8,.062,.02,"#ffffff",-.04,.26,.005,1,0,0,-.32);for(let e=0;e<6;e++)for(let n of[-1,1])t.esf(.036,"#fff2c4",n*.465,.14+e*.208,.04,3);for(let e=0;e<4;e++)t.esf(.036,"#fff2c4",-.3+e*.2,1.27,.04,3);return t.fin(!1)}function lm(i){let t=new Xt;return t.cil(.2,.2,.025,"#e5b64c",0,0,0,2).cil(.025,.025,.3,"#e5b64c",0,.02,0,2,12).cil(.23,.23,.03,"#ffffff",0,.32,0,1,32),[["#ff9cc4",.1],["#8fd3f5",-.2],["#fff1a8",.3]].forEach(([e,n],s)=>t.caja(.17,.012,.22,.004,e,-.05,.35+s*.013,0,0,n)),t.cil(.03,.024,.05,"#ffffff",.12,.35,.05,1,16),t.fin()}function cm(i,t=1.4){let e=new Xt;e.caja(t,.24,.28,.06,"#ffffff",0,0,0).caja(t+.04,.04,.32,.015,i.acento,0,.2,0,1);let n=["#ff6fa8","#ffd34d","#ffffff","#c77dff","#ff8a5c"],s=Math.round(t/.13);for(let r=0;r<s;r++)for(let a of[-1,1]){let o=-t/2+.1+r*(t-.2)/(s-1),l=a*.06,c=.27+(r*7+a)%3*.035;e.esf(.07,"#4fae63",o,.24,l,0,1,.7,1).esf(.047,n[(r*3+(a>0?1:0))%5],o+.01*a,c+.035,l,0,1,.75,1).esf(.018,"#ffe28a",o+.01*a,c+.073,l,0)}return e.fin()}function hm(i){let t=new Xt;for(let e of[-1,1])t.caja(.62,.86,.03,.03,"#17131f",0,.02,e*.13,1,0,-e*.17).caja(.68,.05,.04,.015,i.acento,0,.84,e*.06,1);return t.fin()}function um(i){let t=new Xt;t.caja(.72,.2,.62,.06,i.tela,0,.1,-.42).caja(.66,.1,.54,.05,Ni,0,.27,-.4).caja(.7,.66,.15,.07,i.tela,0,.28,-.72,0,0,-.12);for(let e of[-1,1])t.caja(.13,.3,.56,.06,i.tela,e*.4,.1,-.42).caja(.12,.035,.4,.017,"#e5b64c",e*.4,.4,-.4,2);t.torno([[.2,0],[.3,.02],[.33,.2],[.3,.22],[.27,.2],[.25,.09],[0,.08]],"#ffffff",0,0,.22,1).cil(.262,.262,.01,"#7fdcf2",0,.15,.22,1).cil(.016,.016,.2,"#cfd2dc",.28,.15,.16,2).cil(.014,.014,.12,"#cfd2dc",.23,.34,.16,2,12,0,1.57);for(let[e,n,s]of[[.1,.2,.035],[-.08,.3,.028],[-.02,.12,.03],[-.14,.18,.02]])t.esf(s,"#ffffff",e,.165,n,1,1,.6,1);for(let[e,n]of[[.03,.33],[-.1,.1],[.15,.12]])t.esf(.03,"#ff7fae",e,.162,n,0,1,.3,1);return t.fin()}function fm(i){let t=new Xt,e=0;for(let n=0;n<3;n++){let s=.3+n*.24,r=.22-n*.21;t.caja(1.76,s,.22,.02,i.mesa,0,0,r).caja(1.8,.035,.24,.015,Ni,0,s,r,1).caja(1.74,.03,.012,.005,i.acento,0,s-.045,r+.112,1);for(let a=0;a<9;a++)yr(t,_r[(e++*7+n)%12],-.74+a*.185,s+.035,r,1.75,a%3?"#2b2735":"#e5b64c")}for(let n of[-.91,.91])t.caja(.06,.86,.68,.03,i.acento,n,0,0,0);return t.fin()}function dm(i){let t=new Xt;t.caja(1.6,.62,.5,.09,i.mesa,0,0,0).caja(1.7,.05,.6,.024,Ni,0,.62,0,1).caja(1.5,.04,.02,.008,i.acento,0,.08,.25,3).caja(1.5,.02,.02,.008,"#e5b64c",0,.56,.25,2),t.caja(.36,.25,.03,.014,"#2a2833",-.42,.74,-.02,1,0).caja(.32,.21,.006,.003,"#bfeaff",-.42,.76,-.04,3).caja(.06,.08,.05,.01,"#cfd2dc",-.42,.67,0,2).caja(.18,.012,.12,.005,"#cfd2dc",-.42,.67,0,2),t.torno([[.075,0],[.075,.012],[.066,.04],[.04,.062],[0,.066]],"#e5b64c",.12,.67,.12,2).esf(.014,"#e5b64c",.12,.745,.12,2),t.cil(.05,.06,.13,"#ffffff",.6,.67,0,1);for(let[e,n,s,r]of[[.6,.87,0,"#ff6fa8"],[.55,.84,.04,"#ffd34d"],[.65,.85,.03,"#ff9fd0"],[.61,.84,-.05,"#c77dff"]])t.esf(.05,r,e,n,s).esf(.035,"#5cae5f",e*.5+.3,n-.06,s*.6);return t.fin()}function pm(i){let t=new Xt;t.caja(1.7,.2,.6,.07,i.tela,0,.08,0).caja(1.7,.46,.17,.08,i.tela,0,.2,-.27);for(let e of[-1,1])t.caja(.17,.36,.62,.08,i.tela,e*.82,.08,0).cil(.02,.03,.09,"#e5b64c",e*.7,0,.2,2);return t.caja(.7,.1,.46,.05,Ni,-.36,.24,.04).caja(.7,.1,.46,.05,Ni,.36,.24,.04).caja(.28,.28,.1,.05,i.acento,-.55,.33,-.12,0,.3,-.25).caja(.28,.28,.1,.05,"#ffd34d",.56,.33,-.12,0,-.3,-.25),t.fin()}function wl(i=0,t=1){let e=new Xt;e.torno([[0,0],[.13,0],[.17,.26],[.15,.27],[.13,.22],[0,.22]],["#ffffff","#ffb8cf","#b9a4ff"][i%3],0,0,0,1);let n=["#3f9d5b","#57b86c","#2f8650"];for(let r=0;r<13;r++){let a=r*2.4,o=.06+r%4*.035,l=.52+r%5*.11,c=new mn(.12,12,8);c.scale(.55,1.55,.16),c.rotateX(.55+r%3*.28),c.rotateY(a),e.mete(c,n[r%3],0,Math.sin(a)*(o+.1),l,Math.cos(a)*(o+.1))}e.cil(.02,.015,.45,"#7a5638",0,.2,0);let s=e.fin();return s.scale.setScalar(t),s}function mm(i){let t=new Xt;t.caja(1.5,.72,.5,.06,i.mesa,0,0,0).caja(1.58,.05,.58,.024,Ni,0,.72,0,1).caja(.42,.42,.32,.05,"#ff5f86",-.4,.77,-.04,1).caja(.3,.1,.02,.008,"#2b2735",-.4,1.03,.125,1).cil(.03,.03,.05,"#cfd2dc",-.4,.93,.1,2);for(let e=0;e<4;e++)t.cil(.04,.052,.08,["#fff","#ffd3e2","#d9ccff","#fff"][e],.02+e*.13,.77,.08,1,18);t.cil(.17,.17,.015,"#e5b64c",.5,.86,-.1,2).cil(.02,.04,.1,"#e5b64c",.5,.77,-.1,2);for(let e=0;e<6;e++){let n=e/6*6.28;t.esf(.045,["#ff9fc4","#fff","#c98b5b"][e%3],.5+Math.cos(n)*.1,.91,-.1+Math.sin(n)*.1,0,1,.75,1)}return t.fin()}function gm(i){let t=new Xt;t.caja(2.16,.3,.98,.13,i,0,.17,0,1).caja(2,.2,.92,.1,i,0,.38,0,1).caja(1.18,.36,.8,.15,"#26324a",-.08,.52,0,4).caja(.92,.07,.76,.035,i,-.1,.84,0,1);for(let n of[-.385,.385])for(let[s,r]of[[-.6,.42],[-.08,0],[.42,-.52]])t.caja(.06,.36,.045,.015,i,s,.52,n,1,0,0,r);t.caja(.1,.12,.92,.04,"#e8eaf0",1.06,.19,0,2).caja(.1,.12,.92,.04,"#e8eaf0",-1.06,.19,0,2).caja(.03,.09,.36,.01,"#1c1d28",1.085,.33,0,1).caja(.02,.09,.26,.008,"#f4f4f4",-1.115,.22,0,0);for(let n of[-.5,.5])t.caja(.12,.07,.07,.025,i,.42,.56,n,1).caja(1.1,.02,.012,.004,"#e8eaf0",0,.36,n*.985,2).caja(.12,.025,.02,.008,"#e8eaf0",-.12,.44,n*.94,2);for(let n of[-.65,.65])for(let s of[-.45,.45]){t.cil(.2,.2,.13,"#1d1b24",n,.135,s,0,26,Math.PI/2).cil(.125,.125,.14,"#dfe2ea",n,.13,s,2,18,Math.PI/2);for(let r=0;r<5;r++)t.caja(.035,.19,.145,.008,"#7f8490",n,.1,s,2,0,0,r*.628)}for(let n of[-.33,.33])t.esf(.085,"#fff3cf",1.05,.42,n,3,.45,.85,1.1).caja(.03,.09,.2,.012,"#ff4a4a",-1.02,.42,n,3);return t.fin()}function vm(){let i=new Xt(!1);return i.mete(new ds(.2,.3,4,1),"#ffd21f",1,0,.15,0,Math.PI,Math.PI/4).caja(.13,.26,.13,.03,"#ffd21f",0,.28,0,1),i.fin()}function xm(){let i=new Xt(!1);return i.caja(.42,.32,.42,.04,"#8b3dff",0,0,0,1).caja(.46,.1,.46,.03,"#28c4ff",0,.3,0,1).caja(.09,.41,.47,.01,"#fff",0,0,0).caja(.47,.41,.09,.01,"#fff",0,0,0).toro(.085,.026,"#fff",.08,.47,0,0,0,.5).toro(.085,.026,"#fff",-.08,.47,0,0,0,-.5),i.fin()}function _m(){let i=new Xt(!1);i.torno([[.115,0],[.125,.07],[.115,.07],[.105,0]],"#ffcf3a",0,0,0,2,20);for(let t=0;t<6;t++){let e=t/6*6.28;i.mete(new ds(.036,.1,8),"#ffcf3a",2,Math.cos(e)*.118,.11,Math.sin(e)*.118).esf(.018,t%2?"#ff4d8d":"#4dd2ff",Math.cos(e)*.118,.17,Math.sin(e)*.118,1)}return i.fin()}function Ma(i,t,e,n,s,r,a=0){i.save(),i.translate(t,e),i.rotate(a),i.scale(n,n);let o=i.createLinearGradient(-34,0,34,0);o.addColorStop(0,s),o.addColorStop(.35,r),o.addColorStop(1,s),i.fillStyle="#fff",i.beginPath(),i.roundRect(-41,-9,82,84,26),i.fill(),i.beginPath(),i.roundRect(-21,-91,42,90,14),i.fill(),i.fillStyle=o,i.beginPath(),i.roundRect(-34,-2,68,70,20),i.fill(),i.fillStyle="#2a1c3a",i.beginPath(),i.roundRect(-14,-84,28,78,9),i.fill(),i.fillStyle="rgba(255,255,255,.75)",i.beginPath(),i.roundRect(-24,8,9,34,5),i.fill(),i.fillStyle="rgba(255,255,255,.35)",i.beginPath(),i.roundRect(-8,-76,6,58,3),i.fill(),i.restore()}function ya(i,t,e,n,s){i.fillStyle=s,i.beginPath(),i.moveTo(t,e+n),i.bezierCurveTo(t-n*1.7,e-n*.1,t-n*.8,e-n*1.25,t,e-n*.4),i.bezierCurveTo(t+n*.8,e-n*1.25,t+n*1.7,e-n*.1,t,e+n),i.fill()}var Em=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new je(n);return s.colorSpace=ne,s.anisotropy=8,s},fu=5,re=()=>(fu=fu*16807%2147483647)/2147483647,Ue=new Ce,Pl=new xt,du=(i,t,e)=>(i.onBeforeCompile=n=>{Hn(n),n.vertexShader=`uniform float mzT,mzLlu;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+e)},i.customProgramCacheKey=()=>t,i),Mr,Al,br,Rl;function ZM(i,t){if(!Mr){Mr=new ie,Mr.setAttribute("position",new Yt([0,-.5,0,.34,.05,.1,0,.62,0,-.34,.05,.1],3)),Mr.setAttribute("normal",new Yt([0,0,1,.3,0,.95,0,.1,1,-.3,0,.95],3)),Mr.setIndex([0,1,2,0,2,3]),Al=du(new ue({roughness:.72,side:Re,envMapIntensity:.5}),"hoja","vec3 mzI=instanceMatrix[3].xyz;transformed.xy+=vec2(sin(mzT*2.1+mzI.x*2.3+mzI.y*3.),cos(mzT*1.7+mzI.z*2.7))*(.16+.2*mzLlu)*(position.y+.5);");let o=Al.onBeforeCompile;Al.onBeforeCompile=l=>{o(l),l.fragmentShader=l.fragmentShader.replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection = 1.0;").replace("#include <normal_fragment_begin>",kt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}let e=0,n=i.map(o=>{let l=Math.round(o[3]*o[3]*620);return e+=l,l}),s=new Ui(Mr,Al,e),r=new I,a=0;return i.forEach((o,l)=>{for(let c=0;c<n[l];c++){let h=1-2*(c+.5)/n[l],u=Math.sqrt(1-h*h),f=c*2.39996;r.set(Math.cos(f)*u,h,Math.sin(f)*u),Ue.position.set(o[0]+r.x*o[3]*(.94+re()*.16),o[1]+r.y*o[3]*(.94+re()*.16),o[2]+r.z*o[3]*(.94+re()*.16)),Ue.lookAt(Ue.position.x+r.x+(re()-.5)*.9,Ue.position.y+r.y+(re()-.5)*.9+.25,Ue.position.z+r.z+(re()-.5)*.9),Ue.rotateZ(re()*6.28),Ue.scale.setScalar(.13+re()*.07),Ue.updateMatrix(),s.setMatrixAt(a,Ue.matrix),Pl.set(o[4]).offsetHSL((re()-.5)*.035,(re()-.5)*.12,(re()-.5)*.1+r.y*.045),s.setColorAt(a++,Pl)}}),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,t.add(s),s}function hu(i,t,e,n,s,r){let a="#"+new xt(r).offsetHSL(0,.02,-.16).getHexString();i.cil(.1*s,.065*s,1*s,"#7d5a42",e,0,n,0,12).cil(.05*s,.03*s,.5*s,"#7d5a42",e+.12*s,.7*s,n,0,8,0,-.6).cil(.05*s,.03*s,.5*s,"#7d5a42",e-.12*s,.75*s,n,0,8,0,.6);let o=re()*6;for(let[l,c,h,u]of[[0,1.42,0,.52],[.36,1.2,.1,.37],[-.35,1.24,-.06,.39],[.05,1.8,-.05,.38],[0,1.18,.33,.35],[-.05,1.25,-.34,.34]]){let f=e+(l*Math.cos(o)-h*Math.sin(o))*s,d=n+(l*Math.sin(o)+h*Math.cos(o))*s;i.mete(new hr(u*s*.9,2),a,0,f,c*s,d),t.push([f,c*s,d,u*s,r])}}function JM(i,t,e){if(!br){br=new ie,br.setAttribute("position",new Yt([-.012,0,0,.012,0,0,-.008,.06,.008,.008,.06,.008,0,.125,.03],3)),br.setAttribute("normal",new Yt(Array(5).fill([0,1,.25]).flat(),3)),br.setIndex([0,1,2,2,1,3,2,3,4]),Rl=du(new ue({roughness:.8,side:Re,envMapIntensity:.35}),"pasto","vec3 mzI=instanceMatrix[3].xyz;float mzV=sin(mzT*1.9+mzI.x*1.1+mzI.z*.8)*.6+sin(mzT*3.7+mzI.x*3.1)*.25;transformed.x+=mzV*position.y*(.45+mzLlu*.5);");let a=Rl.onBeforeCompile;Rl.onBeforeCompile=o=>{a(o),o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_begin>",kt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}let n=i.reduce((a,o)=>a+o[4],0),s=new Ui(br,Rl,n),r=0;for(let[a,o,l,c,h]of i)for(let u=0;u<h;u++){let f=r%5?.16:1,d=r%5?Ue.position.x+(re()-.5)*f:a+re()*(l-a),m=r%5?Ue.position.z+(re()-.5)*f:o+re()*(c-o);Ue.position.set(Math.max(a,Math.min(l,d)),-.055,Math.max(o,Math.min(c,m))),Ue.rotation.set((re()-.5)*.5,re()*6.28,(re()-.5)*.5),Ue.scale.set(1.3,.7+re()*.9,1.3),Ue.updateMatrix(),s.setMatrixAt(r,Ue.matrix),Pl.set(t).offsetHSL((re()-.5)*.04,0,(re()-.5)*.1+.03),s.setColorAt(r++,Pl)}return s.receiveShadow=!0,s.frustumCulled=!1,e.add(s),s}var ym=[["#ffd9a8","#e8734a","#fff6ea"],["#bfe3e8","#3a8fa6","#ffffff"],["#f7b7b0","#b8475f","#fff3ec"],["#d8cdf2","#6d55b8","#ffffff"],["#f3e6c4","#4f8a5b","#fffaf0"],["#f5c56b","#a6512f","#fff6e0"],["#cfe3b8","#5a7f49","#ffffff"]];function _a(i,t,e,n,s,r,a,o){let[l,c,h]=ym[a%ym.length],u=r*2.05+.35,f=e+s/2;i.caja(n,u,s,.06,l,t,0,e).caja(n+.12,.35,s+.12,.04,h,t,0,e).caja(n+.16,.14,s+.16,.04,h,t,u,e);for(let m=1;m<r;m++)i.caja(n+.06,.08,s+.06,.02,h,t,m*2.05+.3,e);let d=Math.max(2,Math.round(n/1.35));for(let m=0;m<r;m++)for(let v=0;v<d;v++){let g=t-n/2+(v+.5)*n/d,p=m*2.05+.85;if(!m&&v===a%d){i.caja(.78,1.72,.1,.03,h,g,.02,f).caja(.62,1.6,.12,.03,c,g,.04,f).caja(.4,.5,.13,.02,"#3d5470",g,1,f,4).esf(.035,"#e5b64c",g+.22,.82,f+.075,2);continue}if(!m&&o==="local"){i.caja(n/d-.16,1.3,.06,.03,h,g,.42,f).caja(n/d-.3,1.16,.08,.02,"#3d5470",g,.49,f,4);continue}if(i.caja(.86,1.02,.1,.03,h,g,p,f).caja(.7,.86,.12,.02,"#3d5470",g,p+.08,f,4).caja(.03,.86,.14,.005,h,g,p+.08,f).caja(.7,.03,.14,.005,h,g,p+.52,f),(a+v+m)%2)i.caja(.17,.9,.05,.015,c,g-.55,p+.06,f+.03).caja(.17,.9,.05,.015,c,g+.55,p+.06,f+.03);else{i.caja(.8,.15,.2,.03,c,g,p-.12,f+.12);for(let _=-2;_<=2;_++)i.esf(.075,"#57a866",g+_*.15,p+.06,f+.13,0).esf(.04,["#ff6fa8","#ffd34d","#ffffff"][(_+9)%3],g+_*.15,p+.13,f+.15,0)}}for(let m of[-1,1])for(let v=0;v<r;v++)for(let g of[-.22,.22])i.caja(.1,.98,.8,.03,h,t+m*n/2,v*2.05+.87,e+g*s).caja(.12,.84,.66,.02,"#3d5470",t+m*n/2,v*2.05+.94,e+g*s,4);if(o==="local"){let m=Math.round(n/.3);for(let v=0;v<m;v++)i.caja(n/m,.05,.95,.015,v%2?"#ffffff":c,t-n/2+(v+.5)*n/m,1.86,f+.42,0,0,.32);i.caja(n*.8,.42,.08,.04,c,t,2.08,f+.05)}if(o==="tejas"){for(let m of[-1,1])for(let v=0;v<5;v++)i.caja(n+.4,.07,s*.125,.02,v%2?"#c8603f":"#b95336",t,u+.12+(4.4-v)*s*.062,e+m*(v+.45)*s*.112,0,0,m*.52);i.caja(n+.42,.1,.16,.04,"#a84a30",t,u+.1+s*.29,e),i.caja(.42,.9,.42,.03,l,t+n*.28,u+.2,e-s*.1).caja(.52,.1,.52,.03,h,t+n*.28,u+1.08,e-s*.1)}else{i.caja(n,.32,.1,.03,l,t,u+.1,f-.03).caja(.1,.32,s,.03,l,t-n/2+.05,u+.1,e).caja(.1,.32,s,.03,l,t+n/2-.05,u+.1,e);let m=t+(a%2?.22:-.22)*n;for(let v of[-.3,.3])for(let g of[-.3,.3])i.caja(.07,.5,.07,.02,"#8d8f9b",m+v,u+.1,e+g);i.cil(.48,.48,.62,a%3?"#e9ecf2":"#5d8fc9",m,u+.6,e,0,22).cil(.5,.1,.14,a%3?"#d3d8e2":"#4c7db6",m,u+1.22,e,0,22)}}var Cl;function KM(i,t,e){Cl=Cl||new we({uniforms:{...Ct,uL:{value:new xt}},vertexShader:"varying vec3 vW,vN;flat varying float vC;void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);vW=p.xyz;vN=normalize(mat3(instanceMatrix)*normal);vC=instanceMatrix[3].x;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float mzNoche;uniform vec3 mzHor,mzCen,mzSolC,mzSol,uL;varying vec3 vW,vN;flat varying float vC;${fa}void main(){float u=vN.x*vN.x>.5?vW.z:vW.x;vec2 g=vec2(u*1.15,vW.y*.95),i=floor(g),f=fract(g);float v=step(.24,f.x)*step(f.x,.76)*step(.26,f.y)*step(f.y,.8)*step(vN.y,.5),h=mzH(i+vC),on=step(.46,h)*smoothstep(h*.5+.1,h*.5+.4,mzNoche);vec3 b=mix(vec3(.80,.66,.74),vec3(.62,.70,.86),mzH(vec2(vC,2.)));vec3 c=b*mix(vec3(dot(uL,vec3(.3,.5,.2))),uL,.6)*(.55+.45*max(0.,dot(vN,normalize(mzSol+vec3(0.,.4,.8)))));c=mix(c,c*.6+mzCen*.18,v);float nie=clamp((-vW.z-8.)/46.,0.,1.)*.62+.16*(1.-smoothstep(0.,9.,vW.y));c=mix(c,mix(mzHor,mzCen,.25),nie);c+=vec3(1.,.70,.36)*v*on*(.5+h*.9);gl_FragColor=vec4(c,1./gl_FragCoord.w);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});let n=new an(1,1,1);n.translate(0,.5,0);let s=34,r=new Ui(n,Cl,s);for(let a=0;a<s;a++){let o=a%2,l=-38+a/s*76+(re()-.5)*2;Ue.rotation.set(0,0,0),Ue.position.set(l,-.1,-26-o*9-re()*5),Ue.scale.set(2.6+re()*2.2,4.5+re()*5+o*4.5+(re()>.8?4:0),3),Ue.updateMatrix(),r.setMatrixAt(a,Ue.matrix)}return r.frustumCulled=!1,i.add(r),r}var Mm,QM=()=>Mm=Mm||Em(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.42)"),t.addColorStop(.6,"rgba(255,255,255,.1)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)}),bm,tb=()=>bm=bm||new we({transparent:!0,depthWrite:!1,blending:fi,side:Re,uniforms:{...Ct},vertexShader:"varying vec3 vP,vN;varying float vH;void main(){vH=-position.y;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float mzK,mzT,mzLlu;uniform vec3 mzFarC;varying vec3 vP,vN;varying float vH;${fa}void main(){float b=abs(dot(normalize(vN),normalize(cameraPosition-vP))),a=pow(b,2.)*pow(max(0.,1.-vH/2.9),1.3)*smoothstep(0.,.2,vH);vec2 q=vec2(vP.x+vP.z*.6,vP.y*1.3);a*=.45+.9*mzR(q*1.2+vec2(mzT*.12,-mzT*.05))*(.6+mzR(q*2.9-vec2(mzT*.08,mzT*.1)));gl_FragColor=vec4(mzFarC*a*mzK*(.20+.14*mzLlu),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),uu,Sm;function eb(i){uu||(Sm=Em(256,512,e=>{let n=e.createLinearGradient(0,0,0,512);n.addColorStop(0,"#8b3dff"),n.addColorStop(1,"#28c4ff"),e.fillStyle=n,e.fillRect(0,0,256,512),e.strokeStyle="rgba(255,255,255,.85)",e.lineWidth=8,e.strokeRect(14,14,228,484),Ma(e,128,266,1.55,"#ff3f92","#ff9cc8"),ya(e,128,92,27,"#fff"),ya(e,128,440,27,"#fff")}),uu=du(new ue({map:Sm,side:Re,roughness:.8}),"tela","float mzA=uv.x*uv.x,mzO=sin(mzT*3.1-uv.x*4.2+uv.y*2.+modelMatrix[3].x)*.09+sin(mzT*5.3-uv.x*7.)*.03;transformed.z+=mzO*mzA*(1.+mzLlu);transformed.x-=abs(mzO)*.25*mzA;"));let t=new At(new Me(.52,1.04,14,8),uu);return t.castShadow=!0,t}function wm(i,t,e){fu=5+i.nivel*13;let n=i.raiz,{x0:s,x1:r,z0:a,z1:o,nivel:l,cols:c}=i,h=.18,u=i.puerta,f=90,d=Yp(),m=[],v=o+h,g=(C,U,B,J,Z,$)=>{let et=new At(new Me(C,U),B);return et.rotation.x=-Math.PI/2,et.position.set(J,$,Z),et.receiveShadow=!0,n.add(et),m.push(et),et},p=l===1?["#a8a27c","#c0b78c","#8f8a62"]:l===2?["#93b487","#abc796","#7f9f76"]:["#6fae58","#8cc76c","#57934a"],_=d.pas(...p);for(let[C,U]of[[-50,v+1],[v+9,v+34]])g(f,U-C,new ue({...Ml(_,f/5,(U-C)/5),envMapIntensity:.3}),0,(C+U)/2,-.06);let x=(C,U)=>va({...Ml(d.ver,C/2.2,U/2.2),roughness:1,envMapIntensity:.5},.035,.75);g(f,2.34,x(f,2.34),0,v+1.17,-.012),g(f,2.4,x(f,2.4),0,v+8.1,-.012);for(let C of[s-.8,r+.8])g(1.24,13.4,x(1.24,13.4),C,-.7,-.02);g(f,4.7,va({...Ml(d.asf,f/3,4.7/3),roughness:1,envMapIntensity:.45},.02,1),0,v+4.6,-.09),g(2.26,.4,new ue({color:t.acento,roughness:.6}),u.x,o+h/2,-.004);let M=new Xt(!1);for(let C of[v+2.36,v+6.86])M.caja(f,.12,.17,.03,"#e9e2df",0,-.1,C);for(let C=-16;C<17;C++)M.caja(1.3,.012,.1,.004,"#f4efe6",C*2.7,-.091,v+4.6);for(let C=0;C<8;C++)M.caja(.42,.012,3.9,.004,"#f4efe6",s-4.4+C*.7,-.0915,v+4.6);n.add(M.fin(!1));let P=new Xt,E=new Xt;P.seg=1;let T=[],D=l===1?["#f2a04e","#e8824a","#f0b95c"]:l===2?["#b48fe6","#c9a4ee","#8fc98f"]:["#6fc06a","#5fb072","#8ccc66"];_a(P,s-5.3,-.6,5.2,6.2,1+(l>0),1+l,"local"),_a(P,s-11.3,-.8,5.4,6,2,2+l,"tejas"),_a(P,r+5.6,-1.5,5.4,6.4,1+(l>1),5+l,"local"),_a(P,r+11.8,-1.2,5.4,6.2,2,3+l,"terraza");let b=7;for(let C=0;C<b;C++){let U=4.4+C%3*.7,B=2+((C*5+l)%3===0?1:0)+(l>1?1:0);_a(P,(C-(b-1)/2)*5.7,a-9.2-C%2*.8,U,4.4,B,C+l*2,["tejas","terraza","terraza"][(C+l)%3])}for(let C of[s-2.05,r+2.15])for(let U of[-5.6,-1.9,2.2])hu(E,T,C+re()*.3,U+re()*.3,.95+re()*.2,D[Math.floor(re()*3)]);for(let C=0;C<6+c;C++)hu(E,T,(C-(5+c)/2)*2.5,a-2.3-C%2*1.1,1.05+re()*.25,D[C%3]);for(let C of[-15,-8.6,9.4,15.5])hu(E,T,C,v+1.95,1.05,D[1]);for(let C of[s-1.62,r+1.62])for(let U=0;U<9;U++){let B=a+.3+U*1.12,J=.17+re()*.07;E.mete(new hr(J*.92,1),"#3f7f4a",0,C,J*.7,B),T.push([C,J*.75,B,J,D[(U+1)%3]])}n.add(P.fin(),E.fin()),ZM(T,n),JM([[s-2.7,a-2,s-1.45,o,2600],[r+1.45,a-2,r+2.85,o,2600],[s-2,a-3.9,r+2,a-.3,3400]],p[1],n),KM(n),i.lej=Cl;let w=new Xt;[[s-1,v+2.08,1],[r+1,v+2.08,1],[s-.8,a-1.1,0],[r+.8,a-1.1,0]].forEach(([C,U,B],J)=>{w.cil(.11,.08,.22,"#3b3350",C,0,U,1,16).cil(.045,.035,3.1,"#3b3350",C,.1,U,1,12).esf(.06,"#e5b64c",C,3.22,U,2).toro(.17,.02,"#3b3350",C,3.05,U+.17,1,0,Math.PI/2,Math.PI).cil(.17,.06,.13,"#3b3350",C,2.98,U+.34,1,18).esf(.095,"#ffe9c0",C,2.95,U+.34,3),Ct.mzFar.value[J].set(C,2.9,U+.34);let Z=new At(new fs(.08,1.25,2.9,28,4,!0).translate(0,-1.45,0),tb());if(Z.position.set(C,2.92,U+.34),Z.renderOrder=6,n.add(Z),(i.luces=i.luces||[]).push(Z),B){let $=eb(e);$.position.set(C+(J?.32:-.32),2.28,U),J||($.rotation.y=Math.PI),n.add($),w.caja(.6,.03,.03,.012,"#e5b64c",C+(J?.3:-.3),2.82,U,2),i.obs.push([C-.1,U-.1,C+.1,U+.1])}}),n.add(w.fin());let X=r-s;Ct.mzLam.value.forEach((C,U)=>C.set((U-1)*X*.31,2.55,U===1?-3.6:.9)),Ct.mzCaja.value.set(s,a,r,o),Ct.mzLamC.value.set(["#ffdcc0","#ffe0b8","#f6dcff"][l%3]);let it=new xe({map:QM(),color:"#ffe2a8",transparent:!0,depthWrite:!1,blending:fi,opacity:0});i.faros=it,i.autos=[["#ff6f8f",1,3.5],["#5cb8f2",-1,5.7],["#ffd34d",1,3.5]].map(([C,U,B],J)=>{let Z=gm(C);Z.position.set(J*13-13,-.08,v+B),U<0&&(Z.rotation.y=Math.PI);for(let $ of[-.3,.3]){let et=new At(new Me(3.4,1),it);et.rotation.x=-Math.PI/2,et.position.set(2.5,.02,$),et.renderOrder=3,Z.add(et),i.luces.push(et)}return n.add(Z),{m:Z,d:U,v:2.6+J*.45}}),i.suelos=m}var Il=class{constructor(t){let n=new cl;n.setAttribute("position",new Yt([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),n.setIndex([0,1,2,2,1,3]),n.setAttribute("aS",new hs(Float32Array.from({length:1500*4},()=>Math.random()),4)),n.instanceCount=1500,this.me=new At(n,new we({transparent:!0,depthWrite:!1,uniforms:{...Ct,uC:{value:new I}},vertexShader:"attribute vec4 aS;uniform float mzT,mzLlu;uniform vec4 mzCaja;uniform vec3 uC;varying float vA;void main(){vec3 p=vec3((aS.x-.5)*26.,0.,(aS.y-.5)*26.);p.xz=mod(p.xz-uC.xz+13.,26.)-13.+uC.xz;float y=8.5*(1.-fract(aS.z+mzT*(1.15+aS.w*.35)));vec3 a=vec3(p.x+y*.10,y,p.z),e=normalize(vec3(.10,1.,0.)),v=normalize(cross(e,cameraPosition-a));a+=e*position.y*(.42+aS.w*.3)+v*position.x*.0065;vA=mzLlu*(.35+.4*aS.w)*position.y*step(aS.w,mzLlu+.15);if(p.x>mzCaja.x-.25&&p.x<mzCaja.z+.25&&p.z>mzCaja.y-.25&&p.z<mzCaja.w+.25)a=vec3(0.,-99.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(a,1.);}",fragmentShader:`varying float vA;uniform vec3 mzHor;void main(){gl_FragColor=vec4(mix(mzHor,vec3(.85,.92,1.),.6),vA*.6);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.me.frustumCulled=!1,this.me.renderOrder=7,t.add(this.me)}paso(t,e){this.me.visible=Et.llu>.02,this.me.material.uniforms.uC.value.set(t,0,e)}};var Fi={},Sr=[],Pm=[],Im;var Ye={},Tm=i=>new xt(i),Yn=i=>i[Math.floor(Math.random()*i.length)];async function Lm(i="datos/",t=e=>e){let[e,n]=await Promise.all([fetch(t(i+"cuerpos.json")).then(r=>r.json()),fetch(t(i+"cuerpos.bin")).then(r=>r.arrayBuffer())]);Sr=e.huesos;for(let r of e.mallas){let a=new Int16Array(n,r.p,r.v*4),o=new Float32Array(r.v*3),l=new Float32Array(r.v*3),c=new Int8Array(n,r.nn,r.v*4);for(let h=0;h<r.v;h++)for(let u=0;u<3;u++)o[h*3+u]=a[h*4+u]/16e3,l[h*3+u]=c[h*4+u]/127;Fi[r.n]={v:r.v,P:o,N:l,C:new Uint8Array(n,r.c,r.v*4),J:new Uint8Array(n,r.j,r.v*4),W:new Uint8Array(n,r.w,r.v*4),T:new Uint16Array(n,r.i,r.t),dedos:r.dedos,grilla:r.grilla}}Im=nb(new ue({vertexColors:!0,roughness:.66,metalness:0,envMapIntensity:.9})),Pm=[["#5b3a22",1],["#2f6e4f",1],["#3a6ea5",1],["#4a2c18",0],["#2b2320",1]].map(([r,a])=>ib(r,a));let s=await Promise.all(["img/mise.png","img/m.png"].map(r=>new Promise(a=>{let o=new Image;o.onload=()=>a(o),o.onerror=()=>a(null),o.src=t(r)})));Ye.mise=mu(Ll(s[0])),Ye.m=mu(Ll(s[1]));for(let r of["robotLogo","robotM","logoVestido","logoRemera"])Ye[r]=pu(r);Ye.cara=[0,1,2,3,4,5].map(r=>pu("cara",r)),Ye.robotCara=[0,1,2,3].map(r=>pu("robotCara",r,4,1)),Ye.matRobot=new xe({map:sb(),transparent:!0,depthWrite:!1,toneMapped:!1})}var gu=i=>{if(!i||!i.naturalWidth)return i;let t=document.createElement("canvas");return t.width=i.naturalWidth,t.height=i.naturalHeight,t.getContext("2d").drawImage(i,0,0,t.width,t.height),t},Ll=i=>{let t=new Je(gu(i));return t.colorSpace=ne,t.anisotropy=4,t.needsUpdate=!0,t},mu=i=>new ue({map:i,transparent:!0,depthWrite:!1,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function nb(i,t=.34){return i.onBeforeCompile=e=>{Hn(e),e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float bor = pow(1. - saturate(dot(normalize(vViewPosition), normal)), 3.2); outgoingLight += diffuseColor.rgb * bor * ${t.toFixed(2)} * vec3(1.0,.93,1.06);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"blando"+t,i}function pu(i,t=0,e=3,n=2){let s=Fi[i],[r,a]=s.grilla,o=[],l=new ie;!["cara","robotCara"].includes(i)&&(e=n=1);let h=t%e,u=n-1-Math.floor(t/e);for(let m=0;m<=a;m++)for(let v=0;v<=r;v++)o.push((h+v/r)/e,(u+m/a)/n);let f=Sr[Fi[i].J[0]].a,d=Fi[i].P.slice();for(let m=0;m<d.length;m+=3)d[m]-=f[0],d[m+1]-=f[1],d[m+2]-=f[2];return l.setAttribute("position",new qt(d,3)),l.setAttribute("normal",new qt(s.N,3)),l.setAttribute("uv",new Yt(o,2)),l.setIndex(new qt(s.T,1)),l}function ib(i,t){let s=document.createElement("canvas");s.width=340*3,s.height=268*2;let r=s.getContext("2d"),a=(c,h,u)=>{let f=c<170?-1:1;if(r.save(),r.translate(c,h),r.lineCap="round",u===1||u===2){if(r.strokeStyle="#33211c",r.lineWidth=8,r.beginPath(),u===2?r.arc(0,11,22,Math.PI*1.13,Math.PI*1.87):r.arc(0,-13,23,Math.PI*.16,Math.PI*.84),r.stroke(),t){r.lineWidth=5;let g=u===2?[[20,1,31,-5],[13,-8,21,-17]]:[[19,1,30,7],[12,7,19,15]];for(let[p,_,x,M]of g)r.beginPath(),r.moveTo(p*f,_),r.lineTo(x*f,M),r.stroke()}r.restore();return}let d=u===4?1.13:u===5?.82:1;r.scale(1,d),r.fillStyle="#fff",r.beginPath(),r.ellipse(0,0,25,30,0,0,7),r.fill(),r.save(),r.clip();let m=r.createRadialGradient(0,8,2,0,0,25);m.addColorStop(0,Am(i,1.75)),m.addColorStop(.6,i),m.addColorStop(1,Am(i,.45)),r.fillStyle=m,r.beginPath(),r.ellipse(-f*1.5,1,21,25,0,0,7),r.fill(),r.fillStyle="#140c0a",r.beginPath(),r.ellipse(-f*1.5,0,11,14,0,0,7),r.fill();let v=r.createLinearGradient(0,-30,0,-8);if(v.addColorStop(0,"rgba(50,25,30,.6)"),v.addColorStop(1,"rgba(50,25,30,0)"),r.fillStyle=v,r.fillRect(-30,-32,60,26),u===5&&(r.fillStyle="rgba(0,0,0,0)"),r.restore(),r.fillStyle="#fff",r.beginPath(),r.ellipse(-8,-10,7.5,8.5,0,0,7),r.fill(),r.beginPath(),r.arc(8,11,3.8,0,7),r.fill(),r.strokeStyle="#2a1815",r.lineWidth=t?8:6,r.beginPath(),r.ellipse(0,1,26,30,0,Math.PI*1.08,Math.PI*1.92),r.stroke(),t){r.lineWidth=5.5;for(let[g,p,_,x]of[[23,-14,36,-22],[17,-23,27,-35]])r.beginPath(),r.moveTo(g*f,p),r.quadraticCurveTo(_*f*.92,p-1,_*f,x),r.stroke()}r.restore()};for(let c=0;c<6;c++){r.save(),r.translate(c%3*340,Math.floor(c/3)*268),r.beginPath(),r.rect(0,0,340,268),r.clip();let h=340/2;for(let d of[-1,1]){let m=r.createRadialGradient(h+d*104,164,2,h+d*104,164,32);m.addColorStop(0,t?"rgba(255,92,110,.42)":"rgba(235,90,80,.2)"),m.addColorStop(1,"rgba(255,92,110,0)"),r.fillStyle=m,r.fillRect(h+d*104-36,128,72,72),a(h+d*72,112,c),r.strokeStyle="rgba(60,34,26,.92)",r.lineWidth=t?7:11,r.lineCap="round",r.beginPath();let[v,g]={0:[62,58],1:[62,60],2:[56,54],3:[54,68],4:[48,46],5:[74,58]}[c];r.moveTo(h+d*50,v),r.quadraticCurveTo(h+d*74,Math.min(v,g)-10,h+d*98,g+3),r.stroke()}let u=207,f=t?"#d1435b":"#a8504a";r.lineCap="round",r.lineWidth=8,r.strokeStyle=f,c===2?(r.fillStyle="#7a1f2e",r.beginPath(),r.moveTo(h-32,u-10),r.quadraticCurveTo(h,u-4,h+32,u-10),r.quadraticCurveTo(h+24,u+25,h,u+25),r.quadraticCurveTo(h-24,u+25,h-32,u-10),r.fill(),r.save(),r.clip(),r.fillStyle="#fff",r.fillRect(h-32,u-13,64,13),r.fillStyle="#f0788c",r.beginPath(),r.ellipse(h,u+23,17,10,0,0,7),r.fill(),r.restore(),r.lineWidth=6,r.stroke()):c===4?(r.fillStyle="#7a1f2e",r.beginPath(),r.ellipse(h,u+2,11,14,0,0,7),r.fill(),r.stroke()):c===3||c===5?(r.beginPath(),r.moveTo(h-19,u+8),r.quadraticCurveTo(h,u-(c===3?9:3),h+19,u+(c===3?8:3)),r.stroke()):(r.beginPath(),r.moveTo(h-23,u-5),r.quadraticCurveTo(h,u+15,h+23,u-5),r.stroke(),t&&(r.lineWidth=6,r.beginPath(),r.moveTo(h-9,u+9),r.quadraticCurveTo(h,u+13,h+9,u+9),r.stroke())),r.restore()}let o=Ll(s),l=mu(o);return l.roughness=.5,l}var Am=(i,t)=>{let e=new xt(i);return e.r=Math.min(1,e.r*t),e.g=Math.min(1,e.g*t),e.b=Math.min(1,e.b*t),"#"+e.getHexString()};function sb(){let e=document.createElement("canvas");e.width=256*4,e.height=180;let n=e.getContext("2d");n.strokeStyle=n.fillStyle="#5ff0ff",n.shadowColor="#19c8ff",n.lineCap="round";for(let s=0;s<4;s++){let r=s*256,a=r+256/2;n.save(),n.beginPath(),n.rect(r,0,256,180),n.clip(),n.shadowBlur=16;for(let o of[-1,1])n.lineWidth=9,n.beginPath(),s===0?(n.ellipse(a+o*54,76,15,22,0,0,7),n.fill()):s===1?(n.moveTo(a+o*38,78),n.lineTo(a+o*70,78),n.stroke()):(n.arc(a+o*54,88,20,Math.PI*1.1,Math.PI*1.9),n.stroke()),n.lineWidth=6,n.beginPath(),n.arc(a+o*54,62,30,Math.PI*1.32,Math.PI*1.68),n.stroke();n.lineWidth=7,n.beginPath(),s===2?(n.moveTo(a-26,118),n.quadraticCurveTo(a,122,a+26,118),n.quadraticCurveTo(a+18,148,a,148),n.quadraticCurveTo(a-18,148,a-26,118),n.fill()):(n.arc(a,104,25,Math.PI*.2,Math.PI*.8),n.stroke()),n.restore()}return Ll(e)}function rb(i){let t=0,e=0;for(let[f]of i)t+=f.v,e+=f.T.length;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Uint8Array(t*4),o=new Uint8Array(t*4),l=new Uint16Array(e),c=0,h=0;for(let[f,d]of i){n.set(f.P,c*3),s.set(f.N,c*3),a.set(f.J,c*4),o.set(f.W,c*4);for(let m=0;m<f.T.length;m++)l[h+m]=f.T[m]+c;for(let m=0;m<f.v;m++){let v=d[f.C[m*4+1]]||d[0],g=f.C[m*4]/255,p=(c+m)*3;r[p]=v.r*Math.pow(g,.82),r[p+1]=v.g*g,r[p+2]=v.b*Math.pow(g,.95)}c+=f.v,h+=f.T.length}let u=new ie;return u.setAttribute("position",new qt(n,3)),u.setAttribute("normal",new qt(s,3)),u.setAttribute("color",new qt(r,3)),u.setAttribute("skinIndex",new qt(a,4)),u.setAttribute("skinWeight",new qt(o,4,!0)),u.setIndex(new qt(l,1)),u.boundingSphere=new Sn(new I(0,.8,0),1.3),u}function ab(){let i=Sr.map(t=>{let e=new na;return e.name=t.n,e});return Sr.forEach((t,e)=>{let n=t.p>=0?Sr[t.p].a:[0,0,0];i[e].position.set(t.a[0]-n[0],t.a[1]-n[1],t.a[2]-n[2]),t.p>=0&&i[t.p].add(i[e])}),i}var Er=class{constructor(t){let e=this.raiz=new ye,n=this.B=ab(),s=[];if(this.o=t,this.t=Math.random()*9,this.pose="quieta",this.vel=0,this.carga=0,this.cara=0,this.gesto=0,this.R=n.map(()=>[0,0,0]),this.alto=0,this.robot=!!t.robot,t.robot)s.push([Fi.robot,["#f1f2f6","#0d1018","#8d92a3","#3a3b47","#ffffff"].map(Tm)]);else{let o=[t.piel,t.ropa,t.ropa2||t.ropa,t.zapato||"#fff",t.colorPelo,t.detalle||"#ff5fa2"].map(Tm);s.push([Fi[t.cuerpo],o]),t.pelo&&s.push([Fi["pelo-"+t.pelo],o]);for(let l of t.extra||[])s.push([Fi["pelo-"+l],o])}let r=this.malla=new $o(rb(s),Im);r.castShadow=!0,r.receiveShadow=!0,r.frustumCulled=!0,r.add(n[0]),r.bind(new Zo(n)),e.add(r);let a=(o,l,c)=>{let h=new At(o,l);return h.renderOrder=2,n[c].add(h),h};t.robot?(this.mc=a(Ye.robotCara[0],Ye.matRobot,2),a(Ye.robotLogo,Ye.mise,1),a(Ye.robotM,Ye.m,2)):(this.mc=a(Ye.cara[0],Pm[t.ojos||0],2),/Delantal/.test(t.cuerpo)&&a(t.cuerpo[0]==="v"?Ye.logoVestido:Ye.logoRemera,Ye.mise,1)),e.scale.setScalar(t.escala||1)}expresion(t){this.cara=t}mover(t){this.t+=t;let e=this.t,n=Math.min(this.vel,6),s=this.R,r=this.B,a=r.map(()=>[0,0,0]),o=0,l=Math.sin,c=n>.15,h=e*(this.robot?8.4:9.4)*(.55+Math.min(n,5)*.13),u=c?Math.min(1,.45+n*.16):0,f=this.carga;if(this.pose==="sentada")a[7][0]=a[9][0]=-1.5,a[8][0]=a[10][0]=1.42,a[7][2]=.05,a[9][2]=-.05,o=-.2,a[1][0]=.05+l(e*1.7)*.012,a[3][0]=-.95,a[5][0]=-.95,a[3][2]=-.1,a[5][2]=.1,a[4][0]=-.62,a[6][0]=-.62,a[2][1]=l(e*.7)*.16,a[2][0]=.1+l(e*.9)*.05;else if(this.pose==="atiende"||this.pose==="banco")a[7][0]=a[9][0]=-1.5,a[8][0]=a[10][0]=1.5,a[7][2]=.04,a[9][2]=-.04,o=-.2,this.pose==="atiende"?(a[1][0]=.13+l(e*1.6)*.015,a[2][0]=.24+l(e*2.2)*.04,a[2][1]=l(e*.8)*.06,a[3][0]=-.92+l(e*7)*.05,a[5][0]=-.92+l(e*7.7+1)*.05,a[4][0]=-.55+l(e*9)*.09,a[6][0]=-.55,a[3][2]=-.12,a[5][2]=.12,a[4][2]=-.24+l(e*6)*.07,a[6][2]=.24):(a[1][0]=.03+l(e*1.7)*.012,a[3][0]=a[5][0]=-.62,a[4][0]=a[6][0]=-.5,a[4][2]=-.18,a[6][2]=.18,a[2][1]=l(e*.5)*.28,a[2][0]=l(e*.8)*.04);else if(this.pose==="espera")a[7][0]=a[9][0]=-1.5,a[8][0]=a[10][0]=1.42,o=-.2,a[3][0]=a[5][0]=-.7,a[4][0]=-.9,a[6][0]=-.9,a[4][2]=-.35,a[6][2]=.35,a[2][0]=.25,a[2][1]=l(e*.5)*.2;else if(c)a[7][0]=l(h)*.72*u,a[9][0]=-l(h)*.72*u,a[8][0]=Math.max(0,-Math.cos(h))*.95*u+.06,a[10][0]=Math.max(0,Math.cos(h))*.95*u+.06,o=Math.abs(Math.cos(h))*.035*u,a[0][1]=l(h)*.09*u,a[1][1]=-l(h)*.16*u,a[1][0]=.07*u,a[1][2]=Math.cos(h)*.03,a[2][1]=l(h)*.07,a[3][0]=-l(h)*.62*u,a[5][0]=l(h)*.62*u,a[4][0]=-.45*u,a[6][0]=-.45*u;else{let p=l(e*1.9)*.02;a[1][0]=p,a[2][0]=-p+l(e*.8)*.03,a[2][1]=l(e*.55)*.2,a[2][2]=l(e*.43)*.05,a[3][2]=.05+p,a[5][2]=-.05-p,a[4][0]=a[6][0]=-.14,a[0][2]=l(e*.6)*.015}f>0&&this.pose==="quieta"&&(a[3][0]=-.62,a[5][0]=-.62,a[4][0]=-1,a[6][0]=-1,a[4][2]=-.18,a[6][2]=.18,a[1][0]-=.07,a[1][1]*=.3),this.pose==="trabaja"&&(a[1][0]=.16,a[2][0]=.22+l(e*2.2)*.04,a[3][0]=-.86+l(e*7)*.05,a[5][0]=-.86+l(e*7.7+1)*.05,a[4][0]=-.62+l(e*9)*.09,a[6][0]=-.62,a[3][2]=-.12,a[5][2]=.12,a[4][2]=-.22+l(e*6)*.06,a[6][2]=.22),this.gesto>0&&(this.gesto-=t,this.tipoG==="saluda"?(a[5][0]=-.3,a[5][2]=-1.42+l(e*11)*.05,a[6][2]=-.72+l(e*11)*.34,a[6][0]=-.1,a[2][2]=-.08,this.robot&&(a[5][2]=-.42,a[5][0]=-.25,a[6][2]=-2+l(e*11)*.3)):this.tipoG==="festeja"?(a[3][2]=2.45,a[5][2]=-2.45,a[4][2]=.3,a[6][2]=-.3,a[3][0]=a[5][0]=l(e*14)*.12,this.pose==="quieta"&&(o=Math.abs(l(e*8))*.16)):this.tipoG==="mira"&&(a[3][0]=-1.25,a[4][0]=-.7,a[4][2]=-.25,a[2][0]=.3));let d=1-Math.exp(-t*(c?20:11));for(let p=0;p<r.length;p++){for(let _=0;_<3;_++)s[p][_]+=(a[p][_]-s[p][_])*d;r[p].rotation.set(s[p][0],s[p][1],s[p][2])}this.alto+=(o-this.alto)*d,r[0].position.y=Sr[0].a[1]+this.alto;let m=e*.31%1<.035,v=this.robot?this.cara===2?2:m?1:0:m&&this.cara!==2?1:this.cara,g=(this.robot?Ye.robotCara:Ye.cara)[v];this.mc.geometry!==g&&(this.mc.geometry=g)}hacer(t,e=1.4){this.tipoG=t,this.gesto=e}soltar(){this.malla.geometry.dispose(),this.raiz.removeFromParent()}},ob=["#ffd9c2","#f8c9a8","#eab38c","#d59a70","#b97a50","#8d5836","#6b4028","#ffe3d3"],Rm=["#2a1b16","#4a2c1c","#6d4226","#9a5f2e","#d9a441","#f0cf7e","#b23a2a","#1b1a22","#e58fc0","#8a6bd8"],lb=["#ff6fa8","#ffb14a","#5cc8c0","#7d8cff","#c77dff","#ff7a6b","#6fce7b","#fff0f4","#ffd85c","#3f4a78","#59b7f2","#e84a6f"],cb=["#4a68a8","#2f3a5c","#f4eee6","#3a3540","#8a6a58","#6f8fd0"],hb=["#ffffff","#ff5f86","#2c2a35","#f3c14b","#c9d4ff"];function zm(i={}){let t=Math.random()<.1,e=!t&&Math.random()<.55;return new Er({cuerpo:t?"varon":e?"vestido":"pantalon",pelo:t?"corto":Yn(["largo","largo","carre","rodete","cola","colitas","rulos","rulos"]),piel:Yn(ob),colorPelo:Yn(t?Rm.slice(0,5):Rm),ropa:Yn(lb),ropa2:Yn(cb),zapato:Yn(hb),detalle:Yn(["#ff5fa2","#f3c14b","#7d8cff","#2c2a35"]),ojos:t?3:Yn([0,1,2,4]),extra:t?Math.random()<.3?["lentes"]:[]:[Math.random()<.5?"aros":null,Math.random()<.22?"lentes":null,Math.random()<.2?"gorroMoño":null].filter(Boolean),escala:1+Math.random()*.07-.03,...i})}var Um=()=>new Er({cuerpo:"vestidoDelantal",pelo:"largo",piel:"#f8c9a8",colorPelo:"#6d3a22",ropa:"#ff6fa8",ropa2:"#ffffff",zapato:"#ffffff",detalle:"#8b5cf6",ojos:1,extra:["gorroMoño","aros"]}),Cm=[["cola","#2a1b16","#d59a70",0],["rulos","#4a2c1c","#8d5836",4],["carre","#d9a441","#ffd9c2",2],["rodete","#b23a2a","#ffe3d3",1],["colitas","#1b1a22","#f8c9a8",4],["largo","#f0cf7e","#ffd9c2",2]],Dm=(i,t)=>{let e=Cm[i%Cm.length],n={mani:["#8b5cf6","#ffffff"],recep:["#22b8e6","#ffffff"],repo:["#3f4a78","#2f3a5c"],limp:["#37b58a","#2f5c58"]}[t]||["#8b5cf6","#fff"];return new Er({cuerpo:t==="recep"||t==="mani"?"vestidoDelantal":"pantalonDelantal",pelo:e[0],colorPelo:e[1],piel:e[2],ojos:e[3],ropa:n[0],ropa2:n[1],zapato:"#ffffff",detalle:"#ffffff",extra:["aros"]})},Nm=()=>new Er({robot:!0,escala:.92});var fb=[{piso:"damero",p1:"#f6dcd0",p2:"#ee96ae",pared:"#f7a3bd",zoc:"#fbe6e0",mesa:"#fbe3d6",tela:"#f0608f",acento:"#e63a7c",fondo:"#a5dcf0",pasto:"#7cc46f"},{piso:"espiga",p1:"#d9a573",p2:"#bd8150",pared:"#86cfc0",zoc:"#f2ece4",mesa:"#f7efe8",tela:"#2fa896",acento:"#f2703c",fondo:"#ffdcc4",pasto:"#c9c3cf"},{piso:"marmol",p1:"#efe8f2",p2:"#c9b6e2",pared:"#a58be8",zoc:"#f3ecf8",mesa:"#f8f3fa",tela:"#7046dc",acento:"#d9992a",fondo:"#c9c6f2",pasto:"#d9d2ea"}],zl=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new je(n);return s.colorSpace=ne,s.anisotropy=8,s},db=()=>zl(128,128,i=>{let t=i.createRadialGradient(64,64,8,64,64,62);t.addColorStop(0,"rgba(90,30,60,.55)"),t.addColorStop(.55,"rgba(90,30,60,.28)"),t.addColorStop(1,"rgba(90,30,60,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)}),vu;function Dl(i,t,e=1){vu=vu||new xe({map:db(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let n=new At(new Me(i,t),vu);return n.rotation.x=-Math.PI/2,n.position.y=.006,n.renderOrder=1,n.scale.setScalar(e),n}var Fm=2.9,Ul=class{constructor(t,e){let n=this.T=fb[t%3],s=3+t,r=this.raiz=new ye;this.nivel=t,this.cols=s;let a=this.A=s*Fm+.5,o=this.x0=-a/2,l=this.x1=a/2,c=this.z0=-6,h=this.z1=5.1,u=h-c;this.obs=[];let f=Array.from({length:s},(L,V)=>(V-(s-1)/2)*Fm),d=[...f].sort((L,V)=>Math.abs(L)-Math.abs(V)||L-V);this.lugares=[...d.map(L=>({x:L,z:-1.1})),...d.map(L=>({x:L,z:-4.3}))],this.puerta={x:l-2.6-(t?1.2:0),z:h},this.rec={x:o+1.05,z:3,staff:{x:o+.46,z:3}},this.est={x:l-1.12,z:1.9,pick:{x:l-1.12,z:2.64}};let m=f.slice(1).map((L,V)=>(L+f[V])/2),v=[...m].sort((L,V)=>Math.abs(L)-Math.abs(V)||L-V)[0];this.hueco={sill:m[0],repo:m[m.length-1],cafe:v,muda:v};let g=o+1.95;this.cola=[];for(let L=0;L<2;L++)for(let V=0;V<Math.min(4,2+s-2);V++)this.cola.push({x:g+V*.74,z:3+L*.85,m:L});this.cola=this.cola.filter(L=>L.x<this.puerta.x-.55),t===0&&(this.cola=[0,1,2].map(L=>({x:g+L*.74,z:3})).concat([2,1,0].map(L=>({x:g+L*.74,z:3.85}))).filter(L=>L.x<this.puerta.x-.3+.5)),this.robot={x:l-.45,z:.75},this.sillones={x:o+.42,z:1.15},this.cafe={x:l-.42,z:3.85};let p=jp(n),_={};for(let L in p)_[L]=p[L].clone(),_[L].repeat.set(a/2.6,u/2.6),_[L].needsUpdate=!0;let x=new At(new Me(a,u),va({..._,roughness:1,envMapIntensity:.42,normalScale:new rt(.7,.7)},t===1?.15:.2));x.rotation.x=-Math.PI/2,x.position.z=(c+h)/2,x.receiveShadow=!0,r.add(x);let M=new Xt(!1),P=2.5,E=.18,T=(L,V,K,ft,bt,dt,It)=>M.caja(L,V,K,.03,ft,bt,dt,It);T(a+E*2,P,E,n.pared,0,0,c-E/2),T(E,P,u,n.pared,o-E/2,0,(c+h)/2),T(E,P,u,n.pared,l+E/2,0,(c+h)/2),M.caja(a+E*2+.06,.08,E+.06,.03,"#ffffff",0,P,c-E/2);for(let L of[o-E/2,l+E/2])M.caja(E+.06,.08,u,.03,"#ffffff",L,P,(c+h)/2);M.caja(a,.62,.05,.02,n.zoc,0,0,c+.02).caja(a,.05,.08,.02,n.acento,0,.62,c+.03);for(let[L,V]of[[o+.02,1],[l-.02,-1]])M.caja(.05,.62,u,.02,n.zoc,L,0,(c+h)/2).caja(.08,.05,u,.02,n.acento,L+V*.01,.62,(c+h)/2);for(let L=0;L<s*3;L++)M.caja(.7,.4,.02,.01,"#ffffff",o+.55+L*(a-1.1)/(s*3-1),.11,c+.05);let D=this.puerta,b=(L,V)=>{V-L>.1&&M.caja(V-L,.38,E,.05,"#ffffff",(L+V)/2,0,h+E/2).caja(V-L,.05,E+.05,.02,n.acento,(L+V)/2,.38,h+E/2)};b(o-E,D.x-1.06),b(D.x+1.06,l+E);for(let L of[-1,1])M.caja(.14,1,.24,.05,n.acento,D.x+L*1.13,0,h+E/2).esf(.1,"#fff3cf",D.x+L*1.13,1.1,h+E/2,3);M.caja(1.9,.02,.75,.008,n.acento,D.x,0,h-.55).caja(1.76,.024,.6,.008,"#fff",D.x,0,h-.55);for(let L=0;L<s;L++){let V=f[L];if(Math.abs(V)<.1||s%2===0&&Math.abs(V)<1.5)continue;M.caja(1.5,1.15,.05,.06,"#ffffff",V,.98,c+.01).caja(.05,.99,.08,.01,"#ffffff",V,1.06,c+.02).caja(1.6,.06,.14,.02,"#ffffff",V,.95,c+.06);let K=new At(new Me(1.34,.99),Bp());K.position.set(V,1.555,c+.042),r.add(K)}r.add(M.fin());let w=this.cartel=new ye,F=(s%2,0),X=new Xt(!1);X.caja(2.5,.98,.07,.16,"#17131f",F,1.12,c+.06,1),w.add(X.fin());let it=zl(1024,400,L=>{Ma(L,128,208,1.62,"#ff2f86","#ff9ccb",-.16),Ma(L,896,208,1.62,"#7a3df0","#c3a2ff",.16),L.font="400 262px Lilita, Fredoka, sans-serif",L.textAlign="center",L.textBaseline="middle",L.fillStyle="#ff5fae",L.shadowColor="#ff2f97";for(let V of[70,34])L.shadowBlur=V,L.fillText("Nails",512,204,590);L.shadowBlur=0,L.fillStyle="#fff3fa",L.fillText("Nails",512,204,590)}),C=new At(new Me(2.3,2.3*400/1024),new xe({map:it,transparent:!0,toneMapped:!1}));C.position.set(F,1.61,c+.15),w.add(C);let U=new Xt(!1);U.caja(2.62,.03,.03,.012,"#8b3dff",F,2.12,c+.13,3).caja(2.62,.03,.03,.012,"#28c4ff",F,1.06,c+.13,3).caja(.03,1.06,.03,.012,"#8b3dff",F-1.3,1.07,c+.13,3).caja(.03,1.06,.03,.012,"#28c4ff",F+1.3,1.07,c+.13,3),this.neon=U.fin(),this.neon.visible=!1,w.add(this.neon),r.add(w),this.viento={value:0};{let L=[],V=[],K=[],ft=["#ff4f9a","#ffd23f","#8b5cf6","#28c4ff","#ffffff"].map(ht=>new xt(ht)),bt=(ht,Q,ut,tt)=>{let Pt=Math.round(Math.hypot(ut-ht,tt-Q)/.3),St=A=>[ht+(ut-ht)*A,2.46-Math.sin(A*Pt/7%1*Math.PI)*.2,Q+(tt-Q)*A];for(let A=0;A<Pt;A++){let S=St((A+.08)/Pt),H=St((A+.92)/Pt),at=[(S[0]+H[0])/2,(S[1]+H[1])/2-.27,(S[2]+H[2])/2],ot=ft[A%5],nt=(_t,vt,wt)=>_t.map((Lt,Bt)=>Lt+(vt[Bt]-Lt)*wt);for(let _t=0;_t<4;_t++){let vt=nt(S,at,_t/4),wt=nt(H,at,_t/4),Lt=nt(S,at,(_t+1)/4),Bt=nt(H,at,(_t+1)/4);for(let[lt,se]of[[vt,_t],[Lt,_t+1],[wt,_t],[wt,_t],[Lt,_t+1],[Bt,_t+1]])L.push(...lt),V.push(ot.r,ot.g,ot.b),K.push(se/4,A)}}};bt(o+.06,c+.1,l-.06,c+.1),bt(o+.1,h-.1,o+.1,c+.1),bt(l-.1,c+.1,l-.1,h-.1);let dt=new ie;dt.setAttribute("position",new Yt(L,3)),dt.setAttribute("color",new Yt(V,3)),dt.setAttribute("fa",new Yt(K,2)),dt.computeVertexNormals();let It=new ue({vertexColors:!0,roughness:.8,side:Re});It.onBeforeCompile=ht=>{Hn(ht),ht.uniforms.vt=this.viento,ht.vertexShader=`attribute vec2 fa;uniform float vt;
`+ht.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float on=sin(vt*2.6+fa.y*.7-fa.x*1.6)*.075+sin(vt*4.3+fa.y*1.9)*.025;transformed.z+=(on+.05)*fa.x;transformed.x+=on*.6*fa.x*sign(-position.x);`)};let z=new At(dt,It);z.castShadow=!0,r.add(z)}this.poster=(L,V,K,ft)=>{let bt=new At(new Me(.8,1.05),new ue({map:L,roughness:.5}));bt.position.set(V,1.45,K),bt.rotation.y=ft,r.add(bt)};let B=(L,V,K,ft,bt,dt,It=1.35)=>{L.position.set(V,0,K),L.rotation.y=ft,r.add(L);let z=Dl(bt*It,dt*It+.2);return z.position.x=V,z.position.z=K,r.add(z),this.obs.push([V-bt/2,K-dt/2,V+bt/2,K+dt/2]),L};this.pon=B;let J=B(dm(n),this.rec.x,this.rec.z,Math.PI/2,.56,1.66),Z=new At(new Me(.95,.95*282/900),new xe({map:e.mise,transparent:!0,toneMapped:!1}));Z.position.set(0,.33,.262),J.add(Z),B(fm(n),this.est.x,this.est.z,0,1.88,.7),B(wl(0,1.1),o+.38,c+.4,0,.4,.4,2),B(wl(1,1.1),l-.38,c+.4,.8,.4,.4,2),B(wl(2,.92),l-.32,h-.27,.4,.34,.34,2);let $=zl(256,176,L=>{let V=new xt(n.tela).lerp(new xt("#ffffff"),.5).getStyle(),K=new xt(n.tela).lerp(new xt("#ffffff"),.22).getStyle();L.fillStyle=K,L.beginPath(),L.roundRect(3,3,250,170,40),L.fill(),L.strokeStyle="#fff",L.lineWidth=5,L.beginPath(),L.roundRect(14,14,228,148,31),L.stroke(),L.fillStyle=V,L.beginPath(),L.roundRect(22,22,212,132,25),L.fill(),L.save(),L.clip(),L.strokeStyle="rgba(255,255,255,.55)",L.lineWidth=3;for(let ft=-8;ft<20;ft++)L.beginPath(),L.moveTo(ft*24,0),L.lineTo(ft*24+176,176),L.moveTo(ft*24,0),L.lineTo(ft*24-176,176),L.stroke();L.restore()}),et=new ue({map:$,transparent:!0,roughness:1,envMapIntensity:.35,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,depthWrite:!1}),st=(L,V,K,ft)=>{let bt=new At(new Me(K,ft),et);bt.rotation.x=-Math.PI/2,bt.position.set(L,.004,V),bt.receiveShadow=!0,r.add(bt)};for(let L of this.lugares)st(L.x,L.z-.02,2.15,2.5);let gt=new Xt(!1);for(let L=0;L<s*7;L++)gt.esf(.045,L%2?"#fff0c0":"#ffd9ec",o+.25+L*(a-.5)/(s*7-1),P-.06,c+.06,3);for(let[L,V]of[[o+.03,1],[l-.03,-1]])for(let K=0;K<4;K++){let ft=c+1.35+K*2.55;gt.caja(.03,.03,1.9,.01,"#ffffff",L,.82,ft).caja(.03,.03,1.9,.01,"#ffffff",L,2.2,ft).caja(.03,1.4,.03,.01,"#ffffff",L,.82,ft-.95).caja(.03,1.4,.03,.01,"#ffffff",L,.82,ft+.95)}r.add(gt.fin(!1));for(let L=0;L<s-1;L++){let V=am(n,6+(t>0?1:0));V.position.set(m[L],1.02,c+.12),Math.abs(m[L])>1.44&&Math.abs(m[L])<1.46&&(V.position.x+=Math.sign(m[L])*.32,V.scale.x=.78),!(Math.abs(m[L])<.2)&&r.add(V)}for(let[L,V]of[[o+.04,Math.PI/2],[l-.04,-Math.PI/2]]){let K=om(n);K.position.set(L,.88,-4.1),K.rotation.y=V,r.add(K)}B(lm(n),o+.3,-.02,0,.34,.34,1.8),wm(this,n,e);let j=hm(n),O=new At(new Me(.52,.7),new xe({map:zl(312,420,L=>{L.strokeStyle="#ff8fc4",L.lineWidth=7,L.beginPath(),L.roundRect(14,14,284,392,26),L.stroke(),Ma(L,156,176,1.5,"#ff2f86","#ff9ccb",-.12),ya(L,66,92,19,"#ffd23f"),ya(L,246,108,24,"#ff7fc0"),L.font="400 92px Lilita, Fredoka, sans-serif",L.textAlign="center",L.textBaseline="middle",L.fillStyle="#fff3fa",L.fillText("Nails",156,344,240)}),transparent:!0}));O.position.set(0,.45,.178),O.rotation.x=-.17,j.add(O),j.position.set(D.x+1.64,0,h+E+.36),j.rotation.y=.12,r.add(j);for(let[L,V]of[[o,D.x-1.3],[D.x+2.05,l]]){let K=V-L;if(K<.7)continue;let ft=Math.max(1,Math.round(K/1.9));for(let bt=0;bt<ft;bt++){let dt=cm(n,K/ft-.22);dt.position.set(L+(bt+.5)*K/ft,0,h+E+.17),r.add(dt)}}this.mapa()}autosMover(t){for(let e of this.autos)e.m.position.x+=e.d*e.v*t,Math.abs(e.m.position.x)>21&&(e.m.position.x=-e.d*21)}quita(t){this.obs=this.obs.filter(e=>e!==t)}mapa(){let t=this.C=.2,e=.19;this.gx=this.x0-7.4,this.gz=this.z0,this.nx=Math.ceil((this.A+14.8)/t),this.nz=Math.ceil((this.z1+2.6-this.z0)/t);let n=this.M=new Uint8Array(this.nx*this.nz);for(let s=0;s<this.nz;s++)for(let r=0;r<this.nx;r++){let a=this.gx+(r+.5)*t,o=this.gz+(s+.5)*t,l=0;if(o<this.z1+.32&&((a<this.x0+e||a>this.x1-e||o<this.z0+e)&&(l=1),o>this.z1-.16&&Math.abs(a-this.puerta.x)>.86&&(l=1)),!l){for(let c of this.obs)if(a>c[0]-e&&a<c[2]+e&&o>c[1]-e&&o<c[3]+e){l=1;break}}n[s*this.nx+r]=l}}celda(t,e){let n=Math.floor((t-this.gx)/this.C),s=Math.floor((e-this.gz)/this.C);if(n=Math.max(0,Math.min(this.nx-1,n)),s=Math.max(0,Math.min(this.nz-1,s)),!this.M[s*this.nx+n])return s*this.nx+n;for(let r=1;r<9;r++){let a=-1,o=1e9;for(let l=-r;l<=r;l++)for(let c=-r;c<=r;c++){let h=n+c,u=s+l;if(h<0||u<0||h>=this.nx||u>=this.nz||this.M[u*this.nx+h])continue;let f=c*c+l*l;f<o&&(o=f,a=u*this.nx+h)}if(a>=0)return a}return s*this.nx+n}camino(t,e,n,s){let r=this.nx,a=this.celda(t,e),o=this.celda(n,s),l=new Float32Array(this.M.length).fill(1e9),c=new Int32Array(this.M.length).fill(-1),h=[],u=o%r,f=o/r|0,d=M=>Math.hypot(M%r-u,(M/r|0)-f),m=(M,P)=>{let E=h.length;for(h.push([P,M]);E;){let T=E-1>>1;if(h[T][0]<=P)break;h[E]=h[T],E=T}h[E]=[P,M]},v=()=>{let M=h[0],P=h.pop();if(h.length){let E=0;for(;;){let T=E*2+1;if(T>=h.length||(T+1<h.length&&h[T+1][0]<h[T][0]&&T++,h[T][0]>=P[0]))break;h[E]=h[T],E=T}h[E]=P}return M};for(l[a]=0,m(a,d(a));h.length;){let[,M]=v();if(M===o)break;let P=M%r,E=M/r|0;for(let T=-1;T<=1;T++)for(let D=-1;D<=1;D++){if(!D&&!T)continue;let b=P+D,w=E+T;if(b<0||w<0||b>=r||w>=this.nz)continue;let F=w*r+b;if(this.M[F]||D&&T&&(this.M[E*r+b]||this.M[w*r+P]))continue;let X=l[M]+(D&&T?1.414:1);X<l[F]-1e-4&&(l[F]=X,c[F]=M,m(F,X+d(F)))}}let g=[[n,s]],p=o;for(;p!==-1&&p!==a;)g.push([this.gx+(p%r+.5)*this.C,this.gz+((p/r|0)+.5)*this.C]),p=c[p];g.reverse();let _=[],x=[t,e];for(let M=0;M<g.length;){let P=M;for(let E=Math.min(g.length-1,M+40);E>M;E--)if(this.recto(x,g[E])){P=E;break}_.push(g[P]),x=g[P],M=P+1}return _}recto(t,e){let n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.ceil(n/.1);for(let r=1;r<=s;r++){let a=t[0]+(e[0]-t[0])*r/s,o=t[1]+(e[1]-t[1])*r/s,l=Math.floor((a-this.gx)/this.C),c=Math.floor((o-this.gz)/this.C);if(l<0||c<0||l>=this.nx||c>=this.nz||this.M[c*this.nx+l])return!1}return!0}choca(t,e){for(let n of this.obs){let s=Math.max(n[0],Math.min(n[2],t.x)),r=Math.max(n[1],Math.min(n[3],t.z)),a=t.x-s,o=t.z-r,l=Math.hypot(a,o);if(!(l>=e))if(l>1e-5)t.x=s+a/l*e,t.z=r+o/l*e;else{let c=[t.x-n[0]+e,n[2]-t.x+e,t.z-n[1]+e,n[3]-t.z+e],h=c.indexOf(Math.min(...c));h===0?t.x=n[0]-e:h===1?t.x=n[2]+e:h===2?t.z=n[1]-e:t.z=n[3]+e}}if(!t.jug&&t.z>this.z1+.1&&Math.abs(t.x-this.puerta.x)>1.06){t.z=Math.max(t.z,this.z1+.42+e);return}t.z<this.z1+.3&&(!t.jug&&t.z>this.z1-e&&Math.abs(t.x-this.puerta.x)<1.06?t.x=Math.max(this.puerta.x-1.06+e,Math.min(this.puerta.x+1.06-e,t.x)):(t.x=Math.max(this.x0+e,Math.min(this.x1-e,t.x)),t.z=Math.max(this.z0+e,t.z>this.z1-e?t.z>this.z1+.1?this.z1+.3+e:this.z1-e:t.z)))}soltar(){this.raiz.traverse(t=>{t.geometry&&t.geometry.dispose()}),this.raiz.removeFromParent()}};var Ar={};fg(Ar,{CHOCA:()=>bu,COL:()=>wr,D:()=>$n,FORMAS:()=>Ea,LISO:()=>Tr,SOLIDOS:()=>Mu,combina:()=>Zn,contorno:()=>Ol,enIdioma:()=>Ta,icono:()=>wa,nombre:()=>Hl,perfil:()=>_u,pinta:()=>Bl,porId:()=>He,silueta:()=>Aa,tono:()=>cn,url:()=>Jn});var Om={jugar:["Abrir el salón","Open the salon","Abrir o salão"],seguir:["Seguir jugando","Keep playing","Continuar"],lema:["De tu barrio al mundo","From your block to the world","Do seu bairro para o mundo"],mini:["UN MINIJUEGO DE","A MINI GAME BY","UM MINIJOGO DA"],academia:["Academia","Academy","Academia"],mejoras:["Mejoras","Upgrades","Melhorias"],liga:["Liga","League","Liga"],nivel:["Nivel","Level","Nível"],salon:["Salón","Salon","Salão"],ajustes:["Ajustes","Settings","Ajustes"],aprender:["Aprender","Learn","Aprender"],sabes:["Ya lo sabés","Learned","Já sabe"],porU:["por clienta","per client","por cliente"],falta:["Se abre en el nivel {n}","Unlocks at level {n}","Abre no nível {n}"],max:["Al máximo","Maxed out","No máximo"],academiaS:["Cada diseño nuevo se cobra más. Tus clientas ya te lo van a pedir.","Every new design pays more. Clients will start asking for it.","Cada design novo rende mais. As clientes vão pedir."],mZap:["Zapatillas","Sneakers","Tênis"],mZapD:["Caminás más rápido","You walk faster","Você anda mais rápido"],mBan:["Bandeja","Tray","Bandeja"],mBanD:["Llevás más esmaltes","Carry more polish","Leva mais esmaltes"],mMan:["Tus manos","Your hands","Suas mãos"],mManD:["Hacés las uñas más rápido","You do nails faster","Você faz unhas mais rápido"],mMaq:["Máquinas","Machines","Máquinas"],mEqu:["Capacitar al equipo","Train the team","Treinar a equipe"],mEquD:["Tus empleadas trabajan y caminan más rápido","Staff work and walk faster","A equipe trabalha e anda mais rápido"],mPre:["Aromas y mimos","Scents & treats","Aromas e mimos"],mPreD:["Propinas más grandes","Bigger tips","Gorjetas maiores"],maq0:["Lima de mano","Hand file","Lixa manual"],maq1:["Torno usado","Second-hand drill","Motor usado"],maq2:["Torno profesional","Pro drill","Motor profissional"],maq3:["Lámpara UV","UV lamp","Cabine UV"],maq4:["Cabina LED","LED station","Cabine LED"],maq5:["Láser de precisión","Precision laser","Laser de precisão"],ahora:["Ahora","Now","Agora"],pMesa:["Mesa","Nail table","Mesa"],pPedi:["Spa de pies","Foot spa","Spa dos pés"],pRecep:["Recepcionista","Receptionist","Recepcionista"],pMani:["Manicura","Manicurist","Manicure"],pRepo:["Repositora","Restocker","Repositora"],pLimp:["Limpieza","Cleaner","Limpeza"],pSill:["Sala de espera","Waiting area","Sala de espera"],pCart:["Cartel luminoso","Neon sign","Letreiro neon"],pBarra:["Barra de café","Coffee bar","Café"],pMuda:["¡Mudanza!","Move up!","Mudança!"],g1:["Andá a la recepción y recibí a tu primera clienta","Go to the front desk and greet your first client","Vá à recepção e receba sua primeira cliente"],g2:["Agarrá esmaltes del estante","Grab polish from the shelf","Pegue esmaltes na estante"],g3:["Llevá los esmaltes a la mesa","Take the polish to the table","Leve os esmaltes até a mesa"],g4:["Quedate en la mesa y hacele las uñas","Stay at the table and do her nails","Fique na mesa e faça as unhas"],g5:["¡Juntá la plata!","Collect the cash!","Pegue o dinheiro!"],g6:["Parate en el círculo para comprar","Stand on the spot to buy","Pare no círculo para comprar"],gCompra:["Juntá {p} para: {n}","Save {p} for: {n}","Junte {p} para: {n}"],gListo:["Te alcanza para: {n}","You can buy: {n}","Já dá para comprar: {n}"],gMuda:["¡Ya podés mudarte a un salón más grande!","You can move to a bigger salon!","Você já pode ir para um salão maior!"],gLimpia:["Limpiá la mesa","Clean the table","Limpe a mesa"],vip:["¡Clienta VIP! Hacele las uñas vos misma","VIP client! Do her nails yourself","Cliente VIP! Faça as unhas você mesma"],vipB:["Hacerlas a mano","Do them by hand","Fazer à mão"],paga:["paga","pays","paga"],regalo:["¡Un regalo de MISE!","A gift from MISE!","Um presente da MISE!"],regD:["Elegí uno","Pick one","Escolha um"],regX:["Todo vale doble","Double earnings","Tudo em dobro"],regM:["Un sobre con plata","A cash envelope","Um envelope com dinheiro"],regV:["Patines","Roller skates","Patins"],seg:["{n} segundos","{n} seconds","{n} segundos"],subiste:["¡Subiste al nivel {n}!","Level {n}!","Você subiu ao nível {n}!"],nuevoD:["Nuevos diseños en la Academia","New designs in the Academy","Novos designs na Academia"],genial:["¡Genial!","Great!","Ótimo!"],cerrar:["Cerrar","Close","Fechar"],mudT:["¡Te mudás!","Moving up!","De mudança!"],mudD:["Tu salón quedó chico. Te esperan un lugar más grande, más clientas y mejores precios. Todo lo que aprendiste va con vos.","You have outgrown this place. A bigger salon, more clients and better prices await. Everything you learned comes with you.","Seu salão ficou pequeno. Um lugar maior, mais clientes e preços melhores. Tudo o que aprendeu vai com você."],mudB:["Abrir el salón nuevo","Open the new salon","Abrir o novo salão"],despues:["Después","Later","Depois"],s0:["El barrio","The neighborhood","O bairro"],s1:["La avenida","The avenue","A avenida"],s2:["El shopping","The mall","O shopping"],limar:["Limá las uñas","File the nails","Lixe as unhas"],pintar:["Pintalas","Paint them","Pinte"],disenar:["Tocá cada uña para el diseño","Tap each nail for the design","Toque em cada unha para o design"],brillo:["Tocá cada uña para el brillo","Tap each nail for the top coat","Toque em cada unha para o brilho"],lampara:["Mantené apretado para secar","Hold to cure","Segure para secar"],secar:["Secar","Cure","Secar"],quedaron:["¡Quedaron hermosas!","They look gorgeous!","Ficaram lindas!"],cobrar:["Cobrar","Collect","Receber"],eForma:["Elegí la forma","Choose the shape","Escolha o formato"],eColor:["Elegí el color","Choose the color","Escolha a cor"],eDis:["Elegí el diseño","Choose the design","Escolha o design"],mostrar:["Mostrarle","Show her","Mostrar"],pedido:["Su pedido","Her order","O pedido"],vipP:["Una clienta trae su pedido","A client brought her order","Uma cliente trouxe o pedido"],vipPB:["Ver el pedido","See the order","Ver o pedido"],per0:["«Sé muy bien lo que quiero»","“I know exactly what I want”","“Sei bem o que quero”"],per1:["«Si se te ocurre algo lindo, probá»","“If you have a nice idea, try it”","“Se tiver uma ideia bonita, tente”"],per2:["«Me encanta que me sorprendan»","“I love a good surprise”","“Adoro ser surpreendida”"],pidio:["Pidió","She asked for","Ela pediu"],hiciste:["Le hiciste","You did","Você fez"],seguirB:["Seguir","Continue","Continuar"],rJusto:["¡Tal cual lo pidió!","Exactly what she asked for!","Exatamente como ela pediu!"],rJustoD:["Te pagó completo y dejó propina.","She paid in full and left a tip.","Pagou tudo e deixou gorjeta."],rEncanto:["No era lo que pidió… ¡y le encantó!","Not what she asked for… and she loves it!","Não era o pedido… e ela adorou!"],rEncantoD:["Te arriesgaste y te pagó mucho más.","You took a risk and she paid much more.","Você arriscou e ela pagou bem mais."],rMaso:["Esperaba otra cosa","She expected something else","Ela esperava outra coisa"],rMasoD:["Se las deja, pero te pagó menos.","She will keep them, but she paid less.","Vai ficar com elas, mas pagou menos."],rOdio:["No le gustó nada","She really doesn’t like them","Ela não gostou nada"],rOdioD:["Se fue enojada. Hacer lo que pide es lo seguro.","She left upset. Doing what she asks is the safe bet.","Saiu chateada. Fazer o que ela pede é o seguro."],z1:["¡Hola, soy <b>MISE</b>! ¿Sabías que existo de verdad? Soy un sistema de turnos online.","Hi, I’m <b>MISE</b>! Did you know I’m real? I’m an online booking system.","Oi, sou a <b>MISE</b>! Eu existo de verdade: sou um sistema de agendamento online."],z2:["Si hacés uñas en la vida real, te armo tu página de turnos: servicio, largo, extras y el total a la vista.","If you do nails in real life, I build your booking page. Clients book day or night.","Se você faz unhas na vida real, eu monto a sua página de agendamento."],z3:["Y les recuerdo el turno a tus clientas por WhatsApp y mail. Vos hacés uñas, yo llevo la agenda.","I also remind your clients. You do the nails, I keep the calendar.","Também lembro as clientes do horário. Você faz as unhas, eu cuido da agenda."],z4:["¿Tenés salón o atendés en tu casa? Sumate en minutos: <b>7 días gratis</b>, sin tarjeta.","Own a salon or work from home? Join in minutes: <b>7 days free</b>, no card.","Já funciona na Argentina, no Uruguai, no Chile e em mais 11 países da América."],zCola:["¡Cuánta gente! Con el MISE de verdad cada clienta reserva su horario desde el celular.","So many people! With the real MISE, each client books a time from her phone.","Quanta gente! Com a MISE de verdade cada cliente marca o horário pelo celular."],zEqui:["¡Ya tenés equipo! En el MISE de verdad cada una tiene su agenda, sin pagar de más.","You’ve got a team! In the real MISE everyone gets a calendar, at no extra cost.","Você já tem equipe! Na MISE de verdade cada uma tem a sua agenda, sem custo extra."],zProb:["MISE tiene un <b>probador de uñas</b> real: subís el diseño, una foto de tu mano y lo ves puesto.","",""],zSena:["¿Te dejaron plantada? Con MISE pedís una seña al reservar, directo a tu Mercado Pago.","",""],zNum:["En el MISE de verdad también ves tus finanzas, estadísticas y la ficha de cada clienta.","In the real MISE you also see your finances, stats and client profiles.","Na MISE de verdade você também vê finanças, estatísticas e a ficha de cada cliente."],zRub:["MISE no es sólo para uñas: también sirve para peluquerías, estética, consultorios y más.","MISE isn’t just for nails: hair salons, barbershops, practices and more.","A MISE não é só para unhas: salões, barbearias, consultórios e muito mais."],zContame:["Contame","Tell me more","Conte mais"],zNo:["Ahora no","Not now","Agora não"],zSeguir:["¿Qué más?","What else?","E o que mais?"],zAlta:["Dar de alta","Sign up",""],zVer:["Ver cómo es","See how it works","Ver como é"],zAju:["¿Hacés uñas de verdad? Conocé MISE","Do nails in real life? Meet MISE","Faz unhas de verdade? Conheça a MISE"],gRegalo:["El robot de MISE te trajo un regalo","The MISE robot has a gift for you","O robô da MISE trouxe um presente"],volviste:["¡Volviste!","Welcome back!","Você voltou!"],volvisteD:["Tu equipo siguió trabajando y juntó","Your team kept working and earned","Sua equipe continuou e ganhou"],ligaT:["Tu liga de la semana","Your league this week","Sua liga da semana"],ligaD:["Lo que ganás de lunes a domingo define tu liga.","What you earn Monday to Sunday sets your league.","O que ganha de segunda a domingo define sua liga."],ligaF:["Te faltan {p} para {l}","{p} to reach {l}","Faltam {p} para {l}"],ligaMax:["¡Estás en la liga más alta!","You are in the top league!","Você está na liga mais alta!"],mejor:["Tu mejor semana","Your best week","Sua melhor semana"],clientas:["Clientas atendidas","Clients served","Clientes atendidas"],disenos:["Diseños aprendidos","Designs learned","Designs aprendidos"],mes:["Este mes","This month","Este mês"],l0:["Bronce","Bronze","Bronze"],l1:["Plata","Silver","Prata"],l2:["Oro","Gold","Ouro"],l3:["Platino","Platinum","Platina"],l4:["Diamante","Diamond","Diamante"],sonido:["Sonidos","Sounds","Sons"],musica:["Música","Music","Música"],idioma:["Idioma","Language","Idioma"],borrar:["Empezar de cero","Start over","Começar do zero"],borrarS:["Se borra todo tu avance. ¿Empezar de cero?","This erases all your progress. Start over?","Isso apaga todo o seu progresso. Começar do zero?"],si:["Sí, borrar","Yes, erase","Sim, apagar"],no:["No, seguir igual","No, keep playing","Não, continuar"]},xs=0,ba=["es","en","pt"];function An(i){let t=ba.indexOf(String(i||"").slice(0,2));return i!==void 0&&(xs=t<0?1:t),document.documentElement.lang=ba[xs],ba[xs]}var ct=(i,t)=>{let e=Om[i]?Om[i][xs]:i;if(t)for(let n in t)e=e.replace("{"+n+"}",t[n]);return e},_s=i=>i[xs],Pe=i=>{if(i=Math.floor(i),i<1e4)return"$"+i.toLocaleString(xs===1?"en-US":"es-AR");let t=["K","M","B","T"],e=-1,n=i;for(;n>=1e3&&e<3;)n/=1e3,e++;let s=n<100?(Math.floor(n*10)/10).toString():Math.floor(n).toString();return"$"+(xs===1?s:s.replace(".",","))+t[e]};var yu=Math.PI*2,Fl=i=>()=>(i=i*16807%2147483647,(i-1)/2147483646),Oi=(i,t,e,n,s,...r)=>{let a=i.createLinearGradient(t,e,n,s);return r.forEach(([o,l])=>a.addColorStop(o,l)),a},pb=(i,t,e,n,s,r)=>{i.fillStyle=r,i.beginPath(),i.moveTo(0,0),i.lineTo(t,0),i.lineTo(t,e*(n+s)),i.quadraticCurveTo(t/2,e*(n-s),0,e*(n+s)),i.fill()},mb=(i,t,e,n,s,r="#ffd34d")=>{i.fillStyle=s;for(let a=0;a<5;a++){let o=a/5*yu-.3;i.beginPath(),i.ellipse(t+Math.cos(o)*n*.62,e+Math.sin(o)*n*.62,n*.5,n*.38,o,0,7),i.fill()}i.fillStyle=r,i.beginPath(),i.arc(t,e,n*.28,0,7),i.fill()},gb=(i,t,e,n,s)=>{i.fillStyle=s,i.beginPath(),i.moveTo(t,e+n),i.bezierCurveTo(t-n*1.7,e-n*.2,t-n*.7,e-n*1.2,t,e-n*.35),i.bezierCurveTo(t+n*.7,e-n*1.2,t+n*1.7,e-n*.2,t,e+n),i.fill()},Bm=(i,t,e,n,s)=>{i.fillStyle=s,i.beginPath();for(let r=0;r<8;r++){let a=r/8*yu,o=r%2?n*.28:n;i.lineTo(t+Math.sin(a)*o,e-Math.cos(a)*o)}i.fill()},Nl=(i,t,e,n,s,r,a=.6,o=2.4)=>{let l=Fl(s);for(let c=0;c<n;c++)i.fillStyle=r[Math.floor(l()*r.length)],i.globalAlpha=.45+l()*.55,i.beginPath(),i.arc(l()*t,l()*e,(a+l()*o)*t/128,0,7),i.fill();i.globalAlpha=1},vb="#f7cfcf",cn=(i,t)=>{i.length===4&&(i="#"+[...i.slice(1)].map(s=>s+s).join(""));let e=parseInt(i.slice(1),16),n=s=>Math.round(t<=1?s*t:255-(255-s)/t);return"#"+[e>>16,e>>8&255,e&255].map(s=>n(s).toString(16).padStart(2,"0")).join("")},wr=[["#e9b7a2","Nude","Nude","Nude"],["#d4122f","Rojo","Red","Vermelho"],["#ff5fa8","Rosa chicle","Bubblegum pink","Rosa chiclete"],["#f8c8d4","Rosa bebé","Baby pink","Rosa bebê"],["#17131c","Negro","Black","Preto"],["#f8f5f3","Blanco","White","Branco"],["#b99af0","Lila","Lilac","Lilás"],["#8ccdf2","Celeste","Sky blue","Azul claro"],["#6d0f27","Bordó","Burgundy","Vinho"],["#e6127d","Fucsia","Fuchsia","Fúcsia"],["#ff6f5e","Coral","Coral","Coral"],["#0d7a5f","Esmeralda","Emerald","Esmeralda"],["#6a35c9","Violeta","Purple","Roxo"],["#16245c","Azul noche","Midnight blue","Azul noite"]].map(([i,...t],e)=>({c:i,n:t,i:e})),Ea=[["Cuadrada","Square","Quadrada"],["Ovalada","Oval","Oval"],["Almendra","Almond","Amêndoa"],["Bailarina","Ballerina","Bailarina"],["Stiletto","Stiletto","Stiletto"]],$n=[{id:"nude",n:["Nude","Nude","Nude"],niv:1,costo:0,precio:5,f:1,b:"#e9b7a2"},{id:"rojo",n:["Rojo clásico","Classic red","Vermelho clássico"],niv:1,costo:0,precio:6,f:1,b:"#d4122f"},{id:"francesita",n:["Francesita","French tips","Francesinha"],niv:1,costo:40,precio:9,f:0,b:vb,d:(i,t,e,n)=>pb(i,t,e,.24,.075,"#fff")},{id:"chicle",n:["Rosa chicle","Bubblegum pink","Rosa chiclete"],niv:2,costo:110,precio:11,f:0,b:"#ff5fa8"},{id:"lunares",n:["Lunares","Polka dots","Bolinhas"],niv:2,costo:220,precio:14,f:1,b:"#ff8fb8",d:(i,t,e,n)=>{i.fillStyle="#fff";for(let s=0;s<8;s++)for(let r=0;r<4;r++)i.beginPath(),i.arc((r+(s%2?.75:.25))*t/3.4,(s+.5)*e/8,t*.062,0,7),i.fill()}},{id:"babyboomer",n:["Baby boomer","Baby boomer ombré","Baby boomer"],niv:3,costo:420,precio:18,f:2,b:"#f6c3bf",d:(i,t,e,n)=>{i.fillStyle=Oi(i,0,0,0,e,[0,"#fff"],[.28,"rgba(255,255,255,.9)"],[.72,"rgba(255,255,255,0)"]),i.fillRect(0,0,t,e)}},{id:"corazones",n:["Corazones","Little hearts","Corações"],niv:3,costo:700,precio:22,f:2,b:"#ffd9e2",d:(i,t,e,n)=>{[[.3,.2,.13],[.7,.36,.1],[.34,.55,.1],[.68,.72,.12]].forEach(([s,r,a])=>gb(i,s*t,r*e,a*t,"#e3123f"))}},{id:"leopardo",n:["Animal print","Leopard print","Oncinha"],niv:4,costo:1200,precio:28,f:3,b:"#e9b877",d:(i,t,e,n)=>{let s=Fl(77);for(let r=0;r<8;r++)for(let a=0;a<4;a++){let o=(a+.2+s()*.6+r%2*.4-.2)*t/3.6,l=(r+.3+s()*.5)*e/8,c=t*(.07+s()*.035);i.fillStyle=cn(n,.62),i.beginPath(),i.arc(o,l,c*.7,0,7),i.fill(),i.strokeStyle="#2f1a12",i.lineWidth=t*.04,i.lineCap="round";let h=s()*6;i.beginPath(),i.arc(o,l,c,h,h+1.9),i.stroke(),i.beginPath(),i.arc(o,l,c,h+2.7,h+4.6),i.stroke()}}},{id:"glitter",n:["Glitter","Glitter","Glitter"],niv:4,costo:1900,precio:34,f:2,b:"#e58ec2",ac:"glitter",d:(i,t,e,n)=>{i.fillStyle=Oi(i,0,0,0,e,[0,cn(n,1.5)],[1,n]),i.fillRect(0,0,t,e),Nl(i,t,e,700,5,["#fff","#ffe7a8",cn(n,1.7),"#e9dcff","#fff6d6"])}},{id:"flores",n:["Florcitas","Daisies","Florzinhas"],niv:5,costo:3e3,precio:42,f:2,b:"#bfe3f5",d:(i,t,e,n)=>{[[.3,.16,.2],[.74,.34,.17],[.28,.55,.17],[.7,.76,.21]].forEach(([s,r,a])=>mb(i,s*t,r*e,a*t,"#fff"))}},{id:"gingham",n:["Cuadrillé","Gingham","Xadrez vichy"],niv:5,costo:4600,precio:50,f:0,b:"#fff",d:(i,t,e,n)=>{let s=n==="#ffffff"||n==="#fff";i.fillStyle="#fff",i.fillRect(0,0,t,e),i.globalAlpha=.55,i.fillStyle=s?"#ff4a80":n;let r=t/5;for(let a=0;a<5;a+=2)i.fillRect(a*r,0,r,e);for(let a=0;a*r<e;a+=2)i.fillRect(0,a*r,t,r);i.globalAlpha=1}},{id:"marmol",n:["Mármol","Marble","Mármore"],niv:6,costo:7e3,precio:62,f:3,b:"#f7f4f2",d:(i,t,e,n)=>{let s=Fl(31);for(let r=0;r<9;r++){i.strokeStyle=r%4===3?"rgba(212,170,84,.95)":`rgba(110,108,122,${.2+s()*.4})`,i.lineWidth=t*(.008+s()*.03),i.beginPath();let a=s()*t,o=-5;for(i.moveTo(a,o);o<e;)a+=(s()-.42)*t*.36,o+=e*(.06+s()*.09),i.lineTo(a,o);i.stroke()}}},{id:"cromo",n:["Cromo espejo","Mirror chrome","Cromado espelho"],niv:6,costo:11e3,precio:76,f:3,b:"#d9dbe6",ac:"cromo"},{id:"ojogato",n:["Ojo de gato","Cat eye","Olho de gato"],niv:7,costo:17e3,precio:92,f:2,b:"#3d1b6b",ac:"gato",d:(i,t,e,n)=>{i.fillStyle=Oi(i,0,0,t,0,[0,cn(n,.45)],[.3,cn(n,1.25)],[.5,cn(n,3.4)],[.7,cn(n,1.25)],[1,cn(n,.45)]),i.save(),i.translate(t/2,e/2),i.rotate(.22),i.translate(-t/2,-e/2),i.fillRect(-t,-e,t*3,e*3),i.restore(),Nl(i,t,e,260,9,["#fff","#d9b8ff"],.3,1)}},{id:"acuarela",n:["Acuarela","Watercolor","Aquarela"],niv:7,costo:26e3,precio:112,f:2,b:"#fff8fb",d:(i,t,e,n)=>{[["255,130,170",.25,.2,.5],["120,190,255",.8,.42,.5],["255,214,110",.25,.62,.42],["180,140,255",.75,.85,.5]].forEach(([s,r,a,o])=>{let l=i.createRadialGradient(r*t,a*e,0,r*t,a*e,o*t);l.addColorStop(0,`rgba(${s},.85)`),l.addColorStop(.75,`rgba(${s},.5)`),l.addColorStop(1,`rgba(${s},0)`),i.fillStyle=l,i.fillRect(0,0,t,e)})}},{id:"llamas",n:["Llamas","Flames","Chamas"],niv:8,costo:4e4,precio:138,f:4,b:"#17131c",d:(i,t,e,n)=>{for(let[s,r]of[[1,"#ff3b2f"],[.78,"#ff9a1f"],[.52,"#ffe14d"]]){i.fillStyle=r,i.beginPath(),i.moveTo(0,e);for(let a=0;a<=5;a++){let o=a/5*t,l=e*(1-s*[.42,.74,.5,.86,.55,.7][a]);i.quadraticCurveTo(o-t*.13,e*(1-s*.22),o,l),i.quadraticCurveTo(o+t*.015,e*(1-s*.3),o+t*.1,e*(1-s*.24))}i.lineTo(t,e),i.fill()}}},{id:"aura",n:["Aura","Aura nails","Aura"],niv:8,costo:62e3,precio:168,f:2,b:"#ffd0e6",d:(i,t,e,n)=>{let s=n==="#ffd0e6"?"#ff3f7f":n;i.fillStyle=cn(s,2.6),i.fillRect(0,0,t,e);let r=i.createRadialGradient(t/2,e*.48,0,t/2,e*.48,t*.8);r.addColorStop(0,s),r.addColorStop(.35,cn(s,1.35)),r.addColorStop(1,cn(s,2.6)),i.fillStyle=r,i.fillRect(0,0,t,e)}},{id:"mariposas",n:["Mariposas","Butterflies","Borboletas"],niv:9,costo:95e3,precio:205,f:3,b:"#cfc4ff",d:(i,t,e,n)=>{i.fillStyle=Oi(i,0,0,0,e,[0,cn(n,.82)],[1,cn(n,1.25)]),i.fillRect(0,0,t,e),[[.38,.24,.23,.3],[.66,.62,.27,-.35]].forEach(([s,r,a,o])=>{i.save(),i.translate(s*t,r*e),i.rotate(o),a*=t;for(let l of[-1,1])i.fillStyle="#2b2350",i.beginPath(),i.ellipse(l*a*.62,-a*.35,a*.62,a*.5,l*-.6,0,7),i.ellipse(l*a*.5,a*.42,a*.44,a*.38,l*.6,0,7),i.fill(),i.fillStyle="#7d6bff",i.beginPath(),i.ellipse(l*a*.62,-a*.35,a*.43,a*.33,l*-.6,0,7),i.ellipse(l*a*.5,a*.42,a*.28,a*.23,l*.6,0,7),i.fill();i.fillStyle="#2b2350",i.beginPath(),i.ellipse(0,0,a*.1,a*.62,0,0,7),i.fill(),i.restore()})}},{id:"dorado",n:["Hojas de oro","Gold foil","Folhas de ouro"],niv:9,costo:145e3,precio:250,f:3,b:"#1d3b36",ac:"oro",d:(i,t,e,n)=>{let s=Fl(12);for(let r=0;r<20;r++){let a=s()*t,o=s()*s()*e*1.1,l=t*(.05+s()*.13);i.fillStyle=["#ffe9a3","#e8b93f","#c98d1f"][r%3],i.beginPath();for(let c=0;c<7;c++){let h=c/7*yu,u=l*(.5+s()*.7);i.lineTo(a+Math.cos(h)*u,o+Math.sin(h)*u)}i.fill()}}},{id:"galaxia",n:["Galaxia","Galaxy","Galáxia"],niv:10,costo:22e4,precio:305,f:4,b:"#120b2e",ac:"gato",d:(i,t,e,n)=>{[["120,60,220",.3,.25,.8],["30,150,220",.75,.55,.7],["235,70,160",.3,.8,.7]].forEach(([s,r,a,o])=>{let l=i.createRadialGradient(r*t,a*e,0,r*t,a*e,o*t);l.addColorStop(0,`rgba(${s},.85)`),l.addColorStop(1,`rgba(${s},0)`),i.fillStyle=l,i.fillRect(0,0,t,e)}),Nl(i,t,e,150,3,["#fff","#cfe6ff"],.3,1.1),[[.3,.3,.1],[.7,.5,.13],[.4,.76,.09]].forEach(([s,r,a])=>Bm(i,s*t,r*e,a*t,"#fff"))}},{id:"perlas",n:["Perlas 3D","3D pearls","Pérolas 3D"],niv:11,costo:34e4,precio:375,f:2,b:"#fbe9e4",ac:"perla",p:[[.5,.14,.11],[.28,.24,.075],[.72,.25,.075],[.5,.34,.085],[.36,.47,.055],[.64,.48,.055],[.5,.58,.05]]},{id:"holo",n:["Holográfico","Holographic","Holográfico"],niv:12,costo:52e4,precio:460,f:3,b:"#cfd6ff",ac:"holo",d:(i,t,e,n)=>{i.globalAlpha=n==="#cfd6ff"?1:.62,i.fillStyle=Oi(i,0,0,t,e,[0,"#ffb3e6"],[.2,"#b9c4ff"],[.4,"#aef5ff"],[.6,"#c9ffcf"],[.8,"#fff3ae"],[1,"#ffb9d5"]),i.fillRect(0,0,t,e),i.globalAlpha=1,Nl(i,t,e,200,8,["#fff"],.3,.9)}},{id:"strass",n:["Strass","Rhinestones","Strass"],niv:13,costo:8e5,precio:570,f:4,b:"#e2457f",ac:"strass",p:[[.5,.1,.1],[.3,.17,.08],[.7,.17,.08],[.5,.24,.09],[.36,.33,.07],[.64,.33,.07],[.5,.42,.075],[.5,.54,.06],[.5,.65,.05]]},{id:"mise",n:["Edición MISE","MISE edition","Edição MISE"],niv:14,costo:125e4,precio:720,f:3,b:"#8b3dff",ac:"cromo",d:(i,t,e,n)=>{i.fillStyle=Oi(i,0,e,t,0,[0,"#8a35ff"],[.5,"#6f86ff"],[1,"#28c4ff"]),i.fillRect(0,0,t,e),i.strokeStyle="#fff",i.lineWidth=t*.1,i.lineJoin="miter",i.beginPath(),i.moveTo(t*.24,e*.6),i.lineTo(t*.24,e*.4),i.lineTo(t*.5,e*.53),i.lineTo(t*.76,e*.4),i.lineTo(t*.76,e*.6),i.stroke()}}],He=Object.fromEntries($n.map((i,t)=>[i.id,Object.assign(i,{i:t})]));function Bl(i,t=128,e=224,n=document.createElement("canvas")){n.width=t,n.height=e;let s=n.getContext("2d");return s.fillStyle=i.b,s.fillRect(0,0,t,e),i.d&&i.d(s,t,e,i.b),n}var Tr={id:"liso",n:["Liso con brillo","Glossy, plain","Liso com brilho"],precio:6,f:1,b:"#d4122f"},Mu=["nude","rojo","chicle"],Zn=(i,t,e)=>{let n=i==="liso"?Tr:He[i];return Object.assign(Object.create(null),n,{f:t,b:e,clave:i+t+e})},bu={francesita:["#f8f5f3"],lunares:["#f8f5f3","#f8c8d4"],babyboomer:["#f8f5f3"],flores:["#f8f5f3","#f8c8d4"],corazones:["#d4122f","#ff6f5e","#e6127d","#6d0f27"],llamas:["#d4122f","#ff6f5e"],galaxia:["#f8f5f3","#f8c8d4","#e9b7a2"],strass:["#f8f5f3"],perlas:["#f8f5f3"]};function _u(i,t){let e=Math.pow(Math.min(1,t/.16+1e-4),.5)*.5,n=(r,a,o)=>(o=Math.min(1,Math.max(0,(o-r)/(a-r))),o*o*(3-2*o)),s=[()=>1-.06*t-(t>.95?Math.pow((t-.95)/.05,3)*.16:0),()=>t<.68?1:Math.sqrt(Math.max(0,1-((t-.68)/.32)**2)),()=>t<.4?1:Math.pow(Math.max(0,1-((t-.4)/.6)**2),.72),()=>1-.5*n(.4,1,t)-(t>.96?((t-.96)/.04)**3*.1:0),()=>1-Math.pow(n(.3,1.04,t)*1,1.02)*.97][i]();return Math.min(e*2,1)*.5*Math.max(0,s)}function Ol(i,t,e,n,s=0){i.beginPath();let r=40;for(let a=0;a<=r;a++){let o=a/r;i[a?"lineTo":"moveTo"](e/2-_u(t,o)*e*(1-s),n-o*n)}for(let a=r;a>=0;a--){let o=a/r;i.lineTo(e/2+_u(t,o)*e*(1-s),n-o*n)}i.closePath()}var Sa={};function wa(i,t=160){let e=typeof i=="object"?i:He[i],n=(e.clave||e.id)+t;if(Sa[n])return Sa[n];let s=document.createElement("canvas");s.width=s.height=t;let r=s.getContext("2d"),a=t*.88,o=a*.56;if(r.translate((t-o)/2,t*.05),r.save(),r.shadowColor="rgba(60,10,60,.35)",r.shadowBlur=t*.05,r.shadowOffsetY=t*.025,Ol(r,e.f,o,a),r.fillStyle=e.b,r.fill(),r.restore(),r.save(),Ol(r,e.f,o,a),r.clip(),r.drawImage(Bl(e),0,0,o,a),e.ac==="cromo"&&(r.globalAlpha=e.id==="mise"?.35:e.b==="#d9dbe6"?1:.55,r.fillStyle=Oi(r,0,0,o,a,[0,"#fff"],[.22,"#9aa0b5"],[.4,"#f7f8ff"],[.56,"#6d7288"],[.75,"#e9ecf9"],[1,"#8e93a8"]),r.fillRect(0,0,o,a),r.globalAlpha=1),e.p)for(let[c,h,u]of e.p){let f=c*o,d=(1-h)*a*1,m=u*o;if(e.ac==="perla"){let v=r.createRadialGradient(f-m*.3,d-m*.35,0,f,d,m);v.addColorStop(0,"#fff"),v.addColorStop(.6,"#f3e4e8"),v.addColorStop(1,"#c4a6b4"),r.fillStyle=v,r.beginPath(),r.arc(f,d,m,0,7),r.fill()}else r.fillStyle="#dff1ff",r.beginPath(),r.arc(f,d,m,0,7),r.fill(),Bm(r,f,d,m*1.1,"#fff"),r.strokeStyle="#8fb6dd",r.lineWidth=1,r.beginPath(),r.arc(f,d,m,0,7),r.stroke()}let l=Oi(r,0,0,o,0,[0,"rgba(40,0,40,.28)"],[.18,"rgba(40,0,40,0)"],[.82,"rgba(40,0,40,0)"],[1,"rgba(40,0,40,.28)"]);return r.fillStyle=l,r.fillRect(0,0,o,a),r.fillStyle="rgba(255,255,255,.62)",r.beginPath(),r.ellipse(o*.27,a*.55,o*.055,a*.25,.03,0,7),r.fill(),r.restore(),Sa[n]=s}var Jn=(i,t=160)=>{let e="u"+(i.clave||i.id||i)+t;return Sa[e]||(Sa[e]=wa(i,t).toDataURL())},Hl=i=>_s(He[i].n),Ta=_s,xu={};function Aa(i){if(xu[i])return xu[i];let t=document.createElement("canvas");t.width=t.height=130;let e=t.getContext("2d"),n=[92,96,108,112,118][i],s=68;e.translate(65-s/2,124-n),e.shadowColor="rgba(60,10,60,.3)",e.shadowBlur=6,e.shadowOffsetY=3,Ol(e,i,s,n);let r=e.createLinearGradient(0,0,s,0);return r.addColorStop(0,"#f0608f"),r.addColorStop(.45,"#ff93bb"),r.addColorStop(1,"#e24c80"),e.fillStyle=r,e.fill(),e.shadowColor="transparent",e.fillStyle="rgba(255,255,255,.75)",e.beginPath(),e.ellipse(s*.3,n*.6,s*.06,n*.22,0,0,7),e.fill(),xu[i]=t.toDataURL()}var Vt,gn,Rn,Gm;var Rr=0,Ra=0,Hm,gi={son:!0,mus:!0};function Wm(){if(!Vt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Vt=new i;let t=Vt.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.connect(Vt.destination),gn=Vt.createGain(),gn.gain.value=.8,gn.connect(t),Rn=Vt.createGain(),Rn.gain.value=0;let e=Vt.createBiquadFilter();e.type="lowpass",e.frequency.value=3600,Rn.connect(e),e.connect(t);let n=Vt.sampleRate*1.5,s=Vt.createBuffer(1,n,Vt.sampleRate),r=s.getChannelData(0);for(let a=0;a<n;a++)r[a]=Math.random()*2-1;Gm=s}Vt.state!=="running"&&Vt.resume(),Hm||(Rr=Vt.currentTime+.1,Hm=setInterval(_b,90)),Au()}function Au(){Vt&&(Rn.gain.setTargetAtTime(gi.mus?.3:0,Vt.currentTime,.3),gn.gain.setTargetAtTime(gi.son?.8:0,Vt.currentTime,.05))}var Su,km=0,Eu=3;function Ru(i,t){if(!Vt||Vt.state!=="running")return;let e=Vt.currentTime;if(!Su){let n=Vt.createBufferSource(),s=Vt.createGain(),r=Vt.createBiquadFilter(),a=Vt.createBiquadFilter(),o=Vt.createBuffer(1,Vt.sampleRate*2,Vt.sampleRate),l=o.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;n.buffer=o,n.loop=!0,r.type="highpass",r.frequency.value=900,a.type="lowpass",a.frequency.value=5200,s.gain.value=0,n.connect(r),r.connect(a),a.connect(s),s.connect(gn),n.start(),Su=s}if(!(e<km)&&(km=e+.25,Su.gain.setTargetAtTime(t*.055,e,.5),!(e<Eu||t>.2))){if(i>.8){Eu=e+1.6+Math.random()*2.2;for(let n=0;n<5;n++)ae(4300,n*.055,.035,.006,"sine")}else if(i<.2){Eu=e+6+Math.random()*9;let n=2300+Math.random()*900;for(let s=0;s<2+Math.random()*3;s++)ae(n*(1+Math.random()*.2),s*.13,.08,.011,"sine",.01,gn,n*1.5)}}}function qm(i){Vt&&(i?Vt.suspend():Vt.resume())}var De=()=>Vt&&Vt.state==="running"&&gi.son;function ae(i,t=0,e=.2,n=.2,s="sine",r=.004,a=gn,o){let l=Vt.createOscillator(),c=Vt.createGain(),h=Vt.currentTime+t;l.type=s,l.frequency.setValueAtTime(i,h),o&&l.frequency.exponentialRampToValueAtTime(o,h+e),c.gain.setValueAtTime(0,h),c.gain.linearRampToValueAtTime(n,h+r),c.gain.exponentialRampToValueAtTime(6e-4,h+e),l.connect(c),c.connect(a),l.start(h),l.stop(h+e+.03)}function ys(i,t,e,n,s=1,r="bandpass",a=gn,o){let l=Vt.createBufferSource(),c=Vt.createGain(),h=Vt.createBiquadFilter(),u=Vt.currentTime+i;l.buffer=Gm,h.type=r,h.frequency.setValueAtTime(n,u),o&&h.frequency.exponentialRampToValueAtTime(o,u+t),h.Q.value=s,c.gain.setValueAtTime(0,u),c.gain.linearRampToValueAtTime(e,u+Math.min(.012,t/4)),c.gain.exponentialRampToValueAtTime(6e-4,u+t),l.connect(h),h.connect(c),c.connect(a),l.start(u,Math.random()),l.stop(u+t+.02)}var Cn=(i,t,e=.12,n=.5)=>{ae(i,t,n,e),ae(i*2.76,t,n*.45,e*.28),ae(i*5.4,t,n*.2,e*.1)},wu=0,Tu=0,Xm=()=>{if(!De())return;let i=Vt.currentTime;if(i-Tu<.035)return;wu=i-Tu<.5?Math.min(wu+1,22):0,Tu=i;let t=1050*Math.pow(2,wu/24);ae(t,0,.07,.07,"triangle"),ae(t*1.5,.035,.16,.075,"triangle")},jm=()=>{De()&&ae(420+Math.random()*120,0,.05,.05,"triangle")},Cu=(i=1)=>{De()&&ae(330*i,0,.09,.17,"sine",.003,gn,760*i)},ln=()=>{De()&&(ae(620,0,.05,.1,"triangle"),ae(930,.03,.07,.07,"triangle"))},Ym=i=>{De()&&(Cn(1250+i*95,0,.06,.18),ys(0,.03,.05,5200))},$m=i=>{De()&&(Cn(980+i*60,0,.055,.16),ae(190,0,.05,.09))},Pu=()=>{De()&&(Cn(1568,0,.06,.7),Cn(1244.5,.16,.055,.8))},Zm=()=>{if(De())for(let i=0;i<3;i++)ys(i*.13,.12,.09,2400+i*500,1.6)},Vl=()=>{De()&&[1046,1318,1568,2093].forEach((i,t)=>Cn(i,t*.055,.06,.4))},vi=()=>{De()&&(ys(0,.3,.09,700,.8,"bandpass",gn,5200),[523,659,784,1046,1318].forEach((i,t)=>{ae(i,.05+t*.065,.32,.11,"triangle"),Cn(i*2,.05+t*.065,.035,.4)}),ae(110,0,.22,.25,"sine",.004,gn,60))},Pa=()=>{if(De()){[523,659,784,1046].forEach((i,t)=>ae(i,t*.11,.3,.13,"triangle")),[1046,1318,1568].forEach(i=>{ae(i,.46,.95,.075,"triangle"),Cn(i,.46,.05,1.1)});for(let i=0;i<9;i++)Cn(1600+Math.random()*2400,.5+i*.06,.022,.3)}},Iu=()=>{De()&&[660,990,830].forEach((i,t)=>ae(i,t*.075,.07,.055,"square",.004,gn,i*1.12))},Ia=()=>{De()&&[784,988,1175,1568].forEach((i,t)=>Cn(i,t*.09,.07,.5))},La=()=>{De()&&(ae(240,0,.1,.1,"triangle"),ae(190,.09,.14,.1,"triangle"))},Jm=()=>{De()&&ys(0,.085,.11,3600+Math.random()*1700,2.2)},Km=()=>{De()&&ys(0,.1,.03,1200+Math.random()*500,1)},Qm=()=>{if(De()){[659,784,988,1319,1568].forEach((i,t)=>{ae(i,t*.08,.4,.1,"triangle"),Cn(i*2,t*.08,.05,.6)});for(let i=0;i<12;i++)Cn(1800+Math.random()*1800,.4+i*.05,.03,.3)}},t0=()=>{De()&&(ae(440,0,.22,.1,"triangle"),ae(392,.2,.34,.1,"triangle"))},e0=()=>{De()&&[392,370,349,294].forEach((i,t)=>ae(i,t*.2,t===3?.8:.24,.11,"triangle",.01,gn,t===3?247:void 0))},n0=i=>{De()&&(Cn(1046*Math.pow(2,[0,2,4,7,9][i%5]/12),0,.09,.5),Cu(1.3))},i0=i=>{De()&&ae(220+i*260,0,.12,.035,"sawtooth")},xb=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59],[53,57,60,67],[55,59,62,65],[52,55,59,62],[57,60,64,67]],Vm=[72,74,76,79,81,84],kl=2,Ca=i=>440*Math.pow(2,(i-69)/12);function _b(){if(!Vt||Vt.state!=="running")return;Rr<Vt.currentTime-.3&&(Rr=Vt.currentTime+.05);let i=60/92/2;for(;Rr<Vt.currentTime+.28;){let t=Rr-Vt.currentTime+(Ra%2?i*.14:0),e=xb[Math.floor(Ra/8)%8],n=Ra%8;gi.mus&&((n===0||n===3||n===6)&&e.forEach((s,r)=>{ae(Ca(s),t+r*.012,n?.5:1.1,n?.035:.055,"triangle",.012,Rn),n||ae(Ca(s+12),t+r*.012,.5,.012,"sine",.01,Rn)}),(n===0||n===5)&&ae(Ca(e[0]-12),t,.42,.17,"sine",.01,Rn),(n===0||n===4)&&ae(125,t,.16,.24,"sine",.003,Rn,45),(n===2||n===6)&&ys(t,.11,.07,1900,.7,"bandpass",Rn),ys(t,.035,n%2?.018:.032,8200,.8,"highpass",Rn),Math.floor(Ra/64)%2&&Math.random()<(n%2?.3:.55)&&(kl=Math.max(0,Math.min(5,kl+Math.floor(Math.random()*3)-1)),ae(Ca(Vm[kl]),t,.42,.05,"sine",.006,Rn),ae(Ca(Vm[kl])*2,t,.15,.012,"sine",.004,Rn))),Ra++,Rr+=i}}var yb=window.__dir||(i=>i),Ua=i=>document.getElementById(i),Mb="utm_source=juego&utm_medium=minijuego&utm_campaign=nails",za=i=>`https://mise.ar/${i}${i.includes("?")?"&":"?"}${Mb}`,s0=()=>za(An()==="en"?"en/":"unas-y-pestanas/"),bb=()=>An()==="en"?za("alta/?pais=US&rubro=unas"):An()==="es"?za("alta/?rubro=unas"):null,zu=[{k:"hola",pasos:["z1","z2","z3","z4"],caras:["v1","senala","piensa","festeja"],si:()=>1},{k:"cola",pasos:["zCola"],caras:["piensa"],si:i=>i.clientas.filter(t=>t.est==="cola").length>1},{k:"equipo",pasos:["zEqui"],caras:["pulgar"],si:i=>i.equipo.length>0},{k:"probador",pasos:["zProb"],caras:["senala"],si:(i,t)=>t.dis.length>3&&An()==="es",url:()=>za("probador/")},{k:"sena",pasos:["zSena"],caras:["dinero"],si:(i,t)=>t.nivel>3&&An()==="es"},{k:"numeros",pasos:["zNum"],caras:["pulgar"],si:(i,t)=>t.nivel>4},{k:"rubros",pasos:["zRub"],caras:["v1"],si:(i,t)=>t.nivel>5,url:()=>An()==="en"?s0():za("turnos-online/")}],bs,hn=null,Ms=0,Uu=0,ql=!1,Xl=()=>{let i=Da();return i.mz=i.mz||{v:[],no:0,f:70}},r0=i=>{bs=i},Wl=(i,t,e)=>`<a class="${e}" href="${i}" target="_blank" rel="noopener">${ct(t)}</a>`;function a0(){let i=Ua("charla"),t=Ms===hn.pasos.length-1,e=bb(),n=hn.url?hn.url():s0(),s=t?hn.k==="hola"&&e?Wl(e,"zAlta","si")+Wl(n,"zVer","no"):Wl(n,"zVer","si")+(e&&!hn.url?Wl(e,"zAlta","no"):""):`<button class="si" data-c="mas">${ct(Ms?"zSeguir":"zContame")}</button>${Ms?"":`<button class="no" data-c="no">${ct("zNo")}</button>`}`;i.innerHTML=`<div class="gb"><button class="x" data-c="no" aria-label="${ct("cerrar")}"><svg viewBox="0 0 20 20"><path d="M3 3l14 14M17 3L3 17"/></svg></button><p>${ct(hn.pasos[Ms])}</p><div class="bt">${s}</div></div><img src="${yb(`img/robot-${hn.caras[Ms]}.webp`)}" alt="MISE">`,i.querySelectorAll("[data-c]").forEach(r=>r.onclick=()=>{r.dataset.c==="no"?(ln(),Xl().no++,Lu()):(Ms++,Uu=45,Iu(),a0())}),i.querySelectorAll("a").forEach(r=>r.onclick=()=>{ln(),Xl().no=0,$e(),setTimeout(Lu,400)})}function Lu(){if(!hn)return;let i=Xl();i.v.includes(hn.k)||i.v.push(hn.k),i.f=i.no>1?480:200,zu.every(t=>i.v.includes(t.k))&&(i.v=[],i.f=1200),hn=null,Ua("charla").hidden=!0,$e()}function Du(i="hola",t=0){hn=zu.find(e=>e.k===i),Ms=t,Uu=t?45:18,ql=!1,a0(),Ua("charla").hidden=!1,Iu(),bs.bot&&bs.bot.modo==="casa"&&bs.bot.p.hacer("saluda",1.8)}function o0(i,t){let e=Da(),n=bs.est==="juego"&&!bs.demo&&!t;if(hn){n===ql&&(ql=!n,Ua("charla").hidden=ql),n&&(Uu-=i)<=0&&Lu();return}if(!n||e.tut<9)return;let s=Xl();if(s.f-=i,s.f>0)return;let r=zu.find(a=>!s.v.includes(a.k)&&a.si(bs,e));r?Du(r.k):s.f=15}var l0=()=>{hn=null,Ua("charla").hidden=!0};var Nt=i=>document.getElementById(i),d0=window.__dir||(i=>i),ke,xi=()=>Da(),Bi=null,Na=-1,Ou="",Sb='<svg viewBox="0 0 20 20"><path d="M3 3l14 14M17 3L3 17"/></svg>',Eb=[["#c98148","#f0b27e","#8a4f25"],["#a9b4c6","#e6ecf5","#6d7a90"],["#f0ad1c","#ffe184","#b27405"],["#58c0b7","#c5f4ee","#26857d"],["#4c9bff","#cfe9ff","#7c3aed"]],u0=i=>{let[t,e,n]=Eb[i];return`<svg class="med" viewBox="0 0 100 100"><path d="M28 4h44L60 40H40z" fill="${i>3?"#8b3dff":"#ff4f9a"}"/><path d="M44 4h12v36H44z" fill="#fff" opacity=".55"/><circle cx="50" cy="62" r="33" fill="${n}"/><circle cx="50" cy="60" r="32" fill="${t}"/><circle cx="50" cy="60" r="25" fill="${e}"/><path d="M41 76V56c0-9 4-15 9-15s9 6 9 15v20z" fill="${t}"/><path d="M41 56c0-9 4-15 9-15s9 6 9 15c-5-4-13-4-18 0z" fill="#fff"/></svg>`},f0={zap:["#e3f4ff",'<path d="M3 21c0-5 1-10 1-10l6-2 4 5 10 4c4 1 5 3 5 6H3z" fill="#28a7e8"/><path d="M3 24h26v3H5c-1 0-2-1-2-3z" fill="#fff" stroke="#28a7e8" stroke-width="1.500"/><path d="M13 14l3-2M16 16l3-2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'],ban:["#ffe9f2",'<rect x="2" y="22" width="28" height="4" rx="2" fill="#c6a15a"/><rect x="5" y="12" width="7" height="10" rx="2" fill="#ff4f9a"/><rect x="7" y="6" width="3" height="7" rx="1" fill="#33203f"/><rect x="13" y="12" width="7" height="10" rx="2" fill="#8b5cf6"/><rect x="15" y="6" width="3" height="7" rx="1" fill="#33203f"/><rect x="21" y="12" width="7" height="10" rx="2" fill="#ffc62e"/><rect x="23" y="6" width="3" height="7" rx="1" fill="#33203f"/>'],man:["#fff0dc",'<path d="M9 29V16l-4-4c-1-2 1-3 3-2l4 3V5c0-3 4-3 4 0v6-8c0-3 4-3 4 0v9-7c0-2 4-2 4 0v14c0 5-2 8-4 10z" fill="#f3b48c"/><path d="M12.500 5c0-2 3-2 3 0v3h-3zM16.500 3c0-2 3-2 3 0v3h-3zM20.500 5c0-2 3-2 3 0v3h-3z" fill="#ff4f9a"/>'],maq:["#ece4ff",'<rect x="3" y="8" width="26" height="17" rx="6" fill="#8b5cf6"/><path d="M8 25v-6c0-3 3-4 8-4s8 1 8 4v6z" fill="#2a1240"/><path d="M10 17h12" stroke="#c9a6ff" stroke-width="2.500" stroke-linecap="round"/><circle cx="24" cy="12" r="1.600" fill="#7dffb2"/>'],equ:["#dff8ea",'<circle cx="11" cy="11" r="5" fill="#f3b48c"/><path d="M6 11c0-7 10-7 10 0-3-2-7-2-10 0z" fill="#6d3a22"/><path d="M3 27c0-7 3-10 8-10s8 3 8 10z" fill="#1f9d52"/><circle cx="22" cy="13" r="4" fill="#8d5836"/><path d="M18 13c0-6 8-6 8 0-2-2-6-2-8 0z" fill="#2a1b16"/><path d="M19 27c1-5 0-7 3-8 5 0 7 3 7 8z" fill="#28a7e8"/>'],pre:["#ffe7e7",'<path d="M16 28C4 20 3 13 6 9c3-3 8-2 10 2 2-4 7-5 10-2 3 4 2 11-10 19z" fill="#ff4f6e"/><path d="M9 12c1-2 3-2 4-1" stroke="#fff" stroke-width="2.200" stroke-linecap="round" fill="none"/>']},Cr=i=>{if(i=Math.floor(i),i===Na)return;let t=Nt("plata");Nt("din").textContent=Pe(i),i>Na&&Na>=0&&!t.classList.contains("salta")&&(t.classList.add("salta"),setTimeout(()=>t.classList.remove("salta"),230)),Na=i,p0()},Nu=0;function p0(){Nu||(Nu=setTimeout(()=>{if(Nu=0,!ke)return;let i=xi();Nt("bAca").classList.toggle("hay",$n.some(t=>!i.dis.includes(t.id)&&t.niv<=i.nivel&&t.costo<=i.dinero)),Nt("bMej").classList.toggle("hay",Object.keys(Hi).some(t=>i.mej[t]<Hi[t].max&&Ss(t)<=i.dinero&&m0(t))),Bi&&Bi.r&&Bi.r(1)},250))}var m0=i=>i!=="equ"||ke.equipo.length>0,Hu=(i,t)=>{Nt("nNum").textContent=i,Nt("nBar").style.transform=`scaleX(${Math.min(1,t)})`},g0=()=>p0(),v0=i=>{i!==Ou&&(Ou=i,Nt("meta").textContent=i)};function x0(i,t){let e=(i>0?`<span>×2 · ${Math.ceil(i)}</span>`:"")+(t>0?`<span class="v">${ct("regV")} · ${Math.ceil(t)}</span>`:""),n=Nt("efec");n.dataset.s!==e&&(n.dataset.s=e,n.innerHTML=e)}var Bu=[],Fu=new I;function _0(i,t,e,n){let s=Bu.find(r=>r.t>=1);s||(s={e:document.createElement("b")},Nt("flotan").append(s.e),Bu.push(s)),Object.assign(s,{t:0,x:t,y:e,z:n}),s.e.textContent=i}function y0(i,t){for(let e of Bu){if(e.t>=1){e.e.style.opacity!=="0"&&(e.e.style.opacity="0");continue}e.t+=t/1.3,Fu.set(e.x,e.y+e.t*.9,e.z).project(i);let n=Math.min(1,e.t*7);e.e.style.transform=`translate(${((Fu.x+1)/2*innerWidth).toFixed(1)}px,${((1-Fu.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-50%) scale(${n})`,e.e.style.opacity=e.t>.7?((1-e.t)/.3).toFixed(2):"1"}}var jl=null;function M0(i,t){i!==jl&&(jl=i,Nt("vip").hidden=!i,i&&(Nt("vIco").innerHTML=`<img src="${Jn(i.cl.d,160)}" alt="">`,Nt("vT").textContent=ct(i.cl.ped?"vipP":"vip"),Nt("vP").textContent=ct("paga")+" "+Pe(t),Nt("vB").textContent=ct(i.cl.ped?"vipPB":"vipB"),Ia()))}function b0(i){let t=Nt("mPed");if(t.hidden=!i,!i)return;let e=i.id==="liso"?Tr:He[i.id],n=wr.find(s=>s.c===i.b);t.innerHTML=`<div class="q" aria-label="${ct("pedido")}"><span data-k="f"><img src="${Aa(i.f)}" alt="">${_s(Ea[i.f])}</span><span data-k="b"><i style="background:${i.b}"></i>${_s(n.n)}</span><span data-k="id"><img src="${Jn(Zn(i.id,i.f,i.b),130)}" alt="">${_s(e.n)}</span></div><em>${ct("per"+i.per)}</em>`}function S0(i,t,e,n,s,r){let a={justo:"rJusto",encanto:"rEncanto",maso:"rMaso",odio:"rOdio"}[e];({justo:vi,encanto:Qm,maso:t0,odio:e0})[e]();let o=Qn(`<img class="cara" src="${s}" alt=""><h2>${ct(a)}</h2><p>${ct(a+"D")}</p><div class="comp">${[["pidio",i],["hiciste",t]].map(([l,c])=>`<div><img src="${Jn(Zn(c.id,c.f,c.b),160)}" alt="">${ct(l)}</div>`).join("")}</div><span class="gran ${n?"":"cero"}">${Pe(n)}</span><button class="boton ${n?"verde":""}" id="cOk">${ct(n?"cobrar":"seguirB")}</button>`,1);o.querySelector("#cOk").onclick=()=>{Kn(),r()}}function ku(i){Nt("mano").hidden=!i,Nt("juego").hidden=i,Nt("flotan").hidden=i,i&&(Nt("vip").hidden=!0,jl=null)}function Qn(i,t,e){Bi={r:e,cartel:t};let n=Nt("panel");return n.className=t?"cartel":"",n.innerHTML=i,n.hidden=Nt("fondo").hidden=!1,$u("cartel"),n.querySelectorAll(".x").forEach(s=>s.onclick=Kn),n}function Kn(){Bi&&(Bi=null,Nt("panel").hidden=Nt("fondo").hidden=!0,ln(),$u("juego"),$e())}var $l=(i,t)=>`<div class="cab"><h2>${i}</h2>${t?`<span class="din">${Pe(xi().dinero)}</span>`:""}<button class="x" aria-label="${ct("cerrar")}">${Sb}</button></div>`;function wb(){ln();let i=t=>{let e=xi(),n=$n;if(t){let r=document.querySelector("#panel .din");r&&(r.textContent=Pe(e.dinero)),document.querySelectorAll("#panel .pre").forEach(a=>{let o=He[a.dataset.d];a.classList.toggle("no",o.costo>e.dinero)});return}let s=Qn($l(ct("academia"),1)+`<p class="sub">${ct("academiaS")}</p><div class="lista"><div class="dis">${n.map(r=>{let a=e.dis.includes(r.id),o=!a&&r.niv>e.nivel;return`<div class="d ${a?"ya":o?"no":""}"><img src="${Jn(r.id,200)}" alt=""><b>${Hl(r.id)}</b><em><strong>${Pe(Fa(r))}</strong> ${ct("porU")}</em>${a?`<span class="ok">${ct("sabes")}</span>`:o?`<span class="f">${ct("falta",{n:r.niv})}</span>`:`<button class="pre ${r.costo>e.dinero?"no":""}" data-d="${r.id}" aria-label="${ct("aprender")} ${Hl(r.id)}">${Pe(r.costo)}</button>`}</div>`}).join("")}</div></div>`,0,i);s.querySelectorAll(".pre").forEach(r=>r.onclick=()=>{if(Wu(He[r.dataset.d])){let a=s.querySelector(".lista").scrollTop;i(),document.querySelector("#panel .lista").scrollTop=a}})};i()}function Tb(){ln();let i={zap:["mZap","mZapD"],ban:["mBan","mBanD"],man:["mMan","mManD"],maq:["mMaq"],equ:["mEqu","mEquD"],pre:["mPre","mPreD"]},t=e=>{let n=xi();if(e){let r=document.querySelector("#panel .din");r&&(r.textContent=Pe(n.dinero)),document.querySelectorAll("#panel .pre").forEach(a=>a.classList.toggle("no",Ss(a.dataset.k)>n.dinero));return}Qn($l(ct("mejoras"),1)+`<div class="lista">${Object.keys(i).filter(m0).map(r=>{let a=n.mej[r],o=Hi[r].max,l=a>=o;return`<div class="fila"><span class="ic" style="background:${f0[r][0]}"><svg viewBox="0 0 32 32">${f0[r][1]}</svg></span><div class="tx"><b>${r==="maq"?ct("maq"+Math.min(o,a+(l?0:1))):ct(i[r][0])}</b><p>${r==="maq"?ct("ahora")+": "+ct("maq"+a):ct(i[r][1])}</p><div class="niv">${Array.from({length:o},(c,h)=>`<i class="${h<a?"s":""}"></i>`).join("")}</div></div>${l?`<span class="ok">${ct("max")}</span>`:`<button class="pre ${Ss(r)>n.dinero?"no":""}" data-k="${r}">${Pe(Ss(r))}</button>`}</div>`}).join("")}</div>`,0,t).querySelectorAll(".pre").forEach(r=>r.onclick=()=>{qu(r.dataset.k)&&t()})};t()}function Ab(){ln();let i=xi(),t=i.sem.n,e=I0(t),n=Yl[e+1],s=Yl[e];Qn($l(ct("ligaT"))+`<div class="lista"><div class="liga">${u0(e)}<h3>${ct("l"+e)}</h3><span class="gran">${Pe(t)}</span><i class="barra"><u style="transform:scaleX(${n?Math.max(.03,(t-s)/(n-s)):1})"></u></i><p>${n?ct("ligaF",{p:Pe(n-t),l:ct("l"+(e+1))}):ct("ligaMax")}</p><div class="esc">${[0,1,2,3,4].map(r=>`<div class="${r===e?"y":r<e?"g":""}">${u0(r)}${ct("l"+r)}</div>`).join("")}</div><div class="dat"><div><span>${ct("mejor")}</span><b>${Pe(i.mejor)}</b></div><div><span>${ct("mes")}</span><b>${Pe(i.mes.n)}</b></div><div><span>${ct("clientas")}</span><b>${i.aten}</b></div><div><span>${ct("disenos")}</span><b>${i.dis.length}/${$n.length}</b></div></div><p class="sub" style="padding:10px 0 0">${ct("ligaD")}</p></div></div>`)}function E0(){ln();let i=xi(),t=Qn($l(ct("ajustes"))+`<div class="lista"><button class="aj ${i.son?"on":""}" data-a="son" role="switch" aria-checked="${!!i.son}">${ct("sonido")}<span class="sw"></span></button><button class="aj ${i.mus?"on":""}" data-a="mus" role="switch" aria-checked="${!!i.mus}">${ct("musica")}<span class="sw"></span></button><div class="aj">${ct("idioma")}<span class="idi">${ba.map(e=>`<button class="${e===An()?"s":""}" data-i="${e}">${e.toUpperCase()}</button>`).join("")}</span></div><button class="aj" id="aMise" style="background:linear-gradient(100deg,#ede3ff,#dff4ff)">${ct("zAju")}<img src="${d0("img/robot-senala.webp")}" alt="" width="44" height="44" style="object-fit:contain"></button><button class="aj" id="aBor" style="color:#b3233f;justify-content:center">${ct("borrar")}</button></div>`);t.querySelector("#aMise").onclick=()=>{Kn(),Du()},t.querySelectorAll("[data-a]").forEach(e=>e.onclick=()=>{let n=e.dataset.a;i[n]=i[n]?0:1,gi[n]=!!i[n],Au(),e.classList.toggle("on",!!i[n]),e.setAttribute("aria-checked",!!i[n]),ln()}),t.querySelectorAll("[data-i]").forEach(e=>e.onclick=()=>{An(e.dataset.i),i.idi=e.dataset.i,Gu();for(let n of ke.pads)n.dibuja();E0()}),Nt("aBor").onclick=()=>{let e=Qn(`<h2>${ct("borrar")}</h2><p>${ct("borrarS")}</p><button class="boton flaco" id="cNo">${ct("no")}</button><button class="boton rojo" id="cSi">${ct("si")}</button>`,1);e.querySelector("#cNo").onclick=Kn,e.querySelector("#cSi").onclick=()=>{Kn(),L0()}}}var Zl=i=>`<img class="bot" src="${d0(`img/robot-${i}.webp`)}" alt="">`;function w0(i,t,e){let n=Qn(Zl("festeja")+`<h2>${ct("subiste",{n:i})}</h2><span class="gran">+${Pe(t)}</span>${e?`<p>${ct("nuevoD")}</p><div style="display:flex;gap:6px;justify-content:center">${$n.filter(s=>s.niv===i).map(s=>`<img src="${Jn(s.id,200)}" width="84" height="84" alt="">`).join("")}</div>`:""}<button class="boton" id="cOk">${ct("genial")}</button>`,1);n.querySelector("#cOk").onclick=Kn}function T0(i){Qn(Zl("v1")+`<h2>${ct("regalo")}</h2><p>${ct("regD")}</p><div class="reg"><button data-r="x"><svg viewBox="0 0 54 54"><circle cx="27" cy="27" r="25" fill="#ffc62e"/><circle cx="27" cy="27" r="20" fill="#ffe184"/><text x="27" y="36" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="25" fill="#a05b00">×2</text></svg><b>${ct("regX")}</b><em>${ct("seg",{n:60})}</em></button><button data-r="m"><svg viewBox="0 0 54 54"><rect x="10" y="6" width="34" height="26" rx="4" fill="#35b45a"/><circle cx="27" cy="18" r="6" fill="#d9ffe2"/><path d="M4 20l23 15 23-15v24a5 5 0 01-5 5H9a5 5 0 01-5-5z" fill="#8b5cf6"/><path d="M5 47l17-15M49 47L32 32" stroke="#c9b0ff" stroke-width="2.500"/></svg><b>${ct("regM")}</b><em>${Pe(ke.sobre())}</em></button><button data-r="v"><svg viewBox="0 0 54 54"><path d="M13 5h14v15l14 5c5 2 6 6 6 10H13z" fill="#1fb6f0"/><path d="M27 12h-7M28 19l-7 2" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M11 35h37v4H11z" fill="#33203f"/><circle cx="19" cy="44" r="6" fill="#ff4f9a"/><circle cx="39" cy="44" r="6" fill="#ff4f9a"/></svg><b>${ct("regV")}</b><em>${ct("seg",{n:60})}</em></button></div>`,1).querySelectorAll("[data-r]").forEach(e=>e.onclick=()=>{Kn(),i(e.dataset.r)})}function A0(i,t){let e=Qn(Zl("dinero")+`<h2>${ct("volviste")}</h2><p>${ct("volvisteD")}</p><span class="gran">${Pe(i)}</span><button class="boton verde" id="cOk">${ct("cobrar")}</button>`,1);e.querySelector("#cOk").onclick=()=>{Kn(),t()}}function Vu(){let i=xi().salon+1,t=Qn(Zl("festeja")+`<h2>${ct("mudT")} ${ct("s"+i)}</h2><p>${ct("mudD")}</p><button class="boton" id="cOk">${ct("mudB")}</button>`,1);t.querySelector("#cOk").onclick=()=>{Kn(),Xu()}}function Gu(){Nt("tLema").textContent=ct("lema"),Nt("nTxt").textContent=ct("s"+xi().salon),Nt("bAca").children[1].textContent=ct("academia"),Nt("bMej").children[1].textContent=ct("mejoras"),Nt("bLig").children[1].textContent=ct("liga"),Nt("bAj").setAttribute("aria-label",ct("ajustes")),Nt("bNivel").setAttribute("aria-label",ct("nivel")),Nt("bJugar").textContent=ct(xi().aten?"seguir":"jugar"),Ou="-"}function R0(i){Na=-1,Cr(i.dinero),Hu(i.nivel,i.xp/Oa(i.nivel)),Gu()}function C0(i){Nt("bJugar").textContent=ct(i?"seguir":"jugar");let t=Nt("carga");t.style.opacity=0,setTimeout(()=>t.remove(),420),Nt("bJugar").onclick=()=>{Nt("titulo").classList.add("va"),setTimeout(()=>Nt("titulo").hidden=!0,380),Nt("juego").hidden=!1,Yu()}}function P0(i){ke=i,Gu(),Nt("iAca").src=Jn("corazones",200),Nt("bAca").onclick=wb,Nt("bMej").onclick=Tb,Nt("bLig").onclick=Nt("bNivel").onclick=Ab,Nt("bAj").onclick=E0,Nt("fondo").onclick=()=>{Bi&&!Bi.cartel&&Kn()},Nt("vip").onclick=()=>{let l=jl;l&&(ln(),ju(l))};let t=Nt("gl"),e=Nt("pal"),n=null,s,r,a=()=>{n=null,ke.pal.x=ke.pal.y=0,e.style.display="none",ke.mano.dedo(0,0,"fin")};t.addEventListener("pointerdown",l=>{if(l.preventDefault(),n===null){n=l.pointerId;try{t.setPointerCapture(n)}catch{}if(ke.est==="mano")return ke.mano.dedo(l.clientX,l.clientY,"ini");ke.est==="juego"&&(s=l.clientX,r=l.clientY,e.style.display="block",e.style.left=s+"px",e.style.top=r+"px",e.firstChild.style.transform="")}}),t.addEventListener("pointermove",l=>{if(l.pointerId!==n)return;if(ke.est==="mano")return ke.mano.dedo(l.clientX,l.clientY,"va");if(ke.est!=="juego")return;let c=l.clientX-s,h=l.clientY-r,u=Math.hypot(c,h),f=50;u>f&&(s+=c/u*(u-f),r+=h/u*(u-f),e.style.left=s+"px",e.style.top=r+"px",c=c/u*f,h=h/u*f),e.firstChild.style.transform=`translate(${c}px,${h}px)`;let d=u<7?0:1;ke.pal.x=c/f*d,ke.pal.y=h/f*d});for(let l of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(l,c=>{c.pointerId===n&&a()});let o=Nt("mBoton");o.addEventListener("pointerdown",l=>{l.preventDefault(),ke.mano.boton(1)});for(let l of["pointerup","pointercancel","pointerleave"])o.addEventListener(l,()=>ke.mano.boton(0));o.addEventListener("click",l=>{l.detail===0&&ke.mano.boton(1)}),addEventListener("contextmenu",l=>l.preventDefault()),addEventListener("gesturestart",l=>l.preventDefault()),document.addEventListener("dblclick",l=>l.preventDefault())}var kn=512;function Cb(){let t=new Float32Array(900),e=new Float32Array(30*30),n=7,s=()=>(n=n*16807%2147483647,n/2147483647);for(let l=0;l<30*30;l++)t[l]=s(),e[l]=s();let r=Array.from({length:3},(l,c)=>{let h=4<<c;return{n:h,v:Float32Array.from({length:h*h},s)}}),a=new Uint8Array(kn*kn*4);for(let l=0;l<kn;l++)for(let c=0;c<kn;c++){let h=c/kn*30,u=l/kn*30,f=h|0,d=u|0,m=9,v=9;for(let M=-1;M<=1;M++)for(let P=-1;P<=1;P++){let E=(d+M+30)%30*30+(f+P+30)%30,T=f+P+t[E]-h,D=(d+M+e[E]-u)*1.25,b=Math.sqrt(T*T+D*D);b<m?(v=m,m=b):b<v&&(v=b)}let g=Math.min(1,(v-m)*3.2),p=0,_=.55;for(let{n:M,v:P}of r){let E=c/kn*M,T=l/kn*M,D=E|0,b=T|0,w=E-D,F=T-b;w=w*w*(3-2*w),F=F*F*(3-2*F);let X=(it,C)=>P[C%M*M+it%M];p+=_*((X(D,b)*(1-w)+X(D+1,b)*w)*(1-F)+(X(D,b+1)*(1-w)+X(D+1,b+1)*w)*F),_*=.5}let x=(l*kn+c)*4;a[x]=255*(g*.8+.2*(1-Math.min(1,m))),a[x+1]=255*Math.min(1,p/.96),a[x+2]=0,a[x+3]=255}let o=new cs(a,kn,kn);return o.wrapS=o.wrapT=di,o.minFilter=pi,o.magFilter=qe,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}function z0(){let i=new on({color:"#f0c3a4",roughness:.5,specularIntensity:.62,sheen:.28,sheenRoughness:.45,sheenColor:new xt("#ffb199"),envMapIntensity:.95}),t=i.userData.u={ruido:{value:Cb()},fuerza:{value:1},rubor:{value:new xt("#e0564a")},oscura:{value:0}};return i.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=`attribute vec4 dat;attribute float arr;varying vec4 vD;varying float vS;varying vec3 vP;varying vec3 vO;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vD=dat;vS=arr*.3;vP=position;vO=normal;`),e.fragmentShader=`uniform sampler2D ruido;uniform float fuerza;uniform vec3 rubor;uniform float oscura;varying vec4 vD;varying float vS;varying vec3 vP;varying vec3 vO;
float fino(vec3 p,vec3 b){float a=0.;a+=texture2D(ruido,p.xy*6.5).r*b.z;a+=texture2D(ruido,p.zy*6.5+.37).r*b.x;a+=texture2D(ruido,p.xz*6.5+.71).r*b.y;return a+.6*texture2D(ruido,mat2(.8,.6,-.6,.8)*p.xy*2.6).r*b.z;}
float pliegue(vec3 p,float s,float d){float w=texture2D(ruido,p.xy*1.1).g*2.-1.,w2=texture2D(ruido,p.xy*3.7+.2).g*2.-1.;float e=exp(-s*s/.0021)*d;float q=(s+w*.012+w2*.004)/.0165;float f=abs(fract(q)-.5)*2.;float l=smoothstep(.0,.5,f);float r=.45+.55*sin(floor(q)*4.7+1.);return -(1.-l)*e*r;}
float alto(vec3 p,vec3 b,float s,float d){return fino(p,b)*.00026+pliegue(p,s,d)*.0031;}
`+e.fragmentShader.replace("#include <normal_fragment_maps>","vec3 bl=pow(abs(normalize(vO)),vec3(3.));bl/=(bl.x+bl.y+bl.z);float dor=vD.a*(1.-vD.b);{vec3 px=dFdx(vP),py=dFdy(vP);float sx=dFdx(vS),sy=dFdy(vS);if(abs(sx)>.04)sx=0.;if(abs(sy)>.04)sy=0.;float h0=alto(vP,bl,vS,dor),hx=alto(vP+px,bl,vS+sx,dor)-h0,hy=alto(vP+py,bl,vS+sy,dor)-h0;vec3 vx=dFdx(-vViewPosition),vy=dFdy(-vViewPosition);vec3 r1=cross(vy,normal),r2=cross(normal,vx);float dt=dot(vx,r1);vec3 gr=sign(dt)*(hx*r1+hy*r2)*fuerza;normal=normalize(abs(dt)*normal-gr);}").replace("#include <color_fragment>","{float ma=texture2D(ruido,vP.xy*.55+.13).g*.6+texture2D(ruido,vP.xy*2.1).g*.4;vec3 c=diffuseColor.rgb;c*=mix(vec3(.93,.9,.89),vec3(1.05,1.03,1.02),ma);float ru=clamp(vD.g*.95+(ma-.5)*.34,0.,1.);c=mix(c,c*mix(vec3(1.05,.66,.6),vec3(.8,.66,.62),oscura),ru*.92);vec3 lec=mix(vec3(.93,.68,.62),c*1.25,.35);c=mix(c,lec,vD.b*.8);float pl=pliegue(vP,vS,vD.a*(1.-vD.b));c*=1.+pl*vec3(.16,.27,.3);float su=texture2D(ruido,vP.xy*6.5).r;c*=mix(vec3(.955,.93,.92),vec3(1.012),su);float ao=vD.r;c*=vec3(pow(ao,.55),pow(ao,1.05),pow(ao,1.15));diffuseColor.rgb=c;}").replace("#include <opaque_fragment>",`
#if NUM_DIR_LIGHTS > 0
{float nl=dot(normalize(vNormal),directionalLights[0].direction);float bo=exp(-pow((nl-.06)/.24,2.));outgoingLight+=diffuseColor.rgb*vec3(.5,.13,.07)*bo*.42*directionalLights[0].color*.5;}
#endif
#include <opaque_fragment>`)},i}var _i=i=>document.getElementById(i),Ba=44,Jl=18,Ie=208,ti=(i,t,e)=>Math.max(t,Math.min(e,i)),Ha=(i,t,e)=>(e=ti((e-i)/(t-i),0,1),e*e*(3-2*e)),U0=["#ff6fa8","#5cc8c0","#7d8cff","#ffb14a","#f7ecef","#59b7f2"],Pb={cromo:[.07,1],oro:[.16,.75],gato:[.1,.35],holo:[.1,.6],glitter:[.2,.3],perla:[.12,.05],strass:[.1,.1]},Ib=[.42,.5,.82,.95,1.12],D0;async function N0(i=t=>t){let[t,e]=await Promise.all([fetch(i("datos/mano.json")).then(n=>n.json()),fetch(i("datos/mano.bin")).then(n=>n.arrayBuffer())]);D0={c:t,b:e}}var ka=class i{constructor(t,e){this.i=e,this.d=t;let n=this.g=new ye,s=c=>new I(...c);n.applyMatrix4(new Wt().makeBasis(s(t.l),s(t.e),s(t.n)).setPosition(s(t.p))),this.w=t.w*1.035,this.lb=t.lb,this.n=s(t.n),this.e=s(t.e);let r=(Ba+2)*(Jl+3),a=[],o=Jl+3;for(let c=0;c<=Ba;c++)for(let h=0;h<o-1;h++){let u=c*o+h;a.push(u,u+1,u+o,u+1,u+o+1,u+o)}this.geo=new ie,this.geo.setAttribute("position",new qt(new Float32Array(r*3),3)),this.geo.setAttribute("uv",new qt(new Float32Array(r*2),2)),this.geo.setIndex(a);let l=()=>{let c=document.createElement("canvas");return[c,c.getContext("2d",{willReadFrequently:!1})]};[this.c,this.x]=l(),[this.mk,this.mx]=l(),[this.bo,this.bx]=l(),this.mat=new on({roughness:.42,clearcoat:0,clearcoatRoughness:.035,envMapIntensity:1.15,side:Re}),this.m=new At(this.geo,this.mat),this.m.castShadow=this.m.receiveShadow=!0,n.add(this.m),this.pz=new ye,n.add(this.pz)}nueva(t){this.dis=t,this.lim=0,this.pin=0,this.lis=0,this.hech=0,this.pz.clear(),Object.assign(this.mat,{roughness:.42,metalness:0,clearcoat:0}),this.medidas()}medidas(){let t=this.l1=this.lb*(1+Ib[this.dis.f]),e=Math.round(Ie*t/(2*this.w));for(let n of[this.c,this.mk,this.bo])n.width=Ie,n.height=e;this.TH=e,this.tx&&this.tx.dispose(),this.tx=new je(this.c),this.tx.colorSpace=ne,this.tx.anisotropy=8,this.mat.map=this.tx,this.mat.needsUpdate=!0,this.contorno(),this.forma(),this.dibuja()}largo(){return this.l1+this.lb*.13*(1-this.lim)}bordeB(t){let e=ti(t/this.lb,0,.96)*10,n=Math.floor(e),s=this.d.b;return(s[n]+((s[Math.min(9,n+1)]||s[9])-s[n])*(e-n))*this.w}ancho(t,e=this.lim,n=this.largo()){let s=this.lb*.8;if(t<=s)return this.bordeB(t);let r=this.bordeB(s),a=ti((t-s)/(n-s),0,1),o=this.dis.f,l=[1-.06*a-(a>.9?((a-.9)/.1)**3*.17:0),Math.sqrt(Math.max(0,1-a**2.5)),Math.pow(Math.max(0,1-a**1.75),.78),1-.46*Ha(0,1,a)-(a>.95?((a-.95)/.05)**3*.1:0),Math.max(0,1-Math.pow(a,1.12))*.985+.015][o],c=1-.05*a-(a>.93?((a-.93)/.07)**2*.1:0);return r*(c*(1-e)+l*e)}z(t,e){let n=this.d.q,s=this.w/this.d.w,r=t/s,a=Math.min(e,this.lb),o=(c,h)=>n[0]+n[1]*c+n[2]*h+n[3]*c*c+n[4]*c*h+n[5]*h*h+n[6]*c*c*h+n[7]*c**4,l=o(r,a);if(e>this.lb){let c=this.lb,h=ti((o(0,c)-o(0,c*.8))/(c*.2),-.35,.1),u=e-c;l+=h*u-.22*u*u/c}return l}punto(t,e,n=0){let s=this.largo(),r=t*s,a=this.ancho(r),o=e*a;r+=this.lb*.13*e*e*(1-Ha(0,.35,t)),this.lim<1&&(r-=(1-this.lim)*Ha(.8,1,t)*this.lb*(.05+.045*Math.sin(e*5+this.i*2)+.02*Math.sin(e*13+this.i)));let l=Math.min(1,t/.05),c=1-Math.pow(Math.abs(e),5),h=.0036+.0035*(1-e*e);return[o,r,this.z(o,r)+(-.0045+(h+.0045)*l*(r<this.lb*.92?.35+.65*c:1))+n]}forma(){let t=this.geo.attributes.position,e=this.geo.attributes.uv,n=Jl+3,s=this.largo();for(let r=0;r<=Ba+1;r++)for(let a=0;a<n;a++){let o=Math.min(1,r/Ba),l=ti((a-1)/Jl*2-1,-1,1),c=a===0||a===n-1||r>Ba,h=this.punto(o,l),u=r*n+a;c&&(h[2]-=.0085*Ha(.72,1,h[1]/this.lb)+.001),t.setXYZ(u,...h),e.setXY(u,.5+h[0]/(2*this.w*1.02),h[1]/s)}t.needsUpdate=e.needsUpdate=!0,this.geo.computeVertexNormals(),this.geo.computeBoundingSphere()}contorno(){let t=this.bx,e=this.TH,n=this.l1,s=u=>e*(1-u/n),r=u=>Ie*(.5+u/(2*this.w*1.02));t.clearRect(0,0,Ie,e),t.fillStyle="#000",t.beginPath();let a=this.lb*.1,o=50,l=[];for(let u=0;u<=o;u++){let f=a+(n*1.02-a)*u/o,d=Ha(this.lb*.8,this.lb*1.02,f),m=Math.sqrt(ti((f-a*.55)/(this.lb*.2),0,1));l.push([this.ancho(Math.min(f,n*.999),1,n)*(.9+.25*d)*(.42+.58*m)+d*.002,f])}t.moveTo(r(-l[0][0]),s(l[0][1]));for(let[u,f]of l)t.lineTo(r(-u),s(f));for(let[u,f]of l.reverse())t.lineTo(r(u),s(f));let c=l[l.length-1][0];t.quadraticCurveTo(r(0),s(a*.25),r(-c),s(a)),t.fill();let h=t.getImageData(0,0,Ie,e).data;this.pts=[];for(let u=5;u<e;u+=9)for(let f=5;f<Ie;f+=9){let d=n*(1-u/e),m=this.ancho(d,1,n)*1;h[(u*Ie+f)*4+3]>120&&Math.abs((f/Ie-.5)*2*this.w*1.02)<m&&this.pts.push([f,u])}}dibuja(){let t=this.x,e=this.TH,n=this.l1,s=e*(1-this.lb*.9/n);t.globalCompositeOperation="source-over";let r=t.createLinearGradient(0,e,0,s);r.addColorStop(0,"#f3cfc4"),r.addColorStop(.2,"#eeb0a6"),r.addColorStop(1,"#eba49b"),t.fillStyle=r,t.fillRect(0,0,Ie,e),r=t.createLinearGradient(0,s,0,0),r.addColorStop(0,"#f6ece2"),r.addColorStop(1,"#fdf8f0"),t.fillStyle=r,t.beginPath(),t.moveTo(0,0),t.lineTo(Ie,0),t.lineTo(Ie,s+e*.035),t.quadraticCurveTo(Ie/2,s-e*.045,0,s+e*.035),t.fill(),t.fillStyle="rgba(255,240,232,.5)",t.beginPath(),t.ellipse(Ie/2,e*.985,Ie*.25,e*.075,0,0,7),t.fill();for(let a=0;a<14;a++)t.fillStyle=`rgba(255,255,255,${.02+a%3*.015})`,t.fillRect(Ie*(a+.5)/14,0,2,e);if(this.pin>0){let a=i.a1||(i.a1=document.createElement("canvas"));a.width=Ie,a.height=e;let o=a.getContext("2d");this.lis?o.drawImage(Bl(this.dis,Ie,e,i.a2||(i.a2=document.createElement("canvas"))),0,0):(o.fillStyle=this.dis.b,o.fillRect(0,0,Ie,e)),o.globalCompositeOperation="destination-in",o.drawImage(this.bo,0,0),this.pin<1&&o.drawImage(this.mk,0,0),t.drawImage(a,0,0)}this.tx.needsUpdate=!0}pincel(t,e){let n=this.mx,s=this.TH,r=Ie*(.5+t/(2*this.w*1.02)),a=s*(1-e/this.l1);n.strokeStyle="#000",n.lineWidth=Ie*.5,n.lineCap="round",n.beginPath(),this.ult?n.moveTo(...this.ult):n.moveTo(r,a),n.lineTo(r+.1,a),n.stroke(),this.ult=[r,a];let o=n.getImageData(0,0,Ie,s).data,l=0;for(let[c,h]of this.pts)o[(h*Ie+c)*4+3]>100&&l++;this.cub=l/this.pts.length,this.pin=ti(this.cub,.01,.99),this.cub>.87&&(this.pin=1,this.hech=1,this.mat.roughness=.2,this.mat.clearcoat=.75),this.dibuja()}disena(){this.lis=1,this.hech=1,this.dibuja();let t=Pb[this.dis.ac]||[.14,0];Object.assign(this.mat,{roughness:t[0],metalness:t[1],clearcoat:1});for(let[e,n,s]of this.dis.p||[]){let r=s*this.w*1.65,a=n*.9+.06,o=new At(this.dis.ac==="perla"?new mn(r,20,14):new rl(r*1.05,1),this.dis.ac==="perla"?i.mp:i.ms),l=this.punto(a,0),c=(e-.5)*2*this.w*.92,h=this.ancho(l[1]);Math.abs(c)>h*.86||(o.position.set(c,l[1],this.punto(a,c/h)[2]+r*.3),o.scale.z=.7,o.castShadow=!0,this.pz.add(o))}}centro(t=.55){return this.g.localToWorld(new I(...this.punto(t,0)))}},Kl=(i,t,e,n=1,s=1)=>{let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new je(r);return a.wrapS=a.wrapT=di,a.repeat.set(n,s),a.anisotropy=8,a},Ql=class{constructor(t,e,n){this.R=t;let s=this.E=new Fn;this.cam=new ze(24,1,.05,40),s.environment=e,s.environmentIntensity=.5,s.background=new xt("#f7dbe2"),ka.mp=new on({color:"#fff4f2",roughness:.18,clearcoat:1}),ka.ms=new on({color:"#dff2ff",roughness:.02,metalness:.35,flatShading:!0,envMapIntensity:2.6});let r=this.luz=new pr("#fff0df",2.55);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.near=.5,r.shadow.camera.far=14,r.shadow.radius=6,r.shadow.blurSamples=16,s.add(r,r.target,new dr("#fff6fb","#c79ad0",.2));let{c:a,b:o}=D0,l=a.v,c=new Int16Array(o,0,l*4),h=new Float32Array(l*3),u=new Float32Array(l);for(let O=0;O<l;O++)h[O*3]=c[O*4]/a.esc,h[O*3+1]=c[O*4+1]/a.esc,h[O*3+2]=c[O*4+2]/a.esc,u[O]=c[O*4+3]/3e4;let f=this.geo=new ie;f.setAttribute("position",new qt(h,3)),f.setAttribute("arr",new qt(u,1)),f.setAttribute("normal",new ls(new lr(new Int8Array(o,l*8,l*4),4),3,0,!0)),f.setAttribute("dat",new qt(new Uint8Array(o,l*12,l*4),4,!0)),f.setIndex(new qt(new Uint16Array(o,l*16,a.t),1)),this.piel=z0();let d=new At(f,this.piel);d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1;let m=this.H=new ye;m.add(d),s.add(m),m.rotation.x=-.13;let v=this.zb=-.6;this.us=a.unas.map((O,L)=>{let V=new ka(O,L);return m.add(V.g),V});let g=Kl(512,512,(O,L,V)=>{O.fillStyle="#fbeef0",O.fillRect(0,0,L,V);let K=5,ft=()=>(K=K*16807%2147483647)/2147483647;for(let bt=0;bt<22;bt++){O.strokeStyle=`rgba(${bt%5===0?"214,170,120":"226,150,175"},${.08+ft()*.22})`,O.lineWidth=.6+ft()*3.5,O.beginPath();let dt=ft()*L,It=-10;for(O.moveTo(dt,It);It<V;)dt+=(ft()-.45)*90,It+=16+ft()*40,O.lineTo(dt,It);O.stroke()}},2,2);g.colorSpace=ne;let p=new At(new Me(14,14),new on({map:g,roughness:.22,clearcoat:.5}));p.position.z=v-.1,p.receiveShadow=!0,s.add(p);let _=Kl(256,256,(O,L,V)=>{O.fillStyle="#777",O.fillRect(0,0,L,V);let K=9,ft=()=>(K=K*16807%2147483647)/2147483647;for(let bt=0;bt<5200;bt++){let dt=70+ft()*185|0;O.strokeStyle=`rgba(${dt},${dt},${dt},.8)`,O.lineWidth=1.6;let It=ft()*L,z=ft()*V;O.beginPath(),O.arc(It,z,2.4,ft()*6,ft()*6+3.4),O.stroke()}},5,11),x=new Xt(!1),M=new on({color:"#c9b3f0",roughness:1,bumpMap:_,bumpScale:2.2,sheen:.6,sheenRoughness:.6,sheenColor:new xt("#efe4ff")}),P=new At(new an(2.75,7,.1,1,1,1),M);P.position.set(0,-1.35,v-.05),P.receiveShadow=P.castShadow=!0,s.add(P);for(let[O,L]of[[1.86,.1],[1.7,.045]]){let V=new At(new an(2.75,L,.104),new ue({color:"#fff5fb",roughness:.9}));V.position.set(0,O,v-.049),V.receiveShadow=!0,s.add(V)}let E=new At(new el(.2,1.5,12,30),new on({color:"#ff8fb8",roughness:.75,sheen:1,sheenRoughness:.4,sheenColor:new xt("#ffd5e5")}));E.rotation.z=Math.PI/2,E.scale.set(1.35,1,1),E.position.set(-.04,.3,v+.06),E.castShadow=E.receiveShadow=!0,s.add(E);let T=new ye,D=new Xt(!1);T.rotation.x=Math.PI/2,T.position.z=v-.1;for(let[O,L,V]of[[-1.72,-1.1,"#ffffff"],[-1.86,.5,"#ffd34d"],[1.8,1.5,"#ff9cc4"]])D.cil(.24,.26,.16,"#fff7fa",O,0,L,1,36).cil(.21,.21,.02,V,O,.15,L,1,36);for(let O=0;O<4;O++)yr(D,nm[(O*5+2)%12],1.72+O%2*.34,0,-1.55+O*.3,3.1,O%2?"#e5b64c":"#2b2735");T.add(D.fin());let b=new At(new Me(.62,.62*282/900),new ue({map:n,transparent:!0,roughness:.4})),w=new Xt(!1).caja(.86,.03,.46,.05,"#ffffff",-1.86,0,-.4,1).fin();T.add(w),b.position.set(-1.86,.4,v-.1+.034),s.add(T,b);let F=[[.33,.02],[.405,-.01],[.42,-.1],[.41,-.3],[.395,-.42],[.46,-.5],[.52,-.72],[.55,-1.3],[.6,-4]],X=Kl(256,64,(O,L,V)=>{for(let K=0;K<32;K++){let ft=O.createLinearGradient(K*8,0,K*8+8,0);ft.addColorStop(0,"#333"),ft.addColorStop(.5,"#fff"),ft.addColorStop(1,"#333"),O.fillStyle=ft,O.fillRect(K*8,0,8,V)}},3,1),it=this.mg=new At(new us(F.map(O=>new rt(...O)).reverse(),64),new on({color:"#ff6fa8",roughness:.95,sheen:1,sheenRoughness:.5,sheenColor:new xt("#ffc4dc"),side:Re,bumpMap:X,bumpScale:1.6}));it.position.set(-.03,-1.28,.04),it.scale.z=.72,it.castShadow=it.receiveShadow=!0,m.add(it),this.fr=new ye,s.add(this.fr),this.pinc=(()=>{let O=new Xt(!1);O.caja(.17,.62,.17,.05,"#2b2735",0,.3,0,1).cil(.016,.016,.22,"#cfd2dc",0,.1,0,2,14);let L=O.fin(),V=new At(new ds(.04,.15,18,1),new ue({color:"#2a2320",roughness:.8}));return V.position.y=.075,V.rotation.x=Math.PI,V.scale.set(1,1,.5),this.punta=new At(new mn(.042,18,14),new on({roughness:.12,clearcoat:1})),this.punta.scale.set(1.05,1.5,.55),this.punta.position.y=.03,L.add(V,this.punta),L})(),this.lima=(()=>{let O=new Xt(!1);return O.caja(.2,1.5,.035,.016,"#ff8fb8",0,0,0).caja(.17,1.3,.042,.008,"#cdb9a6",0,.1,0),O.fin()})(),this.herr=new ye,this.herr.add(this.pinc,this.lima),s.add(this.herr),this.lam=new ye;let C=new aa,U=1.32,B=1.02;C.moveTo(-U,0),C.lineTo(-U,B*.5),C.bezierCurveTo(-U,B*.95,-U*.72,B,-U*.5,B),C.lineTo(U*.5,B),C.bezierCurveTo(U*.72,B,U,B*.95,U,B*.5),C.lineTo(U,0),C.lineTo(U-.14,0),C.lineTo(U-.14,B*.46),C.bezierCurveTo(U-.14,B*.82,U*.62,B-.13,U*.46,B-.13),C.lineTo(-U*.46,B-.13),C.bezierCurveTo(-U*.62,B-.13,-U+.14,B*.82,-U+.14,B*.46),C.lineTo(-U+.14,0);let J=new on({color:"#ffffff",roughness:.28,clearcoat:.8,clearcoatRoughness:.1}),Z=this.mAcr=new on({color:"#7a3df0",roughness:.06,clearcoat:1,transparent:!0,opacity:.34,depthWrite:!1,emissive:"#7a2cff",emissiveIntensity:0});for(let[O,L,V]of[[0,.16,J],[1.62,.72,J],[.16,1.46,Z]]){let K=new At(new sl(C,{depth:L,bevelEnabled:V===J,bevelSize:.05,bevelThickness:.05,bevelSegments:5,curveSegments:20}),V);K.rotation.x=Math.PI/2,K.position.set(0,O+L,0),K.castShadow=V===J,K.receiveShadow=V===J,K.renderOrder=V===Z?4:0,this.lam.add(K)}let $=B+.052,et=new At(new ur(.27,.014,12,60),this.mAro=new xe({color:"#c9a6ff",toneMapped:!1}));et.position.set(0,1.98,$);let st=document.createElement("canvas");st.width=st.height=256,this.pan=st.getContext("2d"),this.panT=new je(st),this.panT.colorSpace=ne;let gt=new At(new nl(.262,48),new xe({map:this.panT,toneMapped:!1}));gt.position.set(0,1.98,$+.004),this.lam.add(et,gt),this.boca=new At(new Me(2.25,.5),this.mBoca=new xe({transparent:!0,depthWrite:!1,blending:fi,toneMapped:!1,map:Kl(8,64,(O,L,V)=>{let K=O.createLinearGradient(0,0,0,V);K.addColorStop(0,"rgba(150,80,255,.9)"),K.addColorStop(1,"rgba(150,80,255,0)"),O.fillStyle=K,O.fillRect(0,0,L,V)})})),this.boca.position.set(0,-.28,.012),this.lam.add(this.boca),this.uv=new ll("#8a4bff",0,4,1.4),this.uv.position.set(0,.85,.75),this.lam.add(this.uv),this.lam.position.z=v,s.add(this.lam),this.pol=Array.from({length:110},()=>({v:0}));let j=new ie;j.setAttribute("position",new qt(new Float32Array(330).fill(-99),3)),j.setAttribute("color",new qt(new Float32Array(330).fill(1),3)),this.pts=new cr(j,new ia({size:.06,vertexColors:!0,transparent:!0,map:(()=>{let O=document.createElement("canvas");O.width=O.height=32;let L=O.getContext("2d");return L.fillStyle="#fff",L.beginPath(),L.moveTo(16,0),L.quadraticCurveTo(17,15,32,16),L.quadraticCurveTo(17,17,16,32),L.quadraticCurveTo(15,17,0,16),L.quadraticCurveTo(15,15,16,0),L.fill(),new je(O)})(),depthWrite:!1,toneMapped:!1})),this.pts.frustumCulled=!1,s.add(this.pts),this.ray=new hl,this.v2=new rt,this.t=0,this.pos=new I(0,0,8),this.ob=new I,this.arr=new I(0,1,0),this.vis=3,this.medir(innerWidth,innerHeight)}medir(t,e){this.cam.aspect=t/e,this.ho=t>e,this.cam.updateProjectionMatrix()}empezar(t,e,n,s){this.ped=s||null,this.sel=s?{f:null,b:null,id:null}:null,this.dis=s?Zn("liso",1,"#f3d9d0"):Object.assign(Object.create(t),{}),this.fin=n;let r=new xt(e),a=r.r*.3+r.g*.5+r.b*.2;this.piel.color.copy(r).offsetHSL(-.008,.05,-.055),this.piel.userData.u.oscura.value=ti(1-a*1.9,0,1),this.piel.roughness=.5-.08*ti(1-a*1.6,0,1);for(let l of this.us)l.nueva(this.dis);this.punta.material.color.set(this.dis.b),this.frasco(),this.mg.material.color.set(U0[Math.floor(Math.random()*U0.length)]);let o=t.d||t.p||t.ac;this.pasos=["limar","pintar",s||o?"disenar":"brillo","lampara","quedaron"],this.H.position.y=-3.4,this.lam.position.y=5,this.sec=0,this.foco=null,this.esp=0,this.intro=.95,this.nueva=1,this.ir(0)}frasco(){this.fr.clear();let t=new Xt(!1).caja(.4,.42,.26,.1,this.dis.b,0,0,0,1).cil(.08,.075,.06,"#e8e4ee",0,.41,0,1,28).caja(.19,.46,.19,.055,"#2b2735",0,.46,0,1).fin();t.rotation.z=-.42,t.position.set(.72,-1.05,this.zb+.14),this.fr.add(t)}ir(t){this.p=t;let e=this.pasos[t];for(let s of this.us)s.hech=0,s.ult=null;this.toc=0,this.foco=t<3?this.us[0]:null,_i("mPed").classList.toggle("fin",t>2),this.titulo(),_i("mPuntos").innerHTML=this.pasos.slice(0,4).map((s,r)=>`<i class="${r<t?"h":r===t?"a":""}"></i>`).join(""),this.apr=0;let n=_i("mBoton");n.hidden=e!=="lampara"&&e!=="quedaron",n.textContent=e==="lampara"?ct("secar"):ct(this.ped?"mostrar":"cobrar"),n.className="boton "+(e==="lampara"?"uv":"verde"),this.pantalla(),e==="quedaron"?(Pa(),this.festejo()):t&&Vl(),this.opciones()}falta(){let t=this.pasos[this.p],e=this.sel;return e&&(t==="limar"&&e.f===null?"f":t==="pintar"&&e.b===null?"b":t==="disenar"&&e.id===null?"id":"")}titulo(){let t=this.pasos[this.p],e=this.falta();_i("mPaso").textContent=ct(e?{f:"eForma",b:"eColor",id:"eDis"}[e]:t)}opciones(){let t=_i("mOp"),e=this.pasos[this.p],n=this.sel,s={limar:"f",pintar:"b",disenar:"id"}[e];if(!n||!s||this.us.some(a=>a.hech||s==="f"&&a.lim>0||s==="b"&&a.pin>0))t.hidden=!0;else{t.hidden=!1;let a=s==="f"?Ea.map((o,l)=>({v:l,n:Ta(o),h:`<img src="${Aa(l)}" alt="">`})):s==="b"?this.ped.cols.map(o=>({v:o.c,n:Ta(o.n),h:`<i style="background:${o.c}"></i>`})):this.ped.diss.map(o=>({v:o,n:Ta((o==="liso"?Tr:He[o]).n),h:`<img src="${Jn(Zn(o,n.f,n.b),130)}" alt="">`}));t.className=s,(this.nueva||t.dataset.c!==s)&&(t.innerHTML=a.map((o,l)=>`<button data-i="${l}" aria-label="${o.n}">${o.h}${s==="b"?"":`<span>${o.n}</span>`}</button>`).join(""),t.scrollLeft=0,t.dataset.c=s,this.nueva=0,t.querySelectorAll("button").forEach((o,l)=>{let c=()=>{n[s]=a[l].v,ln(),this.elige(),t.querySelectorAll("button").forEach(u=>u.classList.toggle("s",u===o))},h=null;o.onpointerdown=u=>{h=[u.clientX,u.clientY]},o.onpointercancel=()=>{h=null},o.onpointerup=u=>{h&&Math.hypot(u.clientX-h[0],u.clientY-h[1])<14&&c(),h=null},o.onclick=u=>{u.detail||c()}}))}let r=_i("mPed");r&&r.querySelectorAll("[data-k]").forEach(a=>a.classList.toggle("y",a.dataset.k===s))}elige(){let t=this.sel,e=this.dis=Zn(t.id||"liso",t.f??1,t.b||"#f3d9d0"),n=this.pasos[this.p];for(let s of this.us){let r=s.dis.f;s.dis=e,n==="limar"&&r!==e.f&&s.medidas()}this.punta.material.color.set(e.b),n==="pintar"&&this.frasco(),this.titulo()}festejo(){for(let t of this.us)this.brilla(t,12)}brilla(t,e,n=["#ffd34d","#ff7fc0","#8b5cf6","#28c4ff","#ffffff"],s){let r=t.centro(s?.97:.5),a=new xt,o=this.escP||1;for(;e--;){let l=this.pol[this.ip=((this.ip||0)+1)%110],c=Math.random()*6.28,h=(.2+Math.random()*.6)*o;Object.assign(l,{v:1,x:r.x,y:r.y,z:r.z+.02,vx:Math.cos(c)*h,vy:Math.sin(c)*h,vz:Math.random()*.4*o}),a.set(n[Math.floor(Math.random()*n.length)]),this.pts.geometry.attributes.color.setXYZ(this.ip,a.r,a.g,a.b)}this.pts.geometry.attributes.color.needsUpdate=!0}boton(t){let e=this.pasos&&this.pasos[this.p];if(e==="lampara")this.apr=t?1:0;else if(e==="quedaron"&&t){vi();let n=this.fin;this.fin=null,n&&n(1,this.sel)}}pantalla(){let t=this.pan,e=Math.ceil(30*(1-Math.min(1,this.sec||0))),n=this.apr;this.panN!==e+""+n&&(this.panN=e+""+n,t.fillStyle="#1a1030",t.fillRect(0,0,256,256),t.strokeStyle="#3a2560",t.lineWidth=16,t.beginPath(),t.arc(128,128,96,0,7),t.stroke(),t.strokeStyle="#a56bff",t.lineCap="round",t.beginPath(),t.arc(128,128,96,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(.999,this.sec||0)+.001),t.stroke(),t.fillStyle=n?"#ffffff":"#cbb0ff",t.font="600 96px Fredoka,sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e,128,136),this.panT.needsUpdate=!0)}sigue(t){n0(this.us.filter(n=>n.hech).length),this.brilla(t,8);let e=this.us.find(n=>!n.hech);e?(this.camb=.22,this.prox=e):this.esp=.5}dedo(t,e,n){if(!this.pasos)return;let s=this.pasos[this.p];if(n==="fin"){this.toc=0;for(let c of this.us)c.ult=null;return}n==="ini"&&(this.px=t,this.py=e);let r=Math.hypot(t-(this.px??t),e-(this.py??e));this.px=t,this.py=e,this.toc=1,this.v2.set(t/innerWidth*2-1,1-e/innerHeight*2),this.ray.setFromCamera(this.v2,this.cam);let a=this.foco;if(!a||this.intro>0||this.camb>0||this.esp>0||a.hech){n==="ini"&&(this.toc=0);return}let o=new zn().setFromNormalAndCoplanarPoint(a.n.clone().applyQuaternion(this.H.quaternion),a.centro(.4)),l=this.ray.ray.intersectPlane(o,new I);if(l){if(this.hx=l.clone(),this.falta()){if(n==="ini"){La();let c=_i("mOp");c.classList.remove("late"),c.offsetWidth,c.classList.add("late")}return}if(s==="limar"){if(r>0){let c=a.lim;a.lim=Math.min(1,a.lim+Math.min(r,40)/380),a.forma(),c||(a.dibuja(),this.opciones()),this.t>(this.tl||0)&&(this.tl=this.t+.09,Jm(),this.brilla(a,3,["#fff4ea","#ffe0d0"],1))}a.lim>=1&&(a.hech=1,a.forma(),this.sigue(a))}else if(s==="pintar"){let c=a.g.worldToLocal(l.clone());if(Math.abs(c.x)<a.w*1.7&&c.y>-a.lb*.3&&c.y<a.l1*1.15){let h=a.pin;a.pincel(c.x,c.y),h||this.opciones(),this.t>(this.tl||0)&&(this.tl=this.t+.1,Km()),a.hech&&this.sigue(a)}else a.ult=null}else n==="ini"&&(s==="disenar"||s==="brillo")&&(a.disena(),a.salto=1,this.opciones(),this.sigue(a))}}paso(t){this.t+=t;let e=Math.sin,n=this.pasos[this.p],s=1-Math.exp(-t*6),r=this.H;r.position.y+=(0-r.position.y)*(1-Math.exp(-t*5)),r.updateMatrixWorld(),this.intro>0&&(this.intro-=t),this.camb>0&&(this.camb-=t,this.camb<=0&&(this.foco=this.prox)),this.esp>0&&(this.esp-=t,this.esp<=0&&this.ir(this.p+1));let a=n==="lampara";this.lam.position.y+=((a?-.12:5)-this.lam.position.y)*s;let o=a&&this.apr;this.uv.intensity+=((o?9:a?1.5:0)-this.uv.intensity)*s,this.mAcr.emissiveIntensity=this.uv.intensity*.07,this.mBoca.opacity+=((o?1:a?.3:0)-this.mBoca.opacity)*s,this.mAro.color.set(o?"#b06bff":"#dccbff"),o&&(this.sec+=t/1.8,this.t>(this.tl||0)&&(this.tl=this.t+.1,i0(this.sec)),_i("mBoton").style.setProperty("--p",Math.min(1,this.sec)),this.sec>=1&&(_i("mBoton").style.removeProperty("--p"),this.ir(this.p+1))),a&&this.pantalla();for(let T of this.us)if(T.salto>0){T.salto=Math.max(0,T.salto-t*3),T.m.scale.z=T.pz.scale.z=1;let D=1+e(T.salto*3.14)*.07;T.g.scale.setScalar(D)}let l=this.cam,c=Math.tan(l.fov*Math.PI/360),h=n==="quedaron",u=this.intro>0?null:this.foco,f=new I,d=new I,m=new I(0,1,0),v;if(u){let T=u.n.clone().applyQuaternion(r.quaternion),D=u.e.clone().applyQuaternion(r.quaternion);f.copy(u.centro(.5)),v=this.ho?.44:Math.max(.36/l.aspect,.6),f.addScaledVector(D,this.ho?-.012:this.sel?-.02:-.035),d.copy(T).multiplyScalar(.9).addScaledVector(D,-.22).add(new I(0,0,.25)).normalize(),m.lerp(D,.55),this.ho&&this.sel&&(f.x-=.06)}else{let T=h?e(this.t*.8)*.24:0;v=this.ho?h?2.3:2.75:Math.max((h?2:2.3)/l.aspect,3.1),f.set(-0,this.ho?.38:h?.3:.12,-.1),a&&(f.y+=this.ho?.52:.3),this.ho&&this.sel&&(f.x-=.35),d.set(e(T),-.3,Math.cos(T)).normalize()}let g=this.nueva===0&&this.ya?1-Math.exp(-t*6.5):1;this.ya=1,this.vis+=(v-this.vis)*g,this.ob.lerp(f,g),this.dir=this.dir?this.dir.lerp(d,g).normalize():d.clone(),this.arr.lerp(m,g),l.position.copy(this.ob).addScaledVector(this.dir,this.vis/2/c),l.up.copy(this.arr),l.lookAt(this.ob);let p=this.escP=ti(this.vis/3.1,.15,1.1);this.pts.material.size=.075*p;let _=this.luz,x=this.vis*(this.ho?1.25:.72)+.12,M=_.shadow.camera;_.target.position.copy(this.ob),_.position.copy(this.ob).add(new I(-2.3,2.3,4.9)),Math.abs(M.right-x)>x*.04&&(M.left=-x,M.right=x,M.top=x,M.bottom=-x,M.updateProjectionMatrix(),_.shadow.normalBias=.009*x,_.shadow.bias=-4e-4),this.piel.userData.u.fuerza.value=1;let P=(n==="limar"||n==="pintar")&&u;if(this.herr.visible=!!P&&!this.falta()&&!(this.esp>0)&&!(this.camb>0),P){this.lima.visible=n==="limar",this.pinc.visible=n==="pintar";let T=u.centro(n==="limar"?.97:.45),D=u.e.clone().applyQuaternion(r.quaternion),b=new I(...u.d.l).applyQuaternion(r.quaternion),w=this.toc&&this.hx?this.hx.clone():T.clone().addScaledVector(b,e(this.t*5)*(n==="limar"?.035:.012)).addScaledVector(D,n==="limar"?.006:e(this.t*3.4)*u.lb*.5);if(n==="limar"&&this.toc){let F=u.g.worldToLocal(w.clone()).y;F<u.largo()*.93&&w.addScaledVector(D,u.largo()*.93-F)}w.addScaledVector(u.n.clone().applyQuaternion(r.quaternion),.012),this.herr.position.lerp(w,this.nh===u?1-Math.exp(-t*(this.toc?30:9)):1),this.nh=u,this.herr.quaternion.copy(l.quaternion),this.herr.scale.setScalar(.3),this.lima.rotation.set(.35,0,-1.02),this.lima.position.set(-.3,-.2,.1),this.pinc.rotation.set(.75,0,-.55),this.pinc.position.set(0,0,0)}let E=this.pts.geometry.attributes.position;this.pol.forEach((T,D)=>{if(T.v<=0){E.setXYZ(D,-99,0,0);return}T.v-=t*1.5,T.x+=T.vx*t,T.y+=T.vy*t,T.z+=T.vz*t,T.vx*=.97,T.vy*=.97,E.setXYZ(D,T.x,T.y,T.z)}),E.needsUpdate=!0}};CanvasRenderingContext2D.prototype.roundRect||(CanvasRenderingContext2D.prototype.roundRect=function(i,t,e,n,s){s=Math.min(s,e/2,n/2),this.moveTo(i+s,t),this.arcTo(i+e,t,i+e,t+n,s),this.arcTo(i+e,t+n,i,t+n,s),this.arcTo(i,t+n,i,t,s),this.arcTo(i,t,i+e,t,s),this.closePath()});var Lb=i=>document.getElementById(i),uf=new URLSearchParams(location.search),q2=uf.has("prueba"),X0="mise-nails-1",Zu=window.__dir||(i=>i),y=window.__nails={est:"carga",S:null,clientas:[],mesas:[],equipo:[],pads:[],vel:1,doble:0,patines:0},X2=y,rc=()=>({v:1,dinero:0,salon:0,nivel:1,xp:0,dis:["nude","rojo"],mej:{zap:0,ban:0,man:0,maq:0,equ:0,pre:0},comp:[],pag:{},sem:{k:"",n:0},mes:{k:"",n:0},mejor:0,total:0,aten:0,tut:0,ult:Date.now(),ritmo:0,vip:0,son:1,mus:1}),q,zb=()=>{try{let i=JSON.parse(localStorage.getItem(X0));return i&&i.v===1?Object.assign(rc(),i):null}catch{return null}},$e=()=>{if(!(y.est==="carga"||y.demo)){q.ult=Date.now(),q.hora=Et.h;try{localStorage.setItem(X0,JSON.stringify(q))}catch{}}},Ub=()=>{let i=new Date,t=new Date(i);return t.setDate(i.getDate()-(i.getDay()+6)%7),[t.toISOString().slice(0,10),i.toISOString().slice(0,7)]},Yl=[0,5e3,6e4,8e5,1e7],I0=i=>Yl.reduce((t,e,n)=>i>=e?n:t,0);function ff(i){let[t,e]=Ub();q.sem.k!==t&&(q.sem={k:t,n:0}),q.mes.k!==e&&(q.mes={k:e,n:0}),q.dinero+=i,q.total+=i,q.sem.n+=i,q.mes.n+=i,q.mejor=Math.max(q.mejor,q.sem.n),y.ganado=(y.ganado||0)+i,Cr(q.dinero)}var Hi={zap:{max:6,c:60,k:2.5},ban:{max:6,c:50,k:2.6},man:{max:6,c:90,k:2.8},maq:{max:5,c:180,k:4.4},equ:{max:8,c:300,k:2.9},pre:{max:6,c:250,k:3.3}},Ss=i=>Math.round(Hi[i].c*Math.pow(Hi[i].k,q.mej[i])/10)*10,ac=[1,2.4,6],F0=[1,13,120],Db=()=>(2.75+q.mej.zap*.22)*(y.patines>0?1.5:1),Nb=()=>3+q.mej.ban,Fb=()=>4.6/(1+q.mej.maq*.22),Va=()=>1+q.mej.equ*.11,Fa=(i,t)=>Math.round(i.precio*ac[q.salon]*(t?1.5:1)*(1+q.mej.pre*.12)),Oa=i=>Math.round(5*Math.pow(i,1.62));function oc(i){let t=(3+i)*2,e=2+(i>1?1:0),n=[],s=t-e,r=["m1","recep","w0","m2","repo","w1","sill","m3","w2","p"+s,"w3","limp",...i?["m4","w4","cafe"]:[],...i>0?["m5","w5"]:[],...i>1?["m6","w6","repo2"]:[],"w"+s,"p"+(s+1),"cart","w"+(s+1),...i>1?["p"+(s+2),"w"+(s+2)]:[]],a=25;for(let o of r)n.push({id:o,c:Math.round(a*F0[i]/5)*5}),a*=a<200?1.65:a<720?1.28:1.04;return i<2&&n.push({id:"muda",c:Math.round(a*2*F0[i]/100)*100}),n}var tc=i=>ct({m:"pMesa",p:"pPedi",w:"pMani"}[/^[mpw]\d/.test(i)?i[0]:""]||{recep:"pRecep",repo:"pRepo",repo2:"pRepo",limp:"pLimp",sill:"pSill",cart:"pCart",cafe:"pBarra",muda:"pMuda"}[i]),Ga=i=>q.comp.includes(i),j2=()=>oc(q.salon).find(i=>!Ga(i.id)),nc=Lb("gl"),me=Vp(nc,2),ge=new Fn,un=new ze(30,1,.5,80),Ts=.4,Ju=.86,O0=2,Wi,ec=14,qi=0,Xi=0,Es,Ku=new I;y.R=me;y.cam=un;y.escena=ge;y.D=Et;y.MZ=Ct;Fp(me.getContext());var Lr,ji,df,B0=0,ef=-9;Xp();var lc=()=>{let i=innerWidth,t=innerHeight;me.setSize(i,t,!1),un.aspect=i/t;let e=Math.tan(Math.PI/12);ec=Math.max(3.05/(e*un.aspect),3.5/e*(i>t?.92:1)),ec=Math.min(ec,25),un.updateProjectionMatrix(),Es&&Es.medir(i,t)};addEventListener("resize",lc);addEventListener("orientationchange",()=>setTimeout(lc,300));var bi=new Ui((()=>{let i=new Xt(!1);i.caja(.25,.035,.135,.008,"#58c26a",0,0,0).caja(.07,.038,.138,.004,"#e9ffe9",0,0,0);let t;return i.fin().traverse(e=>{e.geometry&&(t=e.geometry)}),t})(),El[0],700);bi.castShadow=!0;bi.frustumCulled=!1;bi.count=0;var ki=new Ce,Wa=[],vn=(()=>{let t=new ie,e=new Float32Array(420*3).fill(-99),n=new Float32Array(420*3),s=new Float32Array(420);t.setAttribute("position",new qt(e,3)),t.setAttribute("color",new qt(n,3)),t.setAttribute("tam",new qt(s,1));let r=new we({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"attribute float tam;attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=tam*k/-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec3 c;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;float d=pow(p.x,.55)+pow(p.y,.55);float a=1.-smoothstep(.75,1.,d);if(a<.02)discard;gl_FragColor=vec4(mix(c,vec3(1.),.35*a),a);
#include <colorspace_fragment>
}`}),a=new cr(t,r);return a.frustumCulled=!1,a.renderOrder=5,{q:a,N:420,i:0,L:Array.from({length:420},()=>({v:0}))}})();function As(i,t,e,n=14,s=["#ffd34d","#ff7fc0","#8b5cf6","#28c4ff","#ffffff"],r=1){let a=vn.q.geometry.attributes,o=new xt;for(;n--;){let l=vn.i=(vn.i+1)%vn.N,c=Math.random()*6.28,h=(.6+Math.random()*1.5)*r;Object.assign(vn.L[l],{v:1,d:.5+Math.random()*.6,x:i,y:t,z:e,vx:Math.cos(c)*h,vy:1.4+Math.random()*2.2*r,vz:Math.sin(c)*h,s:.1+Math.random()*.13}),o.set(Yn(s)),a.color.setXYZ(l,o.r,o.g,o.b)}a.color.needsUpdate=!0}function Ob(i){let t=vn.q.geometry.attributes;for(let e=0;e<vn.N;e++){let n=vn.L[e];if(n.v<=0){t.tam.array[e]=0;continue}n.v-=i/n.d,n.vy-=5.2*i,n.x+=n.vx*i,n.y=Math.max(.03,n.y+n.vy*i),n.z+=n.vz*i,t.position.setXYZ(e,n.x,n.y,n.z),t.tam.array[e]=n.s*Math.sin(Math.min(1,n.v*1.4)*1.57)}t.position.needsUpdate=t.tam.needsUpdate=!0,vn.q.material.uniforms.k.value=nc.height/(2*Math.tan(un.fov*Math.PI/360))}function cc(i,t,e,n=.42){Wa.push({de:[...i],a:t,val:e,t:-Math.random()*.12,d:n,g:Math.random()*6})}function Bb(i){let t=0;for(let e of y.mesas){let n=e.nB=Math.min(24,e.plata?1+Math.floor(Math.log2(1+e.plata/(6*ac[q.salon]))*3):0);for(let s=0;s<n&&t<640;s++)ki.position.set(e.cx+(s%2-.5)*.27,e.cy+Math.floor(s/4)*.037,e.cz+((s>>1)%2-.5)*.15),ki.rotation.set(0,Math.sin(s*7.3)*.12,0),ki.updateMatrix(),bi.setMatrixAt(t++,ki.matrix)}for(let e=Wa.length;e--;){let n=Wa[e];n.t+=i/n.d;let s=typeof n.a=="function"?n.a():n.a;if(n.t>=1){Wa.splice(e,1),n.val&&(ff(n.val),Xm());continue}if(t>=700||n.t<0)continue;let r=n.t;ki.position.set(n.de[0]+(s[0]-n.de[0])*r,n.de[1]+(s[1]-n.de[1])*r+Math.sin(r*3.14)*.9,n.de[2]+(s[2]-n.de[2])*r),ki.rotation.set(r*5,n.g+r*4,0),ki.updateMatrix(),bi.setMatrixAt(t++,ki.matrix)}bi.count=t,bi.instanceMatrix.needsUpdate=!0}var Qu=new Map;function H0(i,t){let e=i+(t&&(t.clave||t.id)||"");if(Qu.has(e))return Qu.get(e);let n=document.createElement("canvas");n.width=176,n.height=200;let s=n.getContext("2d"),r=i==="vip";if(s.shadowColor="rgba(70,20,70,.35)",s.shadowBlur=12,s.shadowOffsetY=5,s.fillStyle=r?"#ffcf3a":i==="falta"?"#ffe9ef":"#ffffff",s.beginPath(),s.roundRect(16,12,144,144,46),s.fill(),s.beginPath(),s.moveTo(70,150),s.lineTo(88,184),s.lineTo(106,150),s.fill(),s.shadowColor="transparent",r&&(s.fillStyle="#fff8dd",s.beginPath(),s.roundRect(27,23,122,122,36),s.fill()),i==="quiere"||r)s.drawImage(wa(t,240),32,28,112,112);else if(i==="falta")s.fillStyle="#ff4d8d",s.beginPath(),s.roundRect(56,74,64,62,18),s.fill(),s.fillStyle="#2b2735",s.beginPath(),s.roundRect(72,32,32,46,8),s.fill(),s.fillStyle="rgba(255,255,255,.55)",s.beginPath(),s.roundRect(64,84,9,40,5),s.fill(),s.fillStyle="#fff",s.font="700 44px Fredoka,sans-serif",s.textAlign="center",s.fillText("!",91,121);else if(i==="sucia"){s.fillStyle="#ffd34d",s.beginPath(),s.roundRect(42,72,92,52,14),s.fill(),s.fillStyle="#49c48c",s.beginPath(),s.roundRect(42,104,92,24,10),s.fill(),s.fillStyle="#bfeaff";for(let[l,c,h]of[[58,58,13],[84,46,17],[112,58,12]])s.beginPath(),s.arc(l,c,h,0,7),s.fill()}else i==="regalo"?(s.fillStyle="#8b3dff",s.beginPath(),s.roundRect(46,74,84,62,10),s.fill(),s.fillStyle="#28c4ff",s.beginPath(),s.roundRect(40,58,96,24,8),s.fill(),s.fillStyle="#fff",s.fillRect(80,58,16,78),s.strokeStyle="#ff4f9a",s.lineWidth=9,s.beginPath(),s.ellipse(70,46,15,10,.5,0,7),s.stroke(),s.beginPath(),s.ellipse(106,46,15,10,-.5,0,7),s.stroke()):i==="feliz"&&(s.fillStyle="#ff3f7f",s.beginPath(),s.moveTo(88,128),s.bezierCurveTo(14,78,52,26,88,62),s.bezierCurveTo(124,26,162,78,88,128),s.fill());let a=new je(n);a.colorSpace=ne;let o=new ea({map:a,depthTest:!1,transparent:!0,toneMapped:!1});return o.color.setScalar(1.35),Qu.set(e,o),o}function zr(i,t,e,n){if(y.demo)return;i.gl||(i.gl=new Yo(H0(t,e)),i.gl.renderOrder=9,i.gl.center.set(.5,.06),ge.add(i.gl));let s=H0(t,e);i.gl.material!==s&&(i.gl.material=s,i.glT=0),i.gl.visible=!0,i.glT=Math.min(1,(i.glT||0)+y.dt*5);let r=.62*(1+Math.sin(i.glT*3.14)*.25)*Math.min(1,i.glT*1.5)*(1+Math.sin(y.t*3+(i.x||0))*.025);i.gl.scale.set(r*.88,r,1),i.gl.position.set(i.gx,n,i.gz)}var ws=i=>{i.gl&&(i.gl.visible=!1)},Hb=()=>new we({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{p:{value:0},c:{value:new xt("#2fd07f")}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;vec4 q=modelViewMatrix*vec4(0.,0.,0.,1.);q.xy+=position.xy;gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec2 u;uniform float p;uniform vec3 c;void main(){float r=length(u),a=atan(u.x,u.y)/6.2832;if(a<0.)a+=1.;float o=fwidth(r)*1.2;float f=smoothstep(1.,1.-o,r);if(f<.01)discard;float n=smoothstep(.62,.62+o,r)*smoothstep(.93,.93-o,r);vec3 k=mix(vec3(1.),a<p?c:vec3(.86,.8,.9),n);gl_FragColor=vec4(k,f);
#include <colorspace_fragment>
}`}),pf=[],j0=()=>{let i=new At(new Me(.44,.44),Hb());return i.renderOrder=10,i.visible=!1,ge.add(i),pf.push(i),i},kb=0,Dr=class{constructor(t,e,n,s=1.7){this.id=kb++,this.p=t,this.x=e,this.z=n,this.ang=0,this.vel=s,this.r=.21,this.cam=null,this.v=0,this.y=0,t.raiz.position.set(e,0,n),ge.add(t.raiz),this.som=Dl(.62,.62),ge.add(this.som),y.andan.push(this)}ir(t,e,n){this.cam=y.S.camino(this.x,this.z,t,e),this.dest=[t,e],this.al=n,this.trab=0}ruta(t,e){let[n,...s]=t;this.flojo=s.length>0,this.sig=s[0],this.ir(n[0],n[1],s.length?()=>this.ruta(s,e):e)}paso(t){let e=0,n=0;if(this.salto){let r=this.salto;r.t+=t/.42*(r.r||1);let a=Math.min(1,r.t),o=a*a*(3-2*a);this.x=r.de[0]+(r.a[0]-r.de[0])*o,this.z=r.de[1]+(r.a[1]-r.de[1])*o,this.y=r.y0+(r.y1-r.y0)*o+Math.sin(a*3.14)*r.h,this.giro(r.ang,t*1.6),this.v=0,a>=1&&(this.salto=null,r.al&&r.al())}else if(this.cam&&this.cam.length){let[r,a]=this.cam[0],o=r-this.x,l=a-this.z,c=Math.hypot(o,l),h=this.cam.length===1,u=h?this.flojo&&this.sig:this.cam[1];if(u&&c<(h?1.3:.5)&&(this.x-r)*(u[0]-r)+(this.z-a)*(u[1]-a)>0||c<(h?this.flojo?.4:.06:.16)){if(this.cam.shift(),!this.cam.length){this.cam=null;let d=this.al;this.al=null,d&&d()}}else{let d=Math.min(this.vel,h&&!this.flojo?c*6+.35:9);e=o/c*d,n=l/c*d;let m=0,v=1;for(let p of y.andan){if(p===this||p.fijo)continue;let _=p.x-this.x,x=p.z-this.z,M=Math.hypot(_,x);if(M>1.15||M<.001)continue;if((_*o+x*l)/(c*M)>.45){let E=o*x-l*_>=0?-1:1;m+=(p.v>.2&&p.cam?1:E)*(1-M/1.15)*1.6,M<.8&&this.est==="sale"&&p.est==="sale"?v=Math.min(v,.3):M<.5&&(v=Math.min(v,.72))}}let g=Math.hypot(e,n)||1;e=(e-n/g*m*d*.8)*v,n=(n+o/c*m*d*.8)*v,this.x+=e*t,this.z+=n*t,this.giro(Math.atan2(e,n),t),this.trab+=t,this.trab>2.2&&(this.trab=0,this.px!==void 0&&Math.hypot(this.x-this.px,this.z-this.pz)<.35&&(this.cam=y.S.camino(this.x,this.z,...this.dest)),this.px=this.x,this.pz=this.z)}}let s=Math.hypot(e,n);this.v+=(s-this.v)*Math.min(1,t*14)}giro(t,e){let n=t-this.ang;for(;n>Math.PI;)n-=6.2832;for(;n<-Math.PI;)n+=6.2832;this.ang+=n*Math.min(1,e*11)}pinta(t){let e=this.p;e.vel=this.v,e.raiz.position.set(this.x,this.y,this.z),e.raiz.rotation.y=this.ang,e.mover(t),this.som.position.x=this.x,this.som.position.z=this.z,this.som.visible=this.y<.3&&e.pose==="quieta"}saltar(t,e,n,s,r,a=.34){this.salto={t:0,de:[this.x,this.z],a:[t,e],y0:this.y,y1:n,ang:s,al:r,h:a}}soltar(){this.p.soltar(),this.som.removeFromParent(),this.gl&&this.gl.removeFromParent(),y.andan=y.andan.filter(t=>t!==this)}};function Vb(){let i=y.andan;for(let t=0;t<7;t++){for(let e=0;e<i.length;e++)for(let n=e+1;n<i.length;n++){let s=i[e],r=i[n],a=s.sent||s.quieto||s.salto,o=r.sent||r.quieto||r.salto;if(a&&o)continue;let l=r.x-s.x,c=r.z-s.z,h=s.sent||r.sent?.67:.71+(s.rol==="repo"?.06:0)+(r.rol==="repo"?.06:0),u=Math.hypot(l,c);if(u>=h||u<1e-5)continue;let f=a?0:s.cam||s.jug?1:.25,d=o?0:r.cam||r.jug?1:.25,m=f+d;if(!m)continue;let v=(h-u)/u;s.x-=l*v*f/m,s.z-=c*v*f/m,r.x+=l*v*d/m,r.z+=c*v*d/m}for(let e of i)!e.sent&&!e.salto&&!e.quieto&&y.S.choca(e,e.r*.9)}}var nf=class{constructor(t,e){let n=y.S.lugares[t],s=y.S.T;Object.assign(this,{i:t,tipo:e,x:n.x,z:n.z,stock:0,cap:4,plata:0,prog:0,sucia:0,cl:null,res:null,spa:e==="p"}),this.gx=n.x,this.gz=n.z;let r=this.spa?1:.72;this.trab={x:n.x,z:n.z+r,y:.035},this.par={x:n.x,z:n.z+r+.47};{let c=rm(s);c.position.set(n.x,0,this.trab.z),this.ban=c}y.S.obs.push([n.x-.2,this.trab.z-.2,n.x+.2,this.trab.z+.2]),this.acc=this.spa?{x:n.x+.78,z:n.z-.3}:{x:n.x+.64,z:n.z-.78},this.sill=this.spa?{x:n.x,z:n.z-.42,y:.1}:{x:n.x,z:n.z-.7,y:.03},this.cx=n.x+(this.spa?.72:.5),this.cy=this.spa?.3:.55,this.cz=n.z+(this.spa?.42:.1);let a=this.g=new ye;if(a.position.set(n.x,0,n.z),y.S.raiz.add(a),this.ban.position.set(0,0,this.trab.z-n.z),a.add(this.ban),this.spa){a.add(um(s));let c=new Xt;c.cil(.2,.2,.03,"#fff7f2",.72,.27,.42,1).cil(.02,.02,.26,"#e5b64c",.72,.01,.42,2).cil(.12,.12,.02,"#e5b64c",.72,0,.42,2),a.add(c.fin()),y.S.obs.push([n.x-.46,n.z-.82,n.x+.46,n.z+.54]),this.r=[.72,.6]}else{this.maq();let c=sm(s);c.position.z=-.7,a.add(c),y.S.obs.push([n.x-.75,n.z-.31,n.x+.75,n.z+.31],[n.x-.24,n.z-.98,n.x+.24,n.z-.5])}let o=Dl(2.1,1.7);o.position.set(0,.006,-.1),a.add(o),this.fr=Array.from({length:4},(c,h)=>{let u=cu(h*3+1);return u.scale.setScalar(.72),u.position.set(this.spa?-.62+h%2*.13:-.02+h*.1-.3+.3,this.spa?0:.545,this.spa?.3+(h>>1)*.13:.22),u.visible=!1,a.add(u),u});let l=new Xt(!1);for(let[c,h,u]of[[-.12,.1,"#ffe3ec"],[.05,.02,"#fff"],[.16,.13,"#ffc9da"],[-.02,.17,"#f4b7c9"],[.22,.02,"#ffe9b8"]])l.esf(.035,u,c,.56,h,0,1.2,.5,1);this.mug=l.fin(!1),this.mug.visible=!1,this.spa&&this.mug.position.set(0,-.55,.62),a.add(this.mug),this.an=j0(),this.an.position.set(n.x,1.72,n.z+.1)}maq(){this.spa||(this.mm&&this.mm.removeFromParent(),this.mm=im(y.S.T,q.mej.maq),this.g.add(this.mm))}mover(t){let e=this.cl,n=0,s=y.yo,r=y.est==="juego"&&Math.hypot(s.x-this.trab.x,s.z-this.trab.z)<.74,a=s.mesa===this&&s.sent;this.cerca=r;let o=this.man,l=o&&o.lista;if((r||Math.hypot(s.x-this.x,s.z-this.z-.25)<1.3)&&(y.llevo>0&&this.stock<this.cap&&y.t>y.tDeja&&(y.tDeja=y.t+.13,y.llevo--,y.pila(),this.stock++,this.frascos(),$m(this.stock),q.tut===2&&Ur(3)),this.plata>0&&y.est==="juego"&&this.junta()),this.sucia>0){let c=0;r&&(c+=1.5),l&&(c+=.55*Va()),this.limp&&(c+=1.7*Va()),c&&(this.sucia-=c*t/1.1,this.sl||(this.sl=1,r&&Zm())),this.sucia<=0&&(this.sucia=0,this.sl=0,this.mug.visible=!1,As(this.x,.65,this.z,8,["#fff","#bfeaff"])),zr(this,"sucia","",1.02),this.an.visible=!1,l&&(o.p.pose="atiende"),a&&(s.p.pose="atiende");return}e&&e.est==="sentada"&&(this.arr||this.stock>0&&(a||l)&&!(e.vip&&!y.vipAuto(this))&&(this.stock--,this.frascos(),this.arr=1),this.arr&&(a&&(n+=1+q.mej.man*.28),l&&(n+=.8*Va()),this.prog+=n*t/Fb(),this.prog>=1&&this.termina(1))),this.gy=1,e&&e.est==="sentada"?this.arr?(ws(this),this.an.visible=!0,this.an.material.uniforms.p.value=this.prog):(this.stock<=0?zr(this,"falta","",1.62):zr(this,e.vip?"vip":"quiere",e.d,1.62),this.an.visible=!1):(ws(this),this.an.visible=!1),l&&(o.p.pose=this.arr&&e?"atiende":"banco"),a&&(s.p.pose=this.arr&&e?"atiende":"banco"),this.trabajoYo=r&&!a&&this.sucia>0}frascos(){this.fr.forEach((t,e)=>t.visible=e<this.stock)}termina(t,e,n){let s=this.cl;this.prog=0,this.arr=0;let r=e??Math.round(Fa(s.d,this.spa)*t*(y.doble>0?2:1));this.plata+=r,this.cl=null,q.aten++,J0(s.vip?3:1),n||(Vl(),As(this.x,1.2,this.z-.3,16)),this.sucia=1,this.mug.visible=!0,s.feliz(this,n),r&&_0("+"+Pe(r),this.cx,1,this.cz),q.tut===3&&Ur(4)}junta(){let t=Math.min(14,3+this.nB),e=this.plata;this.plata=0;for(let n=0;n<t;n++){let s=Math.floor(e*(n+1)/t)-Math.floor(e*n/t);cc([this.cx,this.cy+.1,this.cz],()=>[y.yo.x,.9,y.yo.z],s,.3+n*.03)}q.tut===4&&Ur(5)}};y.vipAuto=i=>i.man&&i.cl.esp>22;var Y0=()=>q.nivel>=3&&q.dis.length>=4,Gb=(i,t=1)=>i[Math.min(i.length-1,Math.floor(Math.pow(Math.random(),t)*i.length))];function Wb(){let i=wr.slice(0,Math.min(wr.length,5+q.nivel)),t=["liso",...q.dis.filter(o=>!Mu.includes(o)&&o!=="mise").sort((o,l)=>He[l].precio-He[o].precio)],e=Math.random()<.14?"liso":t[1+Math.floor(Math.pow(Math.random(),1.6)*(t.length-1))],n=Gb(i.filter(o=>!(bu[e]||[]).includes(o.c))).c,s=Math.floor(Math.random()*5),r=Math.random(),a=r<.36?0:r<.72?1:2;return{f:s,b:n,id:e,per:a,cols:i,diss:t,d:Zn(e,s,n),base:Math.max(He[e]?.precio||6,He[t[1]].precio*.6)}}function qb(i,t,e=Math.random,n=Ar){let s=(t.f!==i.f)+(t.b!==i.b)+(t.id!==i.id);if(!s)return{tipo:"justo",k:1.15};let r=c=>c==="liso"?5:n.porId[c].precio,a=(n.CHOCA[t.id]||[]).includes(t.b),o=[.17,.34,.5][i.per]-(s-1)*.05+(r(t.id)>r(i.id)*1.05?.08:r(t.id)<r(i.id)*.95?-.08:0);a&&(o*=.15);let l=e();return l<o?{tipo:"encanto",k:1.7+e()*.8}:l<o+.3?{tipo:"maso",k:.5+e()*.2}:{tipo:"odio",k:e()<.4?0:.1+e()*.12}}var sf=class extends Dr{constructor(t){let e=y.S,n=y.demo?e.x1+5:e.x0-4;if(super(zm(t?{cuerpo:"vestido",ropa:"#ffcf3a",detalle:"#fff"}:{}),n,e.z1+(y.demo?2.05:.95),1.55+Math.random()*.3),this.est="llega",this.vip=t,this.esp=0,t){let a=_m();a.position.y=.33+.2,this.p.B[2].add(a),this.cor=a}let s=q.dis.length,r=Math.random();this.d=He[q.dis[r<.62?Math.max(0,s-1-Math.floor(Math.random()*3)):Math.floor(Math.random()*s)]],t&&(this.d=He[q.dis[s-1]],Y0()&&(this.ped=Wb(),this.d=this.ped.d)),this.ruta([[e.puerta.x-.56,e.z1+(y.demo?2.05:.95)],[e.puerta.x-.56,e.z1+.1],y.demo?[e.puerta.x-.45,e.z1-1.9]:[e.puerta.x-.7,e.z1-.5]],()=>{Pu(),this.est="cola",this.pc=-1})}mover(t){if(this.esp+=t,this.est==="llega"&&!y.demo&&this.cam&&!this.flojo&&this.z<y.S.z1-.1&&Math.hypot(this.x-this.dest[0],this.z-this.dest[1])<1){let e=this.al;this.cam=this.al=null,e()}if(this.est==="sale"&&this.x>y.S.x1+6&&(this.ido=1),this.gx=this.x,this.gz=this.z,this.est==="cola"){let e=y.colaL.indexOf(this);if(e<0)y.colaL.push(this);else if(e!==this.pc&&e<y.S.cola.length){this.pc=e;let n=y.S.cola[e];this.enP=0,this.ir(n.x,n.z,()=>{this.enP=1})}this.enP&&(this.giro(-Math.PI/2,t),this.p.cara=this.esp>40?5:0),e===0&&this.enP?zr(this,this.vip?"vip":"quiere",this.d,1.62):ws(this)}else this.est!=="sale"?ws(this):this.fz>0?(this.fz-=t,zr(this,"feliz","",1.62)):ws(this)}aMesa(t){y.colaL.shift(),this.flojo=!1,this.est="camina",this.p.cara=2,t.res=this,this.m=t,this.ir(t.acc.x,t.acc.z,()=>{this.saltar(t.sill.x,t.sill.z,t.sill.y,0,()=>{this.sent=1,this.quieto=1,this.p.pose="sentada",this.est="sentada",this.esp=0,t.cl=this,t.res=null},t.spa?.55:.3),setTimeout(()=>0),this.p.pose="quieta"})}feliz(t,e){this.p.cara=e?3:2,e||this.p.hacer("mira",1.1),this.est="feliz",this.esp2=0;let n=()=>{if(y.andan.some(s=>s!==this&&!s.sent&&!s.jug&&Math.hypot(s.x-t.acc.x,s.z-t.acc.z)<.62)&&(this.esp2+=.2)<4)return rf(.2,n);this.sent=0,this.p.pose="quieta",this.saltar(t.acc.x,t.acc.z,0,Math.PI/2,()=>{this.quieto=0,t.libre=1,this.est="sale",this.fz=e?0:2.4;let s=y.S;this.ruta([[s.puerta.x+.56,s.z1-2.6],[s.puerta.x+.56,s.z1-.5],[s.puerta.x+.56,s.z1+.1],[s.puerta.x+.7,s.z1+.95],[s.puerta.x+2.4,s.z1+1.15],[s.x1+7,s.z1+1.2]],()=>{this.ido=1})},t.spa?.55:.3),t.saliendo=null};rf(1.1,n),t.saliendo=this}},qa=[],rf=(i,t)=>qa.push({t:y.t+i,f:t}),ic=class extends Dr{constructor(t,e,n){let s=y.S;super(Dm(e,t),s.puerta.x,s.z1+1,1.8),this.rol=t,this.m=n,this.llevo=0,this.t=0,this.p.cara=2,Pu(),t==="mani"?(n.man=this,this.ir(n.par.x,n.par.z,()=>this.puesto())):t==="recep"?this.ir(s.rec.staff.x,s.rec.staff.z,()=>this.puesto()):this.lista=1}puesto(t){if(this.rol==="mani"){let n=this.m,s=()=>{this.sent=1,this.quieto=1,this.lista=1,this.p.pose="banco"};return y.yo.mesa===n&&tg(1),t?(this.x=n.trab.x,this.z=n.trab.z,this.y=n.trab.y,this.ang=Math.PI,s()):this.saltar(n.trab.x,n.trab.z,n.trab.y,Math.PI,s,.2)}this.lista=1,this.quieto=1,[this.x,this.z]=this.dest;let e=y.S;e.obs.push([this.x-.13,this.z-.13,this.x+.13,this.z+.13]),e.mapa();for(let n of y.andan)n.cam&&(n.cam=e.camino(n.x,n.z,...n.dest))}directo(){this.cam&&(this.rol==="mani"||this.rol==="recep")?([this.x,this.z]=this.dest,this.cam=null,this.al=null,this.puesto(1)):(this.x=y.S.est.pick.x-.9,this.z=y.S.est.pick.z+.1,this.cam=null)}mover(t){if(this.vel=1.8*Va(),this.rol==="mani"&&this.lista&&this.giro(Math.PI,t),this.rol==="recep"&&this.lista&&this.giro(Math.PI/2,t),this.rol==="repo"&&this.cam&&this.dest&&Math.hypot(this.x-this.dest[0],this.z-this.dest[1])<.33&&(this.cam=null),this.rol==="repo"&&!this.cam)if(this.t-=t,this.llevo<4&&this.mod!=="da")Math.hypot(this.x-y.S.est.pick.x-this.off(),this.z-y.S.est.pick.z)>.35?this.falta()&&this.ir(y.S.est.pick.x+this.off(),y.S.est.pick.z):(this.giro(Math.PI,t),this.t<=0&&(this.t=.28,this.llevo++,this.pila(),this.llevo>=4&&(this.mod="da")));else{let e=this.falta();if(this.ob=this.llevo?e:null,!this.llevo)this.mod="va";else if(e){let n=this.lugar(e);Math.hypot(this.x-n.x,this.z-n.z)<.4?this.t<=0&&(this.t=.2,e.stock++,e.frascos(),this.llevo--,this.pila(),this.giro(Math.atan2(e.x-this.x,e.z-this.z),1)):this.ir(n.x,n.z)}}if(this.rol==="limp"&&!this.cam)if(this.lm&&this.lm.sucia>0)this.lm.limp=1,this.p.pose="trabaja",this.giro(Math.atan2(this.lm.x-this.x,this.lm.z-this.z),t);else{this.lm&&(this.lm.limp=0,this.lm=null),this.p.pose="quieta";let e=y.mesas.filter(n=>n.sucia>.15&&!n.cerca).sort((n,s)=>Ir(this,n)-Ir(this,s))[0];if(e){this.lm=e;let n=e.spa?.82:1.05;this.ir(e.x+k0(e)*n,e.z+(e.spa?.3:.2))}}else this.rol==="limp"&&(this.p.pose="quieta",this.lm&&this.lm.sucia<=0&&(this.lm.limp=0,this.lm=null,this.cam=null))}off(){return this.seg?.55:-.45}lugar(t){return{x:t.x+k0(t)*(t.spa?.8:1.05),z:t.z+.3}}falta(){let t=y.equipo.find(n=>n!==this&&n.rol==="repo"&&n.ob),e=t&&this.lugar(t.ob);return y.mesas.filter(n=>{if(n.stock>=n.cap-(this.llevo?0:1))return!1;if(!e||!this.llevo)return!0;let s=this.lugar(n);return Math.hypot(s.x-e.x,s.z-e.z)>.9}).sort((n,s)=>n.stock-s.stock||Ir(this,n)-Ir(this,s))[0]}pila(){this.p.carga=this.llevo,$0(this,this.llevo)}},k0=i=>i.x-1.05<y.S.x0+1.9?1:-1,Ir=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function $0(i,t){if(!i.band){i.band=new ye;let e=new Xt(!1);e.caja(.42,.025,.3,.012,"#fff7f2",0,0,0,1),i.band.add(e.fin()),i.band.position.set(0,.7,.36),i.p.raiz.add(i.band),i.fr=[]}for(;i.fr.length<t;){let e=cu(i.fr.length*5+2),n=i.fr.length;e.position.set((n%3-1)*.13,.025+Math.floor(n/6)*.2,(Math.floor(n/3)%2-.5)*.13),i.band.add(e),i.fr.push(e)}i.fr.forEach((e,n)=>e.visible=n<t),i.band.visible=t>0}y.pila=()=>{y.yo.p.carga=y.llevo,$0(y.yo,y.llevo)};var sc=class{constructor(t){this.d=t,this.id=t.id;let e=y.S,n=+t.id.slice(1),s=/^[mpw]\d/.test(t.id)?t.id[0]:"",r=e.lugares[n],[a,o]=s==="w"?r.z>-2?[r.x,r.z+1.97]:[r.x+.74,r.z+(y.mesas.find(c=>c.i===n&&c.spa)?1.8:1.56)]:s?[r.x,r.z]:{recep:[e.x0+.75,e.z1-.62],repo:[e.hueco.repo,1.95],repo2:[e.hueco.repo,1.95],limp:[e.x1-1.35,e.z1-.85],sill:[e.hueco.sill,1.95],cafe:[e.hueco.cafe,1.95],cart:[e.puerta.x-2.3,e.z1-.6],muda:[e.hueco.muda,1.95]}[t.id];this.x=a,this.z=o,this.falta=t.c-(q.pag[t.id]||0),this.c=document.createElement("canvas"),this.c.width=this.c.height=256,this.tx=new je(this.c),this.tx.colorSpace=ne,this.tx.anisotropy=4;let l=s==="m"||s==="p"||t.id==="muda"?1.3:.98;this.T=l,this.m=new At(new Me(l,l),new xe({map:this.tx,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.m.rotation.x=-Math.PI/2,this.m.rotation.z=Ts,this.m.position.set(a,.014,o),this.m.renderOrder=3,ge.add(this.m),this.dibuja(),this.k=0}dibuja(){let t=this.c.getContext("2d"),e=1-this.falta/this.d.c,n=this.id==="muda";t.clearRect(0,0,256,256),t.fillStyle=n?"rgba(139,61,255,.9)":"rgba(52,30,66,.62)",t.beginPath(),t.roundRect(8,8,240,240,52),t.fill(),t.save(),t.clip(),t.fillStyle=n?"#28c4ff":"#2fd07f",t.fillRect(8,248-240*e,240,240*e),t.restore(),t.strokeStyle="#fff",t.lineWidth=9,t.setLineDash([26,15]),t.beginPath(),t.roundRect(12,12,232,232,48),t.stroke(),t.setLineDash([]),t.textAlign="center",t.fillStyle="#fff";let s=tc(this.id),r=44;do t.font=`600 ${r}px Fredoka,sans-serif`,r-=2;while(t.measureText(s).width>205);t.fillText(s,128,100);let a=Pe(Math.ceil(this.falta));r=66;do t.font=`700 ${r}px Fredoka,sans-serif`,r-=2;while(t.measureText(a).width>200);t.fillStyle="#ffe36b",t.fillText(a,128,178),this.tx.needsUpdate=!0}mover(t){this.k=Math.min(1,this.k+t*3);let e=this.k<1?1+Math.sin(this.k*3.14)*.15:1+(q.dinero>=this.falta?Math.sin(y.t*4.5)*.035:0);this.m.scale.setScalar(Math.min(1,this.k*1.6)*e);let n=y.yo;if(!(Math.abs(n.x-this.x)<this.T*.5&&Math.abs(n.z-this.z)<this.T*.5)||n.sent||n.salto||n.v>.5){this.en=0;return}if(this.en=(this.en||0)+t,this.en<.3||q.dinero<1)return;this.ac=(this.ac||0)+Math.max(this.d.c/1.3,22)*t;let r=Math.min(Math.floor(q.dinero),Math.ceil(this.falta),Math.floor(this.ac));r<1||(this.ac-=r,q.dinero-=r,this.falta-=r,q.pag[this.id]=this.d.c-this.falta,Cr(q.dinero),y.t>(this.tb||0)&&(this.tb=y.t+.07,cc([n.x,.9,n.z],[this.x,.05,this.z],0,.34),jm(),this.dibuja()),this.falta<=.01&&this.listo())}listo(){if(q.comp.push(this.id),delete q.pag[this.id],this.m.removeFromParent(),y.pads=y.pads.filter(t=>t!==this),As(this.x,.3,this.z,40,void 0,1.5),vi(),Z0(25),this.id==="muda"){Vu(),q.comp.pop(),q.muda=1,$e();return}af(this.id,!0),q.tut===5&&Ur(6),J0(2),mf(),$e()}},Z0=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}};function tf(i){i.scale.setScalar(.01),y.apar.push({g:i,t:0})}function af(i,t){let e=y.S,n=+i.slice(1),s=i[0];if(/^[mp]\d/.test(i)){let r=new nf(n,s);if(y.mesas.push(r),t){tf(r.g);let a=y.yo;Math.hypot(a.x-r.x,a.z-r.z)<1.4&&(a.x=r.par.x,a.z=r.par.z)}else r.stock=2,r.frascos()}else if(/^w\d/.test(i)){let r=y.mesas.find(o=>o.i===n),a=new ic("mani",n,r);y.equipo.push(a),t||a.directo()}else if(i==="recep"||i==="limp"||i==="repo"||i==="repo2"){let r=new ic(i==="repo2"?"repo":i,{recep:3,repo:4,repo2:1,limp:2}[i]);r.seg=i==="repo2",y.equipo.push(r),i==="recep"&&(y.recep=r),t||r.directo(),i==="repo2"&&!t&&(r.x-=.7),i==="limp"&&!t&&(r.x=0,r.z=1.2)}else if(i==="sill"){let r=e.pon(pm(e.T),e.sillones.x,e.sillones.z,Math.PI/2,.66,1.75);t&&tf(r)}else if(i==="cafe"){let r=e.pon(mm(e.T),e.cafe.x,e.cafe.z,-Math.PI/2,.56,1.5);t&&tf(r)}else i==="cart"&&(e.neon.visible=!0);if(e.mapa(),t)for(let r of y.andan)r.cam&&(r.cam=e.camino(r.x,r.z,...r.dest))}function mf(){for(let e of y.pads)e.m.removeFromParent();if(y.pads=[],q.tut<5)return;let i=oc(q.salon).filter(e=>!Ga(e.id)),t=[];for(let e of i){if(t.length>=(q.comp.length>3?2:1))break;let n=/^w(\d+)/.exec(e.id);n&&!y.mesas.some(s=>s.i===+n[1])||e.id==="muda"&&i.length>1||t.push(e)}y.pads=t.map(e=>new sc(e))}function J0(i){q.xp+=i;let t=0;for(;q.xp>=Oa(q.nivel);)q.xp-=Oa(q.nivel),q.nivel++,t=1;if(Hu(q.nivel,q.xp/Oa(q.nivel)),t){let e=Math.round(He[q.dis[q.dis.length-1]].precio*ac[q.salon]*6);Pa(),Z0(40);let n=y.yo;As(n.x,1.4,n.z,60,void 0,1.7),n.p.hacer("festeja",1.6),n.p.cara=2,rf(1.8,()=>{n.p.cara=0}),w0(q.nivel,e,$n.some(s=>s.niv===q.nivel));for(let s=0;s<10;s++)cc([n.x,2.6,n.z],()=>[y.yo.x,.9,y.yo.z],Math.floor(e*(s+1)/10)-Math.floor(e*s/10),.6+s*.05);$e()}g0(q)}function Wu(i){return q.dinero<i.costo||q.nivel<i.niv||q.dis.includes(i.id)?La():(q.dinero-=i.costo,q.dis.push(i.id),Cr(q.dinero),vi(),$e(),!0)}function qu(i){let t=Ss(i);if(q.mej[i]>=Hi[i].max||q.dinero<t)return La();if(q.dinero-=t,q.mej[i]++,Cr(q.dinero),vi(),i==="maq")for(let e of y.mesas)e.maq(),As(e.x,.8,e.z,14);return $e(),!0}function Ur(i){q.tut=i,i===5&&mf(),i>=6&&(q.tut=9),$e()}function K0(){let i=q.tut,t=y.mesas[0];if(i===0)return[ct("g1"),y.colaL.length&&y.colaL[0].enP?{x:y.S.rec.staff.x+.05,z:y.S.rec.z}:null];if(i===1)return[ct("g2"),y.S.est.pick];if(i===2)return[ct("g3"),t.par];if(i===3)return[ct("g4"),y.yo.mesa===t?null:t.par];if(i===4)return[ct("g5"),{x:t.x+.75,z:t.z+.62}];let e=y.pads[0];return i===5&&e?q.dinero>=e.falta?[ct("g6"),e]:[ct("gCompra",{p:Pe(e.falta),n:tc(e.id)}),y.mesas.some(n=>n.plata)?{x:t.x+.75,z:t.z+.62}:null]:e?e.id==="muda"&&q.dinero>=e.falta?[ct("gMuda"),e]:q.dinero>=e.falta?[ct("gListo",{n:tc(e.id)}),e]:[ct("gCompra",{p:Pe(e.falta),n:tc(e.id)}),null]:["",null]}var Gi,yi;function Xb(i){if(!Gi){Gi=vm(),ge.add(Gi);let r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d");a.strokeStyle="#ffd21f",a.lineWidth=24,a.lineCap=a.lineJoin="round",a.shadowColor="rgba(80,30,80,.5)",a.shadowBlur=8,a.beginPath(),a.moveTo(26,82),a.lineTo(64,42),a.lineTo(102,82),a.stroke(),yi=new At(new Me(.42,.42),new xe({map:new je(r),transparent:!0,depthWrite:!1,toneMapped:!1})),yi.rotation.order="YXZ",yi.rotation.x=-Math.PI/2,yi.renderOrder=4,ge.add(yi)}let[t,e]=K0();v0(y.bot&&y.bot.modo==="trae"&&y.bot.esp>38&&q.tut>=9?ct("gRegalo"):t),Gi.visible=!!e;let n=y.yo;e&&(Gi.position.set(e.x,(e instanceof sc?.55:1)+Math.abs(Math.sin(y.t*4))*.22,e.z),Gi.rotation.y=y.t*2);let s=e?Ir(n,e):0;if(yi.visible=s>1.3,s>1.3){let r=Math.atan2(e.x-n.x,e.z-n.z),a=.62+Math.sin(y.t*7)*.07;yi.position.set(n.x+Math.sin(r)*a,.03,n.z+Math.cos(r)*a),yi.rotation.y=r+Math.PI}}function jb(i){let t=y.bot,e=y.S;t&&(t.modo==="casa"?(t.giro(-Math.PI*.3,i),ws(t),y.tReg-=i,t.p.cara=Math.sin(y.t*.4)>.6?2:0,Math.hypot(y.yo.x-t.x,y.yo.z-t.z)<1.1&&y.t>(t.sal||0)&&(t.sal=y.t+14,t.p.hacer("saluda",1.6),t.p.cara=2),y.tReg<=0&&q.tut>=9&&y.est==="juego"&&(t.modo="trae",t.caja=t.caja||xm(),t.caja.scale.setScalar(.8),t.caja.position.set(0,.55,.36),t.p.raiz.add(t.caja),t.caja.visible=!0,t.p.carga=1,Ia(),t.esp=45)):t.modo==="trae"&&(t.esp-=i,t.p.cara=2,t.gx=t.x,t.gz=t.z,zr(t,"regalo","",1.5),t.giro(Math.atan2(y.yo.x-t.x,y.yo.z-t.z),i),Ir(t,y.yo)<.95&&y.est==="juego"?(V0(),y.est="cartel",T0(Yb)):t.esp<=0&&V0()))}var V0=()=>{let i=y.bot;i.p.carga=0,i.caja.visible=!1,y.tReg=120+Math.random()*50,i.modo="casa"},Q0=()=>Math.max(40,Math.round(Math.max(q.ritmo*45,He[q.dis[q.dis.length-1]].precio*ac[q.salon]*10)));y.sobre=Q0;function Yb(i){y.est="juego";let t=y.yo;if(i==="x")y.doble=60;else if(i==="v")y.patines=60;else{let e=Q0();for(let n=0;n<16;n++)cc([t.x+Math.cos(n)*.8,2.4,t.z+Math.sin(n)*.8],()=>[y.yo.x,.9,y.yo.z],Math.floor(e*(n+1)/16)-Math.floor(e*n/16),.5+n*.04)}Ia(),As(t.x,1.3,t.z,40,void 0,1.4),t.p.hacer("festeja",1.1)}var Vi={};function ja(){for(let s of[...y.andan||[]])s.soltar();for(let s of y.mesas)s.gl&&s.gl.removeFromParent(),s.an.removeFromParent();for(let s of y.pads)s.m.removeFromParent();y.S&&y.S.soltar(),y.andan=[],y.mesas=[],y.equipo=[],y.pads=[],y.apar=[],y.colaL=[],qa.length=Wa.length=0,y.recep=null,y.llevo=0,y.t=y.t||0,y.dt=.016,y.tDeja=y.tAg=0,y.nac=1,y.tReg=95,y.recP=0;let i=y.S=new Ul(q.salon,Vi);ge.add(i.raiz);let t=i.T;ge.background=null,ge.fog=ge.fog||new jo(t.fondo,26,90),ef=-9;let e=(s,r)=>{let a=document.createElement("canvas");a.width=256,a.height=336;let o=a.getContext("2d"),l=o.createLinearGradient(0,0,0,336);l.addColorStop(0,["#ffe3ee","#e5dcff","#d5f3ff"][r%3]),l.addColorStop(1,["#ff9dc0","#a98bff","#7fd0f5"][r%3]),o.fillStyle="#fff",o.fillRect(0,0,256,336),o.fillStyle=l,o.fillRect(12,12,232,312),s.forEach((h,u)=>{o.save(),o.translate(128,330),o.rotate((u-1)*.34),o.drawImage(wa(h,240),-62,-268-(u===1?22:0),124,124),o.restore()});let c=new je(a);return c.colorSpace=ne,c};i.poster(e(["flores","francesita","corazones"],0),i.x0+.06,-1.45,Math.PI/2),i.poster(e(["ojogato","cromo","galaxia"],1),i.x0+.06,.2,Math.PI/2),i.poster(e(["leopardo","llamas","dorado"],2),i.x1-.06,-1.45,-Math.PI/2),i.poster(e(["aura","mariposas","holo"],0),i.x1-.06,.2,-Math.PI/2),y.yo=new Dr(Um(),.1,1.4,3.35),y.yo.jug=1,y.yo.r=.22,af("m0"),q.tut<3&&(y.mesas[0].stock=0,y.mesas[0].frascos());for(let s of q.comp)af(s);y.recAn=j0(),y.recAn.position.set(i.rec.x,1.35,i.rec.z);let n=y.bot=new Dr(Nm(),i.robot.x,i.robot.z,1.9);if(n.modo="casa",n.quieto=1,mf(),qi=y.yo.x,Xi=y.yo.z,ge.add(bi,vn.q),Gi&&ge.add(Gi,yi),q.tut>=9)for(let s=0;s<Math.min(2,y.mesas.length);s++)gf();R0(q)}function gf(){let i=q.tut>=9&&q.aten>=5&&q.aten-(q.vip||0)>=(Y0()?6:9)&&!y.clientas.some(e=>e.vip);i&&(q.vip=q.aten);let t=new sf(i);return y.clientas.push(t),t}function Xu(){q.salon++,q.comp=[],q.pag={},q.muda=0,y.clientas=[],ja(),y.est="juego",Pa(),As(0,1.6,1,90,void 0,2),$e()}var ei={};addEventListener("keydown",i=>{ei[i.key.toLowerCase()]=1});addEventListener("keyup",i=>{ei[i.key.toLowerCase()]=0});var G0=y.pal={x:0,y:0};function $b(i,t,e,n){let s=y.yo;if(s.salto){s.paso(n);return}if(s.mesa){if(i>.2){let a=Math.cos(Ts),o=Math.sin(Ts);tg(0,t*a+e*o,-t*o+e*a)}return}if(s.qui=i>.06||s.v>.5?0:(s.qui||0)+n,s.qui<.1||y.est!=="juego")return;let r=y.mesas.find(a=>!a.man&&a.cl&&a.cl.est==="sentada"&&a.stock>0&&Math.hypot(s.x-a.trab.x,s.z-a.trab.z)<.74);r&&(s.mesa=r,s.v=0,s.saltar(r.trab.x,r.trab.z,r.trab.y,Math.PI,()=>{s.sent=1,s.p.pose="banco"},.16),s.salto.r=1.5)}function tg(i,t=0,e=1){let n=y.yo,s=n.mesa,r=y.S;if(!s)return;let a=[[s.par.x,s.par.z],[s.x+.64,s.trab.z+.1],[s.x-.64,s.trab.z+.1]].filter(([c,h])=>!r.M[Math.floor((h-r.gz)/r.C)*r.nx+Math.floor((c-r.gx)/r.C)]&&!y.andan.some(u=>u!==n&&!u.sent&&Math.hypot(u.x-c,u.z-h)<.4)),o=c=>(c[0]-s.trab.x)*t+(c[1]-s.trab.z)*e;i&&a.reverse();let l=i?a[0]:a.sort((c,h)=>o(h)-o(c))[0];l&&(n.mesa=null,n.sent=0,n.qui=-.25,n.p.pose="quieta",n.saltar(l[0],l[1],0,Math.atan2(t,e),null,.1),n.salto.r=2.6)}function vf(i){y.dt=i,y.t+=i;let t=y.S,e=y.yo,n=G0.x,s=G0.y;(ei.arrowleft||ei.a)&&(n-=1),(ei.arrowright||ei.d)&&(n+=1),(ei.arrowup||ei.w)&&(s-=1),(ei.arrowdown||ei.s)&&(s+=1);let r=Math.hypot(n,s);r>1&&(n/=r,s/=r,r=1),y.est!=="juego"&&(r=n=s=0),y.doble>0&&(y.doble-=i),y.patines>0&&(y.patines-=i);for(let d=qa.length;d--;)qa[d].t<=y.t&&qa.splice(d,1)[0].f();if($b(r,n,s,i),r>.06&&!e.salto&&!e.sent){let d=Math.cos(Ts),m=Math.sin(Ts),v=n*d+s*m,g=-n*m+s*d,p=Db();e.x+=v*p*i,e.z+=g*p*i,e.giro(Math.atan2(v,g),i*1.4),e.v+=(p*r-e.v)*Math.min(1,i*14)}else e.v*=Math.exp(-i*16);e.z=Math.min(e.z,t.z1-e.r),y.nac-=i;let a=y.clientas.filter(d=>["llega","cola"].includes(d.est)).length,o=Math.min(y.demo?2:t.cola.length,q.tut<6?1:2+Math.floor(y.mesas.length/2)+(Ga("sill")?1:0));y.nac<=0&&a<o&&(q.tut===0||q.tut>=4)&&y.est!=="titulo"&&(gf(),y.nac=q.tut<6?3:Math.max(1.1,6.2/(1+y.mesas.length*.42)*(Ga("cart")?.75:1)*(Ga("cafe")?.9:1))*(.8+Math.random()*.4));for(let d of y.andan)d.jug||d.paso(i);Vb();for(let d of[...y.clientas])d.mover(i),d.ido&&(d.soltar(),y.clientas=y.clientas.filter(m=>m!==d));y.colaL=y.colaL.filter(d=>d.est==="cola");let l=y.colaL[0],c=y.mesas.filter(d=>!d.cl&&!d.res&&!d.saliendo&&d.sucia<=0).sort((d,m)=>(m.man?2:0)+(m.stock?1:0)-(d.man?2:0)-(d.stock?1:0))[0],h=y.est==="juego"&&(Math.hypot(e.x-t.rec.staff.x,e.z-t.rec.staff.z)<.62||Math.hypot(e.x-t.rec.x,e.z-t.rec.z)<.82);l&&l.enP&&c&&(h||y.recep&&y.recep.lista)?(y.recP+=i*(h?1.5:0)+i*(y.recep&&y.recep.lista?.8*Va():0),y.recAn.visible=!0,y.recAn.material.uniforms.p.value=y.recP,y.recP>=1&&(y.recP=0,l.aMesa(c),Cu(),y.recep&&y.recep.p.hacer("saluda",.9),q.tut===0&&Ur(1))):(y.recAn.visible=!1,l||(y.recP=0)),y.est==="juego"&&Math.hypot(e.x-t.est.pick.x,e.z-t.est.pick.z)<.85&&y.llevo<Nb()&&y.t>y.tAg&&q.tut>=1&&(y.tAg=y.t+.16,y.llevo++,y.pila(),Ym(y.llevo),q.tut===1&&Ur(2));for(let d of y.mesas)d.saliendo&&d.saliendo.est==="sale"&&(d.saliendo=null),d.mover(i);for(let d of y.equipo)d.mover(i);for(let d of[...y.pads])y.est==="juego"&&d.mover(i);jb(i);let u=y.mesas.find(d=>d.trabajoYo);!e.sent&&!e.salto&&(e.p.pose=e.v<.3&&u&&!y.llevo?"trabaja":"quieta"),e.sent||e.salto?e.sent&&e.giro(Math.PI,i):e.v<.3&&u?e.giro(Math.atan2(u.x-e.x,u.z-e.z),i):e.v<.3&&h&&e.giro(Math.PI/2,i);let f=y.mesas.find(d=>d.cl&&d.cl.vip&&d.cl.est==="sentada"&&!d.arr&&Math.hypot(e.x-d.x,e.z-d.z)<2.1);M0(f&&y.est==="juego"?f:null,f&&rg(f)),o0(i,f);for(let d=y.apar.length;d--;){let m=y.apar[d];m.t+=i*2.6;let v=Math.min(1,m.t),g=1+2.4*Math.pow(v-1,3)+1.4*Math.pow(v-1,2);m.g.scale.setScalar(Math.max(.01,g)),v>=1&&y.apar.splice(d,1)}t.autosMover(i),t.viento.value=y.t,Bb(i),y.medR=(y.medR||0)+i,y.medR>20&&(q.ritmo=q.ritmo*.5+(y.ganado||0)/y.medR*.5,y.ganado=0,y.medR=0)}var W0=new I,q0=new I;function Zb(){let i=innerWidth>innerHeight,t=y.yo.x,e=Math.sin(y.t*.16)*.22;return W0.set(t+(i?.1:-.44)+e,1.12,i?8.9:9.5),q0.set(t+(i?-.95:-.44)+e*.3,i?1.42:2.02,0),{p:W0,m:q0,f:i?34:47}}function eg(i){y.quieta||(y.est!=="pausa"&&Hp(i*(y.demo?.6:1)),y.demo||kp(i)),vl(y.t),Wi.color.copy(Et.luz),Wi.intensity=Et.luzK,Wi.hemi.color.copy(Et.hemi),Wi.hemi.groundColor.copy(Et.suelo),Wi.hemi.intensity=Et.hemiK,ge.fog.color.copy(Ct.mzHor.value).lerp(Ct.mzCen.value,.3),El[3].color.setScalar(1+1.5*Ct.mzK.value);let t=y.S;for(let e of t.luces)e.visible=Ct.mzK.value>.02;t.faros.opacity=.75*Ct.mzK.value,t.lej.uniforms.uL.value.copy(Et.luz).multiplyScalar(Et.luzK*.3).add(Et.hemi.clone().multiplyScalar(Et.hemiK*.35)),df.paso(qi,Xi),Ru&&Ru(Et.noche,Et.llu),(B0-=i)<=0&&Math.abs(Et.h-ef)+Et.llu*0>.3&&(B0=3,ef=Et.h,ge.environment=Wp(me))}function Jb(i,t){if(t.updateMatrixWorld(),ng>1||!Lr.anda){Ct.mzOjo.value.copy(t.matrixWorld),ji.activo=!1,ji.paso(t),me.toneMappingExposure=Et.exp,me.render(i,t);return}ji.fuera=[df.me,bi,vn.q,...y.S.luces],ji.paso(t),Ct.mzOjo.value.copy(t.matrixWorld),ji.activo&&(me.shadowMap.autoUpdate=!1),Lr.dibujar(i,t),me.shadowMap.autoUpdate=!0}var of=[[2,.5,1,0],[1.7,.4,1,0],[1.7,.3,0,0],[1.5,0,0,0],[1.6,0,0,2],[1.3,0,0,2]],Xa=0,ng=0;function lf(i){Xa=y.esc=Math.max(0,Math.min(of.length-1,i));let[t,e,n,s]=of[Xa];O0=t,ng=s,ji.activo=e>0,ji.k=e||.3,Lr.ao=!!n,me.setPixelRatio(Math.min(devicePixelRatio||1,O0)),lc()}y.escalon=i=>lf(i);function ig(i){for(let l of y.andan)l.pinta(i);Ob(i),Xb(i);let t=y.yo,e=y.est==="titulo"||y.est==="demo",n=1-Math.exp(-i*5),s=t.x*.94,r=t.z-.1,a=ec;innerWidth>innerHeight&&(r+=.1),qi+=(s-qi)*n,Xi+=(r-Xi)*n,y.d=y.d?y.d+(a-y.d)*n:a,Ku.set(qi,.45,Xi),un.position.set(qi+Math.sin(Ts)*Math.cos(Ju)*y.d,.45+Math.sin(Ju)*y.d,Xi+Math.cos(Ts)*Math.cos(Ju)*y.d);let o=30;if(e||y.vue>0){y.vue=e?1:Math.max(0,y.vue-i/1.7);let l=y.vue<.5?2*y.vue*y.vue:1-2*(1-y.vue)**2,c=Zb();un.position.lerp(c.p,l),Ku.lerp(c.m,l),o+=(c.f-o)*l}un.fov!==o&&(un.fov=o,un.updateProjectionMatrix()),un.lookAt(Ku),eg(i),Wi.seguir(qi,Xi),Jb(ge,un),y0(un,i),x0(y.doble,y.patines)}var cf=0,Pr=[];function sg(i){requestAnimationFrame(sg);let t=(i-cf)/1e3,e=Math.min(.05,t);if(cf=i,!(document.hidden||y.frena)){if(y.est==="mano"){Es.paso(e),Ct.mzK.value=Ct.mzNub.value=Ct.mzNoche.value=Ct.mzEspK.value=0,me.toneMappingExposure=1,me.render(Es.E,Es.cam);return}if(y.est!=="pausa"&&y.est!=="carga"){let n=e*y.vel;for(;n>1e-4;){let s=Math.min(n,.034);vf(s),n-=s}y.demo&&hf()}if(y.est!=="carga"&&ig(e),t<.2&&Pr.push(t),Pr.length>150){Pr.sort((s,r)=>s-r);let n=Pr[75]*1e3;Pr=[],n>23&&!(n>31.5&&n<35)&&Xa<of.length-1?lf(Xa+1):n>31.5&&n<35&&(y.len30=(y.len30||0)+1)===3&&Xa<2&&lf(2)}}}var rg=i=>Math.round((i.cl.ped?Fa({precio:i.cl.ped.base},i.spa):Fa(i.cl.d,i.spa))*6*(y.doble>0?2:1));function ju(i){if(!i||!i.cl||i.cl.est!=="sentada")return;let t=i.cl,e=t.ped,n=rg(i);y.est="mano",y.mm=i,ku(!0),b0(e),Es.empezar(t.d,t.p.o.piel,(s,r)=>{ku(!1),i.stock=Math.max(0,i.stock-1),i.frascos();let a=e?qb(e,r):{tipo:"justo",k:1},o=Math.round(n*a.k),l=a.tipo==="odio",c=()=>{y.est="juego",l||y.yo.p.hacer("festeja",1),i.termina(0,o,l),i.cl=null,$e()};e?(y.ult=a,S0(e,r,a.tipo,o,Kb(t,{justo:2,encanto:2,maso:5,odio:3}[a.tipo]),c)):c()},e)}function Kb(i,t){let e=i.p,n=new ze(30,1,.1,30),s=new I,r=e.gesto;e.cara=t,e.t=1,e.gesto=0;for(let m=0;m<30;m++)e.mover(.05);e.gesto=r,e.raiz.updateMatrixWorld(!0),e.B[2].getWorldPosition(s);let a=y.yo.p.raiz.visible,o=i.gl&&i.gl.visible,l=[y.yo.p.raiz,...y.equipo.map(m=>m.p.raiz)].map(m=>[m,m.visible]),c=e.raiz.rotation.y;for(let[m]of l)m.visible=!1;vn.q.visible=!1,i.m&&ws(i.m),i.gl&&(i.gl.visible=!1);let h=s.y+.2;n.position.set(s.x+Math.sin(c+.25)*1.75,h+.18,s.z+Math.cos(c+.25)*1.75),n.lookAt(s.x,h-.02,s.z),n.updateMatrixWorld(),Wi.seguir(s.x,s.z),Ct.mzOjo.value.copy(n.matrixWorld),Ct.mzEspK.value=0;let u=300,f=me.getPixelRatio();me.setViewport(0,0,u/f,u/f),me.setScissor(0,0,u/f,u/f),me.setScissorTest(!0),me.render(ge,n);let d=document.createElement("canvas");d.width=d.height=u,d.getContext("2d").drawImage(nc,0,nc.height-u,u,u,0,0,u,u),me.setScissorTest(!1),me.setViewport(0,0,innerWidth,innerHeight),vn.q.visible=!0;for(let[m,v]of l)m.visible=v;return d.toDataURL("image/jpeg",.9)}var Mi={x:1.55,z:4.35};function Qb(){y.demo=q,q={...rc(),tut:9,nivel:9,xp:-1e9,aten:1,dis:$n.slice(0,14).map(t=>t.id),comp:oc(0).map(t=>t.id).filter(t=>t!=="muda"),son:0,mus:0,vip:0},q.ritmo=0,ja();for(let t of y.pads)t.m.removeFromParent();y.pads.length=0;let i=y.S;Mi.x=i.puerta.x-1.75,i.obs.push([Mi.x-1.4,Mi.z-.5,Mi.x+.45,Mi.z+.5]),i.mapa(),hf(),y.est="demo";for(let t=0;t<620;t++)vf(.05);hf(),Et.h=+uf.get("h")||18.15,vl(y.t),qi=0,Xi=1}function hf(){for(let e of pf)e.visible=!1;let i=y.yo,t=y.bot;i.x=Mi.x,i.z=Mi.z,i.v=0,i.ang=.12,i.quieto=1,i.p.pose="quieta",i.p.cara=Math.sin(y.t*.5)>.2?2:0,y.t>(i.sal||0)&&(i.sal=y.t+5.5,i.p.hacer("saluda",2.6)),t.x=Mi.x-.95,t.z=Mi.z-.12,t.ang=.3,t.v=0,t.quieto=1,t.modo="demo",t.p.cara=Math.sin(y.t*.7+1)>0?2:0,y.t>(t.sal||2)&&(t.sal=y.t+7,t.p.hacer("saluda",1.8))}y.deDemo=()=>{pf.length=0,q=y.demo,y.demo=null,y.clientas=[],y.est="titulo",y.yo.quieto=y.bot.quieto=0,ja(),y.yo.quieto=y.bot.quieto=0,Et.h=q.hora==null?8.6:q.hora};function Yu(){Wm(),ln(),y.demo&&(y.deDemo(),y.vue=1,y.d=0),y.est="juego";let i=(Date.now()-q.ult)/1e3;if(y.equipo.filter(e=>e.rol==="mani").length&&i>180&&q.ritmo>0){let e=Math.round(q.ritmo*Math.min(i,7200)*.3);e>20&&(y.est="cartel",A0(e,()=>{ff(e),vi(),y.est="juego"}))}else q.muda&&Vu();q.ult=Date.now()}function $u(i){y.est=i}var Da=()=>q,Y2=()=>q.mej.maq;function L0(){let{son:i,mus:t,idi:e}=q;q=rc(),Object.assign(q,{son:i,mus:t,idi:e}),l0(),y.clientas=[],ja(),y.est="juego",$e()}async function t2(){q=y.P=zb()||rc(),Object.defineProperty(y,"P",{get:()=>q,set:t=>{q=t}}),An(uf.get("l")||q.idi||navigator.language||"es"),gi.son=!!q.son,gi.mus=!!q.mus,await Promise.all([document.fonts.load("700 40px Fredoka"),document.fonts.load("400 40px Lilita","MISE GAMES")]).catch(()=>0),Vi.miseI=await new Promise(t=>{let e=new Image;e.onload=()=>t(e),e.src=Zu("img/mise.png")}),Vi.mise=new Je(gu(Vi.miseI)),Vi.mise.colorSpace=ne,Vi.mise.anisotropy=8,Vi.mise.needsUpdate=!0,await Promise.all([Lm("datos/",Zu),N0(Zu)]),ge.environment=Gp(me);for(let t of El)t.envMapIntensity&&(t.envMapIntensity*=.72);Wi=qp(ge,7.5,2048),Es=y.mano=new Ql(me,ge.environment,Vi.mise),P0(y,q),r0(y),Lr=y.cine=new xl(me),ji=y.espejo=new _l(me,ge),new gl(ge),df=new Il(ge),vl(0),lc();let i=q.aten>0;Qb(),eg(.01);for(let t of y.S.luces)t.visible=!0;ge.updateMatrixWorld(),me.setRenderTarget(Lr.anda?Lr.esc:null),me.compileAsync&&await Promise.race([me.compileAsync(ge,un).catch(()=>0),new Promise(t=>setTimeout(t,12e3))]),me.setRenderTarget(null),y.montar=ja,y.paso=vf,y.dibujar=()=>ig(.016),y.nace=gf,y.U=Ar,y.lista=oc,y.objetivo=K0,y.guardar=$e,y.aprender=Wu,y.mejorar=qu,y.costoM=Ss,y.MEJ=Hi,y.aMano=ju,y.jugar=Yu,y.mudar=Xu,y.gana=ff,C0(i),setInterval($e,8e3),addEventListener("visibilitychange",()=>{$e(),qm(document.hidden),cf=performance.now(),Pr=[]}),addEventListener("pagehide",$e),requestAnimationFrame(sg),window.__listo=1}t2().catch(i=>{console.error(i)});export{Yl as LIGAS,Hi as MEJ,ju as aMano,Wu as aprender,As as chispas,Ss as costoM,X2 as default,ff as gana,$e as guardar,Yu as jugar,qb as juzga,I0 as ligaDe,qu as mejorar,Y2 as mesaMaq,Xu as mudar,tc as nombrePad,Da as partida,$u as poner,Fa as precio,L0 as reiniciar,j2 as siguiente,Oa as xpNivel};
