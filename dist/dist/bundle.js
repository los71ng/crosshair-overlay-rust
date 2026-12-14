(()=>{var Od=Object.create;var Tu=Object.defineProperty;var Fd=Object.getOwnPropertyDescriptor;var $d=Object.getOwnPropertyNames;var jd=Object.getPrototypeOf,Ad=Object.prototype.hasOwnProperty;var Ye=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Ud=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of $d(t))!Ad.call(e,l)&&l!==n&&Tu(e,l,{get:()=>t[l],enumerable:!(r=Fd(t,l))||r.enumerable});return e};var $=(e,t,n)=>(n=e!=null?Od(jd(e)):{},Ud(t||!e||!e.__esModule?Tu(n,"default",{value:e,enumerable:!0}):n,e));var Uu=Ye(z=>{"use strict";var Nn=Symbol.for("react.element"),Bd=Symbol.for("react.portal"),Vd=Symbol.for("react.fragment"),Wd=Symbol.for("react.strict_mode"),Hd=Symbol.for("react.profiler"),bd=Symbol.for("react.provider"),Qd=Symbol.for("react.context"),Yd=Symbol.for("react.forward_ref"),Kd=Symbol.for("react.suspense"),Xd=Symbol.for("react.memo"),Gd=Symbol.for("react.lazy"),Pu=Symbol.iterator;function Zd(e){return e===null||typeof e!="object"?null:(e=Pu&&e[Pu]||e["@@iterator"],typeof e=="function"?e:null)}var Du={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Iu=Object.assign,Mu={};function bt(e,t,n){this.props=e,this.context=t,this.refs=Mu,this.updater=n||Du}bt.prototype.isReactComponent={};bt.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};bt.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ou(){}Ou.prototype=bt.prototype;function Yl(e,t,n){this.props=e,this.context=t,this.refs=Mu,this.updater=n||Du}var Kl=Yl.prototype=new Ou;Kl.constructor=Yl;Iu(Kl,bt.prototype);Kl.isPureReactComponent=!0;var Lu=Array.isArray,Fu=Object.prototype.hasOwnProperty,Xl={current:null},$u={key:!0,ref:!0,__self:!0,__source:!0};function ju(e,t,n){var r,l={},o=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(o=""+t.key),t)Fu.call(t,r)&&!$u.hasOwnProperty(r)&&(l[r]=t[r]);var u=arguments.length-2;if(u===1)l.children=n;else if(1<u){for(var s=Array(u),c=0;c<u;c++)s[c]=arguments[c+2];l.children=s}if(e&&e.defaultProps)for(r in u=e.defaultProps,u)l[r]===void 0&&(l[r]=u[r]);return{$$typeof:Nn,type:e,key:o,ref:i,props:l,_owner:Xl.current}}function Jd(e,t){return{$$typeof:Nn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Gl(e){return typeof e=="object"&&e!==null&&e.$$typeof===Nn}function qd(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Ru=/\/+/g;function Ql(e,t){return typeof e=="object"&&e!==null&&e.key!=null?qd(""+e.key):t.toString(36)}function Sr(e,t,n,r,l){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Nn:case Bd:i=!0}}if(i)return i=e,l=l(i),e=r===""?"."+Ql(i,0):r,Lu(l)?(n="",e!=null&&(n=e.replace(Ru,"$&/")+"/"),Sr(l,t,n,"",function(c){return c})):l!=null&&(Gl(l)&&(l=Jd(l,n+(!l.key||i&&i.key===l.key?"":(""+l.key).replace(Ru,"$&/")+"/")+e)),t.push(l)),1;if(i=0,r=r===""?".":r+":",Lu(e))for(var u=0;u<e.length;u++){o=e[u];var s=r+Ql(o,u);i+=Sr(o,t,n,s,l)}else if(s=Zd(e),typeof s=="function")for(e=s.call(e),u=0;!(o=e.next()).done;)o=o.value,s=r+Ql(o,u++),i+=Sr(o,t,n,s,l);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function kr(e,t,n){if(e==null)return e;var r=[],l=0;return Sr(e,r,"","",function(o){return t.call(n,o,l++)}),r}function ef(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var se={current:null},Er={transition:null},tf={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:Er,ReactCurrentOwner:Xl};function Au(){throw Error("act(...) is not supported in production builds of React.")}z.Children={map:kr,forEach:function(e,t,n){kr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return kr(e,function(){t++}),t},toArray:function(e){return kr(e,function(t){return t})||[]},only:function(e){if(!Gl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};z.Component=bt;z.Fragment=Vd;z.Profiler=Hd;z.PureComponent=Yl;z.StrictMode=Wd;z.Suspense=Kd;z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=tf;z.act=Au;z.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Iu({},e.props),l=e.key,o=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,i=Xl.current),t.key!==void 0&&(l=""+t.key),e.type&&e.type.defaultProps)var u=e.type.defaultProps;for(s in t)Fu.call(t,s)&&!$u.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&u!==void 0?u[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){u=Array(s);for(var c=0;c<s;c++)u[c]=arguments[c+2];r.children=u}return{$$typeof:Nn,type:e.type,key:l,ref:o,props:r,_owner:i}};z.createContext=function(e){return e={$$typeof:Qd,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:bd,_context:e},e.Consumer=e};z.createElement=ju;z.createFactory=function(e){var t=ju.bind(null,e);return t.type=e,t};z.createRef=function(){return{current:null}};z.forwardRef=function(e){return{$$typeof:Yd,render:e}};z.isValidElement=Gl;z.lazy=function(e){return{$$typeof:Gd,_payload:{_status:-1,_result:e},_init:ef}};z.memo=function(e,t){return{$$typeof:Xd,type:e,compare:t===void 0?null:t}};z.startTransition=function(e){var t=Er.transition;Er.transition={};try{e()}finally{Er.transition=t}};z.unstable_act=Au;z.useCallback=function(e,t){return se.current.useCallback(e,t)};z.useContext=function(e){return se.current.useContext(e)};z.useDebugValue=function(){};z.useDeferredValue=function(e){return se.current.useDeferredValue(e)};z.useEffect=function(e,t){return se.current.useEffect(e,t)};z.useId=function(){return se.current.useId()};z.useImperativeHandle=function(e,t,n){return se.current.useImperativeHandle(e,t,n)};z.useInsertionEffect=function(e,t){return se.current.useInsertionEffect(e,t)};z.useLayoutEffect=function(e,t){return se.current.useLayoutEffect(e,t)};z.useMemo=function(e,t){return se.current.useMemo(e,t)};z.useReducer=function(e,t,n){return se.current.useReducer(e,t,n)};z.useRef=function(e){return se.current.useRef(e)};z.useState=function(e){return se.current.useState(e)};z.useSyncExternalStore=function(e,t,n){return se.current.useSyncExternalStore(e,t,n)};z.useTransition=function(){return se.current.useTransition()};z.version="18.3.1"});var Ae=Ye((q0,Bu)=>{"use strict";Bu.exports=Uu()});var Zu=Ye(I=>{"use strict";function eo(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,l=e[r];if(0<Cr(l,t))e[r]=t,e[n]=l,n=r;else break e}}function Re(e){return e.length===0?null:e[0]}function _r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,l=e.length,o=l>>>1;r<o;){var i=2*(r+1)-1,u=e[i],s=i+1,c=e[s];if(0>Cr(u,n))s<l&&0>Cr(c,u)?(e[r]=c,e[s]=n,r=s):(e[r]=u,e[i]=n,r=i);else if(s<l&&0>Cr(c,n))e[r]=c,e[s]=n,r=s;else break e}}return t}function Cr(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Vu=performance,I.unstable_now=function(){return Vu.now()}):(Zl=Date,Wu=Zl.now(),I.unstable_now=function(){return Zl.now()-Wu});var Vu,Zl,Wu,Ue=[],ot=[],nf=1,Ce=null,re=3,zr=!1,_t=!1,zn=!1,Qu=typeof setTimeout=="function"?setTimeout:null,Yu=typeof clearTimeout=="function"?clearTimeout:null,Hu=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function to(e){for(var t=Re(ot);t!==null;){if(t.callback===null)_r(ot);else if(t.startTime<=e)_r(ot),t.sortIndex=t.expirationTime,eo(Ue,t);else break;t=Re(ot)}}function no(e){if(zn=!1,to(e),!_t)if(Re(Ue)!==null)_t=!0,lo(ro);else{var t=Re(ot);t!==null&&oo(no,t.startTime-e)}}function ro(e,t){_t=!1,zn&&(zn=!1,Yu(Tn),Tn=-1),zr=!0;var n=re;try{for(to(t),Ce=Re(Ue);Ce!==null&&(!(Ce.expirationTime>t)||e&&!Gu());){var r=Ce.callback;if(typeof r=="function"){Ce.callback=null,re=Ce.priorityLevel;var l=r(Ce.expirationTime<=t);t=I.unstable_now(),typeof l=="function"?Ce.callback=l:Ce===Re(Ue)&&_r(Ue),to(t)}else _r(Ue);Ce=Re(Ue)}if(Ce!==null)var o=!0;else{var i=Re(ot);i!==null&&oo(no,i.startTime-t),o=!1}return o}finally{Ce=null,re=n,zr=!1}}var Tr=!1,Nr=null,Tn=-1,Ku=5,Xu=-1;function Gu(){return!(I.unstable_now()-Xu<Ku)}function Jl(){if(Nr!==null){var e=I.unstable_now();Xu=e;var t=!0;try{t=Nr(!0,e)}finally{t?_n():(Tr=!1,Nr=null)}}else Tr=!1}var _n;typeof Hu=="function"?_n=function(){Hu(Jl)}:typeof MessageChannel<"u"?(ql=new MessageChannel,bu=ql.port2,ql.port1.onmessage=Jl,_n=function(){bu.postMessage(null)}):_n=function(){Qu(Jl,0)};var ql,bu;function lo(e){Nr=e,Tr||(Tr=!0,_n())}function oo(e,t){Tn=Qu(function(){e(I.unstable_now())},t)}I.unstable_IdlePriority=5;I.unstable_ImmediatePriority=1;I.unstable_LowPriority=4;I.unstable_NormalPriority=3;I.unstable_Profiling=null;I.unstable_UserBlockingPriority=2;I.unstable_cancelCallback=function(e){e.callback=null};I.unstable_continueExecution=function(){_t||zr||(_t=!0,lo(ro))};I.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ku=0<e?Math.floor(1e3/e):5};I.unstable_getCurrentPriorityLevel=function(){return re};I.unstable_getFirstCallbackNode=function(){return Re(Ue)};I.unstable_next=function(e){switch(re){case 1:case 2:case 3:var t=3;break;default:t=re}var n=re;re=t;try{return e()}finally{re=n}};I.unstable_pauseExecution=function(){};I.unstable_requestPaint=function(){};I.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=re;re=e;try{return t()}finally{re=n}};I.unstable_scheduleCallback=function(e,t,n){var r=I.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=n+l,e={id:nf++,callback:t,priorityLevel:e,startTime:n,expirationTime:l,sortIndex:-1},n>r?(e.sortIndex=n,eo(ot,e),Re(Ue)===null&&e===Re(ot)&&(zn?(Yu(Tn),Tn=-1):zn=!0,oo(no,n-r))):(e.sortIndex=l,eo(Ue,e),_t||zr||(_t=!0,lo(ro))),e};I.unstable_shouldYield=Gu;I.unstable_wrapCallback=function(e){var t=re;return function(){var n=re;re=t;try{return e.apply(this,arguments)}finally{re=n}}}});var qu=Ye((tm,Ju)=>{"use strict";Ju.exports=Zu()});var rd=Ye(Ee=>{"use strict";var rf=Ae(),ke=qu();function h(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ia=new Set,Gn={};function At(e,t){pn(e,t),pn(e+"Capture",t)}function pn(e,t){for(Gn[e]=t,e=0;e<t.length;e++)ia.add(t[e])}var qe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Po=Object.prototype.hasOwnProperty,lf=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,es={},ts={};function of(e){return Po.call(ts,e)?!0:Po.call(es,e)?!1:lf.test(e)?ts[e]=!0:(es[e]=!0,!1)}function uf(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function sf(e,t,n,r){if(t===null||typeof t>"u"||uf(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function de(e,t,n,r,l,o,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=i}var te={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){te[e]=new de(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];te[t]=new de(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){te[e]=new de(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){te[e]=new de(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){te[e]=new de(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){te[e]=new de(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){te[e]=new de(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){te[e]=new de(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){te[e]=new de(e,5,!1,e.toLowerCase(),null,!1,!1)});var ki=/[\-:]([a-z])/g;function Si(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ki,Si);te[t]=new de(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ki,Si);te[t]=new de(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ki,Si);te[t]=new de(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){te[e]=new de(e,1,!1,e.toLowerCase(),null,!1,!1)});te.xlinkHref=new de("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){te[e]=new de(e,1,!1,e.toLowerCase(),null,!0,!0)});function Ei(e,t,n,r){var l=te.hasOwnProperty(t)?te[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(sf(t,n,l,r)&&(n=null),r||l===null?of(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var rt=rf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Pr=Symbol.for("react.element"),Kt=Symbol.for("react.portal"),Xt=Symbol.for("react.fragment"),Ci=Symbol.for("react.strict_mode"),Lo=Symbol.for("react.profiler"),ua=Symbol.for("react.provider"),sa=Symbol.for("react.context"),Ni=Symbol.for("react.forward_ref"),Ro=Symbol.for("react.suspense"),Do=Symbol.for("react.suspense_list"),_i=Symbol.for("react.memo"),ut=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var aa=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var ns=Symbol.iterator;function Pn(e){return e===null||typeof e!="object"?null:(e=ns&&e[ns]||e["@@iterator"],typeof e=="function"?e:null)}var W=Object.assign,io;function $n(e){if(io===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);io=t&&t[1]||""}return`
`+io+e}var uo=!1;function so(e,t){if(!e||uo)return"";uo=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var l=c.stack.split(`
`),o=r.stack.split(`
`),i=l.length-1,u=o.length-1;1<=i&&0<=u&&l[i]!==o[u];)u--;for(;1<=i&&0<=u;i--,u--)if(l[i]!==o[u]){if(i!==1||u!==1)do if(i--,u--,0>u||l[i]!==o[u]){var s=`
`+l[i].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=i&&0<=u);break}}}finally{uo=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?$n(e):""}function af(e){switch(e.tag){case 5:return $n(e.type);case 16:return $n("Lazy");case 13:return $n("Suspense");case 19:return $n("SuspenseList");case 0:case 2:case 15:return e=so(e.type,!1),e;case 11:return e=so(e.type.render,!1),e;case 1:return e=so(e.type,!0),e;default:return""}}function Io(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Xt:return"Fragment";case Kt:return"Portal";case Lo:return"Profiler";case Ci:return"StrictMode";case Ro:return"Suspense";case Do:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case sa:return(e.displayName||"Context")+".Consumer";case ua:return(e._context.displayName||"Context")+".Provider";case Ni:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case _i:return t=e.displayName||null,t!==null?t:Io(e.type)||"Memo";case ut:t=e._payload,e=e._init;try{return Io(e(t))}catch{}}return null}function cf(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Io(t);case 8:return t===Ci?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function kt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ca(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function df(e){var t=ca(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(i){r=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Lr(e){e._valueTracker||(e._valueTracker=df(e))}function da(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=ca(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function ll(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Mo(e,t){var n=t.checked;return W({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function rs(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=kt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function fa(e,t){t=t.checked,t!=null&&Ei(e,"checked",t,!1)}function Oo(e,t){fa(e,t);var n=kt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Fo(e,t.type,n):t.hasOwnProperty("defaultValue")&&Fo(e,t.type,kt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ls(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Fo(e,t,n){(t!=="number"||ll(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var jn=Array.isArray;function un(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+kt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function $o(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(h(91));return W({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function os(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(h(92));if(jn(n)){if(1<n.length)throw Error(h(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:kt(n)}}function pa(e,t){var n=kt(t.value),r=kt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function is(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function ma(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function jo(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?ma(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Rr,ga=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Rr=Rr||document.createElement("div"),Rr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Rr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Zn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Bn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ff=["Webkit","ms","Moz","O"];Object.keys(Bn).forEach(function(e){ff.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Bn[t]=Bn[e]})});function ha(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Bn.hasOwnProperty(e)&&Bn[e]?(""+t).trim():t+"px"}function ya(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=ha(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var pf=W({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ao(e,t){if(t){if(pf[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(h(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(h(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(h(61))}if(t.style!=null&&typeof t.style!="object")throw Error(h(62))}}function Uo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Bo=null;function zi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Vo=null,sn=null,an=null;function us(e){if(e=gr(e)){if(typeof Vo!="function")throw Error(h(280));var t=e.stateNode;t&&(t=Dl(t),Vo(e.stateNode,e.type,t))}}function va(e){sn?an?an.push(e):an=[e]:sn=e}function xa(){if(sn){var e=sn,t=an;if(an=sn=null,us(e),t)for(e=0;e<t.length;e++)us(t[e])}}function wa(e,t){return e(t)}function ka(){}var ao=!1;function Sa(e,t,n){if(ao)return e(t,n);ao=!0;try{return wa(e,t,n)}finally{ao=!1,(sn!==null||an!==null)&&(ka(),xa())}}function Jn(e,t){var n=e.stateNode;if(n===null)return null;var r=Dl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(h(231,t,typeof n));return n}var Wo=!1;if(qe)try{Qt={},Object.defineProperty(Qt,"passive",{get:function(){Wo=!0}}),window.addEventListener("test",Qt,Qt),window.removeEventListener("test",Qt,Qt)}catch{Wo=!1}var Qt;function mf(e,t,n,r,l,o,i,u,s){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(m){this.onError(m)}}var Vn=!1,ol=null,il=!1,Ho=null,gf={onError:function(e){Vn=!0,ol=e}};function hf(e,t,n,r,l,o,i,u,s){Vn=!1,ol=null,mf.apply(gf,arguments)}function yf(e,t,n,r,l,o,i,u,s){if(hf.apply(this,arguments),Vn){if(Vn){var c=ol;Vn=!1,ol=null}else throw Error(h(198));il||(il=!0,Ho=c)}}function Ut(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Ea(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ss(e){if(Ut(e)!==e)throw Error(h(188))}function vf(e){var t=e.alternate;if(!t){if(t=Ut(e),t===null)throw Error(h(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var o=l.alternate;if(o===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===n)return ss(l),e;if(o===r)return ss(l),t;o=o.sibling}throw Error(h(188))}if(n.return!==r.return)n=l,r=o;else{for(var i=!1,u=l.child;u;){if(u===n){i=!0,n=l,r=o;break}if(u===r){i=!0,r=l,n=o;break}u=u.sibling}if(!i){for(u=o.child;u;){if(u===n){i=!0,n=o,r=l;break}if(u===r){i=!0,r=o,n=l;break}u=u.sibling}if(!i)throw Error(h(189))}}if(n.alternate!==r)throw Error(h(190))}if(n.tag!==3)throw Error(h(188));return n.stateNode.current===n?e:t}function Ca(e){return e=vf(e),e!==null?Na(e):null}function Na(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Na(e);if(t!==null)return t;e=e.sibling}return null}var _a=ke.unstable_scheduleCallback,as=ke.unstable_cancelCallback,xf=ke.unstable_shouldYield,wf=ke.unstable_requestPaint,b=ke.unstable_now,kf=ke.unstable_getCurrentPriorityLevel,Ti=ke.unstable_ImmediatePriority,za=ke.unstable_UserBlockingPriority,ul=ke.unstable_NormalPriority,Sf=ke.unstable_LowPriority,Ta=ke.unstable_IdlePriority,Tl=null,He=null;function Ef(e){if(He&&typeof He.onCommitFiberRoot=="function")try{He.onCommitFiberRoot(Tl,e,void 0,(e.current.flags&128)===128)}catch{}}var Fe=Math.clz32?Math.clz32:_f,Cf=Math.log,Nf=Math.LN2;function _f(e){return e>>>=0,e===0?32:31-(Cf(e)/Nf|0)|0}var Dr=64,Ir=4194304;function An(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function sl(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,o=e.pingedLanes,i=n&268435455;if(i!==0){var u=i&~l;u!==0?r=An(u):(o&=i,o!==0&&(r=An(o)))}else i=n&~l,i!==0?r=An(i):o!==0&&(r=An(o));if(r===0)return 0;if(t!==0&&t!==r&&!(t&l)&&(l=r&-r,o=t&-t,l>=o||l===16&&(o&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Fe(t),l=1<<n,r|=e[n],t&=~l;return r}function zf(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tf(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes;0<o;){var i=31-Fe(o),u=1<<i,s=l[i];s===-1?(!(u&n)||u&r)&&(l[i]=zf(u,t)):s<=t&&(e.expiredLanes|=u),o&=~u}}function bo(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Pa(){var e=Dr;return Dr<<=1,!(Dr&4194240)&&(Dr=64),e}function co(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function pr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Fe(t),e[t]=n}function Pf(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-Fe(n),o=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~o}}function Pi(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Fe(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var D=0;function La(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Ra,Li,Da,Ia,Ma,Qo=!1,Mr=[],pt=null,mt=null,gt=null,qn=new Map,er=new Map,at=[],Lf="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function cs(e,t){switch(e){case"focusin":case"focusout":pt=null;break;case"dragenter":case"dragleave":mt=null;break;case"mouseover":case"mouseout":gt=null;break;case"pointerover":case"pointerout":qn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":er.delete(t.pointerId)}}function Ln(e,t,n,r,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[l]},t!==null&&(t=gr(t),t!==null&&Li(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Rf(e,t,n,r,l){switch(t){case"focusin":return pt=Ln(pt,e,t,n,r,l),!0;case"dragenter":return mt=Ln(mt,e,t,n,r,l),!0;case"mouseover":return gt=Ln(gt,e,t,n,r,l),!0;case"pointerover":var o=l.pointerId;return qn.set(o,Ln(qn.get(o)||null,e,t,n,r,l)),!0;case"gotpointercapture":return o=l.pointerId,er.set(o,Ln(er.get(o)||null,e,t,n,r,l)),!0}return!1}function Oa(e){var t=Pt(e.target);if(t!==null){var n=Ut(t);if(n!==null){if(t=n.tag,t===13){if(t=Ea(n),t!==null){e.blockedOn=t,Ma(e.priority,function(){Da(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Kr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Yo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Bo=r,n.target.dispatchEvent(r),Bo=null}else return t=gr(n),t!==null&&Li(t),e.blockedOn=n,!1;t.shift()}return!0}function ds(e,t,n){Kr(e)&&n.delete(t)}function Df(){Qo=!1,pt!==null&&Kr(pt)&&(pt=null),mt!==null&&Kr(mt)&&(mt=null),gt!==null&&Kr(gt)&&(gt=null),qn.forEach(ds),er.forEach(ds)}function Rn(e,t){e.blockedOn===t&&(e.blockedOn=null,Qo||(Qo=!0,ke.unstable_scheduleCallback(ke.unstable_NormalPriority,Df)))}function tr(e){function t(l){return Rn(l,e)}if(0<Mr.length){Rn(Mr[0],e);for(var n=1;n<Mr.length;n++){var r=Mr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(pt!==null&&Rn(pt,e),mt!==null&&Rn(mt,e),gt!==null&&Rn(gt,e),qn.forEach(t),er.forEach(t),n=0;n<at.length;n++)r=at[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<at.length&&(n=at[0],n.blockedOn===null);)Oa(n),n.blockedOn===null&&at.shift()}var cn=rt.ReactCurrentBatchConfig,al=!0;function If(e,t,n,r){var l=D,o=cn.transition;cn.transition=null;try{D=1,Ri(e,t,n,r)}finally{D=l,cn.transition=o}}function Mf(e,t,n,r){var l=D,o=cn.transition;cn.transition=null;try{D=4,Ri(e,t,n,r)}finally{D=l,cn.transition=o}}function Ri(e,t,n,r){if(al){var l=Yo(e,t,n,r);if(l===null)vo(e,t,r,cl,n),cs(e,r);else if(Rf(l,e,t,n,r))r.stopPropagation();else if(cs(e,r),t&4&&-1<Lf.indexOf(e)){for(;l!==null;){var o=gr(l);if(o!==null&&Ra(o),o=Yo(e,t,n,r),o===null&&vo(e,t,r,cl,n),o===l)break;l=o}l!==null&&r.stopPropagation()}else vo(e,t,r,null,n)}}var cl=null;function Yo(e,t,n,r){if(cl=null,e=zi(r),e=Pt(e),e!==null)if(t=Ut(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Ea(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return cl=e,null}function Fa(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(kf()){case Ti:return 1;case za:return 4;case ul:case Sf:return 16;case Ta:return 536870912;default:return 16}default:return 16}}var dt=null,Di=null,Xr=null;function $a(){if(Xr)return Xr;var e,t=Di,n=t.length,r,l="value"in dt?dt.value:dt.textContent,o=l.length;for(e=0;e<n&&t[e]===l[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===l[o-r];r++);return Xr=l.slice(e,1<r?1-r:void 0)}function Gr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Or(){return!0}function fs(){return!1}function Se(e){function t(n,r,l,o,i){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(n=e[u],this[u]=n?n(o):o[u]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Or:fs,this.isPropagationStopped=fs,this}return W(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Or)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Or)},persist:function(){},isPersistent:Or}),t}var wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ii=Se(wn),mr=W({},wn,{view:0,detail:0}),Of=Se(mr),fo,po,Dn,Pl=W({},mr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Mi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Dn&&(Dn&&e.type==="mousemove"?(fo=e.screenX-Dn.screenX,po=e.screenY-Dn.screenY):po=fo=0,Dn=e),fo)},movementY:function(e){return"movementY"in e?e.movementY:po}}),ps=Se(Pl),Ff=W({},Pl,{dataTransfer:0}),$f=Se(Ff),jf=W({},mr,{relatedTarget:0}),mo=Se(jf),Af=W({},wn,{animationName:0,elapsedTime:0,pseudoElement:0}),Uf=Se(Af),Bf=W({},wn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Vf=Se(Bf),Wf=W({},wn,{data:0}),ms=Se(Wf),Hf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},bf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Qf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Qf[e])?!!t[e]:!1}function Mi(){return Yf}var Kf=W({},mr,{key:function(e){if(e.key){var t=Hf[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Gr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?bf[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Mi,charCode:function(e){return e.type==="keypress"?Gr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Gr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Xf=Se(Kf),Gf=W({},Pl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gs=Se(Gf),Zf=W({},mr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Mi}),Jf=Se(Zf),qf=W({},wn,{propertyName:0,elapsedTime:0,pseudoElement:0}),ep=Se(qf),tp=W({},Pl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),np=Se(tp),rp=[9,13,27,32],Oi=qe&&"CompositionEvent"in window,Wn=null;qe&&"documentMode"in document&&(Wn=document.documentMode);var lp=qe&&"TextEvent"in window&&!Wn,ja=qe&&(!Oi||Wn&&8<Wn&&11>=Wn),hs=" ",ys=!1;function Aa(e,t){switch(e){case"keyup":return rp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ua(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Gt=!1;function op(e,t){switch(e){case"compositionend":return Ua(t);case"keypress":return t.which!==32?null:(ys=!0,hs);case"textInput":return e=t.data,e===hs&&ys?null:e;default:return null}}function ip(e,t){if(Gt)return e==="compositionend"||!Oi&&Aa(e,t)?(e=$a(),Xr=Di=dt=null,Gt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ja&&t.locale!=="ko"?null:t.data;default:return null}}var up={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!up[e.type]:t==="textarea"}function Ba(e,t,n,r){va(r),t=dl(t,"onChange"),0<t.length&&(n=new Ii("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Hn=null,nr=null;function sp(e){Ja(e,0)}function Ll(e){var t=qt(e);if(da(t))return e}function ap(e,t){if(e==="change")return t}var Va=!1;qe&&(qe?($r="oninput"in document,$r||(go=document.createElement("div"),go.setAttribute("oninput","return;"),$r=typeof go.oninput=="function"),Fr=$r):Fr=!1,Va=Fr&&(!document.documentMode||9<document.documentMode));var Fr,$r,go;function xs(){Hn&&(Hn.detachEvent("onpropertychange",Wa),nr=Hn=null)}function Wa(e){if(e.propertyName==="value"&&Ll(nr)){var t=[];Ba(t,nr,e,zi(e)),Sa(sp,t)}}function cp(e,t,n){e==="focusin"?(xs(),Hn=t,nr=n,Hn.attachEvent("onpropertychange",Wa)):e==="focusout"&&xs()}function dp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ll(nr)}function fp(e,t){if(e==="click")return Ll(t)}function pp(e,t){if(e==="input"||e==="change")return Ll(t)}function mp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var je=typeof Object.is=="function"?Object.is:mp;function rr(e,t){if(je(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!Po.call(t,l)||!je(e[l],t[l]))return!1}return!0}function ws(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ks(e,t){var n=ws(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ws(n)}}function Ha(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ha(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ba(){for(var e=window,t=ll();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ll(e.document)}return t}function Fi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function gp(e){var t=ba(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Ha(n.ownerDocument.documentElement,n)){if(r!==null&&Fi(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,o=Math.min(r.start,l);r=r.end===void 0?o:Math.min(r.end,l),!e.extend&&o>r&&(l=r,r=o,o=l),l=ks(n,o);var i=ks(n,r);l&&i&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var hp=qe&&"documentMode"in document&&11>=document.documentMode,Zt=null,Ko=null,bn=null,Xo=!1;function Ss(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Xo||Zt==null||Zt!==ll(r)||(r=Zt,"selectionStart"in r&&Fi(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),bn&&rr(bn,r)||(bn=r,r=dl(Ko,"onSelect"),0<r.length&&(t=new Ii("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Zt)))}function jr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Jt={animationend:jr("Animation","AnimationEnd"),animationiteration:jr("Animation","AnimationIteration"),animationstart:jr("Animation","AnimationStart"),transitionend:jr("Transition","TransitionEnd")},ho={},Qa={};qe&&(Qa=document.createElement("div").style,"AnimationEvent"in window||(delete Jt.animationend.animation,delete Jt.animationiteration.animation,delete Jt.animationstart.animation),"TransitionEvent"in window||delete Jt.transitionend.transition);function Rl(e){if(ho[e])return ho[e];if(!Jt[e])return e;var t=Jt[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Qa)return ho[e]=t[n];return e}var Ya=Rl("animationend"),Ka=Rl("animationiteration"),Xa=Rl("animationstart"),Ga=Rl("transitionend"),Za=new Map,Es="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Et(e,t){Za.set(e,t),At(t,[e])}for(Ar=0;Ar<Es.length;Ar++)Ur=Es[Ar],Cs=Ur.toLowerCase(),Ns=Ur[0].toUpperCase()+Ur.slice(1),Et(Cs,"on"+Ns);var Ur,Cs,Ns,Ar;Et(Ya,"onAnimationEnd");Et(Ka,"onAnimationIteration");Et(Xa,"onAnimationStart");Et("dblclick","onDoubleClick");Et("focusin","onFocus");Et("focusout","onBlur");Et(Ga,"onTransitionEnd");pn("onMouseEnter",["mouseout","mouseover"]);pn("onMouseLeave",["mouseout","mouseover"]);pn("onPointerEnter",["pointerout","pointerover"]);pn("onPointerLeave",["pointerout","pointerover"]);At("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));At("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));At("onBeforeInput",["compositionend","keypress","textInput","paste"]);At("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));At("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));At("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Un="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),yp=new Set("cancel close invalid load scroll toggle".split(" ").concat(Un));function _s(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,yf(r,t,void 0,e),e.currentTarget=null}function Ja(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var u=r[i],s=u.instance,c=u.currentTarget;if(u=u.listener,s!==o&&l.isPropagationStopped())break e;_s(l,u,c),o=s}else for(i=0;i<r.length;i++){if(u=r[i],s=u.instance,c=u.currentTarget,u=u.listener,s!==o&&l.isPropagationStopped())break e;_s(l,u,c),o=s}}}if(il)throw e=Ho,il=!1,Ho=null,e}function O(e,t){var n=t[ei];n===void 0&&(n=t[ei]=new Set);var r=e+"__bubble";n.has(r)||(qa(t,e,2,!1),n.add(r))}function yo(e,t,n){var r=0;t&&(r|=4),qa(n,e,r,t)}var Br="_reactListening"+Math.random().toString(36).slice(2);function lr(e){if(!e[Br]){e[Br]=!0,ia.forEach(function(n){n!=="selectionchange"&&(yp.has(n)||yo(n,!1,e),yo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Br]||(t[Br]=!0,yo("selectionchange",!1,t))}}function qa(e,t,n,r){switch(Fa(t)){case 1:var l=If;break;case 4:l=Mf;break;default:l=Ri}n=l.bind(null,t,n,e),l=void 0,!Wo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function vo(e,t,n,r,l){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var u=r.stateNode.containerInfo;if(u===l||u.nodeType===8&&u.parentNode===l)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&(s=i.stateNode.containerInfo,s===l||s.nodeType===8&&s.parentNode===l))return;i=i.return}for(;u!==null;){if(i=Pt(u),i===null)return;if(s=i.tag,s===5||s===6){r=o=i;continue e}u=u.parentNode}}r=r.return}Sa(function(){var c=o,m=zi(n),g=[];e:{var p=Za.get(e);if(p!==void 0){var v=Ii,x=e;switch(e){case"keypress":if(Gr(n)===0)break e;case"keydown":case"keyup":v=Xf;break;case"focusin":x="focus",v=mo;break;case"focusout":x="blur",v=mo;break;case"beforeblur":case"afterblur":v=mo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=ps;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=$f;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=Jf;break;case Ya:case Ka:case Xa:v=Uf;break;case Ga:v=ep;break;case"scroll":v=Of;break;case"wheel":v=np;break;case"copy":case"cut":case"paste":v=Vf;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=gs}var k=(t&4)!==0,U=!k&&e==="scroll",d=k?p!==null?p+"Capture":null:p;k=[];for(var a=c,f;a!==null;){f=a;var y=f.stateNode;if(f.tag===5&&y!==null&&(f=y,d!==null&&(y=Jn(a,d),y!=null&&k.push(or(a,y,f)))),U)break;a=a.return}0<k.length&&(p=new v(p,x,null,n,m),g.push({event:p,listeners:k}))}}if(!(t&7)){e:{if(p=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",p&&n!==Bo&&(x=n.relatedTarget||n.fromElement)&&(Pt(x)||x[et]))break e;if((v||p)&&(p=m.window===m?m:(p=m.ownerDocument)?p.defaultView||p.parentWindow:window,v?(x=n.relatedTarget||n.toElement,v=c,x=x?Pt(x):null,x!==null&&(U=Ut(x),x!==U||x.tag!==5&&x.tag!==6)&&(x=null)):(v=null,x=c),v!==x)){if(k=ps,y="onMouseLeave",d="onMouseEnter",a="mouse",(e==="pointerout"||e==="pointerover")&&(k=gs,y="onPointerLeave",d="onPointerEnter",a="pointer"),U=v==null?p:qt(v),f=x==null?p:qt(x),p=new k(y,a+"leave",v,n,m),p.target=U,p.relatedTarget=f,y=null,Pt(m)===c&&(k=new k(d,a+"enter",x,n,m),k.target=f,k.relatedTarget=U,y=k),U=y,v&&x)t:{for(k=v,d=x,a=0,f=k;f;f=Yt(f))a++;for(f=0,y=d;y;y=Yt(y))f++;for(;0<a-f;)k=Yt(k),a--;for(;0<f-a;)d=Yt(d),f--;for(;a--;){if(k===d||d!==null&&k===d.alternate)break t;k=Yt(k),d=Yt(d)}k=null}else k=null;v!==null&&zs(g,p,v,k,!1),x!==null&&U!==null&&zs(g,U,x,k,!0)}}e:{if(p=c?qt(c):window,v=p.nodeName&&p.nodeName.toLowerCase(),v==="select"||v==="input"&&p.type==="file")var S=ap;else if(vs(p))if(Va)S=pp;else{S=dp;var C=cp}else(v=p.nodeName)&&v.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(S=fp);if(S&&(S=S(e,c))){Ba(g,S,n,m);break e}C&&C(e,p,c),e==="focusout"&&(C=p._wrapperState)&&C.controlled&&p.type==="number"&&Fo(p,"number",p.value)}switch(C=c?qt(c):window,e){case"focusin":(vs(C)||C.contentEditable==="true")&&(Zt=C,Ko=c,bn=null);break;case"focusout":bn=Ko=Zt=null;break;case"mousedown":Xo=!0;break;case"contextmenu":case"mouseup":case"dragend":Xo=!1,Ss(g,n,m);break;case"selectionchange":if(hp)break;case"keydown":case"keyup":Ss(g,n,m)}var N;if(Oi)e:{switch(e){case"compositionstart":var _="onCompositionStart";break e;case"compositionend":_="onCompositionEnd";break e;case"compositionupdate":_="onCompositionUpdate";break e}_=void 0}else Gt?Aa(e,n)&&(_="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(_="onCompositionStart");_&&(ja&&n.locale!=="ko"&&(Gt||_!=="onCompositionStart"?_==="onCompositionEnd"&&Gt&&(N=$a()):(dt=m,Di="value"in dt?dt.value:dt.textContent,Gt=!0)),C=dl(c,_),0<C.length&&(_=new ms(_,e,null,n,m),g.push({event:_,listeners:C}),N?_.data=N:(N=Ua(n),N!==null&&(_.data=N)))),(N=lp?op(e,n):ip(e,n))&&(c=dl(c,"onBeforeInput"),0<c.length&&(m=new ms("onBeforeInput","beforeinput",null,n,m),g.push({event:m,listeners:c}),m.data=N))}Ja(g,t)})}function or(e,t,n){return{instance:e,listener:t,currentTarget:n}}function dl(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,o=l.stateNode;l.tag===5&&o!==null&&(l=o,o=Jn(e,n),o!=null&&r.unshift(or(e,o,l)),o=Jn(e,t),o!=null&&r.push(or(e,o,l))),e=e.return}return r}function Yt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function zs(e,t,n,r,l){for(var o=t._reactName,i=[];n!==null&&n!==r;){var u=n,s=u.alternate,c=u.stateNode;if(s!==null&&s===r)break;u.tag===5&&c!==null&&(u=c,l?(s=Jn(n,o),s!=null&&i.unshift(or(n,s,u))):l||(s=Jn(n,o),s!=null&&i.push(or(n,s,u)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var vp=/\r\n?/g,xp=/\u0000|\uFFFD/g;function Ts(e){return(typeof e=="string"?e:""+e).replace(vp,`
`).replace(xp,"")}function Vr(e,t,n){if(t=Ts(t),Ts(e)!==t&&n)throw Error(h(425))}function fl(){}var Go=null,Zo=null;function Jo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var qo=typeof setTimeout=="function"?setTimeout:void 0,wp=typeof clearTimeout=="function"?clearTimeout:void 0,Ps=typeof Promise=="function"?Promise:void 0,kp=typeof queueMicrotask=="function"?queueMicrotask:typeof Ps<"u"?function(e){return Ps.resolve(null).then(e).catch(Sp)}:qo;function Sp(e){setTimeout(function(){throw e})}function xo(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),tr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);tr(t)}function ht(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ls(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var kn=Math.random().toString(36).slice(2),We="__reactFiber$"+kn,ir="__reactProps$"+kn,et="__reactContainer$"+kn,ei="__reactEvents$"+kn,Ep="__reactListeners$"+kn,Cp="__reactHandles$"+kn;function Pt(e){var t=e[We];if(t)return t;for(var n=e.parentNode;n;){if(t=n[et]||n[We]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ls(e);e!==null;){if(n=e[We])return n;e=Ls(e)}return t}e=n,n=e.parentNode}return null}function gr(e){return e=e[We]||e[et],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function qt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(h(33))}function Dl(e){return e[ir]||null}var ti=[],en=-1;function Ct(e){return{current:e}}function F(e){0>en||(e.current=ti[en],ti[en]=null,en--)}function M(e,t){en++,ti[en]=e.current,e.current=t}var St={},ue=Ct(St),me=Ct(!1),Mt=St;function mn(e,t){var n=e.type.contextTypes;if(!n)return St;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},o;for(o in n)l[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function ge(e){return e=e.childContextTypes,e!=null}function pl(){F(me),F(ue)}function Rs(e,t,n){if(ue.current!==St)throw Error(h(168));M(ue,t),M(me,n)}function ec(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(h(108,cf(e)||"Unknown",l));return W({},n,r)}function ml(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||St,Mt=ue.current,M(ue,e),M(me,me.current),!0}function Ds(e,t,n){var r=e.stateNode;if(!r)throw Error(h(169));n?(e=ec(e,t,Mt),r.__reactInternalMemoizedMergedChildContext=e,F(me),F(ue),M(ue,e)):F(me),M(me,n)}var Xe=null,Il=!1,wo=!1;function tc(e){Xe===null?Xe=[e]:Xe.push(e)}function Np(e){Il=!0,tc(e)}function Nt(){if(!wo&&Xe!==null){wo=!0;var e=0,t=D;try{var n=Xe;for(D=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Xe=null,Il=!1}catch(l){throw Xe!==null&&(Xe=Xe.slice(e+1)),_a(Ti,Nt),l}finally{D=t,wo=!1}}return null}var tn=[],nn=0,gl=null,hl=0,Ne=[],_e=0,Ot=null,Ge=1,Ze="";function zt(e,t){tn[nn++]=hl,tn[nn++]=gl,gl=e,hl=t}function nc(e,t,n){Ne[_e++]=Ge,Ne[_e++]=Ze,Ne[_e++]=Ot,Ot=e;var r=Ge;e=Ze;var l=32-Fe(r)-1;r&=~(1<<l),n+=1;var o=32-Fe(t)+l;if(30<o){var i=l-l%5;o=(r&(1<<i)-1).toString(32),r>>=i,l-=i,Ge=1<<32-Fe(t)+l|n<<l|r,Ze=o+e}else Ge=1<<o|n<<l|r,Ze=e}function $i(e){e.return!==null&&(zt(e,1),nc(e,1,0))}function ji(e){for(;e===gl;)gl=tn[--nn],tn[nn]=null,hl=tn[--nn],tn[nn]=null;for(;e===Ot;)Ot=Ne[--_e],Ne[_e]=null,Ze=Ne[--_e],Ne[_e]=null,Ge=Ne[--_e],Ne[_e]=null}var we=null,xe=null,j=!1,Oe=null;function rc(e,t){var n=ze(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Is(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,we=e,xe=ht(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,we=e,xe=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Ot!==null?{id:Ge,overflow:Ze}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=ze(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,we=e,xe=null,!0):!1;default:return!1}}function ni(e){return(e.mode&1)!==0&&(e.flags&128)===0}function ri(e){if(j){var t=xe;if(t){var n=t;if(!Is(e,t)){if(ni(e))throw Error(h(418));t=ht(n.nextSibling);var r=we;t&&Is(e,t)?rc(r,n):(e.flags=e.flags&-4097|2,j=!1,we=e)}}else{if(ni(e))throw Error(h(418));e.flags=e.flags&-4097|2,j=!1,we=e}}}function Ms(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;we=e}function Wr(e){if(e!==we)return!1;if(!j)return Ms(e),j=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Jo(e.type,e.memoizedProps)),t&&(t=xe)){if(ni(e))throw lc(),Error(h(418));for(;t;)rc(e,t),t=ht(t.nextSibling)}if(Ms(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(h(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){xe=ht(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}xe=null}}else xe=we?ht(e.stateNode.nextSibling):null;return!0}function lc(){for(var e=xe;e;)e=ht(e.nextSibling)}function gn(){xe=we=null,j=!1}function Ai(e){Oe===null?Oe=[e]:Oe.push(e)}var _p=rt.ReactCurrentBatchConfig;function In(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(h(309));var r=n.stateNode}if(!r)throw Error(h(147,e));var l=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(i){var u=l.refs;i===null?delete u[o]:u[o]=i},t._stringRef=o,t)}if(typeof e!="string")throw Error(h(284));if(!n._owner)throw Error(h(290,e))}return e}function Hr(e,t){throw e=Object.prototype.toString.call(t),Error(h(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Os(e){var t=e._init;return t(e._payload)}function oc(e){function t(d,a){if(e){var f=d.deletions;f===null?(d.deletions=[a],d.flags|=16):f.push(a)}}function n(d,a){if(!e)return null;for(;a!==null;)t(d,a),a=a.sibling;return null}function r(d,a){for(d=new Map;a!==null;)a.key!==null?d.set(a.key,a):d.set(a.index,a),a=a.sibling;return d}function l(d,a){return d=wt(d,a),d.index=0,d.sibling=null,d}function o(d,a,f){return d.index=f,e?(f=d.alternate,f!==null?(f=f.index,f<a?(d.flags|=2,a):f):(d.flags|=2,a)):(d.flags|=1048576,a)}function i(d){return e&&d.alternate===null&&(d.flags|=2),d}function u(d,a,f,y){return a===null||a.tag!==6?(a=zo(f,d.mode,y),a.return=d,a):(a=l(a,f),a.return=d,a)}function s(d,a,f,y){var S=f.type;return S===Xt?m(d,a,f.props.children,y,f.key):a!==null&&(a.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===ut&&Os(S)===a.type)?(y=l(a,f.props),y.ref=In(d,a,f),y.return=d,y):(y=rl(f.type,f.key,f.props,null,d.mode,y),y.ref=In(d,a,f),y.return=d,y)}function c(d,a,f,y){return a===null||a.tag!==4||a.stateNode.containerInfo!==f.containerInfo||a.stateNode.implementation!==f.implementation?(a=To(f,d.mode,y),a.return=d,a):(a=l(a,f.children||[]),a.return=d,a)}function m(d,a,f,y,S){return a===null||a.tag!==7?(a=It(f,d.mode,y,S),a.return=d,a):(a=l(a,f),a.return=d,a)}function g(d,a,f){if(typeof a=="string"&&a!==""||typeof a=="number")return a=zo(""+a,d.mode,f),a.return=d,a;if(typeof a=="object"&&a!==null){switch(a.$$typeof){case Pr:return f=rl(a.type,a.key,a.props,null,d.mode,f),f.ref=In(d,null,a),f.return=d,f;case Kt:return a=To(a,d.mode,f),a.return=d,a;case ut:var y=a._init;return g(d,y(a._payload),f)}if(jn(a)||Pn(a))return a=It(a,d.mode,f,null),a.return=d,a;Hr(d,a)}return null}function p(d,a,f,y){var S=a!==null?a.key:null;if(typeof f=="string"&&f!==""||typeof f=="number")return S!==null?null:u(d,a,""+f,y);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Pr:return f.key===S?s(d,a,f,y):null;case Kt:return f.key===S?c(d,a,f,y):null;case ut:return S=f._init,p(d,a,S(f._payload),y)}if(jn(f)||Pn(f))return S!==null?null:m(d,a,f,y,null);Hr(d,f)}return null}function v(d,a,f,y,S){if(typeof y=="string"&&y!==""||typeof y=="number")return d=d.get(f)||null,u(a,d,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Pr:return d=d.get(y.key===null?f:y.key)||null,s(a,d,y,S);case Kt:return d=d.get(y.key===null?f:y.key)||null,c(a,d,y,S);case ut:var C=y._init;return v(d,a,f,C(y._payload),S)}if(jn(y)||Pn(y))return d=d.get(f)||null,m(a,d,y,S,null);Hr(a,y)}return null}function x(d,a,f,y){for(var S=null,C=null,N=a,_=a=0,G=null;N!==null&&_<f.length;_++){N.index>_?(G=N,N=null):G=N.sibling;var R=p(d,N,f[_],y);if(R===null){N===null&&(N=G);break}e&&N&&R.alternate===null&&t(d,N),a=o(R,a,_),C===null?S=R:C.sibling=R,C=R,N=G}if(_===f.length)return n(d,N),j&&zt(d,_),S;if(N===null){for(;_<f.length;_++)N=g(d,f[_],y),N!==null&&(a=o(N,a,_),C===null?S=N:C.sibling=N,C=N);return j&&zt(d,_),S}for(N=r(d,N);_<f.length;_++)G=v(N,d,_,f[_],y),G!==null&&(e&&G.alternate!==null&&N.delete(G.key===null?_:G.key),a=o(G,a,_),C===null?S=G:C.sibling=G,C=G);return e&&N.forEach(function(lt){return t(d,lt)}),j&&zt(d,_),S}function k(d,a,f,y){var S=Pn(f);if(typeof S!="function")throw Error(h(150));if(f=S.call(f),f==null)throw Error(h(151));for(var C=S=null,N=a,_=a=0,G=null,R=f.next();N!==null&&!R.done;_++,R=f.next()){N.index>_?(G=N,N=null):G=N.sibling;var lt=p(d,N,R.value,y);if(lt===null){N===null&&(N=G);break}e&&N&&lt.alternate===null&&t(d,N),a=o(lt,a,_),C===null?S=lt:C.sibling=lt,C=lt,N=G}if(R.done)return n(d,N),j&&zt(d,_),S;if(N===null){for(;!R.done;_++,R=f.next())R=g(d,R.value,y),R!==null&&(a=o(R,a,_),C===null?S=R:C.sibling=R,C=R);return j&&zt(d,_),S}for(N=r(d,N);!R.done;_++,R=f.next())R=v(N,d,_,R.value,y),R!==null&&(e&&R.alternate!==null&&N.delete(R.key===null?_:R.key),a=o(R,a,_),C===null?S=R:C.sibling=R,C=R);return e&&N.forEach(function(Md){return t(d,Md)}),j&&zt(d,_),S}function U(d,a,f,y){if(typeof f=="object"&&f!==null&&f.type===Xt&&f.key===null&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case Pr:e:{for(var S=f.key,C=a;C!==null;){if(C.key===S){if(S=f.type,S===Xt){if(C.tag===7){n(d,C.sibling),a=l(C,f.props.children),a.return=d,d=a;break e}}else if(C.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===ut&&Os(S)===C.type){n(d,C.sibling),a=l(C,f.props),a.ref=In(d,C,f),a.return=d,d=a;break e}n(d,C);break}else t(d,C);C=C.sibling}f.type===Xt?(a=It(f.props.children,d.mode,y,f.key),a.return=d,d=a):(y=rl(f.type,f.key,f.props,null,d.mode,y),y.ref=In(d,a,f),y.return=d,d=y)}return i(d);case Kt:e:{for(C=f.key;a!==null;){if(a.key===C)if(a.tag===4&&a.stateNode.containerInfo===f.containerInfo&&a.stateNode.implementation===f.implementation){n(d,a.sibling),a=l(a,f.children||[]),a.return=d,d=a;break e}else{n(d,a);break}else t(d,a);a=a.sibling}a=To(f,d.mode,y),a.return=d,d=a}return i(d);case ut:return C=f._init,U(d,a,C(f._payload),y)}if(jn(f))return x(d,a,f,y);if(Pn(f))return k(d,a,f,y);Hr(d,f)}return typeof f=="string"&&f!==""||typeof f=="number"?(f=""+f,a!==null&&a.tag===6?(n(d,a.sibling),a=l(a,f),a.return=d,d=a):(n(d,a),a=zo(f,d.mode,y),a.return=d,d=a),i(d)):n(d,a)}return U}var hn=oc(!0),ic=oc(!1),yl=Ct(null),vl=null,rn=null,Ui=null;function Bi(){Ui=rn=vl=null}function Vi(e){var t=yl.current;F(yl),e._currentValue=t}function li(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function dn(e,t){vl=e,Ui=rn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(pe=!0),e.firstContext=null)}function Pe(e){var t=e._currentValue;if(Ui!==e)if(e={context:e,memoizedValue:t,next:null},rn===null){if(vl===null)throw Error(h(308));rn=e,vl.dependencies={lanes:0,firstContext:e}}else rn=rn.next=e;return t}var Lt=null;function Wi(e){Lt===null?Lt=[e]:Lt.push(e)}function uc(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,Wi(t)):(n.next=l.next,l.next=n),t.interleaved=n,tt(e,r)}function tt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var st=!1;function Hi(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function sc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Je(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function yt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,L&2){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,tt(e,n)}return l=r.interleaved,l===null?(t.next=t,Wi(r)):(t.next=l.next,l.next=t),r.interleaved=t,tt(e,n)}function Zr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Pi(e,n)}}function Fs(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?l=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?l=o=t:o=o.next=t}else l=o=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function xl(e,t,n,r){var l=e.updateQueue;st=!1;var o=l.firstBaseUpdate,i=l.lastBaseUpdate,u=l.shared.pending;if(u!==null){l.shared.pending=null;var s=u,c=s.next;s.next=null,i===null?o=c:i.next=c,i=s;var m=e.alternate;m!==null&&(m=m.updateQueue,u=m.lastBaseUpdate,u!==i&&(u===null?m.firstBaseUpdate=c:u.next=c,m.lastBaseUpdate=s))}if(o!==null){var g=l.baseState;i=0,m=c=s=null,u=o;do{var p=u.lane,v=u.eventTime;if((r&p)===p){m!==null&&(m=m.next={eventTime:v,lane:0,tag:u.tag,payload:u.payload,callback:u.callback,next:null});e:{var x=e,k=u;switch(p=t,v=n,k.tag){case 1:if(x=k.payload,typeof x=="function"){g=x.call(v,g,p);break e}g=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=k.payload,p=typeof x=="function"?x.call(v,g,p):x,p==null)break e;g=W({},g,p);break e;case 2:st=!0}}u.callback!==null&&u.lane!==0&&(e.flags|=64,p=l.effects,p===null?l.effects=[u]:p.push(u))}else v={eventTime:v,lane:p,tag:u.tag,payload:u.payload,callback:u.callback,next:null},m===null?(c=m=v,s=g):m=m.next=v,i|=p;if(u=u.next,u===null){if(u=l.shared.pending,u===null)break;p=u,u=p.next,p.next=null,l.lastBaseUpdate=p,l.shared.pending=null}}while(!0);if(m===null&&(s=g),l.baseState=s,l.firstBaseUpdate=c,l.lastBaseUpdate=m,t=l.shared.interleaved,t!==null){l=t;do i|=l.lane,l=l.next;while(l!==t)}else o===null&&(l.shared.lanes=0);$t|=i,e.lanes=i,e.memoizedState=g}}function $s(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(h(191,l));l.call(r)}}}var hr={},be=Ct(hr),ur=Ct(hr),sr=Ct(hr);function Rt(e){if(e===hr)throw Error(h(174));return e}function bi(e,t){switch(M(sr,t),M(ur,e),M(be,hr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:jo(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=jo(t,e)}F(be),M(be,t)}function yn(){F(be),F(ur),F(sr)}function ac(e){Rt(sr.current);var t=Rt(be.current),n=jo(t,e.type);t!==n&&(M(ur,e),M(be,n))}function Qi(e){ur.current===e&&(F(be),F(ur))}var B=Ct(0);function wl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ko=[];function Yi(){for(var e=0;e<ko.length;e++)ko[e]._workInProgressVersionPrimary=null;ko.length=0}var Jr=rt.ReactCurrentDispatcher,So=rt.ReactCurrentBatchConfig,Ft=0,V=null,K=null,Z=null,kl=!1,Qn=!1,ar=0,zp=0;function le(){throw Error(h(321))}function Ki(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!je(e[n],t[n]))return!1;return!0}function Xi(e,t,n,r,l,o){if(Ft=o,V=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Jr.current=e===null||e.memoizedState===null?Rp:Dp,e=n(r,l),Qn){o=0;do{if(Qn=!1,ar=0,25<=o)throw Error(h(301));o+=1,Z=K=null,t.updateQueue=null,Jr.current=Ip,e=n(r,l)}while(Qn)}if(Jr.current=Sl,t=K!==null&&K.next!==null,Ft=0,Z=K=V=null,kl=!1,t)throw Error(h(300));return e}function Gi(){var e=ar!==0;return ar=0,e}function Ve(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Z===null?V.memoizedState=Z=e:Z=Z.next=e,Z}function Le(){if(K===null){var e=V.alternate;e=e!==null?e.memoizedState:null}else e=K.next;var t=Z===null?V.memoizedState:Z.next;if(t!==null)Z=t,K=e;else{if(e===null)throw Error(h(310));K=e,e={memoizedState:K.memoizedState,baseState:K.baseState,baseQueue:K.baseQueue,queue:K.queue,next:null},Z===null?V.memoizedState=Z=e:Z=Z.next=e}return Z}function cr(e,t){return typeof t=="function"?t(e):t}function Eo(e){var t=Le(),n=t.queue;if(n===null)throw Error(h(311));n.lastRenderedReducer=e;var r=K,l=r.baseQueue,o=n.pending;if(o!==null){if(l!==null){var i=l.next;l.next=o.next,o.next=i}r.baseQueue=l=o,n.pending=null}if(l!==null){o=l.next,r=r.baseState;var u=i=null,s=null,c=o;do{var m=c.lane;if((Ft&m)===m)s!==null&&(s=s.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var g={lane:m,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};s===null?(u=s=g,i=r):s=s.next=g,V.lanes|=m,$t|=m}c=c.next}while(c!==null&&c!==o);s===null?i=r:s.next=u,je(r,t.memoizedState)||(pe=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do o=l.lane,V.lanes|=o,$t|=o,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Co(e){var t=Le(),n=t.queue;if(n===null)throw Error(h(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,o=t.memoizedState;if(l!==null){n.pending=null;var i=l=l.next;do o=e(o,i.action),i=i.next;while(i!==l);je(o,t.memoizedState)||(pe=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function cc(){}function dc(e,t){var n=V,r=Le(),l=t(),o=!je(r.memoizedState,l);if(o&&(r.memoizedState=l,pe=!0),r=r.queue,Zi(mc.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||Z!==null&&Z.memoizedState.tag&1){if(n.flags|=2048,dr(9,pc.bind(null,n,r,l,t),void 0,null),J===null)throw Error(h(349));Ft&30||fc(n,t,l)}return l}function fc(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=V.updateQueue,t===null?(t={lastEffect:null,stores:null},V.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function pc(e,t,n,r){t.value=n,t.getSnapshot=r,gc(t)&&hc(e)}function mc(e,t,n){return n(function(){gc(t)&&hc(e)})}function gc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!je(e,n)}catch{return!0}}function hc(e){var t=tt(e,1);t!==null&&$e(t,e,1,-1)}function js(e){var t=Ve();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:cr,lastRenderedState:e},t.queue=e,e=e.dispatch=Lp.bind(null,V,e),[t.memoizedState,e]}function dr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=V.updateQueue,t===null?(t={lastEffect:null,stores:null},V.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function yc(){return Le().memoizedState}function qr(e,t,n,r){var l=Ve();V.flags|=e,l.memoizedState=dr(1|t,n,void 0,r===void 0?null:r)}function Ml(e,t,n,r){var l=Le();r=r===void 0?null:r;var o=void 0;if(K!==null){var i=K.memoizedState;if(o=i.destroy,r!==null&&Ki(r,i.deps)){l.memoizedState=dr(t,n,o,r);return}}V.flags|=e,l.memoizedState=dr(1|t,n,o,r)}function As(e,t){return qr(8390656,8,e,t)}function Zi(e,t){return Ml(2048,8,e,t)}function vc(e,t){return Ml(4,2,e,t)}function xc(e,t){return Ml(4,4,e,t)}function wc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function kc(e,t,n){return n=n!=null?n.concat([e]):null,Ml(4,4,wc.bind(null,t,e),n)}function Ji(){}function Sc(e,t){var n=Le();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ki(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ec(e,t){var n=Le();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ki(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Cc(e,t,n){return Ft&21?(je(n,t)||(n=Pa(),V.lanes|=n,$t|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,pe=!0),e.memoizedState=n)}function Tp(e,t){var n=D;D=n!==0&&4>n?n:4,e(!0);var r=So.transition;So.transition={};try{e(!1),t()}finally{D=n,So.transition=r}}function Nc(){return Le().memoizedState}function Pp(e,t,n){var r=xt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},_c(e))zc(t,n);else if(n=uc(e,t,n,r),n!==null){var l=ce();$e(n,e,r,l),Tc(n,t,r)}}function Lp(e,t,n){var r=xt(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(_c(e))zc(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,u=o(i,n);if(l.hasEagerState=!0,l.eagerState=u,je(u,i)){var s=t.interleaved;s===null?(l.next=l,Wi(t)):(l.next=s.next,s.next=l),t.interleaved=l;return}}catch{}finally{}n=uc(e,t,l,r),n!==null&&(l=ce(),$e(n,e,r,l),Tc(n,t,r))}}function _c(e){var t=e.alternate;return e===V||t!==null&&t===V}function zc(e,t){Qn=kl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Tc(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Pi(e,n)}}var Sl={readContext:Pe,useCallback:le,useContext:le,useEffect:le,useImperativeHandle:le,useInsertionEffect:le,useLayoutEffect:le,useMemo:le,useReducer:le,useRef:le,useState:le,useDebugValue:le,useDeferredValue:le,useTransition:le,useMutableSource:le,useSyncExternalStore:le,useId:le,unstable_isNewReconciler:!1},Rp={readContext:Pe,useCallback:function(e,t){return Ve().memoizedState=[e,t===void 0?null:t],e},useContext:Pe,useEffect:As,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,qr(4194308,4,wc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return qr(4194308,4,e,t)},useInsertionEffect:function(e,t){return qr(4,2,e,t)},useMemo:function(e,t){var n=Ve();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ve();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Pp.bind(null,V,e),[r.memoizedState,e]},useRef:function(e){var t=Ve();return e={current:e},t.memoizedState=e},useState:js,useDebugValue:Ji,useDeferredValue:function(e){return Ve().memoizedState=e},useTransition:function(){var e=js(!1),t=e[0];return e=Tp.bind(null,e[1]),Ve().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=V,l=Ve();if(j){if(n===void 0)throw Error(h(407));n=n()}else{if(n=t(),J===null)throw Error(h(349));Ft&30||fc(r,t,n)}l.memoizedState=n;var o={value:n,getSnapshot:t};return l.queue=o,As(mc.bind(null,r,o,e),[e]),r.flags|=2048,dr(9,pc.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=Ve(),t=J.identifierPrefix;if(j){var n=Ze,r=Ge;n=(r&~(1<<32-Fe(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=ar++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=zp++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Dp={readContext:Pe,useCallback:Sc,useContext:Pe,useEffect:Zi,useImperativeHandle:kc,useInsertionEffect:vc,useLayoutEffect:xc,useMemo:Ec,useReducer:Eo,useRef:yc,useState:function(){return Eo(cr)},useDebugValue:Ji,useDeferredValue:function(e){var t=Le();return Cc(t,K.memoizedState,e)},useTransition:function(){var e=Eo(cr)[0],t=Le().memoizedState;return[e,t]},useMutableSource:cc,useSyncExternalStore:dc,useId:Nc,unstable_isNewReconciler:!1},Ip={readContext:Pe,useCallback:Sc,useContext:Pe,useEffect:Zi,useImperativeHandle:kc,useInsertionEffect:vc,useLayoutEffect:xc,useMemo:Ec,useReducer:Co,useRef:yc,useState:function(){return Co(cr)},useDebugValue:Ji,useDeferredValue:function(e){var t=Le();return K===null?t.memoizedState=e:Cc(t,K.memoizedState,e)},useTransition:function(){var e=Co(cr)[0],t=Le().memoizedState;return[e,t]},useMutableSource:cc,useSyncExternalStore:dc,useId:Nc,unstable_isNewReconciler:!1};function Ie(e,t){if(e&&e.defaultProps){t=W({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function oi(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:W({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ol={isMounted:function(e){return(e=e._reactInternals)?Ut(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ce(),l=xt(e),o=Je(r,l);o.payload=t,n!=null&&(o.callback=n),t=yt(e,o,l),t!==null&&($e(t,e,l,r),Zr(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ce(),l=xt(e),o=Je(r,l);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=yt(e,o,l),t!==null&&($e(t,e,l,r),Zr(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ce(),r=xt(e),l=Je(n,r);l.tag=2,t!=null&&(l.callback=t),t=yt(e,l,r),t!==null&&($e(t,e,r,n),Zr(t,e,r))}};function Us(e,t,n,r,l,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!rr(n,r)||!rr(l,o):!0}function Pc(e,t,n){var r=!1,l=St,o=t.contextType;return typeof o=="object"&&o!==null?o=Pe(o):(l=ge(t)?Mt:ue.current,r=t.contextTypes,o=(r=r!=null)?mn(e,l):St),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Ol,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=o),t}function Bs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ol.enqueueReplaceState(t,t.state,null)}function ii(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},Hi(e);var o=t.contextType;typeof o=="object"&&o!==null?l.context=Pe(o):(o=ge(t)?Mt:ue.current,l.context=mn(e,o)),l.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(oi(e,t,o,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&Ol.enqueueReplaceState(l,l.state,null),xl(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function vn(e,t){try{var n="",r=t;do n+=af(r),r=r.return;while(r);var l=n}catch(o){l=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:l,digest:null}}function No(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function ui(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Mp=typeof WeakMap=="function"?WeakMap:Map;function Lc(e,t,n){n=Je(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Cl||(Cl=!0,yi=r),ui(e,t)},n}function Rc(e,t,n){n=Je(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){ui(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){ui(e,t),typeof r!="function"&&(vt===null?vt=new Set([this]):vt.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Vs(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Mp;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=Kp.bind(null,e,t,n),t.then(e,e))}function Ws(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Hs(e,t,n,r,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Je(-1,1),t.tag=2,yt(n,t,1))),n.lanes|=1),e)}var Op=rt.ReactCurrentOwner,pe=!1;function ae(e,t,n,r){t.child=e===null?ic(t,null,n,r):hn(t,e.child,n,r)}function bs(e,t,n,r,l){n=n.render;var o=t.ref;return dn(t,l),r=Xi(e,t,n,r,o,l),n=Gi(),e!==null&&!pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,nt(e,t,l)):(j&&n&&$i(t),t.flags|=1,ae(e,t,r,l),t.child)}function Qs(e,t,n,r,l){if(e===null){var o=n.type;return typeof o=="function"&&!iu(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Dc(e,t,o,r,l)):(e=rl(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&l)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:rr,n(i,r)&&e.ref===t.ref)return nt(e,t,l)}return t.flags|=1,e=wt(o,r),e.ref=t.ref,e.return=t,t.child=e}function Dc(e,t,n,r,l){if(e!==null){var o=e.memoizedProps;if(rr(o,r)&&e.ref===t.ref)if(pe=!1,t.pendingProps=r=o,(e.lanes&l)!==0)e.flags&131072&&(pe=!0);else return t.lanes=e.lanes,nt(e,t,l)}return si(e,t,n,r,l)}function Ic(e,t,n){var r=t.pendingProps,l=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},M(on,ve),ve|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,M(on,ve),ve|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,M(on,ve),ve|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,M(on,ve),ve|=r;return ae(e,t,l,n),t.child}function Mc(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function si(e,t,n,r,l){var o=ge(n)?Mt:ue.current;return o=mn(t,o),dn(t,l),n=Xi(e,t,n,r,o,l),r=Gi(),e!==null&&!pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,nt(e,t,l)):(j&&r&&$i(t),t.flags|=1,ae(e,t,n,l),t.child)}function Ys(e,t,n,r,l){if(ge(n)){var o=!0;ml(t)}else o=!1;if(dn(t,l),t.stateNode===null)el(e,t),Pc(t,n,r),ii(t,n,r,l),r=!0;else if(e===null){var i=t.stateNode,u=t.memoizedProps;i.props=u;var s=i.context,c=n.contextType;typeof c=="object"&&c!==null?c=Pe(c):(c=ge(n)?Mt:ue.current,c=mn(t,c));var m=n.getDerivedStateFromProps,g=typeof m=="function"||typeof i.getSnapshotBeforeUpdate=="function";g||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==r||s!==c)&&Bs(t,i,r,c),st=!1;var p=t.memoizedState;i.state=p,xl(t,r,i,l),s=t.memoizedState,u!==r||p!==s||me.current||st?(typeof m=="function"&&(oi(t,n,m,r),s=t.memoizedState),(u=st||Us(t,n,u,r,p,s,c))?(g||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),i.props=r,i.state=s,i.context=c,r=u):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,sc(e,t),u=t.memoizedProps,c=t.type===t.elementType?u:Ie(t.type,u),i.props=c,g=t.pendingProps,p=i.context,s=n.contextType,typeof s=="object"&&s!==null?s=Pe(s):(s=ge(n)?Mt:ue.current,s=mn(t,s));var v=n.getDerivedStateFromProps;(m=typeof v=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==g||p!==s)&&Bs(t,i,r,s),st=!1,p=t.memoizedState,i.state=p,xl(t,r,i,l);var x=t.memoizedState;u!==g||p!==x||me.current||st?(typeof v=="function"&&(oi(t,n,v,r),x=t.memoizedState),(c=st||Us(t,n,c,r,p,x,s)||!1)?(m||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,x,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,x,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=x),i.props=r,i.state=x,i.context=s,r=c):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),r=!1)}return ai(e,t,n,r,o,l)}function ai(e,t,n,r,l,o){Mc(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return l&&Ds(t,n,!1),nt(e,t,o);r=t.stateNode,Op.current=t;var u=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=hn(t,e.child,null,o),t.child=hn(t,null,u,o)):ae(e,t,u,o),t.memoizedState=r.state,l&&Ds(t,n,!0),t.child}function Oc(e){var t=e.stateNode;t.pendingContext?Rs(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Rs(e,t.context,!1),bi(e,t.containerInfo)}function Ks(e,t,n,r,l){return gn(),Ai(l),t.flags|=256,ae(e,t,n,r),t.child}var ci={dehydrated:null,treeContext:null,retryLane:0};function di(e){return{baseLanes:e,cachePool:null,transitions:null}}function Fc(e,t,n){var r=t.pendingProps,l=B.current,o=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(l&2)!==0),u?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),M(B,l&1),e===null)return ri(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(i=r.children,e=r.fallback,o?(r=t.mode,o=t.child,i={mode:"hidden",children:i},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=i):o=jl(i,r,0,null),e=It(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=di(n),t.memoizedState=ci,e):qi(t,i));if(l=e.memoizedState,l!==null&&(u=l.dehydrated,u!==null))return Fp(e,t,i,r,u,l,n);if(o){o=r.fallback,i=t.mode,l=e.child,u=l.sibling;var s={mode:"hidden",children:r.children};return!(i&1)&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=wt(l,s),r.subtreeFlags=l.subtreeFlags&14680064),u!==null?o=wt(u,o):(o=It(o,i,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,i=e.child.memoizedState,i=i===null?di(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},o.memoizedState=i,o.childLanes=e.childLanes&~n,t.memoizedState=ci,r}return o=e.child,e=o.sibling,r=wt(o,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function qi(e,t){return t=jl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function br(e,t,n,r){return r!==null&&Ai(r),hn(t,e.child,null,n),e=qi(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Fp(e,t,n,r,l,o,i){if(n)return t.flags&256?(t.flags&=-257,r=No(Error(h(422))),br(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,l=t.mode,r=jl({mode:"visible",children:r.children},l,0,null),o=It(o,l,i,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&hn(t,e.child,null,i),t.child.memoizedState=di(i),t.memoizedState=ci,o);if(!(t.mode&1))return br(e,t,i,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var u=r.dgst;return r=u,o=Error(h(419)),r=No(o,r,void 0),br(e,t,i,r)}if(u=(i&e.childLanes)!==0,pe||u){if(r=J,r!==null){switch(i&-i){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(r.suspendedLanes|i)?0:l,l!==0&&l!==o.retryLane&&(o.retryLane=l,tt(e,l),$e(r,e,l,-1))}return ou(),r=No(Error(h(421))),br(e,t,i,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=Xp.bind(null,e),l._reactRetry=t,null):(e=o.treeContext,xe=ht(l.nextSibling),we=t,j=!0,Oe=null,e!==null&&(Ne[_e++]=Ge,Ne[_e++]=Ze,Ne[_e++]=Ot,Ge=e.id,Ze=e.overflow,Ot=t),t=qi(t,r.children),t.flags|=4096,t)}function Xs(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),li(e.return,t,n)}function _o(e,t,n,r,l){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=l)}function $c(e,t,n){var r=t.pendingProps,l=r.revealOrder,o=r.tail;if(ae(e,t,r.children,n),r=B.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Xs(e,n,t);else if(e.tag===19)Xs(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(M(B,r),!(t.mode&1))t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&wl(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),_o(t,!1,l,n,o);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&wl(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}_o(t,!0,n,null,o);break;case"together":_o(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function el(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function nt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),$t|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(h(153));if(t.child!==null){for(e=t.child,n=wt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=wt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function $p(e,t,n){switch(t.tag){case 3:Oc(t),gn();break;case 5:ac(t);break;case 1:ge(t.type)&&ml(t);break;case 4:bi(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;M(yl,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(M(B,B.current&1),t.flags|=128,null):n&t.child.childLanes?Fc(e,t,n):(M(B,B.current&1),e=nt(e,t,n),e!==null?e.sibling:null);M(B,B.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return $c(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),M(B,B.current),r)break;return null;case 22:case 23:return t.lanes=0,Ic(e,t,n)}return nt(e,t,n)}var jc,fi,Ac,Uc;jc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};fi=function(){};Ac=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,Rt(be.current);var o=null;switch(n){case"input":l=Mo(e,l),r=Mo(e,r),o=[];break;case"select":l=W({},l,{value:void 0}),r=W({},r,{value:void 0}),o=[];break;case"textarea":l=$o(e,l),r=$o(e,r),o=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=fl)}Ao(n,r);var i;n=null;for(c in l)if(!r.hasOwnProperty(c)&&l.hasOwnProperty(c)&&l[c]!=null)if(c==="style"){var u=l[c];for(i in u)u.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Gn.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));for(c in r){var s=r[c];if(u=l?.[c],r.hasOwnProperty(c)&&s!==u&&(s!=null||u!=null))if(c==="style")if(u){for(i in u)!u.hasOwnProperty(i)||s&&s.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in s)s.hasOwnProperty(i)&&u[i]!==s[i]&&(n||(n={}),n[i]=s[i])}else n||(o||(o=[]),o.push(c,n)),n=s;else c==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,u=u?u.__html:void 0,s!=null&&u!==s&&(o=o||[]).push(c,s)):c==="children"?typeof s!="string"&&typeof s!="number"||(o=o||[]).push(c,""+s):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Gn.hasOwnProperty(c)?(s!=null&&c==="onScroll"&&O("scroll",e),o||u===s||(o=[])):(o=o||[]).push(c,s))}n&&(o=o||[]).push("style",n);var c=o;(t.updateQueue=c)&&(t.flags|=4)}};Uc=function(e,t,n,r){n!==r&&(t.flags|=4)};function Mn(e,t){if(!j)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function oe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function jp(e,t,n){var r=t.pendingProps;switch(ji(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return oe(t),null;case 1:return ge(t.type)&&pl(),oe(t),null;case 3:return r=t.stateNode,yn(),F(me),F(ue),Yi(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Wr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Oe!==null&&(wi(Oe),Oe=null))),fi(e,t),oe(t),null;case 5:Qi(t);var l=Rt(sr.current);if(n=t.type,e!==null&&t.stateNode!=null)Ac(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(h(166));return oe(t),null}if(e=Rt(be.current),Wr(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[We]=t,r[ir]=o,e=(t.mode&1)!==0,n){case"dialog":O("cancel",r),O("close",r);break;case"iframe":case"object":case"embed":O("load",r);break;case"video":case"audio":for(l=0;l<Un.length;l++)O(Un[l],r);break;case"source":O("error",r);break;case"img":case"image":case"link":O("error",r),O("load",r);break;case"details":O("toggle",r);break;case"input":rs(r,o),O("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},O("invalid",r);break;case"textarea":os(r,o),O("invalid",r)}Ao(n,o),l=null;for(var i in o)if(o.hasOwnProperty(i)){var u=o[i];i==="children"?typeof u=="string"?r.textContent!==u&&(o.suppressHydrationWarning!==!0&&Vr(r.textContent,u,e),l=["children",u]):typeof u=="number"&&r.textContent!==""+u&&(o.suppressHydrationWarning!==!0&&Vr(r.textContent,u,e),l=["children",""+u]):Gn.hasOwnProperty(i)&&u!=null&&i==="onScroll"&&O("scroll",r)}switch(n){case"input":Lr(r),ls(r,o,!0);break;case"textarea":Lr(r),is(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=fl)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=ma(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[We]=t,e[ir]=r,jc(e,t,!1,!1),t.stateNode=e;e:{switch(i=Uo(n,r),n){case"dialog":O("cancel",e),O("close",e),l=r;break;case"iframe":case"object":case"embed":O("load",e),l=r;break;case"video":case"audio":for(l=0;l<Un.length;l++)O(Un[l],e);l=r;break;case"source":O("error",e),l=r;break;case"img":case"image":case"link":O("error",e),O("load",e),l=r;break;case"details":O("toggle",e),l=r;break;case"input":rs(e,r),l=Mo(e,r),O("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=W({},r,{value:void 0}),O("invalid",e);break;case"textarea":os(e,r),l=$o(e,r),O("invalid",e);break;default:l=r}Ao(n,l),u=l;for(o in u)if(u.hasOwnProperty(o)){var s=u[o];o==="style"?ya(e,s):o==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&ga(e,s)):o==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&Zn(e,s):typeof s=="number"&&Zn(e,""+s):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Gn.hasOwnProperty(o)?s!=null&&o==="onScroll"&&O("scroll",e):s!=null&&Ei(e,o,s,i))}switch(n){case"input":Lr(e),ls(e,r,!1);break;case"textarea":Lr(e),is(e);break;case"option":r.value!=null&&e.setAttribute("value",""+kt(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?un(e,!!r.multiple,o,!1):r.defaultValue!=null&&un(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=fl)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return oe(t),null;case 6:if(e&&t.stateNode!=null)Uc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(h(166));if(n=Rt(sr.current),Rt(be.current),Wr(t)){if(r=t.stateNode,n=t.memoizedProps,r[We]=t,(o=r.nodeValue!==n)&&(e=we,e!==null))switch(e.tag){case 3:Vr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Vr(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[We]=t,t.stateNode=r}return oe(t),null;case 13:if(F(B),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(j&&xe!==null&&t.mode&1&&!(t.flags&128))lc(),gn(),t.flags|=98560,o=!1;else if(o=Wr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(h(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(h(317));o[We]=t}else gn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;oe(t),o=!1}else Oe!==null&&(wi(Oe),Oe=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||B.current&1?X===0&&(X=3):ou())),t.updateQueue!==null&&(t.flags|=4),oe(t),null);case 4:return yn(),fi(e,t),e===null&&lr(t.stateNode.containerInfo),oe(t),null;case 10:return Vi(t.type._context),oe(t),null;case 17:return ge(t.type)&&pl(),oe(t),null;case 19:if(F(B),o=t.memoizedState,o===null)return oe(t),null;if(r=(t.flags&128)!==0,i=o.rendering,i===null)if(r)Mn(o,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(i=wl(e),i!==null){for(t.flags|=128,Mn(o,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,i=o.alternate,i===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,o.type=i.type,e=i.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return M(B,B.current&1|2),t.child}e=e.sibling}o.tail!==null&&b()>xn&&(t.flags|=128,r=!0,Mn(o,!1),t.lanes=4194304)}else{if(!r)if(e=wl(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Mn(o,!0),o.tail===null&&o.tailMode==="hidden"&&!i.alternate&&!j)return oe(t),null}else 2*b()-o.renderingStartTime>xn&&n!==1073741824&&(t.flags|=128,r=!0,Mn(o,!1),t.lanes=4194304);o.isBackwards?(i.sibling=t.child,t.child=i):(n=o.last,n!==null?n.sibling=i:t.child=i,o.last=i)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=b(),t.sibling=null,n=B.current,M(B,r?n&1|2:n&1),t):(oe(t),null);case 22:case 23:return lu(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?ve&1073741824&&(oe(t),t.subtreeFlags&6&&(t.flags|=8192)):oe(t),null;case 24:return null;case 25:return null}throw Error(h(156,t.tag))}function Ap(e,t){switch(ji(t),t.tag){case 1:return ge(t.type)&&pl(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return yn(),F(me),F(ue),Yi(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Qi(t),null;case 13:if(F(B),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(h(340));gn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return F(B),null;case 4:return yn(),null;case 10:return Vi(t.type._context),null;case 22:case 23:return lu(),null;case 24:return null;default:return null}}var Qr=!1,ie=!1,Up=typeof WeakSet=="function"?WeakSet:Set,w=null;function ln(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){H(e,t,r)}else n.current=null}function pi(e,t,n){try{n()}catch(r){H(e,t,r)}}var Gs=!1;function Bp(e,t){if(Go=al,e=ba(),Fi(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var i=0,u=-1,s=-1,c=0,m=0,g=e,p=null;t:for(;;){for(var v;g!==n||l!==0&&g.nodeType!==3||(u=i+l),g!==o||r!==0&&g.nodeType!==3||(s=i+r),g.nodeType===3&&(i+=g.nodeValue.length),(v=g.firstChild)!==null;)p=g,g=v;for(;;){if(g===e)break t;if(p===n&&++c===l&&(u=i),p===o&&++m===r&&(s=i),(v=g.nextSibling)!==null)break;g=p,p=g.parentNode}g=v}n=u===-1||s===-1?null:{start:u,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(Zo={focusedElem:e,selectionRange:n},al=!1,w=t;w!==null;)if(t=w,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,w=e;else for(;w!==null;){t=w;try{var x=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var k=x.memoizedProps,U=x.memoizedState,d=t.stateNode,a=d.getSnapshotBeforeUpdate(t.elementType===t.type?k:Ie(t.type,k),U);d.__reactInternalSnapshotBeforeUpdate=a}break;case 3:var f=t.stateNode.containerInfo;f.nodeType===1?f.textContent="":f.nodeType===9&&f.documentElement&&f.removeChild(f.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(h(163))}}catch(y){H(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,w=e;break}w=t.return}return x=Gs,Gs=!1,x}function Yn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var o=l.destroy;l.destroy=void 0,o!==void 0&&pi(t,n,o)}l=l.next}while(l!==r)}}function Fl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function mi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Bc(e){var t=e.alternate;t!==null&&(e.alternate=null,Bc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[We],delete t[ir],delete t[ei],delete t[Ep],delete t[Cp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Vc(e){return e.tag===5||e.tag===3||e.tag===4}function Zs(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Vc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function gi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=fl));else if(r!==4&&(e=e.child,e!==null))for(gi(e,t,n),e=e.sibling;e!==null;)gi(e,t,n),e=e.sibling}function hi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(hi(e,t,n),e=e.sibling;e!==null;)hi(e,t,n),e=e.sibling}var q=null,Me=!1;function it(e,t,n){for(n=n.child;n!==null;)Wc(e,t,n),n=n.sibling}function Wc(e,t,n){if(He&&typeof He.onCommitFiberUnmount=="function")try{He.onCommitFiberUnmount(Tl,n)}catch{}switch(n.tag){case 5:ie||ln(n,t);case 6:var r=q,l=Me;q=null,it(e,t,n),q=r,Me=l,q!==null&&(Me?(e=q,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):q.removeChild(n.stateNode));break;case 18:q!==null&&(Me?(e=q,n=n.stateNode,e.nodeType===8?xo(e.parentNode,n):e.nodeType===1&&xo(e,n),tr(e)):xo(q,n.stateNode));break;case 4:r=q,l=Me,q=n.stateNode.containerInfo,Me=!0,it(e,t,n),q=r,Me=l;break;case 0:case 11:case 14:case 15:if(!ie&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var o=l,i=o.destroy;o=o.tag,i!==void 0&&(o&2||o&4)&&pi(n,t,i),l=l.next}while(l!==r)}it(e,t,n);break;case 1:if(!ie&&(ln(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(u){H(n,t,u)}it(e,t,n);break;case 21:it(e,t,n);break;case 22:n.mode&1?(ie=(r=ie)||n.memoizedState!==null,it(e,t,n),ie=r):it(e,t,n);break;default:it(e,t,n)}}function Js(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Up),t.forEach(function(r){var l=Gp.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function De(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var o=e,i=t,u=i;e:for(;u!==null;){switch(u.tag){case 5:q=u.stateNode,Me=!1;break e;case 3:q=u.stateNode.containerInfo,Me=!0;break e;case 4:q=u.stateNode.containerInfo,Me=!0;break e}u=u.return}if(q===null)throw Error(h(160));Wc(o,i,l),q=null,Me=!1;var s=l.alternate;s!==null&&(s.return=null),l.return=null}catch(c){H(l,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Hc(t,e),t=t.sibling}function Hc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(De(t,e),Be(e),r&4){try{Yn(3,e,e.return),Fl(3,e)}catch(k){H(e,e.return,k)}try{Yn(5,e,e.return)}catch(k){H(e,e.return,k)}}break;case 1:De(t,e),Be(e),r&512&&n!==null&&ln(n,n.return);break;case 5:if(De(t,e),Be(e),r&512&&n!==null&&ln(n,n.return),e.flags&32){var l=e.stateNode;try{Zn(l,"")}catch(k){H(e,e.return,k)}}if(r&4&&(l=e.stateNode,l!=null)){var o=e.memoizedProps,i=n!==null?n.memoizedProps:o,u=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{u==="input"&&o.type==="radio"&&o.name!=null&&fa(l,o),Uo(u,i);var c=Uo(u,o);for(i=0;i<s.length;i+=2){var m=s[i],g=s[i+1];m==="style"?ya(l,g):m==="dangerouslySetInnerHTML"?ga(l,g):m==="children"?Zn(l,g):Ei(l,m,g,c)}switch(u){case"input":Oo(l,o);break;case"textarea":pa(l,o);break;case"select":var p=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!o.multiple;var v=o.value;v!=null?un(l,!!o.multiple,v,!1):p!==!!o.multiple&&(o.defaultValue!=null?un(l,!!o.multiple,o.defaultValue,!0):un(l,!!o.multiple,o.multiple?[]:"",!1))}l[ir]=o}catch(k){H(e,e.return,k)}}break;case 6:if(De(t,e),Be(e),r&4){if(e.stateNode===null)throw Error(h(162));l=e.stateNode,o=e.memoizedProps;try{l.nodeValue=o}catch(k){H(e,e.return,k)}}break;case 3:if(De(t,e),Be(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{tr(t.containerInfo)}catch(k){H(e,e.return,k)}break;case 4:De(t,e),Be(e);break;case 13:De(t,e),Be(e),l=e.child,l.flags&8192&&(o=l.memoizedState!==null,l.stateNode.isHidden=o,!o||l.alternate!==null&&l.alternate.memoizedState!==null||(nu=b())),r&4&&Js(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(ie=(c=ie)||m,De(t,e),ie=c):De(t,e),Be(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!m&&e.mode&1)for(w=e,m=e.child;m!==null;){for(g=w=m;w!==null;){switch(p=w,v=p.child,p.tag){case 0:case 11:case 14:case 15:Yn(4,p,p.return);break;case 1:ln(p,p.return);var x=p.stateNode;if(typeof x.componentWillUnmount=="function"){r=p,n=p.return;try{t=r,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(k){H(r,n,k)}}break;case 5:ln(p,p.return);break;case 22:if(p.memoizedState!==null){ea(g);continue}}v!==null?(v.return=p,w=v):ea(g)}m=m.sibling}e:for(m=null,g=e;;){if(g.tag===5){if(m===null){m=g;try{l=g.stateNode,c?(o=l.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(u=g.stateNode,s=g.memoizedProps.style,i=s!=null&&s.hasOwnProperty("display")?s.display:null,u.style.display=ha("display",i))}catch(k){H(e,e.return,k)}}}else if(g.tag===6){if(m===null)try{g.stateNode.nodeValue=c?"":g.memoizedProps}catch(k){H(e,e.return,k)}}else if((g.tag!==22&&g.tag!==23||g.memoizedState===null||g===e)&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break e;for(;g.sibling===null;){if(g.return===null||g.return===e)break e;m===g&&(m=null),g=g.return}m===g&&(m=null),g.sibling.return=g.return,g=g.sibling}}break;case 19:De(t,e),Be(e),r&4&&Js(e);break;case 21:break;default:De(t,e),Be(e)}}function Be(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Vc(n)){var r=n;break e}n=n.return}throw Error(h(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(Zn(l,""),r.flags&=-33);var o=Zs(e);hi(e,o,l);break;case 3:case 4:var i=r.stateNode.containerInfo,u=Zs(e);gi(e,u,i);break;default:throw Error(h(161))}}catch(s){H(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Vp(e,t,n){w=e,bc(e,t,n)}function bc(e,t,n){for(var r=(e.mode&1)!==0;w!==null;){var l=w,o=l.child;if(l.tag===22&&r){var i=l.memoizedState!==null||Qr;if(!i){var u=l.alternate,s=u!==null&&u.memoizedState!==null||ie;u=Qr;var c=ie;if(Qr=i,(ie=s)&&!c)for(w=l;w!==null;)i=w,s=i.child,i.tag===22&&i.memoizedState!==null?ta(l):s!==null?(s.return=i,w=s):ta(l);for(;o!==null;)w=o,bc(o,t,n),o=o.sibling;w=l,Qr=u,ie=c}qs(e,t,n)}else l.subtreeFlags&8772&&o!==null?(o.return=l,w=o):qs(e,t,n)}}function qs(e){for(;w!==null;){var t=w;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ie||Fl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ie)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:Ie(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&$s(t,o,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}$s(t,i,n)}break;case 5:var u=t.stateNode;if(n===null&&t.flags&4){n=u;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var m=c.memoizedState;if(m!==null){var g=m.dehydrated;g!==null&&tr(g)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(h(163))}ie||t.flags&512&&mi(t)}catch(p){H(t,t.return,p)}}if(t===e){w=null;break}if(n=t.sibling,n!==null){n.return=t.return,w=n;break}w=t.return}}function ea(e){for(;w!==null;){var t=w;if(t===e){w=null;break}var n=t.sibling;if(n!==null){n.return=t.return,w=n;break}w=t.return}}function ta(e){for(;w!==null;){var t=w;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Fl(4,t)}catch(s){H(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(s){H(t,l,s)}}var o=t.return;try{mi(t)}catch(s){H(t,o,s)}break;case 5:var i=t.return;try{mi(t)}catch(s){H(t,i,s)}}}catch(s){H(t,t.return,s)}if(t===e){w=null;break}var u=t.sibling;if(u!==null){u.return=t.return,w=u;break}w=t.return}}var Wp=Math.ceil,El=rt.ReactCurrentDispatcher,eu=rt.ReactCurrentOwner,Te=rt.ReactCurrentBatchConfig,L=0,J=null,Y=null,ee=0,ve=0,on=Ct(0),X=0,fr=null,$t=0,$l=0,tu=0,Kn=null,fe=null,nu=0,xn=1/0,Ke=null,Cl=!1,yi=null,vt=null,Yr=!1,ft=null,Nl=0,Xn=0,vi=null,tl=-1,nl=0;function ce(){return L&6?b():tl!==-1?tl:tl=b()}function xt(e){return e.mode&1?L&2&&ee!==0?ee&-ee:_p.transition!==null?(nl===0&&(nl=Pa()),nl):(e=D,e!==0||(e=window.event,e=e===void 0?16:Fa(e.type)),e):1}function $e(e,t,n,r){if(50<Xn)throw Xn=0,vi=null,Error(h(185));pr(e,n,r),(!(L&2)||e!==J)&&(e===J&&(!(L&2)&&($l|=n),X===4&&ct(e,ee)),he(e,r),n===1&&L===0&&!(t.mode&1)&&(xn=b()+500,Il&&Nt()))}function he(e,t){var n=e.callbackNode;Tf(e,t);var r=sl(e,e===J?ee:0);if(r===0)n!==null&&as(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&as(n),t===1)e.tag===0?Np(na.bind(null,e)):tc(na.bind(null,e)),kp(function(){!(L&6)&&Nt()}),n=null;else{switch(La(r)){case 1:n=Ti;break;case 4:n=za;break;case 16:n=ul;break;case 536870912:n=Ta;break;default:n=ul}n=qc(n,Qc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Qc(e,t){if(tl=-1,nl=0,L&6)throw Error(h(327));var n=e.callbackNode;if(fn()&&e.callbackNode!==n)return null;var r=sl(e,e===J?ee:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=_l(e,r);else{t=r;var l=L;L|=2;var o=Kc();(J!==e||ee!==t)&&(Ke=null,xn=b()+500,Dt(e,t));do try{Qp();break}catch(u){Yc(e,u)}while(!0);Bi(),El.current=o,L=l,Y!==null?t=0:(J=null,ee=0,t=X)}if(t!==0){if(t===2&&(l=bo(e),l!==0&&(r=l,t=xi(e,l))),t===1)throw n=fr,Dt(e,0),ct(e,r),he(e,b()),n;if(t===6)ct(e,r);else{if(l=e.current.alternate,!(r&30)&&!Hp(l)&&(t=_l(e,r),t===2&&(o=bo(e),o!==0&&(r=o,t=xi(e,o))),t===1))throw n=fr,Dt(e,0),ct(e,r),he(e,b()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(h(345));case 2:Tt(e,fe,Ke);break;case 3:if(ct(e,r),(r&130023424)===r&&(t=nu+500-b(),10<t)){if(sl(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){ce(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=qo(Tt.bind(null,e,fe,Ke),t);break}Tt(e,fe,Ke);break;case 4:if(ct(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var i=31-Fe(r);o=1<<i,i=t[i],i>l&&(l=i),r&=~o}if(r=l,r=b()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Wp(r/1960))-r,10<r){e.timeoutHandle=qo(Tt.bind(null,e,fe,Ke),r);break}Tt(e,fe,Ke);break;case 5:Tt(e,fe,Ke);break;default:throw Error(h(329))}}}return he(e,b()),e.callbackNode===n?Qc.bind(null,e):null}function xi(e,t){var n=Kn;return e.current.memoizedState.isDehydrated&&(Dt(e,t).flags|=256),e=_l(e,t),e!==2&&(t=fe,fe=n,t!==null&&wi(t)),e}function wi(e){fe===null?fe=e:fe.push.apply(fe,e)}function Hp(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],o=l.getSnapshot;l=l.value;try{if(!je(o(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ct(e,t){for(t&=~tu,t&=~$l,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Fe(t),r=1<<n;e[n]=-1,t&=~r}}function na(e){if(L&6)throw Error(h(327));fn();var t=sl(e,0);if(!(t&1))return he(e,b()),null;var n=_l(e,t);if(e.tag!==0&&n===2){var r=bo(e);r!==0&&(t=r,n=xi(e,r))}if(n===1)throw n=fr,Dt(e,0),ct(e,t),he(e,b()),n;if(n===6)throw Error(h(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Tt(e,fe,Ke),he(e,b()),null}function ru(e,t){var n=L;L|=1;try{return e(t)}finally{L=n,L===0&&(xn=b()+500,Il&&Nt())}}function jt(e){ft!==null&&ft.tag===0&&!(L&6)&&fn();var t=L;L|=1;var n=Te.transition,r=D;try{if(Te.transition=null,D=1,e)return e()}finally{D=r,Te.transition=n,L=t,!(L&6)&&Nt()}}function lu(){ve=on.current,F(on)}function Dt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,wp(n)),Y!==null)for(n=Y.return;n!==null;){var r=n;switch(ji(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&pl();break;case 3:yn(),F(me),F(ue),Yi();break;case 5:Qi(r);break;case 4:yn();break;case 13:F(B);break;case 19:F(B);break;case 10:Vi(r.type._context);break;case 22:case 23:lu()}n=n.return}if(J=e,Y=e=wt(e.current,null),ee=ve=t,X=0,fr=null,tu=$l=$t=0,fe=Kn=null,Lt!==null){for(t=0;t<Lt.length;t++)if(n=Lt[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,o=n.pending;if(o!==null){var i=o.next;o.next=l,r.next=i}n.pending=r}Lt=null}return e}function Yc(e,t){do{var n=Y;try{if(Bi(),Jr.current=Sl,kl){for(var r=V.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}kl=!1}if(Ft=0,Z=K=V=null,Qn=!1,ar=0,eu.current=null,n===null||n.return===null){X=1,fr=t,Y=null;break}e:{var o=e,i=n.return,u=n,s=t;if(t=ee,u.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=s,m=u,g=m.tag;if(!(m.mode&1)&&(g===0||g===11||g===15)){var p=m.alternate;p?(m.updateQueue=p.updateQueue,m.memoizedState=p.memoizedState,m.lanes=p.lanes):(m.updateQueue=null,m.memoizedState=null)}var v=Ws(i);if(v!==null){v.flags&=-257,Hs(v,i,u,o,t),v.mode&1&&Vs(o,c,t),t=v,s=c;var x=t.updateQueue;if(x===null){var k=new Set;k.add(s),t.updateQueue=k}else x.add(s);break e}else{if(!(t&1)){Vs(o,c,t),ou();break e}s=Error(h(426))}}else if(j&&u.mode&1){var U=Ws(i);if(U!==null){!(U.flags&65536)&&(U.flags|=256),Hs(U,i,u,o,t),Ai(vn(s,u));break e}}o=s=vn(s,u),X!==4&&(X=2),Kn===null?Kn=[o]:Kn.push(o),o=i;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var d=Lc(o,s,t);Fs(o,d);break e;case 1:u=s;var a=o.type,f=o.stateNode;if(!(o.flags&128)&&(typeof a.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(vt===null||!vt.has(f)))){o.flags|=65536,t&=-t,o.lanes|=t;var y=Rc(o,u,t);Fs(o,y);break e}}o=o.return}while(o!==null)}Gc(n)}catch(S){t=S,Y===n&&n!==null&&(Y=n=n.return);continue}break}while(!0)}function Kc(){var e=El.current;return El.current=Sl,e===null?Sl:e}function ou(){(X===0||X===3||X===2)&&(X=4),J===null||!($t&268435455)&&!($l&268435455)||ct(J,ee)}function _l(e,t){var n=L;L|=2;var r=Kc();(J!==e||ee!==t)&&(Ke=null,Dt(e,t));do try{bp();break}catch(l){Yc(e,l)}while(!0);if(Bi(),L=n,El.current=r,Y!==null)throw Error(h(261));return J=null,ee=0,X}function bp(){for(;Y!==null;)Xc(Y)}function Qp(){for(;Y!==null&&!xf();)Xc(Y)}function Xc(e){var t=Jc(e.alternate,e,ve);e.memoizedProps=e.pendingProps,t===null?Gc(e):Y=t,eu.current=null}function Gc(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Ap(n,t),n!==null){n.flags&=32767,Y=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{X=6,Y=null;return}}else if(n=jp(n,t,ve),n!==null){Y=n;return}if(t=t.sibling,t!==null){Y=t;return}Y=t=e}while(t!==null);X===0&&(X=5)}function Tt(e,t,n){var r=D,l=Te.transition;try{Te.transition=null,D=1,Yp(e,t,n,r)}finally{Te.transition=l,D=r}return null}function Yp(e,t,n,r){do fn();while(ft!==null);if(L&6)throw Error(h(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(h(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(Pf(e,o),e===J&&(Y=J=null,ee=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Yr||(Yr=!0,qc(ul,function(){return fn(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=Te.transition,Te.transition=null;var i=D;D=1;var u=L;L|=4,eu.current=null,Bp(e,n),Hc(n,e),gp(Zo),al=!!Go,Zo=Go=null,e.current=n,Vp(n,e,l),wf(),L=u,D=i,Te.transition=o}else e.current=n;if(Yr&&(Yr=!1,ft=e,Nl=l),o=e.pendingLanes,o===0&&(vt=null),Ef(n.stateNode,r),he(e,b()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(Cl)throw Cl=!1,e=yi,yi=null,e;return Nl&1&&e.tag!==0&&fn(),o=e.pendingLanes,o&1?e===vi?Xn++:(Xn=0,vi=e):Xn=0,Nt(),null}function fn(){if(ft!==null){var e=La(Nl),t=Te.transition,n=D;try{if(Te.transition=null,D=16>e?16:e,ft===null)var r=!1;else{if(e=ft,ft=null,Nl=0,L&6)throw Error(h(331));var l=L;for(L|=4,w=e.current;w!==null;){var o=w,i=o.child;if(w.flags&16){var u=o.deletions;if(u!==null){for(var s=0;s<u.length;s++){var c=u[s];for(w=c;w!==null;){var m=w;switch(m.tag){case 0:case 11:case 15:Yn(8,m,o)}var g=m.child;if(g!==null)g.return=m,w=g;else for(;w!==null;){m=w;var p=m.sibling,v=m.return;if(Bc(m),m===c){w=null;break}if(p!==null){p.return=v,w=p;break}w=v}}}var x=o.alternate;if(x!==null){var k=x.child;if(k!==null){x.child=null;do{var U=k.sibling;k.sibling=null,k=U}while(k!==null)}}w=o}}if(o.subtreeFlags&2064&&i!==null)i.return=o,w=i;else e:for(;w!==null;){if(o=w,o.flags&2048)switch(o.tag){case 0:case 11:case 15:Yn(9,o,o.return)}var d=o.sibling;if(d!==null){d.return=o.return,w=d;break e}w=o.return}}var a=e.current;for(w=a;w!==null;){i=w;var f=i.child;if(i.subtreeFlags&2064&&f!==null)f.return=i,w=f;else e:for(i=a;w!==null;){if(u=w,u.flags&2048)try{switch(u.tag){case 0:case 11:case 15:Fl(9,u)}}catch(S){H(u,u.return,S)}if(u===i){w=null;break e}var y=u.sibling;if(y!==null){y.return=u.return,w=y;break e}w=u.return}}if(L=l,Nt(),He&&typeof He.onPostCommitFiberRoot=="function")try{He.onPostCommitFiberRoot(Tl,e)}catch{}r=!0}return r}finally{D=n,Te.transition=t}}return!1}function ra(e,t,n){t=vn(n,t),t=Lc(e,t,1),e=yt(e,t,1),t=ce(),e!==null&&(pr(e,1,t),he(e,t))}function H(e,t,n){if(e.tag===3)ra(e,e,n);else for(;t!==null;){if(t.tag===3){ra(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(vt===null||!vt.has(r))){e=vn(n,e),e=Rc(t,e,1),t=yt(t,e,1),e=ce(),t!==null&&(pr(t,1,e),he(t,e));break}}t=t.return}}function Kp(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=ce(),e.pingedLanes|=e.suspendedLanes&n,J===e&&(ee&n)===n&&(X===4||X===3&&(ee&130023424)===ee&&500>b()-nu?Dt(e,0):tu|=n),he(e,t)}function Zc(e,t){t===0&&(e.mode&1?(t=Ir,Ir<<=1,!(Ir&130023424)&&(Ir=4194304)):t=1);var n=ce();e=tt(e,t),e!==null&&(pr(e,t,n),he(e,n))}function Xp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Zc(e,n)}function Gp(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(h(314))}r!==null&&r.delete(t),Zc(e,n)}var Jc;Jc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||me.current)pe=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return pe=!1,$p(e,t,n);pe=!!(e.flags&131072)}else pe=!1,j&&t.flags&1048576&&nc(t,hl,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;el(e,t),e=t.pendingProps;var l=mn(t,ue.current);dn(t,n),l=Xi(null,t,r,e,l,n);var o=Gi();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ge(r)?(o=!0,ml(t)):o=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Hi(t),l.updater=Ol,t.stateNode=l,l._reactInternals=t,ii(t,r,e,n),t=ai(null,t,r,!0,o,n)):(t.tag=0,j&&o&&$i(t),ae(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(el(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=Jp(r),e=Ie(r,e),l){case 0:t=si(null,t,r,e,n);break e;case 1:t=Ys(null,t,r,e,n);break e;case 11:t=bs(null,t,r,e,n);break e;case 14:t=Qs(null,t,r,Ie(r.type,e),n);break e}throw Error(h(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Ie(r,l),si(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Ie(r,l),Ys(e,t,r,l,n);case 3:e:{if(Oc(t),e===null)throw Error(h(387));r=t.pendingProps,o=t.memoizedState,l=o.element,sc(e,t),xl(t,r,null,n);var i=t.memoizedState;if(r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){l=vn(Error(h(423)),t),t=Ks(e,t,r,n,l);break e}else if(r!==l){l=vn(Error(h(424)),t),t=Ks(e,t,r,n,l);break e}else for(xe=ht(t.stateNode.containerInfo.firstChild),we=t,j=!0,Oe=null,n=ic(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(gn(),r===l){t=nt(e,t,n);break e}ae(e,t,r,n)}t=t.child}return t;case 5:return ac(t),e===null&&ri(t),r=t.type,l=t.pendingProps,o=e!==null?e.memoizedProps:null,i=l.children,Jo(r,l)?i=null:o!==null&&Jo(r,o)&&(t.flags|=32),Mc(e,t),ae(e,t,i,n),t.child;case 6:return e===null&&ri(t),null;case 13:return Fc(e,t,n);case 4:return bi(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=hn(t,null,r,n):ae(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Ie(r,l),bs(e,t,r,l,n);case 7:return ae(e,t,t.pendingProps,n),t.child;case 8:return ae(e,t,t.pendingProps.children,n),t.child;case 12:return ae(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,o=t.memoizedProps,i=l.value,M(yl,r._currentValue),r._currentValue=i,o!==null)if(je(o.value,i)){if(o.children===l.children&&!me.current){t=nt(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var u=o.dependencies;if(u!==null){i=o.child;for(var s=u.firstContext;s!==null;){if(s.context===r){if(o.tag===1){s=Je(-1,n&-n),s.tag=2;var c=o.updateQueue;if(c!==null){c=c.shared;var m=c.pending;m===null?s.next=s:(s.next=m.next,m.next=s),c.pending=s}}o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),li(o.return,n,t),u.lanes|=n;break}s=s.next}}else if(o.tag===10)i=o.type===t.type?null:o.child;else if(o.tag===18){if(i=o.return,i===null)throw Error(h(341));i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),li(i,n,t),i=o.sibling}else i=o.child;if(i!==null)i.return=o;else for(i=o;i!==null;){if(i===t){i=null;break}if(o=i.sibling,o!==null){o.return=i.return,i=o;break}i=i.return}o=i}ae(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,dn(t,n),l=Pe(l),r=r(l),t.flags|=1,ae(e,t,r,n),t.child;case 14:return r=t.type,l=Ie(r,t.pendingProps),l=Ie(r.type,l),Qs(e,t,r,l,n);case 15:return Dc(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Ie(r,l),el(e,t),t.tag=1,ge(r)?(e=!0,ml(t)):e=!1,dn(t,n),Pc(t,r,l),ii(t,r,l,n),ai(null,t,r,!0,e,n);case 19:return $c(e,t,n);case 22:return Ic(e,t,n)}throw Error(h(156,t.tag))};function qc(e,t){return _a(e,t)}function Zp(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ze(e,t,n,r){return new Zp(e,t,n,r)}function iu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Jp(e){if(typeof e=="function")return iu(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ni)return 11;if(e===_i)return 14}return 2}function wt(e,t){var n=e.alternate;return n===null?(n=ze(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function rl(e,t,n,r,l,o){var i=2;if(r=e,typeof e=="function")iu(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case Xt:return It(n.children,l,o,t);case Ci:i=8,l|=8;break;case Lo:return e=ze(12,n,t,l|2),e.elementType=Lo,e.lanes=o,e;case Ro:return e=ze(13,n,t,l),e.elementType=Ro,e.lanes=o,e;case Do:return e=ze(19,n,t,l),e.elementType=Do,e.lanes=o,e;case aa:return jl(n,l,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ua:i=10;break e;case sa:i=9;break e;case Ni:i=11;break e;case _i:i=14;break e;case ut:i=16,r=null;break e}throw Error(h(130,e==null?e:typeof e,""))}return t=ze(i,n,t,l),t.elementType=e,t.type=r,t.lanes=o,t}function It(e,t,n,r){return e=ze(7,e,r,t),e.lanes=n,e}function jl(e,t,n,r){return e=ze(22,e,r,t),e.elementType=aa,e.lanes=n,e.stateNode={isHidden:!1},e}function zo(e,t,n){return e=ze(6,e,null,t),e.lanes=n,e}function To(e,t,n){return t=ze(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function qp(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=co(0),this.expirationTimes=co(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=co(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function uu(e,t,n,r,l,o,i,u,s){return e=new qp(e,t,n,u,s),t===1?(t=1,o===!0&&(t|=8)):t=0,o=ze(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Hi(o),e}function e0(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Kt,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function ed(e){if(!e)return St;e=e._reactInternals;e:{if(Ut(e)!==e||e.tag!==1)throw Error(h(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ge(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(h(171))}if(e.tag===1){var n=e.type;if(ge(n))return ec(e,n,t)}return t}function td(e,t,n,r,l,o,i,u,s){return e=uu(n,r,!0,e,l,o,i,u,s),e.context=ed(null),n=e.current,r=ce(),l=xt(n),o=Je(r,l),o.callback=t??null,yt(n,o,l),e.current.lanes=l,pr(e,l,r),he(e,r),e}function Al(e,t,n,r){var l=t.current,o=ce(),i=xt(l);return n=ed(n),t.context===null?t.context=n:t.pendingContext=n,t=Je(o,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=yt(l,t,i),e!==null&&($e(e,l,i,o),Zr(e,l,i)),i}function zl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function la(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function su(e,t){la(e,t),(e=e.alternate)&&la(e,t)}function t0(){return null}var nd=typeof reportError=="function"?reportError:function(e){console.error(e)};function au(e){this._internalRoot=e}Ul.prototype.render=au.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(h(409));Al(e,t,null,null)};Ul.prototype.unmount=au.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;jt(function(){Al(null,e,null,null)}),t[et]=null}};function Ul(e){this._internalRoot=e}Ul.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ia();e={blockedOn:null,target:e,priority:t};for(var n=0;n<at.length&&t!==0&&t<at[n].priority;n++);at.splice(n,0,e),n===0&&Oa(e)}};function cu(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Bl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function oa(){}function n0(e,t,n,r,l){if(l){if(typeof r=="function"){var o=r;r=function(){var c=zl(i);o.call(c)}}var i=td(t,r,e,0,null,!1,!1,"",oa);return e._reactRootContainer=i,e[et]=i.current,lr(e.nodeType===8?e.parentNode:e),jt(),i}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var u=r;r=function(){var c=zl(s);u.call(c)}}var s=uu(e,0,!1,null,null,!1,!1,"",oa);return e._reactRootContainer=s,e[et]=s.current,lr(e.nodeType===8?e.parentNode:e),jt(function(){Al(t,s,n,r)}),s}function Vl(e,t,n,r,l){var o=n._reactRootContainer;if(o){var i=o;if(typeof l=="function"){var u=l;l=function(){var s=zl(i);u.call(s)}}Al(t,i,e,l)}else i=n0(n,t,e,l,r);return zl(i)}Ra=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=An(t.pendingLanes);n!==0&&(Pi(t,n|1),he(t,b()),!(L&6)&&(xn=b()+500,Nt()))}break;case 13:jt(function(){var r=tt(e,1);if(r!==null){var l=ce();$e(r,e,1,l)}}),su(e,1)}};Li=function(e){if(e.tag===13){var t=tt(e,134217728);if(t!==null){var n=ce();$e(t,e,134217728,n)}su(e,134217728)}};Da=function(e){if(e.tag===13){var t=xt(e),n=tt(e,t);if(n!==null){var r=ce();$e(n,e,t,r)}su(e,t)}};Ia=function(){return D};Ma=function(e,t){var n=D;try{return D=e,t()}finally{D=n}};Vo=function(e,t,n){switch(t){case"input":if(Oo(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=Dl(r);if(!l)throw Error(h(90));da(r),Oo(r,l)}}}break;case"textarea":pa(e,n);break;case"select":t=n.value,t!=null&&un(e,!!n.multiple,t,!1)}};wa=ru;ka=jt;var r0={usingClientEntryPoint:!1,Events:[gr,qt,Dl,va,xa,ru]},On={findFiberByHostInstance:Pt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},l0={bundleType:On.bundleType,version:On.version,rendererPackageName:On.rendererPackageName,rendererConfig:On.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:rt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ca(e),e===null?null:e.stateNode},findFiberByHostInstance:On.findFiberByHostInstance||t0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Fn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Fn.isDisabled&&Fn.supportsFiber))try{Tl=Fn.inject(l0),He=Fn}catch{}var Fn;Ee.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=r0;Ee.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!cu(t))throw Error(h(200));return e0(e,t,null,n)};Ee.createRoot=function(e,t){if(!cu(e))throw Error(h(299));var n=!1,r="",l=nd;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=uu(e,1,!1,null,null,n,!1,r,l),e[et]=t.current,lr(e.nodeType===8?e.parentNode:e),new au(t)};Ee.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(h(188)):(e=Object.keys(e).join(","),Error(h(268,e)));return e=Ca(t),e=e===null?null:e.stateNode,e};Ee.flushSync=function(e){return jt(e)};Ee.hydrate=function(e,t,n){if(!Bl(t))throw Error(h(200));return Vl(null,e,t,!0,n)};Ee.hydrateRoot=function(e,t,n){if(!cu(e))throw Error(h(405));var r=n!=null&&n.hydratedSources||null,l=!1,o="",i=nd;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=td(t,null,e,1,n??null,l,!1,o,i),e[et]=t.current,lr(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new Ul(t)};Ee.render=function(e,t,n){if(!Bl(t))throw Error(h(200));return Vl(null,e,t,!1,n)};Ee.unmountComponentAtNode=function(e){if(!Bl(e))throw Error(h(40));return e._reactRootContainer?(jt(function(){Vl(null,null,e,!1,function(){e._reactRootContainer=null,e[et]=null})}),!0):!1};Ee.unstable_batchedUpdates=ru;Ee.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Bl(n))throw Error(h(200));if(e==null||e._reactInternals===void 0)throw Error(h(38));return Vl(e,t,n,!1,r)};Ee.version="18.3.1-next-f1338f8080-20240426"});var id=Ye((rm,od)=>{"use strict";function ld(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ld)}catch(e){console.error(e)}}ld(),od.exports=rd()});var sd=Ye(du=>{"use strict";var ud=id();du.createRoot=ud.createRoot,du.hydrateRoot=ud.hydrateRoot;var lm});var cd=Ye(Wl=>{"use strict";var o0=Ae(),i0=Symbol.for("react.element"),u0=Symbol.for("react.fragment"),s0=Object.prototype.hasOwnProperty,a0=o0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c0={key:!0,ref:!0,__self:!0,__source:!0};function ad(e,t,n){var r,l={},o=null,i=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)s0.call(t,r)&&!c0.hasOwnProperty(r)&&(l[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)l[r]===void 0&&(l[r]=t[r]);return{$$typeof:i0,type:e,key:o,ref:i,props:l,_owner:a0.current}}Wl.Fragment=u0;Wl.jsx=ad;Wl.jsxs=ad});var ne=Ye((um,dd)=>{"use strict";dd.exports=cd()});var Dd=$(Ae()),Id=$(sd());var Cn=$(Ae());var fd=$(Ae()),A=$(ne()),d0="#0A0A0A",f0="#2A2D33",p0="rgba(255, 255, 255, 0.05)";function Bt({settings:e,size:t=220}){let n=(0,fd.useId)().replace(/:/g,""),[r,l,o]=e.color,i=e.opacity/255,u=`rgba(${r}, ${l}, ${o}, ${i})`,s=100,c=Math.max(e.thickness,1),m;if(e.kind==="dot")m=(0,A.jsx)("circle",{cx:s,cy:s,r:Math.max(c,2),fill:u});else if(e.kind==="ring")m=(0,A.jsx)("circle",{cx:s,cy:s,r:Math.max(e.length,8),fill:"none",stroke:u,strokeWidth:c});else{let g=e.gap,p=e.gap+e.length,v=[[s-p,s,s-g,s],[s+g,s,s+p,s],[s,s-p,s,s-g],[s,s+g,s,s+p]];m=(0,A.jsx)("g",{stroke:u,strokeWidth:c,strokeLinecap:"round",children:v.map(([x,k,U,d],a)=>(0,A.jsx)("line",{x1:x,y1:k,x2:U,y2:d},a))})}return(0,A.jsxs)("svg",{width:t,height:t,viewBox:"0 0 200 200",role:"img","aria-label":"\u041F\u0440\u0435\u0432\u044C\u044E \u043F\u0440\u0438\u0446\u0435\u043B\u0430",style:{display:"block",maxWidth:"100%",height:"auto"},children:[(0,A.jsxs)("defs",{children:[(0,A.jsxs)("radialGradient",{id:`${n}-vignette`,cx:"50%",cy:"50%",r:"70%",children:[(0,A.jsx)("stop",{offset:"0%",stopColor:"#000000",stopOpacity:"0"}),(0,A.jsx)("stop",{offset:"58%",stopColor:"#000000",stopOpacity:"0"}),(0,A.jsx)("stop",{offset:"88%",stopColor:"#000000",stopOpacity:"0.45"}),(0,A.jsx)("stop",{offset:"100%",stopColor:"#000000",stopOpacity:"0.8"})]}),(0,A.jsx)("filter",{id:`${n}-glow`,x:"-70%",y:"-70%",width:"240%",height:"240%",children:(0,A.jsx)("feDropShadow",{dx:"0",dy:"0",stdDeviation:"3.5",floodColor:`rgb(${r}, ${l}, ${o})`,floodOpacity:.6*i})})]}),(0,A.jsx)("circle",{cx:s,cy:s,r:92,fill:d0}),(0,A.jsxs)("g",{stroke:p0,strokeWidth:1,fill:"none",children:[(0,A.jsx)("circle",{cx:s,cy:s,r:78}),(0,A.jsx)("circle",{cx:s,cy:s,r:40}),(0,A.jsx)("line",{x1:10,y1:s,x2:190,y2:s}),(0,A.jsx)("line",{x1:s,y1:10,x2:s,y2:190})]}),(0,A.jsx)("circle",{cx:s,cy:s,r:92,fill:`url(#${n}-vignette)`}),(0,A.jsx)("g",{filter:`url(#${n}-glow)`,children:m}),(0,A.jsx)("circle",{cx:s,cy:s,r:91.5,fill:"none",stroke:f0,strokeWidth:1})]})}var xr=$(Ae());function pd(e){let t=JSON.stringify(e);return btoa(unescape(encodeURIComponent(t))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function md(e){try{let t=e.trim().replace(/-/g,"+").replace(/_/g,"/");if(t.length===0)return null;let n=t.padEnd(Math.ceil(t.length/4)*4,"="),r=decodeURIComponent(escape(atob(n))),l=JSON.parse(r);return m0(l)?l:null}catch{return null}}function m0(e){if(typeof e!="object"||e===null||Array.isArray(e))return!1;let t=e;return typeof t.name=="string"&&typeof t.created=="string"&&(t.kind==="cross"||t.kind==="dot"||t.kind==="ring")&&typeof t.thickness=="number"&&typeof t.gap=="number"&&typeof t.length=="number"&&typeof t.opacity=="number"&&Array.isArray(t.color)&&t.color.length===4&&t.color.every(n=>typeof n=="number")}var xd=$(Ae());var Sn=$(Ae()),Qe=$(ne()),gd="#00FF7F",g0="rgba(42, 42, 42, 0.96)",h0="#E6E8EB",y0=`
@keyframes toast-in {
  from { opacity: 0; transform: translate(-50%, 24px) scale(0.96); }
  to   { opacity: 1; transform: translate(-50%, 0) scale(1); }
}
@keyframes toast-out {
  from { opacity: 1; transform: translate(-50%, 0) scale(1); }
  to   { opacity: 0; transform: translate(-50%, 16px) scale(0.97); }
}
@keyframes toast-progress {
  from { transform: scaleX(1); }
  to   { transform: scaleX(0); }
}
@media (prefers-reduced-motion: reduce) {
  .toast-root { animation: none !important; }
  .toast-progress { animation: none !important; }
}
`;function Vt({message:e,duration:t=2500,onClose:n}){let[r,l]=(0,Sn.useState)(!1),o=(0,Sn.useRef)(n);return o.current=n,(0,Sn.useEffect)(()=>{let u=window.setTimeout(()=>l(!0),Math.max(t-220,0)),s=window.setTimeout(()=>o.current?.(),t);return()=>{window.clearTimeout(u),window.clearTimeout(s)}},[t]),(0,Qe.jsxs)(Qe.Fragment,{children:[(0,Qe.jsx)("style",{children:y0}),(0,Qe.jsxs)("div",{className:"toast-root",role:"status","aria-live":"polite",style:{position:"fixed",left:"50%",bottom:28,transform:"translate(-50%, 0)",display:"flex",alignItems:"center",gap:12,padding:"12px 18px 12px 14px",borderRadius:14,background:g0,border:"1px solid rgba(0, 255, 127, 0.6)",color:h0,fontSize:13.5,boxShadow:"0 18px 40px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(0, 255, 127, 0.08)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",zIndex:1e3,pointerEvents:"none",maxWidth:"calc(100vw - 32px)",boxSizing:"border-box",overflow:"hidden",animation:r?"toast-out 220ms ease-in forwards":"toast-in 300ms cubic-bezier(0.22, 1, 0.36, 1) both"},children:[(0,Qe.jsx)("span",{"aria-hidden":"true",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",width:26,height:26,flex:"0 0 auto",borderRadius:"50%",background:gd,color:"#07160D",fontSize:15,fontWeight:700,lineHeight:1},children:"\u2713"}),(0,Qe.jsx)("span",{children:e}),(0,Qe.jsx)("span",{"aria-hidden":"true",className:"toast-progress",style:{position:"absolute",left:0,bottom:0,width:"100%",height:2,background:gd,transformOrigin:"left center",animation:`toast-progress ${t}ms linear forwards`}})]})]})}var E=$(ne()),En="#00FF7F",v0="#07160D",x0="#34383F",w0="#E6E8EB",hd="#9AA0A6",yd="#6E747C",k0="Inter, Segoe UI, system-ui, -apple-system, sans-serif",S0="https://github.com/los71ng/crosshair-overlay-rust/releases/latest",E0="https://github.com/los71ng/crosshair-overlay-rust",fu="0079FA4751FFD81B11227A50E878581BCBFFB7ED54E4E4506664DBC166E69461",C0=`
.trust-download {
  width: 100%;
  color: ${w0};
  font-family: ${k0};
}

.trust-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: 18px;
  align-items: stretch;
}

.trust-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: clamp(18px, 2.6vw, 24px);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 20px;
  background:
    radial-gradient(120% 120% at 50% 0%, rgba(0, 255, 127, 0.06), transparent 55%),
    linear-gradient(180deg, #202329 0%, #15171b 100%);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.06) inset,
    0 -1px 0 rgba(0, 0, 0, 0.55) inset,
    0 20px 44px rgba(0, 0, 0, 0.38);
}

.trust-head {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.trust-icon {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid rgba(0, 255, 127, 0.25);
  border-radius: 12px;
  background: rgba(0, 255, 127, 0.09);
  color: ${En};
  box-shadow:
    0 0 18px rgba(0, 255, 127, 0.1),
    0 1px 0 rgba(255, 255, 255, 0.06) inset;
}

.trust-title {
  margin: 1px 0 0;
  font-size: 17px;
  font-weight: 650;
  letter-spacing: -0.01em;
}

.trust-text {
  margin: 5px 0 0;
  color: ${hd};
  font-size: 12.5px;
  line-height: 1.55;
}

.trust-download-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  width: 100%;
  min-height: 46px;
  margin-top: 2px;
  padding: 0 18px;
  box-sizing: border-box;
  border: 1px solid rgba(0, 255, 127, 0.9);
  border-radius: 12px;
  background: linear-gradient(180deg, #4dffab 0%, ${En} 44%, #00cf68 100%);
  color: ${v0};
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.01em;
  text-decoration: none;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.5) inset,
    0 -2px 6px rgba(0, 90, 45, 0.35) inset,
    0 12px 26px rgba(0, 255, 127, 0.24);
  transition:
    transform 160ms ease,
    box-shadow 160ms ease,
    filter 160ms ease;
}
.trust-download-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.06);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.55) inset,
    0 -2px 6px rgba(0, 90, 45, 0.35) inset,
    0 18px 34px rgba(0, 255, 127, 0.34);
}
.trust-download-btn:active {
  transform: translateY(0);
}
.trust-download-btn:focus-visible {
  outline: 2px solid rgba(0, 255, 127, 0.7);
  outline-offset: 3px;
}

.trust-hash {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 9px 11px;
  box-sizing: border-box;
  border: 1px solid ${x0};
  border-radius: 10px;
  background: #101216;
  color: ${hd};
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    border-color 150ms ease,
    background 150ms ease,
    box-shadow 150ms ease;
}
.trust-hash:hover {
  border-color: rgba(0, 255, 127, 0.42);
  background: #13171b;
  box-shadow: 0 0 18px rgba(0, 255, 127, 0.07);
}
.trust-hash:focus-visible {
  outline: 2px solid rgba(0, 255, 127, 0.7);
  outline-offset: 2px;
}

.trust-hash-label {
  flex: 0 0 auto;
  color: ${En};
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.09em;
}

.trust-hash-code {
  flex: 1 1 auto;
  min-width: 0;
  color: #c7ccd4;
  font-family: "Cascadia Code", Consolas, "Courier New", monospace;
  font-size: 10.5px;
  line-height: 1.5;
  letter-spacing: 0.02em;
  word-break: break-all;
}

.trust-hash-copy {
  flex: 0 0 auto;
  display: inline-flex;
  color: ${yd};
  transition: color 150ms ease;
}
.trust-hash:hover .trust-hash-copy {
  color: ${En};
}

.trust-hash-hint {
  margin: -4px 0 0;
  color: ${yd};
  font-size: 10.5px;
}

.trust-points {
  display: flex;
  flex-direction: column;
  gap: 9px;
  margin: 2px 0 0;
  padding: 0;
  list-style: none;
}

.trust-point {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  color: #c9ced6;
  font-size: 12.5px;
  line-height: 1.5;
}

.trust-check {
  flex: 0 0 auto;
  display: inline-flex;
  margin-top: 1px;
  color: ${En};
  filter: drop-shadow(0 0 6px rgba(0, 255, 127, 0.35));
}

.trust-github-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  align-self: flex-start;
  margin-top: auto;
  padding-top: 4px;
  color: ${En};
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  transition: color 150ms ease, text-shadow 150ms ease;
}
.trust-github-link:hover {
  color: #7dffbd;
  text-shadow: 0 0 16px rgba(0, 255, 127, 0.35);
}
.trust-github-link:focus-visible {
  outline: 2px solid rgba(0, 255, 127, 0.65);
  outline-offset: 3px;
}

@media (max-width: 820px) {
  .trust-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .trust-download-btn,
  .trust-hash,
  .trust-github-link {
    transition: none;
  }
  .trust-download-btn:hover {
    transform: none;
  }
}
`;function yr(){let[e,t]=(0,xd.useState)(null);async function n(){try{if(!navigator.clipboard?.writeText)throw new Error("Clipboard API \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D");await navigator.clipboard.writeText(fu),t("SHA-256 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D!");return}catch{}let r=document.createElement("textarea");r.value=fu,r.setAttribute("readonly",""),r.style.position="fixed",r.style.left="-9999px",r.style.opacity="0",document.body.appendChild(r),r.select();let l=!1;try{l=document.execCommand("copy")}catch{l=!1}r.remove(),t(l?"SHA-256 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D!":"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u2014 \u0432\u044B\u0434\u0435\u043B\u0438\u0442\u0435 \u0445\u0435\u0448 \u0432\u0440\u0443\u0447\u043D\u0443\u044E")}return(0,E.jsxs)("section",{className:"trust-download","aria-label":"\u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435 \u0438 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C",children:[(0,E.jsx)("style",{children:C0}),(0,E.jsxs)("div",{className:"trust-grid",children:[(0,E.jsxs)("article",{className:"trust-card",children:[(0,E.jsxs)("div",{className:"trust-head",children:[(0,E.jsx)("span",{className:"trust-icon","aria-hidden":"true",children:(0,E.jsx)(vd,{})}),(0,E.jsxs)("div",{children:[(0,E.jsx)("h2",{className:"trust-title",children:"\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0434\u043B\u044F Windows"}),(0,E.jsxs)("p",{className:"trust-text",children:["\u0413\u043E\u0442\u043E\u0432\u044B\u0439 ",(0,E.jsx)("code",{children:".exe"})," \u0434\u043B\u044F Windows 10/11. \u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0444\u0430\u0439\u043B \u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043F\u0440\u0438\u0446\u0435\u043B."]})]})]}),(0,E.jsxs)("a",{className:"trust-download-btn",href:S0,target:"_blank",rel:"noreferrer noopener",children:[(0,E.jsx)(vd,{size:17}),"\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0434\u043B\u044F Windows"]}),(0,E.jsxs)("button",{type:"button",className:"trust-hash",onClick:n,title:"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C SHA-256","aria-label":"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C SHA-256 \u0445\u0435\u0448 \u0444\u0430\u0439\u043B\u0430",children:[(0,E.jsx)("span",{className:"trust-hash-label",children:"SHA-256"}),(0,E.jsx)("code",{className:"trust-hash-code",children:fu}),(0,E.jsx)("span",{className:"trust-hash-copy","aria-hidden":"true",children:(0,E.jsx)(_0,{})})]}),(0,E.jsx)("p",{className:"trust-hash-hint",children:"\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0445\u0435\u0448, \u0447\u0442\u043E\u0431\u044B \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C"})]}),(0,E.jsxs)("article",{className:"trust-card",children:[(0,E.jsxs)("div",{className:"trust-head",children:[(0,E.jsx)("span",{className:"trust-icon","aria-hidden":"true",children:(0,E.jsx)(N0,{})}),(0,E.jsxs)("div",{children:[(0,E.jsx)("h2",{className:"trust-title",children:"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u043E\u0434 \u0438 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C"}),(0,E.jsx)("p",{className:"trust-text",children:"Crosshair Overlay \u2014 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0441 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u043C \u043A\u043E\u0434\u043E\u043C \u043D\u0430 GitHub. \u041E\u0432\u0435\u0440\u043B\u0435\u0439 \u043D\u0435 \u0447\u0438\u0442\u0430\u0435\u0442 \u043F\u0430\u043C\u044F\u0442\u044C \u0438\u0433\u0440 \u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043A\u0430\u043A \u0432\u043D\u0435\u0448\u043D\u0435\u0435 \u043E\u043A\u043D\u043E."})]})]}),(0,E.jsxs)("ul",{className:"trust-points",children:[(0,E.jsxs)("li",{className:"trust-point",children:[(0,E.jsx)("span",{className:"trust-check","aria-hidden":"true",children:(0,E.jsx)(pu,{})}),"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u043E\u0434 \u043D\u0430 GitHub \u2014 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0441\u0431\u043E\u0440\u043A\u0443 \u0438 \u043B\u043E\u0433\u0438\u043A\u0443."]}),(0,E.jsxs)("li",{className:"trust-point",children:[(0,E.jsx)("span",{className:"trust-check","aria-hidden":"true",children:(0,E.jsx)(pu,{})}),"\u041D\u0435 \u0447\u0438\u0442\u0430\u0435\u0442 \u043F\u0430\u043C\u044F\u0442\u044C \u0438\u0433\u0440 \u0438 \u043D\u0435 \u0432\u043D\u0435\u0434\u0440\u044F\u0435\u0442\u0441\u044F \u0432 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u044B."]}),(0,E.jsxs)("li",{className:"trust-point",children:[(0,E.jsx)("span",{className:"trust-check","aria-hidden":"true",children:(0,E.jsx)(pu,{})}),"\u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043A\u0430\u043A \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u043E\u0432\u0435\u0440\u043B\u0435\u0439 \u043F\u043E\u0432\u0435\u0440\u0445 \u043E\u043A\u043E\u043D."]})]}),(0,E.jsxs)("a",{className:"trust-github-link",href:E0,target:"_blank",rel:"noreferrer noopener",children:["\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u043E\u0434 \u043D\u0430 GitHub",(0,E.jsx)(z0,{})]})]})]}),e!==null&&(0,E.jsx)(Vt,{message:e,duration:2200,onClose:()=>t(null)})]})}function vd({size:e=20}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,E.jsx)("path",{d:"M12 3v11"}),(0,E.jsx)("path",{d:"m7.5 10 4.5 4.5 4.5-4.5"}),(0,E.jsx)("path",{d:"M4 20h16"})]})}function N0(){return(0,E.jsxs)("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,E.jsx)("path",{d:"M12 2.8 20 6v5.4c0 4.7-3.2 8.1-8 9.8-4.8-1.7-8-5.1-8-9.8V6l8-3.2Z"}),(0,E.jsx)("path",{d:"m8.6 11.8 2.3 2.3 4.5-4.5"})]})}function pu(){return(0,E.jsx)("svg",{width:15,height:15,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,E.jsx)("path",{d:"m2.8 8.4 3.1 3.1 7.3-7.3"})})}function _0(){return(0,E.jsxs)("svg",{width:15,height:15,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,E.jsx)("rect",{x:"9",y:"9",width:"11",height:"11",rx:"2"}),(0,E.jsx)("path",{d:"M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"})]})}function z0(){return(0,E.jsxs)("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,E.jsx)("path",{d:"M7 17 17 7"}),(0,E.jsx)("path",{d:"M8 7h9v9"})]})}var wd="savedCrosshairs",kd="/?view=library",Sd="library",mu="crosshair-overlay:apply";function Ed(e){try{window.sessionStorage.setItem(mu,JSON.stringify(e))}catch{}}function Cd(){if(typeof window>"u")return null;try{let e=window.sessionStorage.getItem(mu);if(e===null)return null;let t=JSON.parse(e);return zd(t)?{name:t.name,created:t.created,kind:t.kind,thickness:t.thickness,gap:t.gap,length:t.length,color:[...t.color],opacity:t.opacity}:null}catch{return null}}function Nd(){try{window.sessionStorage.removeItem(mu)}catch{}}function Hl(){if(typeof window>"u")return[];try{let e=window.localStorage.getItem(wd);if(e===null)return[];let t=JSON.parse(e);return Array.isArray(t)?t.filter(T0):[]}catch{return[]}}function bl(e){window.localStorage.setItem(wd,JSON.stringify(e))}function _d(e,t){let n=new Set(t.map(o=>o.name));if(!n.has(e))return e;let r=`${e} (\u043A\u043E\u043F\u0438\u044F)`;if(!n.has(r))return r;let l=2;for(;n.has(`${e} (\u043A\u043E\u043F\u0438\u044F ${l})`);)l+=1;return`${e} (\u043A\u043E\u043F\u0438\u044F ${l})`}function T0(e){return typeof e!="object"||e===null?!1:zd(e)&&typeof e.id=="number"}function zd(e){if(typeof e!="object"||e===null)return!1;let t=e;return typeof t.name=="string"&&typeof t.created=="string"&&(t.kind==="cross"||t.kind==="dot"||t.kind==="ring")&&typeof t.thickness=="number"&&typeof t.gap=="number"&&typeof t.length=="number"&&typeof t.opacity=="number"&&Array.isArray(t.color)&&t.color.length===4&&t.color.every(n=>typeof n=="number")}var T=$(ne()),vr="#00FF7F",gu="#07160D",hu="#34383F",yu="#E6E8EB",vu="#9AA0A6",P0="Inter, Segoe UI, system-ui, -apple-system, sans-serif",L0=[{value:"cross",label:"\u041A\u0440\u0435\u0441\u0442"},{value:"dot",label:"\u0422\u043E\u0447\u043A\u0430"},{value:"ring",label:"\u041A\u0440\u0443\u0433"}],R0={name:"Neon Fang",created:"09.12.2026",kind:"cross",thickness:2,gap:6,length:42,color:[0,255,127,255],opacity:255},D0=`
.designer-page {
  min-height: calc(100vh - var(--app-header-height, 64px));
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: clamp(20px, 5vw, 56px) clamp(16px, 4vw, 40px);
  color: ${yu};
  font-family: ${P0};
}

.designer-shell {
  display: flex;
  flex-direction: column;
  gap: clamp(18px, 3vw, 28px);
  width: 100%;
  max-width: 980px;
}

.designer-card {
  width: 100%;
  max-width: 980px;
  padding: clamp(18px, 3vw, 30px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  background:
    radial-gradient(120% 130% at 50% 0%, rgba(0, 255, 127, 0.07), transparent 52%),
    linear-gradient(180deg, #202329 0%, #15171b 100%);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.08) inset,
    0 -1px 0 rgba(0, 0, 0, 0.55) inset,
    0 36px 80px rgba(0, 0, 0, 0.55),
    0 4px 14px rgba(0, 0, 0, 0.4);
}

.designer-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: clamp(16px, 2.5vw, 24px);
}

.designer-title {
  margin: 0;
  font-size: clamp(24px, 3.2vw, 32px);
  font-weight: 650;
  letter-spacing: -0.02em;
}

.designer-subtitle {
  margin: 6px 0 0;
  color: ${vu};
  font-size: 13.5px;
}

.designer-badge {
  flex: 0 0 auto;
  margin-top: 4px;
  padding: 5px 11px;
  border: 1px solid rgba(0, 255, 127, 0.4);
  border-radius: 999px;
  background: rgba(0, 255, 127, 0.09);
  color: ${vr};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.designer-grid {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 20px;
}

.designer-preview-panel {
  flex: 1 1 320px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 18px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 18px;
  background:
    radial-gradient(120% 120% at 50% 0%, rgba(0, 255, 127, 0.05), transparent 55%),
    #101216;
  box-shadow:
    inset 0 0 50px rgba(0, 0, 0, 0.78),
    0 1px 0 rgba(255, 255, 255, 0.05) inset,
    0 18px 36px rgba(0, 0, 0, 0.35);
}

.designer-preview-caption {
  margin: 0;
  color: ${vu};
  font-size: 11px;
  letter-spacing: 0.02em;
}

.designer-controls {
  flex: 1 1 340px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding: 18px 18px 20px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 18px;
  background: linear-gradient(180deg, #202329 0%, #191b1f 100%);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.05) inset,
    0 -1px 0 rgba(0, 0, 0, 0.45) inset,
    0 16px 32px rgba(0, 0, 0, 0.3);
}

.designer-field {
  display: block;
  margin: 0 0 12px;
}

.designer-label {
  display: block;
  margin-bottom: 6px;
  color: ${vu};
  font-size: 12px;
}

.designer-input {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid ${hu};
  border-radius: 10px;
  background: #14161a;
  color: ${yu};
  font-family: inherit;
  font-size: 13px;
  outline: none;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}
.designer-input:focus {
  border-color: rgba(0, 255, 127, 0.65);
  box-shadow: 0 0 0 3px rgba(0, 255, 127, 0.12);
}

.designer-kinds {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.designer-kind {
  min-height: 34px;
  padding: 0 16px;
  border: 1px solid ${hu};
  border-radius: 10px;
  background: #15171b;
  color: ${yu};
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
  transition:
    color 150ms ease,
    border-color 150ms ease,
    background 150ms ease,
    box-shadow 150ms ease;
}
.designer-kind:hover {
  border-color: #4a4f58;
  background: #1c1f24;
}
.designer-kind[aria-pressed="true"] {
  color: ${vr};
  border-color: rgba(0, 255, 127, 0.7);
  background: rgba(0, 255, 127, 0.12);
  box-shadow:
    0 0 0 1px rgba(0, 255, 127, 0.1) inset,
    0 0 18px rgba(0, 255, 127, 0.08);
}

.designer-range {
  width: 100%;
  height: 6px;
  margin: 6px 0;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 999px;
  background: #14161a;
  outline: none;
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;
}
.designer-range::-webkit-slider-thumb {
  width: 16px;
  height: 16px;
  border: 2px solid ${gu};
  border-radius: 50%;
  background: ${vr};
  box-shadow: 0 0 10px rgba(0, 255, 127, 0.55);
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;
}
.designer-range::-moz-range-thumb {
  width: 14px;
  height: 14px;
  border: 2px solid ${gu};
  border-radius: 50%;
  background: ${vr};
  box-shadow: 0 0 10px rgba(0, 255, 127, 0.55);
  cursor: pointer;
}
.designer-range:focus-visible {
  box-shadow: 0 0 0 3px rgba(0, 255, 127, 0.15);
}

.designer-color {
  width: 52px;
  height: 34px;
  padding: 3px;
  border: 1px solid ${hu};
  border-radius: 10px;
  background: #15171b;
  cursor: pointer;
}
.designer-color::-webkit-color-swatch-wrapper {
  padding: 0;
}
.designer-color::-webkit-color-swatch {
  border: none;
  border-radius: 7px;
}

.designer-share {
  width: 100%;
  min-height: 46px;
  margin-top: 10px;
  border: 1px solid rgba(0, 255, 127, 0.9);
  border-radius: 12px;
  background: linear-gradient(180deg, #4dffab 0%, ${vr} 44%, #00cf68 100%);
  color: ${gu};
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.03em;
  cursor: pointer;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.5) inset,
    0 -2px 6px rgba(0, 90, 45, 0.35) inset,
    0 12px 26px rgba(0, 255, 127, 0.26),
    0 0 0 1px rgba(0, 255, 127, 0.12);
  transition:
    transform 160ms ease,
    box-shadow 160ms ease,
    filter 160ms ease;
}
.designer-share:hover {
  transform: translateY(-2px);
  filter: brightness(1.06);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.55) inset,
    0 -2px 6px rgba(0, 90, 45, 0.35) inset,
    0 18px 36px rgba(0, 255, 127, 0.36),
    0 0 0 1px rgba(0, 255, 127, 0.2);
}
.designer-share:active {
  transform: translateY(0);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.35) inset,
    0 -2px 6px rgba(0, 90, 45, 0.35) inset,
    0 8px 18px rgba(0, 255, 127, 0.22);
}
.designer-share:focus-visible {
  outline: 2px solid rgba(0, 255, 127, 0.7);
  outline-offset: 3px;
}

@media (max-width: 760px) {
  .designer-preview-panel,
  .designer-controls {
    flex-basis: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .designer-input,
  .designer-kind,
  .designer-share {
    transition: none;
  }
  .designer-share:hover,
  .designer-share:active {
    transform: none;
  }
}
`;function wu(){let[e,t]=(0,xr.useState)(()=>Cd()??R0),[n,r]=(0,xr.useState)(null);(0,xr.useEffect)(()=>{Nd()},[]);function l(u,s){t(c=>({...c,[u]:s}))}async function o(){let u=pd(e),s=`${window.location.origin}?d=${u}`;if(!navigator.clipboard?.writeText){window.prompt("\u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443:",s);return}try{await navigator.clipboard.writeText(s),r("\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430!")}catch{window.prompt("\u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443:",s)}}let i=Math.round((1-e.opacity/255)*100);return(0,T.jsxs)("main",{className:"designer-page",children:[(0,T.jsx)("style",{children:D0}),(0,T.jsxs)("div",{className:"designer-shell",children:[(0,T.jsxs)("section",{className:"designer-card",children:[(0,T.jsxs)("header",{className:"designer-header",children:[(0,T.jsxs)("div",{children:[(0,T.jsx)("h1",{className:"designer-title",children:"Designer"}),(0,T.jsx)("p",{className:"designer-subtitle",children:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043F\u0440\u0438\u0446\u0435\u043B \u0438 \u043F\u043E\u0434\u0435\u043B\u0438\u0442\u0435\u0441\u044C \u0438\u043C \u0441\u0441\u044B\u043B\u043A\u043E\u0439."})]}),(0,T.jsx)("span",{className:"designer-badge",children:"Demo"})]}),(0,T.jsxs)("div",{className:"designer-grid",children:[(0,T.jsxs)("div",{className:"designer-preview-panel",children:[(0,T.jsx)(Bt,{settings:e,size:260}),(0,T.jsx)("p",{className:"designer-preview-caption",children:"Live preview (demo)"})]}),(0,T.jsxs)("div",{className:"designer-controls",children:[(0,T.jsx)(Wt,{label:"\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",children:(0,T.jsx)("input",{className:"designer-input",value:e.name,onChange:u=>l("name",u.target.value),placeholder:"\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, Neon Fang"})}),(0,T.jsx)(Wt,{label:"\u0422\u0438\u043F",children:(0,T.jsx)("div",{className:"designer-kinds",children:L0.map(({value:u,label:s})=>{let c=e.kind===u;return(0,T.jsx)("button",{type:"button",className:"designer-kind","aria-pressed":c,onClick:()=>l("kind",u),children:s},u)})})}),(0,T.jsx)(Wt,{label:`\u0422\u043E\u043B\u0449\u0438\u043D\u0430 \xB7 ${e.thickness.toFixed(1)}`,children:(0,T.jsx)("input",{className:"designer-range",type:"range",min:1,max:20,step:.5,value:e.thickness,onChange:u=>l("thickness",Number(u.target.value))})}),(0,T.jsx)(Wt,{label:`\u041E\u0442\u0441\u0442\u0443\u043F \u043E\u0442 \u0446\u0435\u043D\u0442\u0440\u0430 \xB7 ${e.gap.toFixed(1)}`,children:(0,T.jsx)("input",{className:"designer-range",type:"range",min:0,max:40,step:.5,value:e.gap,onChange:u=>l("gap",Number(u.target.value))})}),(0,T.jsx)(Wt,{label:`\u0414\u043B\u0438\u043D\u0430 \u043B\u0443\u0447\u0435\u0439 \xB7 ${e.length.toFixed(1)}`,children:(0,T.jsx)("input",{className:"designer-range",type:"range",min:0,max:120,step:.5,value:e.length,onChange:u=>l("length",Number(u.target.value))})}),(0,T.jsx)(Wt,{label:"\u0426\u0432\u0435\u0442",children:(0,T.jsx)("input",{className:"designer-color",type:"color",value:I0(e.color),onChange:u=>l("color",M0(u.target.value))})}),(0,T.jsx)(Wt,{label:`\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C \xB7 ${i}%`,children:(0,T.jsx)("input",{className:"designer-range",type:"range",min:0,max:100,step:1,value:i,onChange:u=>l("opacity",Math.round((1-Number(u.target.value)/100)*255))})}),(0,T.jsx)("button",{type:"button",className:"designer-share",onClick:o,children:"Share"})]})]})]}),(0,T.jsx)(yr,{})]}),n!==null&&(0,T.jsx)(Vt,{message:n,onClose:()=>r(null)})]})}function Wt({label:e,children:t}){return(0,T.jsxs)("label",{className:"designer-field",children:[(0,T.jsx)("span",{className:"designer-label",children:e}),t]})}function I0([e,t,n]){return`#${xu(e)}${xu(t)}${xu(n)}`}function M0(e){let[t,n,r]=O0(e);return[t,n,r,255]}function O0(e){let t=e.replace("#",""),n=t.length===3?t.split("").map(l=>l+l).join(""):t.slice(0,6),r=Number.parseInt(n,16);return Number.isNaN(r)?[0,255,127]:[r>>16&255,r>>8&255,r&255]}function xu(e){return Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0")}var Q=$(ne()),wr="#00FF7F",ku="#E6E8EB",F0="#9AA0A6",$0="Inter, Segoe UI, system-ui, -apple-system, sans-serif",j0="https://github.com/los71ng/crosshair-overlay-rust",A0=`
:root {
  --app-header-height: 64px;
}
@media (max-width: 640px) {
  :root {
    --app-header-height: 104px;
  }
}

.app-header {
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(13, 14, 17, 0.88);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.04) inset,
    0 10px 30px rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  font-family: ${$0};
}

.app-header-inner {
  width: 100%;
  max-width: 1240px;
  min-height: var(--app-header-height);
  margin: 0 auto;
  padding: 0 clamp(14px, 3vw, 28px);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: clamp(12px, 3vw, 28px);
}

.app-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 8px 6px 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: ${ku};
  font-family: inherit;
  font-size: 17px;
  font-weight: 650;
  letter-spacing: -0.01em;
  white-space: nowrap;
  cursor: pointer;
}
.app-logo:hover .app-logo-text {
  text-shadow: 0 0 18px rgba(0, 255, 127, 0.28);
}
.app-logo:focus-visible {
  outline: 2px solid rgba(0, 255, 127, 0.65);
  outline-offset: 3px;
}

.app-logo-mark {
  display: inline-flex;
  flex: 0 0 auto;
  filter: drop-shadow(0 0 8px rgba(0, 255, 127, 0.35));
}

.app-logo-text em {
  color: ${wr};
  font-style: normal;
}

.app-nav {
  display: flex;
  align-items: stretch;
  gap: 6px;
  margin-left: auto;
}

.app-nav-btn {
  position: relative;
  min-height: 38px;
  padding: 0 16px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  color: ${F0};
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 550;
  cursor: pointer;
  transition:
    color 160ms ease,
    background 160ms ease,
    border-color 160ms ease,
    box-shadow 160ms ease;
}
.app-nav-btn:hover {
  color: ${ku};
  background: rgba(255, 255, 255, 0.04);
}
.app-nav-btn:focus-visible {
  outline: 2px solid rgba(0, 255, 127, 0.65);
  outline-offset: 2px;
}
.app-nav-btn[aria-current="page"] {
  color: ${wr};
  border-color: rgba(0, 255, 127, 0.22);
  background: rgba(0, 255, 127, 0.1);
  box-shadow: 0 0 18px rgba(0, 255, 127, 0.08) inset;
}
.app-nav-btn[aria-current="page"]::after {
  content: "";
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: -1px;
  height: 2px;
  border-radius: 2px;
  background: ${wr};
  box-shadow: 0 0 10px rgba(0, 255, 127, 0.75);
}

.app-github {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.03);
  color: ${ku};
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  box-sizing: border-box;
  transition:
    color 160ms ease,
    background 160ms ease,
    border-color 160ms ease,
    box-shadow 160ms ease,
    transform 160ms ease;
}
.app-github:hover {
  color: #ffffff;
  border-color: rgba(0, 255, 127, 0.4);
  background: rgba(0, 255, 127, 0.08);
  box-shadow: 0 0 20px rgba(0, 255, 127, 0.12);
  transform: translateY(-1px);
}
.app-github:focus-visible {
  outline: 2px solid rgba(0, 255, 127, 0.65);
  outline-offset: 3px;
}
.app-github-icon {
  display: inline-flex;
  flex: 0 0 auto;
}

@media (max-width: 640px) {
  .app-header-inner {
    flex-wrap: wrap;
    gap: 8px 12px;
    padding: 8px 14px 9px;
  }
  .app-logo {
    font-size: 15.5px;
  }
  .app-nav {
    order: 3;
    width: 100%;
    margin-left: 0;
    justify-content: center;
  }
  .app-nav-btn {
    flex: 1 1 0;
    max-width: 180px;
  }
  .app-github {
    margin-left: auto;
    padding: 0 10px;
  }
  .app-github-text {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .app-nav-btn,
  .app-github {
    transition: none;
  }
  .app-github:hover {
    transform: none;
  }
}
`;function Su({active:e,onNavigate:t}){return(0,Q.jsxs)("header",{className:"app-header",children:[(0,Q.jsx)("style",{children:A0}),(0,Q.jsxs)("div",{className:"app-header-inner",children:[(0,Q.jsxs)("button",{type:"button",className:"app-logo","aria-label":"Crosshair Overlay \u2014 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0414\u0438\u0437\u0430\u0439\u043D\u0435\u0440",onClick:()=>t("designer"),children:[(0,Q.jsx)("span",{className:"app-logo-mark","aria-hidden":"true",children:(0,Q.jsxs)("svg",{width:28,height:28,viewBox:"0 0 28 28",children:[(0,Q.jsx)("circle",{cx:14,cy:14,r:11.5,fill:"none",stroke:"rgba(0, 255, 127, 0.28)",strokeWidth:1}),(0,Q.jsx)("path",{d:"M14 4.5v5.5M14 18v5.5M4.5 14H10M18 14h5.5",fill:"none",stroke:wr,strokeWidth:2,strokeLinecap:"round"}),(0,Q.jsx)("circle",{cx:14,cy:14,r:1.7,fill:wr})]})}),(0,Q.jsxs)("span",{className:"app-logo-text",children:["Crosshair ",(0,Q.jsx)("em",{children:"Overlay"})]})]}),(0,Q.jsxs)("nav",{className:"app-nav","aria-label":"\u0420\u0430\u0437\u0434\u0435\u043B\u044B \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F",children:[(0,Q.jsx)("button",{type:"button",className:"app-nav-btn","aria-current":e==="designer"?"page":void 0,onClick:()=>t("designer"),children:"\u0414\u0438\u0437\u0430\u0439\u043D\u0435\u0440"}),(0,Q.jsx)("button",{type:"button",className:"app-nav-btn","aria-current":e==="library"?"page":void 0,onClick:()=>t("library"),children:"\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430"})]}),(0,Q.jsxs)("a",{className:"app-github",href:j0,target:"_blank",rel:"noreferrer noopener","aria-label":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0440\u0435\u043F\u043E\u0437\u0438\u0442\u043E\u0440\u0438\u0439 Crosshair Overlay \u043D\u0430 GitHub",children:[(0,Q.jsx)("span",{className:"app-github-icon","aria-hidden":"true",children:(0,Q.jsx)("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"currentColor",children:(0,Q.jsx)("path",{d:"M12 2C6.48 2 2 6.58 2 12.26c0 4.51 2.87 8.33 6.84 9.68.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.4 9.4 0 0 1 2.5-.34c.85 0 1.71.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"})})}),(0,Q.jsx)("span",{className:"app-github-text",children:"GitHub"})]})]})]})}var Eu=$(Ae());var P=$(ne()),Ht="#00FF7F",Td="#07160D",U0="#363A41",B0="#34383F",Pd="#E6E8EB",Cu="#9AA0A6",V0="#6E747C",W0="Inter, Segoe UI, system-ui, -apple-system, sans-serif",H0=`
.mylib-page {
  min-height: calc(100vh - var(--app-header-height, 64px));
  padding: clamp(20px, 4vw, 44px) clamp(16px, 4vw, 40px);
  color: ${Pd};
  font-family: ${W0};
}

.mylib-shell {
  width: 100%;
  max-width: 1160px;
  margin: 0 auto;
}

.mylib-trust {
  margin-top: clamp(22px, 4vw, 38px);
}

.mylib-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: clamp(18px, 3vw, 30px);
}

.mylib-title {
  margin: 0;
  font-size: clamp(26px, 4vw, 36px);
  font-weight: 650;
  letter-spacing: -0.02em;
}

.mylib-subtitle {
  margin: 6px 0 0;
  color: ${Cu};
  font-size: 13.5px;
}

.mylib-back {
  color: ${Ht};
  font-size: 13.5px;
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
  padding: 8px 0;
  transition: color 160ms ease, text-shadow 160ms ease;
}
.mylib-back:hover {
  color: #7dffbd;
  text-shadow: 0 0 14px rgba(0, 255, 127, 0.35);
}

.mylib-error {
  margin: 0 0 18px;
  padding: 11px 14px;
  border: 1px solid rgba(237, 66, 69, 0.4);
  border-radius: 12px;
  background: rgba(237, 66, 69, 0.1);
  color: #ff8b8d;
  font-size: 13px;
}

/* 3 \u043A\u043E\u043B\u043E\u043D\u043A\u0438 \u043D\u0430 \u0431\u043E\u043B\u044C\u0448\u0438\u0445 \u044D\u043A\u0440\u0430\u043D\u0430\u0445, 2 \u2014 \u043D\u0430 \u0441\u0440\u0435\u0434\u043D\u0438\u0445, 1 \u2014 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430\u0445. */
.mylib-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
@media (max-width: 1024px) {
  .mylib-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 640px) {
  .mylib-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

.mylib-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 16px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 18px;
  background:
    radial-gradient(120% 100% at 50% 0%, rgba(0, 255, 127, 0.05), transparent 55%),
    linear-gradient(180deg, #23262b 0%, #17191d 100%);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.06) inset,
    0 -1px 0 rgba(0, 0, 0, 0.55) inset,
    0 18px 40px rgba(0, 0, 0, 0.45),
    0 2px 6px rgba(0, 0, 0, 0.35);
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    border-color 180ms ease;
  will-change: transform;
}
.mylib-card:hover {
  transform: translateY(-5px);
  border-color: rgba(0, 255, 127, 0.42);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.07) inset,
    0 -1px 0 rgba(0, 0, 0, 0.55) inset,
    0 28px 56px rgba(0, 0, 0, 0.55),
    0 0 0 1px rgba(0, 255, 127, 0.12),
    0 0 28px rgba(0, 255, 127, 0.08);
}

.mylib-preview {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4px 0 12px;
  border-radius: 14px;
  background: radial-gradient(
    circle at 50% 45%,
    rgba(0, 255, 127, 0.05),
    transparent 68%
  );
}

.mylib-name {
  margin: 0;
  font-size: 15.5px;
  font-weight: 650;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mylib-date {
  margin: 3px 0 0;
  color: ${Cu};
  font-size: 12px;
}

.mylib-meta {
  margin: 6px 0 0;
  color: ${V0};
  font-size: 12px;
  line-height: 1.45;
}

.mylib-actions {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
  margin-top: 14px;
}

.mylib-btn {
  min-height: 34px;
  padding: 0 8px;
  border-radius: 10px;
  border: 1px solid transparent;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition:
    transform 150ms ease,
    background 150ms ease,
    border-color 150ms ease,
    box-shadow 150ms ease;
}
.mylib-btn:active {
  transform: translateY(1px);
}
.mylib-btn:focus-visible {
  outline: 2px solid rgba(0, 255, 127, 0.65);
  outline-offset: 2px;
}

.mylib-btn-use {
  background: ${Ht};
  border-color: ${Ht};
  color: ${Td};
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.35) inset,
    0 6px 14px rgba(0, 255, 127, 0.18);
}
.mylib-btn-use:hover {
  background: #2bff97;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.4) inset,
    0 9px 20px rgba(0, 255, 127, 0.32);
  transform: translateY(-1px);
}

.mylib-btn-edit {
  background: ${U0};
  border-color: ${B0};
  color: ${Pd};
}
.mylib-btn-edit:hover {
  background: #424750;
  border-color: #4c515a;
  transform: translateY(-1px);
}

.mylib-btn-delete {
  background: rgba(237, 66, 69, 0.1);
  border-color: rgba(237, 66, 69, 0.35);
  color: #ff7376;
}
.mylib-btn-delete:hover {
  background: rgba(237, 66, 69, 0.18);
  border-color: rgba(237, 66, 69, 0.6);
  color: #ff9497;
  transform: translateY(-1px);
}

.mylib-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 0 24px;
  margin-top: 10px;
  border: 1px solid ${Ht};
  border-radius: 11px;
  background: linear-gradient(180deg, #35ff9d 0%, ${Ht} 48%, #00d36a 100%);
  color: ${Td};
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.4) inset,
    0 10px 24px rgba(0, 255, 127, 0.22);
  transition: transform 160ms ease, box-shadow 160ms ease, filter 160ms ease;
}
.mylib-cta:hover {
  transform: translateY(-2px);
  filter: brightness(1.05);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.45) inset,
    0 16px 32px rgba(0, 255, 127, 0.32);
}
.mylib-cta:active {
  transform: translateY(0);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.3) inset,
    0 6px 14px rgba(0, 255, 127, 0.2);
}

.mylib-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 6px;
  padding: clamp(36px, 8vw, 80px) 20px;
  border: 1px dashed rgba(0, 255, 127, 0.22);
  border-radius: 20px;
  background:
    radial-gradient(circle at 50% 0%, rgba(0, 255, 127, 0.08), transparent 62%),
    linear-gradient(180deg, #1c1f24 0%, #141619 100%);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.05) inset,
    inset 0 0 50px rgba(0, 0, 0, 0.6),
    0 24px 50px rgba(0, 0, 0, 0.35);
}

.mylib-empty-icon {
  animation: mylib-float 3.4s ease-in-out infinite;
  filter: drop-shadow(0 0 18px rgba(0, 255, 127, 0.3));
}
@keyframes mylib-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

@media (prefers-reduced-motion: reduce) {
  .mylib-card, .mylib-cta, .mylib-btn, .mylib-back {
    transition: none;
  }
  .mylib-card:hover, .mylib-cta:hover, .mylib-btn:hover, .mylib-btn:active {
    transform: none;
  }
  .mylib-empty-icon {
    animation: none;
  }
}
`;function Nu(){let[e,t]=(0,Eu.useState)(()=>Hl()),[n,r]=(0,Eu.useState)(null);function l(i){Ed(i),window.location.assign("/")}function o(i){let u=e.filter(s=>s.id!==i);try{bl(u),t(u),r(null)}catch{r("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u0440\u0438\u0446\u0435\u043B: \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0437\u0430\u043F\u0440\u0435\u0442\u0438\u043B \u0437\u0430\u043F\u0438\u0441\u044C.")}}return(0,P.jsxs)("main",{className:"mylib-page",children:[(0,P.jsx)("style",{children:H0}),(0,P.jsxs)("div",{className:"mylib-shell",children:[(0,P.jsxs)("header",{className:"mylib-header",children:[(0,P.jsxs)("div",{children:[(0,P.jsx)("h1",{className:"mylib-title",children:"My Library"}),(0,P.jsxs)("p",{className:"mylib-subtitle",children:["\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 \u043F\u0440\u0438\u0446\u0435\u043B\u044B: ",e.length]})]}),(0,P.jsx)("a",{className:"mylib-back",href:"/",children:"\u2190 \u0412 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440"})]}),n!==null&&(0,P.jsx)("p",{className:"mylib-error",role:"alert",children:n}),e.length===0?(0,P.jsx)(b0,{}):(0,P.jsx)("div",{className:"mylib-grid",children:e.map(i=>(0,P.jsxs)("article",{className:"mylib-card",children:[(0,P.jsx)("div",{className:"mylib-preview",children:(0,P.jsx)(Bt,{settings:i,size:150})}),(0,P.jsx)("h2",{className:"mylib-name",title:i.name,children:i.name}),(0,P.jsxs)("p",{className:"mylib-date",children:["\u0421\u043E\u0437\u0434\u0430\u043D ",i.created]}),(0,P.jsxs)("p",{className:"mylib-meta",children:[Q0(i.kind)," \xB7 \u0442\u043E\u043B\u0449\u0438\u043D\u0430"," ",i.thickness.toFixed(1)," \xB7 \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C"," ",Math.round((1-i.opacity/255)*100),"%"]}),(0,P.jsxs)("div",{className:"mylib-actions",children:[(0,P.jsx)("button",{type:"button",className:"mylib-btn mylib-btn-use",onClick:()=>l(i),children:"Use"}),(0,P.jsx)("button",{type:"button",className:"mylib-btn mylib-btn-edit",onClick:()=>l(i),children:"Edit"}),(0,P.jsx)("button",{type:"button",className:"mylib-btn mylib-btn-delete",onClick:()=>o(i.id),children:"Delete"})]})]},i.id))}),(0,P.jsx)("div",{className:"mylib-trust",children:(0,P.jsx)(yr,{})})]})]})}function b0(){return(0,P.jsxs)("div",{className:"mylib-empty",children:[(0,P.jsxs)("svg",{className:"mylib-empty-icon",width:120,height:120,viewBox:"0 0 120 120","aria-hidden":"true",style:{marginBottom:6},children:[(0,P.jsx)("circle",{cx:60,cy:60,r:46,fill:"none",stroke:"rgba(0,255,127,0.25)",strokeWidth:2}),(0,P.jsx)("circle",{cx:60,cy:60,r:30,fill:"none",stroke:"rgba(0,255,127,0.45)",strokeWidth:2}),(0,P.jsx)("path",{d:"M60 4v18M60 98v18M4 60h18M98 60h18",stroke:Ht,strokeWidth:2,strokeLinecap:"round"}),(0,P.jsx)("circle",{cx:60,cy:60,r:5,fill:Ht})]}),(0,P.jsx)("h2",{style:{margin:0,fontSize:20,fontWeight:600},children:"\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u043F\u0443\u0441\u0442\u0430"}),(0,P.jsx)("p",{style:{margin:0,maxWidth:380,color:Cu,fontSize:13.5},children:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043F\u0440\u0438\u0446\u0435\u043B \u0432 Designer \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0447\u0443\u0436\u0443\u044E \u0441\u0441\u044B\u043B\u043A\u0443 \u2014 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 \u043F\u0440\u0438\u0446\u0435\u043B\u044B \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0437\u0434\u0435\u0441\u044C."}),(0,P.jsx)("a",{href:"/",className:"mylib-cta",children:"\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u0435\u0440\u0432\u044B\u0439 \u043F\u0440\u0438\u0446\u0435\u043B"})]})}function Q0(e){switch(e){case"dot":return"\u0422\u043E\u0447\u043A\u0430";case"ring":return"\u041A\u0440\u0443\u0433";default:return"\u041A\u0440\u0435\u0441\u0442"}}var ye=$(ne()),Y0="#E6E8EB",K0=2e3,X0=2100;function Ld(){if(typeof window>"u")return{kind:"designer"};let e=new URLSearchParams(window.location.search),t=e.get("d");if(t!==null){let n=md(t);if(n!==null)return{kind:"shared",settings:n}}return e.get("view")===Sd?{kind:"library"}:{kind:"designer"}}function _u(){let[e,t]=(0,Cn.useState)(()=>Ld());(0,Cn.useEffect)(()=>{let l=()=>t(Ld());return window.addEventListener("popstate",l),()=>window.removeEventListener("popstate",l)},[]);function n(l){if(e.kind===l){window.scrollTo(0,0);return}let o=l==="library"?"/?view=library":"/";window.history.pushState({view:l},"",o),t({kind:l}),window.scrollTo(0,0)}let r=e.kind==="shared"?null:e.kind;return(0,ye.jsxs)(ye.Fragment,{children:[(0,ye.jsx)(Su,{active:r,onNavigate:n}),e.kind==="library"?(0,ye.jsx)(Nu,{}):e.kind==="shared"?(0,ye.jsx)(G0,{settings:e.settings}):(0,ye.jsx)(wu,{})]})}function G0({settings:e}){let[t,n]=(0,Cn.useState)(!1),[r,l]=(0,Cn.useState)(null);function o(){if(!t){n(!0);try{let i=Hl(),u={...e,id:Date.now(),name:_d(e.name,i)};bl([...i,u]),l("\u041F\u0440\u0438\u0446\u0435\u043B \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D \u0432 \u0432\u0430\u0448\u0443 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443!"),window.setTimeout(()=>{window.location.assign(kd)},X0)}catch{n(!1),l("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u0438\u0446\u0435\u043B")}}}return(0,ye.jsxs)("main",{style:{minHeight:"calc(100vh - var(--app-header-height, 64px))",color:Y0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:28,padding:24,boxSizing:"border-box",fontFamily:"Inter, Segoe UI, system-ui, -apple-system, sans-serif"},children:[(0,ye.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:26,padding:"clamp(20px, 5vw, 36px)",borderRadius:24,border:"1px solid rgba(255, 255, 255, 0.08)",background:"radial-gradient(120% 130% at 50% 0%, rgba(0, 255, 127, 0.07), transparent 52%), linear-gradient(180deg, #202329 0%, #15171b 100%)",boxShadow:"0 1px 0 rgba(255, 255, 255, 0.08) inset, 0 -1px 0 rgba(0, 0, 0, 0.55) inset, 0 36px 80px rgba(0, 0, 0, 0.55), 0 4px 14px rgba(0, 0, 0, 0.4)"},children:[(0,ye.jsx)(Bt,{settings:e,size:360}),(0,ye.jsx)("button",{type:"button",onClick:o,disabled:t,style:{minWidth:280,minHeight:52,padding:"14px 28px",borderRadius:12,border:"1px solid rgba(0, 255, 127, 0.9)",background:t?"#234034":"linear-gradient(180deg, #4dffab 0%, #00ff7f 44%, #00cf68 100%)",color:t?"#8A8F98":"#07160D",fontFamily:"inherit",fontSize:15,fontWeight:700,cursor:t?"default":"pointer",boxShadow:t?"none":"0 1px 0 rgba(255, 255, 255, 0.5) inset, 0 12px 26px rgba(0, 255, 127, 0.26)"},children:t?"\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u043C\u2026":"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0432 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443"})]}),r!==null&&(0,ye.jsx)(Vt,{message:r,duration:K0,onClose:()=>l(null)})]})}var zu=$(ne()),Rd=document.getElementById("root");Rd!==null&&(0,Id.createRoot)(Rd).render((0,zu.jsx)(Dd.StrictMode,{children:(0,zu.jsx)(_u,{})}));})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
