(()=>{var Zd=Object.create;var Wu=Object.defineProperty;var Jd=Object.getOwnPropertyDescriptor;var qd=Object.getOwnPropertyNames;var ef=Object.getPrototypeOf,tf=Object.prototype.hasOwnProperty;var qe=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var nf=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of qd(t))!tf.call(e,l)&&l!==n&&Wu(e,l,{get:()=>t[l],enumerable:!(r=Jd(t,l))||r.enumerable});return e};var U=(e,t,n)=>(n=e!=null?Zd(ef(e)):{},nf(t||!e||!e.__esModule?Wu(n,"default",{value:e,enumerable:!0}):n,e));var ns=qe(T=>{"use strict";var Rn=Symbol.for("react.element"),rf=Symbol.for("react.portal"),lf=Symbol.for("react.fragment"),of=Symbol.for("react.strict_mode"),uf=Symbol.for("react.profiler"),sf=Symbol.for("react.provider"),af=Symbol.for("react.context"),cf=Symbol.for("react.forward_ref"),df=Symbol.for("react.suspense"),ff=Symbol.for("react.memo"),pf=Symbol.for("react.lazy"),Hu=Symbol.iterator;function mf(e){return e===null||typeof e!="object"?null:(e=Hu&&e[Hu]||e["@@iterator"],typeof e=="function"?e:null)}var Ku={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Xu=Object.assign,Gu={};function Xt(e,t,n){this.props=e,this.context=t,this.refs=Gu,this.updater=n||Ku}Xt.prototype.isReactComponent={};Xt.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Xt.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Zu(){}Zu.prototype=Xt.prototype;function co(e,t,n){this.props=e,this.context=t,this.refs=Gu,this.updater=n||Ku}var fo=co.prototype=new Zu;fo.constructor=co;Xu(fo,Xt.prototype);fo.isPureReactComponent=!0;var Qu=Array.isArray,Ju=Object.prototype.hasOwnProperty,po={current:null},qu={key:!0,ref:!0,__self:!0,__source:!0};function es(e,t,n){var r,l={},o=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(o=""+t.key),t)Ju.call(t,r)&&!qu.hasOwnProperty(r)&&(l[r]=t[r]);var u=arguments.length-2;if(u===1)l.children=n;else if(1<u){for(var s=Array(u),c=0;c<u;c++)s[c]=arguments[c+2];l.children=s}if(e&&e.defaultProps)for(r in u=e.defaultProps,u)l[r]===void 0&&(l[r]=u[r]);return{$$typeof:Rn,type:e,key:o,ref:i,props:l,_owner:po.current}}function gf(e,t){return{$$typeof:Rn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function mo(e){return typeof e=="object"&&e!==null&&e.$$typeof===Rn}function hf(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Yu=/\/+/g;function ao(e,t){return typeof e=="object"&&e!==null&&e.key!=null?hf(""+e.key):t.toString(36)}function Rr(e,t,n,r,l){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Rn:case rf:i=!0}}if(i)return i=e,l=l(i),e=r===""?"."+ao(i,0):r,Qu(l)?(n="",e!=null&&(n=e.replace(Yu,"$&/")+"/"),Rr(l,t,n,"",function(c){return c})):l!=null&&(mo(l)&&(l=gf(l,n+(!l.key||i&&i.key===l.key?"":(""+l.key).replace(Yu,"$&/")+"/")+e)),t.push(l)),1;if(i=0,r=r===""?".":r+":",Qu(e))for(var u=0;u<e.length;u++){o=e[u];var s=r+ao(o,u);i+=Rr(o,t,n,s,l)}else if(s=mf(e),typeof s=="function")for(e=s.call(e),u=0;!(o=e.next()).done;)o=o.value,s=r+ao(o,u++),i+=Rr(o,t,n,s,l);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function Tr(e,t,n){if(e==null)return e;var r=[],l=0;return Rr(e,r,"","",function(o){return t.call(n,o,l++)}),r}function yf(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ce={current:null},Lr={transition:null},vf={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:Lr,ReactCurrentOwner:po};function ts(){throw Error("act(...) is not supported in production builds of React.")}T.Children={map:Tr,forEach:function(e,t,n){Tr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Tr(e,function(){t++}),t},toArray:function(e){return Tr(e,function(t){return t})||[]},only:function(e){if(!mo(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};T.Component=Xt;T.Fragment=lf;T.Profiler=uf;T.PureComponent=co;T.StrictMode=of;T.Suspense=df;T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vf;T.act=ts;T.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Xu({},e.props),l=e.key,o=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,i=po.current),t.key!==void 0&&(l=""+t.key),e.type&&e.type.defaultProps)var u=e.type.defaultProps;for(s in t)Ju.call(t,s)&&!qu.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&u!==void 0?u[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){u=Array(s);for(var c=0;c<s;c++)u[c]=arguments[c+2];r.children=u}return{$$typeof:Rn,type:e.type,key:l,ref:o,props:r,_owner:i}};T.createContext=function(e){return e={$$typeof:af,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:sf,_context:e},e.Consumer=e};T.createElement=es;T.createFactory=function(e){var t=es.bind(null,e);return t.type=e,t};T.createRef=function(){return{current:null}};T.forwardRef=function(e){return{$$typeof:cf,render:e}};T.isValidElement=mo;T.lazy=function(e){return{$$typeof:pf,_payload:{_status:-1,_result:e},_init:yf}};T.memo=function(e,t){return{$$typeof:ff,type:e,compare:t===void 0?null:t}};T.startTransition=function(e){var t=Lr.transition;Lr.transition={};try{e()}finally{Lr.transition=t}};T.unstable_act=ts;T.useCallback=function(e,t){return ce.current.useCallback(e,t)};T.useContext=function(e){return ce.current.useContext(e)};T.useDebugValue=function(){};T.useDeferredValue=function(e){return ce.current.useDeferredValue(e)};T.useEffect=function(e,t){return ce.current.useEffect(e,t)};T.useId=function(){return ce.current.useId()};T.useImperativeHandle=function(e,t,n){return ce.current.useImperativeHandle(e,t,n)};T.useInsertionEffect=function(e,t){return ce.current.useInsertionEffect(e,t)};T.useLayoutEffect=function(e,t){return ce.current.useLayoutEffect(e,t)};T.useMemo=function(e,t){return ce.current.useMemo(e,t)};T.useReducer=function(e,t,n){return ce.current.useReducer(e,t,n)};T.useRef=function(e){return ce.current.useRef(e)};T.useState=function(e){return ce.current.useState(e)};T.useSyncExternalStore=function(e,t,n){return ce.current.useSyncExternalStore(e,t,n)};T.useTransition=function(){return ce.current.useTransition()};T.version="18.3.1"});var We=qe((hm,rs)=>{"use strict";rs.exports=ns()});var ps=qe(b=>{"use strict";function vo(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,l=e[r];if(0<Dr(l,t))e[r]=t,e[n]=l,n=r;else break e}}function Me(e){return e.length===0?null:e[0]}function Fr(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,l=e.length,o=l>>>1;r<o;){var i=2*(r+1)-1,u=e[i],s=i+1,c=e[s];if(0>Dr(u,n))s<l&&0>Dr(c,u)?(e[r]=c,e[s]=n,r=s):(e[r]=u,e[i]=n,r=i);else if(s<l&&0>Dr(c,n))e[r]=c,e[s]=n,r=s;else break e}}return t}function Dr(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(ls=performance,b.unstable_now=function(){return ls.now()}):(go=Date,os=go.now(),b.unstable_now=function(){return go.now()-os});var ls,go,os,He=[],ct=[],xf=1,Pe=null,oe=3,Mr=!1,Lt=!1,Dn=!1,ss=typeof setTimeout=="function"?setTimeout:null,as=typeof clearTimeout=="function"?clearTimeout:null,is=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function xo(e){for(var t=Me(ct);t!==null;){if(t.callback===null)Fr(ct);else if(t.startTime<=e)Fr(ct),t.sortIndex=t.expirationTime,vo(He,t);else break;t=Me(ct)}}function wo(e){if(Dn=!1,xo(e),!Lt)if(Me(He)!==null)Lt=!0,So(ko);else{var t=Me(ct);t!==null&&Eo(wo,t.startTime-e)}}function ko(e,t){Lt=!1,Dn&&(Dn=!1,as(In),In=-1),Mr=!0;var n=oe;try{for(xo(t),Pe=Me(He);Pe!==null&&(!(Pe.expirationTime>t)||e&&!fs());){var r=Pe.callback;if(typeof r=="function"){Pe.callback=null,oe=Pe.priorityLevel;var l=r(Pe.expirationTime<=t);t=b.unstable_now(),typeof l=="function"?Pe.callback=l:Pe===Me(He)&&Fr(He),xo(t)}else Fr(He);Pe=Me(He)}if(Pe!==null)var o=!0;else{var i=Me(ct);i!==null&&Eo(wo,i.startTime-t),o=!1}return o}finally{Pe=null,oe=n,Mr=!1}}var Or=!1,Ir=null,In=-1,cs=5,ds=-1;function fs(){return!(b.unstable_now()-ds<cs)}function ho(){if(Ir!==null){var e=b.unstable_now();ds=e;var t=!0;try{t=Ir(!0,e)}finally{t?Ln():(Or=!1,Ir=null)}}else Or=!1}var Ln;typeof is=="function"?Ln=function(){is(ho)}:typeof MessageChannel<"u"?(yo=new MessageChannel,us=yo.port2,yo.port1.onmessage=ho,Ln=function(){us.postMessage(null)}):Ln=function(){ss(ho,0)};var yo,us;function So(e){Ir=e,Or||(Or=!0,Ln())}function Eo(e,t){In=ss(function(){e(b.unstable_now())},t)}b.unstable_IdlePriority=5;b.unstable_ImmediatePriority=1;b.unstable_LowPriority=4;b.unstable_NormalPriority=3;b.unstable_Profiling=null;b.unstable_UserBlockingPriority=2;b.unstable_cancelCallback=function(e){e.callback=null};b.unstable_continueExecution=function(){Lt||Mr||(Lt=!0,So(ko))};b.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):cs=0<e?Math.floor(1e3/e):5};b.unstable_getCurrentPriorityLevel=function(){return oe};b.unstable_getFirstCallbackNode=function(){return Me(He)};b.unstable_next=function(e){switch(oe){case 1:case 2:case 3:var t=3;break;default:t=oe}var n=oe;oe=t;try{return e()}finally{oe=n}};b.unstable_pauseExecution=function(){};b.unstable_requestPaint=function(){};b.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=oe;oe=e;try{return t()}finally{oe=n}};b.unstable_scheduleCallback=function(e,t,n){var r=b.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=n+l,e={id:xf++,callback:t,priorityLevel:e,startTime:n,expirationTime:l,sortIndex:-1},n>r?(e.sortIndex=n,vo(ct,e),Me(He)===null&&e===Me(ct)&&(Dn?(as(In),In=-1):Dn=!0,Eo(wo,n-r))):(e.sortIndex=l,vo(He,e),Lt||Mr||(Lt=!0,So(ko))),e};b.unstable_shouldYield=fs;b.unstable_wrapCallback=function(e){var t=oe;return function(){var n=oe;oe=t;try{return e.apply(this,arguments)}finally{oe=n}}}});var gs=qe((vm,ms)=>{"use strict";ms.exports=ps()});var xd=qe(_e=>{"use strict";var wf=We(),Ce=gs();function y(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Sa=new Set,tr={};function Wt(e,t){yn(e,t),yn(e+"Capture",t)}function yn(e,t){for(tr[e]=t,e=0;e<t.length;e++)Sa.add(t[e])}var ot=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qo=Object.prototype.hasOwnProperty,kf=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,hs={},ys={};function Sf(e){return Qo.call(ys,e)?!0:Qo.call(hs,e)?!1:kf.test(e)?ys[e]=!0:(hs[e]=!0,!1)}function Ef(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Cf(e,t,n,r){if(t===null||typeof t>"u"||Ef(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function pe(e,t,n,r,l,o,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=i}var re={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){re[e]=new pe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];re[t]=new pe(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){re[e]=new pe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){re[e]=new pe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){re[e]=new pe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){re[e]=new pe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){re[e]=new pe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){re[e]=new pe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){re[e]=new pe(e,5,!1,e.toLowerCase(),null,!1,!1)});var $i=/[\-:]([a-z])/g;function Ai(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace($i,Ai);re[t]=new pe(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace($i,Ai);re[t]=new pe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace($i,Ai);re[t]=new pe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){re[e]=new pe(e,1,!1,e.toLowerCase(),null,!1,!1)});re.xlinkHref=new pe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){re[e]=new pe(e,1,!1,e.toLowerCase(),null,!0,!0)});function ji(e,t,n,r){var l=re.hasOwnProperty(t)?re[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Cf(t,n,l,r)&&(n=null),r||l===null?Sf(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var at=wf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,br=Symbol.for("react.element"),Jt=Symbol.for("react.portal"),qt=Symbol.for("react.fragment"),Ui=Symbol.for("react.strict_mode"),Yo=Symbol.for("react.profiler"),Ea=Symbol.for("react.provider"),Ca=Symbol.for("react.context"),Bi=Symbol.for("react.forward_ref"),Ko=Symbol.for("react.suspense"),Xo=Symbol.for("react.suspense_list"),Vi=Symbol.for("react.memo"),ft=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var Na=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var vs=Symbol.iterator;function Fn(e){return e===null||typeof e!="object"?null:(e=vs&&e[vs]||e["@@iterator"],typeof e=="function"?e:null)}var H=Object.assign,Co;function Bn(e){if(Co===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Co=t&&t[1]||""}return`
`+Co+e}var No=!1;function _o(e,t){if(!e||No)return"";No=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var l=c.stack.split(`
`),o=r.stack.split(`
`),i=l.length-1,u=o.length-1;1<=i&&0<=u&&l[i]!==o[u];)u--;for(;1<=i&&0<=u;i--,u--)if(l[i]!==o[u]){if(i!==1||u!==1)do if(i--,u--,0>u||l[i]!==o[u]){var s=`
`+l[i].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=i&&0<=u);break}}}finally{No=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Bn(e):""}function Nf(e){switch(e.tag){case 5:return Bn(e.type);case 16:return Bn("Lazy");case 13:return Bn("Suspense");case 19:return Bn("SuspenseList");case 0:case 2:case 15:return e=_o(e.type,!1),e;case 11:return e=_o(e.type.render,!1),e;case 1:return e=_o(e.type,!0),e;default:return""}}function Go(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case qt:return"Fragment";case Jt:return"Portal";case Yo:return"Profiler";case Ui:return"StrictMode";case Ko:return"Suspense";case Xo:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Ca:return(e.displayName||"Context")+".Consumer";case Ea:return(e._context.displayName||"Context")+".Provider";case Bi:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Vi:return t=e.displayName||null,t!==null?t:Go(e.type)||"Memo";case ft:t=e._payload,e=e._init;try{return Go(e(t))}catch{}}return null}function _f(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Go(t);case 8:return t===Ui?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function _t(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function _a(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function zf(e){var t=_a(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(i){r=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function $r(e){e._valueTracker||(e._valueTracker=zf(e))}function za(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=_a(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function fl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Zo(e,t){var n=t.checked;return H({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function xs(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=_t(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Pa(e,t){t=t.checked,t!=null&&ji(e,"checked",t,!1)}function Jo(e,t){Pa(e,t);var n=_t(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?qo(e,t.type,n):t.hasOwnProperty("defaultValue")&&qo(e,t.type,_t(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ws(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function qo(e,t,n){(t!=="number"||fl(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Vn=Array.isArray;function dn(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+_t(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function ei(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(y(91));return H({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ks(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(y(92));if(Vn(n)){if(1<n.length)throw Error(y(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:_t(n)}}function Ta(e,t){var n=_t(t.value),r=_t(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Ss(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Ra(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ti(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Ra(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ar,La=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ar=Ar||document.createElement("div"),Ar.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ar.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function nr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Qn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Pf=["Webkit","ms","Moz","O"];Object.keys(Qn).forEach(function(e){Pf.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Qn[t]=Qn[e]})});function Da(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Qn.hasOwnProperty(e)&&Qn[e]?(""+t).trim():t+"px"}function Ia(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=Da(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var Tf=H({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ni(e,t){if(t){if(Tf[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(y(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(y(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(y(61))}if(t.style!=null&&typeof t.style!="object")throw Error(y(62))}}function ri(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var li=null;function Wi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var oi=null,fn=null,pn=null;function Es(e){if(e=wr(e)){if(typeof oi!="function")throw Error(y(280));var t=e.stateNode;t&&(t=jl(t),oi(e.stateNode,e.type,t))}}function Fa(e){fn?pn?pn.push(e):pn=[e]:fn=e}function Ma(){if(fn){var e=fn,t=pn;if(pn=fn=null,Es(e),t)for(e=0;e<t.length;e++)Es(t[e])}}function Oa(e,t){return e(t)}function ba(){}var zo=!1;function $a(e,t,n){if(zo)return e(t,n);zo=!0;try{return Oa(e,t,n)}finally{zo=!1,(fn!==null||pn!==null)&&(ba(),Ma())}}function rr(e,t){var n=e.stateNode;if(n===null)return null;var r=jl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(y(231,t,typeof n));return n}var ii=!1;if(ot)try{Gt={},Object.defineProperty(Gt,"passive",{get:function(){ii=!0}}),window.addEventListener("test",Gt,Gt),window.removeEventListener("test",Gt,Gt)}catch{ii=!1}var Gt;function Rf(e,t,n,r,l,o,i,u,s){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(m){this.onError(m)}}var Yn=!1,pl=null,ml=!1,ui=null,Lf={onError:function(e){Yn=!0,pl=e}};function Df(e,t,n,r,l,o,i,u,s){Yn=!1,pl=null,Rf.apply(Lf,arguments)}function If(e,t,n,r,l,o,i,u,s){if(Df.apply(this,arguments),Yn){if(Yn){var c=pl;Yn=!1,pl=null}else throw Error(y(198));ml||(ml=!0,ui=c)}}function Ht(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Aa(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Cs(e){if(Ht(e)!==e)throw Error(y(188))}function Ff(e){var t=e.alternate;if(!t){if(t=Ht(e),t===null)throw Error(y(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var o=l.alternate;if(o===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===n)return Cs(l),e;if(o===r)return Cs(l),t;o=o.sibling}throw Error(y(188))}if(n.return!==r.return)n=l,r=o;else{for(var i=!1,u=l.child;u;){if(u===n){i=!0,n=l,r=o;break}if(u===r){i=!0,r=l,n=o;break}u=u.sibling}if(!i){for(u=o.child;u;){if(u===n){i=!0,n=o,r=l;break}if(u===r){i=!0,r=o,n=l;break}u=u.sibling}if(!i)throw Error(y(189))}}if(n.alternate!==r)throw Error(y(190))}if(n.tag!==3)throw Error(y(188));return n.stateNode.current===n?e:t}function ja(e){return e=Ff(e),e!==null?Ua(e):null}function Ua(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ua(e);if(t!==null)return t;e=e.sibling}return null}var Ba=Ce.unstable_scheduleCallback,Ns=Ce.unstable_cancelCallback,Mf=Ce.unstable_shouldYield,Of=Ce.unstable_requestPaint,K=Ce.unstable_now,bf=Ce.unstable_getCurrentPriorityLevel,Hi=Ce.unstable_ImmediatePriority,Va=Ce.unstable_UserBlockingPriority,gl=Ce.unstable_NormalPriority,$f=Ce.unstable_LowPriority,Wa=Ce.unstable_IdlePriority,Ol=null,Xe=null;function Af(e){if(Xe&&typeof Xe.onCommitFiberRoot=="function")try{Xe.onCommitFiberRoot(Ol,e,void 0,(e.current.flags&128)===128)}catch{}}var je=Math.clz32?Math.clz32:Bf,jf=Math.log,Uf=Math.LN2;function Bf(e){return e>>>=0,e===0?32:31-(jf(e)/Uf|0)|0}var jr=64,Ur=4194304;function Wn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function hl(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,o=e.pingedLanes,i=n&268435455;if(i!==0){var u=i&~l;u!==0?r=Wn(u):(o&=i,o!==0&&(r=Wn(o)))}else i=n&~l,i!==0?r=Wn(i):o!==0&&(r=Wn(o));if(r===0)return 0;if(t!==0&&t!==r&&!(t&l)&&(l=r&-r,o=t&-t,l>=o||l===16&&(o&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-je(t),l=1<<n,r|=e[n],t&=~l;return r}function Vf(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wf(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes;0<o;){var i=31-je(o),u=1<<i,s=l[i];s===-1?(!(u&n)||u&r)&&(l[i]=Vf(u,t)):s<=t&&(e.expiredLanes|=u),o&=~u}}function si(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Ha(){var e=jr;return jr<<=1,!(jr&4194240)&&(jr=64),e}function Po(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function vr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-je(t),e[t]=n}function Hf(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-je(n),o=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~o}}function Qi(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-je(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var M=0;function Qa(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Ya,Yi,Ka,Xa,Ga,ai=!1,Br=[],vt=null,xt=null,wt=null,lr=new Map,or=new Map,mt=[],Qf="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _s(e,t){switch(e){case"focusin":case"focusout":vt=null;break;case"dragenter":case"dragleave":xt=null;break;case"mouseover":case"mouseout":wt=null;break;case"pointerover":case"pointerout":lr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":or.delete(t.pointerId)}}function Mn(e,t,n,r,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[l]},t!==null&&(t=wr(t),t!==null&&Yi(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Yf(e,t,n,r,l){switch(t){case"focusin":return vt=Mn(vt,e,t,n,r,l),!0;case"dragenter":return xt=Mn(xt,e,t,n,r,l),!0;case"mouseover":return wt=Mn(wt,e,t,n,r,l),!0;case"pointerover":var o=l.pointerId;return lr.set(o,Mn(lr.get(o)||null,e,t,n,r,l)),!0;case"gotpointercapture":return o=l.pointerId,or.set(o,Mn(or.get(o)||null,e,t,n,r,l)),!0}return!1}function Za(e){var t=Ft(e.target);if(t!==null){var n=Ht(t);if(n!==null){if(t=n.tag,t===13){if(t=Aa(n),t!==null){e.blockedOn=t,Ga(e.priority,function(){Ka(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function nl(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ci(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);li=r,n.target.dispatchEvent(r),li=null}else return t=wr(n),t!==null&&Yi(t),e.blockedOn=n,!1;t.shift()}return!0}function zs(e,t,n){nl(e)&&n.delete(t)}function Kf(){ai=!1,vt!==null&&nl(vt)&&(vt=null),xt!==null&&nl(xt)&&(xt=null),wt!==null&&nl(wt)&&(wt=null),lr.forEach(zs),or.forEach(zs)}function On(e,t){e.blockedOn===t&&(e.blockedOn=null,ai||(ai=!0,Ce.unstable_scheduleCallback(Ce.unstable_NormalPriority,Kf)))}function ir(e){function t(l){return On(l,e)}if(0<Br.length){On(Br[0],e);for(var n=1;n<Br.length;n++){var r=Br[n];r.blockedOn===e&&(r.blockedOn=null)}}for(vt!==null&&On(vt,e),xt!==null&&On(xt,e),wt!==null&&On(wt,e),lr.forEach(t),or.forEach(t),n=0;n<mt.length;n++)r=mt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<mt.length&&(n=mt[0],n.blockedOn===null);)Za(n),n.blockedOn===null&&mt.shift()}var mn=at.ReactCurrentBatchConfig,yl=!0;function Xf(e,t,n,r){var l=M,o=mn.transition;mn.transition=null;try{M=1,Ki(e,t,n,r)}finally{M=l,mn.transition=o}}function Gf(e,t,n,r){var l=M,o=mn.transition;mn.transition=null;try{M=4,Ki(e,t,n,r)}finally{M=l,mn.transition=o}}function Ki(e,t,n,r){if(yl){var l=ci(e,t,n,r);if(l===null)Mo(e,t,r,vl,n),_s(e,r);else if(Yf(l,e,t,n,r))r.stopPropagation();else if(_s(e,r),t&4&&-1<Qf.indexOf(e)){for(;l!==null;){var o=wr(l);if(o!==null&&Ya(o),o=ci(e,t,n,r),o===null&&Mo(e,t,r,vl,n),o===l)break;l=o}l!==null&&r.stopPropagation()}else Mo(e,t,r,null,n)}}var vl=null;function ci(e,t,n,r){if(vl=null,e=Wi(r),e=Ft(e),e!==null)if(t=Ht(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Aa(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return vl=e,null}function Ja(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(bf()){case Hi:return 1;case Va:return 4;case gl:case $f:return 16;case Wa:return 536870912;default:return 16}default:return 16}}var ht=null,Xi=null,rl=null;function qa(){if(rl)return rl;var e,t=Xi,n=t.length,r,l="value"in ht?ht.value:ht.textContent,o=l.length;for(e=0;e<n&&t[e]===l[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===l[o-r];r++);return rl=l.slice(e,1<r?1-r:void 0)}function ll(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Vr(){return!0}function Ps(){return!1}function Ne(e){function t(n,r,l,o,i){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(n=e[u],this[u]=n?n(o):o[u]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Vr:Ps,this.isPropagationStopped=Ps,this}return H(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Vr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Vr)},persist:function(){},isPersistent:Vr}),t}var Cn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gi=Ne(Cn),xr=H({},Cn,{view:0,detail:0}),Zf=Ne(xr),To,Ro,bn,bl=H({},xr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==bn&&(bn&&e.type==="mousemove"?(To=e.screenX-bn.screenX,Ro=e.screenY-bn.screenY):Ro=To=0,bn=e),To)},movementY:function(e){return"movementY"in e?e.movementY:Ro}}),Ts=Ne(bl),Jf=H({},bl,{dataTransfer:0}),qf=Ne(Jf),ep=H({},xr,{relatedTarget:0}),Lo=Ne(ep),tp=H({},Cn,{animationName:0,elapsedTime:0,pseudoElement:0}),np=Ne(tp),rp=H({},Cn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),lp=Ne(rp),op=H({},Cn,{data:0}),Rs=Ne(op),ip={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},up={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},sp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ap(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=sp[e])?!!t[e]:!1}function Zi(){return ap}var cp=H({},xr,{key:function(e){if(e.key){var t=ip[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ll(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?up[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zi,charCode:function(e){return e.type==="keypress"?ll(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ll(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),dp=Ne(cp),fp=H({},bl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ls=Ne(fp),pp=H({},xr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zi}),mp=Ne(pp),gp=H({},Cn,{propertyName:0,elapsedTime:0,pseudoElement:0}),hp=Ne(gp),yp=H({},bl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),vp=Ne(yp),xp=[9,13,27,32],Ji=ot&&"CompositionEvent"in window,Kn=null;ot&&"documentMode"in document&&(Kn=document.documentMode);var wp=ot&&"TextEvent"in window&&!Kn,ec=ot&&(!Ji||Kn&&8<Kn&&11>=Kn),Ds=" ",Is=!1;function tc(e,t){switch(e){case"keyup":return xp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function nc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var en=!1;function kp(e,t){switch(e){case"compositionend":return nc(t);case"keypress":return t.which!==32?null:(Is=!0,Ds);case"textInput":return e=t.data,e===Ds&&Is?null:e;default:return null}}function Sp(e,t){if(en)return e==="compositionend"||!Ji&&tc(e,t)?(e=qa(),rl=Xi=ht=null,en=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ec&&t.locale!=="ko"?null:t.data;default:return null}}var Ep={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Fs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ep[e.type]:t==="textarea"}function rc(e,t,n,r){Fa(r),t=xl(t,"onChange"),0<t.length&&(n=new Gi("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Xn=null,ur=null;function Cp(e){mc(e,0)}function $l(e){var t=rn(e);if(za(t))return e}function Np(e,t){if(e==="change")return t}var lc=!1;ot&&(ot?(Hr="oninput"in document,Hr||(Do=document.createElement("div"),Do.setAttribute("oninput","return;"),Hr=typeof Do.oninput=="function"),Wr=Hr):Wr=!1,lc=Wr&&(!document.documentMode||9<document.documentMode));var Wr,Hr,Do;function Ms(){Xn&&(Xn.detachEvent("onpropertychange",oc),ur=Xn=null)}function oc(e){if(e.propertyName==="value"&&$l(ur)){var t=[];rc(t,ur,e,Wi(e)),$a(Cp,t)}}function _p(e,t,n){e==="focusin"?(Ms(),Xn=t,ur=n,Xn.attachEvent("onpropertychange",oc)):e==="focusout"&&Ms()}function zp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return $l(ur)}function Pp(e,t){if(e==="click")return $l(t)}function Tp(e,t){if(e==="input"||e==="change")return $l(t)}function Rp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Be=typeof Object.is=="function"?Object.is:Rp;function sr(e,t){if(Be(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!Qo.call(t,l)||!Be(e[l],t[l]))return!1}return!0}function Os(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function bs(e,t){var n=Os(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Os(n)}}function ic(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ic(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function uc(){for(var e=window,t=fl();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=fl(e.document)}return t}function qi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Lp(e){var t=uc(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&ic(n.ownerDocument.documentElement,n)){if(r!==null&&qi(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,o=Math.min(r.start,l);r=r.end===void 0?o:Math.min(r.end,l),!e.extend&&o>r&&(l=r,r=o,o=l),l=bs(n,o);var i=bs(n,r);l&&i&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Dp=ot&&"documentMode"in document&&11>=document.documentMode,tn=null,di=null,Gn=null,fi=!1;function $s(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;fi||tn==null||tn!==fl(r)||(r=tn,"selectionStart"in r&&qi(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Gn&&sr(Gn,r)||(Gn=r,r=xl(di,"onSelect"),0<r.length&&(t=new Gi("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=tn)))}function Qr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var nn={animationend:Qr("Animation","AnimationEnd"),animationiteration:Qr("Animation","AnimationIteration"),animationstart:Qr("Animation","AnimationStart"),transitionend:Qr("Transition","TransitionEnd")},Io={},sc={};ot&&(sc=document.createElement("div").style,"AnimationEvent"in window||(delete nn.animationend.animation,delete nn.animationiteration.animation,delete nn.animationstart.animation),"TransitionEvent"in window||delete nn.transitionend.transition);function Al(e){if(Io[e])return Io[e];if(!nn[e])return e;var t=nn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in sc)return Io[e]=t[n];return e}var ac=Al("animationend"),cc=Al("animationiteration"),dc=Al("animationstart"),fc=Al("transitionend"),pc=new Map,As="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Pt(e,t){pc.set(e,t),Wt(t,[e])}for(Yr=0;Yr<As.length;Yr++)Kr=As[Yr],js=Kr.toLowerCase(),Us=Kr[0].toUpperCase()+Kr.slice(1),Pt(js,"on"+Us);var Kr,js,Us,Yr;Pt(ac,"onAnimationEnd");Pt(cc,"onAnimationIteration");Pt(dc,"onAnimationStart");Pt("dblclick","onDoubleClick");Pt("focusin","onFocus");Pt("focusout","onBlur");Pt(fc,"onTransitionEnd");yn("onMouseEnter",["mouseout","mouseover"]);yn("onMouseLeave",["mouseout","mouseover"]);yn("onPointerEnter",["pointerout","pointerover"]);yn("onPointerLeave",["pointerout","pointerover"]);Wt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Wt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Wt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Wt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Wt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Wt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Hn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ip=new Set("cancel close invalid load scroll toggle".split(" ").concat(Hn));function Bs(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,If(r,t,void 0,e),e.currentTarget=null}function mc(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var u=r[i],s=u.instance,c=u.currentTarget;if(u=u.listener,s!==o&&l.isPropagationStopped())break e;Bs(l,u,c),o=s}else for(i=0;i<r.length;i++){if(u=r[i],s=u.instance,c=u.currentTarget,u=u.listener,s!==o&&l.isPropagationStopped())break e;Bs(l,u,c),o=s}}}if(ml)throw e=ui,ml=!1,ui=null,e}function A(e,t){var n=t[yi];n===void 0&&(n=t[yi]=new Set);var r=e+"__bubble";n.has(r)||(gc(t,e,2,!1),n.add(r))}function Fo(e,t,n){var r=0;t&&(r|=4),gc(n,e,r,t)}var Xr="_reactListening"+Math.random().toString(36).slice(2);function ar(e){if(!e[Xr]){e[Xr]=!0,Sa.forEach(function(n){n!=="selectionchange"&&(Ip.has(n)||Fo(n,!1,e),Fo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Xr]||(t[Xr]=!0,Fo("selectionchange",!1,t))}}function gc(e,t,n,r){switch(Ja(t)){case 1:var l=Xf;break;case 4:l=Gf;break;default:l=Ki}n=l.bind(null,t,n,e),l=void 0,!ii||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function Mo(e,t,n,r,l){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var u=r.stateNode.containerInfo;if(u===l||u.nodeType===8&&u.parentNode===l)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&(s=i.stateNode.containerInfo,s===l||s.nodeType===8&&s.parentNode===l))return;i=i.return}for(;u!==null;){if(i=Ft(u),i===null)return;if(s=i.tag,s===5||s===6){r=o=i;continue e}u=u.parentNode}}r=r.return}$a(function(){var c=o,m=Wi(n),g=[];e:{var p=pc.get(e);if(p!==void 0){var v=Gi,x=e;switch(e){case"keypress":if(ll(n)===0)break e;case"keydown":case"keyup":v=dp;break;case"focusin":x="focus",v=Lo;break;case"focusout":x="blur",v=Lo;break;case"beforeblur":case"afterblur":v=Lo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=Ts;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=qf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=mp;break;case ac:case cc:case dc:v=np;break;case fc:v=hp;break;case"scroll":v=Zf;break;case"wheel":v=vp;break;case"copy":case"cut":case"paste":v=lp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=Ls}var w=(t&4)!==0,O=!w&&e==="scroll",d=w?p!==null?p+"Capture":null:p;w=[];for(var a=c,f;a!==null;){f=a;var h=f.stateNode;if(f.tag===5&&h!==null&&(f=h,d!==null&&(h=rr(a,d),h!=null&&w.push(cr(a,h,f)))),O)break;a=a.return}0<w.length&&(p=new v(p,x,null,n,m),g.push({event:p,listeners:w}))}}if(!(t&7)){e:{if(p=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",p&&n!==li&&(x=n.relatedTarget||n.fromElement)&&(Ft(x)||x[it]))break e;if((v||p)&&(p=m.window===m?m:(p=m.ownerDocument)?p.defaultView||p.parentWindow:window,v?(x=n.relatedTarget||n.toElement,v=c,x=x?Ft(x):null,x!==null&&(O=Ht(x),x!==O||x.tag!==5&&x.tag!==6)&&(x=null)):(v=null,x=c),v!==x)){if(w=Ts,h="onMouseLeave",d="onMouseEnter",a="mouse",(e==="pointerout"||e==="pointerover")&&(w=Ls,h="onPointerLeave",d="onPointerEnter",a="pointer"),O=v==null?p:rn(v),f=x==null?p:rn(x),p=new w(h,a+"leave",v,n,m),p.target=O,p.relatedTarget=f,h=null,Ft(m)===c&&(w=new w(d,a+"enter",x,n,m),w.target=f,w.relatedTarget=O,h=w),O=h,v&&x)t:{for(w=v,d=x,a=0,f=w;f;f=Zt(f))a++;for(f=0,h=d;h;h=Zt(h))f++;for(;0<a-f;)w=Zt(w),a--;for(;0<f-a;)d=Zt(d),f--;for(;a--;){if(w===d||d!==null&&w===d.alternate)break t;w=Zt(w),d=Zt(d)}w=null}else w=null;v!==null&&Vs(g,p,v,w,!1),x!==null&&O!==null&&Vs(g,O,x,w,!0)}}e:{if(p=c?rn(c):window,v=p.nodeName&&p.nodeName.toLowerCase(),v==="select"||v==="input"&&p.type==="file")var k=Np;else if(Fs(p))if(lc)k=Tp;else{k=zp;var N=_p}else(v=p.nodeName)&&v.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(k=Pp);if(k&&(k=k(e,c))){rc(g,k,n,m);break e}N&&N(e,p,c),e==="focusout"&&(N=p._wrapperState)&&N.controlled&&p.type==="number"&&qo(p,"number",p.value)}switch(N=c?rn(c):window,e){case"focusin":(Fs(N)||N.contentEditable==="true")&&(tn=N,di=c,Gn=null);break;case"focusout":Gn=di=tn=null;break;case"mousedown":fi=!0;break;case"contextmenu":case"mouseup":case"dragend":fi=!1,$s(g,n,m);break;case"selectionchange":if(Dp)break;case"keydown":case"keyup":$s(g,n,m)}var _;if(Ji)e:{switch(e){case"compositionstart":var z="onCompositionStart";break e;case"compositionend":z="onCompositionEnd";break e;case"compositionupdate":z="onCompositionUpdate";break e}z=void 0}else en?tc(e,n)&&(z="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(z="onCompositionStart");z&&(ec&&n.locale!=="ko"&&(en||z!=="onCompositionStart"?z==="onCompositionEnd"&&en&&(_=qa()):(ht=m,Xi="value"in ht?ht.value:ht.textContent,en=!0)),N=xl(c,z),0<N.length&&(z=new Rs(z,e,null,n,m),g.push({event:z,listeners:N}),_?z.data=_:(_=nc(n),_!==null&&(z.data=_)))),(_=wp?kp(e,n):Sp(e,n))&&(c=xl(c,"onBeforeInput"),0<c.length&&(m=new Rs("onBeforeInput","beforeinput",null,n,m),g.push({event:m,listeners:c}),m.data=_))}mc(g,t)})}function cr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function xl(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,o=l.stateNode;l.tag===5&&o!==null&&(l=o,o=rr(e,n),o!=null&&r.unshift(cr(e,o,l)),o=rr(e,t),o!=null&&r.push(cr(e,o,l))),e=e.return}return r}function Zt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Vs(e,t,n,r,l){for(var o=t._reactName,i=[];n!==null&&n!==r;){var u=n,s=u.alternate,c=u.stateNode;if(s!==null&&s===r)break;u.tag===5&&c!==null&&(u=c,l?(s=rr(n,o),s!=null&&i.unshift(cr(n,s,u))):l||(s=rr(n,o),s!=null&&i.push(cr(n,s,u)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var Fp=/\r\n?/g,Mp=/\u0000|\uFFFD/g;function Ws(e){return(typeof e=="string"?e:""+e).replace(Fp,`
`).replace(Mp,"")}function Gr(e,t,n){if(t=Ws(t),Ws(e)!==t&&n)throw Error(y(425))}function wl(){}var pi=null,mi=null;function gi(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var hi=typeof setTimeout=="function"?setTimeout:void 0,Op=typeof clearTimeout=="function"?clearTimeout:void 0,Hs=typeof Promise=="function"?Promise:void 0,bp=typeof queueMicrotask=="function"?queueMicrotask:typeof Hs<"u"?function(e){return Hs.resolve(null).then(e).catch($p)}:hi;function $p(e){setTimeout(function(){throw e})}function Oo(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),ir(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);ir(t)}function kt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Qs(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Nn=Math.random().toString(36).slice(2),Ke="__reactFiber$"+Nn,dr="__reactProps$"+Nn,it="__reactContainer$"+Nn,yi="__reactEvents$"+Nn,Ap="__reactListeners$"+Nn,jp="__reactHandles$"+Nn;function Ft(e){var t=e[Ke];if(t)return t;for(var n=e.parentNode;n;){if(t=n[it]||n[Ke]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Qs(e);e!==null;){if(n=e[Ke])return n;e=Qs(e)}return t}e=n,n=e.parentNode}return null}function wr(e){return e=e[Ke]||e[it],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function rn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(y(33))}function jl(e){return e[dr]||null}var vi=[],ln=-1;function Tt(e){return{current:e}}function j(e){0>ln||(e.current=vi[ln],vi[ln]=null,ln--)}function $(e,t){ln++,vi[ln]=e.current,e.current=t}var zt={},ae=Tt(zt),ye=Tt(!1),At=zt;function vn(e,t){var n=e.type.contextTypes;if(!n)return zt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},o;for(o in n)l[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function ve(e){return e=e.childContextTypes,e!=null}function kl(){j(ye),j(ae)}function Ys(e,t,n){if(ae.current!==zt)throw Error(y(168));$(ae,t),$(ye,n)}function hc(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(y(108,_f(e)||"Unknown",l));return H({},n,r)}function Sl(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||zt,At=ae.current,$(ae,e),$(ye,ye.current),!0}function Ks(e,t,n){var r=e.stateNode;if(!r)throw Error(y(169));n?(e=hc(e,t,At),r.__reactInternalMemoizedMergedChildContext=e,j(ye),j(ae),$(ae,e)):j(ye),$(ye,n)}var tt=null,Ul=!1,bo=!1;function yc(e){tt===null?tt=[e]:tt.push(e)}function Up(e){Ul=!0,yc(e)}function Rt(){if(!bo&&tt!==null){bo=!0;var e=0,t=M;try{var n=tt;for(M=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}tt=null,Ul=!1}catch(l){throw tt!==null&&(tt=tt.slice(e+1)),Ba(Hi,Rt),l}finally{M=t,bo=!1}}return null}var on=[],un=0,El=null,Cl=0,Te=[],Re=0,jt=null,nt=1,rt="";function Dt(e,t){on[un++]=Cl,on[un++]=El,El=e,Cl=t}function vc(e,t,n){Te[Re++]=nt,Te[Re++]=rt,Te[Re++]=jt,jt=e;var r=nt;e=rt;var l=32-je(r)-1;r&=~(1<<l),n+=1;var o=32-je(t)+l;if(30<o){var i=l-l%5;o=(r&(1<<i)-1).toString(32),r>>=i,l-=i,nt=1<<32-je(t)+l|n<<l|r,rt=o+e}else nt=1<<o|n<<l|r,rt=e}function eu(e){e.return!==null&&(Dt(e,1),vc(e,1,0))}function tu(e){for(;e===El;)El=on[--un],on[un]=null,Cl=on[--un],on[un]=null;for(;e===jt;)jt=Te[--Re],Te[Re]=null,rt=Te[--Re],Te[Re]=null,nt=Te[--Re],Te[Re]=null}var Ee=null,Se=null,B=!1,Ae=null;function xc(e,t){var n=Le(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Xs(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ee=e,Se=kt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ee=e,Se=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=jt!==null?{id:nt,overflow:rt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Le(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ee=e,Se=null,!0):!1;default:return!1}}function xi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function wi(e){if(B){var t=Se;if(t){var n=t;if(!Xs(e,t)){if(xi(e))throw Error(y(418));t=kt(n.nextSibling);var r=Ee;t&&Xs(e,t)?xc(r,n):(e.flags=e.flags&-4097|2,B=!1,Ee=e)}}else{if(xi(e))throw Error(y(418));e.flags=e.flags&-4097|2,B=!1,Ee=e}}}function Gs(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ee=e}function Zr(e){if(e!==Ee)return!1;if(!B)return Gs(e),B=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!gi(e.type,e.memoizedProps)),t&&(t=Se)){if(xi(e))throw wc(),Error(y(418));for(;t;)xc(e,t),t=kt(t.nextSibling)}if(Gs(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Se=kt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Se=null}}else Se=Ee?kt(e.stateNode.nextSibling):null;return!0}function wc(){for(var e=Se;e;)e=kt(e.nextSibling)}function xn(){Se=Ee=null,B=!1}function nu(e){Ae===null?Ae=[e]:Ae.push(e)}var Bp=at.ReactCurrentBatchConfig;function $n(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(y(309));var r=n.stateNode}if(!r)throw Error(y(147,e));var l=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(i){var u=l.refs;i===null?delete u[o]:u[o]=i},t._stringRef=o,t)}if(typeof e!="string")throw Error(y(284));if(!n._owner)throw Error(y(290,e))}return e}function Jr(e,t){throw e=Object.prototype.toString.call(t),Error(y(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Zs(e){var t=e._init;return t(e._payload)}function kc(e){function t(d,a){if(e){var f=d.deletions;f===null?(d.deletions=[a],d.flags|=16):f.push(a)}}function n(d,a){if(!e)return null;for(;a!==null;)t(d,a),a=a.sibling;return null}function r(d,a){for(d=new Map;a!==null;)a.key!==null?d.set(a.key,a):d.set(a.index,a),a=a.sibling;return d}function l(d,a){return d=Nt(d,a),d.index=0,d.sibling=null,d}function o(d,a,f){return d.index=f,e?(f=d.alternate,f!==null?(f=f.index,f<a?(d.flags|=2,a):f):(d.flags|=2,a)):(d.flags|=1048576,a)}function i(d){return e&&d.alternate===null&&(d.flags|=2),d}function u(d,a,f,h){return a===null||a.tag!==6?(a=Wo(f,d.mode,h),a.return=d,a):(a=l(a,f),a.return=d,a)}function s(d,a,f,h){var k=f.type;return k===qt?m(d,a,f.props.children,h,f.key):a!==null&&(a.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===ft&&Zs(k)===a.type)?(h=l(a,f.props),h.ref=$n(d,a,f),h.return=d,h):(h=dl(f.type,f.key,f.props,null,d.mode,h),h.ref=$n(d,a,f),h.return=d,h)}function c(d,a,f,h){return a===null||a.tag!==4||a.stateNode.containerInfo!==f.containerInfo||a.stateNode.implementation!==f.implementation?(a=Ho(f,d.mode,h),a.return=d,a):(a=l(a,f.children||[]),a.return=d,a)}function m(d,a,f,h,k){return a===null||a.tag!==7?(a=$t(f,d.mode,h,k),a.return=d,a):(a=l(a,f),a.return=d,a)}function g(d,a,f){if(typeof a=="string"&&a!==""||typeof a=="number")return a=Wo(""+a,d.mode,f),a.return=d,a;if(typeof a=="object"&&a!==null){switch(a.$$typeof){case br:return f=dl(a.type,a.key,a.props,null,d.mode,f),f.ref=$n(d,null,a),f.return=d,f;case Jt:return a=Ho(a,d.mode,f),a.return=d,a;case ft:var h=a._init;return g(d,h(a._payload),f)}if(Vn(a)||Fn(a))return a=$t(a,d.mode,f,null),a.return=d,a;Jr(d,a)}return null}function p(d,a,f,h){var k=a!==null?a.key:null;if(typeof f=="string"&&f!==""||typeof f=="number")return k!==null?null:u(d,a,""+f,h);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case br:return f.key===k?s(d,a,f,h):null;case Jt:return f.key===k?c(d,a,f,h):null;case ft:return k=f._init,p(d,a,k(f._payload),h)}if(Vn(f)||Fn(f))return k!==null?null:m(d,a,f,h,null);Jr(d,f)}return null}function v(d,a,f,h,k){if(typeof h=="string"&&h!==""||typeof h=="number")return d=d.get(f)||null,u(a,d,""+h,k);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case br:return d=d.get(h.key===null?f:h.key)||null,s(a,d,h,k);case Jt:return d=d.get(h.key===null?f:h.key)||null,c(a,d,h,k);case ft:var N=h._init;return v(d,a,f,N(h._payload),k)}if(Vn(h)||Fn(h))return d=d.get(f)||null,m(a,d,h,k,null);Jr(a,h)}return null}function x(d,a,f,h){for(var k=null,N=null,_=a,z=a=0,Y=null;_!==null&&z<f.length;z++){_.index>z?(Y=_,_=null):Y=_.sibling;var L=p(d,_,f[z],h);if(L===null){_===null&&(_=Y);break}e&&_&&L.alternate===null&&t(d,_),a=o(L,a,z),N===null?k=L:N.sibling=L,N=L,_=Y}if(z===f.length)return n(d,_),B&&Dt(d,z),k;if(_===null){for(;z<f.length;z++)_=g(d,f[z],h),_!==null&&(a=o(_,a,z),N===null?k=_:N.sibling=_,N=_);return B&&Dt(d,z),k}for(_=r(d,_);z<f.length;z++)Y=v(_,d,z,f[z],h),Y!==null&&(e&&Y.alternate!==null&&_.delete(Y.key===null?z:Y.key),a=o(Y,a,z),N===null?k=Y:N.sibling=Y,N=Y);return e&&_.forEach(function(Ve){return t(d,Ve)}),B&&Dt(d,z),k}function w(d,a,f,h){var k=Fn(f);if(typeof k!="function")throw Error(y(150));if(f=k.call(f),f==null)throw Error(y(151));for(var N=k=null,_=a,z=a=0,Y=null,L=f.next();_!==null&&!L.done;z++,L=f.next()){_.index>z?(Y=_,_=null):Y=_.sibling;var Ve=p(d,_,L.value,h);if(Ve===null){_===null&&(_=Y);break}e&&_&&Ve.alternate===null&&t(d,_),a=o(Ve,a,z),N===null?k=Ve:N.sibling=Ve,N=Ve,_=Y}if(L.done)return n(d,_),B&&Dt(d,z),k;if(_===null){for(;!L.done;z++,L=f.next())L=g(d,L.value,h),L!==null&&(a=o(L,a,z),N===null?k=L:N.sibling=L,N=L);return B&&Dt(d,z),k}for(_=r(d,_);!L.done;z++,L=f.next())L=v(_,d,z,L.value,h),L!==null&&(e&&L.alternate!==null&&_.delete(L.key===null?z:L.key),a=o(L,a,z),N===null?k=L:N.sibling=L,N=L);return e&&_.forEach(function(_r){return t(d,_r)}),B&&Dt(d,z),k}function O(d,a,f,h){if(typeof f=="object"&&f!==null&&f.type===qt&&f.key===null&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case br:e:{for(var k=f.key,N=a;N!==null;){if(N.key===k){if(k=f.type,k===qt){if(N.tag===7){n(d,N.sibling),a=l(N,f.props.children),a.return=d,d=a;break e}}else if(N.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===ft&&Zs(k)===N.type){n(d,N.sibling),a=l(N,f.props),a.ref=$n(d,N,f),a.return=d,d=a;break e}n(d,N);break}else t(d,N);N=N.sibling}f.type===qt?(a=$t(f.props.children,d.mode,h,f.key),a.return=d,d=a):(h=dl(f.type,f.key,f.props,null,d.mode,h),h.ref=$n(d,a,f),h.return=d,d=h)}return i(d);case Jt:e:{for(N=f.key;a!==null;){if(a.key===N)if(a.tag===4&&a.stateNode.containerInfo===f.containerInfo&&a.stateNode.implementation===f.implementation){n(d,a.sibling),a=l(a,f.children||[]),a.return=d,d=a;break e}else{n(d,a);break}else t(d,a);a=a.sibling}a=Ho(f,d.mode,h),a.return=d,d=a}return i(d);case ft:return N=f._init,O(d,a,N(f._payload),h)}if(Vn(f))return x(d,a,f,h);if(Fn(f))return w(d,a,f,h);Jr(d,f)}return typeof f=="string"&&f!==""||typeof f=="number"?(f=""+f,a!==null&&a.tag===6?(n(d,a.sibling),a=l(a,f),a.return=d,d=a):(n(d,a),a=Wo(f,d.mode,h),a.return=d,d=a),i(d)):n(d,a)}return O}var wn=kc(!0),Sc=kc(!1),Nl=Tt(null),_l=null,sn=null,ru=null;function lu(){ru=sn=_l=null}function ou(e){var t=Nl.current;j(Nl),e._currentValue=t}function ki(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function gn(e,t){_l=e,ru=sn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(he=!0),e.firstContext=null)}function Ie(e){var t=e._currentValue;if(ru!==e)if(e={context:e,memoizedValue:t,next:null},sn===null){if(_l===null)throw Error(y(308));sn=e,_l.dependencies={lanes:0,firstContext:e}}else sn=sn.next=e;return t}var Mt=null;function iu(e){Mt===null?Mt=[e]:Mt.push(e)}function Ec(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,iu(t)):(n.next=l.next,l.next=n),t.interleaved=n,ut(e,r)}function ut(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var pt=!1;function uu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Cc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function lt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function St(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,I&2){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,ut(e,n)}return l=r.interleaved,l===null?(t.next=t,iu(r)):(t.next=l.next,l.next=t),r.interleaved=t,ut(e,n)}function ol(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Qi(e,n)}}function Js(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?l=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?l=o=t:o=o.next=t}else l=o=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function zl(e,t,n,r){var l=e.updateQueue;pt=!1;var o=l.firstBaseUpdate,i=l.lastBaseUpdate,u=l.shared.pending;if(u!==null){l.shared.pending=null;var s=u,c=s.next;s.next=null,i===null?o=c:i.next=c,i=s;var m=e.alternate;m!==null&&(m=m.updateQueue,u=m.lastBaseUpdate,u!==i&&(u===null?m.firstBaseUpdate=c:u.next=c,m.lastBaseUpdate=s))}if(o!==null){var g=l.baseState;i=0,m=c=s=null,u=o;do{var p=u.lane,v=u.eventTime;if((r&p)===p){m!==null&&(m=m.next={eventTime:v,lane:0,tag:u.tag,payload:u.payload,callback:u.callback,next:null});e:{var x=e,w=u;switch(p=t,v=n,w.tag){case 1:if(x=w.payload,typeof x=="function"){g=x.call(v,g,p);break e}g=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=w.payload,p=typeof x=="function"?x.call(v,g,p):x,p==null)break e;g=H({},g,p);break e;case 2:pt=!0}}u.callback!==null&&u.lane!==0&&(e.flags|=64,p=l.effects,p===null?l.effects=[u]:p.push(u))}else v={eventTime:v,lane:p,tag:u.tag,payload:u.payload,callback:u.callback,next:null},m===null?(c=m=v,s=g):m=m.next=v,i|=p;if(u=u.next,u===null){if(u=l.shared.pending,u===null)break;p=u,u=p.next,p.next=null,l.lastBaseUpdate=p,l.shared.pending=null}}while(!0);if(m===null&&(s=g),l.baseState=s,l.firstBaseUpdate=c,l.lastBaseUpdate=m,t=l.shared.interleaved,t!==null){l=t;do i|=l.lane,l=l.next;while(l!==t)}else o===null&&(l.shared.lanes=0);Bt|=i,e.lanes=i,e.memoizedState=g}}function qs(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(y(191,l));l.call(r)}}}var kr={},Ge=Tt(kr),fr=Tt(kr),pr=Tt(kr);function Ot(e){if(e===kr)throw Error(y(174));return e}function su(e,t){switch($(pr,t),$(fr,e),$(Ge,kr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ti(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ti(t,e)}j(Ge),$(Ge,t)}function kn(){j(Ge),j(fr),j(pr)}function Nc(e){Ot(pr.current);var t=Ot(Ge.current),n=ti(t,e.type);t!==n&&($(fr,e),$(Ge,n))}function au(e){fr.current===e&&(j(Ge),j(fr))}var V=Tt(0);function Pl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var $o=[];function cu(){for(var e=0;e<$o.length;e++)$o[e]._workInProgressVersionPrimary=null;$o.length=0}var il=at.ReactCurrentDispatcher,Ao=at.ReactCurrentBatchConfig,Ut=0,W=null,Z=null,q=null,Tl=!1,Zn=!1,mr=0,Vp=0;function ie(){throw Error(y(321))}function du(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Be(e[n],t[n]))return!1;return!0}function fu(e,t,n,r,l,o){if(Ut=o,W=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,il.current=e===null||e.memoizedState===null?Yp:Kp,e=n(r,l),Zn){o=0;do{if(Zn=!1,mr=0,25<=o)throw Error(y(301));o+=1,q=Z=null,t.updateQueue=null,il.current=Xp,e=n(r,l)}while(Zn)}if(il.current=Rl,t=Z!==null&&Z.next!==null,Ut=0,q=Z=W=null,Tl=!1,t)throw Error(y(300));return e}function pu(){var e=mr!==0;return mr=0,e}function Ye(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return q===null?W.memoizedState=q=e:q=q.next=e,q}function Fe(){if(Z===null){var e=W.alternate;e=e!==null?e.memoizedState:null}else e=Z.next;var t=q===null?W.memoizedState:q.next;if(t!==null)q=t,Z=e;else{if(e===null)throw Error(y(310));Z=e,e={memoizedState:Z.memoizedState,baseState:Z.baseState,baseQueue:Z.baseQueue,queue:Z.queue,next:null},q===null?W.memoizedState=q=e:q=q.next=e}return q}function gr(e,t){return typeof t=="function"?t(e):t}function jo(e){var t=Fe(),n=t.queue;if(n===null)throw Error(y(311));n.lastRenderedReducer=e;var r=Z,l=r.baseQueue,o=n.pending;if(o!==null){if(l!==null){var i=l.next;l.next=o.next,o.next=i}r.baseQueue=l=o,n.pending=null}if(l!==null){o=l.next,r=r.baseState;var u=i=null,s=null,c=o;do{var m=c.lane;if((Ut&m)===m)s!==null&&(s=s.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var g={lane:m,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};s===null?(u=s=g,i=r):s=s.next=g,W.lanes|=m,Bt|=m}c=c.next}while(c!==null&&c!==o);s===null?i=r:s.next=u,Be(r,t.memoizedState)||(he=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do o=l.lane,W.lanes|=o,Bt|=o,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Uo(e){var t=Fe(),n=t.queue;if(n===null)throw Error(y(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,o=t.memoizedState;if(l!==null){n.pending=null;var i=l=l.next;do o=e(o,i.action),i=i.next;while(i!==l);Be(o,t.memoizedState)||(he=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function _c(){}function zc(e,t){var n=W,r=Fe(),l=t(),o=!Be(r.memoizedState,l);if(o&&(r.memoizedState=l,he=!0),r=r.queue,mu(Rc.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||q!==null&&q.memoizedState.tag&1){if(n.flags|=2048,hr(9,Tc.bind(null,n,r,l,t),void 0,null),ee===null)throw Error(y(349));Ut&30||Pc(n,t,l)}return l}function Pc(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=W.updateQueue,t===null?(t={lastEffect:null,stores:null},W.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Tc(e,t,n,r){t.value=n,t.getSnapshot=r,Lc(t)&&Dc(e)}function Rc(e,t,n){return n(function(){Lc(t)&&Dc(e)})}function Lc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Be(e,n)}catch{return!0}}function Dc(e){var t=ut(e,1);t!==null&&Ue(t,e,1,-1)}function ea(e){var t=Ye();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:gr,lastRenderedState:e},t.queue=e,e=e.dispatch=Qp.bind(null,W,e),[t.memoizedState,e]}function hr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=W.updateQueue,t===null?(t={lastEffect:null,stores:null},W.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Ic(){return Fe().memoizedState}function ul(e,t,n,r){var l=Ye();W.flags|=e,l.memoizedState=hr(1|t,n,void 0,r===void 0?null:r)}function Bl(e,t,n,r){var l=Fe();r=r===void 0?null:r;var o=void 0;if(Z!==null){var i=Z.memoizedState;if(o=i.destroy,r!==null&&du(r,i.deps)){l.memoizedState=hr(t,n,o,r);return}}W.flags|=e,l.memoizedState=hr(1|t,n,o,r)}function ta(e,t){return ul(8390656,8,e,t)}function mu(e,t){return Bl(2048,8,e,t)}function Fc(e,t){return Bl(4,2,e,t)}function Mc(e,t){return Bl(4,4,e,t)}function Oc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function bc(e,t,n){return n=n!=null?n.concat([e]):null,Bl(4,4,Oc.bind(null,t,e),n)}function gu(){}function $c(e,t){var n=Fe();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&du(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ac(e,t){var n=Fe();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&du(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function jc(e,t,n){return Ut&21?(Be(n,t)||(n=Ha(),W.lanes|=n,Bt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,he=!0),e.memoizedState=n)}function Wp(e,t){var n=M;M=n!==0&&4>n?n:4,e(!0);var r=Ao.transition;Ao.transition={};try{e(!1),t()}finally{M=n,Ao.transition=r}}function Uc(){return Fe().memoizedState}function Hp(e,t,n){var r=Ct(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Bc(e))Vc(t,n);else if(n=Ec(e,t,n,r),n!==null){var l=fe();Ue(n,e,r,l),Wc(n,t,r)}}function Qp(e,t,n){var r=Ct(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Bc(e))Vc(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,u=o(i,n);if(l.hasEagerState=!0,l.eagerState=u,Be(u,i)){var s=t.interleaved;s===null?(l.next=l,iu(t)):(l.next=s.next,s.next=l),t.interleaved=l;return}}catch{}finally{}n=Ec(e,t,l,r),n!==null&&(l=fe(),Ue(n,e,r,l),Wc(n,t,r))}}function Bc(e){var t=e.alternate;return e===W||t!==null&&t===W}function Vc(e,t){Zn=Tl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Wc(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Qi(e,n)}}var Rl={readContext:Ie,useCallback:ie,useContext:ie,useEffect:ie,useImperativeHandle:ie,useInsertionEffect:ie,useLayoutEffect:ie,useMemo:ie,useReducer:ie,useRef:ie,useState:ie,useDebugValue:ie,useDeferredValue:ie,useTransition:ie,useMutableSource:ie,useSyncExternalStore:ie,useId:ie,unstable_isNewReconciler:!1},Yp={readContext:Ie,useCallback:function(e,t){return Ye().memoizedState=[e,t===void 0?null:t],e},useContext:Ie,useEffect:ta,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,ul(4194308,4,Oc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ul(4194308,4,e,t)},useInsertionEffect:function(e,t){return ul(4,2,e,t)},useMemo:function(e,t){var n=Ye();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ye();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Hp.bind(null,W,e),[r.memoizedState,e]},useRef:function(e){var t=Ye();return e={current:e},t.memoizedState=e},useState:ea,useDebugValue:gu,useDeferredValue:function(e){return Ye().memoizedState=e},useTransition:function(){var e=ea(!1),t=e[0];return e=Wp.bind(null,e[1]),Ye().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=W,l=Ye();if(B){if(n===void 0)throw Error(y(407));n=n()}else{if(n=t(),ee===null)throw Error(y(349));Ut&30||Pc(r,t,n)}l.memoizedState=n;var o={value:n,getSnapshot:t};return l.queue=o,ta(Rc.bind(null,r,o,e),[e]),r.flags|=2048,hr(9,Tc.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=Ye(),t=ee.identifierPrefix;if(B){var n=rt,r=nt;n=(r&~(1<<32-je(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=mr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Vp++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Kp={readContext:Ie,useCallback:$c,useContext:Ie,useEffect:mu,useImperativeHandle:bc,useInsertionEffect:Fc,useLayoutEffect:Mc,useMemo:Ac,useReducer:jo,useRef:Ic,useState:function(){return jo(gr)},useDebugValue:gu,useDeferredValue:function(e){var t=Fe();return jc(t,Z.memoizedState,e)},useTransition:function(){var e=jo(gr)[0],t=Fe().memoizedState;return[e,t]},useMutableSource:_c,useSyncExternalStore:zc,useId:Uc,unstable_isNewReconciler:!1},Xp={readContext:Ie,useCallback:$c,useContext:Ie,useEffect:mu,useImperativeHandle:bc,useInsertionEffect:Fc,useLayoutEffect:Mc,useMemo:Ac,useReducer:Uo,useRef:Ic,useState:function(){return Uo(gr)},useDebugValue:gu,useDeferredValue:function(e){var t=Fe();return Z===null?t.memoizedState=e:jc(t,Z.memoizedState,e)},useTransition:function(){var e=Uo(gr)[0],t=Fe().memoizedState;return[e,t]},useMutableSource:_c,useSyncExternalStore:zc,useId:Uc,unstable_isNewReconciler:!1};function be(e,t){if(e&&e.defaultProps){t=H({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Si(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:H({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Vl={isMounted:function(e){return(e=e._reactInternals)?Ht(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=fe(),l=Ct(e),o=lt(r,l);o.payload=t,n!=null&&(o.callback=n),t=St(e,o,l),t!==null&&(Ue(t,e,l,r),ol(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=fe(),l=Ct(e),o=lt(r,l);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=St(e,o,l),t!==null&&(Ue(t,e,l,r),ol(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=fe(),r=Ct(e),l=lt(n,r);l.tag=2,t!=null&&(l.callback=t),t=St(e,l,r),t!==null&&(Ue(t,e,r,n),ol(t,e,r))}};function na(e,t,n,r,l,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!sr(n,r)||!sr(l,o):!0}function Hc(e,t,n){var r=!1,l=zt,o=t.contextType;return typeof o=="object"&&o!==null?o=Ie(o):(l=ve(t)?At:ae.current,r=t.contextTypes,o=(r=r!=null)?vn(e,l):zt),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Vl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=o),t}function ra(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Vl.enqueueReplaceState(t,t.state,null)}function Ei(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},uu(e);var o=t.contextType;typeof o=="object"&&o!==null?l.context=Ie(o):(o=ve(t)?At:ae.current,l.context=vn(e,o)),l.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Si(e,t,o,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&Vl.enqueueReplaceState(l,l.state,null),zl(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function Sn(e,t){try{var n="",r=t;do n+=Nf(r),r=r.return;while(r);var l=n}catch(o){l=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:l,digest:null}}function Bo(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ci(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Gp=typeof WeakMap=="function"?WeakMap:Map;function Qc(e,t,n){n=lt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Dl||(Dl=!0,Fi=r),Ci(e,t)},n}function Yc(e,t,n){n=lt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){Ci(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Ci(e,t),typeof r!="function"&&(Et===null?Et=new Set([this]):Et.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function la(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Gp;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=c0.bind(null,e,t,n),t.then(e,e))}function oa(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function ia(e,t,n,r,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=lt(-1,1),t.tag=2,St(n,t,1))),n.lanes|=1),e)}var Zp=at.ReactCurrentOwner,he=!1;function de(e,t,n,r){t.child=e===null?Sc(t,null,n,r):wn(t,e.child,n,r)}function ua(e,t,n,r,l){n=n.render;var o=t.ref;return gn(t,l),r=fu(e,t,n,r,o,l),n=pu(),e!==null&&!he?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,st(e,t,l)):(B&&n&&eu(t),t.flags|=1,de(e,t,r,l),t.child)}function sa(e,t,n,r,l){if(e===null){var o=n.type;return typeof o=="function"&&!Eu(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Kc(e,t,o,r,l)):(e=dl(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&l)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:sr,n(i,r)&&e.ref===t.ref)return st(e,t,l)}return t.flags|=1,e=Nt(o,r),e.ref=t.ref,e.return=t,t.child=e}function Kc(e,t,n,r,l){if(e!==null){var o=e.memoizedProps;if(sr(o,r)&&e.ref===t.ref)if(he=!1,t.pendingProps=r=o,(e.lanes&l)!==0)e.flags&131072&&(he=!0);else return t.lanes=e.lanes,st(e,t,l)}return Ni(e,t,n,r,l)}function Xc(e,t,n){var r=t.pendingProps,l=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},$(cn,ke),ke|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,$(cn,ke),ke|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,$(cn,ke),ke|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,$(cn,ke),ke|=r;return de(e,t,l,n),t.child}function Gc(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ni(e,t,n,r,l){var o=ve(n)?At:ae.current;return o=vn(t,o),gn(t,l),n=fu(e,t,n,r,o,l),r=pu(),e!==null&&!he?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,st(e,t,l)):(B&&r&&eu(t),t.flags|=1,de(e,t,n,l),t.child)}function aa(e,t,n,r,l){if(ve(n)){var o=!0;Sl(t)}else o=!1;if(gn(t,l),t.stateNode===null)sl(e,t),Hc(t,n,r),Ei(t,n,r,l),r=!0;else if(e===null){var i=t.stateNode,u=t.memoizedProps;i.props=u;var s=i.context,c=n.contextType;typeof c=="object"&&c!==null?c=Ie(c):(c=ve(n)?At:ae.current,c=vn(t,c));var m=n.getDerivedStateFromProps,g=typeof m=="function"||typeof i.getSnapshotBeforeUpdate=="function";g||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==r||s!==c)&&ra(t,i,r,c),pt=!1;var p=t.memoizedState;i.state=p,zl(t,r,i,l),s=t.memoizedState,u!==r||p!==s||ye.current||pt?(typeof m=="function"&&(Si(t,n,m,r),s=t.memoizedState),(u=pt||na(t,n,u,r,p,s,c))?(g||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),i.props=r,i.state=s,i.context=c,r=u):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,Cc(e,t),u=t.memoizedProps,c=t.type===t.elementType?u:be(t.type,u),i.props=c,g=t.pendingProps,p=i.context,s=n.contextType,typeof s=="object"&&s!==null?s=Ie(s):(s=ve(n)?At:ae.current,s=vn(t,s));var v=n.getDerivedStateFromProps;(m=typeof v=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==g||p!==s)&&ra(t,i,r,s),pt=!1,p=t.memoizedState,i.state=p,zl(t,r,i,l);var x=t.memoizedState;u!==g||p!==x||ye.current||pt?(typeof v=="function"&&(Si(t,n,v,r),x=t.memoizedState),(c=pt||na(t,n,c,r,p,x,s)||!1)?(m||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,x,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,x,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=x),i.props=r,i.state=x,i.context=s,r=c):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),r=!1)}return _i(e,t,n,r,o,l)}function _i(e,t,n,r,l,o){Gc(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return l&&Ks(t,n,!1),st(e,t,o);r=t.stateNode,Zp.current=t;var u=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=wn(t,e.child,null,o),t.child=wn(t,null,u,o)):de(e,t,u,o),t.memoizedState=r.state,l&&Ks(t,n,!0),t.child}function Zc(e){var t=e.stateNode;t.pendingContext?Ys(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ys(e,t.context,!1),su(e,t.containerInfo)}function ca(e,t,n,r,l){return xn(),nu(l),t.flags|=256,de(e,t,n,r),t.child}var zi={dehydrated:null,treeContext:null,retryLane:0};function Pi(e){return{baseLanes:e,cachePool:null,transitions:null}}function Jc(e,t,n){var r=t.pendingProps,l=V.current,o=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(l&2)!==0),u?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),$(V,l&1),e===null)return wi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(i=r.children,e=r.fallback,o?(r=t.mode,o=t.child,i={mode:"hidden",children:i},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=i):o=Ql(i,r,0,null),e=$t(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=Pi(n),t.memoizedState=zi,e):hu(t,i));if(l=e.memoizedState,l!==null&&(u=l.dehydrated,u!==null))return Jp(e,t,i,r,u,l,n);if(o){o=r.fallback,i=t.mode,l=e.child,u=l.sibling;var s={mode:"hidden",children:r.children};return!(i&1)&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=Nt(l,s),r.subtreeFlags=l.subtreeFlags&14680064),u!==null?o=Nt(u,o):(o=$t(o,i,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,i=e.child.memoizedState,i=i===null?Pi(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},o.memoizedState=i,o.childLanes=e.childLanes&~n,t.memoizedState=zi,r}return o=e.child,e=o.sibling,r=Nt(o,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function hu(e,t){return t=Ql({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function qr(e,t,n,r){return r!==null&&nu(r),wn(t,e.child,null,n),e=hu(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Jp(e,t,n,r,l,o,i){if(n)return t.flags&256?(t.flags&=-257,r=Bo(Error(y(422))),qr(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,l=t.mode,r=Ql({mode:"visible",children:r.children},l,0,null),o=$t(o,l,i,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&wn(t,e.child,null,i),t.child.memoizedState=Pi(i),t.memoizedState=zi,o);if(!(t.mode&1))return qr(e,t,i,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var u=r.dgst;return r=u,o=Error(y(419)),r=Bo(o,r,void 0),qr(e,t,i,r)}if(u=(i&e.childLanes)!==0,he||u){if(r=ee,r!==null){switch(i&-i){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(r.suspendedLanes|i)?0:l,l!==0&&l!==o.retryLane&&(o.retryLane=l,ut(e,l),Ue(r,e,l,-1))}return Su(),r=Bo(Error(y(421))),qr(e,t,i,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=d0.bind(null,e),l._reactRetry=t,null):(e=o.treeContext,Se=kt(l.nextSibling),Ee=t,B=!0,Ae=null,e!==null&&(Te[Re++]=nt,Te[Re++]=rt,Te[Re++]=jt,nt=e.id,rt=e.overflow,jt=t),t=hu(t,r.children),t.flags|=4096,t)}function da(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ki(e.return,t,n)}function Vo(e,t,n,r,l){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=l)}function qc(e,t,n){var r=t.pendingProps,l=r.revealOrder,o=r.tail;if(de(e,t,r.children,n),r=V.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&da(e,n,t);else if(e.tag===19)da(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if($(V,r),!(t.mode&1))t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Pl(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Vo(t,!1,l,n,o);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Pl(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Vo(t,!0,n,null,o);break;case"together":Vo(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function sl(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function st(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Bt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(y(153));if(t.child!==null){for(e=t.child,n=Nt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Nt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function qp(e,t,n){switch(t.tag){case 3:Zc(t),xn();break;case 5:Nc(t);break;case 1:ve(t.type)&&Sl(t);break;case 4:su(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;$(Nl,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?($(V,V.current&1),t.flags|=128,null):n&t.child.childLanes?Jc(e,t,n):($(V,V.current&1),e=st(e,t,n),e!==null?e.sibling:null);$(V,V.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return qc(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),$(V,V.current),r)break;return null;case 22:case 23:return t.lanes=0,Xc(e,t,n)}return st(e,t,n)}var ed,Ti,td,nd;ed=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ti=function(){};td=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,Ot(Ge.current);var o=null;switch(n){case"input":l=Zo(e,l),r=Zo(e,r),o=[];break;case"select":l=H({},l,{value:void 0}),r=H({},r,{value:void 0}),o=[];break;case"textarea":l=ei(e,l),r=ei(e,r),o=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=wl)}ni(n,r);var i;n=null;for(c in l)if(!r.hasOwnProperty(c)&&l.hasOwnProperty(c)&&l[c]!=null)if(c==="style"){var u=l[c];for(i in u)u.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(tr.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));for(c in r){var s=r[c];if(u=l?.[c],r.hasOwnProperty(c)&&s!==u&&(s!=null||u!=null))if(c==="style")if(u){for(i in u)!u.hasOwnProperty(i)||s&&s.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in s)s.hasOwnProperty(i)&&u[i]!==s[i]&&(n||(n={}),n[i]=s[i])}else n||(o||(o=[]),o.push(c,n)),n=s;else c==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,u=u?u.__html:void 0,s!=null&&u!==s&&(o=o||[]).push(c,s)):c==="children"?typeof s!="string"&&typeof s!="number"||(o=o||[]).push(c,""+s):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(tr.hasOwnProperty(c)?(s!=null&&c==="onScroll"&&A("scroll",e),o||u===s||(o=[])):(o=o||[]).push(c,s))}n&&(o=o||[]).push("style",n);var c=o;(t.updateQueue=c)&&(t.flags|=4)}};nd=function(e,t,n,r){n!==r&&(t.flags|=4)};function An(e,t){if(!B)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function e0(e,t,n){var r=t.pendingProps;switch(tu(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ue(t),null;case 1:return ve(t.type)&&kl(),ue(t),null;case 3:return r=t.stateNode,kn(),j(ye),j(ae),cu(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Zr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ae!==null&&(bi(Ae),Ae=null))),Ti(e,t),ue(t),null;case 5:au(t);var l=Ot(pr.current);if(n=t.type,e!==null&&t.stateNode!=null)td(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(y(166));return ue(t),null}if(e=Ot(Ge.current),Zr(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[Ke]=t,r[dr]=o,e=(t.mode&1)!==0,n){case"dialog":A("cancel",r),A("close",r);break;case"iframe":case"object":case"embed":A("load",r);break;case"video":case"audio":for(l=0;l<Hn.length;l++)A(Hn[l],r);break;case"source":A("error",r);break;case"img":case"image":case"link":A("error",r),A("load",r);break;case"details":A("toggle",r);break;case"input":xs(r,o),A("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},A("invalid",r);break;case"textarea":ks(r,o),A("invalid",r)}ni(n,o),l=null;for(var i in o)if(o.hasOwnProperty(i)){var u=o[i];i==="children"?typeof u=="string"?r.textContent!==u&&(o.suppressHydrationWarning!==!0&&Gr(r.textContent,u,e),l=["children",u]):typeof u=="number"&&r.textContent!==""+u&&(o.suppressHydrationWarning!==!0&&Gr(r.textContent,u,e),l=["children",""+u]):tr.hasOwnProperty(i)&&u!=null&&i==="onScroll"&&A("scroll",r)}switch(n){case"input":$r(r),ws(r,o,!0);break;case"textarea":$r(r),Ss(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=wl)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ra(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Ke]=t,e[dr]=r,ed(e,t,!1,!1),t.stateNode=e;e:{switch(i=ri(n,r),n){case"dialog":A("cancel",e),A("close",e),l=r;break;case"iframe":case"object":case"embed":A("load",e),l=r;break;case"video":case"audio":for(l=0;l<Hn.length;l++)A(Hn[l],e);l=r;break;case"source":A("error",e),l=r;break;case"img":case"image":case"link":A("error",e),A("load",e),l=r;break;case"details":A("toggle",e),l=r;break;case"input":xs(e,r),l=Zo(e,r),A("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=H({},r,{value:void 0}),A("invalid",e);break;case"textarea":ks(e,r),l=ei(e,r),A("invalid",e);break;default:l=r}ni(n,l),u=l;for(o in u)if(u.hasOwnProperty(o)){var s=u[o];o==="style"?Ia(e,s):o==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&La(e,s)):o==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&nr(e,s):typeof s=="number"&&nr(e,""+s):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(tr.hasOwnProperty(o)?s!=null&&o==="onScroll"&&A("scroll",e):s!=null&&ji(e,o,s,i))}switch(n){case"input":$r(e),ws(e,r,!1);break;case"textarea":$r(e),Ss(e);break;case"option":r.value!=null&&e.setAttribute("value",""+_t(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?dn(e,!!r.multiple,o,!1):r.defaultValue!=null&&dn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=wl)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ue(t),null;case 6:if(e&&t.stateNode!=null)nd(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(y(166));if(n=Ot(pr.current),Ot(Ge.current),Zr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ke]=t,(o=r.nodeValue!==n)&&(e=Ee,e!==null))switch(e.tag){case 3:Gr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Gr(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ke]=t,t.stateNode=r}return ue(t),null;case 13:if(j(V),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(B&&Se!==null&&t.mode&1&&!(t.flags&128))wc(),xn(),t.flags|=98560,o=!1;else if(o=Zr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(y(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(y(317));o[Ke]=t}else xn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ue(t),o=!1}else Ae!==null&&(bi(Ae),Ae=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||V.current&1?J===0&&(J=3):Su())),t.updateQueue!==null&&(t.flags|=4),ue(t),null);case 4:return kn(),Ti(e,t),e===null&&ar(t.stateNode.containerInfo),ue(t),null;case 10:return ou(t.type._context),ue(t),null;case 17:return ve(t.type)&&kl(),ue(t),null;case 19:if(j(V),o=t.memoizedState,o===null)return ue(t),null;if(r=(t.flags&128)!==0,i=o.rendering,i===null)if(r)An(o,!1);else{if(J!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(i=Pl(e),i!==null){for(t.flags|=128,An(o,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,i=o.alternate,i===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,o.type=i.type,e=i.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return $(V,V.current&1|2),t.child}e=e.sibling}o.tail!==null&&K()>En&&(t.flags|=128,r=!0,An(o,!1),t.lanes=4194304)}else{if(!r)if(e=Pl(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),An(o,!0),o.tail===null&&o.tailMode==="hidden"&&!i.alternate&&!B)return ue(t),null}else 2*K()-o.renderingStartTime>En&&n!==1073741824&&(t.flags|=128,r=!0,An(o,!1),t.lanes=4194304);o.isBackwards?(i.sibling=t.child,t.child=i):(n=o.last,n!==null?n.sibling=i:t.child=i,o.last=i)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=K(),t.sibling=null,n=V.current,$(V,r?n&1|2:n&1),t):(ue(t),null);case 22:case 23:return ku(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?ke&1073741824&&(ue(t),t.subtreeFlags&6&&(t.flags|=8192)):ue(t),null;case 24:return null;case 25:return null}throw Error(y(156,t.tag))}function t0(e,t){switch(tu(t),t.tag){case 1:return ve(t.type)&&kl(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return kn(),j(ye),j(ae),cu(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return au(t),null;case 13:if(j(V),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(y(340));xn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return j(V),null;case 4:return kn(),null;case 10:return ou(t.type._context),null;case 22:case 23:return ku(),null;case 24:return null;default:return null}}var el=!1,se=!1,n0=typeof WeakSet=="function"?WeakSet:Set,S=null;function an(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Q(e,t,r)}else n.current=null}function Ri(e,t,n){try{n()}catch(r){Q(e,t,r)}}var fa=!1;function r0(e,t){if(pi=yl,e=uc(),qi(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var i=0,u=-1,s=-1,c=0,m=0,g=e,p=null;t:for(;;){for(var v;g!==n||l!==0&&g.nodeType!==3||(u=i+l),g!==o||r!==0&&g.nodeType!==3||(s=i+r),g.nodeType===3&&(i+=g.nodeValue.length),(v=g.firstChild)!==null;)p=g,g=v;for(;;){if(g===e)break t;if(p===n&&++c===l&&(u=i),p===o&&++m===r&&(s=i),(v=g.nextSibling)!==null)break;g=p,p=g.parentNode}g=v}n=u===-1||s===-1?null:{start:u,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(mi={focusedElem:e,selectionRange:n},yl=!1,S=t;S!==null;)if(t=S,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,S=e;else for(;S!==null;){t=S;try{var x=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var w=x.memoizedProps,O=x.memoizedState,d=t.stateNode,a=d.getSnapshotBeforeUpdate(t.elementType===t.type?w:be(t.type,w),O);d.__reactInternalSnapshotBeforeUpdate=a}break;case 3:var f=t.stateNode.containerInfo;f.nodeType===1?f.textContent="":f.nodeType===9&&f.documentElement&&f.removeChild(f.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(y(163))}}catch(h){Q(t,t.return,h)}if(e=t.sibling,e!==null){e.return=t.return,S=e;break}S=t.return}return x=fa,fa=!1,x}function Jn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var o=l.destroy;l.destroy=void 0,o!==void 0&&Ri(t,n,o)}l=l.next}while(l!==r)}}function Wl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Li(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function rd(e){var t=e.alternate;t!==null&&(e.alternate=null,rd(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ke],delete t[dr],delete t[yi],delete t[Ap],delete t[jp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ld(e){return e.tag===5||e.tag===3||e.tag===4}function pa(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ld(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Di(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=wl));else if(r!==4&&(e=e.child,e!==null))for(Di(e,t,n),e=e.sibling;e!==null;)Di(e,t,n),e=e.sibling}function Ii(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ii(e,t,n),e=e.sibling;e!==null;)Ii(e,t,n),e=e.sibling}var te=null,$e=!1;function dt(e,t,n){for(n=n.child;n!==null;)od(e,t,n),n=n.sibling}function od(e,t,n){if(Xe&&typeof Xe.onCommitFiberUnmount=="function")try{Xe.onCommitFiberUnmount(Ol,n)}catch{}switch(n.tag){case 5:se||an(n,t);case 6:var r=te,l=$e;te=null,dt(e,t,n),te=r,$e=l,te!==null&&($e?(e=te,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):te.removeChild(n.stateNode));break;case 18:te!==null&&($e?(e=te,n=n.stateNode,e.nodeType===8?Oo(e.parentNode,n):e.nodeType===1&&Oo(e,n),ir(e)):Oo(te,n.stateNode));break;case 4:r=te,l=$e,te=n.stateNode.containerInfo,$e=!0,dt(e,t,n),te=r,$e=l;break;case 0:case 11:case 14:case 15:if(!se&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var o=l,i=o.destroy;o=o.tag,i!==void 0&&(o&2||o&4)&&Ri(n,t,i),l=l.next}while(l!==r)}dt(e,t,n);break;case 1:if(!se&&(an(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(u){Q(n,t,u)}dt(e,t,n);break;case 21:dt(e,t,n);break;case 22:n.mode&1?(se=(r=se)||n.memoizedState!==null,dt(e,t,n),se=r):dt(e,t,n);break;default:dt(e,t,n)}}function ma(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new n0),t.forEach(function(r){var l=f0.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function Oe(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var o=e,i=t,u=i;e:for(;u!==null;){switch(u.tag){case 5:te=u.stateNode,$e=!1;break e;case 3:te=u.stateNode.containerInfo,$e=!0;break e;case 4:te=u.stateNode.containerInfo,$e=!0;break e}u=u.return}if(te===null)throw Error(y(160));od(o,i,l),te=null,$e=!1;var s=l.alternate;s!==null&&(s.return=null),l.return=null}catch(c){Q(l,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)id(t,e),t=t.sibling}function id(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Oe(t,e),Qe(e),r&4){try{Jn(3,e,e.return),Wl(3,e)}catch(w){Q(e,e.return,w)}try{Jn(5,e,e.return)}catch(w){Q(e,e.return,w)}}break;case 1:Oe(t,e),Qe(e),r&512&&n!==null&&an(n,n.return);break;case 5:if(Oe(t,e),Qe(e),r&512&&n!==null&&an(n,n.return),e.flags&32){var l=e.stateNode;try{nr(l,"")}catch(w){Q(e,e.return,w)}}if(r&4&&(l=e.stateNode,l!=null)){var o=e.memoizedProps,i=n!==null?n.memoizedProps:o,u=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{u==="input"&&o.type==="radio"&&o.name!=null&&Pa(l,o),ri(u,i);var c=ri(u,o);for(i=0;i<s.length;i+=2){var m=s[i],g=s[i+1];m==="style"?Ia(l,g):m==="dangerouslySetInnerHTML"?La(l,g):m==="children"?nr(l,g):ji(l,m,g,c)}switch(u){case"input":Jo(l,o);break;case"textarea":Ta(l,o);break;case"select":var p=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!o.multiple;var v=o.value;v!=null?dn(l,!!o.multiple,v,!1):p!==!!o.multiple&&(o.defaultValue!=null?dn(l,!!o.multiple,o.defaultValue,!0):dn(l,!!o.multiple,o.multiple?[]:"",!1))}l[dr]=o}catch(w){Q(e,e.return,w)}}break;case 6:if(Oe(t,e),Qe(e),r&4){if(e.stateNode===null)throw Error(y(162));l=e.stateNode,o=e.memoizedProps;try{l.nodeValue=o}catch(w){Q(e,e.return,w)}}break;case 3:if(Oe(t,e),Qe(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{ir(t.containerInfo)}catch(w){Q(e,e.return,w)}break;case 4:Oe(t,e),Qe(e);break;case 13:Oe(t,e),Qe(e),l=e.child,l.flags&8192&&(o=l.memoizedState!==null,l.stateNode.isHidden=o,!o||l.alternate!==null&&l.alternate.memoizedState!==null||(xu=K())),r&4&&ma(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(se=(c=se)||m,Oe(t,e),se=c):Oe(t,e),Qe(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!m&&e.mode&1)for(S=e,m=e.child;m!==null;){for(g=S=m;S!==null;){switch(p=S,v=p.child,p.tag){case 0:case 11:case 14:case 15:Jn(4,p,p.return);break;case 1:an(p,p.return);var x=p.stateNode;if(typeof x.componentWillUnmount=="function"){r=p,n=p.return;try{t=r,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(w){Q(r,n,w)}}break;case 5:an(p,p.return);break;case 22:if(p.memoizedState!==null){ha(g);continue}}v!==null?(v.return=p,S=v):ha(g)}m=m.sibling}e:for(m=null,g=e;;){if(g.tag===5){if(m===null){m=g;try{l=g.stateNode,c?(o=l.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(u=g.stateNode,s=g.memoizedProps.style,i=s!=null&&s.hasOwnProperty("display")?s.display:null,u.style.display=Da("display",i))}catch(w){Q(e,e.return,w)}}}else if(g.tag===6){if(m===null)try{g.stateNode.nodeValue=c?"":g.memoizedProps}catch(w){Q(e,e.return,w)}}else if((g.tag!==22&&g.tag!==23||g.memoizedState===null||g===e)&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break e;for(;g.sibling===null;){if(g.return===null||g.return===e)break e;m===g&&(m=null),g=g.return}m===g&&(m=null),g.sibling.return=g.return,g=g.sibling}}break;case 19:Oe(t,e),Qe(e),r&4&&ma(e);break;case 21:break;default:Oe(t,e),Qe(e)}}function Qe(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(ld(n)){var r=n;break e}n=n.return}throw Error(y(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(nr(l,""),r.flags&=-33);var o=pa(e);Ii(e,o,l);break;case 3:case 4:var i=r.stateNode.containerInfo,u=pa(e);Di(e,u,i);break;default:throw Error(y(161))}}catch(s){Q(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function l0(e,t,n){S=e,ud(e,t,n)}function ud(e,t,n){for(var r=(e.mode&1)!==0;S!==null;){var l=S,o=l.child;if(l.tag===22&&r){var i=l.memoizedState!==null||el;if(!i){var u=l.alternate,s=u!==null&&u.memoizedState!==null||se;u=el;var c=se;if(el=i,(se=s)&&!c)for(S=l;S!==null;)i=S,s=i.child,i.tag===22&&i.memoizedState!==null?ya(l):s!==null?(s.return=i,S=s):ya(l);for(;o!==null;)S=o,ud(o,t,n),o=o.sibling;S=l,el=u,se=c}ga(e,t,n)}else l.subtreeFlags&8772&&o!==null?(o.return=l,S=o):ga(e,t,n)}}function ga(e){for(;S!==null;){var t=S;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:se||Wl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!se)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:be(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&qs(t,o,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}qs(t,i,n)}break;case 5:var u=t.stateNode;if(n===null&&t.flags&4){n=u;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var m=c.memoizedState;if(m!==null){var g=m.dehydrated;g!==null&&ir(g)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(y(163))}se||t.flags&512&&Li(t)}catch(p){Q(t,t.return,p)}}if(t===e){S=null;break}if(n=t.sibling,n!==null){n.return=t.return,S=n;break}S=t.return}}function ha(e){for(;S!==null;){var t=S;if(t===e){S=null;break}var n=t.sibling;if(n!==null){n.return=t.return,S=n;break}S=t.return}}function ya(e){for(;S!==null;){var t=S;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Wl(4,t)}catch(s){Q(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(s){Q(t,l,s)}}var o=t.return;try{Li(t)}catch(s){Q(t,o,s)}break;case 5:var i=t.return;try{Li(t)}catch(s){Q(t,i,s)}}}catch(s){Q(t,t.return,s)}if(t===e){S=null;break}var u=t.sibling;if(u!==null){u.return=t.return,S=u;break}S=t.return}}var o0=Math.ceil,Ll=at.ReactCurrentDispatcher,yu=at.ReactCurrentOwner,De=at.ReactCurrentBatchConfig,I=0,ee=null,G=null,ne=0,ke=0,cn=Tt(0),J=0,yr=null,Bt=0,Hl=0,vu=0,qn=null,ge=null,xu=0,En=1/0,et=null,Dl=!1,Fi=null,Et=null,tl=!1,yt=null,Il=0,er=0,Mi=null,al=-1,cl=0;function fe(){return I&6?K():al!==-1?al:al=K()}function Ct(e){return e.mode&1?I&2&&ne!==0?ne&-ne:Bp.transition!==null?(cl===0&&(cl=Ha()),cl):(e=M,e!==0||(e=window.event,e=e===void 0?16:Ja(e.type)),e):1}function Ue(e,t,n,r){if(50<er)throw er=0,Mi=null,Error(y(185));vr(e,n,r),(!(I&2)||e!==ee)&&(e===ee&&(!(I&2)&&(Hl|=n),J===4&&gt(e,ne)),xe(e,r),n===1&&I===0&&!(t.mode&1)&&(En=K()+500,Ul&&Rt()))}function xe(e,t){var n=e.callbackNode;Wf(e,t);var r=hl(e,e===ee?ne:0);if(r===0)n!==null&&Ns(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Ns(n),t===1)e.tag===0?Up(va.bind(null,e)):yc(va.bind(null,e)),bp(function(){!(I&6)&&Rt()}),n=null;else{switch(Qa(r)){case 1:n=Hi;break;case 4:n=Va;break;case 16:n=gl;break;case 536870912:n=Wa;break;default:n=gl}n=gd(n,sd.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function sd(e,t){if(al=-1,cl=0,I&6)throw Error(y(327));var n=e.callbackNode;if(hn()&&e.callbackNode!==n)return null;var r=hl(e,e===ee?ne:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=Fl(e,r);else{t=r;var l=I;I|=2;var o=cd();(ee!==e||ne!==t)&&(et=null,En=K()+500,bt(e,t));do try{s0();break}catch(u){ad(e,u)}while(!0);lu(),Ll.current=o,I=l,G!==null?t=0:(ee=null,ne=0,t=J)}if(t!==0){if(t===2&&(l=si(e),l!==0&&(r=l,t=Oi(e,l))),t===1)throw n=yr,bt(e,0),gt(e,r),xe(e,K()),n;if(t===6)gt(e,r);else{if(l=e.current.alternate,!(r&30)&&!i0(l)&&(t=Fl(e,r),t===2&&(o=si(e),o!==0&&(r=o,t=Oi(e,o))),t===1))throw n=yr,bt(e,0),gt(e,r),xe(e,K()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(y(345));case 2:It(e,ge,et);break;case 3:if(gt(e,r),(r&130023424)===r&&(t=xu+500-K(),10<t)){if(hl(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){fe(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=hi(It.bind(null,e,ge,et),t);break}It(e,ge,et);break;case 4:if(gt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var i=31-je(r);o=1<<i,i=t[i],i>l&&(l=i),r&=~o}if(r=l,r=K()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*o0(r/1960))-r,10<r){e.timeoutHandle=hi(It.bind(null,e,ge,et),r);break}It(e,ge,et);break;case 5:It(e,ge,et);break;default:throw Error(y(329))}}}return xe(e,K()),e.callbackNode===n?sd.bind(null,e):null}function Oi(e,t){var n=qn;return e.current.memoizedState.isDehydrated&&(bt(e,t).flags|=256),e=Fl(e,t),e!==2&&(t=ge,ge=n,t!==null&&bi(t)),e}function bi(e){ge===null?ge=e:ge.push.apply(ge,e)}function i0(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],o=l.getSnapshot;l=l.value;try{if(!Be(o(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function gt(e,t){for(t&=~vu,t&=~Hl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-je(t),r=1<<n;e[n]=-1,t&=~r}}function va(e){if(I&6)throw Error(y(327));hn();var t=hl(e,0);if(!(t&1))return xe(e,K()),null;var n=Fl(e,t);if(e.tag!==0&&n===2){var r=si(e);r!==0&&(t=r,n=Oi(e,r))}if(n===1)throw n=yr,bt(e,0),gt(e,t),xe(e,K()),n;if(n===6)throw Error(y(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,It(e,ge,et),xe(e,K()),null}function wu(e,t){var n=I;I|=1;try{return e(t)}finally{I=n,I===0&&(En=K()+500,Ul&&Rt())}}function Vt(e){yt!==null&&yt.tag===0&&!(I&6)&&hn();var t=I;I|=1;var n=De.transition,r=M;try{if(De.transition=null,M=1,e)return e()}finally{M=r,De.transition=n,I=t,!(I&6)&&Rt()}}function ku(){ke=cn.current,j(cn)}function bt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Op(n)),G!==null)for(n=G.return;n!==null;){var r=n;switch(tu(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&kl();break;case 3:kn(),j(ye),j(ae),cu();break;case 5:au(r);break;case 4:kn();break;case 13:j(V);break;case 19:j(V);break;case 10:ou(r.type._context);break;case 22:case 23:ku()}n=n.return}if(ee=e,G=e=Nt(e.current,null),ne=ke=t,J=0,yr=null,vu=Hl=Bt=0,ge=qn=null,Mt!==null){for(t=0;t<Mt.length;t++)if(n=Mt[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,o=n.pending;if(o!==null){var i=o.next;o.next=l,r.next=i}n.pending=r}Mt=null}return e}function ad(e,t){do{var n=G;try{if(lu(),il.current=Rl,Tl){for(var r=W.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}Tl=!1}if(Ut=0,q=Z=W=null,Zn=!1,mr=0,yu.current=null,n===null||n.return===null){J=1,yr=t,G=null;break}e:{var o=e,i=n.return,u=n,s=t;if(t=ne,u.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=s,m=u,g=m.tag;if(!(m.mode&1)&&(g===0||g===11||g===15)){var p=m.alternate;p?(m.updateQueue=p.updateQueue,m.memoizedState=p.memoizedState,m.lanes=p.lanes):(m.updateQueue=null,m.memoizedState=null)}var v=oa(i);if(v!==null){v.flags&=-257,ia(v,i,u,o,t),v.mode&1&&la(o,c,t),t=v,s=c;var x=t.updateQueue;if(x===null){var w=new Set;w.add(s),t.updateQueue=w}else x.add(s);break e}else{if(!(t&1)){la(o,c,t),Su();break e}s=Error(y(426))}}else if(B&&u.mode&1){var O=oa(i);if(O!==null){!(O.flags&65536)&&(O.flags|=256),ia(O,i,u,o,t),nu(Sn(s,u));break e}}o=s=Sn(s,u),J!==4&&(J=2),qn===null?qn=[o]:qn.push(o),o=i;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var d=Qc(o,s,t);Js(o,d);break e;case 1:u=s;var a=o.type,f=o.stateNode;if(!(o.flags&128)&&(typeof a.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Et===null||!Et.has(f)))){o.flags|=65536,t&=-t,o.lanes|=t;var h=Yc(o,u,t);Js(o,h);break e}}o=o.return}while(o!==null)}fd(n)}catch(k){t=k,G===n&&n!==null&&(G=n=n.return);continue}break}while(!0)}function cd(){var e=Ll.current;return Ll.current=Rl,e===null?Rl:e}function Su(){(J===0||J===3||J===2)&&(J=4),ee===null||!(Bt&268435455)&&!(Hl&268435455)||gt(ee,ne)}function Fl(e,t){var n=I;I|=2;var r=cd();(ee!==e||ne!==t)&&(et=null,bt(e,t));do try{u0();break}catch(l){ad(e,l)}while(!0);if(lu(),I=n,Ll.current=r,G!==null)throw Error(y(261));return ee=null,ne=0,J}function u0(){for(;G!==null;)dd(G)}function s0(){for(;G!==null&&!Mf();)dd(G)}function dd(e){var t=md(e.alternate,e,ke);e.memoizedProps=e.pendingProps,t===null?fd(e):G=t,yu.current=null}function fd(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=t0(n,t),n!==null){n.flags&=32767,G=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{J=6,G=null;return}}else if(n=e0(n,t,ke),n!==null){G=n;return}if(t=t.sibling,t!==null){G=t;return}G=t=e}while(t!==null);J===0&&(J=5)}function It(e,t,n){var r=M,l=De.transition;try{De.transition=null,M=1,a0(e,t,n,r)}finally{De.transition=l,M=r}return null}function a0(e,t,n,r){do hn();while(yt!==null);if(I&6)throw Error(y(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(y(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(Hf(e,o),e===ee&&(G=ee=null,ne=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||tl||(tl=!0,gd(gl,function(){return hn(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=De.transition,De.transition=null;var i=M;M=1;var u=I;I|=4,yu.current=null,r0(e,n),id(n,e),Lp(mi),yl=!!pi,mi=pi=null,e.current=n,l0(n,e,l),Of(),I=u,M=i,De.transition=o}else e.current=n;if(tl&&(tl=!1,yt=e,Il=l),o=e.pendingLanes,o===0&&(Et=null),Af(n.stateNode,r),xe(e,K()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(Dl)throw Dl=!1,e=Fi,Fi=null,e;return Il&1&&e.tag!==0&&hn(),o=e.pendingLanes,o&1?e===Mi?er++:(er=0,Mi=e):er=0,Rt(),null}function hn(){if(yt!==null){var e=Qa(Il),t=De.transition,n=M;try{if(De.transition=null,M=16>e?16:e,yt===null)var r=!1;else{if(e=yt,yt=null,Il=0,I&6)throw Error(y(331));var l=I;for(I|=4,S=e.current;S!==null;){var o=S,i=o.child;if(S.flags&16){var u=o.deletions;if(u!==null){for(var s=0;s<u.length;s++){var c=u[s];for(S=c;S!==null;){var m=S;switch(m.tag){case 0:case 11:case 15:Jn(8,m,o)}var g=m.child;if(g!==null)g.return=m,S=g;else for(;S!==null;){m=S;var p=m.sibling,v=m.return;if(rd(m),m===c){S=null;break}if(p!==null){p.return=v,S=p;break}S=v}}}var x=o.alternate;if(x!==null){var w=x.child;if(w!==null){x.child=null;do{var O=w.sibling;w.sibling=null,w=O}while(w!==null)}}S=o}}if(o.subtreeFlags&2064&&i!==null)i.return=o,S=i;else e:for(;S!==null;){if(o=S,o.flags&2048)switch(o.tag){case 0:case 11:case 15:Jn(9,o,o.return)}var d=o.sibling;if(d!==null){d.return=o.return,S=d;break e}S=o.return}}var a=e.current;for(S=a;S!==null;){i=S;var f=i.child;if(i.subtreeFlags&2064&&f!==null)f.return=i,S=f;else e:for(i=a;S!==null;){if(u=S,u.flags&2048)try{switch(u.tag){case 0:case 11:case 15:Wl(9,u)}}catch(k){Q(u,u.return,k)}if(u===i){S=null;break e}var h=u.sibling;if(h!==null){h.return=u.return,S=h;break e}S=u.return}}if(I=l,Rt(),Xe&&typeof Xe.onPostCommitFiberRoot=="function")try{Xe.onPostCommitFiberRoot(Ol,e)}catch{}r=!0}return r}finally{M=n,De.transition=t}}return!1}function xa(e,t,n){t=Sn(n,t),t=Qc(e,t,1),e=St(e,t,1),t=fe(),e!==null&&(vr(e,1,t),xe(e,t))}function Q(e,t,n){if(e.tag===3)xa(e,e,n);else for(;t!==null;){if(t.tag===3){xa(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Et===null||!Et.has(r))){e=Sn(n,e),e=Yc(t,e,1),t=St(t,e,1),e=fe(),t!==null&&(vr(t,1,e),xe(t,e));break}}t=t.return}}function c0(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=fe(),e.pingedLanes|=e.suspendedLanes&n,ee===e&&(ne&n)===n&&(J===4||J===3&&(ne&130023424)===ne&&500>K()-xu?bt(e,0):vu|=n),xe(e,t)}function pd(e,t){t===0&&(e.mode&1?(t=Ur,Ur<<=1,!(Ur&130023424)&&(Ur=4194304)):t=1);var n=fe();e=ut(e,t),e!==null&&(vr(e,t,n),xe(e,n))}function d0(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),pd(e,n)}function f0(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(y(314))}r!==null&&r.delete(t),pd(e,n)}var md;md=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||ye.current)he=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return he=!1,qp(e,t,n);he=!!(e.flags&131072)}else he=!1,B&&t.flags&1048576&&vc(t,Cl,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;sl(e,t),e=t.pendingProps;var l=vn(t,ae.current);gn(t,n),l=fu(null,t,r,e,l,n);var o=pu();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ve(r)?(o=!0,Sl(t)):o=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,uu(t),l.updater=Vl,t.stateNode=l,l._reactInternals=t,Ei(t,r,e,n),t=_i(null,t,r,!0,o,n)):(t.tag=0,B&&o&&eu(t),de(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(sl(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=m0(r),e=be(r,e),l){case 0:t=Ni(null,t,r,e,n);break e;case 1:t=aa(null,t,r,e,n);break e;case 11:t=ua(null,t,r,e,n);break e;case 14:t=sa(null,t,r,be(r.type,e),n);break e}throw Error(y(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:be(r,l),Ni(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:be(r,l),aa(e,t,r,l,n);case 3:e:{if(Zc(t),e===null)throw Error(y(387));r=t.pendingProps,o=t.memoizedState,l=o.element,Cc(e,t),zl(t,r,null,n);var i=t.memoizedState;if(r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){l=Sn(Error(y(423)),t),t=ca(e,t,r,n,l);break e}else if(r!==l){l=Sn(Error(y(424)),t),t=ca(e,t,r,n,l);break e}else for(Se=kt(t.stateNode.containerInfo.firstChild),Ee=t,B=!0,Ae=null,n=Sc(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(xn(),r===l){t=st(e,t,n);break e}de(e,t,r,n)}t=t.child}return t;case 5:return Nc(t),e===null&&wi(t),r=t.type,l=t.pendingProps,o=e!==null?e.memoizedProps:null,i=l.children,gi(r,l)?i=null:o!==null&&gi(r,o)&&(t.flags|=32),Gc(e,t),de(e,t,i,n),t.child;case 6:return e===null&&wi(t),null;case 13:return Jc(e,t,n);case 4:return su(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=wn(t,null,r,n):de(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:be(r,l),ua(e,t,r,l,n);case 7:return de(e,t,t.pendingProps,n),t.child;case 8:return de(e,t,t.pendingProps.children,n),t.child;case 12:return de(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,o=t.memoizedProps,i=l.value,$(Nl,r._currentValue),r._currentValue=i,o!==null)if(Be(o.value,i)){if(o.children===l.children&&!ye.current){t=st(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var u=o.dependencies;if(u!==null){i=o.child;for(var s=u.firstContext;s!==null;){if(s.context===r){if(o.tag===1){s=lt(-1,n&-n),s.tag=2;var c=o.updateQueue;if(c!==null){c=c.shared;var m=c.pending;m===null?s.next=s:(s.next=m.next,m.next=s),c.pending=s}}o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),ki(o.return,n,t),u.lanes|=n;break}s=s.next}}else if(o.tag===10)i=o.type===t.type?null:o.child;else if(o.tag===18){if(i=o.return,i===null)throw Error(y(341));i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),ki(i,n,t),i=o.sibling}else i=o.child;if(i!==null)i.return=o;else for(i=o;i!==null;){if(i===t){i=null;break}if(o=i.sibling,o!==null){o.return=i.return,i=o;break}i=i.return}o=i}de(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,gn(t,n),l=Ie(l),r=r(l),t.flags|=1,de(e,t,r,n),t.child;case 14:return r=t.type,l=be(r,t.pendingProps),l=be(r.type,l),sa(e,t,r,l,n);case 15:return Kc(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:be(r,l),sl(e,t),t.tag=1,ve(r)?(e=!0,Sl(t)):e=!1,gn(t,n),Hc(t,r,l),Ei(t,r,l,n),_i(null,t,r,!0,e,n);case 19:return qc(e,t,n);case 22:return Xc(e,t,n)}throw Error(y(156,t.tag))};function gd(e,t){return Ba(e,t)}function p0(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Le(e,t,n,r){return new p0(e,t,n,r)}function Eu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function m0(e){if(typeof e=="function")return Eu(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Bi)return 11;if(e===Vi)return 14}return 2}function Nt(e,t){var n=e.alternate;return n===null?(n=Le(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function dl(e,t,n,r,l,o){var i=2;if(r=e,typeof e=="function")Eu(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case qt:return $t(n.children,l,o,t);case Ui:i=8,l|=8;break;case Yo:return e=Le(12,n,t,l|2),e.elementType=Yo,e.lanes=o,e;case Ko:return e=Le(13,n,t,l),e.elementType=Ko,e.lanes=o,e;case Xo:return e=Le(19,n,t,l),e.elementType=Xo,e.lanes=o,e;case Na:return Ql(n,l,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ea:i=10;break e;case Ca:i=9;break e;case Bi:i=11;break e;case Vi:i=14;break e;case ft:i=16,r=null;break e}throw Error(y(130,e==null?e:typeof e,""))}return t=Le(i,n,t,l),t.elementType=e,t.type=r,t.lanes=o,t}function $t(e,t,n,r){return e=Le(7,e,r,t),e.lanes=n,e}function Ql(e,t,n,r){return e=Le(22,e,r,t),e.elementType=Na,e.lanes=n,e.stateNode={isHidden:!1},e}function Wo(e,t,n){return e=Le(6,e,null,t),e.lanes=n,e}function Ho(e,t,n){return t=Le(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function g0(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Po(0),this.expirationTimes=Po(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Po(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Cu(e,t,n,r,l,o,i,u,s){return e=new g0(e,t,n,u,s),t===1?(t=1,o===!0&&(t|=8)):t=0,o=Le(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},uu(o),e}function h0(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Jt,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function hd(e){if(!e)return zt;e=e._reactInternals;e:{if(Ht(e)!==e||e.tag!==1)throw Error(y(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ve(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(y(171))}if(e.tag===1){var n=e.type;if(ve(n))return hc(e,n,t)}return t}function yd(e,t,n,r,l,o,i,u,s){return e=Cu(n,r,!0,e,l,o,i,u,s),e.context=hd(null),n=e.current,r=fe(),l=Ct(n),o=lt(r,l),o.callback=t??null,St(n,o,l),e.current.lanes=l,vr(e,l,r),xe(e,r),e}function Yl(e,t,n,r){var l=t.current,o=fe(),i=Ct(l);return n=hd(n),t.context===null?t.context=n:t.pendingContext=n,t=lt(o,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=St(l,t,i),e!==null&&(Ue(e,l,i,o),ol(e,l,i)),i}function Ml(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function wa(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Nu(e,t){wa(e,t),(e=e.alternate)&&wa(e,t)}function y0(){return null}var vd=typeof reportError=="function"?reportError:function(e){console.error(e)};function _u(e){this._internalRoot=e}Kl.prototype.render=_u.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(y(409));Yl(e,t,null,null)};Kl.prototype.unmount=_u.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Vt(function(){Yl(null,e,null,null)}),t[it]=null}};function Kl(e){this._internalRoot=e}Kl.prototype.unstable_scheduleHydration=function(e){if(e){var t=Xa();e={blockedOn:null,target:e,priority:t};for(var n=0;n<mt.length&&t!==0&&t<mt[n].priority;n++);mt.splice(n,0,e),n===0&&Za(e)}};function zu(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Xl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ka(){}function v0(e,t,n,r,l){if(l){if(typeof r=="function"){var o=r;r=function(){var c=Ml(i);o.call(c)}}var i=yd(t,r,e,0,null,!1,!1,"",ka);return e._reactRootContainer=i,e[it]=i.current,ar(e.nodeType===8?e.parentNode:e),Vt(),i}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var u=r;r=function(){var c=Ml(s);u.call(c)}}var s=Cu(e,0,!1,null,null,!1,!1,"",ka);return e._reactRootContainer=s,e[it]=s.current,ar(e.nodeType===8?e.parentNode:e),Vt(function(){Yl(t,s,n,r)}),s}function Gl(e,t,n,r,l){var o=n._reactRootContainer;if(o){var i=o;if(typeof l=="function"){var u=l;l=function(){var s=Ml(i);u.call(s)}}Yl(t,i,e,l)}else i=v0(n,t,e,l,r);return Ml(i)}Ya=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Wn(t.pendingLanes);n!==0&&(Qi(t,n|1),xe(t,K()),!(I&6)&&(En=K()+500,Rt()))}break;case 13:Vt(function(){var r=ut(e,1);if(r!==null){var l=fe();Ue(r,e,1,l)}}),Nu(e,1)}};Yi=function(e){if(e.tag===13){var t=ut(e,134217728);if(t!==null){var n=fe();Ue(t,e,134217728,n)}Nu(e,134217728)}};Ka=function(e){if(e.tag===13){var t=Ct(e),n=ut(e,t);if(n!==null){var r=fe();Ue(n,e,t,r)}Nu(e,t)}};Xa=function(){return M};Ga=function(e,t){var n=M;try{return M=e,t()}finally{M=n}};oi=function(e,t,n){switch(t){case"input":if(Jo(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=jl(r);if(!l)throw Error(y(90));za(r),Jo(r,l)}}}break;case"textarea":Ta(e,n);break;case"select":t=n.value,t!=null&&dn(e,!!n.multiple,t,!1)}};Oa=wu;ba=Vt;var x0={usingClientEntryPoint:!1,Events:[wr,rn,jl,Fa,Ma,wu]},jn={findFiberByHostInstance:Ft,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},w0={bundleType:jn.bundleType,version:jn.version,rendererPackageName:jn.rendererPackageName,rendererConfig:jn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:at.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ja(e),e===null?null:e.stateNode},findFiberByHostInstance:jn.findFiberByHostInstance||y0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Un=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Un.isDisabled&&Un.supportsFiber))try{Ol=Un.inject(w0),Xe=Un}catch{}var Un;_e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=x0;_e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!zu(t))throw Error(y(200));return h0(e,t,null,n)};_e.createRoot=function(e,t){if(!zu(e))throw Error(y(299));var n=!1,r="",l=vd;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Cu(e,1,!1,null,null,n,!1,r,l),e[it]=t.current,ar(e.nodeType===8?e.parentNode:e),new _u(t)};_e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(y(188)):(e=Object.keys(e).join(","),Error(y(268,e)));return e=ja(t),e=e===null?null:e.stateNode,e};_e.flushSync=function(e){return Vt(e)};_e.hydrate=function(e,t,n){if(!Xl(t))throw Error(y(200));return Gl(null,e,t,!0,n)};_e.hydrateRoot=function(e,t,n){if(!zu(e))throw Error(y(405));var r=n!=null&&n.hydratedSources||null,l=!1,o="",i=vd;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=yd(t,null,e,1,n??null,l,!1,o,i),e[it]=t.current,ar(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new Kl(t)};_e.render=function(e,t,n){if(!Xl(t))throw Error(y(200));return Gl(null,e,t,!1,n)};_e.unmountComponentAtNode=function(e){if(!Xl(e))throw Error(y(40));return e._reactRootContainer?(Vt(function(){Gl(null,null,e,!1,function(){e._reactRootContainer=null,e[it]=null})}),!0):!1};_e.unstable_batchedUpdates=wu;_e.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Xl(n))throw Error(y(200));if(e==null||e._reactInternals===void 0)throw Error(y(38));return Gl(e,t,n,!1,r)};_e.version="18.3.1-next-f1338f8080-20240426"});var Sd=qe((wm,kd)=>{"use strict";function wd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(wd)}catch(e){console.error(e)}}wd(),kd.exports=xd()});var Cd=qe(Pu=>{"use strict";var Ed=Sd();Pu.createRoot=Ed.createRoot,Pu.hydrateRoot=Ed.hydrateRoot;var km});var Pd=qe(Jl=>{"use strict";var S0=We(),E0=Symbol.for("react.element"),C0=Symbol.for("react.fragment"),N0=Object.prototype.hasOwnProperty,_0=S0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,z0={key:!0,ref:!0,__self:!0,__source:!0};function zd(e,t,n){var r,l={},o=null,i=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)N0.call(t,r)&&!z0.hasOwnProperty(r)&&(l[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)l[r]===void 0&&(l[r]=t[r]);return{$$typeof:E0,type:e,key:o,ref:i,props:l,_owner:_0.current}}Jl.Fragment=C0;Jl.jsx=zd;Jl.jsxs=zd});var le=qe((Nm,Td)=>{"use strict";Td.exports=Pd()});var Xd=U(We()),Gd=U(Cd());var Tn=U(We());var Ld=U(We());var me={name:"Neon Fang",created:"09.12.2026",kind:"cross",thickness:2,gap:3,length:5,color:[0,255,127,255],opacity:255,brightness:200,outline:!0,outline_color:[0,0,0,255],outline_thickness:.5,dot:!1,dot_size:2};function F(e,t,n,r){return typeof e!="number"||!Number.isFinite(e)?r:Math.min(Math.max(e,t),n)}function k0(){let e=new Date,t=String(e.getDate()).padStart(2,"0"),n=String(e.getMonth()+1).padStart(2,"0");return`${t}.${n}.${e.getFullYear()}`}function Sr(e,t){if(!Array.isArray(e))return[...t];let n=F(e[0],0,255,NaN),r=F(e[1],0,255,NaN),l=F(e[2],0,255,NaN);if(Number.isNaN(n)||Number.isNaN(r)||Number.isNaN(l))return[...t];let o=e.length>=4?F(e[3],0,255,255):255;return[Math.round(n),Math.round(r),Math.round(l),Math.round(o)]}function Zl(e){let t=typeof e.name=="string"&&e.name.trim()!==""?e.name.trim():me.name,n=typeof e.created=="string"&&e.created.trim()!==""?e.created:k0(),r=e.kind==="cross"||e.kind==="dot"||e.kind==="ring"?e.kind:me.kind;return{name:t,created:n,kind:r,thickness:F(e.thickness,.5,10,me.thickness),gap:F(e.gap,0,20,me.gap),length:F(e.length,1,50,me.length),color:Sr(e.color,me.color),opacity:Math.round(F(e.opacity,0,255,me.opacity)),brightness:F(e.brightness,50,300,me.brightness),outline:typeof e.outline=="boolean"?e.outline:me.outline,outline_color:Sr(e.outline_color,me.outline_color),outline_thickness:F(e.outline_thickness,.1,3,me.outline_thickness),dot:typeof e.dot=="boolean"?e.dot:me.dot,dot_size:F(e.dot_size,.5,10,me.dot_size)}}function Nd(e){let t=JSON.stringify(e);return btoa(unescape(encodeURIComponent(t))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function _d(e){try{let t=e.trim().replace(/-/g,"+").replace(/_/g,"/");if(t.length===0)return null;let n=t.padEnd(Math.ceil(t.length/4)*4,"="),r=decodeURIComponent(escape(atob(n))),l=JSON.parse(r);return typeof l!="object"||l===null||Array.isArray(l)?null:Zl(l)}catch{return null}}var D=U(le()),P0="#0A0A0A",T0="#2A2D33",R0="rgba(255, 255, 255, 0.05)",P=100,ql=88,L0=1.5;function D0(e,t){let n=Math.max(e+t,1);return n<=10?3.5:n<=20?2.6:n<=35?1.8:1.25}function I0(e,t){let n=F(t,50,300,200)/100;return[Math.round(F(e[0]*n,0,255,e[0])),Math.round(F(e[1]*n,0,255,e[1])),Math.round(F(e[2]*n,0,255,e[2])),e[3]]}function Rd(e,t){return`rgba(${e[0]}, ${e[1]}, ${e[2]}, ${t})`}function Qt({settings:e,size:t=220}){let n=(0,Ld.useId)().replace(/:/g,""),r=Sr(e.color,[0,255,127,255]),l=F(e.brightness,50,300,200),o=I0(r,l),i=F(e.opacity,0,255,255)/255,u=Rd(o,i),s=e.outline!==!1,c=Sr(e.outline_color,[0,0,0,255]),m=F(e.outline_thickness,.1,3,.5),g=Rd(c,i),p=F(e.thickness,.5,10,2),v=F(e.gap,0,20,3),x=F(e.length,1,50,5),w=D0(v,x),O=F(p*1.6,.6,12,2),d=F(m*2.5,.6,6,1),a=F(v*w,0,ql-1,3),f=F(x*w,1,ql-a,5),h=a,k=Math.min(a+f,ql),N=e.dot===!0,_=F(e.dot_size,.5,10,2),z=F(_*1.5,1,12,2),Y=p>=L0&&i>0&&(e.kind!=="cross"||k-h>=8),L=F(p*.45,.8,3.2,1.5),Ve=F(.35+(l-50)/250*.45,.2,.85,.6)*i,_r=[[P-k,P,P-h,P],[P+h,P,P+k,P],[P,P-k,P,P-h],[P,P+h,P,P+k]],zr=null,Pr,Vu=null;if(e.kind==="dot"){let Je=F(Math.max(p*1.5,2),2,60,2);s&&(zr=(0,D.jsx)("circle",{cx:P,cy:P,r:Je+d,fill:g,shapeRendering:"geometricPrecision"})),Pr=(0,D.jsx)("circle",{cx:P,cy:P,r:Je,fill:u,shapeRendering:"geometricPrecision"})}else if(e.kind==="ring"){let Je=F(x*w,6,ql,20);zr=s?(0,D.jsx)("circle",{cx:P,cy:P,r:Je,fill:"none",stroke:g,strokeWidth:O+d*2,shapeRendering:"geometricPrecision"}):null,Pr=(0,D.jsx)("circle",{cx:P,cy:P,r:Je,fill:"none",stroke:u,strokeWidth:O,shapeRendering:"geometricPrecision"})}else zr=s?(0,D.jsx)("g",{stroke:g,strokeWidth:O+d*2,strokeLinecap:"round",shapeRendering:"geometricPrecision",children:_r.map(([Je,oo,io,uo],so)=>(0,D.jsx)("line",{x1:Je,y1:oo,x2:io,y2:uo},so))}):null,Pr=(0,D.jsx)("g",{stroke:u,strokeWidth:O,strokeLinecap:"round",shapeRendering:"geometricPrecision",children:_r.map(([Je,oo,io,uo],so)=>(0,D.jsx)("line",{x1:Je,y1:oo,x2:io,y2:uo},so))});return N&&(Vu=(0,D.jsxs)(D.Fragment,{children:[s&&(0,D.jsx)("circle",{cx:P,cy:P,r:z+d,fill:g,shapeRendering:"geometricPrecision"}),(0,D.jsx)("circle",{cx:P,cy:P,r:z,fill:u,shapeRendering:"geometricPrecision"})]})),(0,D.jsxs)("svg",{width:t,height:t,viewBox:"0 0 200 200",role:"img","aria-label":"\u041F\u0440\u0435\u0432\u044C\u044E \u043F\u0440\u0438\u0446\u0435\u043B\u0430",shapeRendering:"geometricPrecision",style:{display:"block",maxWidth:"100%",height:"auto"},children:[(0,D.jsxs)("defs",{children:[(0,D.jsxs)("radialGradient",{id:`${n}-vignette`,cx:"50%",cy:"50%",r:"70%",children:[(0,D.jsx)("stop",{offset:"0%",stopColor:"#000000",stopOpacity:"0"}),(0,D.jsx)("stop",{offset:"58%",stopColor:"#000000",stopOpacity:"0"}),(0,D.jsx)("stop",{offset:"88%",stopColor:"#000000",stopOpacity:"0.45"}),(0,D.jsx)("stop",{offset:"100%",stopColor:"#000000",stopOpacity:"0.8"})]}),Y&&(0,D.jsx)("filter",{id:`${n}-glow`,filterUnits:"userSpaceOnUse",x:"0",y:"0",width:"200",height:"200",colorInterpolationFilters:"sRGB",children:(0,D.jsx)("feDropShadow",{dx:"0",dy:"0",stdDeviation:L,floodColor:`rgb(${o[0]}, ${o[1]}, ${o[2]})`,floodOpacity:Ve})})]}),(0,D.jsx)("circle",{cx:P,cy:P,r:92,fill:P0}),(0,D.jsxs)("g",{stroke:R0,strokeWidth:1,fill:"none",shapeRendering:"crispEdges",children:[(0,D.jsx)("circle",{cx:P,cy:P,r:78}),(0,D.jsx)("circle",{cx:P,cy:P,r:40}),(0,D.jsx)("line",{x1:10,y1:P,x2:190,y2:P,shapeRendering:"crispEdges"}),(0,D.jsx)("line",{x1:P,y1:10,x2:P,y2:190,shapeRendering:"crispEdges"})]}),(0,D.jsx)("circle",{cx:P,cy:P,r:92,fill:`url(#${n}-vignette)`}),(0,D.jsx)("g",{shapeRendering:"geometricPrecision",children:zr}),(0,D.jsxs)("g",{filter:Y?`url(#${n}-glow)`:void 0,shapeRendering:"geometricPrecision",children:[Pr,Vu]}),(0,D.jsx)("circle",{cx:P,cy:P,r:91.5,fill:"none",stroke:T0,strokeWidth:1,shapeRendering:"geometricPrecision"})]})}var Cr=U(We());var Od=U(We());var _n=U(We()),Ze=U(le()),Dd="#00FF7F",F0="rgba(42, 42, 42, 0.96)",M0="#E6E8EB",O0=`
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
`;function Yt({message:e,duration:t=2500,onClose:n}){let[r,l]=(0,_n.useState)(!1),o=(0,_n.useRef)(n);return o.current=n,(0,_n.useEffect)(()=>{let u=window.setTimeout(()=>l(!0),Math.max(t-220,0)),s=window.setTimeout(()=>o.current?.(),t);return()=>{window.clearTimeout(u),window.clearTimeout(s)}},[t]),(0,Ze.jsxs)(Ze.Fragment,{children:[(0,Ze.jsx)("style",{children:O0}),(0,Ze.jsxs)("div",{className:"toast-root",role:"status","aria-live":"polite",style:{position:"fixed",left:"50%",bottom:28,transform:"translate(-50%, 0)",display:"flex",alignItems:"center",gap:12,padding:"12px 18px 12px 14px",borderRadius:14,background:F0,border:"1px solid rgba(0, 255, 127, 0.6)",color:M0,fontSize:13.5,boxShadow:"0 18px 40px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(0, 255, 127, 0.08)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",zIndex:1e3,pointerEvents:"none",maxWidth:"calc(100vw - 32px)",boxSizing:"border-box",overflow:"hidden",animation:r?"toast-out 220ms ease-in forwards":"toast-in 300ms cubic-bezier(0.22, 1, 0.36, 1) both"},children:[(0,Ze.jsx)("span",{"aria-hidden":"true",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",width:26,height:26,flex:"0 0 auto",borderRadius:"50%",background:Dd,color:"#07160D",fontSize:15,fontWeight:700,lineHeight:1},children:"\u2713"}),(0,Ze.jsx)("span",{children:e}),(0,Ze.jsx)("span",{"aria-hidden":"true",className:"toast-progress",style:{position:"absolute",left:0,bottom:0,width:"100%",height:2,background:Dd,transformOrigin:"left center",animation:`toast-progress ${t}ms linear forwards`}})]})]})}var E=U(le()),zn="#00FF7F",b0="#07160D",$0="#34383F",A0="#E6E8EB",Id="#9AA0A6",Fd="#6E747C",j0="Inter, Segoe UI, system-ui, -apple-system, sans-serif",U0="https://github.com/los71ng/crosshair-overlay-rust/releases/latest",B0="https://github.com/los71ng/crosshair-overlay-rust",Tu="0079FA4751FFD81B11227A50E878581BCBFFB7ED54E4E4506664DBC166E69461",V0=`
.trust-download {
  width: 100%;
  color: ${A0};
  font-family: ${j0};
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
  color: ${zn};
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
  color: ${Id};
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
  background: linear-gradient(180deg, #4dffab 0%, ${zn} 44%, #00cf68 100%);
  color: ${b0};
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
  border: 1px solid ${$0};
  border-radius: 10px;
  background: #101216;
  color: ${Id};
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
  color: ${zn};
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
  color: ${Fd};
  transition: color 150ms ease;
}
.trust-hash:hover .trust-hash-copy {
  color: ${zn};
}

.trust-hash-hint {
  margin: -4px 0 0;
  color: ${Fd};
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
  color: ${zn};
  filter: drop-shadow(0 0 6px rgba(0, 255, 127, 0.35));
}

.trust-github-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  align-self: flex-start;
  margin-top: auto;
  padding-top: 4px;
  color: ${zn};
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
`;function Er(){let[e,t]=(0,Od.useState)(null);async function n(){try{if(!navigator.clipboard?.writeText)throw new Error("Clipboard API \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D");await navigator.clipboard.writeText(Tu),t("SHA-256 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D!");return}catch{}let r=document.createElement("textarea");r.value=Tu,r.setAttribute("readonly",""),r.style.position="fixed",r.style.left="-9999px",r.style.opacity="0",document.body.appendChild(r),r.select();let l=!1;try{l=document.execCommand("copy")}catch{l=!1}r.remove(),t(l?"SHA-256 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D!":"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u2014 \u0432\u044B\u0434\u0435\u043B\u0438\u0442\u0435 \u0445\u0435\u0448 \u0432\u0440\u0443\u0447\u043D\u0443\u044E")}return(0,E.jsxs)("section",{className:"trust-download","aria-label":"\u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435 \u0438 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C",children:[(0,E.jsx)("style",{children:V0}),(0,E.jsxs)("div",{className:"trust-grid",children:[(0,E.jsxs)("article",{className:"trust-card",children:[(0,E.jsxs)("div",{className:"trust-head",children:[(0,E.jsx)("span",{className:"trust-icon","aria-hidden":"true",children:(0,E.jsx)(Md,{})}),(0,E.jsxs)("div",{children:[(0,E.jsx)("h2",{className:"trust-title",children:"\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0434\u043B\u044F Windows"}),(0,E.jsxs)("p",{className:"trust-text",children:["\u0413\u043E\u0442\u043E\u0432\u044B\u0439 ",(0,E.jsx)("code",{children:".exe"})," \u0434\u043B\u044F Windows 10/11. \u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0444\u0430\u0439\u043B \u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043F\u0440\u0438\u0446\u0435\u043B."]})]})]}),(0,E.jsxs)("a",{className:"trust-download-btn",href:U0,target:"_blank",rel:"noreferrer noopener",children:[(0,E.jsx)(Md,{size:17}),"\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0434\u043B\u044F Windows"]}),(0,E.jsxs)("button",{type:"button",className:"trust-hash",onClick:n,title:"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C SHA-256","aria-label":"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C SHA-256 \u0445\u0435\u0448 \u0444\u0430\u0439\u043B\u0430",children:[(0,E.jsx)("span",{className:"trust-hash-label",children:"SHA-256"}),(0,E.jsx)("code",{className:"trust-hash-code",children:Tu}),(0,E.jsx)("span",{className:"trust-hash-copy","aria-hidden":"true",children:(0,E.jsx)(H0,{})})]}),(0,E.jsx)("p",{className:"trust-hash-hint",children:"\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0445\u0435\u0448, \u0447\u0442\u043E\u0431\u044B \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C"})]}),(0,E.jsxs)("article",{className:"trust-card",children:[(0,E.jsxs)("div",{className:"trust-head",children:[(0,E.jsx)("span",{className:"trust-icon","aria-hidden":"true",children:(0,E.jsx)(W0,{})}),(0,E.jsxs)("div",{children:[(0,E.jsx)("h2",{className:"trust-title",children:"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u043E\u0434 \u0438 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C"}),(0,E.jsx)("p",{className:"trust-text",children:"Crosshair Overlay \u2014 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0441 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u043C \u043A\u043E\u0434\u043E\u043C \u043D\u0430 GitHub. \u041E\u0432\u0435\u0440\u043B\u0435\u0439 \u043D\u0435 \u0447\u0438\u0442\u0430\u0435\u0442 \u043F\u0430\u043C\u044F\u0442\u044C \u0438\u0433\u0440 \u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043A\u0430\u043A \u0432\u043D\u0435\u0448\u043D\u0435\u0435 \u043E\u043A\u043D\u043E."})]})]}),(0,E.jsxs)("ul",{className:"trust-points",children:[(0,E.jsxs)("li",{className:"trust-point",children:[(0,E.jsx)("span",{className:"trust-check","aria-hidden":"true",children:(0,E.jsx)(Ru,{})}),"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u043E\u0434 \u043D\u0430 GitHub \u2014 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0441\u0431\u043E\u0440\u043A\u0443 \u0438 \u043B\u043E\u0433\u0438\u043A\u0443."]}),(0,E.jsxs)("li",{className:"trust-point",children:[(0,E.jsx)("span",{className:"trust-check","aria-hidden":"true",children:(0,E.jsx)(Ru,{})}),"\u041D\u0435 \u0447\u0438\u0442\u0430\u0435\u0442 \u043F\u0430\u043C\u044F\u0442\u044C \u0438\u0433\u0440 \u0438 \u043D\u0435 \u0432\u043D\u0435\u0434\u0440\u044F\u0435\u0442\u0441\u044F \u0432 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u044B."]}),(0,E.jsxs)("li",{className:"trust-point",children:[(0,E.jsx)("span",{className:"trust-check","aria-hidden":"true",children:(0,E.jsx)(Ru,{})}),"\u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043A\u0430\u043A \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u043E\u0432\u0435\u0440\u043B\u0435\u0439 \u043F\u043E\u0432\u0435\u0440\u0445 \u043E\u043A\u043E\u043D."]})]}),(0,E.jsxs)("a",{className:"trust-github-link",href:B0,target:"_blank",rel:"noreferrer noopener",children:["\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u043E\u0434 \u043D\u0430 GitHub",(0,E.jsx)(Q0,{})]})]})]}),e!==null&&(0,E.jsx)(Yt,{message:e,duration:2200,onClose:()=>t(null)})]})}function Md({size:e=20}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,E.jsx)("path",{d:"M12 3v11"}),(0,E.jsx)("path",{d:"m7.5 10 4.5 4.5 4.5-4.5"}),(0,E.jsx)("path",{d:"M4 20h16"})]})}function W0(){return(0,E.jsxs)("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,E.jsx)("path",{d:"M12 2.8 20 6v5.4c0 4.7-3.2 8.1-8 9.8-4.8-1.7-8-5.1-8-9.8V6l8-3.2Z"}),(0,E.jsx)("path",{d:"m8.6 11.8 2.3 2.3 4.5-4.5"})]})}function Ru(){return(0,E.jsx)("svg",{width:15,height:15,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,E.jsx)("path",{d:"m2.8 8.4 3.1 3.1 7.3-7.3"})})}function H0(){return(0,E.jsxs)("svg",{width:15,height:15,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,E.jsx)("rect",{x:"9",y:"9",width:"11",height:"11",rx:"2",shapeRendering:"geometricPrecision"}),(0,E.jsx)("path",{d:"M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"})]})}function Q0(){return(0,E.jsxs)("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,E.jsx)("path",{d:"M7 17 17 7"}),(0,E.jsx)("path",{d:"M8 7h9v9"})]})}var Lu="savedCrosshairs",bd="/?view=library",$d="library",Du="crosshair-overlay:apply";function Y0(e,t){if(typeof e!="object"||e===null||Array.isArray(e))return null;let n=e,r=Zl(n),l=n.id,o=typeof l=="number"?l:Number(l),i=Number.isFinite(o)&&o>0?Math.trunc(o):t;return{...r,id:i}}function K0(e){let t=1;for(let l of e){if(typeof l!="object"||l===null)continue;let o=l.id,i=typeof o=="number"?o:Number(o);Number.isFinite(i)&&i>=t&&(t=Math.trunc(i)+1)}let n=new Set,r=[];for(let l of e){let o=Y0(l,t);if(o!==null){if(n.has(o.id)){for(;n.has(t);)t+=1;o.id=t}n.add(o.id),o.id>=t&&(t=o.id+1),r.push(o)}}return r}function Ad(e){try{window.sessionStorage.setItem(Du,JSON.stringify(e))}catch{}}function jd(){if(typeof window>"u")return null;try{let e=window.sessionStorage.getItem(Du);if(e===null)return null;let t=JSON.parse(e);return typeof t!="object"||t===null||Array.isArray(t)?null:Zl(t)}catch{return null}}function Ud(){try{window.sessionStorage.removeItem(Du)}catch{}}function eo(){if(typeof window>"u")return[];try{let e=window.localStorage.getItem(Lu);if(e===null)return[];let t=JSON.parse(e);if(!Array.isArray(t))return[];let n=K0(t),r=JSON.stringify(n);if(r!==e)try{window.localStorage.setItem(Lu,r)}catch{}return n}catch{return[]}}function to(e){window.localStorage.setItem(Lu,JSON.stringify(e))}function Bd(e,t){let n=new Set(t.map(o=>o.name));if(!n.has(e))return e;let r=`${e} (\u043A\u043E\u043F\u0438\u044F)`;if(!n.has(r))return r;let l=2;for(;n.has(`${e} (\u043A\u043E\u043F\u0438\u044F ${l})`);)l+=1;return`${e} (\u043A\u043E\u043F\u0438\u044F ${l})`}var C=U(le()),Pn="#00FF7F",Iu="#07160D",no="#34383F",ro="#E6E8EB",lo="#9AA0A6",X0="Inter, Segoe UI, system-ui, -apple-system, sans-serif",G0=[{value:"cross",label:"\u041A\u0440\u0435\u0441\u0442"},{value:"dot",label:"\u0422\u043E\u0447\u043A\u0430"},{value:"ring",label:"\u041A\u0440\u0443\u0433"}],Z0=`
.designer-page {
  min-height: calc(100vh - var(--app-header-height, 64px));
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: clamp(20px, 5vw, 56px) clamp(16px, 4vw, 40px);
  color: ${ro};
  font-family: ${X0};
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
  color: ${lo};
  font-size: 13.5px;
}

.designer-badge {
  flex: 0 0 auto;
  margin-top: 4px;
  padding: 5px 11px;
  border: 1px solid rgba(0, 255, 127, 0.4);
  border-radius: 999px;
  background: rgba(0, 255, 127, 0.09);
  color: ${Pn};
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
  color: ${lo};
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
  color: ${lo};
  font-size: 12px;
}

.designer-input {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid ${no};
  border-radius: 10px;
  background: #14161a;
  color: ${ro};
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
  border: 1px solid ${no};
  border-radius: 10px;
  background: #15171b;
  color: ${ro};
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
  color: ${Pn};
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
  border: 2px solid ${Iu};
  border-radius: 50%;
  background: ${Pn};
  box-shadow: 0 0 10px rgba(0, 255, 127, 0.55);
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;
}
.designer-range::-moz-range-thumb {
  width: 14px;
  height: 14px;
  border: 2px solid ${Iu};
  border-radius: 50%;
  background: ${Pn};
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
  border: 1px solid ${no};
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

.designer-check {
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 34px;
  padding: 0 11px;
  border: 1px solid ${no};
  border-radius: 10px;
  background: #15171b;
  color: ${ro};
  font-size: 13px;
  cursor: pointer;
  user-select: none;
}
.designer-check input {
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: ${Pn};
  cursor: pointer;
}
.designer-check:hover {
  border-color: #4a4f58;
  background: #1c1f24;
}

.designer-inline {
  display: flex;
  align-items: center;
  gap: 12px;
}

.designer-hint {
  margin: 0 0 10px;
  color: ${lo};
  font-size: 11.5px;
  line-height: 1.45;
}

.designer-share {
  width: 100%;
  min-height: 46px;
  margin-top: 10px;
  border: 1px solid rgba(0, 255, 127, 0.9);
  border-radius: 12px;
  background: linear-gradient(180deg, #4dffab 0%, ${Pn} 44%, #00cf68 100%);
  color: ${Iu};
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
`;function Mu(){let[e,t]=(0,Cr.useState)(()=>jd()??me),[n,r]=(0,Cr.useState)(null);(0,Cr.useEffect)(()=>{Ud()},[]);function l(u,s){t(c=>({...c,[u]:s}))}async function o(){let u=Nd(e),s=`${window.location.origin}?d=${u}`;if(!navigator.clipboard?.writeText){window.prompt("\u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443:",s);return}try{await navigator.clipboard.writeText(s),r("\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430!")}catch{window.prompt("\u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443:",s)}}let i=Math.round(e.opacity/255*100);return(0,C.jsxs)("main",{className:"designer-page",children:[(0,C.jsx)("style",{children:Z0}),(0,C.jsxs)("div",{className:"designer-shell",children:[(0,C.jsxs)("section",{className:"designer-card",children:[(0,C.jsxs)("header",{className:"designer-header",children:[(0,C.jsxs)("div",{children:[(0,C.jsx)("h1",{className:"designer-title",children:"Designer"}),(0,C.jsx)("p",{className:"designer-subtitle",children:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043F\u0440\u0438\u0446\u0435\u043B \u0438 \u043F\u043E\u0434\u0435\u043B\u0438\u0442\u0435\u0441\u044C \u0438\u043C \u0441\u0441\u044B\u043B\u043A\u043E\u0439."})]}),(0,C.jsx)("span",{className:"designer-badge",children:"Demo"})]}),(0,C.jsxs)("div",{className:"designer-grid",children:[(0,C.jsxs)("div",{className:"designer-preview-panel",children:[(0,C.jsx)(Qt,{settings:e,size:260}),(0,C.jsx)("p",{className:"designer-preview-caption",children:"Live preview (demo)"})]}),(0,C.jsxs)("div",{className:"designer-controls",children:[(0,C.jsx)(ze,{label:"\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",children:(0,C.jsx)("input",{className:"designer-input",value:e.name,onChange:u=>l("name",u.target.value),placeholder:"\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, Neon Fang"})}),(0,C.jsx)(ze,{label:"\u0422\u0438\u043F",children:(0,C.jsx)("div",{className:"designer-kinds",children:G0.map(({value:u,label:s})=>{let c=e.kind===u;return(0,C.jsx)("button",{type:"button",className:"designer-kind","aria-pressed":c,onClick:()=>l("kind",u),children:s},u)})})}),(0,C.jsx)(ze,{label:`\u0422\u043E\u043B\u0449\u0438\u043D\u0430 \xB7 ${e.thickness.toFixed(1)} px`,children:(0,C.jsx)("input",{className:"designer-range",type:"range",min:.5,max:10,step:.1,value:e.thickness,onChange:u=>l("thickness",Number(u.target.value))})}),(0,C.jsx)(ze,{label:`\u0420\u0430\u0437\u043C\u0435\u0440 \xB7 ${e.length.toFixed(1)} px`,children:(0,C.jsx)("input",{className:"designer-range",type:"range",min:1,max:50,step:.5,value:e.length,onChange:u=>l("length",Number(u.target.value))})}),(0,C.jsx)(ze,{label:`\u0417\u0430\u0437\u043E\u0440 \u043E\u0442 \u0446\u0435\u043D\u0442\u0440\u0430 \xB7 ${e.gap.toFixed(1)} px`,children:(0,C.jsx)("input",{className:"designer-range",type:"range",min:0,max:20,step:.5,value:e.gap,onChange:u=>l("gap",Number(u.target.value))})}),(0,C.jsx)(ze,{label:"\u0426\u0432\u0435\u0442",children:(0,C.jsx)("input",{className:"designer-color",type:"color",value:Vd(e.color),onChange:u=>l("color",Wd(u.target.value))})}),(0,C.jsx)(ze,{label:`\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C \xB7 ${i}%`,children:(0,C.jsx)("input",{className:"designer-range",type:"range",min:0,max:100,step:1,value:i,onChange:u=>l("opacity",Math.round(Number(u.target.value)/100*255))})}),(0,C.jsx)(ze,{label:`\u042F\u0440\u043A\u043E\u0441\u0442\u044C \xB7 ${e.brightness.toFixed(0)}%`,children:(0,C.jsx)("input",{className:"designer-range",type:"range",min:50,max:300,step:5,value:e.brightness,onChange:u=>l("brightness",Number(u.target.value))})}),(0,C.jsx)(ze,{label:"\u041E\u0431\u0432\u043E\u0434\u043A\u0430",children:(0,C.jsxs)("label",{className:"designer-check",children:[(0,C.jsx)("input",{type:"checkbox",checked:e.outline,onChange:u=>l("outline",u.target.checked)}),(0,C.jsx)("span",{children:"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043A\u043E\u043D\u0442\u0443\u0440 \u0432\u043E\u043A\u0440\u0443\u0433 \u043B\u0438\u043D\u0438\u0439"})]})}),e.outline&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(ze,{label:"\u0426\u0432\u0435\u0442 \u043E\u0431\u0432\u043E\u0434\u043A\u0438",children:(0,C.jsx)("input",{className:"designer-color",type:"color",value:Vd(e.outline_color),onChange:u=>l("outline_color",Wd(u.target.value))})}),(0,C.jsx)(ze,{label:`\u0422\u043E\u043B\u0449\u0438\u043D\u0430 \u043E\u0431\u0432\u043E\u0434\u043A\u0438 \xB7 ${e.outline_thickness.toFixed(1)} px`,children:(0,C.jsx)("input",{className:"designer-range",type:"range",min:.1,max:3,step:.1,value:e.outline_thickness,onChange:u=>l("outline_thickness",Number(u.target.value))})})]}),(0,C.jsx)(ze,{label:"\u0422\u043E\u0447\u043A\u0430 \u0432 \u0446\u0435\u043D\u0442\u0440\u0435",children:(0,C.jsxs)("label",{className:"designer-check",children:[(0,C.jsx)("input",{type:"checkbox",checked:e.dot,onChange:u=>l("dot",u.target.checked)}),(0,C.jsx)("span",{children:"\u0420\u0438\u0441\u043E\u0432\u0430\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u0443\u044E \u0442\u043E\u0447\u043A\u0443 \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443"})]})}),e.dot&&(0,C.jsx)(ze,{label:`\u0420\u0430\u0437\u043C\u0435\u0440 \u0442\u043E\u0447\u043A\u0438 \xB7 ${e.dot_size.toFixed(1)} px`,children:(0,C.jsx)("input",{className:"designer-range",type:"range",min:.5,max:10,step:.1,value:e.dot_size,onChange:u=>l("dot_size",Number(u.target.value))})}),(0,C.jsx)("button",{type:"button",className:"designer-share",onClick:o,children:"Share"})]})]})]}),(0,C.jsx)(Er,{})]}),n!==null&&(0,C.jsx)(Yt,{message:n,onClose:()=>r(null)})]})}function ze({label:e,children:t}){return(0,C.jsxs)("label",{className:"designer-field",children:[(0,C.jsx)("span",{className:"designer-label",children:e}),t]})}function Vd([e,t,n]){return`#${Fu(e)}${Fu(t)}${Fu(n)}`}function Wd(e){let[t,n,r]=J0(e);return[t,n,r,255]}function J0(e){let t=e.replace("#",""),n=t.length===3?t.split("").map(l=>l+l).join(""):t.slice(0,6),r=Number.parseInt(n,16);return Number.isNaN(r)?[0,255,127]:[r>>16&255,r>>8&255,r&255]}function Fu(e){return Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0")}var X=U(le()),Nr="#00FF7F",Ou="#E6E8EB",q0="#9AA0A6",em="Inter, Segoe UI, system-ui, -apple-system, sans-serif",tm="https://github.com/los71ng/crosshair-overlay-rust",nm=`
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
  font-family: ${em};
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
  color: ${Ou};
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
  color: ${Nr};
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
  color: ${q0};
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
  color: ${Ou};
  background: rgba(255, 255, 255, 0.04);
}
.app-nav-btn:focus-visible {
  outline: 2px solid rgba(0, 255, 127, 0.65);
  outline-offset: 2px;
}
.app-nav-btn[aria-current="page"] {
  color: ${Nr};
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
  background: ${Nr};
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
  color: ${Ou};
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
`;function bu({active:e,onNavigate:t}){return(0,X.jsxs)("header",{className:"app-header",children:[(0,X.jsx)("style",{children:nm}),(0,X.jsxs)("div",{className:"app-header-inner",children:[(0,X.jsxs)("button",{type:"button",className:"app-logo","aria-label":"Crosshair Overlay \u2014 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0414\u0438\u0437\u0430\u0439\u043D\u0435\u0440",onClick:()=>t("designer"),children:[(0,X.jsx)("span",{className:"app-logo-mark","aria-hidden":"true",children:(0,X.jsxs)("svg",{width:28,height:28,viewBox:"0 0 28 28",children:[(0,X.jsx)("circle",{cx:14,cy:14,r:11.5,fill:"none",stroke:"rgba(0, 255, 127, 0.28)",strokeWidth:1}),(0,X.jsx)("path",{d:"M14 4.5v5.5M14 18v5.5M4.5 14H10M18 14h5.5",fill:"none",stroke:Nr,strokeWidth:2,strokeLinecap:"round"}),(0,X.jsx)("circle",{cx:14,cy:14,r:1.7,fill:Nr})]})}),(0,X.jsxs)("span",{className:"app-logo-text",children:["Crosshair ",(0,X.jsx)("em",{children:"Overlay"})]})]}),(0,X.jsxs)("nav",{className:"app-nav","aria-label":"\u0420\u0430\u0437\u0434\u0435\u043B\u044B \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F",children:[(0,X.jsx)("button",{type:"button",className:"app-nav-btn","aria-current":e==="designer"?"page":void 0,onClick:()=>t("designer"),children:"\u0414\u0438\u0437\u0430\u0439\u043D\u0435\u0440"}),(0,X.jsx)("button",{type:"button",className:"app-nav-btn","aria-current":e==="library"?"page":void 0,onClick:()=>t("library"),children:"\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430"})]}),(0,X.jsxs)("a",{className:"app-github",href:tm,target:"_blank",rel:"noreferrer noopener","aria-label":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0440\u0435\u043F\u043E\u0437\u0438\u0442\u043E\u0440\u0438\u0439 Crosshair Overlay \u043D\u0430 GitHub",children:[(0,X.jsx)("span",{className:"app-github-icon","aria-hidden":"true",children:(0,X.jsx)("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"currentColor",children:(0,X.jsx)("path",{d:"M12 2C6.48 2 2 6.58 2 12.26c0 4.51 2.87 8.33 6.84 9.68.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.4 9.4 0 0 1 2.5-.34c.85 0 1.71.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"})})}),(0,X.jsx)("span",{className:"app-github-text",children:"GitHub"})]})]})]})}var $u=U(We());var R=U(le()),Kt="#00FF7F",Hd="#07160D",rm="#363A41",lm="#34383F",Qd="#E6E8EB",Au="#9AA0A6",om="#6E747C",im="Inter, Segoe UI, system-ui, -apple-system, sans-serif",um=`
.mylib-page {
  min-height: calc(100vh - var(--app-header-height, 64px));
  padding: clamp(20px, 4vw, 44px) clamp(16px, 4vw, 40px);
  color: ${Qd};
  font-family: ${im};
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
  color: ${Au};
  font-size: 13.5px;
}

.mylib-back {
  color: ${Kt};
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
  color: ${Au};
  font-size: 12px;
}

.mylib-meta {
  margin: 6px 0 0;
  color: ${om};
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
  background: ${Kt};
  border-color: ${Kt};
  color: ${Hd};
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
  background: ${rm};
  border-color: ${lm};
  color: ${Qd};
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
  border: 1px solid ${Kt};
  border-radius: 11px;
  background: linear-gradient(180deg, #35ff9d 0%, ${Kt} 48%, #00d36a 100%);
  color: ${Hd};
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
`;function ju(){let[e,t]=(0,$u.useState)(()=>eo()),[n,r]=(0,$u.useState)(null);function l(i){Ad(i),window.location.assign("/")}function o(i){let u=e.filter(s=>s.id!==i);try{to(u),t(u),r(null)}catch{r("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u0440\u0438\u0446\u0435\u043B: \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0437\u0430\u043F\u0440\u0435\u0442\u0438\u043B \u0437\u0430\u043F\u0438\u0441\u044C.")}}return(0,R.jsxs)("main",{className:"mylib-page",children:[(0,R.jsx)("style",{children:um}),(0,R.jsxs)("div",{className:"mylib-shell",children:[(0,R.jsxs)("header",{className:"mylib-header",children:[(0,R.jsxs)("div",{children:[(0,R.jsx)("h1",{className:"mylib-title",children:"My Library"}),(0,R.jsxs)("p",{className:"mylib-subtitle",children:["\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 \u043F\u0440\u0438\u0446\u0435\u043B\u044B: ",e.length]})]}),(0,R.jsx)("a",{className:"mylib-back",href:"/",children:"\u2190 \u0412 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440"})]}),n!==null&&(0,R.jsx)("p",{className:"mylib-error",role:"alert",children:n}),e.length===0?(0,R.jsx)(sm,{}):(0,R.jsx)("div",{className:"mylib-grid",children:e.map(i=>(0,R.jsxs)("article",{className:"mylib-card",children:[(0,R.jsx)("div",{className:"mylib-preview",children:(0,R.jsx)(Qt,{settings:i,size:150})}),(0,R.jsx)("h2",{className:"mylib-name",title:i.name,children:i.name}),(0,R.jsxs)("p",{className:"mylib-date",children:["\u0421\u043E\u0437\u0434\u0430\u043D ",i.created]}),(0,R.jsxs)("p",{className:"mylib-meta",children:[am(i.kind)," \xB7 \u0442\u043E\u043B\u0449\u0438\u043D\u0430"," ",i.thickness.toFixed(1)," px",i.kind!=="dot"&&(0,R.jsxs)(R.Fragment,{children:[" ","\xB7 \u0440\u0430\u0437\u043C\u0435\u0440 ",i.length.toFixed(1)," px"]})," ","\xB7 \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C ",Math.round(i.opacity/255*100),"%"]}),(0,R.jsxs)("div",{className:"mylib-actions",children:[(0,R.jsx)("button",{type:"button",className:"mylib-btn mylib-btn-use",onClick:()=>l(i),children:"Use"}),(0,R.jsx)("button",{type:"button",className:"mylib-btn mylib-btn-edit",onClick:()=>l(i),children:"Edit"}),(0,R.jsx)("button",{type:"button",className:"mylib-btn mylib-btn-delete",onClick:()=>o(i.id),children:"Delete"})]})]},i.id))}),(0,R.jsx)("div",{className:"mylib-trust",children:(0,R.jsx)(Er,{})})]})]})}function sm(){return(0,R.jsxs)("div",{className:"mylib-empty",children:[(0,R.jsxs)("svg",{className:"mylib-empty-icon",width:120,height:120,viewBox:"0 0 120 120","aria-hidden":"true",style:{marginBottom:6},children:[(0,R.jsx)("circle",{cx:60,cy:60,r:46,fill:"none",stroke:"rgba(0,255,127,0.25)",strokeWidth:2}),(0,R.jsx)("circle",{cx:60,cy:60,r:30,fill:"none",stroke:"rgba(0,255,127,0.45)",strokeWidth:2}),(0,R.jsx)("path",{d:"M60 4v18M60 98v18M4 60h18M98 60h18",stroke:Kt,strokeWidth:2,strokeLinecap:"round"}),(0,R.jsx)("circle",{cx:60,cy:60,r:5,fill:Kt})]}),(0,R.jsx)("h2",{style:{margin:0,fontSize:20,fontWeight:600},children:"\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u043F\u0443\u0441\u0442\u0430"}),(0,R.jsx)("p",{style:{margin:0,maxWidth:380,color:Au,fontSize:13.5},children:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043F\u0440\u0438\u0446\u0435\u043B \u0432 Designer \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0447\u0443\u0436\u0443\u044E \u0441\u0441\u044B\u043B\u043A\u0443 \u2014 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 \u043F\u0440\u0438\u0446\u0435\u043B\u044B \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0437\u0434\u0435\u0441\u044C."}),(0,R.jsx)("a",{href:"/",className:"mylib-cta",children:"\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u0435\u0440\u0432\u044B\u0439 \u043F\u0440\u0438\u0446\u0435\u043B"})]})}function am(e){switch(e){case"dot":return"\u0422\u043E\u0447\u043A\u0430";case"ring":return"\u041A\u0440\u0443\u0433";default:return"\u041A\u0440\u0435\u0441\u0442"}}var we=U(le()),cm="#E6E8EB",dm=2e3,fm=2100;function Yd(){if(typeof window>"u")return{kind:"designer"};let e=new URLSearchParams(window.location.search),t=e.get("d");if(t!==null){let n=_d(t);if(n!==null)return{kind:"shared",settings:n}}return e.get("view")===$d?{kind:"library"}:{kind:"designer"}}function Uu(){let[e,t]=(0,Tn.useState)(()=>Yd());(0,Tn.useEffect)(()=>{let l=()=>t(Yd());return window.addEventListener("popstate",l),()=>window.removeEventListener("popstate",l)},[]);function n(l){if(e.kind===l){window.scrollTo(0,0);return}let o=l==="library"?"/?view=library":"/";window.history.pushState({view:l},"",o),t({kind:l}),window.scrollTo(0,0)}let r=e.kind==="shared"?null:e.kind;return(0,we.jsxs)(we.Fragment,{children:[(0,we.jsx)(bu,{active:r,onNavigate:n}),e.kind==="library"?(0,we.jsx)(ju,{}):e.kind==="shared"?(0,we.jsx)(pm,{settings:e.settings}):(0,we.jsx)(Mu,{})]})}function pm({settings:e}){let[t,n]=(0,Tn.useState)(!1),[r,l]=(0,Tn.useState)(null);function o(){if(!t){n(!0);try{let i=eo(),u={...e,id:Date.now(),name:Bd(e.name,i)};to([...i,u]),l("\u041F\u0440\u0438\u0446\u0435\u043B \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D \u0432 \u0432\u0430\u0448\u0443 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443!"),window.setTimeout(()=>{window.location.assign(bd)},fm)}catch{n(!1),l("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u0438\u0446\u0435\u043B")}}}return(0,we.jsxs)("main",{style:{minHeight:"calc(100vh - var(--app-header-height, 64px))",color:cm,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:28,padding:24,boxSizing:"border-box",fontFamily:"Inter, Segoe UI, system-ui, -apple-system, sans-serif"},children:[(0,we.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:26,padding:"clamp(20px, 5vw, 36px)",borderRadius:24,border:"1px solid rgba(255, 255, 255, 0.08)",background:"radial-gradient(120% 130% at 50% 0%, rgba(0, 255, 127, 0.07), transparent 52%), linear-gradient(180deg, #202329 0%, #15171b 100%)",boxShadow:"0 1px 0 rgba(255, 255, 255, 0.08) inset, 0 -1px 0 rgba(0, 0, 0, 0.55) inset, 0 36px 80px rgba(0, 0, 0, 0.55), 0 4px 14px rgba(0, 0, 0, 0.4)"},children:[(0,we.jsx)(Qt,{settings:e,size:360}),(0,we.jsx)("button",{type:"button",onClick:o,disabled:t,style:{minWidth:280,minHeight:52,padding:"14px 28px",borderRadius:12,border:"1px solid rgba(0, 255, 127, 0.9)",background:t?"#234034":"linear-gradient(180deg, #4dffab 0%, #00ff7f 44%, #00cf68 100%)",color:t?"#8A8F98":"#07160D",fontFamily:"inherit",fontSize:15,fontWeight:700,cursor:t?"default":"pointer",boxShadow:t?"none":"0 1px 0 rgba(255, 255, 255, 0.5) inset, 0 12px 26px rgba(0, 255, 127, 0.26)"},children:t?"\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u043C\u2026":"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0432 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443"})]}),r!==null&&(0,we.jsx)(Yt,{message:r,duration:dm,onClose:()=>l(null)})]})}var Bu=U(le()),Kd=document.getElementById("root");Kd!==null&&(0,Gd.createRoot)(Kd).render((0,Bu.jsx)(Xd.StrictMode,{children:(0,Bu.jsx)(Uu,{})}));})();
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
