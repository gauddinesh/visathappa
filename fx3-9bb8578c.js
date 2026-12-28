(()=>{var qf=0,Nl=1,Yf=2;var Jh=1,qc=2,Wn=3,hi=0,Ve=1,be=2,ci=0,ss=1,Fl=2,Ol=3,Bl=4,Zf=5,Si=100,Jf=101,$f=102,Kf=103,jf=104,Qf=200,tu=201,eu=202,nu=203,bo=204,Mo=205,iu=206,su=207,ru=208,au=209,ou=210,cu=211,lu=212,hu=213,fu=214,So=0,wo=1,Eo=2,cs=3,To=4,Ao=5,Co=6,Ro=7,$h=0,uu=1,du=2,li=0,pu=1,mu=2,gu=3,Yc=4,xu=5,_u=6,vu=7;var Kh=300,ls=301,hs=302,Io=303,Po=304,ba=306,Lo=1e3,Ti=1001,Do=1002,yn=1003,yu=1004;var ur=1005;var Cn=1006,za=1007;var Ai=1008;var Zn=1009,jh=1010,Qh=1011,Ws=1012,Zc=1013,Ci=1014,Xn=1015,Qs=1016,Jc=1017,$c=1018,fs=1020,tf=35902,ef=1021,nf=1022,vn=1023,sf=1024,rf=1025,rs=1026,us=1027,af=1028,Kc=1029,of=1030,jc=1031;var Qc=1033,Hr=33776,Gr=33777,Wr=33778,kr=33779,Uo=35840,No=35841,Fo=35842,Oo=35843,Bo=36196,zo=37492,Vo=37496,Ho=37808,Go=37809,Wo=37810,ko=37811,Xo=37812,qo=37813,Yo=37814,Zo=37815,Jo=37816,$o=37817,Ko=37818,jo=37819,Qo=37820,tc=37821,Xr=36492,ec=36494,nc=36495,cf=36283,ic=36284,sc=36285,rc=36286;var qr=2300,ac=2301,Va=2302,zl=2400,Vl=2401,Hl=2402;var bu=3200,Mu=3201;var lf=0,Su=1,oi="",Te="srgb",_s="srgb-linear",Ma="linear",de="srgb";var Gi=7680;var Gl=519,wu=512,Eu=513,Tu=514,hf=515,Au=516,Cu=517,Ru=518,Iu=519,Wl=35044;var kl="300 es",qn=2e3,Yr=2001,fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ha=Math.PI/180,oc=180/Math.PI;function vs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function ze(n,t,e){return Math.max(t,Math.min(e,n))}function Pu(n,t){return(n%t+t)%t}function Ga(n,t,e){return(1-e)*n+e*t}function Ps(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function je(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var dt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class n{constructor(t,e,i,s,r,o,c,f,d){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,c,f,d)}set(t,e,i,s,r,o,c,f,d){let a=this.elements;return a[0]=t,a[1]=s,a[2]=c,a[3]=e,a[4]=r,a[5]=f,a[6]=i,a[7]=o,a[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],c=i[3],f=i[6],d=i[1],a=i[4],u=i[7],l=i[2],h=i[5],p=i[8],x=s[0],g=s[3],m=s[6],y=s[1],v=s[4],_=s[7],I=s[2],C=s[5],M=s[8];return r[0]=o*x+c*y+f*I,r[3]=o*g+c*v+f*C,r[6]=o*m+c*_+f*M,r[1]=d*x+a*y+u*I,r[4]=d*g+a*v+u*C,r[7]=d*m+a*_+u*M,r[2]=l*x+h*y+p*I,r[5]=l*g+h*v+p*C,r[8]=l*m+h*_+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],c=t[5],f=t[6],d=t[7],a=t[8];return e*o*a-e*c*d-i*r*a+i*c*f+s*r*d-s*o*f}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],c=t[5],f=t[6],d=t[7],a=t[8],u=a*o-c*d,l=c*f-a*r,h=d*r-o*f,p=e*u+i*l+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*d-a*i)*x,t[2]=(c*i-s*o)*x,t[3]=l*x,t[4]=(a*e-s*f)*x,t[5]=(s*r-c*e)*x,t[6]=h*x,t[7]=(i*f-d*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,c){let f=Math.cos(r),d=Math.sin(r);return this.set(i*f,i*d,-i*(f*o+d*c)+o+t,-s*d,s*f,-s*(-d*o+f*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(Wa.makeScale(t,e)),this}rotate(t){return this.premultiply(Wa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wa=new $t;function ff(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lu(){let n=Zr("canvas");return n.style.display="block",n}var Xl={};function Os(n){n in Xl||(Xl[n]=!0,console.warn(n))}function Du(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Uu(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Nu(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(n.r=Yn(n.r),n.g=Yn(n.g),n.b=Yn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(n.r=as(n.r),n.g=as(n.g),n.b=as(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===oi?Ma:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function as(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ql=[.64,.33,.3,.6,.15,.06],Yl=[.2126,.7152,.0722],Zl=[.3127,.329],Jl=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$l=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[_s]:{primaries:ql,whitePoint:Zl,transfer:Ma,toXYZ:Jl,fromXYZ:$l,luminanceCoefficients:Yl,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:ql,whitePoint:Zl,transfer:de,toXYZ:Jl,fromXYZ:$l,luminanceCoefficients:Yl,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}});var Wi,cc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wi===void 0&&(Wi=Zr("canvas")),Wi.width=t.width,Wi.height=t.height;let i=Wi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yn(e[i]/255)*255):e[i]=Yn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fu=0,Jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=vs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(ka(s[o].image)):r.push(ka(s[o]))}else r=ka(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ka(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ou=0,sn=class n extends fi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=Cn,o=Ai,c=vn,f=Zn,d=n.DEFAULT_ANISOTROPY,a=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=vs(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=f,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=a,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lo:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lo:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Kh;sn.DEFAULT_ANISOTROPY=1;var we=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,f=t.elements,d=f[0],a=f[4],u=f[8],l=f[1],h=f[5],p=f[9],x=f[2],g=f[6],m=f[10];if(Math.abs(a-l)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(a+l)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(d+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(d+1)/2,_=(h+1)/2,I=(m+1)/2,C=(a+l)/4,M=(u+x)/4,A=(p+g)/4;return v>_&&v>I?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=C/i,r=M/i):_>I?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=C/s,r=A/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=M/r,s=A/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(l-a)*(l-a));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(l-a)/y,this.w=Math.acos((d+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends fi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new sn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let c=0;c<o;c++)this.textures[c]=r.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Jr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends lc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},$r=class extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,c){let f=i[s+0],d=i[s+1],a=i[s+2],u=i[s+3],l=r[o+0],h=r[o+1],p=r[o+2],x=r[o+3];if(c===0){t[e+0]=f,t[e+1]=d,t[e+2]=a,t[e+3]=u;return}if(c===1){t[e+0]=l,t[e+1]=h,t[e+2]=p,t[e+3]=x;return}if(u!==x||f!==l||d!==h||a!==p){let g=1-c,m=f*l+d*h+a*p+u*x,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let I=Math.sqrt(v),C=Math.atan2(I,m*y);g=Math.sin(g*C)/I,c=Math.sin(c*C)/I}let _=c*y;if(f=f*g+l*_,d=d*g+h*_,a=a*g+p*_,u=u*g+x*_,g===1-c){let I=1/Math.sqrt(f*f+d*d+a*a+u*u);f*=I,d*=I,a*=I,u*=I}}t[e]=f,t[e+1]=d,t[e+2]=a,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let c=i[s],f=i[s+1],d=i[s+2],a=i[s+3],u=r[o],l=r[o+1],h=r[o+2],p=r[o+3];return t[e]=c*p+a*u+f*h-d*l,t[e+1]=f*p+a*l+d*u-c*h,t[e+2]=d*p+a*h+c*l-f*u,t[e+3]=a*p-c*u-f*l-d*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,c=Math.cos,f=Math.sin,d=c(i/2),a=c(s/2),u=c(r/2),l=f(i/2),h=f(s/2),p=f(r/2);switch(o){case"XYZ":this._x=l*a*u+d*h*p,this._y=d*h*u-l*a*p,this._z=d*a*p+l*h*u,this._w=d*a*u-l*h*p;break;case"YXZ":this._x=l*a*u+d*h*p,this._y=d*h*u-l*a*p,this._z=d*a*p-l*h*u,this._w=d*a*u+l*h*p;break;case"ZXY":this._x=l*a*u-d*h*p,this._y=d*h*u+l*a*p,this._z=d*a*p+l*h*u,this._w=d*a*u-l*h*p;break;case"ZYX":this._x=l*a*u-d*h*p,this._y=d*h*u+l*a*p,this._z=d*a*p-l*h*u,this._w=d*a*u+l*h*p;break;case"YZX":this._x=l*a*u+d*h*p,this._y=d*h*u+l*a*p,this._z=d*a*p-l*h*u,this._w=d*a*u-l*h*p;break;case"XZY":this._x=l*a*u-d*h*p,this._y=d*h*u-l*a*p,this._z=d*a*p+l*h*u,this._w=d*a*u+l*h*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],c=e[5],f=e[9],d=e[2],a=e[6],u=e[10],l=i+c+u;if(l>0){let h=.5/Math.sqrt(l+1);this._w=.25/h,this._x=(a-f)*h,this._y=(r-d)*h,this._z=(o-s)*h}else if(i>c&&i>u){let h=2*Math.sqrt(1+i-c-u);this._w=(a-f)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+d)/h}else if(c>u){let h=2*Math.sqrt(1+c-i-u);this._w=(r-d)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(f+a)/h}else{let h=2*Math.sqrt(1+u-i-c);this._w=(o-s)/h,this._x=(r+d)/h,this._y=(f+a)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,c=e._x,f=e._y,d=e._z,a=e._w;return this._x=i*a+o*c+s*d-r*f,this._y=s*a+o*f+r*c-i*d,this._z=r*a+o*d+i*f-s*c,this._w=o*a-i*c-s*f-r*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,c=o*t._w+i*t._x+s*t._y+r*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let f=1-c*c;if(f<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*i+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let d=Math.sqrt(f),a=Math.atan2(d,c),u=Math.sin((1-e)*a)/d,l=Math.sin(e*a)/d;return this._w=o*u+this._w*l,this._x=i*u+this._x*l,this._y=s*u+this._y*l,this._z=r*u+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,c=t.z,f=t.w,d=2*(o*s-c*i),a=2*(c*e-r*s),u=2*(r*i-o*e);return this.x=e+f*d+o*u-c*a,this.y=i+f*a+c*d-r*u,this.z=s+f*u+r*a-o*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,c=e.y,f=e.z;return this.x=s*f-r*c,this.y=r*o-i*f,this.z=i*c-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xa.copy(this).projectOnVector(t),this.sub(Xa)}reflect(t){return this.sub(Xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xa=new F,Kl=new ui,Ri=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,c=r.count;o<c;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dr.copy(i.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ls),pr.subVectors(this.max,Ls),ki.subVectors(t.a,Ls),Xi.subVectors(t.b,Ls),qi.subVectors(t.c,Ls),ei.subVectors(Xi,ki),ni.subVectors(qi,Xi),gi.subVectors(ki,qi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-gi.z,gi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,gi.z,0,-gi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-gi.y,gi.x,0];return!qa(e,ki,Xi,qi,pr)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,ki,Xi,qi,pr))?!1:(mr.crossVectors(ei,ni),e=[mr.x,mr.y,mr.z],qa(e,ki,Xi,qi,pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bn=[new F,new F,new F,new F,new F,new F,new F,new F],gn=new F,dr=new Ri,ki=new F,Xi=new F,qi=new F,ei=new F,ni=new F,gi=new F,Ls=new F,pr=new F,mr=new F,xi=new F;function qa(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){xi.fromArray(n,r);let c=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),f=t.dot(xi),d=e.dot(xi),a=i.dot(xi);if(Math.max(-Math.max(f,d,a),Math.min(f,d,a))>c)return!1}return!0}var Bu=new Ri,Ds=new F,Ya=new F,Ii=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Bu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ds.subVectors(t,this.center);let e=Ds.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ds,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ds.copy(t.center).add(Ya)),this.expandByPoint(Ds.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new F,Za=new F,gr=new F,ii=new F,Ja=new F,xr=new F,$a=new F,ds=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Za.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(Za);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gr),c=ii.dot(this.direction),f=-ii.dot(gr),d=ii.lengthSq(),a=Math.abs(1-o*o),u,l,h,p;if(a>0)if(u=o*f-c,l=o*c-f,p=r*a,u>=0)if(l>=-p)if(l<=p){let x=1/a;u*=x,l*=x,h=u*(u+o*l+2*c)+l*(o*u+l+2*f)+d}else l=r,u=Math.max(0,-(o*l+c)),h=-u*u+l*(l+2*f)+d;else l=-r,u=Math.max(0,-(o*l+c)),h=-u*u+l*(l+2*f)+d;else l<=-p?(u=Math.max(0,-(-o*r+c)),l=u>0?-r:Math.min(Math.max(-r,-f),r),h=-u*u+l*(l+2*f)+d):l<=p?(u=0,l=Math.min(Math.max(-r,-f),r),h=l*(l+2*f)+d):(u=Math.max(0,-(o*r+c)),l=u>0?r:Math.min(Math.max(-r,-f),r),h=-u*u+l*(l+2*f)+d);else l=o>0?-r:r,u=Math.max(0,-(o*l+c)),h=-u*u+l*(l+2*f)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Za).addScaledVector(gr,l),h}intersectSphere(t,e){zn.subVectors(t.center,this.origin);let i=zn.dot(this.direction),s=zn.dot(zn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=i-o,f=i+o;return f<0?null:c<0?this.at(f,e):this.at(c,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,c,f,d=1/this.direction.x,a=1/this.direction.y,u=1/this.direction.z,l=this.origin;return d>=0?(i=(t.min.x-l.x)*d,s=(t.max.x-l.x)*d):(i=(t.max.x-l.x)*d,s=(t.min.x-l.x)*d),a>=0?(r=(t.min.y-l.y)*a,o=(t.max.y-l.y)*a):(r=(t.max.y-l.y)*a,o=(t.min.y-l.y)*a),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(c=(t.min.z-l.z)*u,f=(t.max.z-l.z)*u):(c=(t.max.z-l.z)*u,f=(t.min.z-l.z)*u),i>f||c>s)||((c>i||i!==i)&&(i=c),(f<s||s!==s)&&(s=f),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,i,s,r){Ja.subVectors(e,t),xr.subVectors(i,t),$a.crossVectors(Ja,xr);let o=this.direction.dot($a),c;if(o>0){if(s)return null;c=1}else if(o<0)c=-1,o=-o;else return null;ii.subVectors(this.origin,t);let f=c*this.direction.dot(xr.crossVectors(ii,xr));if(f<0)return null;let d=c*this.direction.dot(Ja.cross(ii));if(d<0||f+d>o)return null;let a=-c*ii.dot($a);return a<0?null:this.at(a/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class n{constructor(t,e,i,s,r,o,c,f,d,a,u,l,h,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,c,f,d,a,u,l,h,p,x,g)}set(t,e,i,s,r,o,c,f,d,a,u,l,h,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=c,m[13]=f,m[2]=d,m[6]=a,m[10]=u,m[14]=l,m[3]=h,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),o=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),c=Math.sin(i),f=Math.cos(s),d=Math.sin(s),a=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let l=o*a,h=o*u,p=c*a,x=c*u;e[0]=f*a,e[4]=-f*u,e[8]=d,e[1]=h+p*d,e[5]=l-x*d,e[9]=-c*f,e[2]=x-l*d,e[6]=p+h*d,e[10]=o*f}else if(t.order==="YXZ"){let l=f*a,h=f*u,p=d*a,x=d*u;e[0]=l+x*c,e[4]=p*c-h,e[8]=o*d,e[1]=o*u,e[5]=o*a,e[9]=-c,e[2]=h*c-p,e[6]=x+l*c,e[10]=o*f}else if(t.order==="ZXY"){let l=f*a,h=f*u,p=d*a,x=d*u;e[0]=l-x*c,e[4]=-o*u,e[8]=p+h*c,e[1]=h+p*c,e[5]=o*a,e[9]=x-l*c,e[2]=-o*d,e[6]=c,e[10]=o*f}else if(t.order==="ZYX"){let l=o*a,h=o*u,p=c*a,x=c*u;e[0]=f*a,e[4]=p*d-h,e[8]=l*d+x,e[1]=f*u,e[5]=x*d+l,e[9]=h*d-p,e[2]=-d,e[6]=c*f,e[10]=o*f}else if(t.order==="YZX"){let l=o*f,h=o*d,p=c*f,x=c*d;e[0]=f*a,e[4]=x-l*u,e[8]=p*u+h,e[1]=u,e[5]=o*a,e[9]=-c*a,e[2]=-d*a,e[6]=h*u+p,e[10]=l-x*u}else if(t.order==="XZY"){let l=o*f,h=o*d,p=c*f,x=c*d;e[0]=f*a,e[4]=-u,e[8]=d*a,e[1]=l*u+x,e[5]=o*a,e[9]=h*u-p,e[2]=p*u-h,e[6]=c*a,e[10]=x*u+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zu,t,Vu)}lookAt(t,e,i){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),si.crossVectors(i,en),si.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),si.crossVectors(i,en)),si.normalize(),_r.crossVectors(en,si),s[0]=si.x,s[4]=_r.x,s[8]=en.x,s[1]=si.y,s[5]=_r.y,s[9]=en.y,s[2]=si.z,s[6]=_r.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],c=i[4],f=i[8],d=i[12],a=i[1],u=i[5],l=i[9],h=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],v=i[7],_=i[11],I=i[15],C=s[0],M=s[4],A=s[8],S=s[12],b=s[1],w=s[5],E=s[9],L=s[13],D=s[2],W=s[6],B=s[10],$=s[14],N=s[3],Y=s[7],K=s[11],at=s[15];return r[0]=o*C+c*b+f*D+d*N,r[4]=o*M+c*w+f*W+d*Y,r[8]=o*A+c*E+f*B+d*K,r[12]=o*S+c*L+f*$+d*at,r[1]=a*C+u*b+l*D+h*N,r[5]=a*M+u*w+l*W+h*Y,r[9]=a*A+u*E+l*B+h*K,r[13]=a*S+u*L+l*$+h*at,r[2]=p*C+x*b+g*D+m*N,r[6]=p*M+x*w+g*W+m*Y,r[10]=p*A+x*E+g*B+m*K,r[14]=p*S+x*L+g*$+m*at,r[3]=y*C+v*b+_*D+I*N,r[7]=y*M+v*w+_*W+I*Y,r[11]=y*A+v*E+_*B+I*K,r[15]=y*S+v*L+_*$+I*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],c=t[5],f=t[9],d=t[13],a=t[2],u=t[6],l=t[10],h=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*f*u-s*d*u-r*c*l+i*d*l+s*c*h-i*f*h)+x*(+e*f*h-e*d*l+r*o*l-s*o*h+s*d*a-r*f*a)+g*(+e*d*u-e*c*h-r*o*u+i*o*h+r*c*a-i*d*a)+m*(-s*c*a-e*f*u+e*c*l+s*o*u-i*o*l+i*f*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],c=t[5],f=t[6],d=t[7],a=t[8],u=t[9],l=t[10],h=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=u*g*d-x*l*d+x*f*h-c*g*h-u*f*m+c*l*m,v=p*l*d-a*g*d-p*f*h+o*g*h+a*f*m-o*l*m,_=a*x*d-p*u*d+p*c*h-o*x*h-a*c*m+o*u*m,I=p*u*f-a*x*f-p*c*l+o*x*l+a*c*g-o*u*g,C=e*y+i*v+s*_+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/C;return t[0]=y*M,t[1]=(x*l*r-u*g*r-x*s*h+i*g*h+u*s*m-i*l*m)*M,t[2]=(c*g*r-x*f*r+x*s*d-i*g*d-c*s*m+i*f*m)*M,t[3]=(u*f*r-c*l*r-u*s*d+i*l*d+c*s*h-i*f*h)*M,t[4]=v*M,t[5]=(a*g*r-p*l*r+p*s*h-e*g*h-a*s*m+e*l*m)*M,t[6]=(p*f*r-o*g*r-p*s*d+e*g*d+o*s*m-e*f*m)*M,t[7]=(o*l*r-a*f*r+a*s*d-e*l*d-o*s*h+e*f*h)*M,t[8]=_*M,t[9]=(p*u*r-a*x*r-p*i*h+e*x*h+a*i*m-e*u*m)*M,t[10]=(o*x*r-p*c*r+p*i*d-e*x*d-o*i*m+e*c*m)*M,t[11]=(a*c*r-o*u*r-a*i*d+e*u*d+o*i*h-e*c*h)*M,t[12]=I*M,t[13]=(a*x*s-p*u*s+p*i*l-e*x*l-a*i*g+e*u*g)*M,t[14]=(p*c*s-o*x*s-p*i*f+e*x*f+o*i*g-e*c*g)*M,t[15]=(o*u*s-a*c*s+a*i*f-e*u*f-o*i*l+e*c*l)*M,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,c=t.y,f=t.z,d=r*o,a=r*c;return this.set(d*o+i,d*c-s*f,d*f+s*c,0,d*c+s*f,a*c+i,a*f-s*o,0,d*f-s*c,a*f+s*o,r*f*f+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,c=e._z,f=e._w,d=r+r,a=o+o,u=c+c,l=r*d,h=r*a,p=r*u,x=o*a,g=o*u,m=c*u,y=f*d,v=f*a,_=f*u,I=i.x,C=i.y,M=i.z;return s[0]=(1-(x+m))*I,s[1]=(h+_)*I,s[2]=(p-v)*I,s[3]=0,s[4]=(h-_)*C,s[5]=(1-(l+m))*C,s[6]=(g+y)*C,s[7]=0,s[8]=(p+v)*M,s[9]=(g-y)*M,s[10]=(1-(l+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),c=Yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);let d=1/r,a=1/o,u=1/c;return xn.elements[0]*=d,xn.elements[1]*=d,xn.elements[2]*=d,xn.elements[4]*=a,xn.elements[5]*=a,xn.elements[6]*=a,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),i.x=r,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,o,c=qn){let f=this.elements,d=2*r/(e-t),a=2*r/(i-s),u=(e+t)/(e-t),l=(i+s)/(i-s),h,p;if(c===qn)h=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(c===Yr)h=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return f[0]=d,f[4]=0,f[8]=u,f[12]=0,f[1]=0,f[5]=a,f[9]=l,f[13]=0,f[2]=0,f[6]=0,f[10]=h,f[14]=p,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,r,o,c=qn){let f=this.elements,d=1/(e-t),a=1/(i-s),u=1/(o-r),l=(e+t)*d,h=(i+s)*a,p,x;if(c===qn)p=(o+r)*u,x=-2*u;else if(c===Yr)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return f[0]=2*d,f[4]=0,f[8]=0,f[12]=-l,f[1]=0,f[5]=2*a,f[9]=0,f[13]=-h,f[2]=0,f[6]=0,f[10]=x,f[14]=-p,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Yi=new F,xn=new pe,zu=new F(0,0,0),Vu=new F(1,1,1),si=new F,_r=new F,en=new F,jl=new pe,Ql=new ui,Rn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],c=s[8],f=s[1],d=s[5],a=s[9],u=s[2],l=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-a,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(l,d),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(c,h),this._z=Math.atan2(f,d)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(l,h),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-a,d),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(c,h));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,d),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-a,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hu=0,th=new F,Zi=new ui,Vn=new pe,vr=new F,Us=new F,Gu=new F,Wu=new ui,eh=new F(1,0,0),nh=new F(0,1,0),ih=new F(0,0,1),sh={type:"added"},ku={type:"removed"},Ji={type:"childadded",child:null},Ka={type:"childremoved",child:null},He=class n extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Rn,i=new ui,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new $t}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(eh,t)}rotateY(t){return this.rotateOnAxis(nh,t)}rotateZ(t){return this.rotateOnAxis(ih,t)}translateOnAxis(t,e){return th.copy(t).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eh,t)}translateY(t){return this.translateOnAxis(nh,t)}translateZ(t){return this.translateOnAxis(ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?vr.copy(t):vr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Us,vr,this.up):Vn.lookAt(vr,Us,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sh),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ku),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sh),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,Gu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Wu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(c,f){return c[f.uuid]===void 0&&(c[f.uuid]=f.toJSON(t)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let f=c.shapes;if(Array.isArray(f))for(let d=0,a=f.length;d<a;d++){let u=f[d];r(t.shapes,u)}else r(t.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let f=0,d=this.material.length;f<d;f++)c.push(r(t.materials,this.material[f]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let f=this.animations[c];s.animations.push(r(t.animations,f))}}if(e){let c=o(t.geometries),f=o(t.materials),d=o(t.textures),a=o(t.images),u=o(t.shapes),l=o(t.skeletons),h=o(t.animations),p=o(t.nodes);c.length>0&&(i.geometries=c),f.length>0&&(i.materials=f),d.length>0&&(i.textures=d),a.length>0&&(i.images=a),u.length>0&&(i.shapes=u),l.length>0&&(i.skeletons=l),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(c){let f=[];for(let d in c){let a=c[d];delete a.metadata,f.push(a)}return f}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};He.DEFAULT_UP=new F(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new F,Hn=new F,ja=new F,Gn=new F,$i=new F,Ki=new F,rh=new F,Qa=new F,to=new F,eo=new F,no=new we,io=new we,so=new we,wi=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_n.subVectors(s,e),Hn.subVectors(i,e),ja.subVectors(t,e);let o=_n.dot(_n),c=_n.dot(Hn),f=_n.dot(ja),d=Hn.dot(Hn),a=Hn.dot(ja),u=o*d-c*c;if(u===0)return r.set(0,0,0),null;let l=1/u,h=(d*f-c*a)*l,p=(o*a-c*f)*l;return r.set(1-h-p,p,h)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,i,s,r,o,c,f){return this.getBarycoord(t,e,i,s,Gn)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,Gn.x),f.addScaledVector(o,Gn.y),f.addScaledVector(c,Gn.z),f)}static getInterpolatedAttribute(t,e,i,s,r,o){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(t,e),io.fromBufferAttribute(t,i),so.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(no,r.x),o.addScaledVector(io,r.y),o.addScaledVector(so,r.z),o}static isFrontFacing(t,e,i,s){return _n.subVectors(i,e),Hn.subVectors(t,e),_n.cross(Hn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),_n.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,c;$i.subVectors(s,i),Ki.subVectors(r,i),Qa.subVectors(t,i);let f=$i.dot(Qa),d=Ki.dot(Qa);if(f<=0&&d<=0)return e.copy(i);to.subVectors(t,s);let a=$i.dot(to),u=Ki.dot(to);if(a>=0&&u<=a)return e.copy(s);let l=f*u-a*d;if(l<=0&&f>=0&&a<=0)return o=f/(f-a),e.copy(i).addScaledVector($i,o);eo.subVectors(t,r);let h=$i.dot(eo),p=Ki.dot(eo);if(p>=0&&h<=p)return e.copy(r);let x=h*d-f*p;if(x<=0&&d>=0&&p<=0)return c=d/(d-p),e.copy(i).addScaledVector(Ki,c);let g=a*p-h*u;if(g<=0&&u-a>=0&&h-p>=0)return rh.subVectors(r,s),c=(u-a)/(u-a+(h-p)),e.copy(s).addScaledVector(rh,c);let m=1/(g+x+l);return o=x*m,c=l*m,e.copy(i).addScaledVector($i,o).addScaledVector(Ki,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},yr={h:0,s:0,l:0};function ro(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=Pu(t,1),e=ze(e,0,1),i=ze(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ro(o,r,t+1/3),this.g=ro(o,r,t),this.b=ro(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Te){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let i=uf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return ae.fromWorkingColorSpace(Ye.copy(this),t),Math.round(ze(Ye.r*255,0,255))*65536+Math.round(ze(Ye.g*255,0,255))*256+Math.round(ze(Ye.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ye.copy(this),e);let i=Ye.r,s=Ye.g,r=Ye.b,o=Math.max(i,s,r),c=Math.min(i,s,r),f,d,a=(c+o)/2;if(c===o)f=0,d=0;else{let u=o-c;switch(d=a<=.5?u/(o+c):u/(2-o-c),o){case i:f=(s-r)/u+(s<r?6:0);break;case s:f=(r-i)/u+2;break;case r:f=(i-s)/u+4;break}f/=6}return t.h=f,t.s=d,t.l=a,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Te){ae.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,s=Ye.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(yr);let i=Ga(ri.h,yr.h,e),s=Ga(ri.s,yr.s,e),r=Ga(ri.l,yr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new qt;qt.NAMES=uf;var Xu=0,$n=class extends fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=vs(),this.name="",this.blending=ss,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=Mo,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bo&&(i.blendSrc=this.blendSrc),this.blendDst!==Mo&&(i.blendDst=this.blendDst),this.blendEquation!==Si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let c in r){let f=r[c];delete f.metadata,o.push(f)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Le=class extends $n{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new F,br=new dt,fn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wl,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)br.fromBufferAttribute(this,e),br.applyMatrix3(t),this.setXY(e,br.x,br.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ps(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wl&&(t.usage=this.usage),t}};var Kr=class extends fn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var jr=class extends fn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ie=class extends fn{constructor(t,e,i){super(new Float32Array(t),e,i)}},qu=0,hn=new pe,ao=new He,ji=new F,nn=new Ri,Ns=new Ri,Fe=new F,Ie=class n extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ff(t)?jr:Kr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,i){return hn.makeTranslation(t,e,i),this.applyMatrix4(hn),this}scale(t,e,i){return hn.makeScale(t,e,i),this.applyMatrix4(hn),this}lookAt(t){return ao.lookAt(t),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let c=e[r];Ns.setFromBufferAttribute(c),this.morphTargetsRelative?(Fe.addVectors(nn.min,Ns.min),nn.expandByPoint(Fe),Fe.addVectors(nn.max,Ns.max),nn.expandByPoint(Fe)):(nn.expandByPoint(Ns.min),nn.expandByPoint(Ns.max))}nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let c=e[r],f=this.morphTargetsRelative;for(let d=0,a=c.count;d<a;d++)Fe.fromBufferAttribute(c,d),f&&(ji.fromBufferAttribute(t,d),Fe.add(ji)),s=Math.max(s,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),c=[],f=[];for(let A=0;A<i.count;A++)c[A]=new F,f[A]=new F;let d=new F,a=new F,u=new F,l=new dt,h=new dt,p=new dt,x=new F,g=new F;function m(A,S,b){d.fromBufferAttribute(i,A),a.fromBufferAttribute(i,S),u.fromBufferAttribute(i,b),l.fromBufferAttribute(r,A),h.fromBufferAttribute(r,S),p.fromBufferAttribute(r,b),a.sub(d),u.sub(d),h.sub(l),p.sub(l);let w=1/(h.x*p.y-p.x*h.y);isFinite(w)&&(x.copy(a).multiplyScalar(p.y).addScaledVector(u,-h.y).multiplyScalar(w),g.copy(u).multiplyScalar(h.x).addScaledVector(a,-p.x).multiplyScalar(w),c[A].add(x),c[S].add(x),c[b].add(x),f[A].add(g),f[S].add(g),f[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,S=y.length;A<S;++A){let b=y[A],w=b.start,E=b.count;for(let L=w,D=w+E;L<D;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new F,_=new F,I=new F,C=new F;function M(A){I.fromBufferAttribute(s,A),C.copy(I);let S=c[A];v.copy(S),v.sub(I.multiplyScalar(I.dot(S))).normalize(),_.crossVectors(C,S);let w=_.dot(f[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,w)}for(let A=0,S=y.length;A<S;++A){let b=y[A],w=b.start,E=b.count;for(let L=w,D=w+E;L<D;L+=3)M(t.getX(L+0)),M(t.getX(L+1)),M(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let l=0,h=i.count;l<h;l++)i.setXYZ(l,0,0,0);let s=new F,r=new F,o=new F,c=new F,f=new F,d=new F,a=new F,u=new F;if(t)for(let l=0,h=t.count;l<h;l+=3){let p=t.getX(l+0),x=t.getX(l+1),g=t.getX(l+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),a.subVectors(o,r),u.subVectors(s,r),a.cross(u),c.fromBufferAttribute(i,p),f.fromBufferAttribute(i,x),d.fromBufferAttribute(i,g),c.add(a),f.add(a),d.add(a),i.setXYZ(p,c.x,c.y,c.z),i.setXYZ(x,f.x,f.y,f.z),i.setXYZ(g,d.x,d.y,d.z)}else for(let l=0,h=e.count;l<h;l+=3)s.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),o.fromBufferAttribute(e,l+2),a.subVectors(o,r),u.subVectors(s,r),a.cross(u),i.setXYZ(l+0,a.x,a.y,a.z),i.setXYZ(l+1,a.x,a.y,a.z),i.setXYZ(l+2,a.x,a.y,a.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(c,f){let d=c.array,a=c.itemSize,u=c.normalized,l=new d.constructor(f.length*a),h=0,p=0;for(let x=0,g=f.length;x<g;x++){c.isInterleavedBufferAttribute?h=f[x]*c.data.stride+c.offset:h=f[x]*a;for(let m=0;m<a;m++)l[p++]=d[h++]}return new fn(l,a,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let c in s){let f=s[c],d=t(f,i);e.setAttribute(c,d)}let r=this.morphAttributes;for(let c in r){let f=[],d=r[c];for(let a=0,u=d.length;a<u;a++){let l=d[a],h=t(l,i);f.push(h)}e.morphAttributes[c]=f}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,f=o.length;c<f;c++){let d=o[c];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let d in f)f[d]!==void 0&&(t[d]=f[d]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let f in i){let d=i[f];t.data.attributes[f]=d.toJSON(t.data)}let s={},r=!1;for(let f in this.morphAttributes){let d=this.morphAttributes[f],a=[];for(let u=0,l=d.length;u<l;u++){let h=d[u];a.push(h.toJSON(t.data))}a.length>0&&(s[f]=a,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let d in s){let a=s[d];this.setAttribute(d,a.clone(e))}let r=t.morphAttributes;for(let d in r){let a=[],u=r[d];for(let l=0,h=u.length;l<h;l++)a.push(u[l].clone(e));this.morphAttributes[d]=a}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let d=0,a=o.length;d<a;d++){let u=o[d];this.addGroup(u.start,u.count,u.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let f=t.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ah=new pe,_i=new ds,Mr=new Ii,oh=new F,Sr=new F,wr=new F,Er=new F,oo=new F,Tr=new F,ch=new F,Ar=new F,ce=class extends He{constructor(t=new Ie,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){Tr.set(0,0,0);for(let f=0,d=r.length;f<d;f++){let a=c[f],u=r[f];a!==0&&(oo.fromBufferAttribute(u,t),o?Tr.addScaledVector(oo,a):Tr.addScaledVector(oo.sub(e),a))}e.add(Tr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mr.copy(i.boundingSphere),Mr.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(Mr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Mr,oh)===null||_i.origin.distanceToSquared(oh)>(t.far-t.near)**2))&&(ah.copy(r).invert(),_i.copy(t.ray).applyMatrix4(ah),!(i.boundingBox!==null&&_i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,c=r.index,f=r.attributes.position,d=r.attributes.uv,a=r.attributes.uv1,u=r.attributes.normal,l=r.groups,h=r.drawRange;if(c!==null)if(Array.isArray(o))for(let p=0,x=l.length;p<x;p++){let g=l[p],m=o[g.materialIndex],y=Math.max(g.start,h.start),v=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let _=y,I=v;_<I;_+=3){let C=c.getX(_),M=c.getX(_+1),A=c.getX(_+2);s=Cr(this,m,t,i,d,a,u,C,M,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let g=p,m=x;g<m;g+=3){let y=c.getX(g),v=c.getX(g+1),_=c.getX(g+2);s=Cr(this,o,t,i,d,a,u,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(f!==void 0)if(Array.isArray(o))for(let p=0,x=l.length;p<x;p++){let g=l[p],m=o[g.materialIndex],y=Math.max(g.start,h.start),v=Math.min(f.count,Math.min(g.start+g.count,h.start+h.count));for(let _=y,I=v;_<I;_+=3){let C=_,M=_+1,A=_+2;s=Cr(this,m,t,i,d,a,u,C,M,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),x=Math.min(f.count,h.start+h.count);for(let g=p,m=x;g<m;g+=3){let y=g,v=g+1,_=g+2;s=Cr(this,o,t,i,d,a,u,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Yu(n,t,e,i,s,r,o,c){let f;if(t.side===Ve?f=i.intersectTriangle(o,r,s,!0,c):f=i.intersectTriangle(s,r,o,t.side===hi,c),f===null)return null;Ar.copy(c),Ar.applyMatrix4(n.matrixWorld);let d=e.ray.origin.distanceTo(Ar);return d<e.near||d>e.far?null:{distance:d,point:Ar.clone(),object:n}}function Cr(n,t,e,i,s,r,o,c,f,d){n.getVertexPosition(c,Sr),n.getVertexPosition(f,wr),n.getVertexPosition(d,Er);let a=Yu(n,t,e,i,Sr,wr,Er,ch);if(a){let u=new F;wi.getBarycoord(ch,Sr,wr,Er,u),s&&(a.uv=wi.getInterpolatedAttribute(s,c,f,d,u,new dt)),r&&(a.uv1=wi.getInterpolatedAttribute(r,c,f,d,u,new dt)),o&&(a.normal=wi.getInterpolatedAttribute(o,c,f,d,u,new F),a.normal.dot(i.direction)>0&&a.normal.multiplyScalar(-1));let l={a:c,b:f,c:d,normal:new F,materialIndex:0};wi.getNormal(Sr,wr,Er,l.normal),a.face=l,a.barycoord=u}return a}var Bt=class n extends Ie{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let f=[],d=[],a=[],u=[],l=0,h=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(f),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(u,2));function p(x,g,m,y,v,_,I,C,M,A,S){let b=_/M,w=I/A,E=_/2,L=I/2,D=C/2,W=M+1,B=A+1,$=0,N=0,Y=new F;for(let K=0;K<B;K++){let at=K*w-L;for(let xt=0;xt<W;xt++){let Rt=xt*b-E;Y[x]=Rt*y,Y[g]=at*v,Y[m]=D,d.push(Y.x,Y.y,Y.z),Y[x]=0,Y[g]=0,Y[m]=C>0?1:-1,a.push(Y.x,Y.y,Y.z),u.push(xt/M),u.push(1-K/A),$+=1}}for(let K=0;K<A;K++)for(let at=0;at<M;at++){let xt=l+at+W*K,Rt=l+at+W*(K+1),j=l+(at+1)+W*(K+1),V=l+(at+1)+W*K;f.push(xt,Rt,V),f.push(Rt,j,V),N+=6}c.addGroup(h,N,S),h+=N,l+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ps(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=ps(n[e]);for(let s in i)t[s]=i[s]}return t}function Zu(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function df(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Ju={clone:ps,merge:Ze},$u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends $n{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$u,this.fragmentShader=Ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=Zu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Qr=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ai=new F,lh=new dt,hh=new dt,Je=class extends Qr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oc*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,lh,hh),e.subVectors(hh,lh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ha*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let f=o.fullWidth,d=o.fullHeight;r+=o.offsetX*s/f,e-=o.offsetY*i/d,s*=o.width/f,i*=o.height/d}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qi=-90,ts=1,fc=class extends He{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(Qi,ts,t,e);s.layers=this.layers,this.add(s);let r=new Je(Qi,ts,t,e);r.layers=this.layers,this.add(r);let o=new Je(Qi,ts,t,e);o.layers=this.layers,this.add(o);let c=new Je(Qi,ts,t,e);c.layers=this.layers,this.add(c);let f=new Je(Qi,ts,t,e);f.layers=this.layers,this.add(f);let d=new Je(Qi,ts,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,c,f]=e;for(let d of e)this.remove(d);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(t===Yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,f,d,a]=this.children,u=t.getRenderTarget(),l=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,c),t.setRenderTarget(i,3,s),t.render(e,f),t.setRenderTarget(i,4,s),t.render(e,d),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,a),t.setRenderTarget(u,l,h),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ta=class extends sn{constructor(t,e,i,s,r,o,c,f,d,a){t=t!==void 0?t:[],e=e!==void 0?e:ls,super(t,e,i,s,r,o,c,f,d,a),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},uc=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ta(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bt(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ve,blending:ci});r.uniforms.tEquirect.value=e;let o=new ce(s,r),c=e.minFilter;return e.minFilter===Ai&&(e.minFilter=Cn),new fc(1,10,this).update(t,o),e.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},co=new F,ju=new F,Qu=new $t,kn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=co.subVectors(i,e).cross(ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(co),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Qu.getNormalMatrix(t),s=this.coplanarPoint(co).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vi=new Ii,Rr=new F,Xs=class{constructor(t=new kn,e=new kn,i=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn){let i=this.planes,s=t.elements,r=s[0],o=s[1],c=s[2],f=s[3],d=s[4],a=s[5],u=s[6],l=s[7],h=s[8],p=s[9],x=s[10],g=s[11],m=s[12],y=s[13],v=s[14],_=s[15];if(i[0].setComponents(f-r,l-d,g-h,_-m).normalize(),i[1].setComponents(f+r,l+d,g+h,_+m).normalize(),i[2].setComponents(f+o,l+a,g+p,_+y).normalize(),i[3].setComponents(f-o,l-a,g-p,_-y).normalize(),i[4].setComponents(f-c,l-u,g-x,_-v).normalize(),e===qn)i[5].setComponents(f+c,l+u,g+x,_+v).normalize();else if(e===Yr)i[5].setComponents(c,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Rr.x=s.normal.x>0?t.max.x:t.min.x,Rr.y=s.normal.y>0?t.max.y:t.min.y,Rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function td(n){let t=new WeakMap;function e(c,f){let d=c.array,a=c.usage,u=d.byteLength,l=n.createBuffer();n.bindBuffer(f,l),n.bufferData(f,d,a),c.onUploadCallback();let h;if(d instanceof Float32Array)h=n.FLOAT;else if(d instanceof Uint16Array)c.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)h=n.SHORT;else if(d instanceof Uint32Array)h=n.UNSIGNED_INT;else if(d instanceof Int32Array)h=n.INT;else if(d instanceof Int8Array)h=n.BYTE;else if(d instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:l,type:h,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,f,d){let a=f.array,u=f.updateRanges;if(n.bindBuffer(d,c),u.length===0)n.bufferSubData(d,0,a);else{u.sort((h,p)=>h.start-p.start);let l=0;for(let h=1;h<u.length;h++){let p=u[l],x=u[h];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++l,u[l]=x)}u.length=l+1;for(let h=0,p=u.length;h<p;h++){let x=u[h];n.bufferSubData(d,x.start*a.BYTES_PER_ELEMENT,a,x.start,x.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let f=t.get(c);f&&(n.deleteBuffer(f.buffer),t.delete(c))}function o(c,f){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let a=t.get(c);(!a||a.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=t.get(c);if(d===void 0)t.set(c,e(c,f));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,c,f),d.version=c.version}}return{get:s,remove:r,update:o}}var bn=class n extends Ie{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,c=Math.floor(i),f=Math.floor(s),d=c+1,a=f+1,u=t/c,l=e/f,h=[],p=[],x=[],g=[];for(let m=0;m<a;m++){let y=m*l-o;for(let v=0;v<d;v++){let _=v*u-r;p.push(_,-y,0),x.push(0,0,1),g.push(v/c),g.push(1-m/f)}}for(let m=0;m<f;m++)for(let y=0;y<c;y++){let v=y+d*m,_=y+d*(m+1),I=y+1+d*(m+1),C=y+1+d*m;h.push(v,_,C),h.push(_,I,C)}this.setIndex(h),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nd=`#ifdef USE_ALPHAHASH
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
#endif`,id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,od=`#ifdef USE_AOMAP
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
#endif`,cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ld=`#ifdef USE_BATCHING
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
#endif`,hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ud=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pd=`#ifdef USE_IRIDESCENCE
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
#endif`,md=`#ifdef USE_BUMPMAP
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
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wd=`#define PI 3.141592653589793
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
} // validated`,Ed=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Td=`vec3 transformedNormal = objectNormal;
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
#endif`,Ad=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ld=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gd=`#ifdef USE_GRADIENTMAP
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
}`,Wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qd=`uniform bool receiveShadow;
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
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jd=`PhysicalMaterial material;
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
#endif`,Qd=`struct PhysicalMaterial {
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
}`,tp=`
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ip=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hp=`#if defined( USE_POINTS_UV )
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
#endif`,fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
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
#endif`,xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sp=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e0=`uniform sampler2D t2D;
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`#include <common>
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
}`,o0=`#if DEPTH_PACKING == 3200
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
}`,c0=`#define DISTANCE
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
}`,l0=`#define DISTANCE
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`uniform float scale;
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
}`,d0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#define LAMBERT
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
}`,x0=`#define LAMBERT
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
}`,_0=`#define MATCAP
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
}`,v0=`#define MATCAP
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
}`,y0=`#define NORMAL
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
}`,b0=`#define NORMAL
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
}`,M0=`#define PHONG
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
}`,S0=`#define PHONG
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
}`,w0=`#define STANDARD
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
}`,E0=`#define STANDARD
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
}`,T0=`#define TOON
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
}`,A0=`#define TOON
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
}`,C0=`uniform float size;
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
}`,R0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,P0=`uniform vec3 color;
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
}`,L0=`uniform float rotation;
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
}`,D0=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:ed,alphahash_pars_fragment:nd,alphamap_fragment:id,alphamap_pars_fragment:sd,alphatest_fragment:rd,alphatest_pars_fragment:ad,aomap_fragment:od,aomap_pars_fragment:cd,batching_pars_vertex:ld,batching_vertex:hd,begin_vertex:fd,beginnormal_vertex:ud,bsdfs:dd,iridescence_fragment:pd,bumpmap_pars_fragment:md,clipping_planes_fragment:gd,clipping_planes_pars_fragment:xd,clipping_planes_pars_vertex:_d,clipping_planes_vertex:vd,color_fragment:yd,color_pars_fragment:bd,color_pars_vertex:Md,color_vertex:Sd,common:wd,cube_uv_reflection_fragment:Ed,defaultnormal_vertex:Td,displacementmap_pars_vertex:Ad,displacementmap_vertex:Cd,emissivemap_fragment:Rd,emissivemap_pars_fragment:Id,colorspace_fragment:Pd,colorspace_pars_fragment:Ld,envmap_fragment:Dd,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Nd,envmap_pars_vertex:Fd,envmap_physical_pars_fragment:Yd,envmap_vertex:Od,fog_vertex:Bd,fog_pars_vertex:zd,fog_fragment:Vd,fog_pars_fragment:Hd,gradientmap_pars_fragment:Gd,lightmap_pars_fragment:Wd,lights_lambert_fragment:kd,lights_lambert_pars_fragment:Xd,lights_pars_begin:qd,lights_toon_fragment:Zd,lights_toon_pars_fragment:Jd,lights_phong_fragment:$d,lights_phong_pars_fragment:Kd,lights_physical_fragment:jd,lights_physical_pars_fragment:Qd,lights_fragment_begin:tp,lights_fragment_maps:ep,lights_fragment_end:np,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:sp,logdepthbuf_pars_vertex:rp,logdepthbuf_vertex:ap,map_fragment:op,map_pars_fragment:cp,map_particle_fragment:lp,map_particle_pars_fragment:hp,metalnessmap_fragment:fp,metalnessmap_pars_fragment:up,morphinstance_vertex:dp,morphcolor_vertex:pp,morphnormal_vertex:mp,morphtarget_pars_vertex:gp,morphtarget_vertex:xp,normal_fragment_begin:_p,normal_fragment_maps:vp,normal_pars_fragment:yp,normal_pars_vertex:bp,normal_vertex:Mp,normalmap_pars_fragment:Sp,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Ep,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:Ap,opaque_fragment:Cp,packing:Rp,premultiplied_alpha_fragment:Ip,project_vertex:Pp,dithering_fragment:Lp,dithering_pars_fragment:Dp,roughnessmap_fragment:Up,roughnessmap_pars_fragment:Np,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Op,shadowmap_vertex:Bp,shadowmask_pars_fragment:zp,skinbase_vertex:Vp,skinning_pars_vertex:Hp,skinning_vertex:Gp,skinnormal_vertex:Wp,specularmap_fragment:kp,specularmap_pars_fragment:Xp,tonemapping_fragment:qp,tonemapping_pars_fragment:Yp,transmission_fragment:Zp,transmission_pars_fragment:Jp,uv_pars_fragment:$p,uv_pars_vertex:Kp,uv_vertex:jp,worldpos_vertex:Qp,background_vert:t0,background_frag:e0,backgroundCube_vert:n0,backgroundCube_frag:i0,cube_vert:s0,cube_frag:r0,depth_vert:a0,depth_frag:o0,distanceRGBA_vert:c0,distanceRGBA_frag:l0,equirect_vert:h0,equirect_frag:f0,linedashed_vert:u0,linedashed_frag:d0,meshbasic_vert:p0,meshbasic_frag:m0,meshlambert_vert:g0,meshlambert_frag:x0,meshmatcap_vert:_0,meshmatcap_frag:v0,meshnormal_vert:y0,meshnormal_frag:b0,meshphong_vert:M0,meshphong_frag:S0,meshphysical_vert:w0,meshphysical_frag:E0,meshtoon_vert:T0,meshtoon_frag:A0,points_vert:C0,points_frag:R0,shadow_vert:I0,shadow_frag:P0,sprite_vert:L0,sprite_frag:D0},mt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},An={basic:{uniforms:Ze([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ze([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new qt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ze([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ze([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ze([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new qt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ze([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ze([mt.points,mt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ze([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ze([mt.common,mt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ze([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ze([mt.sprite,mt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ze([mt.common,mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ze([mt.lights,mt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};An.physical={uniforms:Ze([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Ir={r:0,b:0,g:0},yi=new Rn,U0=new pe;function N0(n,t,e,i,s,r,o){let c=new qt(0),f=r===!0?0:1,d,a,u=null,l=0,h=null;function p(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,_=p(y);_===null?m(c,f):_&&_.isColor&&(m(_,1),v=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){let _=p(v);_&&(_.isCubeTexture||_.mapping===ba)?(a===void 0&&(a=new ce(new Bt(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:ps(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(I,C,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(a)),yi.copy(v.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),a.material.uniforms.envMap.value=_,a.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,a.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(U0.makeRotationFromEuler(yi)),a.material.toneMapped=ae.getTransfer(_.colorSpace)!==de,(u!==_||l!==_.version||h!==n.toneMapping)&&(a.material.needsUpdate=!0,u=_,l=_.version,h=n.toneMapping),a.layers.enableAll(),y.unshift(a,a.geometry,a.material,0,0,null)):_&&_.isTexture&&(d===void 0&&(d=new ce(new bn(2,2),new In({name:"BackgroundMaterial",uniforms:ps(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=_,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.toneMapped=ae.getTransfer(_.colorSpace)!==de,_.matrixAutoUpdate===!0&&_.updateMatrix(),d.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||l!==_.version||h!==n.toneMapping)&&(d.material.needsUpdate=!0,u=_,l=_.version,h=n.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null))}function m(y,v){y.getRGB(Ir,df(n)),i.buffers.color.setClear(Ir.r,Ir.g,Ir.b,v,o)}return{getClearColor:function(){return c},setClearColor:function(y,v=1){c.set(y),f=v,m(c,f)},getClearAlpha:function(){return f},setClearAlpha:function(y){f=y,m(c,f)},render:x,addToRenderList:g}}function F0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=l(null),r=s,o=!1;function c(b,w,E,L,D){let W=!1,B=u(L,E,w);r!==B&&(r=B,d(r.object)),W=h(b,L,E,D),W&&p(b,L,E,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(b,w,E,L),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function f(){return n.createVertexArray()}function d(b){return n.bindVertexArray(b)}function a(b){return n.deleteVertexArray(b)}function u(b,w,E){let L=E.wireframe===!0,D=i[b.id];D===void 0&&(D={},i[b.id]=D);let W=D[w.id];W===void 0&&(W={},D[w.id]=W);let B=W[L];return B===void 0&&(B=l(f()),W[L]=B),B}function l(b){let w=[],E=[],L=[];for(let D=0;D<e;D++)w[D]=0,E[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:E,attributeDivisors:L,object:b,attributes:{},index:null}}function h(b,w,E,L){let D=r.attributes,W=w.attributes,B=0,$=E.getAttributes();for(let N in $)if($[N].location>=0){let K=D[N],at=W[N];if(at===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(at=b.instanceColor)),K===void 0||K.attribute!==at||at&&K.data!==at.data)return!0;B++}return r.attributesNum!==B||r.index!==L}function p(b,w,E,L){let D={},W=w.attributes,B=0,$=E.getAttributes();for(let N in $)if($[N].location>=0){let K=W[N];K===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(K=b.instanceColor));let at={};at.attribute=K,K&&K.data&&(at.data=K.data),D[N]=at,B++}r.attributes=D,r.attributesNum=B,r.index=L}function x(){let b=r.newAttributes;for(let w=0,E=b.length;w<E;w++)b[w]=0}function g(b){m(b,0)}function m(b,w){let E=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;E[b]=1,L[b]===0&&(n.enableVertexAttribArray(b),L[b]=1),D[b]!==w&&(n.vertexAttribDivisor(b,w),D[b]=w)}function y(){let b=r.newAttributes,w=r.enabledAttributes;for(let E=0,L=w.length;E<L;E++)w[E]!==b[E]&&(n.disableVertexAttribArray(E),w[E]=0)}function v(b,w,E,L,D,W,B){B===!0?n.vertexAttribIPointer(b,w,E,D,W):n.vertexAttribPointer(b,w,E,L,D,W)}function _(b,w,E,L){x();let D=L.attributes,W=E.getAttributes(),B=w.defaultAttributeValues;for(let $ in W){let N=W[$];if(N.location>=0){let Y=D[$];if(Y===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor)),Y!==void 0){let K=Y.normalized,at=Y.itemSize,xt=t.get(Y);if(xt===void 0)continue;let Rt=xt.buffer,j=xt.type,V=xt.bytesPerElement,tt=j===n.INT||j===n.UNSIGNED_INT||Y.gpuType===Zc;if(Y.isInterleavedBufferAttribute){let it=Y.data,ct=it.stride,It=Y.offset;if(it.isInstancedInterleavedBuffer){for(let Lt=0;Lt<N.locationSize;Lt++)m(N.location+Lt,it.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Lt=0;Lt<N.locationSize;Lt++)g(N.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,Rt);for(let Lt=0;Lt<N.locationSize;Lt++)v(N.location+Lt,at/N.locationSize,j,K,ct*V,(It+at/N.locationSize*Lt)*V,tt)}else{if(Y.isInstancedBufferAttribute){for(let it=0;it<N.locationSize;it++)m(N.location+it,Y.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let it=0;it<N.locationSize;it++)g(N.location+it);n.bindBuffer(n.ARRAY_BUFFER,Rt);for(let it=0;it<N.locationSize;it++)v(N.location+it,at/N.locationSize,j,K,at*V,at/N.locationSize*it*V,tt)}}else if(B!==void 0){let K=B[$];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(N.location,K);break;case 3:n.vertexAttrib3fv(N.location,K);break;case 4:n.vertexAttrib4fv(N.location,K);break;default:n.vertexAttrib1fv(N.location,K)}}}}y()}function I(){A();for(let b in i){let w=i[b];for(let E in w){let L=w[E];for(let D in L)a(L[D].object),delete L[D];delete w[E]}delete i[b]}}function C(b){if(i[b.id]===void 0)return;let w=i[b.id];for(let E in w){let L=w[E];for(let D in L)a(L[D].object),delete L[D];delete w[E]}delete i[b.id]}function M(b){for(let w in i){let E=i[w];if(E[b.id]===void 0)continue;let L=E[b.id];for(let D in L)a(L[D].object),delete L[D];delete E[b.id]}}function A(){S(),o=!0,r!==s&&(r=s,d(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:A,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function O0(n,t,e){let i;function s(d){i=d}function r(d,a){n.drawArrays(i,d,a),e.update(a,i,1)}function o(d,a,u){u!==0&&(n.drawArraysInstanced(i,d,a,u),e.update(a,i,u))}function c(d,a,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,a,0,u);let h=0;for(let p=0;p<u;p++)h+=a[p];e.update(h,i,1)}function f(d,a,u,l){if(u===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<d.length;p++)o(d[p],a[p],l[p]);else{h.multiDrawArraysInstancedWEBGL(i,d,0,a,0,l,0,u);let p=0;for(let x=0;x<u;x++)p+=a[x]*l[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function B0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==vn&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(M){let A=M===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Zn&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Xn&&!A)}function f(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp",a=f(d);a!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",a,"instead."),d=a);let u=e.logarithmicDepthBuffer===!0,l=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:u,reverseDepthBuffer:l,maxTextures:h,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:I,maxSamples:C}}function z0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new kn,c=new $t,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(u,l){let h=u.length!==0||l||i!==0||s;return s=l,i=u.length,h},this.beginShadows=function(){r=!0,a(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,l){e=a(u,l,0)},this.setState=function(u,l,h){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?a(null):d();else{let y=r?0:i,v=y*4,_=m.clippingState||null;f.value=_,_=a(p,l,v,h);for(let I=0;I!==v;++I)_[I]=e[I];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function d(){f.value!==e&&(f.value=e,f.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function a(u,l,h,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=f.value,p!==!0||g===null){let m=h+x*4,y=l.matrixWorldInverse;c.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,_=h;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,c),o.normal.toArray(g,_),g[_+3]=o.constant}f.value=g,f.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function V0(n){let t=new WeakMap;function e(o,c){return c===Io?o.mapping=ls:c===Po&&(o.mapping=hs),o}function i(o){if(o&&o.isTexture){let c=o.mapping;if(c===Io||c===Po)if(t.has(o)){let f=t.get(o).texture;return e(f,o.mapping)}else{let f=o.image;if(f&&f.height>0){let d=new uc(f.height);return d.fromEquirectangularTexture(n,o),t.set(o,d),o.addEventListener("dispose",s),e(d.texture,o.mapping)}else return null}}return o}function s(o){let c=o.target;c.removeEventListener("dispose",s);let f=t.get(c);f!==void 0&&(t.delete(c),f.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ea=class extends Qr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,c=s+e,f=s-e;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,a=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,o=r+d*this.view.width,c-=a*this.view.offsetY,f=c-a*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ns=4,fh=[.125,.215,.35,.446,.526,.582],Ei=20,lo=new ea,uh=new qt,ho=null,fo=0,uo=0,po=!1,Mi=(1+Math.sqrt(5))/2,es=1/Mi,dh=[new F(-Mi,es,0),new F(Mi,es,0),new F(-es,0,Mi),new F(es,0,Mi),new F(0,Mi,-es),new F(0,Mi,es),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],na=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ho=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ho,fo,uo),this._renderer.xr.enabled=po,t.scissorTest=!1,Pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ho=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Qs,format:vn,colorSpace:_s,depthBuffer:!1},s=ph(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ph(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H0(r)),this._blurMaterial=G0(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,lo)}_sceneToCubeUV(t,e,i,s){let c=new Je(90,1,e,i),f=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],a=this._renderer,u=a.autoClear,l=a.toneMapping;a.getClearColor(uh),a.toneMapping=li,a.autoClear=!1;let h=new Le({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),p=new ce(new Bt,h),x=!1,g=t.background;g?g.isColor&&(h.color.copy(g),t.background=null,x=!0):(h.color.copy(uh),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(c.up.set(0,f[m],0),c.lookAt(d[m],0,0)):y===1?(c.up.set(0,0,f[m]),c.lookAt(0,d[m],0)):(c.up.set(0,f[m],0),c.lookAt(0,0,d[m]));let v=this._cubeSize;Pr(s,y*v,m>2?v:0,v,v),a.setRenderTarget(s),x&&a.render(p,c),a.render(t,c)}p.geometry.dispose(),p.material.dispose(),a.toneMapping=l,a.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ls||t.mapping===hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),c=r.uniforms;c.envMap.value=t;let f=this._cubeSize;Pr(e,0,0,3*f,2*f),i.setRenderTarget(e),i.render(o,lo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),c=dh[(s-r-1)%dh.length];this._blur(t,r-1,r,o,c)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,c){let f=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let a=3,u=new ce(this._lodPlanes[s],d),l=d.uniforms,h=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Ei-1),x=r/p,g=isFinite(r)?1+Math.floor(a*x):Ei;g>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ei}`);let m=[],y=0;for(let M=0;M<Ei;++M){let A=M/x,S=Math.exp(-A*A/2);m.push(S),M===0?y+=S:M<g&&(y+=2*S)}for(let M=0;M<m.length;M++)m[M]=m[M]/y;l.envMap.value=t.texture,l.samples.value=g,l.weights.value=m,l.latitudinal.value=o==="latitudinal",c&&(l.poleAxis.value=c);let{_lodMax:v}=this;l.dTheta.value=p,l.mipInt.value=v-i;let _=this._sizeLods[s],I=3*_*(s>v-ns?s-v+ns:0),C=4*(this._cubeSize-_);Pr(e,I,C,3*_,2*_),f.setRenderTarget(e),f.render(u,lo)}};function H0(n){let t=[],e=[],i=[],s=n,r=n-ns+1+fh.length;for(let o=0;o<r;o++){let c=Math.pow(2,s);e.push(c);let f=1/c;o>n-ns?f=fh[o-n+ns-1]:o===0&&(f=0),i.push(f);let d=1/(c-2),a=-d,u=1+d,l=[a,a,u,a,u,u,a,a,u,u,a,u],h=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*h),v=new Float32Array(g*p*h),_=new Float32Array(m*p*h);for(let C=0;C<h;C++){let M=C%3*2/3-1,A=C>2?0:-1,S=[M,A,0,M+2/3,A,0,M+2/3,A+1,0,M,A,0,M+2/3,A+1,0,M,A+1,0];y.set(S,x*p*C),v.set(l,g*p*C);let b=[C,C,C,C,C,C];_.set(b,m*p*C)}let I=new Ie;I.setAttribute("position",new fn(y,x)),I.setAttribute("uv",new fn(v,g)),I.setAttribute("faceIndex",new fn(_,m)),t.push(I),s>ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ph(n,t,e){let i=new Jn(n,t,e);return i.texture.mapping=ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function G0(n,t,e){let i=new Float32Array(Ei),s=new F(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function mh(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function gh(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function tl(){return`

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
	`}function W0(n){let t=new WeakMap,e=null;function i(c){if(c&&c.isTexture){let f=c.mapping,d=f===Io||f===Po,a=f===ls||f===hs;if(d||a){let u=t.get(c),l=u!==void 0?u.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==l)return e===null&&(e=new na(n)),u=d?e.fromEquirectangular(c,u):e.fromCubemap(c,u),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),u.texture;if(u!==void 0)return u.texture;{let h=c.image;return d&&h&&h.height>0||a&&h&&s(h)?(e===null&&(e=new na(n)),u=d?e.fromEquirectangular(c):e.fromCubemap(c),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),c.addEventListener("dispose",r),u.texture):null}}}return c}function s(c){let f=0,d=6;for(let a=0;a<d;a++)c[a]!==void 0&&f++;return f===d}function r(c){let f=c.target;f.removeEventListener("dispose",r);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function k0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Os("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function X0(n,t,e,i){let s={},r=new WeakMap;function o(u){let l=u.target;l.index!==null&&t.remove(l.index);for(let p in l.attributes)t.remove(l.attributes[p]);for(let p in l.morphAttributes){let x=l.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}l.removeEventListener("dispose",o),delete s[l.id];let h=r.get(l);h&&(t.remove(h),r.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function c(u,l){return s[l.id]===!0||(l.addEventListener("dispose",o),s[l.id]=!0,e.memory.geometries++),l}function f(u){let l=u.attributes;for(let p in l)t.update(l[p],n.ARRAY_BUFFER);let h=u.morphAttributes;for(let p in h){let x=h[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],n.ARRAY_BUFFER)}}function d(u){let l=[],h=u.index,p=u.attributes.position,x=0;if(h!==null){let y=h.array;x=h.version;for(let v=0,_=y.length;v<_;v+=3){let I=y[v+0],C=y[v+1],M=y[v+2];l.push(I,C,C,M,M,I)}}else if(p!==void 0){let y=p.array;x=p.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let I=v+0,C=v+1,M=v+2;l.push(I,C,C,M,M,I)}}else return;let g=new(ff(l)?jr:Kr)(l,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function a(u){let l=r.get(u);if(l){let h=u.index;h!==null&&l.version<h.version&&d(u)}else d(u);return r.get(u)}return{get:c,update:f,getWireframeAttribute:a}}function q0(n,t,e){let i;function s(l){i=l}let r,o;function c(l){r=l.type,o=l.bytesPerElement}function f(l,h){n.drawElements(i,h,r,l*o),e.update(h,i,1)}function d(l,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,l*o,p),e.update(h,i,p))}function a(l,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,l,0,p);let g=0;for(let m=0;m<p;m++)g+=h[m];e.update(g,i,1)}function u(l,h,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<l.length;m++)d(l[m]/o,h[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,h,0,r,l,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=h[y]*x[y];e.update(m,i,1)}}this.setMode=s,this.setIndex=c,this.render=f,this.renderInstances=d,this.renderMultiDraw=a,this.renderMultiDrawInstances=u}function Y0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=c*(r/3);break;case n.LINES:e.lines+=c*(r/2);break;case n.LINE_STRIP:e.lines+=c*(r-1);break;case n.LINE_LOOP:e.lines+=c*r;break;case n.POINTS:e.points+=c*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Z0(n,t,e){let i=new WeakMap,s=new we;function r(o,c,f){let d=o.morphTargetInfluences,a=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=a!==void 0?a.length:0,l=i.get(c);if(l===void 0||l.count!==u){let S=function(){M.dispose(),i.delete(c),c.removeEventListener("dispose",S)};l!==void 0&&l.texture.dispose();let h=c.morphAttributes.position!==void 0,p=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],y=c.morphAttributes.color||[],v=0;h===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let _=c.attributes.position.count*v,I=1;_>t.maxTextureSize&&(I=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let C=new Float32Array(_*I*4*u),M=new $r(C,_,I,u);M.type=Xn,M.needsUpdate=!0;let A=v*4;for(let b=0;b<u;b++){let w=g[b],E=m[b],L=y[b],D=_*I*4*b;for(let W=0;W<w.count;W++){let B=W*A;h===!0&&(s.fromBufferAttribute(w,W),C[D+B+0]=s.x,C[D+B+1]=s.y,C[D+B+2]=s.z,C[D+B+3]=0),p===!0&&(s.fromBufferAttribute(E,W),C[D+B+4]=s.x,C[D+B+5]=s.y,C[D+B+6]=s.z,C[D+B+7]=0),x===!0&&(s.fromBufferAttribute(L,W),C[D+B+8]=s.x,C[D+B+9]=s.y,C[D+B+10]=s.z,C[D+B+11]=L.itemSize===4?s.w:1)}}l={count:u,texture:M,size:new dt(_,I)},i.set(c,l),c.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let h=0;for(let x=0;x<d.length;x++)h+=d[x];let p=c.morphTargetsRelative?1:1-h;f.getUniforms().setValue(n,"morphTargetBaseInfluence",p),f.getUniforms().setValue(n,"morphTargetInfluences",d)}f.getUniforms().setValue(n,"morphTargetsTexture",l.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",l.size)}return{update:r}}function J0(n,t,e,i){let s=new WeakMap;function r(f){let d=i.render.frame,a=f.geometry,u=t.get(f,a);if(s.get(u)!==d&&(t.update(u),s.set(u,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",c)===!1&&f.addEventListener("dispose",c),s.get(f)!==d&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),s.set(f,d))),f.isSkinnedMesh){let l=f.skeleton;s.get(l)!==d&&(l.update(),s.set(l,d))}return u}function o(){s=new WeakMap}function c(f){let d=f.target;d.removeEventListener("dispose",c),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:o}}var ia=class extends sn{constructor(t,e,i,s,r,o,c,f,d,a=rs){if(a!==rs&&a!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&a===rs&&(i=Ci),i===void 0&&a===us&&(i=fs),super(null,s,r,o,c,f,a,i,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=c!==void 0?c:yn,this.minFilter=f!==void 0?f:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mf=new sn,xh=new ia(1,1),gf=new $r,xf=new hc,_f=new ta,_h=[],vh=[],yh=new Float32Array(16),bh=new Float32Array(9),Mh=new Float32Array(4);function ys(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=_h[s];if(r===void 0&&(r=new Float32Array(s),_h[s]=r),t!==0){i.toArray(r,0);for(let o=1,c=0;o!==t;++o)c+=e,n[o].toArray(r,c)}return r}function De(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ue(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Sa(n,t){let e=vh[t];e===void 0&&(e=new Int32Array(t),vh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function $0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function K0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2fv(this.addr,t),Ue(e,t)}}function j0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;n.uniform3fv(this.addr,t),Ue(e,t)}}function Q0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4fv(this.addr,t),Ue(e,t)}}function tm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;Mh.set(i),n.uniformMatrix2fv(this.addr,!1,Mh),Ue(e,i)}}function em(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;bh.set(i),n.uniformMatrix3fv(this.addr,!1,bh),Ue(e,i)}}function nm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;yh.set(i),n.uniformMatrix4fv(this.addr,!1,yh),Ue(e,i)}}function im(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function sm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2iv(this.addr,t),Ue(e,t)}}function rm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3iv(this.addr,t),Ue(e,t)}}function am(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4iv(this.addr,t),Ue(e,t)}}function om(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function cm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2uiv(this.addr,t),Ue(e,t)}}function lm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3uiv(this.addr,t),Ue(e,t)}}function hm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4uiv(this.addr,t),Ue(e,t)}}function fm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(xh.compareFunction=hf,r=xh):r=mf,e.setTexture2D(t||r,s)}function um(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||xf,s)}function dm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||_f,s)}function pm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||gf,s)}function mm(n){switch(n){case 5126:return $0;case 35664:return K0;case 35665:return j0;case 35666:return Q0;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return am;case 5125:return om;case 36294:return cm;case 36295:return lm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return pm}}function gm(n,t){n.uniform1fv(this.addr,t)}function xm(n,t){let e=ys(t,this.size,2);n.uniform2fv(this.addr,e)}function _m(n,t){let e=ys(t,this.size,3);n.uniform3fv(this.addr,e)}function vm(n,t){let e=ys(t,this.size,4);n.uniform4fv(this.addr,e)}function ym(n,t){let e=ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bm(n,t){let e=ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Mm(n,t){let e=ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Sm(n,t){n.uniform1iv(this.addr,t)}function wm(n,t){n.uniform2iv(this.addr,t)}function Em(n,t){n.uniform3iv(this.addr,t)}function Tm(n,t){n.uniform4iv(this.addr,t)}function Am(n,t){n.uniform1uiv(this.addr,t)}function Cm(n,t){n.uniform2uiv(this.addr,t)}function Rm(n,t){n.uniform3uiv(this.addr,t)}function Im(n,t){n.uniform4uiv(this.addr,t)}function Pm(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||mf,r[o])}function Lm(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xf,r[o])}function Dm(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_f,r[o])}function Um(n,t,e){let i=this.cache,s=t.length,r=Sa(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gf,r[o])}function Nm(n){switch(n){case 5126:return gm;case 35664:return xm;case 35665:return _m;case 35666:return vm;case 35674:return ym;case 35675:return bm;case 35676:return Mm;case 5124:case 35670:return Sm;case 35667:case 35671:return wm;case 35668:case 35672:return Em;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return Cm;case 36295:return Rm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Um}}var dc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=mm(e.type)}},pc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nm(e.type)}},mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(t,e[c.id],i)}}},mo=/(\w+)(\])?(\[|\.)?/g;function Sh(n,t){n.seq.push(t),n.map[t.id]=t}function Fm(n,t,e){let i=n.name,s=i.length;for(mo.lastIndex=0;;){let r=mo.exec(i),o=mo.lastIndex,c=r[1],f=r[2]==="]",d=r[3];if(f&&(c=c|0),d===void 0||d==="["&&o+2===s){Sh(e,d===void 0?new dc(c,n,t):new pc(c,n,t));break}else{let u=e.map[c];u===void 0&&(u=new mc(c),Sh(e,u)),e=u}}}var os=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Fm(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let c=e[r],f=i[c.id];f.needsUpdate!==!1&&c.setValue(t,f.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function wh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Om=37297,Bm=0;function zm(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let c=o+1;i.push(`${c===t?">":" "} ${c}: ${e[o]}`)}return i.join(`
`)}var Eh=new $t;function Vm(n){ae._getMatrix(Eh,ae.workingColorSpace,n);let t=`mat3( ${Eh.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case Ma:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Th(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+zm(n.getShaderSource(t),o)}else return s}function Hm(n,t){let e=Vm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gm(n,t){let e;switch(t){case pu:e="Linear";break;case mu:e="Reinhard";break;case gu:e="Cineon";break;case Yc:e="ACESFilmic";break;case _u:e="AgX";break;case vu:e="Neutral";break;case xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lr=new F;function Wm(){ae.getLuminanceCoefficients(Lr);let n=Lr.x.toFixed(4),t=Lr.y.toFixed(4),e=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function km(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function Xm(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function qm(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,c=1;r.type===n.FLOAT_MAT2&&(c=2),r.type===n.FLOAT_MAT3&&(c=3),r.type===n.FLOAT_MAT4&&(c=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:c}}return e}function Bs(n){return n!==""}function Ah(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ch(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(n){return n.replace(Ym,Jm)}var Zm=new Map;function Jm(n,t){let e=jt[t];if(e===void 0){let i=Zm.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return gc(e)}var $m=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(n){return n.replace($m,Km)}function Km(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ih(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function jm(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===qc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Qm(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ls:case hs:t="ENVMAP_TYPE_CUBE";break;case ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===hs&&(t="ENVMAP_MODE_REFRACTION"),t}function eg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $h:t="ENVMAP_BLENDING_MULTIPLY";break;case uu:t="ENVMAP_BLENDING_MIX";break;case du:t="ENVMAP_BLENDING_ADD";break}return t}function ng(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ig(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,c=e.fragmentShader,f=jm(e),d=Qm(e),a=tg(e),u=eg(e),l=ng(e),h=km(e),p=Xm(r),x=s.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bs).join(`
`),m.length>0&&(m+=`
`)):(g=[Ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),m=[Ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+a:"",e.envMap?"#define "+u:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?jt.tonemapping_pars_fragment:"",e.toneMapping!==li?Gm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Hm("linearToOutputTexel",e.outputColorSpace),Wm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),o=gc(o),o=Ah(o,e),o=Ch(o,e),c=gc(c),c=Ah(c,e),c=Ch(c,e),o=Rh(o),c=Rh(c),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=y+g+o,_=y+m+c,I=wh(s,s.VERTEX_SHADER,v),C=wh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,I),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(w){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(x).trim(),L=s.getShaderInfoLog(I).trim(),D=s.getShaderInfoLog(C).trim(),W=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,I,C);else{let $=Th(s,I,"vertex"),N=Th(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+E+`
`+$+`
`+N)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):(L===""||D==="")&&(B=!1);B&&(w.diagnostics={runnable:W,programLog:E,vertexShader:{log:L,prefix:g},fragmentShader:{log:D,prefix:m}})}s.deleteShader(I),s.deleteShader(C),A=new os(s,x),S=qm(s,x)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Om)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=C,this}var sg=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new _c(t),e.set(t,i)),i}},_c=class{constructor(t){this.id=sg++,this.code=t,this.usedTimes=0}};function rg(n,t,e,i,s,r,o){let c=new ks,f=new xc,d=new Set,a=[],u=s.logarithmicDepthBuffer,l=s.vertexTextures,h=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return d.add(S),S===0?"uv":`uv${S}`}function g(S,b,w,E,L){let D=E.fog,W=L.geometry,B=S.isMeshStandardMaterial?E.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),N=$&&$.mapping===ba?$.image.height:null,Y=p[S.type];S.precision!==null&&(h=s.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let K=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,at=K!==void 0?K.length:0,xt=0;W.morphAttributes.position!==void 0&&(xt=1),W.morphAttributes.normal!==void 0&&(xt=2),W.morphAttributes.color!==void 0&&(xt=3);let Rt,j,V,tt;if(Y){let ue=An[Y];Rt=ue.vertexShader,j=ue.fragmentShader}else Rt=S.vertexShader,j=S.fragmentShader,f.update(S),V=f.getVertexShaderID(S),tt=f.getFragmentShaderID(S);let it=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),It=L.isInstancedMesh===!0,Lt=L.isBatchedMesh===!0,ne=!!S.map,st=!!S.matcap,ft=!!$,U=!!S.aoMap,Ft=!!S.lightMap,lt=!!S.bumpMap,Et=!!S.normalMap,pt=!!S.displacementMap,Vt=!!S.emissiveMap,St=!!S.metalnessMap,P=!!S.roughnessMap,T=S.anisotropy>0,k=S.clearcoat>0,et=S.dispersion>0,ot=S.iridescence>0,nt=S.sheen>0,Pt=S.transmission>0,gt=T&&!!S.anisotropyMap,wt=k&&!!S.clearcoatMap,te=k&&!!S.clearcoatNormalMap,ht=k&&!!S.clearcoatRoughnessMap,At=ot&&!!S.iridescenceMap,Ht=ot&&!!S.iridescenceThicknessMap,kt=nt&&!!S.sheenColorMap,Ct=nt&&!!S.sheenRoughnessMap,se=!!S.specularMap,Kt=!!S.specularColorMap,me=!!S.specularIntensityMap,z=Pt&&!!S.transmissionMap,_t=Pt&&!!S.thicknessMap,Q=!!S.gradientMap,rt=!!S.alphaMap,bt=S.alphaTest>0,vt=!!S.alphaHash,Zt=!!S.extensions,Se=li;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Se=n.toneMapping);let Xe={shaderID:Y,shaderType:S.type,shaderName:S.name,vertexShader:Rt,fragmentShader:j,defines:S.defines,customVertexShaderID:V,customFragmentShaderID:tt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Lt,batchingColor:Lt&&L._colorsTexture!==null,instancing:It,instancingColor:It&&L.instanceColor!==null,instancingMorph:It&&L.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:_s,alphaToCoverage:!!S.alphaToCoverage,map:ne,matcap:st,envMap:ft,envMapMode:ft&&$.mapping,envMapCubeUVHeight:N,aoMap:U,lightMap:Ft,bumpMap:lt,normalMap:Et,displacementMap:l&&pt,emissiveMap:Vt,normalMapObjectSpace:Et&&S.normalMapType===Su,normalMapTangentSpace:Et&&S.normalMapType===lf,metalnessMap:St,roughnessMap:P,anisotropy:T,anisotropyMap:gt,clearcoat:k,clearcoatMap:wt,clearcoatNormalMap:te,clearcoatRoughnessMap:ht,dispersion:et,iridescence:ot,iridescenceMap:At,iridescenceThicknessMap:Ht,sheen:nt,sheenColorMap:kt,sheenRoughnessMap:Ct,specularMap:se,specularColorMap:Kt,specularIntensityMap:me,transmission:Pt,transmissionMap:z,thicknessMap:_t,gradientMap:Q,opaque:S.transparent===!1&&S.blending===ss&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:bt,alphaHash:vt,combine:S.combine,mapUv:ne&&x(S.map.channel),aoMapUv:U&&x(S.aoMap.channel),lightMapUv:Ft&&x(S.lightMap.channel),bumpMapUv:lt&&x(S.bumpMap.channel),normalMapUv:Et&&x(S.normalMap.channel),displacementMapUv:pt&&x(S.displacementMap.channel),emissiveMapUv:Vt&&x(S.emissiveMap.channel),metalnessMapUv:St&&x(S.metalnessMap.channel),roughnessMapUv:P&&x(S.roughnessMap.channel),anisotropyMapUv:gt&&x(S.anisotropyMap.channel),clearcoatMapUv:wt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&x(S.sheenRoughnessMap.channel),specularMapUv:se&&x(S.specularMap.channel),specularColorMapUv:Kt&&x(S.specularColorMap.channel),specularIntensityMapUv:me&&x(S.specularIntensityMap.channel),transmissionMapUv:z&&x(S.transmissionMap.channel),thicknessMapUv:_t&&x(S.thicknessMap.channel),alphaMapUv:rt&&x(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Et||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!W.attributes.uv&&(ne||rt),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ct,skinning:L.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:xt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:ne&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===de,decodeVideoTextureEmissive:Vt&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===de,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===be,flipSided:S.side===Ve,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Zt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&S.extensions.multiDraw===!0||Lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Xe.vertexUv1s=d.has(1),Xe.vertexUv2s=d.has(2),Xe.vertexUv3s=d.has(3),d.clear(),Xe}function m(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let w in S.defines)b.push(w),b.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(y(b,S),v(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){c.disableAll(),b.supportsVertexTextures&&c.enable(0),b.instancing&&c.enable(1),b.instancingColor&&c.enable(2),b.instancingMorph&&c.enable(3),b.matcap&&c.enable(4),b.envMap&&c.enable(5),b.normalMapObjectSpace&&c.enable(6),b.normalMapTangentSpace&&c.enable(7),b.clearcoat&&c.enable(8),b.iridescence&&c.enable(9),b.alphaTest&&c.enable(10),b.vertexColors&&c.enable(11),b.vertexAlphas&&c.enable(12),b.vertexUv1s&&c.enable(13),b.vertexUv2s&&c.enable(14),b.vertexUv3s&&c.enable(15),b.vertexTangents&&c.enable(16),b.anisotropy&&c.enable(17),b.alphaHash&&c.enable(18),b.batching&&c.enable(19),b.dispersion&&c.enable(20),b.batchingColor&&c.enable(21),S.push(c.mask),c.disableAll(),b.fog&&c.enable(0),b.useFog&&c.enable(1),b.flatShading&&c.enable(2),b.logarithmicDepthBuffer&&c.enable(3),b.reverseDepthBuffer&&c.enable(4),b.skinning&&c.enable(5),b.morphTargets&&c.enable(6),b.morphNormals&&c.enable(7),b.morphColors&&c.enable(8),b.premultipliedAlpha&&c.enable(9),b.shadowMapEnabled&&c.enable(10),b.doubleSided&&c.enable(11),b.flipSided&&c.enable(12),b.useDepthPacking&&c.enable(13),b.dithering&&c.enable(14),b.transmission&&c.enable(15),b.sheen&&c.enable(16),b.opaque&&c.enable(17),b.pointsUvs&&c.enable(18),b.decodeVideoTexture&&c.enable(19),b.decodeVideoTextureEmissive&&c.enable(20),b.alphaToCoverage&&c.enable(21),S.push(c.mask)}function _(S){let b=p[S.type],w;if(b){let E=An[b];w=Ju.clone(E.uniforms)}else w=S.uniforms;return w}function I(S,b){let w;for(let E=0,L=a.length;E<L;E++){let D=a[E];if(D.cacheKey===b){w=D,++w.usedTimes;break}}return w===void 0&&(w=new ig(n,b,S,r),a.push(w)),w}function C(S){if(--S.usedTimes===0){let b=a.indexOf(S);a[b]=a[a.length-1],a.pop(),S.destroy()}}function M(S){f.remove(S)}function A(){f.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:I,releaseProgram:C,releaseShaderCache:M,programs:a,dispose:A}}function ag(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let c=n.get(o);return c===void 0&&(c={},n.set(o,c)),c}function i(o){n.delete(o)}function s(o,c,f){n.get(o)[c]=f}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function og(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ph(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Lh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,l,h,p,x,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:l,material:h,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=l,m.material=h,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function c(u,l,h,p,x,g){let m=o(u,l,h,p,x,g);h.transmission>0?i.push(m):h.transparent===!0?s.push(m):e.push(m)}function f(u,l,h,p,x,g){let m=o(u,l,h,p,x,g);h.transmission>0?i.unshift(m):h.transparent===!0?s.unshift(m):e.unshift(m)}function d(u,l){e.length>1&&e.sort(u||og),i.length>1&&i.sort(l||Ph),s.length>1&&s.sort(l||Ph)}function a(){for(let u=t,l=n.length;u<l;u++){let h=n[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:f,finish:a,sort:d}}function cg(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Lh,n.set(i,[o])):s>=r.length?(o=new Lh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function lg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new qt};break;case"SpotLight":e={position:new F,direction:new F,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function hg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var fg=0;function ug(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function dg(n){let t=new lg,e=hg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new F);let s=new F,r=new pe,o=new pe;function c(d){let a=0,u=0,l=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let h=0,p=0,x=0,g=0,m=0,y=0,v=0,_=0,I=0,C=0,M=0;d.sort(ug);for(let S=0,b=d.length;S<b;S++){let w=d[S],E=w.color,L=w.intensity,D=w.distance,W=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)a+=E.r*L,u+=E.g*L,l+=E.b*L;else if(w.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(w.sh.coefficients[B],L);M++}else if(w.isDirectionalLight){let B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let $=w.shadow,N=e.get(w);N.shadowIntensity=$.intensity,N.shadowBias=$.bias,N.shadowNormalBias=$.normalBias,N.shadowRadius=$.radius,N.shadowMapSize=$.mapSize,i.directionalShadow[h]=N,i.directionalShadowMap[h]=W,i.directionalShadowMatrix[h]=w.shadow.matrix,y++}i.directional[h]=B,h++}else if(w.isSpotLight){let B=t.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(E).multiplyScalar(L),B.distance=D,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,i.spot[x]=B;let $=w.shadow;if(w.map&&(i.spotLightMap[I]=w.map,I++,$.updateMatrices(w),w.castShadow&&C++),i.spotLightMatrix[x]=$.matrix,w.castShadow){let N=e.get(w);N.shadowIntensity=$.intensity,N.shadowBias=$.bias,N.shadowNormalBias=$.normalBias,N.shadowRadius=$.radius,N.shadowMapSize=$.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=W,_++}x++}else if(w.isRectAreaLight){let B=t.get(w);B.color.copy(E).multiplyScalar(L),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=B,g++}else if(w.isPointLight){let B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){let $=w.shadow,N=e.get(w);N.shadowIntensity=$.intensity,N.shadowBias=$.bias,N.shadowNormalBias=$.normalBias,N.shadowRadius=$.radius,N.shadowMapSize=$.mapSize,N.shadowCameraNear=$.camera.near,N.shadowCameraFar=$.camera.far,i.pointShadow[p]=N,i.pointShadowMap[p]=W,i.pointShadowMatrix[p]=w.shadow.matrix,v++}i.point[p]=B,p++}else if(w.isHemisphereLight){let B=t.get(w);B.skyColor.copy(w.color).multiplyScalar(L),B.groundColor.copy(w.groundColor).multiplyScalar(L),i.hemi[m]=B,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=a,i.ambient[1]=u,i.ambient[2]=l;let A=i.hash;(A.directionalLength!==h||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==y||A.numPointShadows!==v||A.numSpotShadows!==_||A.numSpotMaps!==I||A.numLightProbes!==M)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+I-C,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=M,A.directionalLength=h,A.pointLength=p,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=y,A.numPointShadows=v,A.numSpotShadows=_,A.numSpotMaps=I,A.numLightProbes=M,i.version=fg++)}function f(d,a){let u=0,l=0,h=0,p=0,x=0,g=a.matrixWorldInverse;for(let m=0,y=d.length;m<y;m++){let v=d[m];if(v.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(v.isSpotLight){let _=i.spot[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(v.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let _=i.point[l];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),l++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:c,setupView:f,state:i}}function Dh(n){let t=new dg(n),e=[],i=[];function s(a){d.camera=a,e.length=0,i.length=0}function r(a){e.push(a)}function o(a){i.push(a)}function c(){t.setup(e)}function f(a){t.setupView(e,a)}let d={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:c,setupLightsView:f,pushLight:r,pushShadow:o}}function pg(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),c;return o===void 0?(c=new Dh(n),t.set(s,[c])):r>=o.length?(c=new Dh(n),o.push(c)):c=o[r],c}function i(){t=new WeakMap}return{get:e,dispose:i}}var vc=class extends $n{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yc=class extends $n{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gg=`uniform sampler2D shadow_pass;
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
}`;function xg(n,t,e){let i=new Xs,s=new dt,r=new dt,o=new we,c=new vc({depthPacking:Mu}),f=new yc,d={},a=e.maxTextureSize,u={[hi]:Ve,[Ve]:hi,[be]:be},l=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:mg,fragmentShader:gg}),h=l.clone();h.defines.HORIZONTAL_PASS=1;let p=new Ie;p.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(p,l),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jh;let m=this.type;this.render=function(C,M,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),E=n.state;E.setBlending(ci),E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let L=m!==Wn&&this.type===Wn,D=m===Wn&&this.type!==Wn;for(let W=0,B=C.length;W<B;W++){let $=C[W],N=$.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let Y=N.getFrameExtents();if(s.multiply(Y),r.copy(N.mapSize),(s.x>a||s.y>a)&&(s.x>a&&(r.x=Math.floor(a/Y.x),s.x=r.x*Y.x,N.mapSize.x=r.x),s.y>a&&(r.y=Math.floor(a/Y.y),s.y=r.y*Y.y,N.mapSize.y=r.y)),N.map===null||L===!0||D===!0){let at=this.type!==Wn?{minFilter:yn,magFilter:yn}:{};N.map!==null&&N.map.dispose(),N.map=new Jn(s.x,s.y,at),N.map.texture.name=$.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let K=N.getViewportCount();for(let at=0;at<K;at++){let xt=N.getViewport(at);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),E.viewport(o),N.updateMatrices($,at),i=N.getFrustum(),_(M,A,N.camera,$,this.type)}N.isPointLightShadow!==!0&&this.type===Wn&&y(N,A),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(S,b,w)};function y(C,M){let A=t.update(x);l.defines.VSM_SAMPLES!==C.blurSamples&&(l.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,l.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Jn(s.x,s.y)),l.uniforms.shadow_pass.value=C.map.texture,l.uniforms.resolution.value=C.mapSize,l.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(M,null,A,l,x,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(M,null,A,h,x,null)}function v(C,M,A,S){let b=null,w=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(w!==void 0)b=w;else if(b=A.isPointLight===!0?f:c,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let E=b.uuid,L=M.uuid,D=d[E];D===void 0&&(D={},d[E]=D);let W=D[L];W===void 0&&(W=b.clone(),D[L]=W,M.addEventListener("dispose",I)),b=W}if(b.visible=M.visible,b.wireframe=M.wireframe,S===Wn?b.side=M.shadowSide!==null?M.shadowSide:M.side:b.side=M.shadowSide!==null?M.shadowSide:u[M.side],b.alphaMap=M.alphaMap,b.alphaTest=M.alphaTest,b.map=M.map,b.clipShadows=M.clipShadows,b.clippingPlanes=M.clippingPlanes,b.clipIntersection=M.clipIntersection,b.displacementMap=M.displacementMap,b.displacementScale=M.displacementScale,b.displacementBias=M.displacementBias,b.wireframeLinewidth=M.wireframeLinewidth,b.linewidth=M.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let E=n.properties.get(b);E.light=A}return b}function _(C,M,A,S,b){if(C.visible===!1)return;if(C.layers.test(M.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Wn)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);let L=t.update(C),D=C.material;if(Array.isArray(D)){let W=L.groups;for(let B=0,$=W.length;B<$;B++){let N=W[B],Y=D[N.materialIndex];if(Y&&Y.visible){let K=v(C,Y,S,b);C.onBeforeShadow(n,C,M,A,L,K,N),n.renderBufferDirect(A,null,L,K,C,N),C.onAfterShadow(n,C,M,A,L,K,N)}}}else if(D.visible){let W=v(C,D,S,b);C.onBeforeShadow(n,C,M,A,L,W,null),n.renderBufferDirect(A,null,L,W,C,null),C.onAfterShadow(n,C,M,A,L,W,null)}}let E=C.children;for(let L=0,D=E.length;L<D;L++)_(E[L],M,A,S,b)}function I(C){C.target.removeEventListener("dispose",I);for(let A in d){let S=d[A],b=C.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var _g={[So]:wo,[Eo]:Co,[To]:Ro,[cs]:Ao,[wo]:So,[Co]:Eo,[Ro]:To,[Ao]:cs};function vg(n,t){function e(){let z=!1,_t=new we,Q=null,rt=new we(0,0,0,0);return{setMask:function(bt){Q!==bt&&!z&&(n.colorMask(bt,bt,bt,bt),Q=bt)},setLocked:function(bt){z=bt},setClear:function(bt,vt,Zt,Se,Xe){Xe===!0&&(bt*=Se,vt*=Se,Zt*=Se),_t.set(bt,vt,Zt,Se),rt.equals(_t)===!1&&(n.clearColor(bt,vt,Zt,Se),rt.copy(_t))},reset:function(){z=!1,Q=null,rt.set(-1,0,0,0)}}}function i(){let z=!1,_t=!1,Q=null,rt=null,bt=null;return{setReversed:function(vt){if(_t!==vt){let Zt=t.get("EXT_clip_control");_t?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);let Se=bt;bt=null,this.setClear(Se)}_t=vt},getReversed:function(){return _t},setTest:function(vt){vt?it(n.DEPTH_TEST):ct(n.DEPTH_TEST)},setMask:function(vt){Q!==vt&&!z&&(n.depthMask(vt),Q=vt)},setFunc:function(vt){if(_t&&(vt=_g[vt]),rt!==vt){switch(vt){case So:n.depthFunc(n.NEVER);break;case wo:n.depthFunc(n.ALWAYS);break;case Eo:n.depthFunc(n.LESS);break;case cs:n.depthFunc(n.LEQUAL);break;case To:n.depthFunc(n.EQUAL);break;case Ao:n.depthFunc(n.GEQUAL);break;case Co:n.depthFunc(n.GREATER);break;case Ro:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=vt}},setLocked:function(vt){z=vt},setClear:function(vt){bt!==vt&&(_t&&(vt=1-vt),n.clearDepth(vt),bt=vt)},reset:function(){z=!1,Q=null,rt=null,bt=null,_t=!1}}}function s(){let z=!1,_t=null,Q=null,rt=null,bt=null,vt=null,Zt=null,Se=null,Xe=null;return{setTest:function(ue){z||(ue?it(n.STENCIL_TEST):ct(n.STENCIL_TEST))},setMask:function(ue){_t!==ue&&!z&&(n.stencilMask(ue),_t=ue)},setFunc:function(ue,pn,Fn){(Q!==ue||rt!==pn||bt!==Fn)&&(n.stencilFunc(ue,pn,Fn),Q=ue,rt=pn,bt=Fn)},setOp:function(ue,pn,Fn){(vt!==ue||Zt!==pn||Se!==Fn)&&(n.stencilOp(ue,pn,Fn),vt=ue,Zt=pn,Se=Fn)},setLocked:function(ue){z=ue},setClear:function(ue){Xe!==ue&&(n.clearStencil(ue),Xe=ue)},reset:function(){z=!1,_t=null,Q=null,rt=null,bt=null,vt=null,Zt=null,Se=null,Xe=null}}}let r=new e,o=new i,c=new s,f=new WeakMap,d=new WeakMap,a={},u={},l=new WeakMap,h=[],p=null,x=!1,g=null,m=null,y=null,v=null,_=null,I=null,C=null,M=new qt(0,0,0),A=0,S=!1,b=null,w=null,E=null,L=null,D=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(N)[1]),B=$>=1):N.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),B=$>=2);let Y=null,K={},at=n.getParameter(n.SCISSOR_BOX),xt=n.getParameter(n.VIEWPORT),Rt=new we().fromArray(at),j=new we().fromArray(xt);function V(z,_t,Q,rt){let bt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(z,vt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<Q;Zt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(_t+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return vt}let tt={};tt[n.TEXTURE_2D]=V(n.TEXTURE_2D,n.TEXTURE_2D,1),tt[n.TEXTURE_CUBE_MAP]=V(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[n.TEXTURE_2D_ARRAY]=V(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),tt[n.TEXTURE_3D]=V(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),it(n.DEPTH_TEST),o.setFunc(cs),lt(!1),Et(Nl),it(n.CULL_FACE),U(ci);function it(z){a[z]!==!0&&(n.enable(z),a[z]=!0)}function ct(z){a[z]!==!1&&(n.disable(z),a[z]=!1)}function It(z,_t){return u[z]!==_t?(n.bindFramebuffer(z,_t),u[z]=_t,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_t),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function Lt(z,_t){let Q=h,rt=!1;if(z){Q=l.get(_t),Q===void 0&&(Q=[],l.set(_t,Q));let bt=z.textures;if(Q.length!==bt.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Zt=bt.length;vt<Zt;vt++)Q[vt]=n.COLOR_ATTACHMENT0+vt;Q.length=bt.length,rt=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,rt=!0);rt&&n.drawBuffers(Q)}function ne(z){return p!==z?(n.useProgram(z),p=z,!0):!1}let st={[Si]:n.FUNC_ADD,[Jf]:n.FUNC_SUBTRACT,[$f]:n.FUNC_REVERSE_SUBTRACT};st[Kf]=n.MIN,st[jf]=n.MAX;let ft={[Qf]:n.ZERO,[tu]:n.ONE,[eu]:n.SRC_COLOR,[bo]:n.SRC_ALPHA,[ou]:n.SRC_ALPHA_SATURATE,[ru]:n.DST_COLOR,[iu]:n.DST_ALPHA,[nu]:n.ONE_MINUS_SRC_COLOR,[Mo]:n.ONE_MINUS_SRC_ALPHA,[au]:n.ONE_MINUS_DST_COLOR,[su]:n.ONE_MINUS_DST_ALPHA,[cu]:n.CONSTANT_COLOR,[lu]:n.ONE_MINUS_CONSTANT_COLOR,[hu]:n.CONSTANT_ALPHA,[fu]:n.ONE_MINUS_CONSTANT_ALPHA};function U(z,_t,Q,rt,bt,vt,Zt,Se,Xe,ue){if(z===ci){x===!0&&(ct(n.BLEND),x=!1);return}if(x===!1&&(it(n.BLEND),x=!0),z!==Zf){if(z!==g||ue!==S){if((m!==Si||_!==Si)&&(n.blendEquation(n.FUNC_ADD),m=Si,_=Si),ue)switch(z){case ss:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fl:n.blendFunc(n.ONE,n.ONE);break;case Ol:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ol:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,v=null,I=null,C=null,M.set(0,0,0),A=0,g=z,S=ue}return}bt=bt||_t,vt=vt||Q,Zt=Zt||rt,(_t!==m||bt!==_)&&(n.blendEquationSeparate(st[_t],st[bt]),m=_t,_=bt),(Q!==y||rt!==v||vt!==I||Zt!==C)&&(n.blendFuncSeparate(ft[Q],ft[rt],ft[vt],ft[Zt]),y=Q,v=rt,I=vt,C=Zt),(Se.equals(M)===!1||Xe!==A)&&(n.blendColor(Se.r,Se.g,Se.b,Xe),M.copy(Se),A=Xe),g=z,S=!1}function Ft(z,_t){z.side===be?ct(n.CULL_FACE):it(n.CULL_FACE);let Q=z.side===Ve;_t&&(Q=!Q),lt(Q),z.blending===ss&&z.transparent===!1?U(ci):U(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let rt=z.stencilWrite;c.setTest(rt),rt&&(c.setMask(z.stencilWriteMask),c.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),c.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Vt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function lt(z){b!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),b=z)}function Et(z){z!==qf?(it(n.CULL_FACE),z!==w&&(z===Nl?n.cullFace(n.BACK):z===Yf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ct(n.CULL_FACE),w=z}function pt(z){z!==E&&(B&&n.lineWidth(z),E=z)}function Vt(z,_t,Q){z?(it(n.POLYGON_OFFSET_FILL),(L!==_t||D!==Q)&&(n.polygonOffset(_t,Q),L=_t,D=Q)):ct(n.POLYGON_OFFSET_FILL)}function St(z){z?it(n.SCISSOR_TEST):ct(n.SCISSOR_TEST)}function P(z){z===void 0&&(z=n.TEXTURE0+W-1),Y!==z&&(n.activeTexture(z),Y=z)}function T(z,_t,Q){Q===void 0&&(Y===null?Q=n.TEXTURE0+W-1:Q=Y);let rt=K[Q];rt===void 0&&(rt={type:void 0,texture:void 0},K[Q]=rt),(rt.type!==z||rt.texture!==_t)&&(Y!==Q&&(n.activeTexture(Q),Y=Q),n.bindTexture(z,_t||tt[z]),rt.type=z,rt.texture=_t)}function k(){let z=K[Y];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function et(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function wt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ht(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function kt(z){Rt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Rt.copy(z))}function Ct(z){j.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),j.copy(z))}function se(z,_t){let Q=d.get(_t);Q===void 0&&(Q=new WeakMap,d.set(_t,Q));let rt=Q.get(z);rt===void 0&&(rt=n.getUniformBlockIndex(_t,z.name),Q.set(z,rt))}function Kt(z,_t){let rt=d.get(_t).get(z);f.get(_t)!==rt&&(n.uniformBlockBinding(_t,rt,z.__bindingPointIndex),f.set(_t,rt))}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),a={},Y=null,K={},u={},l=new WeakMap,h=[],p=null,x=!1,g=null,m=null,y=null,v=null,_=null,I=null,C=null,M=new qt(0,0,0),A=0,S=!1,b=null,w=null,E=null,L=null,D=null,Rt.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:it,disable:ct,bindFramebuffer:It,drawBuffers:Lt,useProgram:ne,setBlending:U,setMaterial:Ft,setFlipSided:lt,setCullFace:Et,setLineWidth:pt,setPolygonOffset:Vt,setScissorTest:St,activeTexture:P,bindTexture:T,unbindTexture:k,compressedTexImage2D:et,compressedTexImage3D:ot,texImage2D:At,texImage3D:Ht,updateUBOMapping:se,uniformBlockBinding:Kt,texStorage2D:te,texStorage3D:ht,texSubImage2D:nt,texSubImage3D:Pt,compressedTexSubImage2D:gt,compressedTexSubImage3D:wt,scissor:kt,viewport:Ct,reset:me}}function Uh(n,t,e,i){let s=yg(i);switch(e){case ef:return n*t;case sf:return n*t;case rf:return n*t*2;case af:return n*t/s.components*s.byteLength;case Kc:return n*t/s.components*s.byteLength;case of:return n*t*2/s.components*s.byteLength;case jc:return n*t*2/s.components*s.byteLength;case nf:return n*t*3/s.components*s.byteLength;case vn:return n*t*4/s.components*s.byteLength;case Qc:return n*t*4/s.components*s.byteLength;case Hr:case Gr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wr:case kr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case No:case Oo:return Math.max(n,16)*Math.max(t,8)/4;case Uo:case Fo:return Math.max(n,8)*Math.max(t,8)/2;case Bo:case zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ko:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case qo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case $o:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case jo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xr:case ec:case nc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cf:case ic:return Math.ceil(n/4)*Math.ceil(t/4)*8;case sc:case rc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yg(n){switch(n){case Zn:case jh:return{byteLength:1,components:1};case Ws:case Qh:case Qs:return{byteLength:2,components:1};case Jc:case $c:return{byteLength:2,components:4};case Ci:case Zc:case Xn:return{byteLength:4,components:1};case tf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function bg(n,t,e,i,s,r,o){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new dt,a=new WeakMap,u,l=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return h?new OffscreenCanvas(P,T):Zr("canvas")}function x(P,T,k){let et=1,ot=St(P);if((ot.width>k||ot.height>k)&&(et=k/Math.max(ot.width,ot.height)),et<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let nt=Math.floor(et*ot.width),Pt=Math.floor(et*ot.height);u===void 0&&(u=p(nt,Pt));let gt=T?p(nt,Pt):u;return gt.width=nt,gt.height=Pt,gt.getContext("2d").drawImage(P,0,0,nt,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+nt+"x"+Pt+")."),gt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,T,k,et,ot=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let nt=T;if(T===n.RED&&(k===n.FLOAT&&(nt=n.R32F),k===n.HALF_FLOAT&&(nt=n.R16F),k===n.UNSIGNED_BYTE&&(nt=n.R8)),T===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(nt=n.R8UI),k===n.UNSIGNED_SHORT&&(nt=n.R16UI),k===n.UNSIGNED_INT&&(nt=n.R32UI),k===n.BYTE&&(nt=n.R8I),k===n.SHORT&&(nt=n.R16I),k===n.INT&&(nt=n.R32I)),T===n.RG&&(k===n.FLOAT&&(nt=n.RG32F),k===n.HALF_FLOAT&&(nt=n.RG16F),k===n.UNSIGNED_BYTE&&(nt=n.RG8)),T===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(nt=n.RG8UI),k===n.UNSIGNED_SHORT&&(nt=n.RG16UI),k===n.UNSIGNED_INT&&(nt=n.RG32UI),k===n.BYTE&&(nt=n.RG8I),k===n.SHORT&&(nt=n.RG16I),k===n.INT&&(nt=n.RG32I)),T===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),k===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),k===n.UNSIGNED_INT&&(nt=n.RGB32UI),k===n.BYTE&&(nt=n.RGB8I),k===n.SHORT&&(nt=n.RGB16I),k===n.INT&&(nt=n.RGB32I)),T===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),k===n.UNSIGNED_INT&&(nt=n.RGBA32UI),k===n.BYTE&&(nt=n.RGBA8I),k===n.SHORT&&(nt=n.RGBA16I),k===n.INT&&(nt=n.RGBA32I)),T===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),T===n.RGBA){let Pt=ot?Ma:ae.getTransfer(et);k===n.FLOAT&&(nt=n.RGBA32F),k===n.HALF_FLOAT&&(nt=n.RGBA16F),k===n.UNSIGNED_BYTE&&(nt=Pt===de?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(P,T){let k;return P?T===null||T===Ci||T===fs?k=n.DEPTH24_STENCIL8:T===Xn?k=n.DEPTH32F_STENCIL8:T===Ws&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ci||T===fs?k=n.DEPTH_COMPONENT24:T===Xn?k=n.DEPTH_COMPONENT32F:T===Ws&&(k=n.DEPTH_COMPONENT16),k}function I(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==yn&&P.minFilter!==Cn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=P.target;T.removeEventListener("dispose",C),A(T),T.isVideoTexture&&a.delete(T)}function M(P){let T=P.target;T.removeEventListener("dispose",M),b(T)}function A(P){let T=i.get(P);if(T.__webglInit===void 0)return;let k=P.source,et=l.get(k);if(et){let ot=et[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&S(P),Object.keys(et).length===0&&l.delete(k)}i.remove(P)}function S(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let k=P.source,et=l.get(k);delete et[T.__cacheKey],o.memory.textures--}function b(P){let T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let ot=0;ot<T.__webglFramebuffer[et].length;ot++)n.deleteFramebuffer(T.__webglFramebuffer[et][ot]);else n.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)n.deleteFramebuffer(T.__webglFramebuffer[et]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let k=P.textures;for(let et=0,ot=k.length;et<ot;et++){let nt=i.get(k[et]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(k[et])}i.remove(P)}let w=0;function E(){w=0}function L(){let P=w;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),w+=1,P}function D(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function W(P,T){let k=i.get(P);if(P.isVideoTexture&&pt(P),P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){let et=P.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(k,P,T);return}}e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+T)}function B(P,T){let k=i.get(P);if(P.version>0&&k.__version!==P.version){j(k,P,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+T)}function $(P,T){let k=i.get(P);if(P.version>0&&k.__version!==P.version){j(k,P,T);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+T)}function N(P,T){let k=i.get(P);if(P.version>0&&k.__version!==P.version){V(k,P,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+T)}let Y={[Lo]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[Do]:n.MIRRORED_REPEAT},K={[yn]:n.NEAREST,[yu]:n.NEAREST_MIPMAP_NEAREST,[ur]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[za]:n.LINEAR_MIPMAP_NEAREST,[Ai]:n.LINEAR_MIPMAP_LINEAR},at={[wu]:n.NEVER,[Iu]:n.ALWAYS,[Eu]:n.LESS,[hf]:n.LEQUAL,[Tu]:n.EQUAL,[Ru]:n.GEQUAL,[Au]:n.GREATER,[Cu]:n.NOTEQUAL};function xt(P,T){if(T.type===Xn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Cn||T.magFilter===za||T.magFilter===ur||T.magFilter===Ai||T.minFilter===Cn||T.minFilter===za||T.minFilter===ur||T.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Y[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Y[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Y[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,K[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,K[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,at[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yn||T.minFilter!==ur&&T.minFilter!==Ai||T.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Rt(P,T){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",C));let et=T.source,ot=l.get(et);ot===void 0&&(ot={},l.set(et,ot));let nt=D(T);if(nt!==P.__cacheKey){ot[nt]===void 0&&(ot[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ot[nt].usedTimes++;let Pt=ot[P.__cacheKey];Pt!==void 0&&(ot[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&S(T)),P.__cacheKey=nt,P.__webglTexture=ot[nt].texture}return k}function j(P,T,k){let et=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=n.TEXTURE_3D);let ot=Rt(P,T),nt=T.source;e.bindTexture(et,P.__webglTexture,n.TEXTURE0+k);let Pt=i.get(nt);if(nt.version!==Pt.__version||ot===!0){e.activeTexture(n.TEXTURE0+k);let gt=ae.getPrimaries(ae.workingColorSpace),wt=T.colorSpace===oi?null:ae.getPrimaries(T.colorSpace),te=T.colorSpace===oi||gt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ht=x(T.image,!1,s.maxTextureSize);ht=Vt(T,ht);let At=r.convert(T.format,T.colorSpace),Ht=r.convert(T.type),kt=v(T.internalFormat,At,Ht,T.colorSpace,T.isVideoTexture);xt(et,T);let Ct,se=T.mipmaps,Kt=T.isVideoTexture!==!0,me=Pt.__version===void 0||ot===!0,z=nt.dataReady,_t=I(T,ht);if(T.isDepthTexture)kt=_(T.format===us,T.type),me&&(Kt?e.texStorage2D(n.TEXTURE_2D,1,kt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,kt,ht.width,ht.height,0,At,Ht,null));else if(T.isDataTexture)if(se.length>0){Kt&&me&&e.texStorage2D(n.TEXTURE_2D,_t,kt,se[0].width,se[0].height);for(let Q=0,rt=se.length;Q<rt;Q++)Ct=se[Q],Kt?z&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,At,Ht,Ct.data):e.texImage2D(n.TEXTURE_2D,Q,kt,Ct.width,Ct.height,0,At,Ht,Ct.data);T.generateMipmaps=!1}else Kt?(me&&e.texStorage2D(n.TEXTURE_2D,_t,kt,ht.width,ht.height),z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht.width,ht.height,At,Ht,ht.data)):e.texImage2D(n.TEXTURE_2D,0,kt,ht.width,ht.height,0,At,Ht,ht.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Kt&&me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,kt,se[0].width,se[0].height,ht.depth);for(let Q=0,rt=se.length;Q<rt;Q++)if(Ct=se[Q],T.format!==vn)if(At!==null)if(Kt){if(z)if(T.layerUpdates.size>0){let bt=Uh(Ct.width,Ct.height,T.format,T.type);for(let vt of T.layerUpdates){let Zt=Ct.data.subarray(vt*bt/Ct.data.BYTES_PER_ELEMENT,(vt+1)*bt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,vt,Ct.width,Ct.height,1,At,Zt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Ct.width,Ct.height,ht.depth,At,Ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,kt,Ct.width,Ct.height,ht.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Ct.width,Ct.height,ht.depth,At,Ht,Ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,kt,Ct.width,Ct.height,ht.depth,0,At,Ht,Ct.data)}else{Kt&&me&&e.texStorage2D(n.TEXTURE_2D,_t,kt,se[0].width,se[0].height);for(let Q=0,rt=se.length;Q<rt;Q++)Ct=se[Q],T.format!==vn?At!==null?Kt?z&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,kt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?z&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,At,Ht,Ct.data):e.texImage2D(n.TEXTURE_2D,Q,kt,Ct.width,Ct.height,0,At,Ht,Ct.data)}else if(T.isDataArrayTexture)if(Kt){if(me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,kt,ht.width,ht.height,ht.depth),z)if(T.layerUpdates.size>0){let Q=Uh(ht.width,ht.height,T.format,T.type);for(let rt of T.layerUpdates){let bt=ht.data.subarray(rt*Q/ht.data.BYTES_PER_ELEMENT,(rt+1)*Q/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,ht.width,ht.height,1,At,Ht,bt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,At,Ht,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,ht.width,ht.height,ht.depth,0,At,Ht,ht.data);else if(T.isData3DTexture)Kt?(me&&e.texStorage3D(n.TEXTURE_3D,_t,kt,ht.width,ht.height,ht.depth),z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,At,Ht,ht.data)):e.texImage3D(n.TEXTURE_3D,0,kt,ht.width,ht.height,ht.depth,0,At,Ht,ht.data);else if(T.isFramebufferTexture){if(me)if(Kt)e.texStorage2D(n.TEXTURE_2D,_t,kt,ht.width,ht.height);else{let Q=ht.width,rt=ht.height;for(let bt=0;bt<_t;bt++)e.texImage2D(n.TEXTURE_2D,bt,kt,Q,rt,0,At,Ht,null),Q>>=1,rt>>=1}}else if(se.length>0){if(Kt&&me){let Q=St(se[0]);e.texStorage2D(n.TEXTURE_2D,_t,kt,Q.width,Q.height)}for(let Q=0,rt=se.length;Q<rt;Q++)Ct=se[Q],Kt?z&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,At,Ht,Ct):e.texImage2D(n.TEXTURE_2D,Q,kt,At,Ht,Ct);T.generateMipmaps=!1}else if(Kt){if(me){let Q=St(ht);e.texStorage2D(n.TEXTURE_2D,_t,kt,Q.width,Q.height)}z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Ht,ht)}else e.texImage2D(n.TEXTURE_2D,0,kt,At,Ht,ht);g(T)&&m(et),Pt.__version=nt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function V(P,T,k){if(T.image.length!==6)return;let et=Rt(P,T),ot=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+k);let nt=i.get(ot);if(ot.version!==nt.__version||et===!0){e.activeTexture(n.TEXTURE0+k);let Pt=ae.getPrimaries(ae.workingColorSpace),gt=T.colorSpace===oi?null:ae.getPrimaries(T.colorSpace),wt=T.colorSpace===oi||Pt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let te=T.isCompressedTexture||T.image[0].isCompressedTexture,ht=T.image[0]&&T.image[0].isDataTexture,At=[];for(let rt=0;rt<6;rt++)!te&&!ht?At[rt]=x(T.image[rt],!0,s.maxCubemapSize):At[rt]=ht?T.image[rt].image:T.image[rt],At[rt]=Vt(T,At[rt]);let Ht=At[0],kt=r.convert(T.format,T.colorSpace),Ct=r.convert(T.type),se=v(T.internalFormat,kt,Ct,T.colorSpace),Kt=T.isVideoTexture!==!0,me=nt.__version===void 0||et===!0,z=ot.dataReady,_t=I(T,Ht);xt(n.TEXTURE_CUBE_MAP,T);let Q;if(te){Kt&&me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,se,Ht.width,Ht.height);for(let rt=0;rt<6;rt++){Q=At[rt].mipmaps;for(let bt=0;bt<Q.length;bt++){let vt=Q[bt];T.format!==vn?kt!==null?Kt?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt,0,0,vt.width,vt.height,kt,vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt,se,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt,0,0,vt.width,vt.height,kt,Ct,vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt,se,vt.width,vt.height,0,kt,Ct,vt.data)}}}else{if(Q=T.mipmaps,Kt&&me){Q.length>0&&_t++;let rt=St(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,se,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ht){Kt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,At[rt].width,At[rt].height,kt,Ct,At[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,se,At[rt].width,At[rt].height,0,kt,Ct,At[rt].data);for(let bt=0;bt<Q.length;bt++){let Zt=Q[bt].image[rt].image;Kt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt+1,0,0,Zt.width,Zt.height,kt,Ct,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt+1,se,Zt.width,Zt.height,0,kt,Ct,Zt.data)}}else{Kt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,kt,Ct,At[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,se,kt,Ct,At[rt]);for(let bt=0;bt<Q.length;bt++){let vt=Q[bt];Kt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt+1,0,0,kt,Ct,vt.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,bt+1,se,kt,Ct,vt.image[rt])}}}g(T)&&m(n.TEXTURE_CUBE_MAP),nt.__version=ot.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function tt(P,T,k,et,ot,nt){let Pt=r.convert(k.format,k.colorSpace),gt=r.convert(k.type),wt=v(k.internalFormat,Pt,gt,k.colorSpace),te=i.get(T),ht=i.get(k);if(ht.__renderTarget=T,!te.__hasExternalTextures){let At=Math.max(1,T.width>>nt),Ht=Math.max(1,T.height>>nt);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,nt,wt,At,Ht,T.depth,0,Pt,gt,null):e.texImage2D(ot,nt,wt,At,Ht,0,Pt,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Et(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,ot,ht.__webglTexture,0,lt(T)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,ot,ht.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function it(P,T,k){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let et=T.depthTexture,ot=et&&et.isDepthTexture?et.type:null,nt=_(T.stencilBuffer,ot),Pt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=lt(T);Et(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,nt,T.width,T.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,nt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,nt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,P)}else{let et=T.textures;for(let ot=0;ot<et.length;ot++){let nt=et[ot],Pt=r.convert(nt.format,nt.colorSpace),gt=r.convert(nt.type),wt=v(nt.internalFormat,Pt,gt,nt.colorSpace),te=lt(T);k&&Et(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,wt,T.width,T.height):Et(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,wt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,wt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ct(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=i.get(T.depthTexture);et.__renderTarget=T,(!et.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),W(T.depthTexture,0);let ot=et.__webglTexture,nt=lt(T);if(T.depthTexture.format===rs)Et(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0);else if(T.depthTexture.format===us)Et(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function It(P){let T=i.get(P),k=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let et=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){let ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",ot)};et.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=et}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");ct(T.__webglFramebuffer,P)}else if(k){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=n.createRenderbuffer(),it(T.__webglDepthbuffer[et],P,!1);else{let ot=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),it(T.__webglDepthbuffer,P,!1);else{let et=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(P,T,k){let et=i.get(P);T!==void 0&&tt(et.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&It(P)}function ne(P){let T=P.texture,k=i.get(P),et=i.get(T);P.addEventListener("dispose",M);let ot=P.textures,nt=P.isWebGLCubeRenderTarget===!0,Pt=ot.length>1;if(Pt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=T.version,o.memory.textures++),nt){k.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer[gt]=[];for(let wt=0;wt<T.mipmaps.length;wt++)k.__webglFramebuffer[gt][wt]=n.createFramebuffer()}else k.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer=[];for(let gt=0;gt<T.mipmaps.length;gt++)k.__webglFramebuffer[gt]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let gt=0,wt=ot.length;gt<wt;gt++){let te=i.get(ot[gt]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Et(P)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let gt=0;gt<ot.length;gt++){let wt=ot[gt];k.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[gt]);let te=r.convert(wt.format,wt.colorSpace),ht=r.convert(wt.type),At=v(wt.internalFormat,te,ht,wt.colorSpace,P.isXRRenderTarget===!0),Ht=lt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,At,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,k.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),it(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),xt(n.TEXTURE_CUBE_MAP,T);for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0)for(let wt=0;wt<T.mipmaps.length;wt++)tt(k.__webglFramebuffer[gt][wt],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt);else tt(k.__webglFramebuffer[gt],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(T)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let gt=0,wt=ot.length;gt<wt;gt++){let te=ot[gt],ht=i.get(te);e.bindTexture(n.TEXTURE_2D,ht.__webglTexture),xt(n.TEXTURE_2D,te),tt(k.__webglFramebuffer,P,te,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,0),g(te)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,et.__webglTexture),xt(gt,T),T.mipmaps&&T.mipmaps.length>0)for(let wt=0;wt<T.mipmaps.length;wt++)tt(k.__webglFramebuffer[wt],P,T,n.COLOR_ATTACHMENT0,gt,wt);else tt(k.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,gt,0);g(T)&&m(gt),e.unbindTexture()}P.depthBuffer&&It(P)}function st(P){let T=P.textures;for(let k=0,et=T.length;k<et;k++){let ot=T[k];if(g(ot)){let nt=y(P),Pt=i.get(ot).__webglTexture;e.bindTexture(nt,Pt),m(nt),e.unbindTexture()}}}let ft=[],U=[];function Ft(P){if(P.samples>0){if(Et(P)===!1){let T=P.textures,k=P.width,et=P.height,ot=n.COLOR_BUFFER_BIT,nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(P),gt=T.length>1;if(gt)for(let wt=0;wt<T.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let wt=0;wt<T.length;wt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[wt]);let te=i.get(T[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,k,et,0,0,k,et,ot,n.NEAREST),f===!0&&(ft.length=0,U.length=0,ft.push(n.COLOR_ATTACHMENT0+wt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ft.push(nt),U.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let wt=0;wt<T.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[wt]);let te=i.get(T[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&f){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function lt(P){return Math.min(s.maxSamples,P.samples)}function Et(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pt(P){let T=o.render.frame;a.get(P)!==T&&(a.set(P,T),P.update())}function Vt(P,T){let k=P.colorSpace,et=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==_s&&k!==oi&&(ae.getTransfer(k)===de?(et!==vn||ot!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),T}function St(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(d.width=P.naturalWidth||P.width,d.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(d.width=P.displayWidth,d.height=P.displayHeight):(d.width=P.width,d.height=P.height),d}this.allocateTextureUnit=L,this.resetTextureUnits=E,this.setTexture2D=W,this.setTexture2DArray=B,this.setTexture3D=$,this.setTextureCube=N,this.rebindTextures=Lt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Et}function Mg(n,t){function e(i,s=oi){let r,o=ae.getTransfer(s);if(i===Zn)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jh)return n.BYTE;if(i===Qh)return n.SHORT;if(i===Ws)return n.UNSIGNED_SHORT;if(i===Zc)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===Qs)return n.HALF_FLOAT;if(i===ef)return n.ALPHA;if(i===nf)return n.RGB;if(i===vn)return n.RGBA;if(i===sf)return n.LUMINANCE;if(i===rf)return n.LUMINANCE_ALPHA;if(i===rs)return n.DEPTH_COMPONENT;if(i===us)return n.DEPTH_STENCIL;if(i===af)return n.RED;if(i===Kc)return n.RED_INTEGER;if(i===of)return n.RG;if(i===jc)return n.RG_INTEGER;if(i===Qc)return n.RGBA_INTEGER;if(i===Hr||i===Gr||i===Wr||i===kr)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uo||i===No||i===Fo||i===Oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bo||i===zo||i===Vo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bo||i===zo)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ho||i===Go||i===Wo||i===ko||i===Xo||i===qo||i===Yo||i===Zo||i===Jo||i===$o||i===Ko||i===jo||i===Qo||i===tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ho)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Go)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ko)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$o)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ko)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xr||i===ec||i===nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Xr)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cf||i===ic||i===sc||i===rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var bc=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Tt=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sg={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,c=this._targetRay,f=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(d,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let a=d.joints["index-finger-tip"],u=d.joints["thumb-tip"],l=a.position.distanceTo(u.position),h=.02,p=.005;d.inputState.pinching&&l>h+p?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&l<=h-p&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else f!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1));c!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Sg)))}return c!==null&&(c.visible=s!==null),f!==null&&(f.visible=r!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Tt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eg=`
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

}`,Mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new In({vertexShader:wg,fragmentShader:Eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends fi{constructor(t,e){super();let i=this,s=null,r=1,o=null,c="local-floor",f=1,d=null,a=null,u=null,l=null,h=null,p=null,x=new Mc,g=e.getContextAttributes(),m=null,y=null,v=[],_=[],I=new dt,C=null,M=new Je;M.viewport=new we;let A=new Je;A.viewport=new we;let S=[M,A],b=new bc,w=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let V=v[j];return V===void 0&&(V=new zs,v[j]=V),V.getTargetRaySpace()},this.getControllerGrip=function(j){let V=v[j];return V===void 0&&(V=new zs,v[j]=V),V.getGripSpace()},this.getHand=function(j){let V=v[j];return V===void 0&&(V=new zs,v[j]=V),V.getHandSpace()};function L(j){let V=_.indexOf(j.inputSource);if(V===-1)return;let tt=v[V];tt!==void 0&&(tt.update(j.inputSource,j.frame,d||o),tt.dispatchEvent({type:j.type,data:j.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",W);for(let j=0;j<v.length;j++){let V=_[j];V!==null&&(_[j]=null,v[j].disconnect(V))}w=null,E=null,x.reset(),t.setRenderTarget(m),h=null,l=null,u=null,s=null,y=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){c=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(j){d=j},this.getBaseLayer=function(){return l!==null?l:h},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let V={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Jn(h.framebufferWidth,h.framebufferHeight,{format:vn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let V=null,tt=null,it=null;g.depth&&(it=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=g.stencil?us:rs,tt=g.stencil?fs:Ci);let ct={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(s,e),l=u.createProjectionLayer(ct),s.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),y=new Jn(l.textureWidth,l.textureHeight,{format:vn,type:Zn,depthTexture:new ia(l.textureWidth,l.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(f),d=null,o=await s.requestReferenceSpace(c),Rt.setContext(s),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(j){for(let V=0;V<j.removed.length;V++){let tt=j.removed[V],it=_.indexOf(tt);it>=0&&(_[it]=null,v[it].disconnect(tt))}for(let V=0;V<j.added.length;V++){let tt=j.added[V],it=_.indexOf(tt);if(it===-1){for(let It=0;It<v.length;It++)if(It>=_.length){_.push(tt),it=It;break}else if(_[It]===null){_[It]=tt,it=It;break}if(it===-1)break}let ct=v[it];ct&&ct.connect(tt)}}let B=new F,$=new F;function N(j,V,tt){B.setFromMatrixPosition(V.matrixWorld),$.setFromMatrixPosition(tt.matrixWorld);let it=B.distanceTo($),ct=V.projectionMatrix.elements,It=tt.projectionMatrix.elements,Lt=ct[14]/(ct[10]-1),ne=ct[14]/(ct[10]+1),st=(ct[9]+1)/ct[5],ft=(ct[9]-1)/ct[5],U=(ct[8]-1)/ct[0],Ft=(It[8]+1)/It[0],lt=Lt*U,Et=Lt*Ft,pt=it/(-U+Ft),Vt=pt*-U;if(V.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Vt),j.translateZ(pt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ct[10]===-1)j.projectionMatrix.copy(V.projectionMatrix),j.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let St=Lt+pt,P=ne+pt,T=lt-Vt,k=Et+(it-Vt),et=st*ne/P*St,ot=ft*ne/P*St;j.projectionMatrix.makePerspective(T,k,et,ot,St,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Y(j,V){V===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(V.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let V=j.near,tt=j.far;x.texture!==null&&(x.depthNear>0&&(V=x.depthNear),x.depthFar>0&&(tt=x.depthFar)),b.near=A.near=M.near=V,b.far=A.far=M.far=tt,(w!==b.near||E!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),w=b.near,E=b.far),M.layers.mask=j.layers.mask|2,A.layers.mask=j.layers.mask|4,b.layers.mask=M.layers.mask|A.layers.mask;let it=j.parent,ct=b.cameras;Y(b,it);for(let It=0;It<ct.length;It++)Y(ct[It],it);ct.length===2?N(b,M,A):b.projectionMatrix.copy(M.projectionMatrix),K(j,b,it)};function K(j,V,tt){tt===null?j.matrix.copy(V.matrixWorld):(j.matrix.copy(tt.matrixWorld),j.matrix.invert(),j.matrix.multiply(V.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(V.projectionMatrix),j.projectionMatrixInverse.copy(V.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=oc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(l===null&&h===null))return f},this.setFoveation=function(j){f=j,l!==null&&(l.fixedFoveation=j),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let at=null;function xt(j,V){if(a=V.getViewerPose(d||o),p=V,a!==null){let tt=a.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let it=!1;tt.length!==b.cameras.length&&(b.cameras.length=0,it=!0);for(let It=0;It<tt.length;It++){let Lt=tt[It],ne=null;if(h!==null)ne=h.getViewport(Lt);else{let ft=u.getViewSubImage(l,Lt);ne=ft.viewport,It===0&&(t.setRenderTargetTextures(y,ft.colorTexture,l.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(y))}let st=S[It];st===void 0&&(st=new Je,st.layers.enable(It),st.viewport=new we,S[It]=st),st.matrix.fromArray(Lt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Lt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ne.x,ne.y,ne.width,ne.height),It===0&&(b.matrix.copy(st.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),it===!0&&b.cameras.push(st)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")){let It=u.getDepthInformation(tt[0]);It&&It.isValid&&It.texture&&x.init(t,It,s.renderState)}}for(let tt=0;tt<v.length;tt++){let it=_[tt],ct=v[tt];it!==null&&ct!==void 0&&ct.update(it,V,d||o)}at&&at(j,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),p=null}let Rt=new pf;Rt.setAnimationLoop(xt),this.setAnimationLoop=function(j){at=j},this.dispose=function(){}}},bi=new Rn,Tg=new pe;function Ag(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,df(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,v,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),a(g,m)):m.isMeshStandardMaterial?(r(g,m),l(g,m),m.isMeshPhysicalMaterial&&h(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&c(g,m)):m.isPointsMaterial?f(g,m,y,v):m.isSpriteMaterial?d(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ve&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ve&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,bi.copy(_),bi.x*=-1,bi.y*=-1,bi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),g.envMapRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(bi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function c(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function f(g,m,y,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function a(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function l(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ve&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Cg(n,t,e,i){let s={},r={},o=[],c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function f(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function d(y,v){let _=s[y.id];_===void 0&&(p(y),_=a(y),s[y.id]=_,y.addEventListener("dispose",g));let I=v.program;i.updateUBOMapping(y,I);let C=t.render.frame;r[y.id]!==C&&(l(y),r[y.id]=C)}function a(y){let v=u();y.__bindingPointIndex=v;let _=n.createBuffer(),I=y.__size,C=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,I,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<c;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(y){let v=s[y.id],_=y.uniforms,I=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let C=0,M=_.length;C<M;C++){let A=Array.isArray(_[C])?_[C]:[_[C]];for(let S=0,b=A.length;S<b;S++){let w=A[S];if(h(w,C,S,I)===!0){let E=w.__offset,L=Array.isArray(w.value)?w.value:[w.value],D=0;for(let W=0;W<L.length;W++){let B=L[W],$=x(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,E+D,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,D),D+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,E,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,v,_,I){let C=y.value,M=v+"_"+_;if(I[M]===void 0)return typeof C=="number"||typeof C=="boolean"?I[M]=C:I[M]=C.clone(),!0;{let A=I[M];if(typeof C=="number"||typeof C=="boolean"){if(A!==C)return I[M]=C,!0}else if(A.equals(C)===!1)return A.copy(C),!0}return!1}function p(y){let v=y.uniforms,_=0,I=16;for(let M=0,A=v.length;M<A;M++){let S=Array.isArray(v[M])?v[M]:[v[M]];for(let b=0,w=S.length;b<w;b++){let E=S[b],L=Array.isArray(E.value)?E.value:[E.value];for(let D=0,W=L.length;D<W;D++){let B=L[D],$=x(B),N=_%I,Y=N%$.boundary,K=N+Y;_+=Y,K!==0&&I-K<$.storage&&(_+=I-K),E.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=_,_+=$.storage}}}let C=_%I;return C>0&&(_+=I-C),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:f,update:d,dispose:m}}var sa=class{constructor(t={}){let{canvas:e=Lu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:d=!1,powerPreference:a="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:l=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Te,this.toneMapping=li,this.toneMappingExposure=1;let _=this,I=!1,C=0,M=0,A=null,S=-1,b=null,w=new we,E=new we,L=null,D=new qt(0),W=0,B=e.width,$=e.height,N=1,Y=null,K=null,at=new we(0,0,B,$),xt=new we(0,0,B,$),Rt=!1,j=new Xs,V=!1,tt=!1,it=new pe,ct=new pe,It=new F,Lt=new we,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ft(){return A===null?N:1}let U=i;function Ft(R,H){return e.getContext(R,H)}try{let R={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:f,preserveDrawingBuffer:d,powerPreference:a,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),U===null){let H="webgl2";if(U=Ft(H,R),U===null)throw Ft(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let lt,Et,pt,Vt,St,P,T,k,et,ot,nt,Pt,gt,wt,te,ht,At,Ht,kt,Ct,se,Kt,me,z;function _t(){lt=new k0(U),lt.init(),Kt=new Mg(U,lt),Et=new B0(U,lt,t,Kt),pt=new vg(U,lt),Et.reverseDepthBuffer&&l&&pt.buffers.depth.setReversed(!0),Vt=new Y0(U),St=new ag,P=new bg(U,lt,pt,St,Et,Kt,Vt),T=new V0(_),k=new W0(_),et=new td(U),me=new F0(U,et),ot=new X0(U,et,Vt,me),nt=new J0(U,ot,et,Vt),kt=new Z0(U,Et,P),ht=new z0(St),Pt=new rg(_,T,k,lt,Et,me,ht),gt=new Ag(_,St),wt=new cg,te=new pg(lt),Ht=new N0(_,T,k,pt,nt,h,f),At=new xg(_,nt,Et),z=new Cg(U,Vt,Et,pt),Ct=new O0(U,lt,Vt),se=new q0(U,lt,Vt),Vt.programs=Pt.programs,_.capabilities=Et,_.extensions=lt,_.properties=St,_.renderLists=wt,_.shadowMap=At,_.state=pt,_.info=Vt}_t();let Q=new Sc(_,U);this.xr=Q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(B,$,!1))},this.getSize=function(R){return R.set(B,$)},this.setSize=function(R,H,X=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,$=H,e.width=Math.floor(R*N),e.height=Math.floor(H*N),X===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(B*N,$*N).floor()},this.setDrawingBufferSize=function(R,H,X){B=R,$=H,N=X,e.width=Math.floor(R*X),e.height=Math.floor(H*X),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(at)},this.setViewport=function(R,H,X,q){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,H,X,q),pt.viewport(w.copy(at).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(xt)},this.setScissor=function(R,H,X,q){R.isVector4?xt.set(R.x,R.y,R.z,R.w):xt.set(R,H,X,q),pt.scissor(E.copy(xt).multiplyScalar(N).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(R){pt.setScissorTest(Rt=R)},this.setOpaqueSort=function(R){Y=R},this.setTransparentSort=function(R){K=R},this.getClearColor=function(R){return R.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(R=!0,H=!0,X=!0){let q=0;if(R){let G=!1;if(A!==null){let ut=A.texture.format;G=ut===Qc||ut===jc||ut===Kc}if(G){let ut=A.texture.type,yt=ut===Zn||ut===Ci||ut===Ws||ut===fs||ut===Jc||ut===$c,Dt=Ht.getClearColor(),Ut=Ht.getClearAlpha(),Xt=Dt.r,Jt=Dt.g,Nt=Dt.b;yt?(p[0]=Xt,p[1]=Jt,p[2]=Nt,p[3]=Ut,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=Xt,x[1]=Jt,x[2]=Nt,x[3]=Ut,U.clearBufferiv(U.COLOR,0,x))}else q|=U.COLOR_BUFFER_BIT}H&&(q|=U.DEPTH_BUFFER_BIT),X&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),wt.dispose(),te.dispose(),St.dispose(),T.dispose(),k.dispose(),nt.dispose(),me.dispose(),z.dispose(),Pt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Al),Q.removeEventListener("sessionend",Cl),mi.stop()};function rt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let R=Vt.autoReset,H=At.enabled,X=At.autoUpdate,q=At.needsUpdate,G=At.type;_t(),Vt.autoReset=R,At.enabled=H,At.autoUpdate=X,At.needsUpdate=q,At.type=G}function vt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Zt(R){let H=R.target;H.removeEventListener("dispose",Zt),Se(H)}function Se(R){Xe(R),St.remove(R)}function Xe(R){let H=St.get(R).programs;H!==void 0&&(H.forEach(function(X){Pt.releaseProgram(X)}),R.isShaderMaterial&&Pt.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,X,q,G,ut){H===null&&(H=ne);let yt=G.isMesh&&G.matrixWorld.determinant()<0,Dt=Wf(R,H,X,q,G);pt.setMaterial(q,yt);let Ut=X.index,Xt=1;if(q.wireframe===!0){if(Ut=ot.getWireframeAttribute(X),Ut===void 0)return;Xt=2}let Jt=X.drawRange,Nt=X.attributes.position,oe=Jt.start*Xt,ge=(Jt.start+Jt.count)*Xt;ut!==null&&(oe=Math.max(oe,ut.start*Xt),ge=Math.min(ge,(ut.start+ut.count)*Xt)),Ut!==null?(oe=Math.max(oe,0),ge=Math.min(ge,Ut.count)):Nt!=null&&(oe=Math.max(oe,0),ge=Math.min(ge,Nt.count));let xe=ge-oe;if(xe<0||xe===1/0)return;me.setup(G,q,Dt,X,Ut);let Ke,he=Ct;if(Ut!==null&&(Ke=et.get(Ut),he=se,he.setIndex(Ke)),G.isMesh)q.wireframe===!0?(pt.setLineWidth(q.wireframeLinewidth*ft()),he.setMode(U.LINES)):he.setMode(U.TRIANGLES);else if(G.isLine){let Ot=q.linewidth;Ot===void 0&&(Ot=1),pt.setLineWidth(Ot*ft()),G.isLineSegments?he.setMode(U.LINES):G.isLineLoop?he.setMode(U.LINE_LOOP):he.setMode(U.LINE_STRIP)}else G.isPoints?he.setMode(U.POINTS):G.isSprite&&he.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)he.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))he.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ot=G._multiDrawStarts,On=G._multiDrawCounts,fe=G._multiDrawCount,mn=Ut?et.get(Ut).bytesPerElement:1,Hi=St.get(q).currentProgram.getUniforms();for(let tn=0;tn<fe;tn++)Hi.setValue(U,"_gl_DrawID",tn),he.render(Ot[tn]/mn,On[tn])}else if(G.isInstancedMesh)he.renderInstances(oe,xe,G.count);else if(X.isInstancedBufferGeometry){let Ot=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,On=Math.min(X.instanceCount,Ot);he.renderInstances(oe,xe,On)}else he.render(oe,xe)};function ue(R,H,X){R.transparent===!0&&R.side===be&&R.forceSinglePass===!1?(R.side=Ve,R.needsUpdate=!0,fr(R,H,X),R.side=hi,R.needsUpdate=!0,fr(R,H,X),R.side=be):fr(R,H,X)}this.compile=function(R,H,X=null){X===null&&(X=R),m=te.get(X),m.init(H),v.push(m),X.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),R!==X&&R.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let q=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ut=G.material;if(ut)if(Array.isArray(ut))for(let yt=0;yt<ut.length;yt++){let Dt=ut[yt];ue(Dt,X,G),q.add(Dt)}else ue(ut,X,G),q.add(ut)}),v.pop(),m=null,q},this.compileAsync=function(R,H,X=null){let q=this.compile(R,H,X);return new Promise(G=>{function ut(){if(q.forEach(function(yt){St.get(yt).currentProgram.isReady()&&q.delete(yt)}),q.size===0){G(R);return}setTimeout(ut,10)}lt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let pn=null;function Fn(R){pn&&pn(R)}function Al(){mi.stop()}function Cl(){mi.start()}let mi=new pf;mi.setAnimationLoop(Fn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(R){pn=R,Q.setAnimationLoop(R),R===null?mi.stop():mi.start()},Q.addEventListener("sessionstart",Al),Q.addEventListener("sessionend",Cl),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(H),H=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,H,A),m=te.get(R,v.length),m.init(H),v.push(m),ct.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),j.setFromProjectionMatrix(ct),tt=this.localClippingEnabled,V=ht.init(this.clippingPlanes,tt),g=wt.get(R,y.length),g.init(),y.push(g),Q.enabled===!0&&Q.isPresenting===!0){let ut=_.xr.getDepthSensingMesh();ut!==null&&Ba(ut,H,-1/0,_.sortObjects)}Ba(R,H,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Y,K),st=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,st&&Ht.addToRenderList(g,R),this.info.render.frame++,V===!0&&ht.beginShadows();let X=m.state.shadowsArray;At.render(X,R,H),V===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,G=g.transmissive;if(m.setupLights(),H.isArrayCamera){let ut=H.cameras;if(G.length>0)for(let yt=0,Dt=ut.length;yt<Dt;yt++){let Ut=ut[yt];Il(q,G,R,Ut)}st&&Ht.render(R);for(let yt=0,Dt=ut.length;yt<Dt;yt++){let Ut=ut[yt];Rl(g,R,Ut,Ut.viewport)}}else G.length>0&&Il(q,G,R,H),st&&Ht.render(R),Rl(g,R,H);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,H),me.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(m=v[v.length-1],V===!0&&ht.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Ba(R,H,X,q){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||j.intersectsSprite(R)){q&&Lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ct);let yt=nt.update(R),Dt=R.material;Dt.visible&&g.push(R,yt,Dt,X,Lt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||j.intersectsObject(R))){let yt=nt.update(R),Dt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Lt.copy(R.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Lt.copy(yt.boundingSphere.center)),Lt.applyMatrix4(R.matrixWorld).applyMatrix4(ct)),Array.isArray(Dt)){let Ut=yt.groups;for(let Xt=0,Jt=Ut.length;Xt<Jt;Xt++){let Nt=Ut[Xt],oe=Dt[Nt.materialIndex];oe&&oe.visible&&g.push(R,yt,oe,X,Lt.z,Nt)}}else Dt.visible&&g.push(R,yt,Dt,X,Lt.z,null)}}let ut=R.children;for(let yt=0,Dt=ut.length;yt<Dt;yt++)Ba(ut[yt],H,X,q)}function Rl(R,H,X,q){let G=R.opaque,ut=R.transmissive,yt=R.transparent;m.setupLightsView(X),V===!0&&ht.setGlobalState(_.clippingPlanes,X),q&&pt.viewport(w.copy(q)),G.length>0&&hr(G,H,X),ut.length>0&&hr(ut,H,X),yt.length>0&&hr(yt,H,X),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Il(R,H,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Jn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Qs:Zn,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let ut=m.state.transmissionRenderTarget[q.id],yt=q.viewport||w;ut.setSize(yt.z,yt.w);let Dt=_.getRenderTarget();_.setRenderTarget(ut),_.getClearColor(D),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),st&&Ht.render(X);let Ut=_.toneMapping;_.toneMapping=li;let Xt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),V===!0&&ht.setGlobalState(_.clippingPlanes,q),hr(R,X,q),P.updateMultisampleRenderTarget(ut),P.updateRenderTargetMipmap(ut),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Nt=0,oe=H.length;Nt<oe;Nt++){let ge=H[Nt],xe=ge.object,Ke=ge.geometry,he=ge.material,Ot=ge.group;if(he.side===be&&xe.layers.test(q.layers)){let On=he.side;he.side=Ve,he.needsUpdate=!0,Pl(xe,X,q,Ke,he,Ot),he.side=On,he.needsUpdate=!0,Jt=!0}}Jt===!0&&(P.updateMultisampleRenderTarget(ut),P.updateRenderTargetMipmap(ut))}_.setRenderTarget(Dt),_.setClearColor(D,W),Xt!==void 0&&(q.viewport=Xt),_.toneMapping=Ut}function hr(R,H,X){let q=H.isScene===!0?H.overrideMaterial:null;for(let G=0,ut=R.length;G<ut;G++){let yt=R[G],Dt=yt.object,Ut=yt.geometry,Xt=q===null?yt.material:q,Jt=yt.group;Dt.layers.test(X.layers)&&Pl(Dt,H,X,Ut,Xt,Jt)}}function Pl(R,H,X,q,G,ut){R.onBeforeRender(_,H,X,q,G,ut),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(_,H,X,q,R,ut),G.transparent===!0&&G.side===be&&G.forceSinglePass===!1?(G.side=Ve,G.needsUpdate=!0,_.renderBufferDirect(X,H,q,G,R,ut),G.side=hi,G.needsUpdate=!0,_.renderBufferDirect(X,H,q,G,R,ut),G.side=be):_.renderBufferDirect(X,H,q,G,R,ut),R.onAfterRender(_,H,X,q,G,ut)}function fr(R,H,X){H.isScene!==!0&&(H=ne);let q=St.get(R),G=m.state.lights,ut=m.state.shadowsArray,yt=G.state.version,Dt=Pt.getParameters(R,G.state,ut,H,X),Ut=Pt.getProgramCacheKey(Dt),Xt=q.programs;q.environment=R.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(R.isMeshStandardMaterial?k:T).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",Zt),Xt=new Map,q.programs=Xt);let Jt=Xt.get(Ut);if(Jt!==void 0){if(q.currentProgram===Jt&&q.lightsStateVersion===yt)return Dl(R,Dt),Jt}else Dt.uniforms=Pt.getUniforms(R),R.onBeforeCompile(Dt,_),Jt=Pt.acquireProgram(Dt,Ut),Xt.set(Ut,Jt),q.uniforms=Dt.uniforms;let Nt=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Nt.clippingPlanes=ht.uniform),Dl(R,Dt),q.needsLights=Xf(R),q.lightsStateVersion=yt,q.needsLights&&(Nt.ambientLightColor.value=G.state.ambient,Nt.lightProbe.value=G.state.probe,Nt.directionalLights.value=G.state.directional,Nt.directionalLightShadows.value=G.state.directionalShadow,Nt.spotLights.value=G.state.spot,Nt.spotLightShadows.value=G.state.spotShadow,Nt.rectAreaLights.value=G.state.rectArea,Nt.ltc_1.value=G.state.rectAreaLTC1,Nt.ltc_2.value=G.state.rectAreaLTC2,Nt.pointLights.value=G.state.point,Nt.pointLightShadows.value=G.state.pointShadow,Nt.hemisphereLights.value=G.state.hemi,Nt.directionalShadowMap.value=G.state.directionalShadowMap,Nt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Nt.spotShadowMap.value=G.state.spotShadowMap,Nt.spotLightMatrix.value=G.state.spotLightMatrix,Nt.spotLightMap.value=G.state.spotLightMap,Nt.pointShadowMap.value=G.state.pointShadowMap,Nt.pointShadowMatrix.value=G.state.pointShadowMatrix),q.currentProgram=Jt,q.uniformsList=null,Jt}function Ll(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=os.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Dl(R,H){let X=St.get(R);X.outputColorSpace=H.outputColorSpace,X.batching=H.batching,X.batchingColor=H.batchingColor,X.instancing=H.instancing,X.instancingColor=H.instancingColor,X.instancingMorph=H.instancingMorph,X.skinning=H.skinning,X.morphTargets=H.morphTargets,X.morphNormals=H.morphNormals,X.morphColors=H.morphColors,X.morphTargetsCount=H.morphTargetsCount,X.numClippingPlanes=H.numClippingPlanes,X.numIntersection=H.numClipIntersection,X.vertexAlphas=H.vertexAlphas,X.vertexTangents=H.vertexTangents,X.toneMapping=H.toneMapping}function Wf(R,H,X,q,G){H.isScene!==!0&&(H=ne),P.resetTextureUnits();let ut=H.fog,yt=q.isMeshStandardMaterial?H.environment:null,Dt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:_s,Ut=(q.isMeshStandardMaterial?k:T).get(q.envMap||yt),Xt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Jt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Nt=!!X.morphAttributes.position,oe=!!X.morphAttributes.normal,ge=!!X.morphAttributes.color,xe=li;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(xe=_.toneMapping);let Ke=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,he=Ke!==void 0?Ke.length:0,Ot=St.get(q),On=m.state.lights;if(V===!0&&(tt===!0||R!==b)){let ln=R===b&&q.id===S;ht.setState(q,R,ln)}let fe=!1;q.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==On.state.version||Ot.outputColorSpace!==Dt||G.isBatchedMesh&&Ot.batching===!1||!G.isBatchedMesh&&Ot.batching===!0||G.isBatchedMesh&&Ot.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ot.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ot.instancing===!1||!G.isInstancedMesh&&Ot.instancing===!0||G.isSkinnedMesh&&Ot.skinning===!1||!G.isSkinnedMesh&&Ot.skinning===!0||G.isInstancedMesh&&Ot.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ot.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ot.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ot.instancingMorph===!1&&G.morphTexture!==null||Ot.envMap!==Ut||q.fog===!0&&Ot.fog!==ut||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ht.numPlanes||Ot.numIntersection!==ht.numIntersection)||Ot.vertexAlphas!==Xt||Ot.vertexTangents!==Jt||Ot.morphTargets!==Nt||Ot.morphNormals!==oe||Ot.morphColors!==ge||Ot.toneMapping!==xe||Ot.morphTargetsCount!==he)&&(fe=!0):(fe=!0,Ot.__version=q.version);let mn=Ot.currentProgram;fe===!0&&(mn=fr(q,H,G));let Hi=!1,tn=!1,Rs=!1,_e=mn.getUniforms(),Tn=Ot.uniforms;if(pt.useProgram(mn.program)&&(Hi=!0,tn=!0,Rs=!0),q.id!==S&&(S=q.id,tn=!0),Hi||b!==R){pt.buffers.depth.getReversed()?(it.copy(R.projectionMatrix),Uu(it),Nu(it),_e.setValue(U,"projectionMatrix",it)):_e.setValue(U,"projectionMatrix",R.projectionMatrix),_e.setValue(U,"viewMatrix",R.matrixWorldInverse);let Qn=_e.map.cameraPosition;Qn!==void 0&&Qn.setValue(U,It.setFromMatrixPosition(R.matrixWorld)),Et.logarithmicDepthBuffer&&_e.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&_e.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,tn=!0,Rs=!0)}if(G.isSkinnedMesh){_e.setOptional(U,G,"bindMatrix"),_e.setOptional(U,G,"bindMatrixInverse");let ln=G.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),_e.setValue(U,"boneTexture",ln.boneTexture,P))}G.isBatchedMesh&&(_e.setOptional(U,G,"batchingTexture"),_e.setValue(U,"batchingTexture",G._matricesTexture,P),_e.setOptional(U,G,"batchingIdTexture"),_e.setValue(U,"batchingIdTexture",G._indirectTexture,P),_e.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&_e.setValue(U,"batchingColorTexture",G._colorsTexture,P));let Is=X.morphAttributes;if((Is.position!==void 0||Is.normal!==void 0||Is.color!==void 0)&&kt.update(G,X,mn),(tn||Ot.receiveShadow!==G.receiveShadow)&&(Ot.receiveShadow=G.receiveShadow,_e.setValue(U,"receiveShadow",G.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Tn.envMap.value=Ut,Tn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(Tn.envMapIntensity.value=H.environmentIntensity),tn&&(_e.setValue(U,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&kf(Tn,Rs),ut&&q.fog===!0&&gt.refreshFogUniforms(Tn,ut),gt.refreshMaterialUniforms(Tn,q,N,$,m.state.transmissionRenderTarget[R.id]),os.upload(U,Ll(Ot),Tn,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(os.upload(U,Ll(Ot),Tn,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&_e.setValue(U,"center",G.center),_e.setValue(U,"modelViewMatrix",G.modelViewMatrix),_e.setValue(U,"normalMatrix",G.normalMatrix),_e.setValue(U,"modelMatrix",G.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let ln=q.uniformsGroups;for(let Qn=0,ti=ln.length;Qn<ti;Qn++){let Ul=ln[Qn];z.update(Ul,mn),z.bind(Ul,mn)}}return mn}function kf(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Xf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,H,X){St.get(R.texture).__webglTexture=H,St.get(R.depthTexture).__webglTexture=X;let q=St.get(R);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){let X=St.get(R);X.__webglFramebuffer=H,X.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,X=0){A=R,C=H,M=X;let q=!0,G=null,ut=!1,yt=!1;if(R){let Ut=St.get(R);if(Ut.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(Ut.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(Ut.__hasExternalTextures)P.rebindTextures(R,St.get(R.texture).__webglTexture,St.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Nt=R.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&St.has(Nt)&&(R.width!==Nt.image.width||R.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}let Xt=R.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(yt=!0);let Jt=St.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Jt[H])?G=Jt[H][X]:G=Jt[H],ut=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?G=St.get(R).__webglMultisampledFramebuffer:Array.isArray(Jt)?G=Jt[X]:G=Jt,w.copy(R.viewport),E.copy(R.scissor),L=R.scissorTest}else w.copy(at).multiplyScalar(N).floor(),E.copy(xt).multiplyScalar(N).floor(),L=Rt;if(pt.bindFramebuffer(U.FRAMEBUFFER,G)&&q&&pt.drawBuffers(R,G),pt.viewport(w),pt.scissor(E),pt.setScissorTest(L),ut){let Ut=St.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ut.__webglTexture,X)}else if(yt){let Ut=St.get(R.texture),Xt=H||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.__webglTexture,X||0,Xt)}S=-1},this.readRenderTargetPixels=function(R,H,X,q,G,ut,yt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(Dt=Dt[yt]),Dt){pt.bindFramebuffer(U.FRAMEBUFFER,Dt);try{let Ut=R.texture,Xt=Ut.format,Jt=Ut.type;if(!Et.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-q&&X>=0&&X<=R.height-G&&U.readPixels(H,X,q,G,Kt.convert(Xt),Kt.convert(Jt),ut)}finally{let Ut=A!==null?St.get(A).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(R,H,X,q,G,ut,yt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(Dt=Dt[yt]),Dt){let Ut=R.texture,Xt=Ut.format,Jt=Ut.type;if(!Et.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-q&&X>=0&&X<=R.height-G){pt.bindFramebuffer(U.FRAMEBUFFER,Dt);let Nt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Nt),U.bufferData(U.PIXEL_PACK_BUFFER,ut.byteLength,U.STREAM_READ),U.readPixels(H,X,q,G,Kt.convert(Xt),Kt.convert(Jt),0);let oe=A!==null?St.get(A).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,oe);let ge=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Du(U,ge,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Nt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ut),U.deleteBuffer(Nt),U.deleteSync(ge),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,X=0){R.isTexture!==!0&&(Os("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);let q=Math.pow(2,-X),G=Math.floor(R.image.width*q),ut=Math.floor(R.image.height*q),yt=H!==null?H.x:0,Dt=H!==null?H.y:0;P.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,yt,Dt,G,ut),pt.unbindTexture()},this.copyTextureToTexture=function(R,H,X=null,q=null,G=0){R.isTexture!==!0&&(Os("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1],H=arguments[2],G=arguments[3]||0,X=null);let ut,yt,Dt,Ut,Xt,Jt,Nt,oe,ge,xe=R.isCompressedTexture?R.mipmaps[G]:R.image;X!==null?(ut=X.max.x-X.min.x,yt=X.max.y-X.min.y,Dt=X.isBox3?X.max.z-X.min.z:1,Ut=X.min.x,Xt=X.min.y,Jt=X.isBox3?X.min.z:0):(ut=xe.width,yt=xe.height,Dt=xe.depth||1,Ut=0,Xt=0,Jt=0),q!==null?(Nt=q.x,oe=q.y,ge=q.z):(Nt=0,oe=0,ge=0);let Ke=Kt.convert(H.format),he=Kt.convert(H.type),Ot;H.isData3DTexture?(P.setTexture3D(H,0),Ot=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(P.setTexture2DArray(H,0),Ot=U.TEXTURE_2D_ARRAY):(P.setTexture2D(H,0),Ot=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let On=U.getParameter(U.UNPACK_ROW_LENGTH),fe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),mn=U.getParameter(U.UNPACK_SKIP_PIXELS),Hi=U.getParameter(U.UNPACK_SKIP_ROWS),tn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,xe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ut),U.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Jt);let Rs=R.isDataArrayTexture||R.isData3DTexture,_e=H.isDataArrayTexture||H.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Tn=St.get(R),Is=St.get(H),ln=St.get(Tn.__renderTarget),Qn=St.get(Is.__renderTarget);pt.bindFramebuffer(U.READ_FRAMEBUFFER,ln.__webglFramebuffer),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let ti=0;ti<Dt;ti++)Rs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,St.get(R).__webglTexture,G,Jt+ti),R.isDepthTexture?(_e&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,St.get(H).__webglTexture,G,ge+ti),U.blitFramebuffer(Ut,Xt,ut,yt,Nt,oe,ut,yt,U.DEPTH_BUFFER_BIT,U.NEAREST)):_e?U.copyTexSubImage3D(Ot,G,Nt,oe,ge+ti,Ut,Xt,ut,yt):U.copyTexSubImage2D(Ot,G,Nt,oe,ge+ti,Ut,Xt,ut,yt);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else _e?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Ot,G,Nt,oe,ge,ut,yt,Dt,Ke,he,xe.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Ot,G,Nt,oe,ge,ut,yt,Dt,Ke,xe.data):U.texSubImage3D(Ot,G,Nt,oe,ge,ut,yt,Dt,Ke,he,xe):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,G,Nt,oe,ut,yt,Ke,he,xe.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,G,Nt,oe,xe.width,xe.height,Ke,xe.data):U.texSubImage2D(U.TEXTURE_2D,G,Nt,oe,ut,yt,Ke,he,xe);U.pixelStorei(U.UNPACK_ROW_LENGTH,On),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,mn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Hi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,tn),G===0&&H.generateMipmaps&&U.generateMipmap(Ot),pt.unbindTexture()},this.copyTextureToTexture3D=function(R,H,X=null,q=null,G=0){return R.isTexture!==!0&&(Os("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,R=arguments[2],H=arguments[3],G=arguments[4]||0),Os('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,H,X,q,G)},this.initRenderTarget=function(R){St.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),pt.unbindTexture()},this.resetState=function(){C=0,M=0,A=null,pt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var ra=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var qs=class extends $n{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},aa=new F,oa=new F,Nh=new pe,Fs=new ds,Dr=new Ii,go=new F,Fh=new F,wc=class extends He{constructor(t=new Ie,e=new qs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)aa.fromBufferAttribute(e,s-1),oa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=aa.distanceTo(oa);t.setAttribute("lineDistance",new ie(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(s),Dr.radius+=r,t.ray.intersectsSphere(Dr)===!1)return;Nh.copy(s).invert(),Fs.copy(t.ray).applyMatrix4(Nh);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=c*c,d=this.isLineSegments?2:1,a=i.index,l=i.attributes.position;if(a!==null){let h=Math.max(0,o.start),p=Math.min(a.count,o.start+o.count);for(let x=h,g=p-1;x<g;x+=d){let m=a.getX(x),y=a.getX(x+1),v=Ur(this,t,Fs,f,m,y);v&&e.push(v)}if(this.isLineLoop){let x=a.getX(p-1),g=a.getX(h),m=Ur(this,t,Fs,f,x,g);m&&e.push(m)}}else{let h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let x=h,g=p-1;x<g;x+=d){let m=Ur(this,t,Fs,f,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Ur(this,t,Fs,f,p-1,h);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Ur(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(aa.fromBufferAttribute(o,s),oa.fromBufferAttribute(o,r),e.distanceSqToSegment(aa,oa,go,Fh)>i)return;go.applyMatrix4(n.matrixWorld);let f=t.ray.origin.distanceTo(go);if(!(f<t.near||f>t.far))return{distance:f,point:Fh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Oh=new F,Bh=new F,ca=class extends wc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Oh.fromBufferAttribute(e,s),Bh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Oh.distanceTo(Bh);t.setAttribute("lineDistance",new ie(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ys=class extends $n{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zh=new pe,Ec=new ds,Nr=new Ii,Fr=new F,la=class extends He{constructor(t=new Ie,e=new Ys){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nr.copy(i.boundingSphere),Nr.applyMatrix4(s),Nr.radius+=r,t.ray.intersectsSphere(Nr)===!1)return;zh.copy(s).invert(),Ec.copy(t.ray).applyMatrix4(zh);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=c*c,d=i.index,u=i.attributes.position;if(d!==null){let l=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let p=l,x=h;p<x;p++){let g=d.getX(p);Fr.fromBufferAttribute(u,g),Vh(Fr,g,f,s,t,e,this)}}else{let l=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let p=l,x=h;p<x;p++)Fr.fromBufferAttribute(u,p),Vh(Fr,p,f,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Vh(n,t,e,i,s,r,o){let c=Ec.distanceSqToPoint(n);if(c<e){let f=new F;Ec.closestPointToPoint(n,f),f.applyMatrix4(i);let d=s.ray.origin.distanceTo(f);if(d<s.near||d>s.far)return;r.push({distance:d,distanceToRay:Math.sqrt(c),point:f,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Pn=class extends sn{constructor(t,e,i,s,r,o,c,f,d){super(t,e,i,s,r,o,c,f,d),this.isCanvasTexture=!0,this.needsUpdate=!0}},un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let c=0,f=r-1,d;for(;c<=f;)if(s=Math.floor(c+(f-c)/2),d=i[s]-o,d<0)c=s+1;else if(d>0)f=s-1;else{f=s;break}if(s=f,i[s]===o)return s/(r-1);let a=i[s],l=i[s+1]-a,h=(o-a)/l;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),c=this.getPoint(r),f=e||(o.isVector2?new dt:new F);return f.copy(c).sub(o).normalize(),f}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new F,s=[],r=[],o=[],c=new F,f=new pe;for(let h=0;h<=t;h++){let p=h/t;s[h]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let d=Number.MAX_VALUE,a=Math.abs(s[0].x),u=Math.abs(s[0].y),l=Math.abs(s[0].z);a<=d&&(d=a,i.set(1,0,0)),u<=d&&(d=u,i.set(0,1,0)),l<=d&&i.set(0,0,1),c.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],c),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),c.crossVectors(s[h-1],s[h]),c.length()>Number.EPSILON){c.normalize();let p=Math.acos(ze(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(f.makeRotationAxis(c,p))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(ze(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(c.crossVectors(r[0],r[t]))>0&&(h=-h);for(let p=1;p<=t;p++)r[p].applyMatrix4(f.makeRotationAxis(s[p],h*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zs=class extends un{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,c=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=c,this.aRotation=f}getPoint(t,e=new dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let c=this.aStartAngle+t*r,f=this.aX+this.xRadius*Math.cos(c),d=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let a=Math.cos(this.aRotation),u=Math.sin(this.aRotation),l=f-this.aX,h=d-this.aY;f=l*a-h*u+this.aX,d=l*u+h*a+this.aY}return i.set(f,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tc=class extends Zs{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function el(){let n=0,t=0,e=0,i=0;function s(r,o,c,f){n=r,t=c,e=-3*r+3*o-2*c-f,i=2*r-2*o+c+f}return{initCatmullRom:function(r,o,c,f,d){s(o,c,d*(c-r),d*(f-o))},initNonuniformCatmullRom:function(r,o,c,f,d,a,u){let l=(o-r)/d-(c-r)/(d+a)+(c-o)/a,h=(c-o)/a-(f-o)/(a+u)+(f-c)/u;l*=a,h*=a,s(o,c,l,h)},calc:function(r){let o=r*r,c=o*r;return n+t*r+e*o+i*c}}}var Or=new F,xo=new el,_o=new el,vo=new el,ms=class extends un{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,c=Math.floor(o),f=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:f===0&&c===r-1&&(c=r-2,f=1);let d,a;this.closed||c>0?d=s[(c-1)%r]:(Or.subVectors(s[0],s[1]).add(s[0]),d=Or);let u=s[c%r],l=s[(c+1)%r];if(this.closed||c+2<r?a=s[(c+2)%r]:(Or.subVectors(s[r-1],s[r-2]).add(s[r-1]),a=Or),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(d.distanceToSquared(u),h),x=Math.pow(u.distanceToSquared(l),h),g=Math.pow(l.distanceToSquared(a),h);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),xo.initNonuniformCatmullRom(d.x,u.x,l.x,a.x,p,x,g),_o.initNonuniformCatmullRom(d.y,u.y,l.y,a.y,p,x,g),vo.initNonuniformCatmullRom(d.z,u.z,l.z,a.z,p,x,g)}else this.curveType==="catmullrom"&&(xo.initCatmullRom(d.x,u.x,l.x,a.x,this.tension),_o.initCatmullRom(d.y,u.y,l.y,a.y,this.tension),vo.initCatmullRom(d.z,u.z,l.z,a.z,this.tension));return i.set(xo.calc(f),_o.calc(f),vo.calc(f)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hh(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,c=n*n,f=n*c;return(2*e-2*i+r+o)*f+(-3*e+3*i-2*r-o)*c+r*n+e}function Rg(n,t){let e=1-n;return e*e*t}function Ig(n,t){return 2*(1-n)*n*t}function Pg(n,t){return n*n*t}function Vs(n,t,e,i){return Rg(n,t)+Ig(n,e)+Pg(n,i)}function Lg(n,t){let e=1-n;return e*e*e*t}function Dg(n,t){let e=1-n;return 3*e*e*n*t}function Ug(n,t){return 3*(1-n)*n*n*t}function Ng(n,t){return n*n*n*t}function Hs(n,t,e,i,s){return Lg(n,t)+Dg(n,e)+Ug(n,i)+Ng(n,s)}var ha=class extends un{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,o=this.v2,c=this.v3;return i.set(Hs(t,s.x,r.x,o.x,c.x),Hs(t,s.y,r.y,o.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ac=class extends un{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2,c=this.v3;return i.set(Hs(t,s.x,r.x,o.x,c.x),Hs(t,s.y,r.y,o.y,c.y),Hs(t,s.z,r.z,o.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends un{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cc=class extends un{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends un{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Vs(t,s.x,r.x,o.x),Vs(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends un{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Vs(t,s.x,r.x,o.x),Vs(t,s.y,r.y,o.y),Vs(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),c=r-o,f=s[o===0?o:o-1],d=s[o],a=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Hh(c,f.x,d.x,a.x,u.x),Hh(c,f.y,d.y,a.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},ma=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:ms,CubicBezierCurve:ha,CubicBezierCurve3:Ac,EllipseCurve:Zs,LineCurve:fa,LineCurve3:Cc,QuadraticBezierCurve:ua,QuadraticBezierCurve3:da,SplineCurve:pa}),Rc=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ma[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,c=this.curves[r],f=c.getLength(),d=f===0?0:1-o/f;return c.getPointAt(d,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],c=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,f=o.getPoints(c);for(let d=0;d<f.length;d++){let a=f[d];i&&i.equals(a)||(e.push(a),i=a)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ma[s.type]().fromJSON(s))}return this}},Js=class extends Rc{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new fa(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ua(this.currentPoint.clone(),new dt(t,e),new dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let c=new ha(this.currentPoint.clone(),new dt(t,e),new dt(i,s),new dt(r,o));return this.curves.push(c),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new pa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(t+c,e+f,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,c,f){let d=this.currentPoint.x,a=this.currentPoint.y;return this.absellipse(t+d,e+a,i,s,r,o,c,f),this}absellipse(t,e,i,s,r,o,c,f){let d=new Zs(t,e,i,s,r,o,c,f);if(this.curves.length>0){let u=d.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(d);let a=d.getPoint(1);return this.currentPoint.copy(a),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ic=class n extends Ie{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ze(s,0,Math.PI*2);let r=[],o=[],c=[],f=[],d=[],a=1/e,u=new F,l=new dt,h=new F,p=new F,x=new F,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,h.x=m*1,h.y=-g,h.z=m*0,x.copy(h),h.normalize(),f.push(h.x,h.y,h.z);break;case t.length-1:f.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,h.x=m*1,h.y=-g,h.z=m*0,p.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),f.push(h.x,h.y,h.z),x.copy(p)}for(let y=0;y<=e;y++){let v=i+y*a*s,_=Math.sin(v),I=Math.cos(v);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*_,u.y=t[C].y,u.z=t[C].x*I,o.push(u.x,u.y,u.z),l.x=y/e,l.y=C/(t.length-1),c.push(l.x,l.y);let M=f[3*C+0]*_,A=f[3*C+1],S=f[3*C+0]*I;d.push(M,A,S)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,I=_,C=_+t.length,M=_+t.length+1,A=_+1;r.push(I,C,A),r.push(M,A,C)}this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(c,2)),this.setAttribute("normal",new ie(d,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},$e=class n extends Ic{constructor(t=1,e=1,i=4,s=8){let r=new Js;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Mn=class n extends Ie{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],c=[],f=[],d=new F,a=new dt;o.push(0,0,0),c.push(0,0,1),f.push(.5,.5);for(let u=0,l=3;u<=e;u++,l+=3){let h=i+u/e*s;d.x=t*Math.cos(h),d.y=t*Math.sin(h),o.push(d.x,d.y,d.z),c.push(0,0,1),a.x=(o[l]/t+1)/2,a.y=(o[l+1]/t+1)/2,f.push(a.x,a.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wt=class n extends Ie{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,c=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:f};let d=this;s=Math.floor(s),r=Math.floor(r);let a=[],u=[],l=[],h=[],p=0,x=[],g=i/2,m=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(a),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(h,2));function y(){let _=new F,I=new F,C=0,M=(e-t)/i;for(let A=0;A<=r;A++){let S=[],b=A/r,w=b*(e-t)+t;for(let E=0;E<=s;E++){let L=E/s,D=L*f+c,W=Math.sin(D),B=Math.cos(D);I.x=w*W,I.y=-b*i+g,I.z=w*B,u.push(I.x,I.y,I.z),_.set(W,M,B).normalize(),l.push(_.x,_.y,_.z),h.push(L,1-b),S.push(p++)}x.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){let b=x[S][A],w=x[S+1][A],E=x[S+1][A+1],L=x[S][A+1];(t>0||S!==0)&&(a.push(b,w,L),C+=3),(e>0||S!==r-1)&&(a.push(w,E,L),C+=3)}d.addGroup(m,C,0),m+=C}function v(_){let I=p,C=new dt,M=new F,A=0,S=_===!0?t:e,b=_===!0?1:-1;for(let E=1;E<=s;E++)u.push(0,g*b,0),l.push(0,b,0),h.push(.5,.5),p++;let w=p;for(let E=0;E<=s;E++){let D=E/s*f+c,W=Math.cos(D),B=Math.sin(D);M.x=S*B,M.y=g*b,M.z=S*W,u.push(M.x,M.y,M.z),l.push(0,b,0),C.x=W*.5+.5,C.y=B*.5*b+.5,h.push(C.x,C.y),p++}for(let E=0;E<s;E++){let L=I+E,D=w+E;_===!0?a.push(D,D+1,L):a.push(D+1,D,L),A+=3}d.addGroup(m,A,_===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ge=class n extends Wt{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,c=Math.PI*2){super(0,t,e,i,s,r,o,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ee=class extends Js{constructor(t){super(t),this.uuid=vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Js().fromJSON(s))}return this}},Fg={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=vf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let c,f,d,a,u,l,h;if(i&&(r=Hg(n,t,r,e)),n.length>80*e){c=d=n[0],f=a=n[1];for(let p=e;p<s;p+=e)u=n[p],l=n[p+1],u<c&&(c=u),l<f&&(f=l),u>d&&(d=u),l>a&&(a=l);h=Math.max(d-c,a-f),h=h!==0?32767/h:0}return $s(r,o,e,c,f,h,0),o}};function vf(n,t,e,i,s){let r,o;if(s===jg(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Gh(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Gh(r,n[r],n[r+1],o);return o&&wa(o,o.next)&&(js(o),o=o.next),o}function Pi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(wa(e,e.next)||Me(e.prev,e,e.next)===0)){if(js(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function $s(n,t,e,i,s,r,o){if(!n)return;!o&&r&&qg(n,i,s,r);let c=n,f,d;for(;n.prev!==n.next;){if(f=n.prev,d=n.next,r?Bg(n,i,s,r):Og(n)){t.push(f.i/e|0),t.push(n.i/e|0),t.push(d.i/e|0),js(n),n=d.next,c=d.next;continue}if(n=d,n===c){o?o===1?(n=zg(Pi(n),t,e),$s(n,t,e,i,s,r,2)):o===2&&Vg(n,t,e,i,s,r):$s(Pi(n),t,e,i,s,r,1);break}}}function Og(n){let t=n.prev,e=n,i=n.next;if(Me(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,c=t.y,f=e.y,d=i.y,a=s<r?s<o?s:o:r<o?r:o,u=c<f?c<d?c:d:f<d?f:d,l=s>r?s>o?s:o:r>o?r:o,h=c>f?c>d?c:d:f>d?f:d,p=i.next;for(;p!==t;){if(p.x>=a&&p.x<=l&&p.y>=u&&p.y<=h&&is(s,c,r,f,o,d,p.x,p.y)&&Me(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Bg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Me(s,r,o)>=0)return!1;let c=s.x,f=r.x,d=o.x,a=s.y,u=r.y,l=o.y,h=c<f?c<d?c:d:f<d?f:d,p=a<u?a<l?a:l:u<l?u:l,x=c>f?c>d?c:d:f>d?f:d,g=a>u?a>l?a:l:u>l?u:l,m=Pc(h,p,t,e,i),y=Pc(x,g,t,e,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=m&&_&&_.z<=y;){if(v.x>=h&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&is(c,a,f,u,d,l,v.x,v.y)&&Me(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=h&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&is(c,a,f,u,d,l,_.x,_.y)&&Me(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=m;){if(v.x>=h&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&is(c,a,f,u,d,l,v.x,v.y)&&Me(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=h&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&is(c,a,f,u,d,l,_.x,_.y)&&Me(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function zg(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!wa(s,r)&&yf(s,i,i.next,r)&&Ks(s,r)&&Ks(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),js(i),js(i.next),i=n=r),i=i.next}while(i!==n);return Pi(i)}function Vg(n,t,e,i,s,r){let o=n;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&Jg(o,c)){let f=bf(o,c);o=Pi(o,o.next),f=Pi(f,f.next),$s(o,t,e,i,s,r,0),$s(f,t,e,i,s,r,0);return}c=c.next}o=o.next}while(o!==n)}function Hg(n,t,e,i){let s=[],r,o,c,f,d;for(r=0,o=t.length;r<o;r++)c=t[r]*i,f=r<o-1?t[r+1]*i:n.length,d=vf(n,c,f,i,!1),d===d.next&&(d.steiner=!0),s.push(Zg(d));for(s.sort(Gg),r=0;r<s.length;r++)e=Wg(s[r],e);return e}function Gg(n,t){return n.x-t.x}function Wg(n,t){let e=kg(n,t);if(!e)return t;let i=bf(e,n);return Pi(i,i.next),Pi(e,e.next)}function kg(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let l=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(l<=r&&l>i&&(i=l,s=e.x<e.next.x?e:e.next,l===r))return s}e=e.next}while(e!==t);if(!s)return null;let c=s,f=s.x,d=s.y,a=1/0,u;e=s;do r>=e.x&&e.x>=f&&r!==e.x&&is(o<d?r:i,o,f,d,o<d?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Ks(e,n)&&(u<a||u===a&&(e.x>s.x||e.x===s.x&&Xg(s,e)))&&(s=e,a=u)),e=e.next;while(e!==c);return s}function Xg(n,t){return Me(n.prev,n,t.prev)<0&&Me(t.next,n,n.next)<0}function qg(n,t,e,i){let s=n;do s.z===0&&(s.z=Pc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Yg(s)}function Yg(n){let t,e,i,s,r,o,c,f,d=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,c=0,t=0;t<d&&(c++,i=i.nextZ,!!i);t++);for(f=d;c>0||f>0&&i;)c!==0&&(f===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,c--):(s=i,i=i.nextZ,f--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,d*=2}while(o>1);return n}function Pc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Zg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function is(n,t,e,i,s,r,o,c){return(s-o)*(t-c)>=(n-o)*(r-c)&&(n-o)*(i-c)>=(e-o)*(t-c)&&(e-o)*(r-c)>=(s-o)*(i-c)}function Jg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!$g(n,t)&&(Ks(n,t)&&Ks(t,n)&&Kg(n,t)&&(Me(n.prev,n,t.prev)||Me(n,t.prev,t))||wa(n,t)&&Me(n.prev,n,n.next)>0&&Me(t.prev,t,t.next)>0)}function Me(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function wa(n,t){return n.x===t.x&&n.y===t.y}function yf(n,t,e,i){let s=zr(Me(n,t,e)),r=zr(Me(n,t,i)),o=zr(Me(e,i,n)),c=zr(Me(e,i,t));return!!(s!==r&&o!==c||s===0&&Br(n,e,t)||r===0&&Br(n,i,t)||o===0&&Br(e,n,i)||c===0&&Br(e,t,i))}function Br(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function zr(n){return n>0?1:n<0?-1:0}function $g(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&yf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ks(n,t){return Me(n.prev,n,n.next)<0?Me(n,t,n.next)>=0&&Me(n,n.prev,t)>=0:Me(n,t,n.prev)<0||Me(n,n.next,t)<0}function Kg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function bf(n,t){let e=new Lc(n.i,n.x,n.y),i=new Lc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Gh(n,t,e,i){let s=new Lc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function js(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Gs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Wh(t),kh(i,t);let o=t.length;e.forEach(Wh);for(let f=0;f<e.length;f++)s.push(o),o+=e[f].length,kh(i,e[f]);let c=Fg.triangulate(i,s);for(let f=0;f<c.length;f+=3)r.push(c.slice(f,f+3));return r}};function Wh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function kh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ae=class n extends Ie{constructor(t=new Ee([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let c=0,f=t.length;c<f;c++){let d=t[c];o(d)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function o(c){let f=[],d=e.curveSegments!==void 0?e.curveSegments:12,a=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,l=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Qg,v,_=!1,I,C,M,A;m&&(v=m.getSpacedPoints(a),_=!0,l=!1,I=m.computeFrenetFrames(a,!1),C=new F,M=new F,A=new F),l||(g=0,h=0,p=0,x=0);let S=c.extractPoints(d),b=S.shape,w=S.holes;if(!Gs.isClockWise(b)){b=b.reverse();for(let st=0,ft=w.length;st<ft;st++){let U=w[st];Gs.isClockWise(U)&&(w[st]=U.reverse())}}let L=Gs.triangulateShape(b,w),D=b;for(let st=0,ft=w.length;st<ft;st++){let U=w[st];b=b.concat(U)}function W(st,ft,U){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(ft,U)}let B=b.length,$=L.length;function N(st,ft,U){let Ft,lt,Et,pt=st.x-ft.x,Vt=st.y-ft.y,St=U.x-st.x,P=U.y-st.y,T=pt*pt+Vt*Vt,k=pt*P-Vt*St;if(Math.abs(k)>Number.EPSILON){let et=Math.sqrt(T),ot=Math.sqrt(St*St+P*P),nt=ft.x-Vt/et,Pt=ft.y+pt/et,gt=U.x-P/ot,wt=U.y+St/ot,te=((gt-nt)*P-(wt-Pt)*St)/(pt*P-Vt*St);Ft=nt+pt*te-st.x,lt=Pt+Vt*te-st.y;let ht=Ft*Ft+lt*lt;if(ht<=2)return new dt(Ft,lt);Et=Math.sqrt(ht/2)}else{let et=!1;pt>Number.EPSILON?St>Number.EPSILON&&(et=!0):pt<-Number.EPSILON?St<-Number.EPSILON&&(et=!0):Math.sign(Vt)===Math.sign(P)&&(et=!0),et?(Ft=-Vt,lt=pt,Et=Math.sqrt(T)):(Ft=pt,lt=Vt,Et=Math.sqrt(T/2))}return new dt(Ft/Et,lt/Et)}let Y=[];for(let st=0,ft=D.length,U=ft-1,Ft=st+1;st<ft;st++,U++,Ft++)U===ft&&(U=0),Ft===ft&&(Ft=0),Y[st]=N(D[st],D[U],D[Ft]);let K=[],at,xt=Y.concat();for(let st=0,ft=w.length;st<ft;st++){let U=w[st];at=[];for(let Ft=0,lt=U.length,Et=lt-1,pt=Ft+1;Ft<lt;Ft++,Et++,pt++)Et===lt&&(Et=0),pt===lt&&(pt=0),at[Ft]=N(U[Ft],U[Et],U[pt]);K.push(at),xt=xt.concat(at)}for(let st=0;st<g;st++){let ft=st/g,U=h*Math.cos(ft*Math.PI/2),Ft=p*Math.sin(ft*Math.PI/2)+x;for(let lt=0,Et=D.length;lt<Et;lt++){let pt=W(D[lt],Y[lt],Ft);it(pt.x,pt.y,-U)}for(let lt=0,Et=w.length;lt<Et;lt++){let pt=w[lt];at=K[lt];for(let Vt=0,St=pt.length;Vt<St;Vt++){let P=W(pt[Vt],at[Vt],Ft);it(P.x,P.y,-U)}}}let Rt=p+x;for(let st=0;st<B;st++){let ft=l?W(b[st],xt[st],Rt):b[st];_?(M.copy(I.normals[0]).multiplyScalar(ft.x),C.copy(I.binormals[0]).multiplyScalar(ft.y),A.copy(v[0]).add(M).add(C),it(A.x,A.y,A.z)):it(ft.x,ft.y,0)}for(let st=1;st<=a;st++)for(let ft=0;ft<B;ft++){let U=l?W(b[ft],xt[ft],Rt):b[ft];_?(M.copy(I.normals[st]).multiplyScalar(U.x),C.copy(I.binormals[st]).multiplyScalar(U.y),A.copy(v[st]).add(M).add(C),it(A.x,A.y,A.z)):it(U.x,U.y,u/a*st)}for(let st=g-1;st>=0;st--){let ft=st/g,U=h*Math.cos(ft*Math.PI/2),Ft=p*Math.sin(ft*Math.PI/2)+x;for(let lt=0,Et=D.length;lt<Et;lt++){let pt=W(D[lt],Y[lt],Ft);it(pt.x,pt.y,u+U)}for(let lt=0,Et=w.length;lt<Et;lt++){let pt=w[lt];at=K[lt];for(let Vt=0,St=pt.length;Vt<St;Vt++){let P=W(pt[Vt],at[Vt],Ft);_?it(P.x,P.y+v[a-1].y,v[a-1].x+U):it(P.x,P.y,u+U)}}}j(),V();function j(){let st=s.length/3;if(l){let ft=0,U=B*ft;for(let Ft=0;Ft<$;Ft++){let lt=L[Ft];ct(lt[2]+U,lt[1]+U,lt[0]+U)}ft=a+g*2,U=B*ft;for(let Ft=0;Ft<$;Ft++){let lt=L[Ft];ct(lt[0]+U,lt[1]+U,lt[2]+U)}}else{for(let ft=0;ft<$;ft++){let U=L[ft];ct(U[2],U[1],U[0])}for(let ft=0;ft<$;ft++){let U=L[ft];ct(U[0]+B*a,U[1]+B*a,U[2]+B*a)}}i.addGroup(st,s.length/3-st,0)}function V(){let st=s.length/3,ft=0;tt(D,ft),ft+=D.length;for(let U=0,Ft=w.length;U<Ft;U++){let lt=w[U];tt(lt,ft),ft+=lt.length}i.addGroup(st,s.length/3-st,1)}function tt(st,ft){let U=st.length;for(;--U>=0;){let Ft=U,lt=U-1;lt<0&&(lt=st.length-1);for(let Et=0,pt=a+g*2;Et<pt;Et++){let Vt=B*Et,St=B*(Et+1),P=ft+Ft+Vt,T=ft+lt+Vt,k=ft+lt+St,et=ft+Ft+St;It(P,T,k,et)}}}function it(st,ft,U){f.push(st),f.push(ft),f.push(U)}function ct(st,ft,U){Lt(st),Lt(ft),Lt(U);let Ft=s.length/3,lt=y.generateTopUV(i,s,Ft-3,Ft-2,Ft-1);ne(lt[0]),ne(lt[1]),ne(lt[2])}function It(st,ft,U,Ft){Lt(st),Lt(ft),Lt(Ft),Lt(ft),Lt(U),Lt(Ft);let lt=s.length/3,Et=y.generateSideWallUV(i,s,lt-6,lt-3,lt-2,lt-1);ne(Et[0]),ne(Et[1]),ne(Et[3]),ne(Et[1]),ne(Et[2]),ne(Et[3])}function Lt(st){s.push(f[st*3+0]),s.push(f[st*3+1]),s.push(f[st*3+2])}function ne(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return t1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let c=e[t.shapes[r]];i.push(c)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ma[s.type]().fromJSON(s)),new n(i,t.options)}},Qg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],c=t[i*3],f=t[i*3+1],d=t[s*3],a=t[s*3+1];return[new dt(r,o),new dt(c,f),new dt(d,a)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],c=t[e*3+1],f=t[e*3+2],d=t[i*3],a=t[i*3+1],u=t[i*3+2],l=t[s*3],h=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(c-a)<Math.abs(o-d)?[new dt(o,1-f),new dt(d,1-u),new dt(l,1-p),new dt(x,1-m)]:[new dt(c,1-f),new dt(a,1-u),new dt(h,1-p),new dt(g,1-m)]}};function t1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Yt=class n extends Ie{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let f=Math.min(o+c,Math.PI),d=0,a=[],u=new F,l=new F,h=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],v=m/i,_=0;m===0&&o===0?_=.5/e:m===i&&f===Math.PI&&(_=-.5/e);for(let I=0;I<=e;I++){let C=I/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+v*c),u.y=t*Math.cos(o+v*c),u.z=t*Math.sin(s+C*r)*Math.sin(o+v*c),p.push(u.x,u.y,u.z),l.copy(u).normalize(),x.push(l.x,l.y,l.z),g.push(C+_,1-v),y.push(d++)}a.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let v=a[m][y+1],_=a[m][y],I=a[m+1][y],C=a[m+1][y+1];(m!==0||o>0)&&h.push(v,_,C),(m!==i-1||f<Math.PI)&&h.push(_,I,C)}this.setIndex(h),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var rn=class n extends Ie{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],c=[],f=[],d=[],a=new F,u=new F,l=new F;for(let h=0;h<=i;h++)for(let p=0;p<=s;p++){let x=p/s*r,g=h/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),a.x=t*Math.cos(x),a.y=t*Math.sin(x),l.subVectors(u,a).normalize(),f.push(l.x,l.y,l.z),d.push(p/s),d.push(h/i)}for(let h=1;h<=i;h++)for(let p=1;p<=s;p++){let x=(s+1)*h+p-1,g=(s+1)*(h-1)+p-1,m=(s+1)*(h-1)+p,y=(s+1)*h+p;o.push(x,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ga=class n extends Ie{constructor(t=new da(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new F,f=new F,d=new dt,a=new F,u=[],l=[],h=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(h,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),y(),m()}function g(v){a=t.getPointAt(v/e,a);let _=o.normals[v],I=o.binormals[v];for(let C=0;C<=s;C++){let M=C/s*Math.PI*2,A=Math.sin(M),S=-Math.cos(M);f.x=S*_.x+A*I.x,f.y=S*_.y+A*I.y,f.z=S*_.z+A*I.z,f.normalize(),l.push(f.x,f.y,f.z),c.x=a.x+i*f.x,c.y=a.y+i*f.y,c.z=a.z+i*f.z,u.push(c.x,c.y,c.z)}}function m(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let I=(s+1)*(v-1)+(_-1),C=(s+1)*v+(_-1),M=(s+1)*v+_,A=(s+1)*(v-1)+_;p.push(I,C,A),p.push(C,M,A)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)d.x=v/e,d.y=_/s,h.push(d.x,d.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ma[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Li=class extends $n{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lf,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Vr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function e1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var gs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let c=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let c=e[1];t<c&&(i=2,r=c);for(let f=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===f)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let c=i+o>>>1;t<e[c]?o=c:i=c+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dc=class extends gs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zl,endingEnd:zl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,c=s[r],f=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case Vl:r=t,c=2*e-i;break;case Hl:r=s.length-2,c=e+s[r]-s[r+1];break;default:r=t,c=i}if(f===void 0)switch(this.getSettings_().endingEnd){case Vl:o=t,f=2*i-e;break;case Hl:o=1,f=i+s[1]-s[0];break;default:o=t-1,f=e}let d=(i-e)*.5,a=this.valueSize;this._weightPrev=d/(e-c),this._weightNext=d/(f-i),this._offsetPrev=r*a,this._offsetNext=o*a}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,f=t*c,d=f-c,a=this._offsetPrev,u=this._offsetNext,l=this._weightPrev,h=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-l*g+2*l*x-l*p,y=(1+l)*g+(-1.5-2*l)*x+(-.5+l)*p+1,v=(-1-h)*g+(1.5+h)*x+.5*p,_=h*g-h*x;for(let I=0;I!==c;++I)r[I]=m*o[a+I]+y*o[d+I]+v*o[f+I]+_*o[u+I];return r}},Uc=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,f=t*c,d=f-c,a=(i-e)/(s-e),u=1-a;for(let l=0;l!==c;++l)r[l]=o[d+l]*u+o[f+l]*a;return r}},Nc=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vr(e,this.TimeBufferType),this.values=Vr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Vr(t.times,Array),values:Vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qr:e=this.InterpolantFactoryMethodDiscrete;break;case ac:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return ac;case this.InterpolantFactoryMethodSmooth:return Va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let c=0;c!==r;c++){let f=i[c];if(typeof f=="number"&&isNaN(f)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,f),t=!1;break}if(o!==null&&o>f){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,f,o),t=!1;break}o=f}if(s!==void 0&&e1(s))for(let c=0,f=s.length;c!==f;++c){let d=s[c];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,d),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Va,r=t.length-1,o=1;for(let c=1;c<r;++c){let f=!1,d=t[c],a=t[c+1];if(d!==a&&(c!==1||d!==t[0]))if(s)f=!0;else{let u=c*i,l=u-i,h=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[l+p]||x!==e[h+p]){f=!0;break}}}if(f){if(c!==o){t[o]=t[c];let u=c*i,l=o*i;for(let h=0;h!==i;++h)e[l+h]=e[u+h]}++o}}if(r>0){t[o]=t[r];for(let c=r*i,f=o*i,d=0;d!==i;++d)e[f+d]=e[c+d];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=ac;var Di=class extends Sn{constructor(t,e,i){super(t,e,i)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=qr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends Sn{};Fc.prototype.ValueTypeName="color";var Oc=class extends Sn{};Oc.prototype.ValueTypeName="number";var Bc=class extends gs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,f=(i-e)/(s-e),d=t*c;for(let a=d+c;d!==a;d+=4)ui.slerpFlat(r,0,o,d-c,o,d,f);return r}},xa=class extends Sn{InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Sn{constructor(t,e,i){super(t,e,i)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=qr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Sn{};zc.prototype.ValueTypeName="vector";var Vc=class{constructor(t,e,i){let s=this,r=!1,o=0,c=0,f,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(a){c++,r===!1&&s.onStart!==void 0&&s.onStart(a,o,c),r=!0},this.itemEnd=function(a){o++,s.onProgress!==void 0&&s.onProgress(a,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(a){s.onError!==void 0&&s.onError(a)},this.resolveURL=function(a){return f?f(a):a},this.setURLModifier=function(a){return f=a,this},this.addHandler=function(a,u){return d.push(a,u),this},this.removeHandler=function(a){let u=d.indexOf(a);return u!==-1&&d.splice(u,2),this},this.getHandler=function(a){for(let u=0,l=d.length;u<l;u+=2){let h=d[u],p=d[u+1];if(h.global&&(h.lastIndex=0),h.test(a))return p}return null}}},n1=new Vc,Hc=class{constructor(t){this.manager=t!==void 0?t:n1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=class extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},va=class extends _a{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},yo=new pe,Xh=new F,qh=new F,Gc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Xh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xh),qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qh),e.updateMatrixWorld(),yo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Wc=class extends Gc{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ya=class extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Wc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var nl="\\[\\]\\.:\\/",i1=new RegExp("["+nl+"]","g"),il="[^"+nl+"]",s1="[^"+nl.replace("\\.","")+"]",r1=/((?:WC+[\/:])*)/.source.replace("WC",il),a1=/(WCOD+)?/.source.replace("WCOD",s1),o1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",il),c1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",il),l1=new RegExp("^"+r1+a1+o1+c1+"$"),h1=["material","materials","bones","map"],kc=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i1,"")}static parseTrackName(t){let e=l1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);h1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===e||c.uuid===e)return c;let f=i(c.children);if(f)return f}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let d=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let a=0;a<t.length;a++)if(t[a].name===d){d=a;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(d!==void 0){if(t[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let o=t[s];if(o===void 0){let d=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?c=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}f=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(f=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=kc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lx=new Float32Array(1);var Yh=new pe,xs=class{constructor(t,e,i=0,s=1/0){this.ray=new ds(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yh),this}intersectObject(t,e=!0,i=[]){return Xc(t,this,i,e),i.sort(Zh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Xc(t[s],this,i,e);return i.sort(Zh),i}};function Zh(n,t){return n.distance-t.distance}function Xc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,c=r.length;o<c;o++)Xc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Mf(n,t,e){let i=a=>{let u=a.g,l=Object.assign({},a);return l.cone=(h,p,x,g,m,y,v,_)=>{let I=n(new Ge(h,p,v||24),t(x,_),g,(m||0)+p/2,y);return u.add(I),I},l.dome=(h,p,x,g,m,y,v)=>{let _=n(new Yt(h,28,14,0,Math.PI*2,0,Math.PI/2),t(p,Object.assign({side:be},v)),x,g,m);return _.scale.y=y||1,u.add(_),_},l.onion=(h,p,x,g,m,y)=>{let v=n(new Yt(h,24,18),t(p,y),x,g+h*.8,m);v.scale.y=1.12,u.add(v),l.cone(h*.42,h*1.1,p,x,g+h*1.62,m,16,y)},l.gab=(h,p,x,g,m,y,v,_,I,C)=>{let M=new Tt;M.position.set(v,_||0,I),M.rotation.y=C||0,u.add(M),M.add(n(new Bt(h,p,x),t(m),0,p/2,0));let A=new Ee;A.moveTo(-h/2-.04,0),A.lineTo(0,g),A.lineTo(h/2+.04,0),A.closePath(),M.add(n(new Ae(A,{depth:x+.04,bevelEnabled:!1}),t(y),0,p,-x/2-.02));let S=Math.max(1,Math.round(h/.3)),b=Math.max(1,Math.floor(p/.36));for(let w=0;w<S;w++)for(let E=0;E<b;E++)M.add(n(new Bt(.1,.15,.02),t(3885658,{roughness:.3}),(w-(S-1)/2)*(h/S),.24+E*.34,x/2+.01));return M},l.tow=(h,p,x,g,m,y,v,_,I)=>{l.cy(h,h*1.04,p,x,y,_||0,v,I||20),l.cone(h*1.22,m,g,y,(_||0)+p,v,I||20)},l.cols=(h,p,x,g,m,y,v,_)=>{for(let I=0;I<h;I++)l.cy(g*.86,g,x,m,(_||0)-p/2+p*I/(h-1),y,v,14)},l.ped=(h,p,x,g,m,y,v)=>{let _=new Ee;_.moveTo(-h/2,0),_.lineTo(0,p),_.lineTo(h/2,0),_.closePath(),u.add(n(new Ae(_,{depth:x,bevelEnabled:!1}),t(g),m,y,v-x/2))},l.arch=(h,p,x,g,m,y,v,_)=>{let I=new Tt;I.position.set(m,y,v),I.rotation.y=_||0,u.add(I),I.add(n(new Bt(h,p-h/2,x),t(g),0,(p-h/2)/2,0));let C=n(new Wt(h/2,h/2,x,24),t(g),0,p-h/2,0);C.rotation.x=Math.PI/2,I.add(C)},l.mt=(h,p,x,g,m,y,v)=>{let _=new Wt(.03,x,g,v||8,3),I=_.attributes.position;for(let C=0;C<I.count;C++)if(I.getY(C)<g/2-.05){let M=1+.12*Math.sin(Math.round(Math.atan2(I.getZ(C),I.getX(C))*100)/100*3+Math.PI*0+h*4+p+I.getY(C)*3);I.setX(C,I.getX(C)*M),I.setZ(C,I.getZ(C)*M)}if(_.computeVertexNormals(),u.add(n(_,t(m,{flatShading:!0}),h,g/2,p)),y){let C=n(new Wt(.03,x*y,g*y,v||8,1),t(16777215,{flatShading:!0}),h,g*(1-y/2)+.01,p);C.scale.set(1.1,1,1.1),u.add(C)}},l.boat=(h,p,x,g,m)=>{let y=new Tt;y.position.set(h,.06,p),y.scale.setScalar(x),u.add(y);let v=n(new Wt(.16,.09,.9,12,1),t(g));if(v.rotation.z=Math.PI/2,v.scale.set(1,1,1),v.position.y=.08,y.add(v),m){y.add(n(new Wt(.015,.015,.9,8),t(7029795),0,.55,0));let _=new Ee;_.moveTo(.03,.2),_.lineTo(.03,.98),_.lineTo(.42,.25),_.closePath(),y.add(n(new Ae(_,{depth:.015,bevelEnabled:!1}),t(m,{side:be})))}else y.add(n(new Bt(.4,.16,.2),t(16777215),-.05,.24,0));return y},l.gate=(h,p,x,g,m,y,v,_)=>{l.b(h,p,x,g,m,y,v),l.arch(h*.5,p*.72,x+.03,_||3095366,m,y,v)},l.sky=h=>h.forEach((p,x)=>{l.b(p[2]||.42,p[1],p[2]||.42,p[4]||[10273749,15258541,13163492,14268810,12035801][x%5],p[0],0,p[3]||-.8,{roughness:.35,metalness:.15})}),l.row=(h,p,x)=>h.forEach(g=>l.gab(g[1]||.5,g[2]||.9,.55,g[4]||.32,g[3],g[5]||11879724,g[0],0,p,x)),l.cren=(h,p,x,g,m,y)=>{let v=Math.round(Math.hypot(p-h,y||0)/.16);for(let _=0;_<=v;_+=2)l.b(.1,.1,.12,m,h+(p-h)*_/v,x,g+(y||0)*_/v)},l.grove=(h,p)=>h.forEach(x=>l.tree(x[0],x[1],x[2]||.9,p)),l.hut=(h,p,x)=>{l.cy(.3*x,.3*x,.34*x,12157514,h,.2*x,p,16),l.cone(.46*x,.42*x,9071164,h,.54*x,p,16),[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(g=>l.cy(.03,.03,.22*x,7029795,h+g[0]*.2*x,0,p+g[1]*.2*x,8))},l.ele=(h,p,x,g)=>{let m=new Tt;m.position.set(h,0,p),m.scale.setScalar(x),m.rotation.y=g||0,u.add(m);let y=t(9146265),v=n(new Yt(.42,20,14),y,0,.72,0);v.scale.set(1.3,1,.9),m.add(v),m.add(n(new Yt(.27,18,14),y,.62,.92,0)),[[-.32,-.2],[-.32,.2],[.3,-.2],[.3,.2]].forEach(I=>m.add(n(new Wt(.11,.11,.5,12),y,I[0],.25,I[1]))),[-1,1].forEach(I=>{let C=n(new Wt(.24,.24,.03,20),y,.5,.98,I*.25);C.rotation.set(Math.PI/2,0,I*.4),m.add(C)});let _=n(new $e(.06,.5,4,10),y,.9,.62,0);_.rotation.z=.25,m.add(_),[-1,1].forEach(I=>{let C=n(new Ge(.03,.26,8),t(16776168),.84,.72,I*.11);C.rotation.z=-1.9,m.add(C)})},l.minar=(h,p,x,g,m,y)=>{l.cy(h*.8,h,p,x,m,0,y,14),[.45,.7,.92].forEach(v=>l.cy(h*1.35,h*1.35,.05,x,m,p*v,y,14)),l.cone(h,p*.2,g,m,p,y,14)},l},f={metalness:.6,roughness:.25};return{X:i,L:{Austria:["Sch\xF6nbrunn Palace, Vienna",a=>{a.b(3.6,1,.8,15912803,0,0,-.4),a.b(1.1,1.35,1,15912803,0,0,-.35);for(let l=0;l<13;l++)a.b(.12,.3,.03,16777215,-1.62+l*.27,.55,.02),a.b(.12,.22,.03,7035450,-1.62+l*.27,.14,.02);a.cols(5,.86,.8,.05,16777215,.42,.2),a.ped(1.15,.25,.2,16447212,0,1.35,.1),a.b(3.7,.07,.9,16447212,0,1,-.4),a.b(3.3,.18,.6,8030844,0,1.06,-.4);let u=a.water(1.7,2.5,5747923);a.grove([[-2.2,1],[-1.4,1],[1.4,1],[2.2,1]],"pine"),a.b(.5,.02,1.7,15325364,0,.01,.95)}],Belgium:["Grand Place, Brussels",a=>{a.b(2.6,1.05,.7,14930864,0,0,-.7),a.roof(2.7,.55,.8,6253429,0,1.05,-.7,.7);for(let u=0;u<9;u++)a.arch(.2,.42,.03,5917238,-1.14+u*.285,.05,-.34),a.b(.1,.26,.03,5917238,-1.14+u*.285,.62,-.34);a.b(.55,2.3,.55,14930864,.15,0,-.6),a.cy(.2,.27,.7,14930864,.15,2.3,-.6,8),a.cone(.2,1,13351311,.15,3,-.6,8),[-1.3,1.3].forEach(u=>a.tow(.12,1.5,14930864,6253429,.5,u,-.4)),a.row([[-2.1,.5,1.1,14263361,.4,7031339],[-2.55,.42,.95,12741194,.4,7031339],[2.05,.5,1.2,15259824,.4,7031339],[2.52,.42,1,11883324,.4,7031339]],.2),a.b(4.4,.02,1.6,13616043,0,.01,1.1)}],Bulgaria:["Alexander Nevsky Cathedral, Sofia",a=>{let u={metalness:.55,roughness:.28};a.b(2.4,1,1.5,15853263,0,0,-.2),a.b(1.5,1.4,1.1,15853263,0,0,-.2),[-.8,0,.8].forEach(l=>a.arch(.4,.75,.04,8018490,l,0,.57)),a.cy(.55,.55,.45,15853263,0,1.4,-.3,24),a.dome(.6,15119141,0,1.85,-.3,.85,u),a.cy(.02,.02,.4,15119141,0,2.3,-.3,8,u),a.b(.6,2,.5,15853263,0,0,.45),a.dome(.32,15119141,0,2,.45,1,u),[[-.95,.2],[.95,.2],[-.95,-.7],[.95,-.7]].forEach(l=>{a.cy(.28,.28,.3,15853263,l[0],1,l[1],18),a.dome(.32,5216899,l[0],1.3,l[1],.8)}),a.grove([[-2.2,1],[2.2,1],[-2.3,-.6],[2.3,-.6]])}],Croatia:["Dubrovnik old city walls",a=>{a.water(.95,3.19,2068416);let u=15326400;a.b(4.3,.7,.3,u,0,0,.75),a.cren(-2.1,2.1,.7,.86,u),a.tow(.42,1.1,u,u,.01,-2.05,.7),a.tow(.42,1.1,u,u,.01,2.05,.7),a.cy(.5,.55,1.5,u,-.2,0,-1.5,24),a.cren(-.6,.2,1.5,-1.2,u),[[-1.5,0],[-.8,.15],[-.1,0],[.6,.15],[1.3,0],[-1.2,-.7],[.7,-.7],[1.5,-.8]].forEach((l,h)=>a.gab(.55,.75+.12*(h%3),.5,.26,[16447212,15983556,15651758][h%3],13789487,l[0],0,l[1])),a.cy(.17,.17,1.7,u,.25,0,-.3,16),a.dome(.2,9086880,.25,1.7,-.3),a.boat(-1,2,.7,16777215,16777215),a.boat(1.3,1.7,.55,2450411)}],Czechia:["Charles Bridge and Prague Castle",a=>{a.water(.4,2,5939133);for(let u=0;u<7;u++)a.b(.24,.62,.7,13218956,-2.4+u*.8,0,1.2);a.b(5.6,.2,.62,13218956,0,.6,1.2);for(let u=0;u<9;u++)a.b(.07,.26,.07,4937059,-2+u*.5,.8,1.47);a.b(.5,1.7,.6,10850150,-1.5,0,1.2),a.roof(.6,.7,.7,4147797,-1.5,1.7,1.2,.15),a.b(3,.75,.7,15785914,.2,.35,-1.3),a.roof(3.1,.4,.8,11879724,.2,1.1,-1.3,.7),a.b(4.4,.36,1.3,8367707,0,0,-1.3),[-.2,.45].forEach(u=>{a.b(.32,1.7,.32,7301727,u,.6,-1.25),a.cone(.22,1,4151890,u,2.3,-1.25,8)}),a.tow(.14,1.3,7301727,4151890,.6,1.2,-1.3,.5),[[-1.9,-.1],[-1.2,0],[1.4,-.1],[2,-.2]].forEach((u,l)=>a.gab(.5,.6,.45,.28,[15980964,15775904,16447212][l%3],11879724,u[0],0,u[1]))}],Denmark:["Nyhavn, Copenhagen",a=>{a.water(.5,2.4,4034485),[14241594,15774761,3112888,15262416,14252587,4889982,12730682].forEach((u,l)=>a.gab(.6,1.15+.16*(l*2%3),.6,.42,u,8010282,-2.02+l*.67,0,-.4)),a.b(5.2,.16,.7,12563356,0,0,.18),a.boat(-1.2,1.2,1.1,8145441,16447212),a.boat(.4,1.55,1,2051705,15980964),a.boat(1.7,1.15,.8,11879724,16447212),a.grove([[-2.2,-1.4],[0,-1.7],[2.2,-1.4]])}],Estonia:["Tallinn Old Town",a=>{a.b(4.2,.85,.2,14208436,0,0,.7),a.b(4.2,.1,.32,11879724,0,.85,.7),[[-1.9,.7],[-.6,.75],[.75,.75],[2,.7]].forEach(l=>a.tow(.36,1.35,14208436,11879724,.75,l[0],l[1])),[[-1.2,-.3],[-.4,-.4],[1.3,-.4]].forEach((l,h)=>a.gab(.6,1,.6,.5,[15980964,12374980,15317408][h],11879724,l[0],0,l[1])),a.b(.42,2,.42,16447212,.45,0,-.8),a.cone(.32,1.6,5204574,.45,2,-.8,8),a.b(.8,1,1.1,16447212,.45,0,-1.4),a.grove([[-2.2,1.5],[2.2,1.5],[0,1.7],[-2.3,-.9]],"pine")}],Finland:["Helsinki Cathedral",a=>{for(let u=0;u<7;u++)a.b(3.8-u*.12,.1,1.9-u*.2,14276043,0,u*.1,.55-u*.1);a.b(1.7,1,1.7,16777215,0,.7,-.6),a.cols(6,1.1,.9,.06,16777215,.72,.42),a.ped(1.35,.32,.35,16777215,0,1.64,.3),a.b(1.35,.06,.4,16777215,0,1.6,.3),a.cy(.5,.5,.55,16777215,0,1.7,-.6,24);for(let u=0;u<10;u++)a.cy(.035,.035,.5,16777215,Math.cos(u*.628)*.52,1.72,-.6+Math.sin(u*.628)*.52,8);a.dome(.56,4165498,0,2.25,-.6,1),a.sp(.07,15119141,0,2.88,-.6,f),[[-.72,.1],[.72,.1],[-.72,-1.3],[.72,-1.3]].forEach(u=>{a.cy(.16,.16,.35,16777215,u[0],1.7,u[1],14),a.dome(.19,4165498,u[0],2.05,u[1])}),a.grove([[-2.3,1.2],[2.3,1.2],[-2.4,-.4],[2.4,-.4]],"pine")}],Germany:["Brandenburg Gate, Berlin",a=>{a.b(3.3,.12,1,14271898,0,0,0);for(let h=0;h<6;h++)[-.3,.3].forEach(p=>a.cy(.1,.12,1.5,14271898,-1.35+h*.54,.12,p,18)),a.b(.09,1.5,.5,14271898,-1.35+h*.54,.12,0);a.b(3.1,.32,.95,14271898,0,1.62,0),a.b(3.2,.08,1.05,14271898,0,1.94,0),a.b(1.5,.36,.7,14271898,0,2.02,0),a.b(.5,.14,.4,14271898,0,2.38,0);let l=5017464;[-.24,-.08,.08,.24].forEach(h=>{a.b(.08,.16,.26,l,h,2.62,.14),a.b(.06,.14,.08,l,h,2.74,.27)}),a.cy(.05,.09,.36,l,0,2.52,-.12,10),a.sp(.06,l,0,2.95,-.12),a.cy(.012,.012,.5,l,.1,2.62,-.12,6),[-1,1].forEach(h=>{a.b(.75,1,.9,14271898,h*2.05,0,.2),a.ped(.85,.26,1,14271898,h*2.05,1,.2),a.cols(3,.55,.95,.05,14271898,0,.7,h*2.05)}),a.b(1.3,.02,5,13616043,0,.01,0),a.grove([[-2,1.9],[2,1.9],[-1.6,-1.7],[1.6,-1.7]])}],Greece:["Parthenon, Athens",a=>{a.mt(0,0,3,.55,13218956,0,14),[0,1,2].forEach(x=>a.b(3.1-x*.12,.1,1.9-x*.12,15787728,0,.42+x*.1,0));for(let x=0;x<8;x++)[-.72,.72].forEach(g=>a.cy(.1,.12,1.1,15787728,-1.3+x*.371,.72,g,16));[-.36,0,.36].forEach(x=>[-1.3,1.3].forEach(g=>a.cy(.1,.12,1.1,15787728,g,.72,x,16))),a.b(2.1,1,.9,14471090,0,.72,0),a.b(2.9,.26,1.75,15787728,0,1.82,0);let l=new Tt;a.g.add(l);let h=new Ee;h.moveTo(-.92,0),h.lineTo(0,.42),h.lineTo(.92,0),h.closePath();let p=n(new Ae(h,{depth:2.95,bevelEnabled:!1}),t(15129277),-1.47,2.08,0);p.rotation.y=Math.PI/2,a.g.add(p),[[-2.2,1.5],[2.2,1.5],[-2.4,.2],[2.4,-.4]].forEach(x=>a.cone(.16,1.1,4160842,x[0],0,x[1],12))}],Hungary:["Parliament, Budapest",a=>{a.water(.75,3.19,5939133),a.b(4.2,.85,.8,15787211,0,0,-.3),a.roof(4.3,.4,.9,10242610,0,.85,-.3,.75);for(let h=0;h<15;h++)a.arch(.16,.42,.03,8021319,-1.96+h*.28,.05,.11),a.cone(.045,.34,15787211,-1.96+h*.28,.85,.1,6);a.cy(.5,.55,1.35,15787211,0,0,-.2,16),a.dome(.52,10242610,0,1.35,-.2,1.25),a.cone(.09,.85,15787211,0,1.95,-.2,8),[-.75,.75].forEach(h=>{a.b(.28,1.6,.28,15787211,h,0,.05),a.cone(.2,.85,10242610,h,1.6,.05,8)}),[-1.95,1.95].forEach(h=>{a.b(.3,1.25,.3,15787211,h,0,.05),a.cone(.21,.6,10242610,h,1.25,.05,8)}),a.boat(-.9,1.7,.9,16777215),a.boat(1.2,2.1,.7,2450411),a.grove([[-2,-1.6],[0,-1.8],[2,-1.6]])}],Iceland:["Volcano and waterfall",a=>{a.g.add(n(new Wt(.42,1.5,1.9,20,1),t(4868690,{flatShading:!0}),-1,.95,-1)),a.cy(.36,.36,.05,16738842,-1,1.89,-1,20,{emissive:16734736,emissiveIntensity:1.3}),[[-.55,-.35],[-1.2,-.2]].forEach(u=>a.bar([-1+(u[0]+1)*.5,1.88,-.62],[u[0],.55,u[1]+.05],.09,16738842)),[[-1,2.3,.32],[-.8,2.7,.4],[-1.1,3.1,.46]].forEach(u=>a.sp(u[2],12106948,u[0],u[1],-1)),a.b(2,1.6,1.3,5991244,1.4,0,-.9),a.b(2,.08,1.3,8827738,1.4,1.6,-.9),a.b(.7,1.6,.08,14283259,1.4,.02,-.23,{roughness:.2}),[-.2,.05,.25].forEach(u=>a.sp(.17,16777215,1.4+u,.08,-.1)),a.water(0,1.5,5220809),a.row([[-1.7,.42,.42,13777712,.28,3358797],[-1.1,.42,.42,15774761,.28,3358797]],1.9)}],Latvia:["Riga Old Town",a=>{a.row([[-2.05,.55,1.2,15780231,.5],[-1.42,.6,1.35,12604991,.75],[-.76,.6,1.3,11881014,.7],[1.35,.6,1.3,10207145,.55],[2,.55,1.1,15317408,.5]],.1),a.b(.62,1.9,.62,11031868,.35,0,-.3),a.b(.5,.4,.5,11031868,.35,1.9,-.3),a.onion(.24,4876896,.35,2.25,-.3),a.cone(.12,1.1,4876896,.35,2.95,-.3,8),a.b(.9,1.1,1.3,11031868,.35,0,-1.1),a.b(4.6,.03,1.9,13616043,0,.01,1.2),a.cy(.1,.14,.5,12169892,-.3,0,1.3,12),a.cy(.05,.08,.6,6253429,-.3,.5,1.3,10),a.grove([[-2,2],[2,2],[1.2,1.8]])}],Liechtenstein:["Vaduz Castle",a=>{a.mt(.9,-1.6,1.5,3,7439258,.36),a.mt(-1.3,-1.7,1.6,2.5,7439258,.3),a.mt(0,.1,2.2,1,7314005,0,14);let u=15129798;a.b(1.5,.8,.8,u,.1,.75,0),a.roof(1.6,.35,.9,8014386,.1,1.55,0,.6),a.cy(.42,.46,1.35,u,-.85,.55,.1,20),a.cone(.52,.5,8014386,-.85,1.9,.1,20),a.b(.55,1.35,.55,u,.95,.7,-.1),a.roof(.66,.4,.66,8014386,.95,2.05,-.1,.1),a.grove([[-2,1.2],[-1.4,1.7],[1.5,1.6],[2.1,1],[.2,1.9]],"pine")}],Lithuania:["Trakai Island Castle",a=>{a.water(-3.1,3.1,4035517),a.cy(2,2.15,.16,8370270,0,0,0,36);let u=12603962;[[-1.2,.9],[1.2,.9],[1.2,-.9],[-1.2,-.9]].forEach(l=>{a.tow(.34,1.15,u,13789487,.6,l[0],l[1],.15)}),a.b(2.2,.6,.16,u,0,.15,.9),a.b(2.2,.6,.16,u,0,.15,-.9),[-1.2,1.2].forEach(l=>a.b(.16,.6,1.6,u,l,.15,0)),a.cren(-.85,.85,.75,.9,u),a.b(1.1,1.35,.8,u,0,.15,-.25),a.roof(1.2,.6,.9,13789487,0,1.5,-.25,.35),a.b(.42,2.1,.42,u,0,.15,.2),a.cone(.34,.75,13789487,0,2.25,.2,4),a.b(.3,.08,1.6,10119738,0,.12,2.2),a.boat(-1.6,1.9,.65,16777215,16777215),a.boat(1.9,1.7,.5,8145441)}],Luxembourg:["Adolphe Bridge",a=>{a.water(-.5,.9,5939133),a.b(1.4,1.35,3,8362586,-2.1,0,0),a.b(1.4,1.35,3,8362586,2.1,0,0);let u=14733480,l=n(new rn(1.05,.13,10,40,Math.PI),t(u),0,.25,.35);l.scale.z=2,a.g.add(l);let h=n(new rn(1.05,.13,10,40,Math.PI),t(u),0,.25,-.35);h.scale.z=2,a.g.add(h);for(let p=0;p<9;p++){let x=-1.2+p*.3,g=.25+Math.sqrt(Math.max(0,1.12*1.12-x*x));g<1.4&&a.b(.09,1.42-g,.85,u,x,g,0)}a.b(4.6,.14,1,u,0,1.42,0),a.b(4.6,.1,.05,u,0,1.56,.48),a.b(4.6,.1,.05,u,0,1.56,-.48),a.b(.7,.9,.6,16447212,-2.1,1.35,-.9),a.tow(.16,1.5,16447212,4938342,.8,-1.6,-1,1.35),a.gab(.6,.7,.6,.35,15784368,4938342,2.1,1.35,-.9),a.g.position.y=0}],Malta:["Valletta harbour",a=>{a.water(.7,3.19,1806274),a.b(4.4,.7,1.4,15257494,0,0,-.1),a.cren(-2.1,2.1,.7,.55,15257494),[[-1.9,.9],[-1.3,1.2],[-.65,.95],[.75,1.2],[1.4,.9],[2,1.1]].forEach((l,h)=>{a.b(.55,l[1],.6,[15257494,15785136,14663809][h%3],l[0],.7,-.2),a.b(.1,.22,.06,[3116906,2450411,11879724][h%3],l[0],1.1,.12)}),a.cy(.42,.45,1.35,15257494,.05,.7,-.4,24),a.dome(.5,14268535,.05,2.05,-.4,1.15),a.cy(.07,.09,.3,15257494,.05,2.6,-.4,10),a.b(.24,1.7,.24,15257494,-.55,.7,-.6),a.cone(.18,.8,15257494,-.55,2.4,-.6,8),[[-1.3,1.6,2450411],[.2,1.9,15774761],[1.5,1.5,13777712]].forEach(l=>a.boat(l[0],l[1],.75,l[2]))}],Netherlands:["Windmills and tulips",a=>{let u=(l,h,p)=>{a.cy(.36*p,.6*p,1.5*p,9067066,l,0,h,8),a.b(1.15*p,.08*p,1.15*p,15262416,l,.62*p,h),a.cone(.44*p,.42*p,4147797,l,1.5*p,h,8);let x=new Tt;x.position.set(l,1.5*p,h+.52*p),x.rotation.z=.5;for(let g=0;g<4;g++){let m=new Tt;m.rotation.z=g*Math.PI/2,m.add(n(new Bt(.05*p,1.25*p,.04),t(5978658),0,.62*p,0)),m.add(n(new Bt(.24*p,.95*p,.02),t(16777215),.13*p,.74*p,0)),x.add(m)}a.g.add(x),(a.g.userData.spin=a.g.userData.spin||[]).push(x)};u(-1,-.7,1.35),u(1.5,-1.2,1),a.water(.15,.55,6271184),[14753096,16096779,15485081,16777215,9133302].forEach((l,h)=>{for(let p=0;p<22;p++){let x=-2.2+p*.21,g=.85+h*.36;x*x+g*g<8.6&&(a.cy(.012,.012,.14,3116862,x,0,g,5),a.sp(.06,l,x,.18,g))}}),a.row([[.35,.5,.7,12604991,.5]],-.3)}],Norway:["Fjord and red cabins",a=>{a.water(-3.1,3.1,2850726),a.mt(-2,-1,1.3,2.9,6255491,.36),a.mt(-1.7,.9,1,1.8,5995093,.2),a.mt(2,-1,1.35,3.2,6255491,.38),a.mt(.1,-2.3,1,2.2,7439258,.4),a.b(1.7,.14,1.5,8370270,1.65,0,1.15),[[1.2,1.5],[1.9,1.3],[1.5,.75]].forEach((l,h)=>a.gab(.48,.42,.5,.28,h===1?15774761:12726058,3358797,l[0],.14,l[1]));let u=a.boat(-.1,.5,1.2,16777215);a.boat(-.6,1.8,.6,8145441,16447212),a.grove([[2.4,.6,.6],[1.05,1,.5]],"pine")}],Poland:["Palace of Culture, Warsaw",a=>{a.b(3.2,.7,1.4,14272416,0,0,-.2),a.b(1.7,1,1.1,14272416,0,0,-.2),[[.95,1.5],[.78,.5],[.6,.35],[.42,.25]].reduce((l,h)=>(a.b(h[0],h[1],h[0],14272416,0,l,-.2),[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(p=>a.cone(.06,.22,14272416,p[0]*h[0]*.45,l+h[1],-.2+p[1]*h[0]*.45,6)),l+h[1]),1),a.cy(.13,.16,.2,16776692,0,3.4,-.2,16),a.cone(.09,.95,14272416,0,3.6,-.2,10),[-1.35,1.35].forEach(l=>{a.b(.6,1.05,.8,14272416,l,0,-.1),a.dome(.24,8034956,l,1.05,-.1)});for(let l=0;l<7;l++)for(let h=0;h<4;h++)a.b(.08,.12,.02,5991292,-.32+h*.21,1.15+l*.2,.29);a.cols(6,1.4,.62,.05,16447212,0,.52),a.grove([[-2.1,1],[-1.2,1.5],[1.2,1.5],[2.1,1]])}],Portugal:["Bel\xE9m Tower, Lisbon",a=>{a.water(-1.2,3.19,3840708),a.b(1.7,.75,2.1,15655880,.1,0,.7),a.cren(-.7,.9,.75,1.7,15655880),[[-.7,1.7],[.9,1.7],[-.7,-.2],[.9,-.2]].forEach(l=>{a.cy(.16,.13,.5,15655880,l[0],.6,l[1],14),a.dome(.18,15655880,l[0],1.1,l[1],1.1)}),a.b(1.1,2.2,1,15655880,.1,0,-.3),a.cren(-.4,.6,2.2,.16,15655880),[[-.4,.15],[.6,.15],[-.4,-.75],[.6,-.75]].forEach(l=>{a.cy(.13,.1,.5,15655880,l[0],2,l[1],12),a.dome(.15,15655880,l[0],2.5,l[1],1.1)}),a.b(.7,.55,.6,15655880,.1,2.2,-.3);for(let l=0;l<4;l++)a.arch(.16,.36,.04,7035450,-.24+l*.23,1.25,.21);a.b(1.2,.07,.18,15655880,.1,1.18,.28),a.b(.35,.08,1.3,10119738,.1,.1,-1.4),a.boat(-1.8,.9,1,8145441,16777215),a.boat(1.9,1.4,.7,16777215,15774761),a.grove([[-1.5,-1.9],[1.5,-1.9]],"palm")}],Romania:["Bran Castle",a=>{a.mt(-1.7,-1.6,1.4,2.2,5205834,0),a.mt(1.8,-1.6,1.3,2,5205834,0),a.mt(0,0,2,1.25,9077618,0,10);let u=15787730;a.b(1.5,1,.8,u,0,.9,0),a.roof(1.6,.5,.9,11554863,0,1.9,0,.5),a.tow(.34,1.5,u,11554863,.9,-.85,.1,.8),a.b(.55,1.7,.55,u,.85,.8,-.1),a.roof(.68,.7,.68,11554863,.85,2.5,-.1,.05),a.tow(.2,1.35,u,11554863,.6,.35,.4,.8),a.cone(.12,.5,11554863,-.25,2.2,.1,8),a.grove([[-2.1,.8],[-1.6,1.5],[-.7,2],[.8,2],[1.7,1.4],[2.2,.6]],"pine")}],Slovakia:["Bratislava Castle",a=>{a.water(1.4,3.19,5939133),a.mt(0,-.3,2.6,.95,8366178,0,14);let u=16777215;a.b(2.1,1.1,1.4,u,0,.75,-.3),a.roof(2.2,.42,1.5,11879724,0,1.85,-.3,.6),[[-1,.35],[1,.35],[-1,-.95],[1,-.95]].forEach(l=>{a.b(.42,1.6,.42,u,l[0],.75,l[1]),a.roof(.52,.36,.52,11879724,l[0],2.35,l[1],.12),a.cone(.05,.22,15119141,l[0],2.68,l[1],8)});for(let l=0;l<7;l++)[0,1].forEach(h=>a.b(.12,.2,.03,5991292,-.68+l*.226,1+h*.4,.41));a.boat(.5,2.1,.9,16777215),a.grove([[-2.3,.7],[2.3,.7],[-1.8,1.2],[1.8,1.2]])}],Slovenia:["Lake Bled",a=>{a.mt(-1.6,-2,1.3,2.6,8229027,.36),a.mt(.4,-2.3,1.2,3,8229027,.38),a.mt(2,-1.8,1.1,2.1,8229027,.3),a.water(-1.3,3.19,3121336),a.cy(1.05,1.2,.22,8370270,.1,0,.6,28),a.gab(.5,.5,.9,.32,16447212,11879724,.25,.22,.6),a.b(.28,1.2,.28,16447212,-.3,.22,.65),a.onion(.15,4872794,-.3,1.4,.65),a.cone(.05,.5,4872794,-.3,1.7,.65,8),a.grove([[-.65,.2,.8],[.85,.2,.8],[.8,1,.7],[-.6,1.15,.7],[.3,-.05,.8]]),a.b(.3,.05,.6,14076854,.1,.2,1.5),a.boat(1.7,1.6,.75,10115626),a.boat(-1.7,1.2,.6,13777712),a.grove([[-2.3,-1.1],[2.4,-.9]],"pine")}],Spain:["Sagrada Fam\xEDlia, Barcelona",a=>{a.b(1.7,1.1,2,13215607,0,0,-.3);let l=(h,p,x,g,m)=>{a.cy(g*.62,g,x*.62,13215607,h,0,p,12),a.cone(g*.62,x*.38,13215607,h,x*.62,p,12),a.sp(g*.32,m,h,x+.02,p);for(let y=0;y<5;y++)a.b(.05,.12,.03,7032624,h,x*.2+y*x*.09,p+g*.92-y*.012)};[[-.75,.55,2.6],[-.28,.65,3],[.28,.65,3],[.75,.55,2.6]].forEach((h,p)=>l(h[0],h[1],h[2],.22,[14753096,15119141,3116906,2450411][p])),[[-.75,-1.1,2.4],[-.28,-1.2,2.7],[.28,-1.2,2.7],[.75,-1.1,2.4]].forEach(h=>l(h[0],h[1],h[2],.2,15119141)),l(0,-.25,3.7,.36,15119141),[-.42,0,.42].forEach((h,p)=>a.arch(p===1?.4:.28,p===1?.9:.65,.05,5980456,h,0,.86)),a.b(2.6,.03,1.6,15325364,0,.01,1.5),a.grove([[-1.9,1],[1.9,1],[-2.2,-.3],[2.2,-.3],[-1.6,1.9],[1.6,1.9]])}],Sweden:["Stockholm City Hall",a=>{a.water(.7,3.19,4034485),a.b(3,1,1.2,11028527,.5,0,-.3),a.roof(3.1,.4,1.3,7314054,.5,1,-.3,.7);for(let l=0;l<9;l++)a.arch(.18,.45,.03,3877410,-.75+l*.31,.02,.31),a.b(.1,.18,.03,3877410,-.75+l*.31,.66,.31);a.b(.72,2.6,.72,11028527,-1.45,0,-.1),a.b(.58,.35,.58,7314054,-1.45,2.6,-.1),[[-.2,-.2],[.2,-.2],[.2,.2],[-.2,.2]].forEach(l=>a.cy(.04,.04,.35,13623512,-1.45+l[0],2.95,-.1+l[1],8)),a.dome(.3,7314054,-1.45,3.3,-.1),[-.12,0,.12].forEach(l=>a.sp(.05,15119141,-1.45+l,3.72,-.1,f)),a.b(4.6,.12,.5,13616043,.1,0,.5),a.boat(-.5,1.6,1,16777215),a.boat(1.4,2,.75,8145441,16447212),a.grove([[-2.3,-1.2],[0,-1.7],[2.2,-1.4]],"pine")}],Ireland:["Cliffs of Moher",a=>{a.water(-.9,3.19,2850726);let u=7301724,l=6270538;[[-2,1.5,1.5,-1.5],[-.9,1.75,1.4,-1.3],[.3,1.55,1.5,-1.4],[1.5,1.85,1.3,-1.2]].forEach((h,p)=>{a.b(1.25,h[1],h[2],p%2?8025188:u,h[0],0,h[3]),a.b(1.27,.1,h[2]+.02,l,h[0],h[1],h[3]),[.35,.7,1.05].forEach(x=>a.b(1.27,.05,h[2]+.03,5722687,h[0],x,h[3]))}),a.cy(.26,.3,.8,9406842,1.5,1.95,-1.2,16),a.cren(1.32,1.68,2.75,-1.02,9406842),a.b(.2,1.1,.2,u,-.2,0,.6),a.b(.14,.8,.14,u,.9,0,.9),[[-1.2,.1],[0,-.2],[1.2,0]].forEach(h=>a.sp(.1,16777215,h[0],.05,h[1])),[[-1.8,1.7],[-1,1.85]].forEach(h=>{a.sp(.11,16777215,h[0],h[1]+.02,-1.2)}),a.boat(-.8,1.8,.7,16777215,16777215)}],Turkey:["Blue Mosque, Istanbul",a=>{a.b(2.3,.8,1.9,14015197,0,0,-.2),a.b(1.7,.5,1.4,14015197,0,.8,-.2),a.cy(.75,.8,.25,14015197,0,1.3,-.2,28),a.dome(.78,8360867,0,1.55,-.2,.75),a.cy(.015,.02,.35,15119141,0,2.12,-.2,8,f),[[0,.55],[0,-.95],[-.8,-.2],[.8,-.2]].forEach(h=>a.dome(.46,8360867,h[0],1.05,h[1],.75)),[[-.95,.65],[.95,.65],[-.95,-1.05],[.95,-1.05]].forEach(h=>a.dome(.22,8360867,h[0],.8,h[1],.9)),[[-1.4,.95],[1.4,.95],[-1.4,-1.3],[1.4,-1.3]].forEach(h=>a.minar(.09,2.7,14015197,8360867,h[0],h[1]));for(let h=0;h<5;h++)a.arch(.24,.5,.04,4938342,-.8+h*.4,.02,.76);a.b(2.6,.03,1.2,14735042,0,.01,1.6),[[-.5,1.8],[.5,1.8]].forEach(h=>a.sp(.16,14753096,h[0],.1,h[1])),a.grove([[-2.2,.3],[2.2,.3],[-1.9,1.7],[1.9,1.7]])}],"Saudi Arabia":["Kingdom Centre, Riyadh",a=>{let u={metalness:.35,roughness:.2},l=new Ee;l.moveTo(-.6,0),l.lineTo(-.5,3.4),l.lineTo(-.32,3.4),l.quadraticCurveTo(-.24,2.3,0,2.25),l.quadraticCurveTo(.24,2.3,.32,3.4),l.lineTo(.5,3.4),l.lineTo(.6,0),l.closePath(),a.g.add(n(new Ae(l,{depth:.4,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05}),t(8366532,u),0,0,-.35)),a.b(.86,.09,.42,15265522,0,3.33,-.15),a.b(2.4,.4,1.1,15260866,0,0,-.1),a.sky([[-1.9,1.3],[-1.35,.8],[1.4,1],[1.95,1.5],[-1.6,.6,.4,.2],[1.7,.5,.4,.3]]),a.b(5,.03,.7,5989488,0,.01,1.2),[-1.4,.3,1.5].forEach((h,p)=>{a.b(.4,.13,.2,[16777215,14753096,15774761][p],h,.05,1.2+(p%2?.15:-.12)),a.b(.22,.1,.18,2042167,h,.18,1.2+(p%2?.15:-.12))}),a.grove([[-2,2,.8],[-1,2.2,.8],[0,2.3,.8],[1,2.2,.8],[2,2,.8]],"palm")}],"South Korea":["Gyeongbokgung Palace, Seoul",a=>{a.mt(-1,-2.1,1.4,2,7309930,0),a.mt(1.1,-2.2,1.5,2.4,7439258,0),a.b(3.2,.24,2,14012096,0,0,0),a.b(2.8,.2,1.6,14012096,0,.24,0),a.b(2.2,.75,1.1,12140591,0,.44,0);for(let u=0;u<7;u++)a.cy(.05,.05,.75,10235682,-1.08+u*.36,.44,.57,10);for(let u=0;u<6;u++)a.b(.26,.5,.03,3116922,-.9+u*.36,.5,.56);a.b(2.7,.1,1.6,3116922,0,1.19,0),a.roof(3.2,.42,2.1,4147797,0,1.27,0,.6),a.b(1.6,.4,.7,12140591,0,1.62,0),a.b(2,.08,1.05,3116922,0,2,0),a.roof(2.45,.5,1.45,4147797,0,2.07,0,.45),a.b(1.2,.07,.12,15262416,0,2.55,0),a.b(.7,.05,1.4,14735560,0,.05,1.5),a.grove([[-2.2,1.4],[2.2,1.4]],"sakura"),a.grove([[-2.4,.1],[2.4,.1]],"pine")}],Canada:["CN Tower, Toronto",a=>{a.cy(.09,.34,2.7,14014940,0,0,-.4,6),a.cy(.42,.24,.14,14014940,0,2.5,-.4,28),a.cy(.46,.46,.16,4946580,0,2.64,-.4,28,{metalness:.4,roughness:.2}),a.cy(.24,.42,.14,14014940,0,2.8,-.4,28),a.cy(.06,.09,.6,14014940,0,2.9,-.4,12),a.cy(.13,.13,.1,14014940,0,3.35,-.4,16),a.cy(.01,.05,.85,14753096,0,3.4,-.4,8),a.dome(.75,15922421,1.05,.3,-.3,.55),a.cy(.75,.78,.3,14275784,1.05,0,-.3,32),a.sky([[-.9,1.5],[-1.45,1.9],[-2,1.1],[2.1,1.3,.4,-.9],[1.7,1.7,.4,-1.3],[-1.2,1,.4,-1.5]]),a.water(.9,3.19,3114672),a.boat(-.7,1.7,.8,16777215,16777215),a.boat(1.1,2,.8,16777215),[[-1.9,.5],[-1.2,.6],[2.2,.4]].forEach((l,h)=>{a.cy(.04,.06,.35,8145441,l[0],0,l[1],8),a.sp(.3,[14832415,15764004,13777712][h],l[0],.55,l[1])})}],Australia:["Sydney Harbour",a=>{a.water(-3.1,3.1,2393262),a.b(2.2,.26,1.3,14268832,-.6,0,.7);let u=(p,x,g,m)=>{let y=new Tt;y.position.set(p,.26,x),y.rotation.y=m,[0,1,2].forEach(v=>{let _=n(new Yt(.62*g*(1-.2*v),24,18,0,Math.PI*2,0,1.25),t(16777215,{roughness:.3,side:be}),-.42*v*g,0,0);_.scale.set(.62,1.5,.55),_.rotation.z=-.55,y.add(_)}),a.g.add(y)};u(.05,.9,1,.15),u(-.05,.45,.72,.15);let l=5989488,h=p=>1.75-p*p*.42;for(let p=0;p<20;p++){let x=-1.75+p*.175,g=x+.175;[-1.35,-1.75].forEach(m=>{a.bar([x+.6,h(x),m],[g+.6,h(g),m],.07,l),p%2===0&&a.bar([x+.6,.75,m],[x+.6,h(x),m],.03,l)})}a.b(5,.1,.6,l,.4,.7,-1.55),[-1.35,2.5].forEach(p=>[-1.25,-1.85].forEach(x=>a.b(.28,1.15,.28,14075040,p,0,x))),a.boat(1.6,1.2,.9,3116878),a.boat(1.1,2.1,.7,16777215,16777215),a.boat(-1.9,2,.6,16777215,15774761)}],Qatar:["Doha skyline and dhow",a=>{let u={metalness:.3,roughness:.22};a.water(.2,3.19,1938360),a.cy(.3,.34,2.5,12175311,-.5,0,-.8,24,u),a.dome(.3,12175311,-.5,2.5,-.8,1.5,u),a.cy(.01,.03,.4,15265522,-.5,2.93,-.8,8),a.cy(.3,.44,1.2,9418441,.5,0,-.9,24,u),a.cy(.44,.3,1.1,9418441,.5,1.2,-.9,24,u);let l=a.b(.5,2.1,.5,14206106,1.35,0,-.8,u);l.rotation.y=.5,a.sky([[-1.4,1.7],[-2,1.2],[2.05,1.5],[-1.1,1,.36,-1.5],[1.7,1,.4,-1.6]]),a.b(4.6,.12,.4,14734264,0,0,0);let h=a.boat(-.6,1.3,1.7,8014369,16447212);a.boat(1.3,1.9,1.1,8014369,16447212),a.grove([[-1.9,.05,.55],[-1,.05,.55],[.2,.05,.55],[1.2,.05,.55],[2,.05,.55]],"palm")}],China:["Great Wall",a=>{[[-1.9,-.4,1.3,.9],[-.6,-.9,1.3,1.35],[.9,-.6,1.5,1.7],[2.1,-1,1,1.2],[-1.3,1.1,1.2,.7],[.5,1.2,1.4,.75]].forEach(p=>{let x=a.sp(p[2],7313999,p[0],0,p[1]);x.scale.y=p[3]/p[2]});let h=[[-2.7,.35,.8],[-1.9,.95,.2],[-1,1.1,-.3],[-.2,1.35,-.5],[.7,1.75,-.4],[1.6,1.35,-.2],[2.6,.7,.2]];for(let p=1;p<h.length;p++){let x=h[p-1],g=h[p];a.bar(x,g,.3,13350284);let m=6;for(let y=0;y<m;y++){let v=(y+.5)/m;[-.13,.13].forEach(_=>a.b(.08,.1,.05,13350284,x[0]+(g[0]-x[0])*v,x[1]+(g[1]-x[1])*v+.14,x[2]+(g[2]-x[2])*v+_))}}[1,3,4,5].forEach(p=>{let x=h[p];a.b(.5,.62,.5,13350284,x[0],x[1]-.1,x[2]),a.cren(x[0]-.2,x[0]+.2,x[1]+.52,x[2]+.2,13350284),a.b(.12,.16,.02,4865836,x[0],x[1]+.2,x[2]+.26)}),a.roof(.62,.24,.62,7027242,h[4][0],h[4][1]+.6,h[4][2],.4),a.grove([[-2,1.7,.7],[0,2.2,.8],[1.6,1.8,.8]],"pine")}],"New Zealand":["Mountains and lake, Queenstown",a=>{a.mt(-1.5,-1.4,1.5,2.7,7044212,.38),a.mt(.3,-1.8,1.5,3.3,7044212,.42),a.mt(2,-1.3,1.3,2.4,7044212,.34),a.water(-.1,3.19,2794424),a.b(1.7,.16,1.1,8372314,-1.6,0,1.1),[[-2,1],[-1.6,1.4],[-1.1,.9],[-1.3,1.45]].forEach(l=>{let h=a.sp(.13,16777215,l[0],.32,l[1]);h.scale.x=1.35,a.sp(.065,2829099,l[0]+.17,.34,l[1]),[-.07,.07].forEach(p=>a.cy(.015,.015,.1,2829099,l[0]+p,.16,l[1],5))});let u=a.boat(.8,1.3,1.4,15262416);a.cy(.06,.06,.4,13777712,.7,.4,1.3,12),a.grove([[-2.4,.4],[2.3,.2],[1.9,-.2]],"pine")}],Georgia:["Gergeti Trinity Church",a=>{a.mt(.3,-1.7,1.9,3.8,8227736,.45),a.mt(-1.8,-1.5,1.1,2.2,8227736,.3),a.mt(2.1,-1.4,1,2,8227736,.3),a.mt(0,.5,2.4,1.1,8827738,0,16);let u=11573880;a.gab(.7,.62,.95,.3,u,9075298,-.1,1,.5),a.cy(.24,.24,.55,u,-.1,1.6,.5,12),a.cone(.3,.5,9075298,-.1,2.15,.5,12),a.b(.35,.85,.35,u,.65,.85,.6),a.cone(.27,.35,9075298,.65,1.7,.6,4),a.cy(.012,.012,.2,15119141,-.1,2.62,.5,6),[[-1.6,1.6],[1.5,1.7]].forEach(l=>a.sp(.16,10134184,l[0],.08,l[1])),a.grove([[-2.2,.9],[2.2,.9],[-1.2,2.1],[1,2.2]],"pine")}],"South Africa":["Table Mountain, Cape Town",a=>{let u=new Ee;u.moveTo(-2.3,0),u.lineTo(-1.5,1.75),u.lineTo(-1.2,1.95),u.lineTo(1.15,1.95),u.lineTo(1.4,1.7),u.lineTo(1.9,.9),u.lineTo(2.4,0),u.closePath(),a.g.add(n(new Ae(u,{depth:.9,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1}),t(8223331),0,0,-2)),a.mt(2,-1.1,.8,1.35,8227422,0),a.mt(-2.1,-.9,.8,1.1,8227422,0),[-.9,-.3,.4,1].forEach((h,p)=>{a.sp(.3,16777215,h,2.08,-1.6).scale.set(1.5,.4,1)}),a.water(.75,3.19,2066101),a.sky([[-1.2,.8,.32,-.3],[-.7,1.1,.32,-.4],[-.2,.7,.32,-.2],[.3,1.2,.32,-.4],[.8,.8,.32,-.3],[1.3,.6,.32,-.1]]),a.row([[-1.5,.4,.36,15764106,.2],[-1,.4,.36,15780186,.2],[-.5,.4,.36,8044761,.2],[0,.4,.36,10145930,.2],[.5,.4,.36,14262489,.2]],.4);let l=a.g.children;[[1.2,1.3],[1.5,1.6],[.9,1.6]].forEach(h=>{a.cy(.06,.08,.2,2042167,h[0],.05,h[1],12),a.sp(.06,2042167,h[0],.29,h[1]);let p=a.sp(.05,16777215,h[0],.16,h[1]+.045);p.scale.y=1.6}),a.boat(-1.1,1.8,.8,16777215,16777215)}],Kenya:["Masai Mara safari",a=>{a.b(.01,.01,.01,16777215,0,0,0);let u=(m,y,v)=>{a.cy(.05*v,.09*v,1.1*v,8149556,m,0,y,8),[[0,0,.85],[-.45,.1,.5],[.45,-.1,.5]].forEach(_=>{let I=a.sp(_[2]*v,7311162,m+_[0]*v,1.2*v,y+_[1]*v);I.scale.y=.26})};u(-1.6,-.9,1.7),u(1.8,-1.2,1.4),u(.4,-2.2,1.1),a.ele(-.3,.3,1.15,.3),a.ele(-1.6,1.1,.7,.4);let l=1.3,h=.7,p=14723916;[[-.2,-.1],[-.2,.1],[.2,-.1],[.2,.1]].forEach(m=>a.cy(.04,.035,.85,p,l+m[0],0,h+m[1],8));let x=a.sp(.3,p,l,1,h);x.scale.x=1.35,a.bar([l+.3,1.1,h],[l+.62,2.1,h],.13,p);let g=a.sp(.12,p,l+.7,2.15,h);g.scale.x=1.6,[-.05,.05].forEach(m=>a.cy(.012,.012,.14,7029795,l+.62,2.24,h+m,6));for(let m=0;m<11;m++)a.sp(.055,10115618,l-.28+m%5*.14,.95+.12*Math.sin(m*2),h+.24),a.sp(.04,10115618,l+.34+m*.025,1.2+m*.08,h+.07);a.b(.8,.3,.42,15262416,.3,.12,1.9),a.b(.5,.22,.4,6253370,.2,.42,1.9),[-.25,.25].forEach(m=>[-.2,.2].forEach(y=>{let v=a.cy(.1,.1,.07,2042167,.3+m,.03,1.9+y,14);v.rotation.x=Math.PI/2,v.position.y=.1}))}],Tanzania:["Kilimanjaro",a=>{a.g.add(n(new Wt(.75,2.6,2.2,36,1),t(6979462),0,1.1,-1.3));let u=n(new Wt(.74,1.3,.62,36,1),t(16777215),0,1.92,-1.3);u.scale.set(1.03,1,1.03),a.g.add(u);let l=(h,p,x)=>{a.cy(.05*x,.08*x,1*x,8149556,h,0,p,8),[[0,.8],[-.4,.45],[.4,.45]].forEach(g=>{let m=a.sp(g[1]*x,7311162,h+g[0]*x,1.08*x,p);m.scale.y=.26})};l(-1.9,.8,1.25),l(2,.6,1.05),l(.9,2.1,.8),a.ele(-.6,1.1,1,.2),a.ele(.5,1.4,.65,.2),a.ele(1.2,.9,.8,-.1),[[-1.2,2.1],[1.8,1.9]].forEach(h=>a.sp(.13,10133626,h[0],.06,h[1]))}],Mauritius:["Le Morne beach",a=>{a.water(-3.1,3.1,1549757),a.cy(1.9,2.1,.14,15983283,-.3,0,-.3,40);let u=new Ee;u.moveTo(-1.1,0),u.lineTo(-.75,1.3),u.lineTo(-.35,1.75),u.lineTo(.4,1.65),u.lineTo(.7,1.1),u.lineTo(1.1,0),u.closePath(),a.g.add(n(new Ae(u,{depth:.7,bevelEnabled:!0,bevelSize:.14,bevelThickness:.16}),t(6257996),-.4,.1,-1.6)),[[-1.5,.4],[-.5,.75],[.6,.3]].forEach(l=>a.hut(l[0],l[1],.85)),a.grove([[-1.9,0,1],[-1,.9,1.1],[.1,.4,1],[1.1,-.2,1.1]],"palm"),[[.2,1.15,14753096],[-1.9,.95,16096779]].forEach(l=>{a.cy(.015,.015,.5,9071164,l[0],.1,l[1],6),a.cone(.32,.16,l[2],l[0],.55,l[1],12)}),a.boat(1.7,1.2,1,16777215,16096779),a.boat(.8,2.2,.7,2450411,16777215)}],Seychelles:["Granite beach",a=>{a.water(-3.1,3.1,1617599),a.b(4.2,.12,1.9,16247504,0,0,-.9);let u=a.sp(1.35,5216842,-.9,-.1,-1.7);u.scale.y=.9;let l=a.sp(1,5941331,1.1,-.1,-1.7);l.scale.y=.75,[[1.5,-.1,.55,1.3],[2,.2,.4,1],[1.1,.25,.34,.8],[-1.9,.1,.5,1.1],[-1.4,.3,.3,.75],[.8,.6,.2,.6]].forEach((p,x)=>{let g=a.sp(p[2],x%2?12167836:11049100,p[0],.1,p[1]);g.scale.y=p[3]}),a.grove([[-1,-.5,1.35],[-.3,-.3,1.15],[.4,-.5,1.3]],"palm"),a.boat(-.3,1.4,1,16777215,16777215),a.boat(1.3,2,.6,14753096);let h=a.sp(.16,7305786,-.3,.18,0);h.scale.y=.65,a.sp(.06,9082202,-.1,.18,0)}],Morocco:["Marrakech and Koutoubia",a=>{a.mt(-1.6,-2,1.2,1.7,9081504,.36),a.mt(.3,-2.3,1.2,1.9,9081504,.38),a.b(.62,2.4,.62,14262638,.7,0,-.6),[.5,1.1,1.7].forEach(l=>a.arch(.26,.42,.66,7028520,.7,l,-.6)),a.cren(.45,.95,2.4,-.35,14262638),a.b(.3,.5,.3,14262638,.7,2.4,-.6),a.dome(.17,9418138,.7,2.9,-.6),[.1,.24,.36].forEach(l=>a.sp(.055,15119141,.7,3.05+l,-.6,f)),a.b(4,.65,.25,13994588,-.1,0,.5),a.cren(-2,1.85,.65,.6,13994588),a.gate(1.1,1.15,.4,14721136,-1.1,0,.55,3877410),[[-1.9,-.3,.9],[-1.3,-.6,.7],[-.6,-.5,1],[1.7,-.5,.8]].forEach((l,h)=>a.b(.6,l[2],.6,[13994588,14919800,13204044][h%3],l[0],0,l[1])),[[-.5,1.5,14753096],[.4,1.7,16096779],[1.2,1.4,2450411]].forEach(l=>{[-.2,.2].forEach(h=>a.cy(.015,.015,.4,8145441,l[0]+h,0,l[1]+.1,6)),a.b(.55,.04,.42,l[2],l[0],.4,l[1]),a.b(.46,.18,.26,12157514,l[0],0,l[1])}),a.grove([[-2.1,1.4,.95],[2.1,.9,1.05],[-1.4,2,.8]],"palm")}],Armenia:["Khor Virap and Mount Ararat",a=>{a.mt(-.5,-1.7,2,3.4,8688805,.45,12),a.mt(1.8,-1.8,1.1,1.9,8688805,.35,10),a.mt(.2,.6,1.5,.6,12033900,0,14);let u=13209450;a.b(1.9,.4,1.2,13673340,.2,.45,.6),a.gab(.6,.55,.8,.26,u,11038798,.2,.85,.6),a.cy(.22,.22,.45,u,.2,1.4,.6,12),a.cone(.28,.45,11038798,.2,1.85,.6,12),a.b(.26,.75,.26,u,.75,.85,.7),a.cone(.2,.3,11038798,.75,1.6,.7,4);for(let l=0;l<4;l++)for(let h=0;h<9;h++){let p=-2+h*.5,x=1.65+l*.33;p*p+x*x<8.8&&a.sp(.09,5214010,p,.1,x)}}],Azerbaijan:["Flame Towers, Baku",a=>{let u={metalness:.25,roughness:.2};a.water(1.1,3.19,3114672),a.mt(0,-.6,2.5,.55,9416290,0,14),[[-.75,-.4,2.5,-.12],[0,-.95,2.9,.05],[.75,-.35,2.3,.14]].forEach(l=>{let h=new Ee;h.moveTo(-.36,0),h.quadraticCurveTo(-.62,l[2]*.45,-.05,l[2]),h.quadraticCurveTo(.66,l[2]*.5,.34,0),h.closePath();let p=n(new Ae(h,{depth:.3,bevelEnabled:!0,bevelSize:.1,bevelThickness:.12}),t(15759918,Object.assign({emissive:12730636,emissiveIntensity:.25},u)),l[0],.35,l[1]);p.rotation.y=l[3]*2,a.g.add(p)}),a.cy(.3,.34,.8,13350284,-1.7,.1,.4,20),a.b(.14,.8,.4,13350284,-1.42,.1,.45),a.row([[-1,.5,.4,14930864,.12],[-.4,.5,.5,15323040,.12],[.3,.5,.4,14930864,.12],[1,.5,.5,15323040,.12],[1.6,.5,.4,14930864,.12]],.6),a.boat(-.4,1.8,.8,16777215),a.grove([[-2.1,.9,.6],[2.1,.8,.6]],"palm")}],Kazakhstan:["Bayterek Tower, Astana",a=>{for(let l=0;l<10;l++){let h=l*.628;a.bar([Math.cos(h)*.42,0,Math.sin(h)*.42-.3],[Math.cos(h)*.2,1.4,Math.sin(h)*.2-.3],.05,16777215),a.bar([Math.cos(h)*.2,1.4,Math.sin(h)*.2-.3],[Math.cos(h+.3)*.66,2.7,Math.sin(h+.3)*.66-.3],.05,16777215)}a.cy(.16,.2,2.4,14279914,0,0,-.3,16),a.sp(.52,15119141,0,2.75,-.3,f),a.cy(1.1,1.2,.12,14275784,0,0,-.3,36),a.sky([[-1.7,1.2],[-2.1,.8],[1.7,1.3],[2.1,.9],[-1.3,.7,.4,-1.6],[1.2,.8,.4,-1.7]]),a.b(.6,.03,2.4,15325364,0,.01,1.6),[[-1.3,1.2],[1.3,1.2]].forEach(l=>{a.cy(.4,.4,.05,5747923,l[0],.02,l[1],28),a.cone(.05,.35,14283259,l[0],.06,l[1],8)}),a.grove([[-2.2,.9],[-1.9,1.8],[1.9,1.8],[2.2,.9]])}],Uzbekistan:["Registan, Samarkand",a=>{let h=(p,x,g,m)=>{let y=new Tt;y.position.set(p,0,x),y.rotation.y=g,y.scale.setScalar(m);let v=i(Object.assign({},a,{g:y})),_=(C,M,A,S,b,w,E)=>y.add(n(new Bt(C,M,A),t(S),b,w+M/2,E));_(2.1,.8,.6,14268026,0,0,-.2),_(1,1.65,.55,2789296,0,0,0),_(.84,1.5,.57,14268026,0,0,0);let I=(C,M,A,S,b,w,E)=>{y.add(n(new Bt(C,M-C/2,A),t(S),b,w+(M-C/2)/2,E));let L=n(new Wt(C/2,C/2,A,20),t(S),b,w+M-C/2,E);L.rotation.x=Math.PI/2,y.add(L)};I(.62,1.25,.6,2789296,0,0,0),I(.46,1.05,.62,3878698,0,0,0),[-.78,.78].forEach(C=>{I(.24,.5,.64,2789296,C,.1,-.2),y.add(n(new Wt(.09,.11,1.55,14),t(14268026),C*1.42,.77,0)),y.add(n(new Wt(.14,.09,.12,14),t(2789296),C*1.42,1.6,0))}),[-.62,.62].forEach(C=>{y.add(n(new Wt(.24,.24,.25,18),t(14268026),C,.9,-.3));let M=n(new Yt(.28,22,16),t(2789296,{roughness:.35}),C,1.15,-.3);M.scale.y=1.15,y.add(M)}),a.g.add(y)};h(0,-1.2,0,1.05),h(-1.75,.3,Math.PI/2,.9),h(1.75,.3,-Math.PI/2,.9),a.b(2.4,.03,2.6,14929312,0,.01,.7),a.g.add(n(new Wt(.01,.01,.01,3),t(2789296),0,0,0))}],Kyrgyzstan:["Yurts by Song-Kul lake",a=>{a.mt(-1.6,-1.8,1.4,2.6,7702426,.4),a.mt(.4,-2,1.5,3.1,7702426,.44),a.mt(2.1,-1.6,1.1,2.1,7702426,.36),a.water(-.6,.55,3121092);let u=(h,p,x)=>{a.cy(.5*x,.52*x,.42*x,16117728,h,0,p,24),a.cy(.53*x,.53*x,.06*x,12597547,h,.32*x,p,24),a.cy(.1*x,.54*x,.34*x,15260866,h,.42*x,p,24),a.cy(.1*x,.1*x,.05*x,8145441,h,.76*x,p,14),a.b(.2*x,.32*x,.04,11879724,h,0,p+.51*x)};u(-1.2,1.2,1.25),u(.4,1.6,1),u(1.7,1.1,1.1);let l=(h,p,x)=>{let g=a.sp(.16,x,h,.42,p);g.scale.x=1.6,a.bar([h+.2,.48,p],[h+.36,.72,p],.09,x);let m=a.sp(.07,x,h+.42,.72,p);m.scale.x=1.6,[-.16,.16].forEach(y=>[-.07,.07].forEach(v=>a.cy(.02,.02,.32,x,h+y,0,p+v,6)))};l(-.4,2.3,8014374),l(.9,.8,15787730),l(-2.2,.9,3877410)}],Tajikistan:["Pamir Highway",a=>{a.mt(-1.8,-1.3,1.4,2.7,9076600,.4),a.mt(0,-1.9,1.6,3.4,9076600,.44),a.mt(1.9,-1.3,1.3,2.5,9076600,.38),a.water(-.2,.5,2467253);let u=null;for(let h=0;h<=26;h++){let p=h/26,x=Math.sin(p*5.2)*1.3,g=2.9-p*2.3;u&&(a.bar([u[0],.03,u[1]],[x,.03,g],.32,4937059),h%2&&a.bar([u[0],.17,u[1]],[x,.17,g],.03,16777215)),u=[x,g]}a.b(.62,.26,.34,3116906,.95,.28,1.9),a.b(.4,.2,.32,15266294,.92,.54,1.9),[-.2,.2].forEach(h=>[-.16,.16].forEach(p=>{let x=a.cy(.09,.09,.06,2042167,.95+h,0,1.9+p,14);x.rotation.x=Math.PI/2,x.position.y=.24}));let l=(h,p)=>{let x=a.sp(.2,3877410,h,.32,p);x.scale.x=1.5,a.sp(.1,3877410,h+.32,.34,p),[-.18,.18].forEach(g=>[-.08,.08].forEach(m=>a.cy(.03,.03,.2,2824978,h+g,0,p+m,6)))};l(-1.7,1.5),l(-2.1,.9)}],Vietnam:["Ha Long Bay",a=>{a.water(-3.1,3.1,3119762),[[-1.9,-1.3,.6,2.1],[-1,-1.9,.7,2.7],[.3,-1.7,.55,1.9],[1.4,-1.5,.75,2.5],[2.2,-.5,.45,1.6],[-2.3,.1,.4,1.3],[-1.2,.1,.35,1]].forEach(l=>{a.cy(l[2]*.72,l[2],l[3]*.8,9278598,l[0],0,l[1],9);let h=a.sp(l[2]*.86,5216842,l[0],l[3]*.82,l[1]);h.scale.y=.75,a.sp(l[2]*.4,5941331,l[0]+l[2]*.55,l[3]*.5,l[1]+l[2]*.3)});let u=(l,h,p)=>{a.boat(l,h,1.7*p,8014369),[-.35,.05,.42].forEach((x,g)=>{let m=new Ee,y=(1.25-.2*Math.abs(g-1))*p;m.moveTo(0,0),m.quadraticCurveTo(.4*p,y*.5,.06*p,y),m.lineTo(0,y),m.closePath(),a.g.add(n(new Ae(m,{depth:.02,bevelEnabled:!1}),t(13785131,{side:be}),l+x*p,.35*p,h)),a.cy(.015,.015,y+.1,5978658,l+x*p,.3*p,h,6)})};u(.4,.7,1.05),u(-1.2,1.7,.6),a.boat(1.7,1.7,.6,10115626)}],"Sri Lanka":["Sigiriya Rock",a=>{let u=a.cy(1.05,1.25,1.9,11893068,0,0,-.6,11);u.scale.z=.75,a.cy(1.08,1.06,.1,7319114,0,1.9,-.6,11).scale.z=.75,[.5,1,1.45].forEach((l,h)=>a.cy(1.17-.05*h,1.19-.05*h,.05,9394740,0,l,-.6,11).scale.z=.76),[[-.4,.3],[.3,.22],[0,.36]].forEach(l=>a.b(.36,l[1],.3,13203546,l[0],2,-.6+l[0]*.3));for(let l=0;l<14;l++)a.b(.4,.06,.1,14076854,.5-l*.05,l*.1,.75-l*.045);[[-.28,.85],[.95,.8]].forEach(l=>{a.b(.3,.18,.4,12946010,l[0]+.1,0,l[1])}),a.b(.6,.03,1.9,14268810,.35,.01,1.8),[-1.1,1.5].forEach(l=>{let h=a.b(.9,.03,.7,5747923,l,.01,1.7)}),a.grove([[-2.2,.3,1.1],[-1.7,-.9,1.1],[1.9,-.8,1.1],[2.3,.5,1.1],[-2,1.5,.9]],"palm"),a.grove([[-1.5,.5],[1.4,.6],[-.6,1.2,.7],[1.2,2.3,.7]]),a.ele(-.75,2.1,.55,.2)}],Maldives:["Overwater villas",a=>{a.water(-3.1,3.1,1619913),a.cy(1.05,1.25,.14,16247504,-1.1,0,-1.1,36),a.grove([[-1.5,-1.3,1.25],[-.8,-1.4,1.1],[-1.2,-.7,1],[-.5,-.9,.9]],"palm"),a.b(.24,.06,3.4,11040840,.7,.3,.6);let u=(h,p)=>{[-.24,.24].forEach(x=>[-.24,.24].forEach(g=>a.cy(.03,.03,.32,8149556,h+x,0,p+g,6))),a.b(.76,.06,.76,11040840,h,.3,p),a.b(.5,.36,.5,15258541,h,.36,p),a.b(.2,.24,.02,3885658,h,.36,p+.26),a.roof(.84,.46,.84,9071164,h,.72,p,.08)};[[1.35,-.7],[1.35,.35],[1.35,1.4],[.05,.2],[.05,1.25],[.05,2.2]].forEach(h=>u(h[0],h[1]));for(let h=0;h<6;h++)a.cy(.03,.03,.3,8149556,.7,0,-.9+h*.6,6);a.b(.2,.05,1.6,11040840,-.05,.28,-.9),a.boat(-1.6,1.3,.95,16777215,16096779);let l=a.sp(.12,6583435,2.1,.12,2.1);l.scale.x=2}],Philippines:["El Nido islands",a=>{a.water(-3.1,3.1,1552568),[[-1.8,-1.2,.75,2.2],[-.6,-1.8,.65,2.6],[1.5,-1.5,.85,2.3],[2.3,-.3,.4,1.3]].forEach(l=>{a.cy(l[2]*.55,l[2],l[3]*.85,8224888,l[0],0,l[1],8);let h=a.sp(l[2]*.7,5216842,l[0],l[3]*.85,l[1]);h.scale.y=.8,a.sp(l[2]*.45,5941331,l[0]-l[2]*.4,l[3]*.45,l[1]+l[2]*.4)}),a.b(2.4,.12,.9,16247504,-.2,0,-.5),a.grove([[-1,-.6,1],[0,-.7,1.15],[.7,-.5,1]],"palm"),a.hut(-.4,-.35,.7);let u=(l,h,p,x)=>{a.boat(l,h,1.4*p,x),[-.32,.32].forEach(g=>a.bar([l-.55*p,.12,h+g*p],[l+.55*p,.12,h+g*p],.04,15258541)),[-.25,.25].forEach(g=>a.bar([l+g*p,.2,h-.32*p],[l+g*p,.2,h+.32*p],.03,15258541))};u(.3,.9,1.1,2450411),u(-1.3,1.5,.8,14753096),u(1.6,1.8,.7,16096779)}],"Hong Kong":["Victoria Harbour",a=>{let u={metalness:.25,roughness:.2};a.mt(-1,-2,1.7,1.7,5212757,0,12),a.mt(1.3,-2,1.6,1.5,5212757,0,12),a.water(.3,3.19,2324636),a.b(4.6,.14,1.2,13222578,0,0,-.4),a.b(.4,2.5,.4,9416900,.95,.1,-.7,u),a.roof(.42,.4,.42,9416900,.95,2.6,-.7,.1),a.cy(.01,.02,.4,16447212,.95,3,-.7,6);let l=a.b(.42,2,.42,12176598,-.35,.1,-.75,u);[.45,.95,1.45].forEach(h=>{a.bar([-.56,h,-.53],[-.14,h+.45,-.53],.035,16447212),a.bar([-.14,h,-.53],[-.56,h+.45,-.53],.035,16447212)}),a.b(.34,2.85,.34,8364984,.3,.1,-1,u),a.sky([[-1,1.6,.4,-.7],[-1.5,2,.4,-.9],[-2,1.2,.4,-.6],[1.5,1.7,.4,-.7],[2,1.3,.4,-.6],[-.7,1,.35,-.25],[.6,.9,.35,-.25],[1.3,.8,.35,-.2],[-1.6,.8,.36,-.2]]),a.boat(0,1.3,1.8,8014369),[-.38,.08,.46].forEach((h,p)=>{let x=new Ee,g=1.2-.2*Math.abs(p-1);x.moveTo(0,0),x.quadraticCurveTo(.44,g*.5,.06,g),x.lineTo(0,g),x.closePath(),a.g.add(n(new Ae(x,{depth:.02,bevelEnabled:!1}),t(13115434,{side:be}),h,.38,1.3))}),a.boat(-1.6,1.9,.8,3116878),a.boat(1.7,2,.7,16777215)}],Cambodia:["Angkor Wat",a=>{a.water(1.15,2.5,5937816),a.b(4.2,.3,2,10127982,0,0,-.5),a.b(3,.35,1.5,10127982,0,.3,-.5),a.b(1.9,.35,1.1,10127982,0,.65,-.5);for(let h=0;h<13;h++)a.b(.08,.26,.03,5984058,-1.92+h*.32,.03,.52);let l=(h,p,x,g)=>{[.3,.29,.26,.21,.15,.08].forEach((m,y)=>a.cy(m*g*.92,m*g,.26*g,y%2?11048826:10127982,h,x+y*.24*g,p,12)),a.cone(.05*g,.2*g,10127982,h,x+1.44*g,p,8)};l(0,-.5,1,1.35),[[-.8,-.05],[.8,-.05],[-.8,-.95],[.8,-.95]].forEach(h=>l(h[0],h[1],1,.85)),[-1.9,1.9].forEach(h=>l(h,.3,.3,.6)),a.b(.5,.12,2.2,11904650,0,.04,1.6),a.grove([[-2.4,.9,1],[2.4,.9,1],[-1.6,2.5,.7],[1.6,2.5,.7]],"palm")}],Oman:["Nizwa Fort",a=>{a.mt(-1.5,-2,1.3,1.6,11047034,0),a.mt(.8,-2.1,1.5,1.9,11047034,0),a.cy(1,1.12,1.5,14268810,-.7,0,-.5,32);for(let l=0;l<18;l++){let h=l*.349;a.b(.16,.18,.12,14268810,-.7+Math.cos(h)*.94,1.5,-.5+Math.sin(h)*.94)}a.cy(.015,.015,.8,16447212,-.7,1.5,-.5,6),a.b(.4,.24,.02,14358043,-.48,2.05,-.5),a.b(2,.9,1.1,14268810,1.1,0,-.3),a.cren(.2,2,.9,.2,14268810),a.gate(.75,1,.2,14928028,1.1,0,.3,7028514),a.dome(.32,3112888,1.7,.9,-.5,1.1),a.cy(.1,.12,1.4,16447212,2.05,0,-.7,14),a.dome(.13,3112888,2.05,1.4,-.7,1.3),a.grove([[-2.2,.7,1.1],[-1.6,1.3,1.1],[-.6,1.4,1],[.3,1.6,1],[1.9,1.4,1.1],[1.2,2.1,.9]],"palm")}],Nepal:["Boudhanath Stupa and Himalaya",a=>{a.mt(-1.8,-1.8,1.3,2.7,8688805,.5),a.mt(0,-2.2,1.5,3.6,8688805,.55),a.mt(1.8,-1.8,1.3,2.9,8688805,.5),[[2.9,.2],[2.4,.2],[1.9,.2]].reduce((l,h)=>(a.b(h[0],h[1],h[0]*.85,16447212,0,l,.4),l+h[1]),0),a.dome(.95,16777215,0,.6,.4,.75),a.b(.5,.36,.5,15119141,0,1.28,.4),[-.1,.1].forEach(l=>{a.b(.13,.06,.02,16777215,l,1.45,.66),a.sp(.028,1920728,l,1.48,.67)});for(let l=0;l<8;l++)a.b(.44-.045*l,.07,.44-.045*l,15119141,0,1.64+l*.085,.4,f);a.cone(.14,.24,15119141,0,2.32,.4,12,f);let u=[2450411,16777215,14753096,1483594,16436245];[[-1.7,1.6],[1.7,1.6],[-1.9,-.5],[1.9,-.5]].forEach(l=>{for(let h=1;h<10;h++){let p=h/10;a.b(.13,.12,.015,u[h%5],l[0]*p,2.5-2.2*p-.35*Math.sin(Math.PI*p),.4+(l[1]-.4)*p)}})}],Bhutan:["Tiger's Nest Monastery",a=>{a.mt(-1.9,-1.5,1.2,2.6,6257242,0),a.b(3.2,2,1.3,9077880,.4,0,-1.2),a.b(2.6,1.1,1.1,8222571,.5,2,-1.3),a.b(3.4,.3,.5,8222571,.4,1.05,-.4),a.sp(.7,6261322,-1.2,1.9,-1.3),a.sp(.6,6261322,1.9,3.05,-1.4);let l=(p,x,g,m,y)=>{a.b(m,y,.5,16447212,p,x,g),a.b(m+.03,.13,.53,10236710,p,x+y-.16,g),[-.25,0,.25].forEach(v=>a.b(.08,.14,.02,5978658,p+v*m*1.1,x+y*.38,g+.26)),a.roof(m*1.4,.2,.85,15119141,p,x+y,g,.4),a.roof(m*.75,.2,.5,15119141,p,x+y+.2,g,.1)};l(-.35,1.35,-.35,.7,.75),l(.55,1.35,-.35,.85,.95),l(1.4,1.35,-.4,.6,.65),l(.95,2.3,-.7,.55,.5),a.grove([[-2.3,.8],[-1.6,1.3],[-.8,1.7],[.2,1.9],[1.2,1.7],[2.1,1.1],[-1.2,.3],[1.9,.3]],"pine");let h=[2450411,16777215,14753096,1483594,16436245];for(let p=0;p<12;p++)a.b(.13,.12,.015,h[p%5],-1.6+p*.28,1-.3*Math.sin(Math.PI*p/11)+.1*p/11,.35)}]}}}var pl=(n,t,e)=>{if(!t.has(n))throw TypeError("Cannot "+e)},O=(n,t,e)=>(pl(n,t,"read from private field"),e?e.call(n):t.get(n)),Qt=(n,t,e)=>{if(t.has(n))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(n):t.set(n,e)},Be=(n,t,e,i)=>(pl(n,t,"write to private field"),i?i.call(n,e):t.set(n,e),e),f1=(n,t,e,i)=>({set _(s){Be(n,t,s,e)},get _(){return O(n,t,i)}}),ee=(n,t,e)=>(pl(n,t,"access private method"),e),re=new Uint8Array(8),Nn=new DataView(re.buffer),Ne=n=>[(n%256+256)%256],le=n=>(Nn.setUint16(0,n,!1),[re[0],re[1]]),u1=n=>(Nn.setInt16(0,n,!1),[re[0],re[1]]),wf=n=>(Nn.setUint32(0,n,!1),[re[1],re[2],re[3]]),Mt=n=>(Nn.setUint32(0,n,!1),[re[0],re[1],re[2],re[3]]),d1=n=>(Nn.setInt32(0,n,!1),[re[0],re[1],re[2],re[3]]),Vi=n=>(Nn.setUint32(0,Math.floor(n/2**32),!1),Nn.setUint32(4,n,!1),[re[0],re[1],re[2],re[3],re[4],re[5],re[6],re[7]]),ml=n=>(Nn.setInt16(0,2**8*n,!1),[re[0],re[1]]),Dn=n=>(Nn.setInt32(0,2**16*n,!1),[re[0],re[1],re[2],re[3]]),sl=n=>(Nn.setInt32(0,2**30*n,!1),[re[0],re[1],re[2],re[3]]),dn=(n,t=!1)=>{let e=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return t&&e.push(0),e},Ia=n=>n&&n[n.length-1],gl=n=>{let t;for(let e of n)(!t||e.presentationTimestamp>t.presentationTimestamp)&&(t=e);return t},Un=(n,t,e=!0)=>{let i=n*t;return e?Math.round(i):i},Ef=n=>{let t=n*(Math.PI/180),e=Math.cos(t),i=Math.sin(t);return[e,i,0,-i,e,0,0,0,1]},Tf=Ef(0),Af=n=>[Dn(n[0]),Dn(n[1]),sl(n[2]),Dn(n[3]),Dn(n[4]),sl(n[5]),Dn(n[6]),Dn(n[7]),sl(n[8])],nr=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(nr):Object.fromEntries(Object.entries(n).map(([t,e])=>[t,nr(e)])),ws=n=>n>=0&&n<2**32,Pe=(n,t,e)=>({type:n,contents:t&&new Uint8Array(t.flat(10)),children:e}),ve=(n,t,e,i,s)=>Pe(n,[Ne(t),wf(e),i??[]],s),p1=n=>{let t=512;return n.fragmented?Pe("ftyp",[dn("iso5"),Mt(t),dn("iso5"),dn("iso6"),dn("mp41")]):Pe("ftyp",[dn("isom"),Mt(t),dn("isom"),n.holdsAvc?dn("avc1"):[],dn("mp41")])},rl=n=>({type:"mdat",largeSize:n}),m1=n=>({type:"free",size:n}),Ea=(n,t,e=!1)=>Pe("moov",null,[g1(t,n),...n.map(i=>x1(i,t)),e?Z1(n):null]),g1=(n,t)=>{let e=Un(Math.max(0,...t.filter(o=>o.samples.length>0).map(o=>{let c=gl(o.samples);return c.presentationTimestamp+c.duration})),cl),i=Math.max(...t.map(o=>o.id))+1,s=!ws(n)||!ws(e),r=s?Vi:Mt;return ve("mvhd",+s,0,[r(n),r(n),Mt(cl),r(e),Dn(1),ml(1),Array(10).fill(0),Af(Tf),Array(24).fill(0),Mt(i)])},x1=(n,t)=>Pe("trak",null,[_1(n,t),v1(n,t)]),_1=(n,t)=>{let e=gl(n.samples),i=Un(e?e.presentationTimestamp+e.duration:0,cl),s=!ws(t)||!ws(i),r=s?Vi:Mt,o;return n.info.type==="video"?o=typeof n.info.rotation=="number"?Ef(n.info.rotation):n.info.rotation:o=Tf,ve("tkhd",+s,3,[r(t),r(t),Mt(n.id),Mt(0),r(i),Array(8).fill(0),le(0),le(0),ml(n.info.type==="audio"?1:0),le(0),Af(o),Dn(n.info.type==="video"?n.info.width:0),Dn(n.info.type==="video"?n.info.height:0)])},v1=(n,t)=>Pe("mdia",null,[y1(n,t),b1(n.info.type==="video"?"vide":"soun"),M1(n)]),y1=(n,t)=>{let e=gl(n.samples),i=Un(e?e.presentationTimestamp+e.duration:0,n.timescale),s=!ws(t)||!ws(i),r=s?Vi:Mt;return ve("mdhd",+s,0,[r(t),r(t),Mt(n.timescale),r(i),le(21956),le(0)])},b1=n=>ve("hdlr",0,0,[dn("mhlr"),dn(n),Mt(0),Mt(0),Mt(0),dn("mp4-muxer-hdlr",!0)]),M1=n=>Pe("minf",null,[n.info.type==="video"?S1():w1(),E1(),C1(n)]),S1=()=>ve("vmhd",0,1,[le(0),le(0),le(0),le(0)]),w1=()=>ve("smhd",0,0,[le(0),le(0)]),E1=()=>Pe("dinf",null,[T1()]),T1=()=>ve("dref",0,0,[Mt(1)],[A1()]),A1=()=>ve("url ",0,1),C1=n=>{let t=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(e=>e.sampleCompositionTimeOffset!==0);return Pe("stbl",null,[R1(n),G1(n),W1(n),k1(n),X1(n),q1(n),t?Y1(n):null])},R1=n=>ve("stsd",0,0,[Mt(1)],[n.info.type==="video"?I1(sx[n.info.codec],n):z1(ax[n.info.codec],n)]),I1=(n,t)=>Pe(n,[Array(6).fill(0),le(1),le(0),le(0),Array(12).fill(0),le(t.info.width),le(t.info.height),Mt(4718592),Mt(4718592),Mt(0),le(1),Array(32).fill(0),le(24),u1(65535)],[rx[t.info.codec](t),t.info.decoderConfig.colorSpace?U1(t):null]),P1={bt709:1,bt470bg:5,smpte170m:6},L1={bt709:1,smpte170m:6,"iec61966-2-1":13},D1={rgb:0,bt709:1,bt470bg:5,smpte170m:6},U1=n=>Pe("colr",[dn("nclx"),le(P1[n.info.decoderConfig.colorSpace.primaries]),le(L1[n.info.decoderConfig.colorSpace.transfer]),le(D1[n.info.decoderConfig.colorSpace.matrix]),Ne((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),N1=n=>n.info.decoderConfig&&Pe("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),F1=n=>n.info.decoderConfig&&Pe("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),O1=n=>{if(!n.info.decoderConfig)return null;let t=n.info.decoderConfig;if(!t.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let e=t.codec.split("."),i=Number(e[1]),s=Number(e[2]),c=(Number(e[3])<<4)+(0<<1)+Number(t.colorSpace.fullRange);return ve("vpcC",1,0,[Ne(i),Ne(s),Ne(c),Ne(2),Ne(2),Ne(2),le(0)])},B1=()=>{let e=(1<<7)+1;return Pe("av1C",[e,0,0,0])},z1=(n,t)=>Pe(n,[Array(6).fill(0),le(1),le(0),le(0),Mt(0),le(t.info.numberOfChannels),le(16),le(0),le(0),Dn(t.info.sampleRate)],[ox[t.info.codec](t)]),V1=n=>{let t=new Uint8Array(n.info.decoderConfig.description);return ve("esds",0,0,[Mt(58753152),Ne(32+t.byteLength),le(1),Ne(0),Mt(75530368),Ne(18+t.byteLength),Ne(64),Ne(21),wf(0),Mt(130071),Mt(130071),Mt(92307584),Ne(t.byteLength),...t,Mt(109084800),Ne(1),Ne(2)])},H1=n=>{let t=3840,e=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);t=s.getUint16(10,!0),e=s.getInt16(14,!0)}return Pe("dOps",[Ne(0),Ne(n.info.numberOfChannels),le(t),Mt(n.info.sampleRate),ml(e),Ne(0)])},G1=n=>ve("stts",0,0,[Mt(n.timeToSampleTable.length),n.timeToSampleTable.map(t=>[Mt(t.sampleCount),Mt(t.sampleDelta)])]),W1=n=>{if(n.samples.every(e=>e.type==="key"))return null;let t=[...n.samples.entries()].filter(([,e])=>e.type==="key");return ve("stss",0,0,[Mt(t.length),t.map(([e])=>Mt(e+1))])},k1=n=>ve("stsc",0,0,[Mt(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(t=>[Mt(t.firstChunk),Mt(t.samplesPerChunk),Mt(1)])]),X1=n=>ve("stsz",0,0,[Mt(0),Mt(n.samples.length),n.samples.map(t=>Mt(t.size))]),q1=n=>n.finalizedChunks.length>0&&Ia(n.finalizedChunks).offset>=2**32?ve("co64",0,0,[Mt(n.finalizedChunks.length),n.finalizedChunks.map(t=>Vi(t.offset))]):ve("stco",0,0,[Mt(n.finalizedChunks.length),n.finalizedChunks.map(t=>Mt(t.offset))]),Y1=n=>ve("ctts",0,0,[Mt(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(t=>[Mt(t.sampleCount),Mt(t.sampleCompositionTimeOffset)])]),Z1=n=>Pe("mvex",null,n.map(J1)),J1=n=>ve("trex",0,0,[Mt(n.id),Mt(1),Mt(0),Mt(0),Mt(0)]),Sf=(n,t)=>Pe("moof",null,[$1(n),...t.map(K1)]),$1=n=>ve("mfhd",0,0,[Mt(n)]),Cf=n=>{let t=0,e=0,i=0,s=0,r=n.type==="delta";return e|=+r,r?t|=1:t|=2,t<<24|e<<16|i<<8|s},K1=n=>Pe("traf",null,[j1(n),Q1(n),tx(n)]),j1=n=>{let t=0;t|=8,t|=16,t|=32,t|=131072;let e=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:e.timescaleUnitsToNextSample,size:e.size,flags:Cf(e)};return ve("tfhd",0,t,[Mt(n.id),Mt(i.duration),Mt(i.size),Mt(i.flags)])},Q1=n=>ve("tfdt",1,0,[Vi(Un(n.currentChunk.startTimestamp,n.timescale))]),tx=n=>{let t=n.currentChunk.samples.map(x=>x.timescaleUnitsToNextSample),e=n.currentChunk.samples.map(x=>x.size),i=n.currentChunk.samples.map(Cf),s=n.currentChunk.samples.map(x=>Un(x.presentationTimestamp-x.decodeTimestamp,n.timescale)),r=new Set(t),o=new Set(e),c=new Set(i),f=new Set(s),d=c.size===2&&i[0]!==i[1],a=r.size>1,u=o.size>1,l=!d&&c.size>1,h=f.size>1||[...f].some(x=>x!==0),p=0;return p|=1,p|=4*+d,p|=256*+a,p|=512*+u,p|=1024*+l,p|=2048*+h,ve("trun",1,p,[Mt(n.currentChunk.samples.length),Mt(n.currentChunk.offset-n.currentChunk.moofOffset||0),d?Mt(i[0]):[],n.currentChunk.samples.map((x,g)=>[a?Mt(t[g]):[],u?Mt(e[g]):[],l?Mt(i[g]):[],h?d1(s[g]):[]])])},ex=n=>Pe("mfra",null,[...n.map(nx),ix()]),nx=(n,t)=>ve("tfra",1,0,[Mt(n.id),Mt(63),Mt(n.finalizedChunks.length),n.finalizedChunks.map(i=>[Vi(Un(i.startTimestamp,n.timescale)),Vi(i.moofOffset),Mt(t+1),Mt(1),Mt(1)])]),ix=()=>ve("mfro",0,0,[Mt(0)]),sx={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},rx={avc:N1,hevc:F1,vp9:O1,av1:B1},ax={aac:"mp4a",opus:"Opus"},ox={aac:V1,opus:H1};var Fa=class{},xl=class extends Fa{constructor(){super(...arguments),this.buffer=null}},Rf=class extends Fa{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},cx=class extends Fa{constructor(n,t){if(super(),this.stream=n,this.options=t,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(t!==void 0&&typeof t!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(t&&t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Ni,bs,If=class{constructor(){this.pos=0,Qt(this,Ni,new Uint8Array(8)),Qt(this,bs,new DataView(O(this,Ni).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){O(this,bs).setUint32(0,n,!1),this.write(O(this,Ni).subarray(0,4))}writeU64(n){O(this,bs).setUint32(0,Math.floor(n/2**32),!1),O(this,bs).setUint32(4,n,!1),this.write(O(this,Ni).subarray(0,8))}writeAscii(n){for(let t=0;t<n.length;t++)O(this,bs).setUint8(t%8,n.charCodeAt(t)),t%8===7&&this.write(O(this,Ni));n.length%8!==0&&this.write(O(this,Ni).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let t=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let e=this.pos,i=n.size??e-t;this.seek(t),this.writeBoxHeader(n,i),this.seek(e)}}writeBoxHeader(n,t){this.writeU32(n.largeSize?1:t),this.writeAscii(n.type),n.largeSize&&this.writeU64(t)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let t=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(t)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let t=this.measureBoxHeader(n);if(n.contents&&(t+=n.contents.byteLength),n.children)for(let e of n.children)e&&(t+=this.measureBox(e));return t}}};Ni=new WeakMap;bs=new WeakMap;var Ta,zi,or,tr,Aa,al,lx=class extends If{constructor(n){super(),Qt(this,Aa),Qt(this,Ta,void 0),Qt(this,zi,new ArrayBuffer(2**16)),Qt(this,or,new Uint8Array(O(this,zi))),Qt(this,tr,0),Be(this,Ta,n)}write(n){ee(this,Aa,al).call(this,this.pos+n.byteLength),O(this,or).set(n,this.pos),this.pos+=n.byteLength,Be(this,tr,Math.max(O(this,tr),this.pos))}finalize(){ee(this,Aa,al).call(this,this.pos),O(this,Ta).buffer=O(this,zi).slice(0,Math.max(O(this,tr),this.pos))}};Ta=new WeakMap;zi=new WeakMap;or=new WeakMap;tr=new WeakMap;Aa=new WeakSet;al=function(n){let t=O(this,zi).byteLength;for(;t<n;)t*=2;if(t===O(this,zi).byteLength)return;let e=new ArrayBuffer(t),i=new Uint8Array(e);i.set(O(this,or),0),Be(this,zi,e),Be(this,or,i)};var hx=2**24,fx=2,ir,Fi,er,jn,on,Pa,ol,_l,Pf,vl,Lf,sr,La,yl=class extends If{constructor(n){super(),Qt(this,Pa),Qt(this,_l),Qt(this,vl),Qt(this,sr),Qt(this,ir,void 0),Qt(this,Fi,[]),Qt(this,er,void 0),Qt(this,jn,void 0),Qt(this,on,[]),Be(this,ir,n),Be(this,er,n.options?.chunked??!1),Be(this,jn,n.options?.chunkSize??hx)}write(n){O(this,Fi).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(O(this,Fi).length===0)return;let n=[],t=[...O(this,Fi)].sort((e,i)=>e.start-i.start);n.push({start:t[0].start,size:t[0].data.byteLength});for(let e=1;e<t.length;e++){let i=n[n.length-1],s=t[e];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):n.push({start:s.start,size:s.data.byteLength})}for(let e of n){e.data=new Uint8Array(e.size);for(let i of O(this,Fi))e.start<=i.start&&i.start<e.start+e.size&&e.data.set(i.data,i.start-e.start);O(this,er)?(ee(this,Pa,ol).call(this,e.data,e.start),ee(this,sr,La).call(this)):O(this,ir).options.onData?.(e.data,e.start)}O(this,Fi).length=0}finalize(){O(this,er)&&ee(this,sr,La).call(this,!0)}};ir=new WeakMap;Fi=new WeakMap;er=new WeakMap;jn=new WeakMap;on=new WeakMap;Pa=new WeakSet;ol=function(n,t){let e=O(this,on).findIndex(c=>c.start<=t&&t<c.start+O(this,jn));e===-1&&(e=ee(this,vl,Lf).call(this,t));let i=O(this,on)[e],s=t-i.start,r=n.subarray(0,Math.min(O(this,jn)-s,n.byteLength));i.data.set(r,s);let o={start:s,end:s+r.byteLength};if(ee(this,_l,Pf).call(this,i,o),i.written[0].start===0&&i.written[0].end===O(this,jn)&&(i.shouldFlush=!0),O(this,on).length>fx){for(let c=0;c<O(this,on).length-1;c++)O(this,on)[c].shouldFlush=!0;ee(this,sr,La).call(this)}r.byteLength<n.byteLength&&ee(this,Pa,ol).call(this,n.subarray(r.byteLength),t+r.byteLength)};_l=new WeakSet;Pf=function(n,t){let e=0,i=n.written.length-1,s=-1;for(;e<=i;){let r=Math.floor(e+(i-e+1)/2);n.written[r].start<=t.start?(e=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,t),(s===-1||n.written[s].end<t.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};vl=new WeakSet;Lf=function(n){let e={start:Math.floor(n/O(this,jn))*O(this,jn),data:new Uint8Array(O(this,jn)),written:[],shouldFlush:!1};return O(this,on).push(e),O(this,on).sort((i,s)=>i.start-s.start),O(this,on).indexOf(e)};sr=new WeakSet;La=function(n=!1){for(let t=0;t<O(this,on).length;t++){let e=O(this,on)[t];if(!(!e.shouldFlush&&!n)){for(let i of e.written)O(this,ir).options.onData?.(e.data.subarray(i.start,i.end),e.start+i.start);O(this,on).splice(t--,1)}}};var ux=class extends yl{constructor(n){super(new Rf({onData:(t,e)=>n.stream.write({type:"write",data:t,position:e}),chunked:!0,chunkSize:n.options?.chunkSize}))}},cl=1e3,dx=["avc","hevc","vp9","av1"],px=["aac","opus"],mx=2082844800,gx=["strict","offset","cross-track-offset"],zt,Gt,Da,an,We,Oe,Ms,Ss,bl,Oi,Bi,rr,ll,Df,hl,Uf,Ml,Nf,fl,Ff,Sl,Of,Ca,ul,Ln,Kn,wl,Bf,ar,Ua,Na,El,Es,cr,Ra,dl,zf=class{constructor(n){if(Qt(this,ll),Qt(this,hl),Qt(this,Ml),Qt(this,fl),Qt(this,Sl),Qt(this,Ca),Qt(this,Ln),Qt(this,wl),Qt(this,ar),Qt(this,Na),Qt(this,Es),Qt(this,Ra),Qt(this,zt,void 0),Qt(this,Gt,void 0),Qt(this,Da,void 0),Qt(this,an,void 0),Qt(this,We,null),Qt(this,Oe,null),Qt(this,Ms,Math.floor(Date.now()/1e3)+mx),Qt(this,Ss,[]),Qt(this,bl,1),Qt(this,Oi,[]),Qt(this,Bi,[]),Qt(this,rr,!1),ee(this,ll,Df).call(this,n),n.video=nr(n.video),n.audio=nr(n.audio),n.fastStart=nr(n.fastStart),this.target=n.target,Be(this,zt,{firstTimestampBehavior:"strict",...n}),n.target instanceof xl)Be(this,Gt,new lx(n.target));else if(n.target instanceof Rf)Be(this,Gt,new yl(n.target));else if(n.target instanceof cx)Be(this,Gt,new ux(n.target));else throw new Error(`Invalid target: ${n.target}`);ee(this,fl,Ff).call(this),ee(this,hl,Uf).call(this)}addVideoChunk(n,t,e,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(t&&typeof t!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(n.byteLength);n.copyTo(s),this.addVideoChunkRaw(s,n.type,e??n.timestamp,n.duration,t,i)}addVideoChunkRaw(n,t,e,i,s,r){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(ee(this,Ra,dl).call(this),!O(this,zt).video)throw new Error("No video track declared.");if(typeof O(this,zt).fastStart=="object"&&O(this,We).samples.length===O(this,zt).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${O(this,zt).fastStart.expectedVideoChunks}).`);let o=ee(this,Ca,ul).call(this,O(this,We),n,t,e,i,s,r);if(O(this,zt).fastStart==="fragmented"&&O(this,Oe)){for(;O(this,Bi).length>0&&O(this,Bi)[0].decodeTimestamp<=o.decodeTimestamp;){let c=O(this,Bi).shift();ee(this,Ln,Kn).call(this,O(this,Oe),c)}o.decodeTimestamp<=O(this,Oe).lastDecodeTimestamp?ee(this,Ln,Kn).call(this,O(this,We),o):O(this,Oi).push(o)}else ee(this,Ln,Kn).call(this,O(this,We),o)}addAudioChunk(n,t,e){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(t&&typeof t!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,e??n.timestamp,n.duration,t)}addAudioChunkRaw(n,t,e,i,s){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(ee(this,Ra,dl).call(this),!O(this,zt).audio)throw new Error("No audio track declared.");if(typeof O(this,zt).fastStart=="object"&&O(this,Oe).samples.length===O(this,zt).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${O(this,zt).fastStart.expectedAudioChunks}).`);let r=ee(this,Ca,ul).call(this,O(this,Oe),n,t,e,i,s);if(O(this,zt).fastStart==="fragmented"&&O(this,We)){for(;O(this,Oi).length>0&&O(this,Oi)[0].decodeTimestamp<=r.decodeTimestamp;){let o=O(this,Oi).shift();ee(this,Ln,Kn).call(this,O(this,We),o)}r.decodeTimestamp<=O(this,We).lastDecodeTimestamp?ee(this,Ln,Kn).call(this,O(this,Oe),r):O(this,Bi).push(r)}else ee(this,Ln,Kn).call(this,O(this,Oe),r)}finalize(){if(O(this,rr))throw new Error("Cannot finalize a muxer more than once.");if(O(this,zt).fastStart==="fragmented"){for(let t of O(this,Oi))ee(this,Ln,Kn).call(this,O(this,We),t);for(let t of O(this,Bi))ee(this,Ln,Kn).call(this,O(this,Oe),t);ee(this,Na,El).call(this,!1)}else O(this,We)&&ee(this,ar,Ua).call(this,O(this,We)),O(this,Oe)&&ee(this,ar,Ua).call(this,O(this,Oe));let n=[O(this,We),O(this,Oe)].filter(Boolean);if(O(this,zt).fastStart==="in-memory"){let t;for(let i=0;i<2;i++){let s=Ea(n,O(this,Ms)),r=O(this,Gt).measureBox(s);t=O(this,Gt).measureBox(O(this,an));let o=O(this,Gt).pos+r+t;for(let c of O(this,Ss)){c.offset=o;for(let{data:f}of c.samples)o+=f.byteLength,t+=f.byteLength}if(o<2**32)break;t>=2**32&&(O(this,an).largeSize=!0)}let e=Ea(n,O(this,Ms));O(this,Gt).writeBox(e),O(this,an).size=t,O(this,Gt).writeBox(O(this,an));for(let i of O(this,Ss))for(let s of i.samples)O(this,Gt).write(s.data),s.data=null}else if(O(this,zt).fastStart==="fragmented"){let t=O(this,Gt).pos,e=ex(n);O(this,Gt).writeBox(e);let i=O(this,Gt).pos-t;O(this,Gt).seek(O(this,Gt).pos-4),O(this,Gt).writeU32(i)}else{let t=O(this,Gt).offsets.get(O(this,an)),e=O(this,Gt).pos-t;O(this,an).size=e,O(this,an).largeSize=e>=2**32,O(this,Gt).patchBox(O(this,an));let i=Ea(n,O(this,Ms));if(typeof O(this,zt).fastStart=="object"){O(this,Gt).seek(O(this,Da)),O(this,Gt).writeBox(i);let s=t-O(this,Gt).pos;O(this,Gt).writeBox(m1(s))}else O(this,Gt).writeBox(i)}ee(this,Es,cr).call(this),O(this,Gt).finalize(),Be(this,rr,!0)}};zt=new WeakMap;Gt=new WeakMap;Da=new WeakMap;an=new WeakMap;We=new WeakMap;Oe=new WeakMap;Ms=new WeakMap;Ss=new WeakMap;bl=new WeakMap;Oi=new WeakMap;Bi=new WeakMap;rr=new WeakMap;ll=new WeakSet;Df=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof Fa))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!dx.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let t=n.video.rotation;if(typeof t=="number"&&![0,90,180,270].includes(t))throw new TypeError(`Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(t)&&(t.length!==9||t.some(e=>typeof e!="number")))throw new TypeError(`Invalid video transformation matrix: ${t.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!px.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!gx.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};hl=new WeakSet;Uf=function(){if(O(this,Gt).writeBox(p1({holdsAvc:O(this,zt).video?.codec==="avc",fragmented:O(this,zt).fastStart==="fragmented"})),Be(this,Da,O(this,Gt).pos),O(this,zt).fastStart==="in-memory")Be(this,an,rl(!1));else if(O(this,zt).fastStart!=="fragmented"){if(typeof O(this,zt).fastStart=="object"){let n=ee(this,Ml,Nf).call(this);O(this,Gt).seek(O(this,Gt).pos+n)}Be(this,an,rl(!0)),O(this,Gt).writeBox(O(this,an))}ee(this,Es,cr).call(this)};Ml=new WeakSet;Nf=function(){if(typeof O(this,zt).fastStart!="object")return;let n=0,t=[O(this,zt).fastStart.expectedVideoChunks,O(this,zt).fastStart.expectedAudioChunks];for(let e of t)e&&(n+=8*Math.ceil(2/3*e),n+=4*e,n+=12*Math.ceil(2/3*e),n+=4*e,n+=8*e);return n+=4096,n};fl=new WeakSet;Ff=function(){if(O(this,zt).video&&Be(this,We,{id:1,info:{type:"video",codec:O(this,zt).video.codec,width:O(this,zt).video.width,height:O(this,zt).video.height,rotation:O(this,zt).video.rotation??0,decoderConfig:null},timescale:O(this,zt).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),O(this,zt).audio&&(Be(this,Oe,{id:O(this,zt).video?2:1,info:{type:"audio",codec:O(this,zt).audio.codec,numberOfChannels:O(this,zt).audio.numberOfChannels,sampleRate:O(this,zt).audio.sampleRate,decoderConfig:null},timescale:O(this,zt).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),O(this,zt).audio.codec==="aac")){let n=ee(this,Sl,Of).call(this,2,O(this,zt).audio.sampleRate,O(this,zt).audio.numberOfChannels);O(this,Oe).info.decoderConfig={codec:O(this,zt).audio.codec,description:n,numberOfChannels:O(this,zt).audio.numberOfChannels,sampleRate:O(this,zt).audio.sampleRate}}};Sl=new WeakSet;Of=function(n,t,e){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(t),r=e,o="";o+=n.toString(2).padStart(5,"0"),o+=s.toString(2).padStart(4,"0"),s===15&&(o+=t.toString(2).padStart(24,"0")),o+=r.toString(2).padStart(4,"0");let c=Math.ceil(o.length/8)*8;o=o.padEnd(c,"0");let f=new Uint8Array(o.length/8);for(let d=0;d<o.length;d+=8)f[d/8]=parseInt(o.slice(d,d+8),2);return f};Ca=new WeakSet;ul=function(n,t,e,i,s,r,o){let c=i/1e6,f=(i-(o??0))/1e6,d=s/1e6,a=ee(this,wl,Bf).call(this,c,f,n);return c=a.presentationTimestamp,f=a.decodeTimestamp,r?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:c,decodeTimestamp:f,duration:d,data:t,size:t.byteLength,type:e,timescaleUnitsToNextSample:Un(d,n.timescale)}};Ln=new WeakSet;Kn=function(n,t){O(this,zt).fastStart!=="fragmented"&&n.samples.push(t);let e=Un(t.presentationTimestamp-t.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=Un(t.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,O(this,zt).fastStart!=="fragmented"){let o=Ia(n.timeToSampleTable);o.sampleCount===1?(o.sampleDelta=r,o.sampleCount++):o.sampleDelta===r?o.sampleCount++:(o.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let c=Ia(n.compositionTimeOffsetTable);c.sampleCompositionTimeOffset===e?c.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e})}}else n.lastTimescaleUnits=0,O(this,zt).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:Un(t.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e}));n.lastSample=t;let i=!1;if(!n.currentChunk)i=!0;else{let s=t.presentationTimestamp-n.currentChunk.startTimestamp;if(O(this,zt).fastStart==="fragmented"){let r=O(this,We)??O(this,Oe),o=O(this,zt).minFragmentDuration??1;n===r&&t.type==="key"&&s>=o&&(i=!0,ee(this,Na,El).call(this))}else i=s>=.5}i&&(n.currentChunk&&ee(this,ar,Ua).call(this,n),n.currentChunk={startTimestamp:t.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(t)};wl=new WeakSet;Bf=function(n,t,e){let i=O(this,zt).firstTimestampBehavior==="strict",s=e.lastDecodeTimestamp===-1;if(i&&s&&t!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(O(this,zt).firstTimestampBehavior==="offset"||O(this,zt).firstTimestampBehavior==="cross-track-offset"){e.firstDecodeTimestamp===void 0&&(e.firstDecodeTimestamp=t);let o;O(this,zt).firstTimestampBehavior==="offset"?o=e.firstDecodeTimestamp:o=Math.min(O(this,We)?.firstDecodeTimestamp??1/0,O(this,Oe)?.firstDecodeTimestamp??1/0),t-=o,n-=o}if(t<e.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${e.lastDecodeTimestamp*1e6} to ${t*1e6}).`);return e.lastDecodeTimestamp=t,{presentationTimestamp:n,decodeTimestamp:t}};ar=new WeakSet;Ua=function(n){if(O(this,zt).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),O(this,Ss).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Ia(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),O(this,zt).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=O(this,Gt).pos;for(let t of n.currentChunk.samples)O(this,Gt).write(t.data),t.data=null;ee(this,Es,cr).call(this)}};Na=new WeakSet;El=function(n=!0){if(O(this,zt).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let t=[O(this,We),O(this,Oe)].filter(c=>c&&c.currentChunk);if(t.length===0)return;let e=f1(this,bl)._++;if(e===1){let c=Ea(t,O(this,Ms),!0);O(this,Gt).writeBox(c)}let i=O(this,Gt).pos,s=Sf(e,t);O(this,Gt).writeBox(s);{let c=rl(!1),f=0;for(let a of t)for(let u of a.currentChunk.samples)f+=u.size;let d=O(this,Gt).measureBox(c)+f;d>=2**32&&(c.largeSize=!0,d=O(this,Gt).measureBox(c)+f),c.size=d,O(this,Gt).writeBox(c)}for(let c of t){c.currentChunk.offset=O(this,Gt).pos,c.currentChunk.moofOffset=i;for(let f of c.currentChunk.samples)O(this,Gt).write(f.data),f.data=null}let r=O(this,Gt).pos;O(this,Gt).seek(O(this,Gt).offsets.get(s));let o=Sf(e,t);O(this,Gt).writeBox(o),O(this,Gt).seek(r);for(let c of t)c.finalizedChunks.push(c.currentChunk),O(this,Ss).push(c.currentChunk),c.currentChunk=null;n&&ee(this,Es,cr).call(this)};Es=new WeakSet;cr=function(){O(this,Gt)instanceof yl&&O(this,Gt).flush()};Ra=new WeakSet;dl=function(){if(O(this,rr))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Ce=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},Ts=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;function Qe(n,t){let e=new sa({canvas:n,antialias:!0,alpha:!0,preserveDrawingBuffer:!!window.__keep,powerPreference:"low-power"});e.setPixelRatio(t.man?1:Math.min(window.devicePixelRatio||1,1.75)),e.outputColorSpace=Te,e.toneMapping=Yc,e.toneMappingExposure=t.ex||1.15,e.shadowMap.enabled=!!t.sh,e.shadowMap.type=qc;let i=new ra,s=new Je(t.fov||38,1,.05,200);i.add(new va(t.sky||16777215,t.gnd||8943450,t.hemi||1.5));let r=new ya(t.sun||16773590,t.di||2.6);if(r.position.set(...t.sp||[6,9,7]),t.sh){r.castShadow=!0,r.shadow.mapSize.set(1024,1024);let g=t.sh;Object.assign(r.shadow.camera,{left:-g,right:g,top:g,bottom:-g,near:.5,far:60}),r.shadow.bias=-6e-4,r.shadow.normalBias=.03}i.add(r),t.sh&&i.add(r.target);let o=0,c=!1,f=null,d=0,a=()=>{let g=t.man?t.man.w:n.clientWidth||320,m=t.man?t.man.h:n.clientHeight||320;e.setSize(g,m,!1),s.aspect=g/m,s.updateProjectionMatrix()},u=()=>{c||e.render(i,s)},l=g=>{if(o=0,c)return;let m=Math.min(.05,(g-(d||g))/1e3);d=g;let y=f?f(m,g):!1;u(),y&&!document.hidden?o=requestAnimationFrame(l):d=0},h=()=>{!o&&!c&&!t.man&&(o=requestAnimationFrame(l))},p=new ResizeObserver(()=>{a(),h()});t.man||p.observe(n);let x=()=>{document.hidden||h()};return document.addEventListener("visibilitychange",x),a(),{r:e,s:i,c:s,sun:r,draw:u,wake:h,step(g){f&&f(g),u()},set:g=>{f=g,h()},end(){c=!0,cancelAnimationFrame(o),p.disconnect(),document.removeEventListener("visibilitychange",x),i.traverse(g=>{g.geometry&&g.geometry.dispose(),g.material&&(Array.isArray(g.material)?g.material:[g.material]).forEach(m=>{m.map&&m.map.dispose(),m.dispose()})}),e.dispose();try{e.forceContextLoss()}catch{}}}}var Z=(n,t)=>new Li(Object.assign({color:n,roughness:.75,metalness:.02},t||{})),J=(n,t,e,i,s)=>{let r=new ce(n,t);return r.position.set(e||0,i||0,s||0),r.castShadow=!0,r.receiveShadow=!0,r};function Cs(n){let t=new Tt,e=Z(16777215,{roughness:.35}),i=Z(n||14753096,{roughness:.4}),s=J(new $e(.12,.8,6,18),e);s.rotation.x=Math.PI/2,t.add(s);let r=(f,d,a,u,l,h,p)=>{let x=new Ee;x.moveTo(0,d),x.lineTo(f,d-l*.9),x.lineTo(f,d-l*1.35),x.lineTo(0,d-l*.8),x.closePath();let g=J(new Ae(x,{depth:.02,bevelEnabled:!1}),p);return g.rotation.x=Math.PI/2,g.position.y=h,g};[1,-1].forEach(f=>{let d=r(.72,.18,0,0,.38,0,e);d.scale.x=f,t.add(d);let a=r(.27,-.32,0,0,.2,.05,e);a.scale.x=f,t.add(a);let u=J(new Wt(.05,.045,.18,12),i,f*.3,-.07,.02);u.rotation.x=Math.PI/2,t.add(u)});let o=new Ee;o.moveTo(-.26,0),o.lineTo(-.5,.34),o.lineTo(-.6,.34),o.lineTo(-.52,0),o.closePath();let c=J(new Ae(o,{depth:.025,bevelEnabled:!1}),i,0,.06,0);return c.rotation.y=-Math.PI/2,t.add(c),t.traverse(f=>{f.material&&(f.material.side=be)}),t}function xx(n,t){let e=Qe(n,{man:t.man,fov:34,hemi:1.7,gnd:3900100,di:2.2,sp:[3,3,4]}),{s:i,c:s}=e,r=document.createElement("canvas");r.width=2048,r.height=1024;let o=r.getContext("2d"),c=o.createLinearGradient(0,0,0,1024);c.addColorStop(0,"#bfe6fb"),c.addColorStop(.2,"#2f9fdc"),c.addColorStop(.5,"#0f7fc4"),c.addColorStop(.8,"#2f9fdc"),c.addColorStop(1,"#dff3fd"),o.fillStyle=c,o.fillRect(0,0,2048,1024),o.strokeStyle="rgba(255,255,255,.16)",o.lineWidth=1.5;for(let K=0;K<24;K++)o.beginPath(),o.moveTo(K*2048/24,0),o.lineTo(K*2048/24,1024),o.stroke();for(let K=1;K<12;K++)o.beginPath(),o.moveTo(0,K*1024/12),o.lineTo(2048,K*1024/12),o.stroke();let f=K=>[(K[1]+180)/360*2048,(90-K[0])/180*1024],d=K=>{o.beginPath();let at=null,xt=0;K.forEach((Rt,j)=>{let V=Rt[1]+xt;at!==null&&(V-at>200?(xt-=360,V-=360):V-at<-200&&(xt+=360,V+=360)),at=V;let tt=f([Rt[0],V]);j?o.lineTo(tt[0],tt[1]):o.moveTo(tt[0],tt[1])}),o.closePath()};t.land.forEach(K=>{o.save(),o.translate(5,7),d(K),o.fillStyle="rgba(3,55,95,.35)",o.fill(),o.restore(),[0,2048,-2048].forEach(at=>{o.save(),o.translate(at,0),d(K),o.fillStyle="#7ecb6b",o.fill(),o.strokeStyle="#2f7d3b",o.lineWidth=4,o.lineJoin="round",o.stroke(),o.restore()})});let a=new Pn(r);a.colorSpace=Te,a.anisotropy=4;let u=new Tt;i.add(u),u.add(new ce(new Yt(1,72,48),new Li({map:a,roughness:.62})));let l=new ce(new Yt(1.07,48,32),new Le({color:10215679,transparent:!0,opacity:.24,side:Ve,depthWrite:!1}));i.add(l);let h=(K,at)=>{let xt=K[0]*Math.PI/180,Rt=K[1]*Math.PI/180;return new F(Math.cos(xt)*Math.cos(Rt),Math.sin(xt),-Math.cos(xt)*Math.sin(Rt)).multiplyScalar(at||1)},p=h([19,73]),x=h(t.to),g=Math.max(.05,p.angleTo(x)),m=p.clone().cross(x).normalize(),y=(K,at)=>p.clone().applyAxisAngle(m,g*K).multiplyScalar(1.012+Math.sin(Math.PI*K)*Math.min(.3,g*.22)*(at===0?0:1)),v=[];for(let K=0;K<=80;K++)v.push(y(K/80));let _=new ga(new ms(v),160,Math.min(.007,.004+g*.002),8),I=new ce(_,new Le({color:16765503}));_.setDrawRange(0,0),u.add(I);let C=_.index.count,M=(K,at)=>{let xt=new Tt,Rt=new ce(new Yt(.028,20,14),Z(at,{roughness:.3}));Rt.position.y=.085;let j=new ce(new Ge(.016,.075,14),Z(at));return j.rotation.x=Math.PI,j.position.y=.038,xt.add(Rt,j),xt.position.copy(K),xt.quaternion.setFromUnitVectors(new F(0,1,0),K.clone().normalize()),u.add(xt),xt},A=Math.min(1,.35+g*.7);M(p,16742938).scale.setScalar(A);let S=M(x,14753096),b=Cs();u.add(b);let w=.17*Math.min(1,.3+g*.75),E=0,L=!1,D=0,W=0,B=0,$=()=>{let K=Ts(Math.min(1,E)),at=y(Math.min(.999,K)),xt=y(Math.min(1,K+.004)),Rt=at.clone().normalize(),j=xt.clone().sub(at).normalize();j.lengthSq()<.5&&j.copy(m.clone().cross(Rt));let V=new F().crossVectors(Rt,j).normalize();j.crossVectors(V,Rt);let tt=xt.clone().sub(at).normalize();b.quaternion.setFromRotationMatrix(new pe().makeBasis(V,Rt,j)),b.position.copy(at).addScaledVector(Rt,.03);let it=Math.min(1,E*9,(1.02-E)*9+.15);b.scale.setScalar(w*Math.max(.25,it)),_.setDrawRange(0,Math.floor(C*K/6)*6),S.scale.setScalar(A*(E<1?.6:1+.25*Math.max(0,1-(E-1)*5)));let ct=y(Math.min(1,K),0).normalize(),It=Math.sin(Math.PI*Math.min(1,E)),Lt=2.35+Math.min(1.5,g*.75)*It+.55+Math.min(.5,g*.4),ne=ct.clone().cross(new F(0,1,0)).normalize(),st=ct.clone().applyAxisAngle(new F(0,1,0),D).applyAxisAngle(ne,W-.24),ft=s.aspect<1?1/Math.max(.62,s.aspect):1;s.position.copy(st.multiplyScalar(1+(Lt-1)*ft)),s.lookAt(ct.clone().multiplyScalar(.28)),l.position.set(0,0,0),e.sun.position.copy(s.position).add(new F(1.4,1.8,1))},N=Ce()&&!t.man?.01:3.4,Y=!1;return e.set(K=>(E<1.25&&(E+=K/N,E>=1&&!L&&(L=!0,t.done&&t.done())),D+=B,B*=.92,$(),E<1.25||Y||Math.abs(B)>5e-4)),$(),pi(n,(K,at,xt)=>{Y=xt,D-=K*.006,W=Math.max(-.7,Math.min(.9,W-at*.005)),B=xt?-K*.004:B,e.wake()}),{end:e.end,step:e.step,again(){E=0,L=!1,D=W=B=0,e.wake()}}}function pi(n,t){let e=!1,i=0,s=0;n.style.touchAction="pan-y",n.addEventListener("pointerdown",o=>{e=!0,i=o.clientX,s=o.clientY;try{n.setPointerCapture(o.pointerId)}catch{}t(0,0,!0)}),n.addEventListener("pointermove",o=>{e&&(t(o.clientX-i,o.clientY-s,!0),i=o.clientX,s=o.clientY)});let r=()=>{e&&(e=!1,t(0,0,!1))};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r)}function ke(n){let t=(f,d,a,u,l,h,p,x)=>{let g=J(new Bt(f,d,a),Z(u,x),l,(h||0)+d/2,p);return n.add(g),g},e=(f,d,a,u,l,h,p,x,g)=>{let m=J(new Wt(f,d,a,x||28),Z(u,g),l,(h||0)+a/2,p);return n.add(m),m},i=(f,d,a,u)=>{let l=new F(...f),h=new F(...d),p=h.clone().sub(l),x=J(new Bt(a,p.length(),a),Z(u,{roughness:.5,metalness:.25}));return x.position.copy(l).addScaledVector(p,.5),x.quaternion.setFromUnitVectors(new F(0,1,0),p.normalize()),n.add(x),x},s=(f,d,a,u,l,h,p,x)=>{let g=J(new Wt(x||.02,1,d,4,1),Z(u),l,(h||0)+d/2,p);return g.geometry.rotateY(Math.PI/4),g.scale.set(f/1.414,1,a/1.414),n.add(g),g},r=(f,d,a,u,l,h)=>{let p=J(new Yt(f,24,18),Z(d,h),a,u,l);return n.add(p),p};return{b:t,cy:e,bar:i,roof:s,sp:r,tree:(f,d,a,u)=>{if(a=a||1,e(.05*a,.07*a,.35*a,8145441,f,0,d,8),u==="palm"){e(.04*a,.07*a,1*a,10119738,f,0,d,8);for(let l=0;l<7;l++){let h=J(new Ge(.09*a,.62*a,5),Z(3120708),f+Math.cos(l*.9)*.24*a,1*a,d+Math.sin(l*.9)*.24*a);h.rotation.set(Math.sin(l*.9)*1.9,0,-Math.cos(l*.9)*1.9),h.scale.z=.35,n.add(h)}}else u==="pine"?[0,1,2].forEach(l=>n.add(J(new Ge((.4-.1*l)*a,.5*a,12),Z(2255674),f,(.45+.27*l)*a,d))):(r(.32*a,u==="sakura"?16361668:5025616,f,.55*a,d),r(.22*a,u==="sakura"?16499414:6732650,f+.17*a,.72*a,d+.08*a))},water:(f,d,a)=>{let l=new Ee,h=24;for(let x=0;x<=h;x++){let g=f+(d-f)*x/h,m=Math.sqrt(Math.max(0,3.2*3.2-g*g));x?l.lineTo(m,g):l.moveTo(m,g)}for(let x=h;x>=0;x--){let g=f+(d-f)*x/h;l.lineTo(-Math.sqrt(Math.max(0,10.240000000000002-g*g)),g)}l.closePath();let p=J(new Ae(l,{depth:.02,bevelEnabled:!1}),Z(a,{roughness:.12,metalness:.2}),0,.03,0);p.rotation.x=Math.PI/2,p.castShadow=!1,n.add(p)},g:n}}var As={France:n=>{let e=[[0,1.05],[.35,.86],[.8,.66],[1.3,.5],[1.32,.5],[2,.3],[2.5,.21],[2.52,.21],[3.6,.09],[4.5,.05]],i=r=>{for(let o=1;o<e.length;o++)if(r<=e[o][0]){let c=e[o-1],f=e[o],d=(r-c[0])/(f[0]-c[0]||1);return c[1]+(f[1]-c[1])*d}return .05},s=[[1,1],[1,-1],[-1,-1],[-1,1]];for(let r=1;r<e.length;r++)s.forEach(o=>{let c=e[r-1],f=e[r],d=.16-.012*r;f[0]-c[0]<.1||n.bar([o[0]*c[1],c[0],o[1]*c[1]],[o[0]*f[1],f[0],o[1]*f[1]],d,10120003)});for(let r=.55;r<4.3;r+=r<1.3?.38:.27){let o=i(r),c=i(r+.27);s.forEach((f,d)=>{let a=s[(d+1)%4];n.bar([f[0]*o,r,f[1]*o],[a[0]*o,r,a[1]*o],.035,10120003),(r>1.3||r<1.1)&&(n.bar([f[0]*o,r,f[1]*o],[a[0]*c,r+.27,a[1]*c],.024,10120003),n.bar([a[0]*o,r,a[1]*o],[f[0]*c,r+.27,f[1]*c],.024,10120003))})}for(let r=0;r<4;r++){let o=J(new rn(.62,.045,8,28,Math.PI),Z(10120003,{metalness:.25}),0,.42,0),c=new Tt;c.add(o),o.position.set(0,.12,.86),c.rotation.y=r*Math.PI/2,n.g.add(c)}n.b(1.24,.11,1.24,8673338,0,1.27,0),n.b(.6,.09,.6,8673338,0,2.47,0),n.b(.22,.14,.22,8673338,0,4.4,0),n.cy(.012,.02,.5,8673338,0,4.5,0,8),s.forEach(r=>n.b(.34,.12,.34,14075822,r[0]*1.05,0,r[1]*1.05)),[-2.2,-1.7,1.7,2.2].forEach(r=>[-1.6,0,1.6].forEach(o=>n.tree(r,o,.85))),n.b(.9,.02,5,15325364,0,0,0)},UAE:n=>{let e={metalness:.18,roughness:.25};n.g.userData.sc=.84;let i=[[.62,.9],[.55,.75],[.47,.72],[.39,.7],[.31,.68],[.23,.66],[.15,.6]],s=0;i.forEach((o,c)=>{for(let f=0;f<3;f++){let d=f*2.094+.5,a=s+o[1]*(1-.12*((c+f)%3));n.cy(o[0]*.5,o[0]*.52,a,11127776,Math.cos(d)*o[0]*.62,0,Math.sin(d)*o[0]*.62,16,e)}s+=o[1]}),n.cy(.13,.3,s+.1,14149359,0,0,0,18,e),n.cy(.01,.08,1.1,15266294,0,s+.1,0,10,e);for(let o=0;o<i.length;o++);[[-1.8,1.2,.5],[-1.3,1.8,.42],[1.5,1.5,.5],[2,1,.44],[1.4,.8,.4,1.4],[-2.1,.7,.45,1.2],[-1.2,.9,.4,-1.5],[1.7,1.9,.42,-1.4]].forEach((o,c)=>n.b(o[2],o[1],o[2],[15258541,10273749,14268810,13163492][c%4],o[0],0,o[3]||-.6,{roughness:.4,metalness:.2}));let r=J(new Mn(1.1,40),Z(2795986,{roughness:.12,metalness:.3}),0,.025,1.75);r.rotation.x=-Math.PI/2,n.g.add(r),[-1.7,-.9,1,1.8].forEach(o=>n.tree(o,2.3,.7,"palm"))},"Indonesia (Bali)":n=>{n.b(2.1,.24,2.1,9208952,0,0,0),n.b(1.7,.22,1.7,11887946,0,.24,0),n.b(1.05,.75,1.05,10571059,0,.46,0),n.b(.36,.55,.06,15119690,0,.46,.54);let t=1.2;for(let i=0;i<7;i++){let s=1.75-i*.2;n.roof(s,.3,s,3878953,0,t,0,.42),n.b(s*.42,.16,s*.42,11879983,0,t+.28,0),t+=.42}n.cy(.02,.07,.35,15119690,0,t,0,10);let e=J(new Mn(2.75,48),Z(3121080,{roughness:.1,metalness:.25}),0,.02,0);e.rotation.x=-Math.PI/2,n.g.add(e),[-1,1].forEach(i=>{[.5,.9,1.3,1.7].forEach((r,o)=>n.b(.2,r,.42,10244928,i*(1.02-o*.18),0,1.9)),n.tree(i*2.2,.9,1.1,"palm"),n.tree(i*2.1,-1.2,1.25,"palm")}),n.b(.5,.06,1.2,12037016,0,.03,1.5)},Singapore:n=>{[-1.35,0,1.35].forEach(i=>{for(let s=0;s<2;s++){let r=n.b(.55,3,.28,15331058,i,0,s?.3:-.18,{roughness:.35});r.rotation.x=s?-.085:.05}for(let s=0;s<11;s++){n.b(.57,.05,.02,3899041,i,.25+s*.25,-.34+s*.012,{metalness:.4,roughness:.2});let r=n.b(.57,.09,.02,3899041,i,.22+s*.25,.56-s*.023,{metalness:.4,roughness:.2})}});let t=new Ee;t.moveTo(-2.2,0),t.quadraticCurveTo(0,.55,2.5,.1),t.quadraticCurveTo(2.1,-.28,0,-.3),t.quadraticCurveTo(-1.9,-.28,-2.2,0);let e=J(new Ae(t,{depth:.2,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04}),Z(16317180),0,3.2,.05);e.rotation.x=Math.PI/2,n.g.add(e);for(let i=0;i<7;i++)n.sp(.1,5025616,-1.5+i*.5,3.3,.05);for(let i=0;i<7;i++){let s=-1.1+i*.36,r=J(new Ge(.17,1,10),Z(16777215,{roughness:.4}),1.7+Math.sin(s)*.42,.42,1.6+Math.cos(s)*.12);r.rotation.z=-s*.75,r.scale.z=.5,n.g.add(r)}n.water(1.3,3.19,2792647),[-2.1,-1.5,-.9].forEach(i=>n.tree(i,1,.7,"palm"))},Thailand:n=>{n.b(3,.2,2.2,15525076,0,0,0),n.b(2.3,.18,1.5,16183523,0,.2,0),n.b(1.7,.95,1,16447212,0,.38,0);for(let t=0;t<6;t++)[-.62,.62].forEach(e=>n.cy(.05,.06,.95,14263584,-1+t*.4,.38,e,12,{metalness:.5,roughness:.3}));[[2.5,1.75,.75,1.3,12730636],[1.95,1.4,.7,1.62,1409085],[1.35,1.05,.6,1.95,12730636]].forEach(t=>{let e=new Ee;e.moveTo(-t[1]/2,0),e.quadraticCurveTo(-.12,t[2]*.35,0,t[2]),e.quadraticCurveTo(.12,t[2]*.35,t[1]/2,0),e.closePath();let i=J(new Ae(e,{depth:t[0],bevelEnabled:!1}),Z(t[4],{side:be}),-t[0]/2,t[3],0);i.rotation.y=Math.PI/2,n.g.add(i),[1,-1].forEach(s=>{let r=J(new Ge(.05,.45,8),Z(15119141,{metalness:.6,roughness:.25}),s*t[0]/2,t[3]+t[2]+.12,0);r.rotation.z=-s*.45,n.g.add(r)})}),[[-2.1,.3],[2.1,.3]].forEach(t=>{let e={metalness:.65,roughness:.22};n.cy(.5,.55,.2,14723100,t[0],0,t[1],28,e),n.cy(.36,.46,.25,15119141,t[0],.2,t[1],28,e);let i=n.sp(.36,15119141,t[0],.62,t[1],e);i.scale.y=1.1,n.cy(.14,.2,.16,14723100,t[0],.95,t[1],20,e),n.cy(.01,.12,1.1,15119141,t[0],1.1,t[1],16,e)}),n.b(.5,.06,.7,14076854,0,0,1.3),[-1.6,1.6].forEach(t=>n.tree(t,1.6,.9))},"United Kingdom":n=>{n.b(.9,2.6,.9,13805670,0,0,0);for(let i=0;i<4;i++)[-.46,.46].forEach(s=>n.b(.07,2.6,.04,11830858,-.3+i*.2,0,s)),[-.46,.46].forEach(s=>n.b(.04,2.6,.07,11830858,s,0,-.3+i*.2));[.6,1.25,1.9].forEach(i=>n.b(.98,.07,.98,11830858,0,i,0)),n.b(1.05,.85,1.05,14859642,0,2.6,0);for(let i=0;i<4;i++){let s=new Tt,r=J(new Wt(.36,.36,.05,36),Z(16776692,{roughness:.3}),0,3.02,.53);r.rotation.x=Math.PI/2,s.add(r);let o=J(new rn(.37,.035,8,36),Z(2568511),0,3.02,.55);s.add(o);let c=J(new Bt(.035,.2,.02),Z(1120295),.06,3.07,.57);c.rotation.z=-.7;let f=J(new Bt(.03,.29,.02),Z(1120295),0,3.15,.57);s.add(c,f),s.rotation.y=i*Math.PI/2,n.g.add(s)}n.roof(1.12,.5,1.12,4610155,0,3.45,0,.5),n.b(.5,.3,.5,14859642,0,3.92,0),n.roof(.62,.85,.62,4610155,0,4.2,0,.01),n.cy(.01,.015,.35,15119141,0,5,0,8),n.b(2.6,.95,.8,13805670,1.75,0,-.1),n.roof(2.7,.4,.85,5991292,1.75,.95,-.1,.55);for(let i=0;i<7;i++)n.b(.16,.55,.03,5915942,.75+i*.33,.2,.31),n.roof(.12,.32,.12,11830858,.6+i*.36,.95,.32,.01);n.water(1.5,3.19,5939133),n.b(.95,.42,.36,14032678,-1.5,.1,1.05,{roughness:.35}),n.b(.93,.13,.37,2042167,-1.5,.3,1.05),n.b(.95,.13,.36,14032678,-1.5,.43,1.05),n.b(.93,.13,.37,2042167,-1.5,.54,1.05),n.b(.95,.07,.36,14032678,-1.5,.66,1.05),[-.3,.3].forEach(i=>{let s=n.cy(.09,.09,.4,1118481,-1.5+i,0,1.05,16);s.position.y=.1,s.rotation.x=Math.PI/2}),[-2.2,-1.5].forEach(i=>n.tree(i,-.9,1))},"United States":n=>{n.water(-1.7,2.3,3315136),[-1.35,1.35].forEach(s=>{[-.24,.24].forEach(r=>n.b(.15,3.3,.15,13124395,s,0,r)),[.95,1.6,2.3,3.05].forEach(r=>n.b(.13,.16,.5,13124395,s,r,0)),n.b(.55,.2,.85,12169894,s,0,0)}),n.b(5.5,.1,.52,13124395,0,.92,0),n.b(5.5,.02,.44,4937059,0,1.02,0);let e=s=>{let r=Math.abs(s);return r<1.35?1.25+s*s/(1.35*1.35)*2:3.25-(r-1.35)/1.4*2.15};[-.24,.24].forEach(s=>{for(let r=0;r<44;r++){let o=-2.75+r*.125,c=o+.125;n.bar([o,e(o),s],[c,e(c),s],.045,13124395),r%2===0&&e(o)>1.1&&n.bar([o,1,s],[o,e(o),s],.016,13124395)}}),[-2.7,2.7].forEach(s=>{n.sp(.72,7248463,s*.86,0,-.85).scale.set(.85,1,1),n.sp(.5,8367707,s*.92,0,.6)}),[[-.6,16436245],[.2,16777215],[.9,2450411]].forEach((s,r)=>n.b(.22,.1,.12,s[1],s[0],1.04,r%2?.1:-.1));let i=J(new Ge(.22,.7,3),Z(16777215),.1,.55,1.3);i.scale.z=.12,n.g.add(i),n.b(.5,.12,.2,16777215,.05,.03,1.3)},Japan:n=>{let t=J(new Wt(.42,2.3,2.5,40,1),Z(5797800),-1,1.2,-2.1);n.g.add(t);let e=J(new Wt(.4,.98,.82,40,1),Z(16777215),-1,2.07,-2.1);e.scale.set(1.03,1,1.03),n.g.add(e);let i=.25;n.b(1.9,.25,1.9,12169892,.45,0,.2);for(let r=0;r<5;r++){let o=1.1-r*.11;n.b(o,.42,o,16775146,.45,i,.2),[-1,1].forEach(c=>[-1,1].forEach(f=>n.b(.08,.42,.08,12597547,.45+c*o/2,i,.2+f*o/2))),n.b(o+.06,.06,o+.06,12597547,.45,i+.36,.2),n.roof(o*1.85,.3,o*1.85,3424847,.45,i+.42,.2,.45),i+=.64}n.cy(.03,.05,.8,13212206,.45,i+.05,.2,10,{metalness:.5});for(let r=0;r<6;r++)n.cy(.09-.008*r,.09-.008*r,.03,13212206,.45,i+.2+r*.09,.2,14,{metalness:.5});let s=14039599;[-1.95,-.85].forEach(r=>n.cy(.07,.085,1.25,s,r,0,1.5,14)),n.b(1.7,.12,.16,s,-1.4,1.22,1.5),n.b(1.9,.07,.2,2829099,-1.4,1.34,1.5),n.b(1.25,.09,.1,s,-1.4,.92,1.5),[[1.9,1.4],[2.1,.2],[1.5,2],[-2.2,.2],[-.3,2.1]].forEach(r=>n.tree(r[0],r[1],1.1,"sakura"))},Egypt:n=>{[[.3,-.7,2.7,2.3],[-1.7,.1,1.6,1.35],[1.9,.75,1.05,.85]].forEach((e,i)=>{let s=i?18:28;for(let r=0;r<s;r++){let o=e[2]*(1-r/s);n.b(o,e[3]/s,o,r%2?14463592:13607511,e[0],r*e[3]/s,e[1])}});let t=13804634;n.b(1.15,.28,.42,t,-.25,0,1.75),n.b(.8,.24,.36,t,-.35,.26,1.75),[-.14,.14].forEach(e=>n.b(.55,.13,.13,t,.45,0,1.75+e)),n.b(.32,.36,.42,13210943,.1,.42,1.75),n.sp(.15,t,.2,.68,1.75),[[-2.1,1.7],[2.2,1.8],[2.4,-.4]].forEach(e=>n.tree(e[0],e[1],.95,"palm"))},Switzerland:n=>{let t=(s,r,o,c,f)=>{let d=new Wt(.02,o,c,f||7,3),a=d.attributes.position;for(let l=0;l<a.count;l++){let h=a.getY(l);if(h<c/2-.05){let p=1+.13*Math.sin(Math.atan2(a.getZ(l),a.getX(l))*3+s*3+h*3);a.setX(l,a.getX(l)*p),a.setZ(l,a.getZ(l)*p)}}d.computeVertexNormals(),n.g.add(J(d,Z(7439258,{flatShading:!0}),s,c/2,r));let u=J(new Wt(.02,o*.42,c*.4,f||7,1),Z(16777215,{flatShading:!0}),s,c*.81,r);u.scale.set(1.08,1,1.08),n.g.add(u)};t(0,-1.5,1.75,3.9),t(-1.8,-1.4,1.25,2.5),t(1.85,-1.3,1.35,2.8);let e=J(new Mn(.95,40),Z(3843017,{roughness:.08,metalness:.3}),1.1,.025,1.55);e.rotation.x=-Math.PI/2,e.scale.y=.65,n.g.add(e);let i=(s,r,o)=>{n.b(1*o,.3*o,.8*o,15327956,s,0,r),n.b(1.05*o,.42*o,.85*o,10117687,s,.3*o,r),[-.25,.25].forEach(a=>{n.b(.17*o,.17*o,.02,16774084,s+a*o,.42*o,r+.43*o)}),n.b(.98*o,.04,.1*o,8014374,s,.34*o,r+.48*o);let c=new Ee;c.moveTo(-.7*o,0),c.lineTo(0,.45*o),c.lineTo(.7*o,0),c.lineTo(.62*o,-.03),c.lineTo(0,.37*o),c.lineTo(-.62*o,-.03),c.closePath();let f=J(new Ae(c,{depth:1.15*o,bevelEnabled:!1}),Z(7028514),s,.7*o,r-.57*o);n.g.add(f);let d=new Ee;d.moveTo(-.52*o,0),d.lineTo(0,.34*o),d.lineTo(.52*o,0),n.g.add(J(new Ae(d,{depth:.83*o,bevelEnabled:!1}),Z(10117687),s,.7*o,r-.42*o))};i(-1.1,.85,1),i(-2.1,1.6,.62),[[-.1,.2],[.4,.5],[2.2,.4],[2.4,1.5],[-2.3,.4],[-1.9,.2],[.1,2.3]].forEach((s,r)=>n.tree(s[0],s[1],.95+.12*(r%3),"pine"))},Italy:n=>{let i=new Tt,s=ke(i),r=(f,d,a,u,l)=>{for(let h=u;h<l;h++){let p=h/28*Math.PI*2,x=Math.cos(p)*f,g=Math.sin(p)*f,m=J(new Bt(.13,a,.24),Z(14465418),x,d+a/2,g);m.rotation.y=-p,i.add(m);let y=p+Math.PI/28,v=J(new Bt(.08,a*.96,f*.18),Z(7031339),Math.cos(y)*(f-.12),d+a/2,Math.sin(y)*(f-.12));v.rotation.y=-y,i.add(v);let _=J(new Bt(.26,a*.26,f*.235),Z(14465418),Math.cos(y)*f,d+a*.87,Math.sin(y)*f);_.rotation.y=-y,i.add(_)}};r(1.9,.1,.55,0,28),r(1.9,.65,.55,0,28),r(1.9,1.2,.55,8,28),r(1.9,1.75,.42,13,26),[1.55,1.3,1.05].forEach((f,d)=>{let a=J(new Wt(f,f,.85-.25*d,48,1,!0),Z(13214066,{side:be}),0,.1+(.85-.25*d)/2,0);i.add(a)});let o=J(new Wt(1.02,1.02,.12,40),Z(14929308),0,.12,0);i.add(o);let c=J(new Wt(2.12,2.18,.1,56),Z(13349001),0,.05,0);i.add(c),i.scale.set(1.12,1,.88),n.g.add(i),[[-2.5,1.4],[2.5,1.5],[2.6,-.9],[-2.6,-.8]].forEach(f=>{n.cy(.03,.2,1.3,3107644,f[0],.15,f[1],12),n.sp(.2,3107644,f[0],.3,f[1])})},Malaysia:n=>{let t={metalness:.5,roughness:.24};[-.75,.75].forEach(i=>{[[.52,2.3],[.45,.55],[.36,.45],[.26,.35],[.16,.25]].reduce((s,r,o)=>{n.cy(r[0],r[0],r[1],12833500,i,s,0,16,t);let c=Math.round(r[1]/.16);for(let f=0;f<c;f++)n.cy(r[0]+.025,r[0]+.025,.05,o%2?15660279:9415096,i,s+f*.16+.05,0,16,t);for(let f=0;f<8;f++)o<2&&n.cy(.09,.09,r[1],14411500,i+Math.cos(f*.785)*r[0],s,Math.sin(f*.785)*r[0],10,t);return s+r[1]},0),n.sp(.09,15265522,i,3.98,0,t),n.cy(.01,.05,.75,15265522,i,3.95,0,10,t)}),n.b(1,.09,.2,15068658,0,1.55,0,t),n.bar([-.5,1.05,0],[0,1.55,0],.05,14411500),n.bar([.5,1.05,0],[0,1.55,0],.05,14411500),n.b(2.7,.4,1.1,14278370,0,0,.05);let e=J(new Mn(.8,36),Z(3122375,{roughness:.1,metalness:.3}),0,.025,1.7);e.rotation.x=-Math.PI/2,e.scale.x=1.7,n.g.add(e),[-2.2,-1.7,1.7,2.2].forEach((i,s)=>n.tree(i,1.1+s%2*.6,.85,s%2?"palm":"")),[[-2.1,1.2],[2.1,1.5],[2,.9]].forEach((i,s)=>n.b(.5,i[1],.5,[14865080,11124940,13942688][s],i[0],0,-1.1+(s===2?.9:0)))}},Vf={UAE:[16769968,15189646],Egypt:[16768926,14858605],Japan:[16636902,10275196],Switzerland:[13625851,8830818],"United States":[13888762,8826461],Thailand:[16769720,10274164],"Indonesia (Bali)":[16769218,8370270]};function _x(n,t){let e=As[t.n],i=Vf[t.n]||[14086139,9815407],s=Qe(n,{man:t.man,sh:5.2,fov:33,sky:i[0],gnd:i[1],hemi:1.45,di:3,sp:[5,8,6]}),{s:r,c:o}=s,c=new Tt;r.add(c);let f=J(new Wt(3.25,3.25,.18,72),Z(i[1]),0,-.09,0);f.castShadow=!1,c.add(f);let d=J(new Wt(3.24,2.95,.42,72),Z(9067060),0,-.39,0);c.add(d);let a=ke(c);if(e){let V=new Tt;c.add(V);let tt=ke(V);e(tt),V.userData.sc&&V.scale.setScalar(V.userData.sc)}else[[-1.7,1.3],[-1,2.1],[-.3,1.5],[1.1,1.9],[1.8,1.1]].forEach((V,tt)=>a.b(.58,V[1],.58,[15258541,11126742,15775904,12113576,13943272][tt],V[0],0,-1.1+tt%2*.4,{roughness:.5})),[-2.2,-1.4,1.5,2.3].forEach(V=>a.tree(V,1,.95)),a.cy(.045,.055,3.3,14212579,0,0,.6,14,{metalness:.5,roughness:.3}),a.sp(.09,15119141,0,3.34,.6);let u=null;if(!e&&t.flag){let V=new Pn(t.flag);V.colorSpace=Te,u=new ce(new bn(1.8,1.2,24,8),new Li({map:V,side:be,roughness:.7})),u.position.set(.95,2.62,.6),u.castShadow=!0,c.add(u)}let l=[];c.traverse(V=>{if(V.material&&V.material.color&&V!==d){let tt=V.material.color;V.userData.k0||(V.userData.k0=tt.clone(),V.userData.gr=tt.g>tt.r*1.02&&tt.g>tt.b*1.18,l.push(V))}});let h=420,p=new Float32Array(h*3);for(let V=0;V<h;V++){let tt=Math.random()*6.283,it=Math.sqrt(Math.random())*3.1;p[V*3]=Math.cos(tt)*it,p[V*3+1]=Math.random()*5.4,p[V*3+2]=Math.sin(tt)*it}let x=new Ie;x.setAttribute("position",new ie(p,3));let g=new la(x,new Ys({color:16777215,size:.085,transparent:!0,opacity:.95}));g.visible=!1,r.add(g);let m=new Float32Array(h*6),y=new Ie;y.setAttribute("position",new ie(m,3));let v=new ca(y,new qs({color:6000568,transparent:!0,opacity:.75}));v.visible=!1,r.add(v);let _=new ce(new Yt(.34,24,18),new Le({color:16774870})),I=new ce(new Yt(.42,24,18),new Le({color:16765503}));_.position.set(-2.3,4.35,-3),I.position.set(2.5,4.35,-3),_.visible=I.visible=!1,r.add(_,I);let C=r.children.filter(V=>V.isHemisphereLight)[0],M=C.intensity,A=s.sun.intensity,S="",b=!1,w=new qt(16777215),E=new qt(14256427),L=(V,tt)=>{S=V,b=tt,l.forEach(ct=>{let It=ct.material.color;It.copy(ct.userData.k0),ct.userData.gr&&V==="s"&&It.lerp(w,.82),ct.userData.gr&&V==="c"&&It.lerp(E,.3),ct.userData.gr&&V==="h"&&It.lerp(new qt(14206554),.16);let Lt=ct.material.emissive;Lt&&!ct.userData.e0&&(ct.userData.e0=Lt.clone(),ct.userData.ei=ct.material.emissiveIntensity),Lt&&(tt&&!ct.userData.gr?(Lt.copy(ct.userData.k0).multiply(new qt(16757850)),ct.material.emissiveIntensity=.26):(Lt.copy(ct.userData.e0),ct.material.emissiveIntensity=ct.userData.ei))}),g.visible=V==="s",v.visible=V==="r"||V==="w",v.material.opacity=V==="r"?.85:.55,_.visible=tt,I.visible=!tt&&(V==="h"||V==="m");let it=V==="r"||V==="w"?.72:V==="s"?.88:1;C.intensity=M*it*(tt?.3:1),C.color.set(tt?8362713:i[0]),s.sun.intensity=A*(V==="r"||V==="w"?.35:V==="s"?.6:1)*(tt?.22:1),s.sun.color.set(tt?10336511:16773590),Rt=Y+(xt?0:13),xt&&D(.4),s.wake()},D=V=>{if(g.visible){let tt=x.attributes.position;for(let it=0;it<h;it++){let ct=tt.getY(it)-V*(.55+it%5*.08);ct<0&&(ct=5.4),tt.setY(it,ct),tt.setX(it,tt.getX(it)+Math.sin(Y*1.4+it)*.0022)}tt.needsUpdate=!0}if(v.visible){let tt=y.attributes.position,it=S==="r"?h:h*.6|0;for(let ct=0;ct<h;ct++){p[ct*3+1]-=V*(6+ct%4*.6),p[ct*3+1]<0&&(p[ct*3+1]=5.2);let It=ct<it?0:99;tt.setXYZ(ct*2,p[ct*3],p[ct*3+1]+It,p[ct*3+2]),tt.setXYZ(ct*2+1,p[ct*3]-.03,p[ct*3+1]+.24+It,p[ct*3+2])}tt.needsUpdate=!0}},W=[];c.traverse(V=>{V.userData.spin&&W.push(...V.userData.spin)});let B=Cs();B.scale.setScalar(.62),r.add(B);let $=-.55,N=.3,Y=0,K=!1,at=0,xt=Ce()&&!t.man,Rt=xt?0:7,j=()=>{let tt=11.5*(1+((o.aspect<1?1/Math.max(.62,o.aspect):1)-1)*.62);o.position.set(Math.sin($)*Math.cos(N)*tt,1.75+Math.sin(N)*tt,Math.cos($)*Math.cos(N)*tt),o.lookAt(0,1.75,0)};return s.set(V=>{Y+=V;let tt=Math.min(1,Y/Rt||1);D(V),W.forEach(ct=>{ct.rotation.z+=V*.9}),!K&&Y<Rt&&Y<7&&($+=V*.32*(1-tt*tt)),$+=at,at*=.92,B.visible=Y<Rt;let it=Y*.85;if(B.position.set(Math.cos(it)*3.2,4.1+Math.sin(it*1.3)*.25,Math.sin(it)*3.2),B.rotation.set(0,-it,.28,"YXZ"),u){let ct=u.geometry.attributes.position;for(let It=0;It<ct.count;It++){let Lt=ct.getX(It)+.9;ct.setZ(It,Math.sin(Lt*3.2-Y*4)*.11*Lt/1.8)}ct.needsUpdate=!0,u.geometry.computeVertexNormals()}return j(),Y<Rt||K||Math.abs(at)>5e-4}),j(),pi(n,(V,tt,it)=>{K=it,$-=V*.009,N=Math.max(.05,Math.min(1.15,N+tt*.006)),at=it?-V*.005:at,s.wake()}),{end:s.end,step:s.step,draw:s.draw,real:!!e,weather:L}}var{X:cn,L:Oa}=Mf(J,Z,Cs);Object.keys(Oa).forEach(n=>{As[n]=t=>Oa[n][1](cn(t))});var Hf={France:"Eiffel Tower, Paris",UAE:"Burj Khalifa, Dubai","Indonesia (Bali)":"Water temple, Bali",Singapore:"Marina Bay Sands",Thailand:"Golden temple, Bangkok","United Kingdom":"Big Ben, London","United States":"Golden Gate Bridge, San Francisco",Japan:"Mount Fuji and pagoda",Egypt:"Pyramids of Giza",Switzerland:"Alps and chalets",Italy:"Colosseum, Rome",Malaysia:"Petronas Towers, Kuala Lumpur"};Object.keys(Oa).forEach(n=>{Hf[n]=Oa[n][0]});function di(n,t,e){let i=new Tt,s=J(new $e(.24,.42,6,18),Z(n),0,.78,0);i.add(s),[-.1,.1].forEach(o=>{let c=J(new $e(.075,.34,4,10),Z(3359061),o,.25,0);i.add(c)}),[-1,1].forEach(o=>{let c=J(new $e(.065,.36,4,10),Z(n),o*.3,.82,.05);c.rotation.set(-.35,0,o*.16),i.add(c)}),i.add(J(new Yt(.21,24,18),Z(t),0,1.4,0));let r=J(new Yt(.225,24,18,0,Math.PI*2,0,1.45),Z(e),0,1.43,-.02);return i.add(r),i}function vx(n,t){let e=Qe(n,{sh:7,fov:36,sky:16777215,gnd:15259836,hemi:1.55,di:2.3,sp:[3,9,8]}),{s:i,c:s}=e,r=4.2,o=J(new bn(40,16),Z(15655887),8,0,2);o.rotation.x=-Math.PI/2,o.castShadow=!1,i.add(o);let c=J(new Bt(40,5,.2),Z(16446438),8,2.5,-1.7);c.castShadow=!1,i.add(c);let f=J(new Bt(40,.35,.22),Z(12720219),8,3.35,-1.66);f.castShadow=!1,i.add(f);let d=[7153881,165063,15357964,1013358,12458077],a=[14262374,13010498,14724201,12154943,14262374];for(let v=0;v<5;v++){let _=new Tt;_.position.x=v*r,i.add(_);let I=ke(_);I.b(2.3,.95,.75,16777215,0,0,-.2),I.b(2.4,.09,.9,d[v],0,.95,-.2),I.b(2.3,.12,.76,d[v],0,.42,-.2);let C=document.createElement("canvas");C.width=512,C.height=200;let M=C.getContext("2d");M.fillStyle="#"+new qt(d[v]).getHexString(),M.fillRect(0,0,512,200),M.fillStyle="#fff",M.beginPath(),M.arc(86,100,56,0,7),M.fill(),M.fillStyle="#"+new qt(d[v]).getHexString(),M.font="800 74px 'Baloo 2',sans-serif",M.textAlign="center",M.textBaseline="middle",M.fillText(String(v+1),86,107),M.fillStyle="#fff";let A=58;M.textAlign="left";do A-=2,M.font="700 "+A+"px 'Baloo 2','Noto Sans Devanagari',sans-serif";while(M.measureText(t.l[v]).width>330&&A>24);M.fillText(t.l[v],164,106);let S=new Le({map:new Pn(C)});S.map.colorSpace=Te;let b=new ce(new bn(2.3,.9),S);if(b.position.set(0,2.72,-1.52),_.add(b),v!==2){let w=di(d[v],a[v],v%2?2824978:1118481);w.position.set(.05,.14,-.95),_.add(w)}if(v===0&&(I.b(.42,.62,.34,3359061,.75,1.04,-.2),I.b(.3,.2,.02,8246268,.75,1.38,-.02,{emissive:3718648,emissiveIntensity:.5}),I.b(.17,.24,.01,16777215,.75,1.02,0)),v===1){for(let w=0;w<6;w++){let E=I.b(.46,.012,.6,w%2?16777215:16775126,.35,1.04+w*.014,-.15);E.rotation.y=(w-3)*.05}I.b(.3,.04,.42,1981066,.85,1.04,-.1)}if(v===2){I.b(1.5,1.22,.05,16777215,0,1.04,-.9);let w=1.5;I.cy(.02,.03,1.45,3359061,1.15,0,1.05,10),[-1,1].forEach(D=>I.bar([1.15,.8,1.05],[1.15+D*.3,0,1.3],.03,3359061));let E=I.b(.34,.26,.26,1120295,1.15,1.42,1.05);E.rotation.y=.75;let L=J(new Wt(.1,.1,.18,20),Z(4674921),1.02,1.55,.91);L.rotation.set(Math.PI/2,0,.75,"YXZ"),_.add(L)}if(v===3&&(I.b(.5,.14,.42,2042167,.55,1.04,-.05),I.b(.38,.02,.3,3462041,.55,1.18,-.05,{emissive:1096065,emissiveIntensity:1.2}),I.b(.6,.42,.04,1120295,-.05,1.14,-.4),I.b(.54,.36,.02,12248829,-.05,1.17,-.37,{emissive:8246268,emissiveIntensity:.4})),v===4){I.b(.5,.26,.4,14870768,.6,1.04,-.2),I.b(.26,.3,.01,16777215,.6,1.28,-.12);let w=I.b(.4,.03,.52,16639626,-.45,1.04,.02);w.rotation.y=.2}I.cy(.03,.03,.8,13212206,1.75,0,.9,10,{metalness:.5}),I.sp(.06,13212206,1.75,.83,.9,{metalness:.5})}let u=di(16096779,13800795,1839632),l=J(new Bt(.3,.4,.09),Z(2450411),.34,.62,.14);u.add(l),u.position.set(-1.6,0,1),i.add(u);let h=0,p=-2.6,x=0,g=Ce(),m=()=>{let _=5.4*(1+((s.aspect<1?1/Math.max(.62,s.aspect):1)-1)*.55);s.position.set(y+1.15,2.35,_+.4),s.lookAt(y,1.42,-.3),e.sun.position.set(y+3,9,8),e.sun.target.position.set(y,0,0)},y=0;return e.set(v=>{let _=h*r-(h===2?.05:.8),I=_-p;if(g)p=_;else{let S=Math.sign(I)*Math.min(Math.abs(I),v*4.2);p+=S}let C=Math.abs(_-p)>.02;x+=C?v*11:0,u.position.set(p,C?Math.abs(Math.sin(x))*.07:0,h===2&&!C?.35:1);let A=(C?Math.sign(I)*1.35:h===2?.45:Math.PI)-u.rotation.y;return u.rotation.y+=A*Math.min(1,v*9),y+=(h*r-y)*(g?1:Math.min(1,v*4)),m(),C||Math.abs(h*r-y)>.004||Math.abs(A)>.02}),m(),{end:e.end,step(v){h=v,e.wake()}}}function yx(n,t,e,i){let s=document.createElement("canvas");s.width=i||512,s.height=128;let r=s.getContext("2d");r.fillStyle=t,r.beginPath(),r.roundRect?r.roundRect(4,4,s.width-8,120,34):r.rect(4,4,s.width-8,120),r.fill(),r.lineWidth=6,r.strokeStyle="#fff",r.stroke(),r.fillStyle=e||"#fff";let o=66;do o-=2,r.font="700 "+o+"px 'Baloo 2','Noto Sans Devanagari',Inter,sans-serif";while(r.measureText(n).width>s.width-56&&o>22);r.textAlign="center",r.textBaseline="middle",r.fillText(n,s.width/2,68);let c=new Pn(s);return c.colorSpace=Te,new Le({map:c,transparent:!0,side:be,toneMapped:!1})}var wn=(n,t,e,i,s,r,o,c)=>{let f=new ce(new bn(e,i),yx(n,t,c,Math.round(128*e/i)));return f.position.set(s,r,o),f},lr=n=>"#"+new qt(n).getHexString(),En=(n,t,e)=>{let i=(e||1)/Math.max(.55,n.aspect);return i>1?1+(i-1)*(t===void 0?1:t):1};function Gf(){let n=new Tt,t=2467914,e=1474618,i=new Tt;n.add(i);let s=J(new Yt(.42,30,22),Z(t,{roughness:.6}),0,.62,0);s.scale.set(.92,1.28,.88),i.add(s);let r=J(new Yt(.34,28,20),Z(16638023,{roughness:.6}),0,.55,.13);r.scale.set(.85,1.15,.85),i.add(r);let o=new Tt;o.position.set(0,1.2,.03),i.add(o),o.add(J(new Yt(.34,30,22),Z(t,{roughness:.6}),0,.1,0)),[-1,1].forEach(g=>{let m=J(new Yt(.125,22,16),Z(16777215,{roughness:.2}),g*.14,.17,.25);o.add(m),o.add(J(new Yt(.06,16,12),Z(1120295,{roughness:.1}),g*.135,.17,.352)),o.add(J(new Yt(.02,8,8),Z(16777215),g*.115,.195,.405));let y=J(new Yt(.075,16,12),Z(16478597),g*.255,.03,.2);o.add(y)});let c=[-1,1].map(g=>{let m=J(new Yt(.133,22,16),Z(t,{roughness:.6}),g*.14,.17,.25);return m.scale.y=.02,o.add(m),m}),f=J(new Yt(.13,20,16),Z(16347926,{roughness:.35}),0,.04,.35);f.scale.set(.85,.75,1.15),o.add(f);let d=J(new Ge(.06,.16,14),Z(16347926,{roughness:.35}),0,-.05,.47);d.rotation.x=Math.PI-.25,o.add(d);let a=new Tt;a.position.set(0,-.03,.28),o.add(a);let u=J(new Yt(.085,16,12),Z(12730636),0,-.03,.07);u.scale.set(.9,.55,1.1),a.add(u),[-.09,0,.09].forEach((g,m)=>{let y=J(new Ge(.05,.24,10),Z([14753096,16436245,2450411][m]),g,.47,-.08);y.rotation.set(-.35,0,-g*3),o.add(y)});let l=new Tt;l.position.set(0,.33,.02),o.add(l),l.add(J(new Wt(.24,.21,.13,24),Z(1976922),0,.06,0));let h=J(new Wt(.27,.27,.03,24,1,!1,-1.1,2.2),Z(725040),0,0,.05);l.add(h),l.add(J(new Yt(.05,14,10),Z(16436245,{metalness:.5,roughness:.3}),0,.07,.225));let p=[-1,1].map(g=>{let m=new Tt;m.position.set(g*.36,.88,-.02),i.add(m);let y=J(new Yt(.3,22,16),Z(e),g*.06,-.28,0);y.scale.set(.32,1.12,.75),m.add(y);let v=J(new Yt(.22,20,14),Z(2450411),g*.09,-.44,-.04);v.scale.set(.3,1,.7),m.add(v);let _=J(new Yt(.13,16,12),Z(16436245),g*.11,-.6,-.05);return _.scale.set(.3,1,.7),m.add(_),m});[-.08,0,.08].forEach((g,m)=>{let y=J(new $e(.05,.5,4,10),Z([2450411,14753096,1474618][m]),g,.12,-.42);y.rotation.x=.85,i.add(y)}),[-1,1].forEach(g=>{i.add(J(new Wt(.03,.03,.16,8),Z(16096779),g*.15,.08,.05)),[-.05,0,.05].forEach(m=>{let y=J(new $e(.022,.1,3,8),Z(16096779),g*.15+m,.015,.11);y.rotation.x=Math.PI/2,i.add(y)})});let x={fly:0,talk:0,dance:0,t:0};return{g:n,st:x,tick(g){x.t+=g;let m=x.t,y=x.fly,v=x.dance;p.forEach((I,C)=>{let M=C?1:-1;I.rotation.z=M*(.12+y*(1.15+Math.sin(m*22)*.75)+v*(1.2+Math.sin(m*9)*.6)+(x.talk?.12+Math.sin(m*5+C)*.1:0))}),a.rotation.x=x.talk?Math.max(0,Math.sin(m*15))*.5+.05:0,o.rotation.y=v?Math.sin(m*6)*.35:Math.sin(m*.9)*.14,o.rotation.z=v?Math.sin(m*9)*.22:x.talk?Math.sin(m*3.1)*.07:Math.sin(m*.7)*.04,i.position.y=y?Math.sin(m*22)*.02:v?Math.abs(Math.sin(m*9))*.26:Math.sin(m*2)*.012,i.rotation.y=v?Math.sin(m*4.5)*.9:0,i.rotation.x=y*.35;let _=m%3.6<.13;c.forEach(I=>{I.scale.y=_?1:.02})}}}function bx(n,t){let e=Qe(n,{man:t.man,sh:2.4,fov:30,sky:16777215,gnd:12574912,hemi:1.7,di:2.3,sp:[2.5,4,4]}),{s:i,c:s}=e,r=Gf();i.add(r.g);let o=new ce(new Mn(.62,32),new Le({color:3877475,transparent:!0,opacity:.18}));o.rotation.x=-Math.PI/2,o.position.y=.003,i.add(o);let c=-3.2,f=1.4,d=0,a="fly",u=0,l=!0;Ce()&&!t.man&&(c=0,f=0,a="");let h=()=>{s.position.set(0,1.15,4.7*En(s,.35)),s.lookAt(0,.92,0)};return e.set(p=>{let x=r.st;return a==="fly"&&(c+=(d-c)*Math.min(1,p*3.2),f+=(0-f)*Math.min(1,p*2.4),x.fly=Math.min(1,Math.abs(d-c)*1.6+f*1.2),Math.abs(d-c)<.03&&f<.03&&(c=d,f=0,x.fly=0,a="")),r.g.position.set(c,f,0),r.g.rotation.y=a==="fly"?.9*Math.min(1,Math.abs(d-c)):0,o.position.x=c,o.material.opacity=.18/(1+f*2),u>0&&(u-=p,u<=0&&(x.talk=0,x.dance=0)),r.tick(p),h(),l&&!Ce()}),h(),{end:e.end,step:e.step,talk(p){r.st.talk=1,r.st.dance=0,u=p||4,e.wake()},quiet(){r.st.talk=0,u=0},dance(p){r.st.dance=1,r.st.talk=0,u=p||5,e.wake()},fly(){Ce()||(c=-3,f=1.5,a="fly",e.wake())}}}var Tl=[["check",-2.9,.9,12458077],["fees",-1.15,-1.35,1013358],["gate",1.55,-1.35,7153881],["risk",.45,.95,12730636],["help",2.95,.95,223649],["fly",5.9,.4,11817737]];function Mx(n,t){let e=Qe(n,{sh:8.5,fov:30,sky:15398655,gnd:14272416,hemi:1.55,di:2.7,sp:[-5,10,7]}),{s:i,c:s}=e,r=new Tt;i.add(r);let o=cn(ke(r)),c=t.l||{},f=o.b(19,.2,11,10276730,1.2,-.4,0);o.b(9.6,.22,5.4,15985368,0,-.2,0);for(let E=0;E<9;E++)for(let L=0;L<5;L++)(E+L)%2&&o.b(1.06,.01,1.06,15129024,-4.26+E*1.066,.02,-2.13+L*1.066);o.b(9.6,2.5,.16,16644334,0,0,-2.7),o.b(.16,2.5,5.4,16248800,-4.8,0,0),o.b(9.7,.16,.24,7153881,0,2.5,-2.7),o.b(.24,.16,5.5,7153881,-4.8,2.5,0);for(let E=0;E<5;E++)o.b(.95,1.15,.04,10410229,-.2+E*1.05,.85,-2.6,{roughness:.1,metalness:.2});[-3.75,-2.9,-2.05].forEach((E,L)=>{o.b(.72,.62,.5,16777215,E,0,.1),o.b(.78,.08,.56,12458077,E,.62,.1),o.b(.3,.24,.03,2042167,E,.72,.2);let D=di([12458077,14362487,10295117][L],13010498,1839632);D.scale.setScalar(.72),D.position.set(E,0,-.35),r.add(D)}),o.b(.35,.42,.2,2450411,-3.3,0,.75),o.b(.3,.36,.2,16096779,-2.4,0,.8),o.b(2.1,1.15,.12,1120295,-1.85,1.05,-2.52);for(let E=0;E<5;E++)o.b(.7,.09,.02,16436245,-2.4,1.18+E*.19,-2.45),o.b(.45,.09,.02,8246268,-1.62,1.18+E*.19,-2.45),o.b(.22,.09,.02,[4906624,4906624,16281969,4906624,16436245][E],-1.08,1.18+E*.19,-2.45);o.b(.08,1.05,.08,4674921,-1.85,0,-2.5),o.b(1.1,1.75,.14,7153881,2.55,0,-2.58),o.b(.8,1.5,.16,3018853,2.55,0,-2.57),[1.2,2.1,3].forEach(E=>{for(let L=0;L<3;L++)o.b(.24,.07,.28,2450411,E+L*.28-.3,.3,-1.15),o.b(.24,.3,.06,2450411,E+L*.28-.3,.36,-1.28);o.b(.8,.05,.06,6583435,E-.02,.22,-1.15)}),o.b(1.05,.72,.6,16777215,.45,0,.1),o.b(1.1,.08,.66,12730636,.45,.72,.1),o.b(1.05,1,.03,12576507,.45,.8,.36,{transparent:!0,opacity:.35,roughness:.1});let d=di(1981066,14724201,1118481);d.scale.setScalar(.76),d.position.set(.45,0,-.35),r.add(d),o.b(.12,.95,.4,12730636,-.35,0,.75),o.b(.12,.95,.4,12730636,1.25,0,.75),o.cy(.62,.62,.6,16777215,2.95,0,.15,32),o.cy(.68,.68,.08,223649,2.95,.6,.15,32);let a=Gf();a.g.scale.setScalar(.62),a.g.position.set(2.95,.68,.1),r.add(a.g),o.b(5.6,.06,10.6,7041664,7.6,-.2,0);for(let E=0;E<9;E++)o.b(.12,.02,.65,16777215,8.9,-.13,-4.7+E*1.15);let u=Cs(12458077);u.scale.setScalar(2.6),u.position.set(6.6,.55,.2),u.rotation.y=Math.PI,r.add(u),o.cy(.32,.42,2.6,15985368,5.1,-.2,-4.1,20),o.cy(.75,.5,.5,8246268,5.1,2.4,-4.1,20,{metalness:.2,roughness:.15}),o.cy(.8,.8,.1,12458077,5.1,2.9,-4.1,20),o.b(.7,.35,.4,16096779,5.2,-.1,2.6),o.b(.3,.3,.4,16777215,5.6,-.1,2.6),[[-6.5,2],[-6.9,.2],[-6.4,-2],[-6.9,-3.8],[-3,-4.4],[0,-4.6],[2.6,-4.4],[-5.6,4],[-2.4,4.6],[1,4.7],[3.6,4.4]].forEach((E,L)=>o.tree(E[0],E[1],1.25,L%3===0?"palm":"")),r.traverse(E=>{E.isMesh&&E.position.y}),o.b(8,.03,1,13155752,-.4,-.19,3.9),[-2.2,.7].forEach((E,L)=>{o.b(.95,.26,.46,L?16777215:16436245,E,-.05,3.9),o.b(.52,.22,.42,2042167,E-.03,.21,3.9),[-.3,.3].forEach(D=>{let W=o.cy(.12,.12,.5,1118481,E+D,-.17,3.9,14);W.rotation.x=Math.PI/2,W.position.y=-.05})});let l=[];t.bare||Tl.forEach(E=>{let L=E[0]==="fly"?2.3:E[0]==="fees"||E[0]==="gate"?2.35:1.95,D=E[0]==="fees"||E[0]==="gate"?-2.35:E[0]==="fly"?.2:.1,W=E[0]==="fees"?-1.85:E[0]==="gate"?2.55:E[1]+(E[0]==="fly"?.7:0),B=wn(c[E[0]]||E[0],lr(E[3]),2.1,.52,W,L,D);B.userData.id=E[0],B.material.depthTest=!1,B.renderOrder=9,i.add(B),l.push(B)});let h=di(16096779,13800795,1839632);h.scale.setScalar(.86),h.add(J(new Bt(.3,.4,.09),Z(2450411),.34,.62,.14)),i.add(h);let p={x:-.6,z:3},x={x:p.x,z:p.z},g=0,m=null,y=null,v=0,_=0,I=0,C=!1,M=0;h.position.set(p.x,0,p.z),t.bare&&(h.visible=!0);let A=()=>{let E=1+(En(s,1,1.42)-1)*(1-v*.75),L=v,D=m?{x:x.x,z:x.z}:{x:1.05,z:.1},W=(15.6-L*7.6)*E,B=-.42+_,$=.62-.1*L,N=1.05+(D.x-1.05)*L,Y=.1+(D.z-1.1)*L;s.position.set(N+Math.sin(B)*Math.cos($)*W,Math.sin($)*W+.4,Y+Math.cos(B)*Math.cos($)*W),s.lookAt(N,.5,Y),l.forEach(K=>K.quaternion.copy(s.quaternion))};e.set(E=>{M+=E;let L=x.x-p.x,D=x.z-p.z,W=Math.hypot(L,D),B=!1;if(W>.04){B=!0;let N=Math.min(W,E*(Ce()?99:3.6));p.x+=L/W*N,p.z+=D/W*N,g+=E*12,h.rotation.y=Math.atan2(L,D)}else if(y){let N=y;y=null,h.rotation.y=Math.PI,N()}h.position.set(p.x,B?Math.abs(Math.sin(g))*.06:0,p.z);let $=m?1:0;return v+=($-v)*Math.min(1,E*2.2),_+=I,I*=.9,a.tick(E),A(),B||C||Math.abs($-v)>.004||Math.abs(I)>5e-4||M<9}),A();let S=new xs,b=new dt,w=0;return pi(n,(E,L,D)=>{C=D,_=Math.max(-.9,Math.min(1.2,_-E*.006)),w+=Math.abs(E)+Math.abs(L),M=0,e.wake()}),n.addEventListener("pointerdown",()=>{w=0}),n.addEventListener("click",E=>{if(w>8)return;let L=n.getBoundingClientRect();b.set((E.clientX-L.left)/L.width*2-1,-((E.clientY-L.top)/L.height*2-1)),S.setFromCamera(b,s);let D=S.intersectObjects(l)[0];D&&t.pick&&t.pick(D.object.userData.id)}),{end:e.end,draw:e.draw,spots(){return Tl.map(E=>{let L=E[0]==="fees"||E[0]==="gate"?-2.35:.1,D=E[0]==="fly"?1.5:E[0]==="fees"||E[0]==="gate"?2:1.6,W=new F(E[0]==="fees"?-1.85:E[0]==="gate"?2.55:E[1]+(E[0]==="fly"?.7:0),D,L).project(s);return[E[0],+(50+W.x*50).toFixed(1),+(50-W.y*50).toFixed(1)]})},go(E,L){let D=Tl.filter(W=>W[0]===E)[0];m=E,x={x:D[1],z:D[2]+(D[2]<0?.35:.6)},E==="fly"&&(x={x:4.55,z:1.4}),y=L||null,M=0,e.wake()},home(){m=null,M=0,e.wake()}}}function Sx(n,t){let e=Qe(n,{sh:7,fov:34,sky:15004927,gnd:9420650,hemi:1.5,di:2.7,sp:[-4,9,6]}),{s:i,c:s}=e,r=new Tt;i.add(r);let o=cn(ke(r));o.b(16,.2,60,10473591,0,-.2,-16);let c=[],f=t.l.length;for(let w=0;w<=f;w++)c.push(new F(w===0?0:Math.sin(w*1.75)*1.75,.02,2.5-w*4.4));let d=new ms(c,!1,"catmullrom",.6),a=150,u=(w,E,L)=>{let D=[],W=[];for(let N=0;N<=a;N++){let Y=d.getPoint(N/a),K=d.getTangent(N/a),at=-K.z,xt=K.x;if(D.push(Y.x+at*w,E,Y.z+xt*w,Y.x-at*w,E,Y.z-xt*w),N<a){let Rt=N*2;W.push(Rt,Rt+1,Rt+2,Rt+1,Rt+3,Rt+2)}}let B=new Ie;B.setAttribute("position",new ie(D,3)),B.setIndex(W),B.computeVertexNormals();let $=new ce(B,Z(L,{side:be,roughness:.9}));$.receiveShadow=!0,r.add($)};u(.78,.012,16774095),u(.62,.02,6583435);for(let w=2;w<a;w+=5){let E=d.getPoint(w/a),L=d.getTangent(w/a),D=o.b(.06,.01,.26,16638023,E.x,.024,E.z);D.rotation.y=Math.atan2(L.x,L.z)}let l=w=>d.getPoint(w/f),h=[1013358,12458077,7153881,12730636,223649,11817737,1409085,14753096],p=[],x=w=>w%2?-1:1;for(let w=0;w<=f;w++){let E=l(w),L=E.x+x(w)*1.55,D=E.z;if(w===0){o.gab(1.1,.8,.9,.5,15980964,11879724,-1.75,0,2.3,.5),o.tree(-2.7,2.6,1.1),o.tree(-1.2,1,.8);continue}let W=h[(w-1)%8],B=o.cy(.92,1,.14,W,L,0,D,32),$=new Tt;$.position.set(L,.14,D),r.add($);let N=cn(ke($)),Y=t.k[w-1];if(Y==="country"&&(N.sp(.42,3121116,0,.72,0),[[.2,.95,.28],[-.24,.7,.3],[.1,.5,.34]].forEach(V=>N.sp(.17,5025616,V[0],V[1],V[2])),N.cy(.05,.28,.28,8145441,0,0,0,16)),Y==="docs"){for(let tt=0;tt<7;tt++){let it=N.b(.62,.06,.8,tt%2?16777215:16773560,0,tt*.065,0);it.rotation.y=(tt-3)*.07}let V=N.b(.18,.02,.5,1483594,.02,.46,0)}if(Y==="form"&&(N.b(.7,.95,.06,16777215,0,0,0).rotation.x=-.15,[.25,.42,.6].forEach(V=>N.b(.46,.05,.02,9741240,0,V,.06-V*.12)),[.3,.36,.42].forEach((V,tt)=>N.cy(.14,.14,.06,16436245,.55,tt*.065,.3,20,{metalness:.5,roughness:.3}))),Y==="appoint"){N.b(.85,.78,.12,16777215,0,.1,0),N.b(.87,.2,.14,14753096,0,.72,0);for(let V=0;V<4;V++)for(let tt=0;tt<3;tt++)N.b(.12,.1,.02,V===2&&tt===1?1483594:13358561,-.28+V*.185,.2+tt*.16,.07)}if(Y==="bio"&&(N.b(.7,.2,.55,2042167,0,0,0),N.b(.5,.03,.38,3462041,0,.2,0,{emissive:1096065,emissiveIntensity:1.1}),N.cy(.03,.04,.8,3359061,-.5,0,-.3,10),N.b(.24,.18,.18,1120295,-.5,.8,-.3)),Y==="decision"&&(N.b(.72,.1,.95,1981066,0,0,0),N.b(.66,.02,.9,16512745,0,.1,0),N.cy(.17,.24,.26,10111774,.1,.38,.05,16),N.cy(.06,.08,.3,8141334,.1,.62,.05,12),N.sp(.13,10111774,.1,1,.05),N.b(.5,.07,.34,13114938,.1,.3,.05)),Y==="fly"){let V=Cs(12458077);V.scale.setScalar(1.5),V.position.y=.55,V.rotation.y=-.6,$.add(V)}let K=wn(w+". "+t.l[w-1],lr(W),1.6,.4,L-x(w)*.3,1.62,D);i.add(K);let at=new Tt;at.position.set(L+.75*x(w),1.05,D+.4);let xt=J(new Wt(.26,.26,.07,28),Z(1483594),0,0,0);xt.rotation.x=Math.PI/2,at.add(xt);let Rt=J(new Bt(.06,.14,.04),Z(16777215),-.07,-.03,.05);Rt.rotation.z=.75;let j=J(new Bt(.06,.27,.04),Z(16777215),.05,.02,.05);j.rotation.z=-.6,at.add(Rt,j),at.visible=!1,i.add(at),p.push({sg:K,ck:at,f:$})}for(let w=0;w<46;w++){let E=4-w*.78,L=(w%2?1:-1)*(4.1+w*7%5*.55);o.tree(L,E,.9+w*3%4*.13,w%3===1?"pine":"")}[[-4.6,-6],[5,-12],[-5,-20],[4.8,-27]].forEach((w,E)=>{let L=o.sp(1.7,8830818,w[0]*1.3,-.4,w[1]);L.scale.y=.75});let g=di(16096779,13800795,1839632),m=J(new Bt(.3,.4,.09),Z(2450411),.34,.62,.14);g.add(m),i.add(g);let y=0,v=0,_=0,I=0,C=[],M=0,A=[14753096,16436245,2450411,1483594,15485081],S=w=>{let E=d.getPoint(Math.min(1,Math.max(0,(y+.35)/f))),L=En(s,1,1.12),D=E.x*.75,W=E.z,B=6.6*L,$=new F(D+.2,3.4*L,W+B);w?s.position.copy($):s.position.lerp($,.09),s.lookAt(s.position.x*.9+E.x*.1,.75,s.position.z-B-1.3),p.forEach(N=>{N.sg.quaternion.copy(s.quaternion),N.ck.quaternion.copy(s.quaternion)})},b=0;return e.set(w=>{b+=w;let E=v-y,L=Math.abs(E)>.002;L&&(y+=Ce()?E:Math.sign(E)*Math.min(Math.abs(E),w*.62),_+=w*11);let D=Math.min(1,y/f),W=d.getPoint(D),B=d.getTangent(Math.min(.999,D));g.position.set(W.x,.03+(L?Math.abs(Math.sin(_))*.08:M>0?Math.abs(Math.sin(b*7))*.3:0),W.z);let $=L?Math.atan2(B.x*Math.sign(E),B.z*Math.sign(E)):0;g.rotation.y+=($-g.rotation.y)*Math.min(1,w*8);let N=p[Math.round(v)];return N&&!Ce()&&(N.f.rotation.y+=w*.9),M>0&&(M-=w,C.forEach(Y=>{Y.position.addScaledVector(Y.userData.v,w),Y.userData.v.y-=w*3.4,Y.rotation.x+=w*6,Y.rotation.z+=w*4,Y.position.y<.03&&(Y.position.y=.03)})),S(Ce()),L||M>0||b<10}),S(!0),{end:e.end,set(w,E){w.forEach((D,W)=>{p[W]&&(p[W].ck.visible=!!D)});let L=0;for(;L<w.length&&w[L];)L++;return v=Math.min(f,L),E&&(y=v,S(!0)),b=0,e.wake(),L},party(){if(!Ce()){C.splice(0).forEach(w=>i.remove(w));for(let w=0;w<90;w++){let E=new ce(new bn(.11,.16),new Le({color:A[w%5],side:be}));E.position.copy(g.position).add(new F(0,1.2,0)),E.userData.v=new F((Math.random()-.5)*4,2.5+Math.random()*3,(Math.random()-.5)*4),i.add(E),C.push(E)}M=5,b=0,e.wake()}}}}function wx(n){let t=Qe(n,{sh:4,fov:30,sky:16777215,gnd:14272424,hemi:1.5,di:2.4,sp:[3,6,6]}),{s:e,c:i}=t,s=new Tt;e.add(s);let r=cn(ke(s)),o=r.b(12,6,.2,15199988,0,-1,-1.8);r.b(12,1.1,.24,10466244,0,-1,-1.78),r.b(2.2,1.5,.05,12576507,1.75,1.35,-1.67),[[.65,1.35,.09,1.5],[2.85,1.35,.09,1.5],[1.75,1.35,.07,1.5]].forEach(M=>r.b(M[2],M[3],.08,16777215,M[0],M[1],-1.64)),[1.3,2.86].forEach(M=>r.b(2.3,.09,.09,16777215,1.75,M,-1.64)),r.b(1.5,1,.05,16777215,-1.8,1.6,-1.67),r.b(1.36,.86,.06,3121116,-1.8,1.67,-1.67),[[-2.1,2.15,.2],[-1.7,2.25,.16],[-1.75,1.95,.2],[-1.4,2.1,.18]].forEach(M=>{let A=r.sp(M[2],8309611,M[0],M[1],-1.65);A.scale.z=.2}),r.b(4.2,.1,1.3,10117687,0,.62,.75),r.b(4,.75,.1,8014374,0,-.12,1.25),r.b(.9,.26,.06,1981066,0,.72,1.28);for(let M=0;M<5;M++){let A=r.b(.5,.015,.66,M%2?16777215:16775126,-1.15,.72+M*.016,.8);A.rotation.y=(M-2)*.05}r.b(.36,.04,.48,1981066,.95,.72,.85),r.cy(.1,.14,.13,10111774,1.5,.72,.75,16),r.cy(.04,.05,.18,8141334,1.5,.84,.75,12),r.sp(.075,10111774,1.5,1.05,.75),r.b(.9,.62,.05,1120295,-1.75,.86,.35),r.b(.8,.52,.02,8246268,-1.75,.91,.38,{emissive:3718648,emissiveIntensity:.35}),r.b(.08,.18,.08,1120295,-1.75,.7,.35);let c=new Tt;c.position.set(0,.35,-.15),e.add(c);let f=14724201,d=1981066,a=J(new $e(.5,.55,8,24),Z(d),0,.62,0);a.scale.z=.75,c.add(a);let u=J(new Ge(.2,.5,4),Z(16777215),0,.88,.33);u.rotation.set(Math.PI-.12,Math.PI/4,0),u.scale.z=.35,c.add(u);let l=J(new Ge(.075,.5,4),Z(13114938),0,.72,.4);l.rotation.x=.05,c.add(l),[-1,1].forEach(M=>{let A=J(new $e(.13,.55,5,14),Z(d),M*.56,.55,.22);A.rotation.set(-.95,0,M*.18),c.add(A),c.add(J(new Yt(.13,16,12),Z(f),M*.46,.42,.62))}),c.add(J(new Wt(.14,.16,.2,16),Z(f),0,1.22,0));let h=new Tt;h.position.set(0,1.62,.02),c.add(h);let p=J(new Yt(.42,32,24),Z(f),0,0,0);p.scale.set(.92,1.06,.92),h.add(p);let x=J(new Yt(.44,30,20,0,Math.PI*2,0,1.35),Z(2824978),0,.05,-.05);h.add(x),[-1,1].forEach(M=>{h.add(J(new Yt(.09,14,12),Z(f),M*.39,-.02,0)),h.add(J(new Yt(.08,18,14),Z(16777215,{roughness:.2}),M*.15,.03,.335)),h.add(J(new Yt(.042,14,12),Z(1841431,{roughness:.1}),M*.147,.03,.4));let A=J(new rn(.115,.014,8,26),Z(2042167),M*.155,.03,.4);h.add(A)}),h.add(J(new Bt(.09,.014,.02),Z(2042167),0,.04,.43));let g=[-1,1].map(M=>{let A=J(new Bt(.17,.032,.04),Z(2824978),M*.155,.19,.37);return h.add(A),A});h.add(J(new Yt(.06,14,12),Z(13933144),0,-.07,.41));let m=J(new Yt(.085,18,12),Z(10435130),0,-.2,.35);m.scale.set(1,.16,.3),h.add(m);let y=0,v="idle",_=0,I=!0,C=()=>{let M=En(i,.7);i.position.set(0,1.7,5.2*M),i.lookAt(0,1.38,0)};return t.set(M=>{y+=M,_>0&&(_-=M,_<=0&&(v="idle"));let A=v==="ask";return m.scale.y=A?.18+Math.abs(Math.sin(y*11))*.55:v==="happy"?.34:.16,m.scale.x=v==="happy"?1.35:1,h.rotation.x=v==="nod"?Math.sin(y*7)*.14:A?Math.sin(y*3)*.04:0,h.rotation.y=v==="think"?.28:Math.sin(y*.8)*.06,h.rotation.z=v==="think"?.12:0,g.forEach((S,b)=>{S.position.y=.19+(v==="happy"?.05:v==="think"?b?.06:-.01:A?.02:0),S.rotation.z=(b?-1:1)*(v==="think"?-.12:0)}),c.scale.y=1+Math.sin(y*2)*.006,C(),I&&!Ce()}),C(),{end:t.end,mode(M,A){v=M,_=A||4,t.wake()}}}function Ex(n,t){let e=Qe(n,{sh:4,fov:34,sky:16777215,gnd:15259836,hemi:1.6,di:2.6,sp:[-3,7,5]}),{s:i,c:s}=e,r=new Tt;i.add(r);let c=cn(ke(r)).cy(3.1,3.1,.05,16242148,0,-.05,.1,56),f=1013358,d=new Tt;r.add(d);let a=cn(ke(d));a.b(3,.09,2,f,0,0,0),[[3,.62,.09,0,.955],[3,.62,.09,0,-.955]].forEach(M=>a.b(M[0],M[1],M[2],f,M[3],0,M[4])),[-1.455,1.455].forEach(M=>a.b(.09,.62,2,f,M,0,0)),a.b(2.82,.02,1.82,16641739,0,.09,0);let u=new Tt;u.position.set(0,.62,-1),r.add(u);let l=cn(ke(u)),h=J(new Bt(3,.09,2),Z(f),0,.3,1);u.add(h),u.add(J(new Bt(2.8,.02,1.8),Z(16641739),0,.245,1)),[[0,1.955,3,.09],[0,.045,3,.09]].forEach(M=>u.add(J(new Bt(M[2],.3,M[3]),Z(f),M[0],.12,M[1]))),[-1.455,1.455].forEach(M=>u.add(J(new Bt(.09,.3,2),Z(f),M,.12,1))),[-.9,.9].forEach(M=>u.add(J(new Bt(.16,.4,.06),Z(16436245,{metalness:.5,roughness:.3}),M,.1,2.02))),u.add(J(new Bt(.9,.1,.12),Z(1265226),0,.02,2.08)),[[-.9,.6,16096779],[.75,1.25,14753096],[.1,.5,2450411]].forEach(M=>{let A=J(new Wt(.25,.25,.02,24),Z(M[2]),M[0],.356,M[1]);u.add(A)}),u.rotation.x=-1.95;let p=(M,A)=>{let S=new Tt,b=cn(ke(S)),w=[2450411,14753096,16096779,9133302,1483594][A%5];if(M==="shirt"){b.b(.62,.12,.5,w,0,0,0),b.b(.62,.1,.5,16777215,0,.12,0);let E=b.cone(.12,.02,16777215,0,.13,.16,3);b.b(.2,.03,.12,w,0,.22,-.17)}else if(M==="jacket")b.b(.78,.26,.58,w,0,0,0),b.b(.03,.27,.59,16436245,0,0,0),b.b(.32,.1,.16,2042167,0,.26,-.2);else if(M==="shoes")[-.13,.13].forEach(E=>{b.sp(.13,w,E,.13,.1).scale.set(.85,.85,1.6),b.b(.22,.05,.5,16777215,E,0,.06),b.cy(.1,.11,.16,w,E,.1,-.1,14)});else if(M==="med")b.b(.5,.32,.34,16777215,0,0,0),b.b(.24,.02,.07,14427686,0,.32,0),b.b(.07,.02,.24,14427686,0,.321,0),b.b(.18,.05,.05,14427686,0,.34,-.14);else if(M==="plug")b.b(.34,.34,.3,16777215,0,0,0),[-.08,.08].forEach(E=>b.cy(.025,.025,.16,9741240,E,.34,0,8,{metalness:.6,roughness:.3})),b.cy(.05,.05,.02,3718648,0,.16,.151,12).rotation.x=Math.PI/2;else if(M==="umb"){let E=b.cone(.12,.85,w,0,0,0,10);E.rotation.z=Math.PI/2,E.position.set(0,.13,0);let L=J(new rn(.08,.02,8,16,Math.PI),Z(8145441),.5,.13,0);L.rotation.z=-Math.PI/2,S.add(L)}else if(M==="cap"){b.dome(.24,w,0,0,0,.8);let E=b.cy(.19,.19,.03,w,0,0,.22,20)}else if(M==="sun")[-.13,.13].forEach(E=>{let L=b.cy(.115,.115,.04,1120295,E,0,0,20,{roughness:.1,metalness:.3});L.rotation.x=.25}),b.b(.08,.03,.03,1120295,0,.02,0);else if(M==="cream")b.b(.2,.44,.13,16486972,0,0,0),b.b(.13,.09,.11,16777215,0,.44,0),b.sp(.05,16638023,0,.26,.055);else if(M==="pass")b.b(.36,.06,.5,1981066,0,0,0),b.cy(.09,.09,.01,15320170,0,.06,.02,20);else if(M==="docs")for(let E=0;E<5;E++)b.b(.42,.02,.56,E%2?16777215:16773560,E%2*.02,E*.022,0).rotation.y=E*.03;else if(M==="phone")b.b(.2,.05,.4,1120295,0,0,0),b.b(.17,.01,.35,3718648,0,.05,0,{emissive:3718648,emissiveIntensity:.3}),b.b(.26,.09,.3,14870768,.3,0,0);else if(M==="swim"){b.b(.5,.09,.4,440020,0,0,0);let E=J(new rn(.19,.07,10,26),Z(15485081),0,.16,0);E.rotation.x=Math.PI/2,S.add(E)}else M==="glove"?[-.14,.14].forEach(E=>{b.b(.17,.1,.26,w,E,0,0),b.b(.18,.11,.09,16777215,E,0,.16),b.sp(.05,w,E*1.6,.05,0)}):M==="snack"?(b.b(.4,.42,.18,16096779,0,0,0),b.b(.3,.16,.01,16777215,0,.14,.1)):b.b(.4,.3,.4,w,0,0,0);return S},x=t.k.map((M,A)=>{let S=p(M,A),b=t.k.length,w=Math.PI*(.12+.76*A/Math.max(1,b-1)),E=new F(-Math.cos(w)*2.45,0,.55+Math.sin(w)*1.35),L=A%5,D=Math.floor(A/5)%3,W=Math.floor(A/15),B=new F(-1.14+L*.57,.12+W*.2,-.58+D*.56);return S.position.copy(E),S.rotation.y=.4*Math.sin(A*3),i.add(S),{u:S,hm:E,sl:B,f:0,to:0}}),g=-1.95,m=-1.95,y=0,v=0,_=!1,I=0,C=()=>{let M=En(s,1,1.22),A=y;s.position.set(Math.sin(A)*6.4*M,4.4*M,Math.cos(A)*6.4*M+.2),s.lookAt(0,.35,.15)};return e.set(M=>{I+=M;let A=!1;return x.forEach(S=>{if(S.f!==S.to){A=!0,S.f=Ce()?S.to:S.f<S.to?Math.min(S.to,S.f+M*1.5):Math.max(S.to,S.f-M*1.5);let b=Ts(S.f);S.u.position.lerpVectors(S.hm,S.sl,b),S.u.position.y+=Math.sin(Math.PI*b)*1.7,S.u.rotation.x=Math.sin(Math.PI*b)*2.2;let w=1-b*.24;S.u.scale.setScalar(w)}}),!A&&Math.abs(m-g)>.004&&(g+=Ce()?m-g:(m-g)*Math.min(1,M*4.5),A=!0),u.rotation.x=g,y+=v,v*=.9,C(),A||_||Math.abs(v)>5e-4||I<1.5}),C(),pi(n,(M,A,S)=>{_=S,y=Math.max(-1.2,Math.min(1.2,y-M*.008)),v=S?-M*.004:v,e.wake()}),{end:e.end,set(M){x.forEach((S,b)=>{S.to=M[b]?1:0});let A=M.length&&M.every(S=>S);m=A?0:-1.95,A||(g=Math.min(g,-1.95)),I=0,e.wake()}}}function Tx(n,t){let e=Qe(n,{sh:9,fov:32,sky:15004159,gnd:12175008,hemi:1.5,di:2.7,sp:[-5,10,7]}),{s:i,c:s}=e,r=new Tt;i.add(r);let o=cn(ke(r)),c=t.d.length,f=1.55,d=(c-1)*f;o.b(d+9,.2,7.5,11129476,d/2,-.2,0),o.b(d+9,.03,1.15,5989488,d/2,0,1.75);for(let M=0;M<(d+8)/.9;M++)o.b(.42,.01,.06,16777215,-4+M*.9,.03,1.75);let a=Math.max(...t.d.map(M=>M.v)),u=[];t.d.forEach((M,A)=>{let S=.35+3.3*M.v/a,b=M.v>=30?15026253:M.v>=15?15904798:3123290,w=new Tt;w.position.x=A*f,r.add(w);let E=J(new Bt(.98,1,.98),Z(b,{roughness:.5}),0,.5,0);w.add(E);let L=J(new Bt(1.08,.08,1.08),Z(16777215),0,1,0),D=new Tt;w.add(D);let W=Math.max(1,Math.floor(S/.36));for(let Y=0;Y<W;Y++)[-.28,0,.28].forEach(K=>D.add(J(new Bt(.16,.18,.02),Z(16774863,{emissive:16769162,emissiveIntensity:.25}),K,.25+Y*.36,.5)));let B=wn(M.t,"#1e1b4b",.98,.36,A*f,S+.36,.2);i.add(B);let $=wn(M.l,"#ffffff",1.42,.36,A*f,.2,1.02,"#1e1b4b");$.rotation.x=-.5,i.add($),w.add(L);let N={u:w,m:E,rf:L,ws:D,pv:B,nm:$,h:S,g:0,i:A};E.userData.i=A,B.userData.i=A,$.userData.i=A,u.push(N)});for(let M=0;M<c+4;M++)o.tree(-1.9+M*f,3.1,.6,M%3?"":"pine"),o.tree(-2+M*f,-2.2,.95,M%2?"pine":"");[[-1.9,16096779],[2.4,16777215],[6.8,2450411]].forEach(M=>{o.b(.62,.2,.32,M[1],M[0],.05,1.98),o.b(.34,.16,.3,2042167,M[0],.25,1.98)});let l=t.at*f||0,h=l,p=-1,x=!1,g=0,m=()=>{let M=En(s,.62);s.position.set(l+1.9,3.5*M,9*M),s.lookAt(l+.15,1.6,0),u.forEach(A=>A.pv.quaternion.copy(s.quaternion))},y=Ce()?1:0;e.set(M=>{g+=M;let A=!1;return u.forEach((S,b)=>{let w=y||Math.max(0,Math.min(1,(g-.1-b*.05)/.8)),E=1-Math.pow(1-w,3);E<1&&(A=!0);let L=Math.max(.02,S.h*E);S.m.scale.y=L,S.m.position.y=L/2,S.rf.position.y=L+.03,S.ws.visible=E>.97,S.pv.position.y=L+.36;let D=p===b?1.14:1;S.u.scale.x+=(D-S.u.scale.x)*Math.min(1,M*10),S.u.scale.z=S.u.scale.x,Math.abs(D-S.u.scale.x)>.004&&(A=!0)}),Math.abs(h-l)>.004&&(l+=(h-l)*(Ce()?1:Math.min(1,M*6)),A=!0),m(),A||x}),m();let v=0;pi(n,(M,A,S)=>{x=S,v+=Math.abs(M),h=Math.max(-.5,Math.min(d+.5,h-M*.022)),e.wake()}),n.addEventListener("pointerdown",()=>{v=0});let _=new xs,I=new dt,C=M=>{p=M,h=M*f,e.wake()};return n.addEventListener("click",M=>{if(v>8)return;let A=n.getBoundingClientRect();I.set((M.clientX-A.left)/A.width*2-1,-((M.clientY-A.top)/A.height*2-1)),_.setFromCamera(I,s);let S=_.intersectObjects(u.flatMap(b=>[b.m,b.pv,b.nm]))[0];S&&(C(S.object.userData.i),t.pick&&t.pick(S.object.userData.i))}),{end:e.end,pick:C}}function Ax(n,t){let e=Qe(n,{fov:46,sky:14479359,gnd:5991292,hemi:1.7,di:2,sp:[2,6,5]}),{s:i,c:s}=e,r=new Tt;i.add(r);let o=new ce(new Yt(40,24,16),new Le({color:8176882,side:Ve}));r.add(o);let c=new ce(new Mn(40,48),new Le({color:8370270}));c.rotation.x=-Math.PI/2,c.position.y=-3.2,r.add(c);let f=[];for(let y=0;y<15;y++){let v=new Tt;[[0,0,.9],[.8,-.1,.65],[-.8,-.12,.6]].forEach(_=>{let I=new ce(new Yt(_[2],14,10),new Le({color:16777215}));I.scale.y=.55,I.position.set(_[0],_[1],0),v.add(I)}),v.position.set(y*37%23-11,1.4+y*13%7*.8,-10-y*29%26),r.add(v),f.push(v)}[-9,-3,5,10].forEach((y,v)=>{let _=new ce(new Ge(3+v%2,4+v%3,7),new Le({color:v%2?7047840:8362928}));_.position.set(y,-1.6,-30),r.add(_)});let d=new Tt;i.add(d);let a=cn(ke(d)),u=a.b(6.4,2.4,.3,2502986,0,-2.35,-.3);u.rotation.x=-.28,a.b(6.6,.16,.7,1120295,0,.02,-.55),a.b(6.6,.4,.3,1120295,0,2.35,-.9),[-3.05,3.05].forEach(y=>{let v=a.b(.3,3,.3,1120295,y,-.2,-.9);v.rotation.z=y>0?-.12:.12}),a.b(.16,2.6,.2,1120295,0,0,-.95);let l=t.g.map((y,v)=>{let _=t.g.length,I=(v-(_-1)/2)*1.62,C=new Tt;C.position.set(I,-1.02,.18),C.rotation.x=-.28,d.add(C);let M=document.createElement("canvas");M.width=M.height=300;let A=M.getContext("2d");A.fillStyle="#0b1220",A.beginPath(),A.arc(150,150,148,0,7),A.fill(),y.z.forEach(D=>{A.beginPath(),A.arc(150,150,118,Math.PI*(.8+1.4*D[0]),Math.PI*(.8+1.4*D[1])),A.lineWidth=26,A.strokeStyle=D[2],A.stroke()}),A.fillStyle="#fff",A.textAlign="center";let S=(D,W,B)=>{let $=B;do $-=1,A.font="700 "+$+"px 'Baloo 2','Noto Sans Devanagari',Inter,sans-serif";while(A.measureText(D).width>190&&$>12);A.fillText(D,150,W)};S(y.v,222,40),S(y.l,258,28);let b=new Pn(M);b.colorSpace=Te,C.add(new ce(new Mn(.72,48),new Le({map:b})));let w=J(new rn(.75,.055,12,56),Z(13751771,{metalness:.7,roughness:.25}),0,0,.01);C.add(w);let E=new Tt,L=J(new Bt(.04,.54,.03),Z(16777215,{emissive:16777215,emissiveIntensity:.4}),0,.22,0);return E.add(L,J(new Yt(.07,16,12),Z(14753096),0,0,.01)),E.position.z=.06,C.add(E),{nd:E,p:0,t:y.p}}),h=new Tt;h.position.set(0,-2.15,1.05),d.add(h),h.add(J(new $e(.09,1,5,14),Z(1120295),0,0,0)),h.children[0].rotation.z=Math.PI/2,[-.62,.62].forEach(y=>h.add(J(new $e(.1,.34,5,14),Z(1120295),y,.2,0))),h.add(J(new Bt(.4,.24,.1),Z(12458077),0,.02,.08));let p=0,x=t.r,g=()=>{let y=En(s,1,1.62);s.position.set(0,.1+(y-1)*.5,4.4*y),s.lookAt(0,-.32,-2)},m=y=>-(.8*Math.PI+1.4*Math.PI*y)+-Math.PI/2;return e.set(y=>{p+=y;let v=p<14;l.forEach(I=>{I.p+=(I.t-I.p)*(Ce()?1:Math.min(1,y*2.6)),I.nd.rotation.z=m(I.p)+Math.sin(p*9)*.006});let _=Ce()?0:x*.011;return r.rotation.z=Math.sin(p*.9)*(.02+x*.05),h.rotation.z=-r.rotation.z*2.4,r.position.y=Math.sin(p*1.7)*.12,g(),s.position.x+=Math.sin(p*31)*_,s.position.y+=Math.sin(p*27)*_,f.forEach(I=>{I.position.z+=y*4,I.position.z>1&&(I.position.z=-36)}),v}),g(),{end:e.end}}function Cx(n,t){let e=Qe(n,{sh:6.5,fov:32,sky:16773368,gnd:12166880,hemi:1.5,di:2.8,sp:[-3,9,7]}),{s:i,c:s}=e,r=new Tt;i.add(r);let o=t.i.length,c=3.1,f=J(new Wt(5.6,5.9,.3,64),Z(4988309),0,-.35,0);r.add(f);let d=[12458077,1013358,12730636],a=t.i.map((g,m)=>{let y=(m-(o-1)/2)*c,v=m===1&&o===3?0:.35,_=new Tt;_.position.set(y,0,v),r.add(_),_.add(J(new Wt(1.3,1.42,.7,44),Z(d[m]),0,.15,0)),_.add(J(new Wt(1.36,1.36,.07,44),Z(16436245,{metalness:.5,roughness:.3}),0,.5,0));let I=new Tt;I.position.y=.54,I.scale.setScalar(.385),_.add(I);let C=J(new Wt(3.25,3.25,.12,48),Z((Vf[g.n]||[0,9815407])[1]),0,-.02,0);I.add(C);let M=new Tt;M.position.y=.04,I.add(M),As[g.n]&&(As[g.n](ke(M)),M.userData.sc&&M.scale.setScalar(M.userData.sc));let A=wn(g.l,lr(d[m]),2.3,.52,y,3.05,v);i.add(A);let S=wn(g.s,"#ffffff",2.3,.44,y,.12,v+1.5,"#1e1b4b");return i.add(S),{m:I,sg:A,sb:S}}),u=0,l=0,h=!1,p=0,x=()=>{let g=En(s,1,o===3?1.45:1);s.position.set(0,3.4+.6*(g-1),(o===3?11.6:9)*g),s.lookAt(0,1.35,0),a.forEach(m=>{m.sg.quaternion.copy(s.quaternion),m.sb.quaternion.copy(s.quaternion)})};return e.set(g=>{p+=g,u+=l,l*=.92;let m=!Ce()&&p<11&&!h?g*.45:0;return u+=m,a.forEach(y=>{y.m.rotation.y=u-.5}),x(),p<11||h||Math.abs(l)>5e-4}),x(),pi(n,(g,m,y)=>{h=y,u+=g*.012,l=y?g*.006:l,e.wake()}),{end:e.end}}function Rx(n,t){let e=Qe(n,{man:t.man,sh:3,fov:32,sky:16774111,gnd:8012837,hemi:1.35,di:2.9,sp:[-3,7,4]}),{s:i,c:s}=e,r=J(new Bt(14,.1,14),Z(11036732,{roughness:.6}),0,-.16,0);i.add(r);for(let x=0;x<9;x++)i.add(J(new Bt(14,.012,.03),Z(9065008),0,-.108,-5+x*1.25));let o=new Tt;o.rotation.y=-.12,i.add(o),[-1,1].forEach(x=>{o.add(J(new Bt(1.62,.07,2.25),Z(1784427,{roughness:.45}),x*.82,-.07,0));let g=document.createElement("canvas");g.width=512,g.height=720;let m=g.getContext("2d");m.fillStyle=x<0?"#FBF3E2":"#EEF6F0",m.fillRect(0,0,512,720),m.lineWidth=2;for(let _=0;_<26;_++){m.strokeStyle=x<0?"rgba(190,140,80,.35)":"rgba(60,130,100,.3)",m.beginPath();for(let I=0;I<=512;I+=16)m.lineTo(I,_*30+Math.sin(I*.025+_*.5)*13);m.stroke()}if(x<0){m.fillStyle="#CBD5E1",m.fillRect(46,150,150,190),m.fillStyle="#94A3B8",m.beginPath(),m.arc(121,222,42,0,7),m.fill(),m.beginPath(),m.ellipse(121,338,66,60,0,Math.PI,0),m.fill();for(let _=0;_<5;_++)m.fillRect(226,164+_*36,[210,150,190,120,170][_],12);for(let _=0;_<2;_++)m.fillRect(46,600+_*34,420,14);m.fillStyle="rgba(180,83,106,.75)",m.font="700 44px sans-serif",m.fillText("SAMPLE",226,420)}let y=new Pn(g);y.colorSpace=Te,y.anisotropy=4;let v=J(new Bt(1.55,.09,2.15),[0,1,2,3,4,5].map(_=>new Li(_===2?{map:y,roughness:.85}:{color:16050902,roughness:.9})),x*.785,.012,0);o.add(v)});let c=new Pn(t.mark);c.colorSpace=Te,c.anisotropy=4;let f=new Le({map:c,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),d=new ce(new bn(1.36,.95),f);d.rotation.set(-Math.PI/2,0,.16),d.position.set(.79,.062,-.1),o.add(d);let a=new Tt,u={roughness:.35};a.add(J(new Bt(1.3,.16,.9),Z(5974544,u),0,.1,0)),a.add(J(new Bt(1.24,.05,.84),Z(13114938),0,0,0)),a.add(J(new Wt(.13,.34,.42,28),Z(10111774,u),0,.38,0)),a.add(J(new Wt(.11,.11,.4,24),Z(10111774,u),0,.75,0)),a.add(J(new Yt(.25,28,20),Z(11819558,u),0,1.1,0)),a.rotation.y=.16-.12,i.add(a);let l=0,h=.95,p=()=>{let x=2.1,g=.79,m=0;if(l<.55)x=2.1+Math.sin(l*5)*.05;else if(l<h){let I=(l-.55)/(h-.55);x=.07+2.05*(1-I*I*I)}else if(l<h+.22)x=.07;else{let I=Math.min(1,(l-h-.22)/.6),C=Ts(I);x=.07+C*2.3,g=.79+C*2.1,m=-C*.5}a.position.set(g,x,-.1-.02),a.rotation.z=m,f.opacity=l>=h?1:0;let y=l>=h?Math.exp(-(l-h)*9)*.09:0,v=En(s,.75,.95),_=(5.3-Math.min(1,l/2.6)*.9)*v;s.position.set(Math.sin(l*61)*y+.35,_*.86+Math.cos(l*47)*y,_*.56),s.lookAt(.32+Math.min(1,l/2.6)*.2,0,.05)};return e.set(x=>(l+=x,p(),l<3.2)),p(),{end:e.end,step:e.step}}function Ix(n,t){let e=Qe(n,{sh:2.6,fov:28,sky:16777215,gnd:14262374,hemi:1.55,di:2.5,sp:[3,6,6]}),{s:i,c:s}=e,r=new Tt;i.add(r);let o=J(new Mn(4.5,48),Z(16773577));o.rotation.x=-Math.PI/2,o.position.y=-.005,i.add(o);let c=16096779,f=11817737;r.add(J(new Bt(3.1,2.05,.06),Z(f),0,1.03,-.44)),r.add(J(new Bt(.95,.28,.06),Z(f),-1,2.15,-.44)),r.add(J(new Bt(3.1,.06,.95),Z(f),0,.03,0));let d=new Tt;d.position.set(0,.03,.46),r.add(d),d.add(J(new Bt(3.1,1.42,.06),Z(c,{roughness:.5}),0,.71,0));let a=wn(t.title,"#7C2D12",1.9,.36,0,.3,.04);d.add(a);let u=wn(t.ready,"#C81E3A",1.7,.5,0,.93,.05);u.rotation.z=.1,u.visible=!1,d.add(u);let l=[],h=!1,p=0,x=0,g=.28,m=0,y=!1,v=0,_=Ce(),I=(M,A,S)=>{let b=new Tt;b.add(J(new Bt(2.66,1.62,.014),Z(16777215,{roughness:.9}),0,.81,0));let w=[-.98,-.33,.33,.98],E=J(new Bt(.64,.24,.014),Z(M.c),w[A%4],1.71,0);b.add(E),b.add(wn(M.l,lr(M.c),.62,.2,w[A%4],1.71,.012));let L=J(new Bt(2.66,.07,.016),Z(M.c),0,1.585,0);b.add(L),r.add(b);let D=S>1?-.36+.7*(A/(S-1)):0,W=.06+(1-(S>1?A/(S-1):0))*.34;return{k:M.on?1:0,to:M.on?1:0,G:b,z:D,y:W,id:M.id,side:A%2?1:-1}},C=()=>{let A=6.1*En(s,.9,1.9);s.position.set(Math.sin(g)*A,1.05+A*.3,Math.cos(g)*A),s.lookAt(0,1.12,0)};return e.set(M=>{let A=!1,S=_?99:1.25,b=l.length>0;l.forEach(E=>{if(E.k!==E.to){A=!0;let N=E.to-E.k;E.k+=Math.sign(N)*Math.min(Math.abs(N),M*S)}E.k<1&&(b=!1);let L=E.k;E.G.visible=L>.01;let D=Math.min(1,L/.62),W=Math.max(0,(L-.62)/.38),B=Ts(D),$=1-Math.pow(1-W,3);E.G.position.set(E.side*(1-B)*2.4,E.y+(1-$)*1.55+(1-B)*.5-p*.1,E.z+(1-B)*2.6),E.G.rotation.set((1-B)*-.7,(1-B)*E.side*-2.6,(1-$)*E.side*.08)});let w=h&&b?1:0;if(p!==w){A=!0;let E=w-p;p+=Math.sign(E)*Math.min(Math.abs(E),M*(_?99:1.6)),p===1&&(x=1e-4,v=1,t.done&&t.done())}if(d.rotation.x=.34*(1-Ts(p)),!w)u.visible=!1,x=0;else if(x){u.visible=!0,x=Math.min(1,x+M*(_?99:4));let E=2.4-1.4*Ts(x);u.scale.set(E,E,1),x<1&&(A=!0)}return v>0&&(v=Math.max(0,v-M*1.6),r.position.y=Math.abs(Math.sin(v*9))*v*.16,A=!0),g+=m,m*=.9,C(),A||y||Math.abs(m)>5e-4}),C(),pi(n,(M,A,S)=>{y=S,g=Math.max(-.9,Math.min(.9,g-M*.008)),m=S?-M*.004:m,e.wake()}),{end:e.end,draw:e.draw,set(M){let A={};l.forEach(b=>{A[b.id]=b.k,r.remove(b.G),b.G.traverse(w=>{w.geometry&&w.geometry.dispose(),w.material&&(w.material.map&&w.material.map.dispose(),w.material.dispose())})});let S=!l.length;l=M.map((b,w)=>{let E=I(b,w,M.length);return S||(E.k=A[b.id]===void 0?0:A[b.id]),E}),h=M.length>0&&M.every(b=>b.on),S&&h&&(p=1,x=1,u.visible=!0),e.wake()},on(M,A){l.forEach(S=>{S.id===M&&(S.to=A?1:0)}),h=l.length>0&&l.every(S=>S.to===1),e.wake()}}}function Px(n,t){let e=Qe(n,{sh:9,fov:32,sky:15135999,gnd:10473350,hemi:1.55,di:2.7,sp:[-4,9,7]}),{s:i,c:s}=e,r=t.s.length,o=3.7,c=S=>S*o,f=S=>S%2?-.75:.55,d=[],a=[],u={docs:11817737,appt:12458077,ready:1013358,apply:7153881,back:223649,fly:12730636};t.s.forEach((S,b)=>{let w=new Tt;w.position.set(c(b),0,f(b)),i.add(w);let E=cn(ke(w));E.cy(1.35,1.35,.16,9815407,0,-.16,0,48),E.cy(1.34,1.05,.4,9067060,0,-.56,0,48);let L=new Tt;w.add(L);let D=cn(ke(L)),W=16777215;if(S.k==="docs"){for(let N=0;N<6;N++){let Y=D.b(.9,.07,1.15,[W,16639626,W,12573694,W,16698058][N],0,.02+N*.075,0);Y.rotation.y=(N%2?1:-1)*.12*N*.4}D.b(.3,.02,.8,9741240,-.2,.48,0)}else if(S.k==="appt"){D.b(1.3,1.15,.16,W,0,.12,0),D.b(1.3,.3,.18,14753096,0,1.12,0);for(let N=0;N<3;N++)for(let Y=0;Y<4;Y++)D.b(.2,.17,.03,N===1&&Y===2?14753096:13358561,-.42+Y*.28,.27+N*.27,.09);[-.35,.35].forEach(N=>D.cy(.04,.04,.26,4674921,N,1.32,0,10)),D.b(1.4,.12,.4,8145441,0,0,0)}else if(S.k==="ready"){D.b(1.35,.95,.07,11817737,0,.05,-.18),D.b(.5,.14,.07,11817737,-.4,1,-.18),[-.09,0,.09].forEach((Y,K)=>D.b(1.15,.95+.05*(2-K),.02,W,0,.08,Y-.05));let N=D.b(1.35,.68,.07,16096779,0,.05,.2);N.rotation.x=.12}else if(S.k==="apply"){D.b(1.7,1.15,1,16644334,0,0,-.15),D.b(1.85,.14,1.15,7153881,0,1.15,-.15),D.b(.42,.72,.05,5972406,0,0,.36),[-.55,.55].forEach(Y=>D.b(.34,.36,.05,10410229,Y,.5,.36,{roughness:.1})),D.b(.9,.18,.06,16436245,0,.88,.37);let N=di(16096779,13010498,1839632);N.scale.setScalar(.5),N.position.set(-.8,0,.75),L.add(N)}else if(S.k==="back"){let N=D.b(.95,1.25,.12,1784427,0,.12,0);N.rotation.x=-.16;let Y=J(new rn(.24,.03,10,32),Z(15320170,{metalness:.5,roughness:.3}),0,.85,.16);Y.rotation.x=-.16,L.add(Y),D.b(.5,.07,.02,15320170,0,.4,.075);let K=D.cy(.3,.3,.08,1483594,.5,.15,.35,28);K.rotation.x=Math.PI/2,D.bar([.38,.17,.42],[.47,.09,.42],.05,W),D.bar([.47,.09,.42],[.64,.32,.42],.05,W)}else{D.b(2.1,.04,.6,7041664,0,0,.2);for(let Y=0;Y<4;Y++)D.b(.26,.02,.05,W,-.75+Y*.5,.035,.2);let N=Cs(12458077);N.scale.setScalar(1.15),N.rotation.y=Math.PI/2,N.position.set(0,.6,.2),L.add(N),L.userData.pl=N}E.tree(-1,-.75,.62),E.tree(1.02,-.7,.55,b%2?"pine":"");let B=wn(S.d,lr(u[S.k]||7153881),2.15,.54,0,2.2,0),$=wn(S.l,"#1E1B4B",2.15,.44,0,1.72,0);if(B.userData.i=$.userData.i=b,[B,$].forEach(N=>{N.material.depthTest=!1,N.renderOrder=9,w.add(N),d.push(N)}),a.push(L),b){let N=new F(c(b-1)+1.2,-.05,f(b-1)),Y=new F(c(b)-1.2,-.05,f(b));for(let K=0;K<5;K++){let at=J(new Wt(.13,.13,.08,18),Z(S.late?15680580:16638023),0,0,0);at.position.copy(N.clone().lerp(Y,(K+.5)/5)),i.add(at)}}});let l=di(2450411,13800795,1839632);l.scale.setScalar(.62),i.add(l);let h=0,p=0,x=0,g=0,m=0,y=!1,v=0,_=Ce(),I=()=>{let b=7.2*En(s,.95,1.15),w=Math.max(0,Math.min(r-1,Math.floor(p))),E=p-w,L=f(w)+(f(Math.min(r-1,w+1))-f(w))*E,D=c(p);s.position.set(D+Math.sin(g-.12)*b,2.7+b*.2,L+Math.cos(g-.12)*b),s.lookAt(D,.95,L),d.forEach(W=>W.quaternion.copy(s.quaternion)),l.position.set(D+.95*(1-Math.min(1,Math.abs(p-Math.round(p))*3))*1,Math.abs(p-h)>.02?Math.abs(Math.sin(x*12))*.08:0,L+.95),l.rotation.y=Math.abs(p-h)>.02?h>p?Math.PI/2:-Math.PI/2:0};e.set(S=>{x+=S,v+=S;let b=h-p;return Math.abs(b)>.001?p+=_?b:b*Math.min(1,S*3.2):p=h,g+=m,m*=.9,a.forEach((w,E)=>{let L=E===h,D=L&&!_?Math.abs(Math.sin(x*2.2))*.07:0;w.position.y=D,w.scale.setScalar(L?1.06:.94),w.userData.pl&&(w.userData.pl.position.y=.6+Math.sin(x*1.8)*.08)}),I(),!_&&v<9||y||Math.abs(b)>.001||Math.abs(m)>5e-4}),I();let C=new xs,M=new dt,A=0;return pi(n,(S,b,w)=>{y=w,g=Math.max(-.7,Math.min(.7,g-S*.005)),A+=Math.abs(S),v=0,e.wake()}),n.addEventListener("pointerdown",()=>{A=0}),n.addEventListener("click",S=>{if(A>8)return;let b=n.getBoundingClientRect();M.set((S.clientX-b.left)/b.width*2-1,-((S.clientY-b.top)/b.height*2-1)),C.setFromCamera(M,s);let w=C.intersectObjects(d)[0];w&&t.pick&&t.pick(w.object.userData.i)}),{end:e.end,draw:e.draw,go(S,b){h=S,b&&(p=S),v=0,e.wake()}}}window.VT3={stampS:Rx,folder:Ix,line:Px,mp4:{Muxer:zf,ArrayBufferTarget:xl},parrot:bx,airport:Mx,road:Sx,officer:wx,bag:Ex,city:Tx,cockpit:Ax,podium:Cx,globe:xx,scene:_x,counter:vx,has:n=>!!As[n],names:()=>Object.keys(As),lname:n=>Hf[n]||"",ok(){try{let t=document.createElement("canvas").getContext("webgl2"),e=!!t;if(t){let i=t.getExtension("WEBGL_lose_context");i&&i.loseContext()}return e}catch{return!1}}};})();
