(()=>{var jd=Object.create;var Du=Object.defineProperty;var Ud=Object.getOwnPropertyDescriptor;var bd=Object.getOwnPropertyNames;var Bd=Object.getPrototypeOf,Vd=Object.prototype.hasOwnProperty;var Ke=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Wd=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of bd(t))!Vd.call(e,l)&&l!==n&&Du(e,l,{get:()=>t[l],enumerable:!(r=Ud(t,l))||r.enumerable});return e};var $=(e,t,n)=>(n=e!=null?jd(Bd(e)):{},Wd(t||!e||!e.__esModule?Du(n,"default",{value:e,enumerable:!0}):n,e));var Wu=Ke(T=>{"use strict";var Tn=Symbol.for("react.element"),Hd=Symbol.for("react.portal"),Qd=Symbol.for("react.fragment"),Yd=Symbol.for("react.strict_mode"),Kd=Symbol.for("react.profiler"),Gd=Symbol.for("react.provider"),Xd=Symbol.for("react.context"),Zd=Symbol.for("react.forward_ref"),Jd=Symbol.for("react.suspense"),qd=Symbol.for("react.memo"),ef=Symbol.for("react.lazy"),Mu=Symbol.iterator;function tf(e){return e===null||typeof e!="object"?null:(e=Mu&&e[Mu]||e["@@iterator"],typeof e=="function"?e:null)}var Ou={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Au=Object.assign,$u={};function Yt(e,t,n){this.props=e,this.context=t,this.refs=$u,this.updater=n||Ou}Yt.prototype.isReactComponent={};Yt.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Yt.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ju(){}ju.prototype=Yt.prototype;function Xl(e,t,n){this.props=e,this.context=t,this.refs=$u,this.updater=n||Ou}var Zl=Xl.prototype=new ju;Zl.constructor=Xl;Au(Zl,Yt.prototype);Zl.isPureReactComponent=!0;var Iu=Array.isArray,Uu=Object.prototype.hasOwnProperty,Jl={current:null},bu={key:!0,ref:!0,__self:!0,__source:!0};function Bu(e,t,n){var r,l={},o=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(o=""+t.key),t)Uu.call(t,r)&&!bu.hasOwnProperty(r)&&(l[r]=t[r]);var u=arguments.length-2;if(u===1)l.children=n;else if(1<u){for(var s=Array(u),c=0;c<u;c++)s[c]=arguments[c+2];l.children=s}if(e&&e.defaultProps)for(r in u=e.defaultProps,u)l[r]===void 0&&(l[r]=u[r]);return{$$typeof:Tn,type:e,key:o,ref:i,props:l,_owner:Jl.current}}function nf(e,t){return{$$typeof:Tn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function ql(e){return typeof e=="object"&&e!==null&&e.$$typeof===Tn}function rf(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Fu=/\/+/g;function Gl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?rf(""+e.key):t.toString(36)}function Nr(e,t,n,r,l){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Tn:case Hd:i=!0}}if(i)return i=e,l=l(i),e=r===""?"."+Gl(i,0):r,Iu(l)?(n="",e!=null&&(n=e.replace(Fu,"$&/")+"/"),Nr(l,t,n,"",function(c){return c})):l!=null&&(ql(l)&&(l=nf(l,n+(!l.key||i&&i.key===l.key?"":(""+l.key).replace(Fu,"$&/")+"/")+e)),t.push(l)),1;if(i=0,r=r===""?".":r+":",Iu(e))for(var u=0;u<e.length;u++){o=e[u];var s=r+Gl(o,u);i+=Nr(o,t,n,s,l)}else if(s=tf(e),typeof s=="function")for(e=s.call(e),u=0;!(o=e.next()).done;)o=o.value,s=r+Gl(o,u++),i+=Nr(o,t,n,s,l);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function Cr(e,t,n){if(e==null)return e;var r=[],l=0;return Nr(e,r,"","",function(o){return t.call(n,o,l++)}),r}function lf(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var se={current:null},_r={transition:null},of={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:_r,ReactCurrentOwner:Jl};function Vu(){throw Error("act(...) is not supported in production builds of React.")}T.Children={map:Cr,forEach:function(e,t,n){Cr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Cr(e,function(){t++}),t},toArray:function(e){return Cr(e,function(t){return t})||[]},only:function(e){if(!ql(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};T.Component=Yt;T.Fragment=Qd;T.Profiler=Kd;T.PureComponent=Xl;T.StrictMode=Yd;T.Suspense=Jd;T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=of;T.act=Vu;T.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Au({},e.props),l=e.key,o=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,i=Jl.current),t.key!==void 0&&(l=""+t.key),e.type&&e.type.defaultProps)var u=e.type.defaultProps;for(s in t)Uu.call(t,s)&&!bu.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&u!==void 0?u[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){u=Array(s);for(var c=0;c<s;c++)u[c]=arguments[c+2];r.children=u}return{$$typeof:Tn,type:e.type,key:l,ref:o,props:r,_owner:i}};T.createContext=function(e){return e={$$typeof:Xd,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Gd,_context:e},e.Consumer=e};T.createElement=Bu;T.createFactory=function(e){var t=Bu.bind(null,e);return t.type=e,t};T.createRef=function(){return{current:null}};T.forwardRef=function(e){return{$$typeof:Zd,render:e}};T.isValidElement=ql;T.lazy=function(e){return{$$typeof:ef,_payload:{_status:-1,_result:e},_init:lf}};T.memo=function(e,t){return{$$typeof:qd,type:e,compare:t===void 0?null:t}};T.startTransition=function(e){var t=_r.transition;_r.transition={};try{e()}finally{_r.transition=t}};T.unstable_act=Vu;T.useCallback=function(e,t){return se.current.useCallback(e,t)};T.useContext=function(e){return se.current.useContext(e)};T.useDebugValue=function(){};T.useDeferredValue=function(e){return se.current.useDeferredValue(e)};T.useEffect=function(e,t){return se.current.useEffect(e,t)};T.useId=function(){return se.current.useId()};T.useImperativeHandle=function(e,t,n){return se.current.useImperativeHandle(e,t,n)};T.useInsertionEffect=function(e,t){return se.current.useInsertionEffect(e,t)};T.useLayoutEffect=function(e,t){return se.current.useLayoutEffect(e,t)};T.useMemo=function(e,t){return se.current.useMemo(e,t)};T.useReducer=function(e,t,n){return se.current.useReducer(e,t,n)};T.useRef=function(e){return se.current.useRef(e)};T.useState=function(e){return se.current.useState(e)};T.useSyncExternalStore=function(e,t,n){return se.current.useSyncExternalStore(e,t,n)};T.useTransition=function(){return se.current.useTransition()};T.version="18.3.1"});var je=Ke((mm,Hu)=>{"use strict";Hu.exports=Wu()});var ts=Ke(I=>{"use strict";function ro(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,l=e[r];if(0<Tr(l,t))e[r]=t,e[n]=l,n=r;else break e}}function Le(e){return e.length===0?null:e[0]}function Pr(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,l=e.length,o=l>>>1;r<o;){var i=2*(r+1)-1,u=e[i],s=i+1,c=e[s];if(0>Tr(u,n))s<l&&0>Tr(c,u)?(e[r]=c,e[s]=n,r=s):(e[r]=u,e[i]=n,r=i);else if(s<l&&0>Tr(c,n))e[r]=c,e[s]=n,r=s;else break e}}return t}function Tr(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Qu=performance,I.unstable_now=function(){return Qu.now()}):(eo=Date,Yu=eo.now(),I.unstable_now=function(){return eo.now()-Yu});var Qu,eo,Yu,Ue=[],it=[],uf=1,Ce=null,re=3,Rr=!1,zt=!1,Pn=!1,Xu=typeof setTimeout=="function"?setTimeout:null,Zu=typeof clearTimeout=="function"?clearTimeout:null,Ku=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function lo(e){for(var t=Le(it);t!==null;){if(t.callback===null)Pr(it);else if(t.startTime<=e)Pr(it),t.sortIndex=t.expirationTime,ro(Ue,t);else break;t=Le(it)}}function oo(e){if(Pn=!1,lo(e),!zt)if(Le(Ue)!==null)zt=!0,uo(io);else{var t=Le(it);t!==null&&so(oo,t.startTime-e)}}function io(e,t){zt=!1,Pn&&(Pn=!1,Zu(Rn),Rn=-1),Rr=!0;var n=re;try{for(lo(t),Ce=Le(Ue);Ce!==null&&(!(Ce.expirationTime>t)||e&&!es());){var r=Ce.callback;if(typeof r=="function"){Ce.callback=null,re=Ce.priorityLevel;var l=r(Ce.expirationTime<=t);t=I.unstable_now(),typeof l=="function"?Ce.callback=l:Ce===Le(Ue)&&Pr(Ue),lo(t)}else Pr(Ue);Ce=Le(Ue)}if(Ce!==null)var o=!0;else{var i=Le(it);i!==null&&so(oo,i.startTime-t),o=!1}return o}finally{Ce=null,re=n,Rr=!1}}var Lr=!1,zr=null,Rn=-1,Ju=5,qu=-1;function es(){return!(I.unstable_now()-qu<Ju)}function to(){if(zr!==null){var e=I.unstable_now();qu=e;var t=!0;try{t=zr(!0,e)}finally{t?zn():(Lr=!1,zr=null)}}else Lr=!1}var zn;typeof Ku=="function"?zn=function(){Ku(to)}:typeof MessageChannel<"u"?(no=new MessageChannel,Gu=no.port2,no.port1.onmessage=to,zn=function(){Gu.postMessage(null)}):zn=function(){Xu(to,0)};var no,Gu;function uo(e){zr=e,Lr||(Lr=!0,zn())}function so(e,t){Rn=Xu(function(){e(I.unstable_now())},t)}I.unstable_IdlePriority=5;I.unstable_ImmediatePriority=1;I.unstable_LowPriority=4;I.unstable_NormalPriority=3;I.unstable_Profiling=null;I.unstable_UserBlockingPriority=2;I.unstable_cancelCallback=function(e){e.callback=null};I.unstable_continueExecution=function(){zt||Rr||(zt=!0,uo(io))};I.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ju=0<e?Math.floor(1e3/e):5};I.unstable_getCurrentPriorityLevel=function(){return re};I.unstable_getFirstCallbackNode=function(){return Le(Ue)};I.unstable_next=function(e){switch(re){case 1:case 2:case 3:var t=3;break;default:t=re}var n=re;re=t;try{return e()}finally{re=n}};I.unstable_pauseExecution=function(){};I.unstable_requestPaint=function(){};I.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=re;re=e;try{return t()}finally{re=n}};I.unstable_scheduleCallback=function(e,t,n){var r=I.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=n+l,e={id:uf++,callback:t,priorityLevel:e,startTime:n,expirationTime:l,sortIndex:-1},n>r?(e.sortIndex=n,ro(it,e),Le(Ue)===null&&e===Le(it)&&(Pn?(Zu(Rn),Rn=-1):Pn=!0,so(oo,n-r))):(e.sortIndex=l,ro(Ue,e),zt||Rr||(zt=!0,uo(io))),e};I.unstable_shouldYield=es;I.unstable_wrapCallback=function(e){var t=re;return function(){var n=re;re=t;try{return e.apply(this,arguments)}finally{re=n}}}});var rs=Ke((hm,ns)=>{"use strict";ns.exports=ts()});var ud=Ke(Ee=>{"use strict";var sf=je(),ke=rs();function y(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ca=new Set,Jn={};function bt(e,t){gn(e,t),gn(e+"Capture",t)}function gn(e,t){for(Jn[e]=t,e=0;e<t.length;e++)ca.add(t[e])}var et=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Do=Object.prototype.hasOwnProperty,af=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ls={},os={};function cf(e){return Do.call(os,e)?!0:Do.call(ls,e)?!1:af.test(e)?os[e]=!0:(ls[e]=!0,!1)}function df(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function ff(e,t,n,r){if(t===null||typeof t>"u"||df(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function de(e,t,n,r,l,o,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=i}var te={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){te[e]=new de(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];te[t]=new de(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){te[e]=new de(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){te[e]=new de(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){te[e]=new de(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){te[e]=new de(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){te[e]=new de(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){te[e]=new de(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){te[e]=new de(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ci=/[\-:]([a-z])/g;function Ni(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ci,Ni);te[t]=new de(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ci,Ni);te[t]=new de(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ci,Ni);te[t]=new de(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){te[e]=new de(e,1,!1,e.toLowerCase(),null,!1,!1)});te.xlinkHref=new de("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){te[e]=new de(e,1,!1,e.toLowerCase(),null,!0,!0)});function _i(e,t,n,r){var l=te.hasOwnProperty(t)?te[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(ff(t,n,l,r)&&(n=null),r||l===null?cf(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var lt=sf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Dr=Symbol.for("react.element"),Xt=Symbol.for("react.portal"),Zt=Symbol.for("react.fragment"),Ti=Symbol.for("react.strict_mode"),Mo=Symbol.for("react.profiler"),da=Symbol.for("react.provider"),fa=Symbol.for("react.context"),zi=Symbol.for("react.forward_ref"),Io=Symbol.for("react.suspense"),Fo=Symbol.for("react.suspense_list"),Pi=Symbol.for("react.memo"),st=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var pa=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var is=Symbol.iterator;function Ln(e){return e===null||typeof e!="object"?null:(e=is&&e[is]||e["@@iterator"],typeof e=="function"?e:null)}var V=Object.assign,ao;function jn(e){if(ao===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);ao=t&&t[1]||""}return`
`+ao+e}var co=!1;function fo(e,t){if(!e||co)return"";co=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var l=c.stack.split(`
`),o=r.stack.split(`
`),i=l.length-1,u=o.length-1;1<=i&&0<=u&&l[i]!==o[u];)u--;for(;1<=i&&0<=u;i--,u--)if(l[i]!==o[u]){if(i!==1||u!==1)do if(i--,u--,0>u||l[i]!==o[u]){var s=`
`+l[i].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=i&&0<=u);break}}}finally{co=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?jn(e):""}function pf(e){switch(e.tag){case 5:return jn(e.type);case 16:return jn("Lazy");case 13:return jn("Suspense");case 19:return jn("SuspenseList");case 0:case 2:case 15:return e=fo(e.type,!1),e;case 11:return e=fo(e.type.render,!1),e;case 1:return e=fo(e.type,!0),e;default:return""}}function Oo(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Zt:return"Fragment";case Xt:return"Portal";case Mo:return"Profiler";case Ti:return"StrictMode";case Io:return"Suspense";case Fo:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case fa:return(e.displayName||"Context")+".Consumer";case da:return(e._context.displayName||"Context")+".Provider";case zi:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Pi:return t=e.displayName||null,t!==null?t:Oo(e.type)||"Memo";case st:t=e._payload,e=e._init;try{return Oo(e(t))}catch{}}return null}function mf(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Oo(t);case 8:return t===Ti?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function St(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ma(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function gf(e){var t=ma(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(i){r=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Mr(e){e._valueTracker||(e._valueTracker=gf(e))}function ga(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=ma(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function ul(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ao(e,t){var n=t.checked;return V({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function us(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=St(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ha(e,t){t=t.checked,t!=null&&_i(e,"checked",t,!1)}function $o(e,t){ha(e,t);var n=St(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?jo(e,t.type,n):t.hasOwnProperty("defaultValue")&&jo(e,t.type,St(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ss(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function jo(e,t,n){(t!=="number"||ul(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Un=Array.isArray;function an(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+St(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Uo(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(y(91));return V({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function as(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(y(92));if(Un(n)){if(1<n.length)throw Error(y(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:St(n)}}function ya(e,t){var n=St(t.value),r=St(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function cs(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function va(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function bo(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?va(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ir,xa=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ir=Ir||document.createElement("div"),Ir.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ir.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function qn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Vn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},hf=["Webkit","ms","Moz","O"];Object.keys(Vn).forEach(function(e){hf.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Vn[t]=Vn[e]})});function wa(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Vn.hasOwnProperty(e)&&Vn[e]?(""+t).trim():t+"px"}function ka(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=wa(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var yf=V({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Bo(e,t){if(t){if(yf[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(y(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(y(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(y(61))}if(t.style!=null&&typeof t.style!="object")throw Error(y(62))}}function Vo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Wo=null;function Ri(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ho=null,cn=null,dn=null;function ds(e){if(e=yr(e)){if(typeof Ho!="function")throw Error(y(280));var t=e.stateNode;t&&(t=Fl(t),Ho(e.stateNode,e.type,t))}}function Sa(e){cn?dn?dn.push(e):dn=[e]:cn=e}function Ea(){if(cn){var e=cn,t=dn;if(dn=cn=null,ds(e),t)for(e=0;e<t.length;e++)ds(t[e])}}function Ca(e,t){return e(t)}function Na(){}var po=!1;function _a(e,t,n){if(po)return e(t,n);po=!0;try{return Ca(e,t,n)}finally{po=!1,(cn!==null||dn!==null)&&(Na(),Ea())}}function er(e,t){var n=e.stateNode;if(n===null)return null;var r=Fl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(y(231,t,typeof n));return n}var Qo=!1;if(et)try{Kt={},Object.defineProperty(Kt,"passive",{get:function(){Qo=!0}}),window.addEventListener("test",Kt,Kt),window.removeEventListener("test",Kt,Kt)}catch{Qo=!1}var Kt;function vf(e,t,n,r,l,o,i,u,s){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(g){this.onError(g)}}var Wn=!1,sl=null,al=!1,Yo=null,xf={onError:function(e){Wn=!0,sl=e}};function wf(e,t,n,r,l,o,i,u,s){Wn=!1,sl=null,vf.apply(xf,arguments)}function kf(e,t,n,r,l,o,i,u,s){if(wf.apply(this,arguments),Wn){if(Wn){var c=sl;Wn=!1,sl=null}else throw Error(y(198));al||(al=!0,Yo=c)}}function Bt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Ta(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function fs(e){if(Bt(e)!==e)throw Error(y(188))}function Sf(e){var t=e.alternate;if(!t){if(t=Bt(e),t===null)throw Error(y(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var o=l.alternate;if(o===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===n)return fs(l),e;if(o===r)return fs(l),t;o=o.sibling}throw Error(y(188))}if(n.return!==r.return)n=l,r=o;else{for(var i=!1,u=l.child;u;){if(u===n){i=!0,n=l,r=o;break}if(u===r){i=!0,r=l,n=o;break}u=u.sibling}if(!i){for(u=o.child;u;){if(u===n){i=!0,n=o,r=l;break}if(u===r){i=!0,r=o,n=l;break}u=u.sibling}if(!i)throw Error(y(189))}}if(n.alternate!==r)throw Error(y(190))}if(n.tag!==3)throw Error(y(188));return n.stateNode.current===n?e:t}function za(e){return e=Sf(e),e!==null?Pa(e):null}function Pa(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Pa(e);if(t!==null)return t;e=e.sibling}return null}var Ra=ke.unstable_scheduleCallback,ps=ke.unstable_cancelCallback,Ef=ke.unstable_shouldYield,Cf=ke.unstable_requestPaint,H=ke.unstable_now,Nf=ke.unstable_getCurrentPriorityLevel,Li=ke.unstable_ImmediatePriority,La=ke.unstable_UserBlockingPriority,cl=ke.unstable_NormalPriority,_f=ke.unstable_LowPriority,Da=ke.unstable_IdlePriority,Ll=null,We=null;function Tf(e){if(We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(Ll,e,void 0,(e.current.flags&128)===128)}catch{}}var Oe=Math.clz32?Math.clz32:Rf,zf=Math.log,Pf=Math.LN2;function Rf(e){return e>>>=0,e===0?32:31-(zf(e)/Pf|0)|0}var Fr=64,Or=4194304;function bn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function dl(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,o=e.pingedLanes,i=n&268435455;if(i!==0){var u=i&~l;u!==0?r=bn(u):(o&=i,o!==0&&(r=bn(o)))}else i=n&~l,i!==0?r=bn(i):o!==0&&(r=bn(o));if(r===0)return 0;if(t!==0&&t!==r&&!(t&l)&&(l=r&-r,o=t&-t,l>=o||l===16&&(o&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Oe(t),l=1<<n,r|=e[n],t&=~l;return r}function Lf(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Df(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes;0<o;){var i=31-Oe(o),u=1<<i,s=l[i];s===-1?(!(u&n)||u&r)&&(l[i]=Lf(u,t)):s<=t&&(e.expiredLanes|=u),o&=~u}}function Ko(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Ma(){var e=Fr;return Fr<<=1,!(Fr&4194240)&&(Fr=64),e}function mo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function gr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Oe(t),e[t]=n}function Mf(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-Oe(n),o=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~o}}function Di(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Oe(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var D=0;function Ia(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Fa,Mi,Oa,Aa,$a,Go=!1,Ar=[],mt=null,gt=null,ht=null,tr=new Map,nr=new Map,ct=[],If="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ms(e,t){switch(e){case"focusin":case"focusout":mt=null;break;case"dragenter":case"dragleave":gt=null;break;case"mouseover":case"mouseout":ht=null;break;case"pointerover":case"pointerout":tr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":nr.delete(t.pointerId)}}function Dn(e,t,n,r,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[l]},t!==null&&(t=yr(t),t!==null&&Mi(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Ff(e,t,n,r,l){switch(t){case"focusin":return mt=Dn(mt,e,t,n,r,l),!0;case"dragenter":return gt=Dn(gt,e,t,n,r,l),!0;case"mouseover":return ht=Dn(ht,e,t,n,r,l),!0;case"pointerover":var o=l.pointerId;return tr.set(o,Dn(tr.get(o)||null,e,t,n,r,l)),!0;case"gotpointercapture":return o=l.pointerId,nr.set(o,Dn(nr.get(o)||null,e,t,n,r,l)),!0}return!1}function ja(e){var t=Lt(e.target);if(t!==null){var n=Bt(t);if(n!==null){if(t=n.tag,t===13){if(t=Ta(n),t!==null){e.blockedOn=t,$a(e.priority,function(){Oa(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Zr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Xo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Wo=r,n.target.dispatchEvent(r),Wo=null}else return t=yr(n),t!==null&&Mi(t),e.blockedOn=n,!1;t.shift()}return!0}function gs(e,t,n){Zr(e)&&n.delete(t)}function Of(){Go=!1,mt!==null&&Zr(mt)&&(mt=null),gt!==null&&Zr(gt)&&(gt=null),ht!==null&&Zr(ht)&&(ht=null),tr.forEach(gs),nr.forEach(gs)}function Mn(e,t){e.blockedOn===t&&(e.blockedOn=null,Go||(Go=!0,ke.unstable_scheduleCallback(ke.unstable_NormalPriority,Of)))}function rr(e){function t(l){return Mn(l,e)}if(0<Ar.length){Mn(Ar[0],e);for(var n=1;n<Ar.length;n++){var r=Ar[n];r.blockedOn===e&&(r.blockedOn=null)}}for(mt!==null&&Mn(mt,e),gt!==null&&Mn(gt,e),ht!==null&&Mn(ht,e),tr.forEach(t),nr.forEach(t),n=0;n<ct.length;n++)r=ct[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<ct.length&&(n=ct[0],n.blockedOn===null);)ja(n),n.blockedOn===null&&ct.shift()}var fn=lt.ReactCurrentBatchConfig,fl=!0;function Af(e,t,n,r){var l=D,o=fn.transition;fn.transition=null;try{D=1,Ii(e,t,n,r)}finally{D=l,fn.transition=o}}function $f(e,t,n,r){var l=D,o=fn.transition;fn.transition=null;try{D=4,Ii(e,t,n,r)}finally{D=l,fn.transition=o}}function Ii(e,t,n,r){if(fl){var l=Xo(e,t,n,r);if(l===null)ko(e,t,r,pl,n),ms(e,r);else if(Ff(l,e,t,n,r))r.stopPropagation();else if(ms(e,r),t&4&&-1<If.indexOf(e)){for(;l!==null;){var o=yr(l);if(o!==null&&Fa(o),o=Xo(e,t,n,r),o===null&&ko(e,t,r,pl,n),o===l)break;l=o}l!==null&&r.stopPropagation()}else ko(e,t,r,null,n)}}var pl=null;function Xo(e,t,n,r){if(pl=null,e=Ri(r),e=Lt(e),e!==null)if(t=Bt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Ta(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return pl=e,null}function Ua(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Nf()){case Li:return 1;case La:return 4;case cl:case _f:return 16;case Da:return 536870912;default:return 16}default:return 16}}var ft=null,Fi=null,Jr=null;function ba(){if(Jr)return Jr;var e,t=Fi,n=t.length,r,l="value"in ft?ft.value:ft.textContent,o=l.length;for(e=0;e<n&&t[e]===l[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===l[o-r];r++);return Jr=l.slice(e,1<r?1-r:void 0)}function qr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function $r(){return!0}function hs(){return!1}function Se(e){function t(n,r,l,o,i){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(n=e[u],this[u]=n?n(o):o[u]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?$r:hs,this.isPropagationStopped=hs,this}return V(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=$r)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=$r)},persist:function(){},isPersistent:$r}),t}var Sn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Oi=Se(Sn),hr=V({},Sn,{view:0,detail:0}),jf=Se(hr),go,ho,In,Dl=V({},hr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ai,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==In&&(In&&e.type==="mousemove"?(go=e.screenX-In.screenX,ho=e.screenY-In.screenY):ho=go=0,In=e),go)},movementY:function(e){return"movementY"in e?e.movementY:ho}}),ys=Se(Dl),Uf=V({},Dl,{dataTransfer:0}),bf=Se(Uf),Bf=V({},hr,{relatedTarget:0}),yo=Se(Bf),Vf=V({},Sn,{animationName:0,elapsedTime:0,pseudoElement:0}),Wf=Se(Vf),Hf=V({},Sn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Qf=Se(Hf),Yf=V({},Sn,{data:0}),vs=Se(Yf),Kf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Xf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Zf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Xf[e])?!!t[e]:!1}function Ai(){return Zf}var Jf=V({},hr,{key:function(e){if(e.key){var t=Kf[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=qr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Gf[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ai,charCode:function(e){return e.type==="keypress"?qr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?qr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),qf=Se(Jf),ep=V({},Dl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xs=Se(ep),tp=V({},hr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ai}),np=Se(tp),rp=V({},Sn,{propertyName:0,elapsedTime:0,pseudoElement:0}),lp=Se(rp),op=V({},Dl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ip=Se(op),up=[9,13,27,32],$i=et&&"CompositionEvent"in window,Hn=null;et&&"documentMode"in document&&(Hn=document.documentMode);var sp=et&&"TextEvent"in window&&!Hn,Ba=et&&(!$i||Hn&&8<Hn&&11>=Hn),ws=" ",ks=!1;function Va(e,t){switch(e){case"keyup":return up.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wa(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Jt=!1;function ap(e,t){switch(e){case"compositionend":return Wa(t);case"keypress":return t.which!==32?null:(ks=!0,ws);case"textInput":return e=t.data,e===ws&&ks?null:e;default:return null}}function cp(e,t){if(Jt)return e==="compositionend"||!$i&&Va(e,t)?(e=ba(),Jr=Fi=ft=null,Jt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ba&&t.locale!=="ko"?null:t.data;default:return null}}var dp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ss(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!dp[e.type]:t==="textarea"}function Ha(e,t,n,r){Sa(r),t=ml(t,"onChange"),0<t.length&&(n=new Oi("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Qn=null,lr=null;function fp(e){nc(e,0)}function Ml(e){var t=tn(e);if(ga(t))return e}function pp(e,t){if(e==="change")return t}var Qa=!1;et&&(et?(Ur="oninput"in document,Ur||(vo=document.createElement("div"),vo.setAttribute("oninput","return;"),Ur=typeof vo.oninput=="function"),jr=Ur):jr=!1,Qa=jr&&(!document.documentMode||9<document.documentMode));var jr,Ur,vo;function Es(){Qn&&(Qn.detachEvent("onpropertychange",Ya),lr=Qn=null)}function Ya(e){if(e.propertyName==="value"&&Ml(lr)){var t=[];Ha(t,lr,e,Ri(e)),_a(fp,t)}}function mp(e,t,n){e==="focusin"?(Es(),Qn=t,lr=n,Qn.attachEvent("onpropertychange",Ya)):e==="focusout"&&Es()}function gp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ml(lr)}function hp(e,t){if(e==="click")return Ml(t)}function yp(e,t){if(e==="input"||e==="change")return Ml(t)}function vp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var $e=typeof Object.is=="function"?Object.is:vp;function or(e,t){if($e(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!Do.call(t,l)||!$e(e[l],t[l]))return!1}return!0}function Cs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ns(e,t){var n=Cs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Cs(n)}}function Ka(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ka(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ga(){for(var e=window,t=ul();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ul(e.document)}return t}function ji(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function xp(e){var t=Ga(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Ka(n.ownerDocument.documentElement,n)){if(r!==null&&ji(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,o=Math.min(r.start,l);r=r.end===void 0?o:Math.min(r.end,l),!e.extend&&o>r&&(l=r,r=o,o=l),l=Ns(n,o);var i=Ns(n,r);l&&i&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var wp=et&&"documentMode"in document&&11>=document.documentMode,qt=null,Zo=null,Yn=null,Jo=!1;function _s(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Jo||qt==null||qt!==ul(r)||(r=qt,"selectionStart"in r&&ji(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Yn&&or(Yn,r)||(Yn=r,r=ml(Zo,"onSelect"),0<r.length&&(t=new Oi("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=qt)))}function br(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var en={animationend:br("Animation","AnimationEnd"),animationiteration:br("Animation","AnimationIteration"),animationstart:br("Animation","AnimationStart"),transitionend:br("Transition","TransitionEnd")},xo={},Xa={};et&&(Xa=document.createElement("div").style,"AnimationEvent"in window||(delete en.animationend.animation,delete en.animationiteration.animation,delete en.animationstart.animation),"TransitionEvent"in window||delete en.transitionend.transition);function Il(e){if(xo[e])return xo[e];if(!en[e])return e;var t=en[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Xa)return xo[e]=t[n];return e}var Za=Il("animationend"),Ja=Il("animationiteration"),qa=Il("animationstart"),ec=Il("transitionend"),tc=new Map,Ts="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ct(e,t){tc.set(e,t),bt(t,[e])}for(Br=0;Br<Ts.length;Br++)Vr=Ts[Br],zs=Vr.toLowerCase(),Ps=Vr[0].toUpperCase()+Vr.slice(1),Ct(zs,"on"+Ps);var Vr,zs,Ps,Br;Ct(Za,"onAnimationEnd");Ct(Ja,"onAnimationIteration");Ct(qa,"onAnimationStart");Ct("dblclick","onDoubleClick");Ct("focusin","onFocus");Ct("focusout","onBlur");Ct(ec,"onTransitionEnd");gn("onMouseEnter",["mouseout","mouseover"]);gn("onMouseLeave",["mouseout","mouseover"]);gn("onPointerEnter",["pointerout","pointerover"]);gn("onPointerLeave",["pointerout","pointerover"]);bt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));bt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));bt("onBeforeInput",["compositionend","keypress","textInput","paste"]);bt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));bt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));bt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Bn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),kp=new Set("cancel close invalid load scroll toggle".split(" ").concat(Bn));function Rs(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,kf(r,t,void 0,e),e.currentTarget=null}function nc(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var u=r[i],s=u.instance,c=u.currentTarget;if(u=u.listener,s!==o&&l.isPropagationStopped())break e;Rs(l,u,c),o=s}else for(i=0;i<r.length;i++){if(u=r[i],s=u.instance,c=u.currentTarget,u=u.listener,s!==o&&l.isPropagationStopped())break e;Rs(l,u,c),o=s}}}if(al)throw e=Yo,al=!1,Yo=null,e}function O(e,t){var n=t[ri];n===void 0&&(n=t[ri]=new Set);var r=e+"__bubble";n.has(r)||(rc(t,e,2,!1),n.add(r))}function wo(e,t,n){var r=0;t&&(r|=4),rc(n,e,r,t)}var Wr="_reactListening"+Math.random().toString(36).slice(2);function ir(e){if(!e[Wr]){e[Wr]=!0,ca.forEach(function(n){n!=="selectionchange"&&(kp.has(n)||wo(n,!1,e),wo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Wr]||(t[Wr]=!0,wo("selectionchange",!1,t))}}function rc(e,t,n,r){switch(Ua(t)){case 1:var l=Af;break;case 4:l=$f;break;default:l=Ii}n=l.bind(null,t,n,e),l=void 0,!Qo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function ko(e,t,n,r,l){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var u=r.stateNode.containerInfo;if(u===l||u.nodeType===8&&u.parentNode===l)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&(s=i.stateNode.containerInfo,s===l||s.nodeType===8&&s.parentNode===l))return;i=i.return}for(;u!==null;){if(i=Lt(u),i===null)return;if(s=i.tag,s===5||s===6){r=o=i;continue e}u=u.parentNode}}r=r.return}_a(function(){var c=o,g=Ri(n),p=[];e:{var m=tc.get(e);if(m!==void 0){var v=Oi,x=e;switch(e){case"keypress":if(qr(n)===0)break e;case"keydown":case"keyup":v=qf;break;case"focusin":x="focus",v=yo;break;case"focusout":x="blur",v=yo;break;case"beforeblur":case"afterblur":v=yo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=ys;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=bf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=np;break;case Za:case Ja:case qa:v=Wf;break;case ec:v=lp;break;case"scroll":v=jf;break;case"wheel":v=ip;break;case"copy":case"cut":case"paste":v=Qf;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=xs}var S=(t&4)!==0,M=!S&&e==="scroll",d=S?m!==null?m+"Capture":null:m;S=[];for(var a=c,f;a!==null;){f=a;var h=f.stateNode;if(f.tag===5&&h!==null&&(f=h,d!==null&&(h=er(a,d),h!=null&&S.push(ur(a,h,f)))),M)break;a=a.return}0<S.length&&(m=new v(m,x,null,n,g),p.push({event:m,listeners:S}))}}if(!(t&7)){e:{if(m=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",m&&n!==Wo&&(x=n.relatedTarget||n.fromElement)&&(Lt(x)||x[tt]))break e;if((v||m)&&(m=g.window===g?g:(m=g.ownerDocument)?m.defaultView||m.parentWindow:window,v?(x=n.relatedTarget||n.toElement,v=c,x=x?Lt(x):null,x!==null&&(M=Bt(x),x!==M||x.tag!==5&&x.tag!==6)&&(x=null)):(v=null,x=c),v!==x)){if(S=ys,h="onMouseLeave",d="onMouseEnter",a="mouse",(e==="pointerout"||e==="pointerover")&&(S=xs,h="onPointerLeave",d="onPointerEnter",a="pointer"),M=v==null?m:tn(v),f=x==null?m:tn(x),m=new S(h,a+"leave",v,n,g),m.target=M,m.relatedTarget=f,h=null,Lt(g)===c&&(S=new S(d,a+"enter",x,n,g),S.target=f,S.relatedTarget=M,h=S),M=h,v&&x)t:{for(S=v,d=x,a=0,f=S;f;f=Gt(f))a++;for(f=0,h=d;h;h=Gt(h))f++;for(;0<a-f;)S=Gt(S),a--;for(;0<f-a;)d=Gt(d),f--;for(;a--;){if(S===d||d!==null&&S===d.alternate)break t;S=Gt(S),d=Gt(d)}S=null}else S=null;v!==null&&Ls(p,m,v,S,!1),x!==null&&M!==null&&Ls(p,M,x,S,!0)}}e:{if(m=c?tn(c):window,v=m.nodeName&&m.nodeName.toLowerCase(),v==="select"||v==="input"&&m.type==="file")var w=pp;else if(Ss(m))if(Qa)w=yp;else{w=gp;var C=mp}else(v=m.nodeName)&&v.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(w=hp);if(w&&(w=w(e,c))){Ha(p,w,n,g);break e}C&&C(e,m,c),e==="focusout"&&(C=m._wrapperState)&&C.controlled&&m.type==="number"&&jo(m,"number",m.value)}switch(C=c?tn(c):window,e){case"focusin":(Ss(C)||C.contentEditable==="true")&&(qt=C,Zo=c,Yn=null);break;case"focusout":Yn=Zo=qt=null;break;case"mousedown":Jo=!0;break;case"contextmenu":case"mouseup":case"dragend":Jo=!1,_s(p,n,g);break;case"selectionchange":if(wp)break;case"keydown":case"keyup":_s(p,n,g)}var N;if($i)e:{switch(e){case"compositionstart":var _="onCompositionStart";break e;case"compositionend":_="onCompositionEnd";break e;case"compositionupdate":_="onCompositionUpdate";break e}_=void 0}else Jt?Va(e,n)&&(_="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(_="onCompositionStart");_&&(Ba&&n.locale!=="ko"&&(Jt||_!=="onCompositionStart"?_==="onCompositionEnd"&&Jt&&(N=ba()):(ft=g,Fi="value"in ft?ft.value:ft.textContent,Jt=!0)),C=ml(c,_),0<C.length&&(_=new vs(_,e,null,n,g),p.push({event:_,listeners:C}),N?_.data=N:(N=Wa(n),N!==null&&(_.data=N)))),(N=sp?ap(e,n):cp(e,n))&&(c=ml(c,"onBeforeInput"),0<c.length&&(g=new vs("onBeforeInput","beforeinput",null,n,g),p.push({event:g,listeners:c}),g.data=N))}nc(p,t)})}function ur(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ml(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,o=l.stateNode;l.tag===5&&o!==null&&(l=o,o=er(e,n),o!=null&&r.unshift(ur(e,o,l)),o=er(e,t),o!=null&&r.push(ur(e,o,l))),e=e.return}return r}function Gt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Ls(e,t,n,r,l){for(var o=t._reactName,i=[];n!==null&&n!==r;){var u=n,s=u.alternate,c=u.stateNode;if(s!==null&&s===r)break;u.tag===5&&c!==null&&(u=c,l?(s=er(n,o),s!=null&&i.unshift(ur(n,s,u))):l||(s=er(n,o),s!=null&&i.push(ur(n,s,u)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var Sp=/\r\n?/g,Ep=/\u0000|\uFFFD/g;function Ds(e){return(typeof e=="string"?e:""+e).replace(Sp,`
`).replace(Ep,"")}function Hr(e,t,n){if(t=Ds(t),Ds(e)!==t&&n)throw Error(y(425))}function gl(){}var qo=null,ei=null;function ti(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ni=typeof setTimeout=="function"?setTimeout:void 0,Cp=typeof clearTimeout=="function"?clearTimeout:void 0,Ms=typeof Promise=="function"?Promise:void 0,Np=typeof queueMicrotask=="function"?queueMicrotask:typeof Ms<"u"?function(e){return Ms.resolve(null).then(e).catch(_p)}:ni;function _p(e){setTimeout(function(){throw e})}function So(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),rr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);rr(t)}function yt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Is(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var En=Math.random().toString(36).slice(2),Ve="__reactFiber$"+En,sr="__reactProps$"+En,tt="__reactContainer$"+En,ri="__reactEvents$"+En,Tp="__reactListeners$"+En,zp="__reactHandles$"+En;function Lt(e){var t=e[Ve];if(t)return t;for(var n=e.parentNode;n;){if(t=n[tt]||n[Ve]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Is(e);e!==null;){if(n=e[Ve])return n;e=Is(e)}return t}e=n,n=e.parentNode}return null}function yr(e){return e=e[Ve]||e[tt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function tn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(y(33))}function Fl(e){return e[sr]||null}var li=[],nn=-1;function Nt(e){return{current:e}}function A(e){0>nn||(e.current=li[nn],li[nn]=null,nn--)}function F(e,t){nn++,li[nn]=e.current,e.current=t}var Et={},ue=Nt(Et),me=Nt(!1),Ot=Et;function hn(e,t){var n=e.type.contextTypes;if(!n)return Et;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},o;for(o in n)l[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function ge(e){return e=e.childContextTypes,e!=null}function hl(){A(me),A(ue)}function Fs(e,t,n){if(ue.current!==Et)throw Error(y(168));F(ue,t),F(me,n)}function lc(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(y(108,mf(e)||"Unknown",l));return V({},n,r)}function yl(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Et,Ot=ue.current,F(ue,e),F(me,me.current),!0}function Os(e,t,n){var r=e.stateNode;if(!r)throw Error(y(169));n?(e=lc(e,t,Ot),r.__reactInternalMemoizedMergedChildContext=e,A(me),A(ue),F(ue,e)):A(me),F(me,n)}var Xe=null,Ol=!1,Eo=!1;function oc(e){Xe===null?Xe=[e]:Xe.push(e)}function Pp(e){Ol=!0,oc(e)}function _t(){if(!Eo&&Xe!==null){Eo=!0;var e=0,t=D;try{var n=Xe;for(D=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Xe=null,Ol=!1}catch(l){throw Xe!==null&&(Xe=Xe.slice(e+1)),Ra(Li,_t),l}finally{D=t,Eo=!1}}return null}var rn=[],ln=0,vl=null,xl=0,Ne=[],_e=0,At=null,Ze=1,Je="";function Pt(e,t){rn[ln++]=xl,rn[ln++]=vl,vl=e,xl=t}function ic(e,t,n){Ne[_e++]=Ze,Ne[_e++]=Je,Ne[_e++]=At,At=e;var r=Ze;e=Je;var l=32-Oe(r)-1;r&=~(1<<l),n+=1;var o=32-Oe(t)+l;if(30<o){var i=l-l%5;o=(r&(1<<i)-1).toString(32),r>>=i,l-=i,Ze=1<<32-Oe(t)+l|n<<l|r,Je=o+e}else Ze=1<<o|n<<l|r,Je=e}function Ui(e){e.return!==null&&(Pt(e,1),ic(e,1,0))}function bi(e){for(;e===vl;)vl=rn[--ln],rn[ln]=null,xl=rn[--ln],rn[ln]=null;for(;e===At;)At=Ne[--_e],Ne[_e]=null,Je=Ne[--_e],Ne[_e]=null,Ze=Ne[--_e],Ne[_e]=null}var we=null,xe=null,j=!1,Fe=null;function uc(e,t){var n=Te(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function As(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,we=e,xe=yt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,we=e,xe=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=At!==null?{id:Ze,overflow:Je}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Te(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,we=e,xe=null,!0):!1;default:return!1}}function oi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function ii(e){if(j){var t=xe;if(t){var n=t;if(!As(e,t)){if(oi(e))throw Error(y(418));t=yt(n.nextSibling);var r=we;t&&As(e,t)?uc(r,n):(e.flags=e.flags&-4097|2,j=!1,we=e)}}else{if(oi(e))throw Error(y(418));e.flags=e.flags&-4097|2,j=!1,we=e}}}function $s(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;we=e}function Qr(e){if(e!==we)return!1;if(!j)return $s(e),j=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!ti(e.type,e.memoizedProps)),t&&(t=xe)){if(oi(e))throw sc(),Error(y(418));for(;t;)uc(e,t),t=yt(t.nextSibling)}if($s(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(y(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){xe=yt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}xe=null}}else xe=we?yt(e.stateNode.nextSibling):null;return!0}function sc(){for(var e=xe;e;)e=yt(e.nextSibling)}function yn(){xe=we=null,j=!1}function Bi(e){Fe===null?Fe=[e]:Fe.push(e)}var Rp=lt.ReactCurrentBatchConfig;function Fn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(y(309));var r=n.stateNode}if(!r)throw Error(y(147,e));var l=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(i){var u=l.refs;i===null?delete u[o]:u[o]=i},t._stringRef=o,t)}if(typeof e!="string")throw Error(y(284));if(!n._owner)throw Error(y(290,e))}return e}function Yr(e,t){throw e=Object.prototype.toString.call(t),Error(y(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function js(e){var t=e._init;return t(e._payload)}function ac(e){function t(d,a){if(e){var f=d.deletions;f===null?(d.deletions=[a],d.flags|=16):f.push(a)}}function n(d,a){if(!e)return null;for(;a!==null;)t(d,a),a=a.sibling;return null}function r(d,a){for(d=new Map;a!==null;)a.key!==null?d.set(a.key,a):d.set(a.index,a),a=a.sibling;return d}function l(d,a){return d=kt(d,a),d.index=0,d.sibling=null,d}function o(d,a,f){return d.index=f,e?(f=d.alternate,f!==null?(f=f.index,f<a?(d.flags|=2,a):f):(d.flags|=2,a)):(d.flags|=1048576,a)}function i(d){return e&&d.alternate===null&&(d.flags|=2),d}function u(d,a,f,h){return a===null||a.tag!==6?(a=Ro(f,d.mode,h),a.return=d,a):(a=l(a,f),a.return=d,a)}function s(d,a,f,h){var w=f.type;return w===Zt?g(d,a,f.props.children,h,f.key):a!==null&&(a.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===st&&js(w)===a.type)?(h=l(a,f.props),h.ref=Fn(d,a,f),h.return=d,h):(h=il(f.type,f.key,f.props,null,d.mode,h),h.ref=Fn(d,a,f),h.return=d,h)}function c(d,a,f,h){return a===null||a.tag!==4||a.stateNode.containerInfo!==f.containerInfo||a.stateNode.implementation!==f.implementation?(a=Lo(f,d.mode,h),a.return=d,a):(a=l(a,f.children||[]),a.return=d,a)}function g(d,a,f,h,w){return a===null||a.tag!==7?(a=Ft(f,d.mode,h,w),a.return=d,a):(a=l(a,f),a.return=d,a)}function p(d,a,f){if(typeof a=="string"&&a!==""||typeof a=="number")return a=Ro(""+a,d.mode,f),a.return=d,a;if(typeof a=="object"&&a!==null){switch(a.$$typeof){case Dr:return f=il(a.type,a.key,a.props,null,d.mode,f),f.ref=Fn(d,null,a),f.return=d,f;case Xt:return a=Lo(a,d.mode,f),a.return=d,a;case st:var h=a._init;return p(d,h(a._payload),f)}if(Un(a)||Ln(a))return a=Ft(a,d.mode,f,null),a.return=d,a;Yr(d,a)}return null}function m(d,a,f,h){var w=a!==null?a.key:null;if(typeof f=="string"&&f!==""||typeof f=="number")return w!==null?null:u(d,a,""+f,h);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Dr:return f.key===w?s(d,a,f,h):null;case Xt:return f.key===w?c(d,a,f,h):null;case st:return w=f._init,m(d,a,w(f._payload),h)}if(Un(f)||Ln(f))return w!==null?null:g(d,a,f,h,null);Yr(d,f)}return null}function v(d,a,f,h,w){if(typeof h=="string"&&h!==""||typeof h=="number")return d=d.get(f)||null,u(a,d,""+h,w);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Dr:return d=d.get(h.key===null?f:h.key)||null,s(a,d,h,w);case Xt:return d=d.get(h.key===null?f:h.key)||null,c(a,d,h,w);case st:var C=h._init;return v(d,a,f,C(h._payload),w)}if(Un(h)||Ln(h))return d=d.get(f)||null,g(a,d,h,w,null);Yr(a,h)}return null}function x(d,a,f,h){for(var w=null,C=null,N=a,_=a=0,Y=null;N!==null&&_<f.length;_++){N.index>_?(Y=N,N=null):Y=N.sibling;var P=m(d,N,f[_],h);if(P===null){N===null&&(N=Y);break}e&&N&&P.alternate===null&&t(d,N),a=o(P,a,_),C===null?w=P:C.sibling=P,C=P,N=Y}if(_===f.length)return n(d,N),j&&Pt(d,_),w;if(N===null){for(;_<f.length;_++)N=p(d,f[_],h),N!==null&&(a=o(N,a,_),C===null?w=N:C.sibling=N,C=N);return j&&Pt(d,_),w}for(N=r(d,N);_<f.length;_++)Y=v(N,d,_,f[_],h),Y!==null&&(e&&Y.alternate!==null&&N.delete(Y.key===null?_:Y.key),a=o(Y,a,_),C===null?w=Y:C.sibling=Y,C=Y);return e&&N.forEach(function(ot){return t(d,ot)}),j&&Pt(d,_),w}function S(d,a,f,h){var w=Ln(f);if(typeof w!="function")throw Error(y(150));if(f=w.call(f),f==null)throw Error(y(151));for(var C=w=null,N=a,_=a=0,Y=null,P=f.next();N!==null&&!P.done;_++,P=f.next()){N.index>_?(Y=N,N=null):Y=N.sibling;var ot=m(d,N,P.value,h);if(ot===null){N===null&&(N=Y);break}e&&N&&ot.alternate===null&&t(d,N),a=o(ot,a,_),C===null?w=ot:C.sibling=ot,C=ot,N=Y}if(P.done)return n(d,N),j&&Pt(d,_),w;if(N===null){for(;!P.done;_++,P=f.next())P=p(d,P.value,h),P!==null&&(a=o(P,a,_),C===null?w=P:C.sibling=P,C=P);return j&&Pt(d,_),w}for(N=r(d,N);!P.done;_++,P=f.next())P=v(N,d,_,P.value,h),P!==null&&(e&&P.alternate!==null&&N.delete(P.key===null?_:P.key),a=o(P,a,_),C===null?w=P:C.sibling=P,C=P);return e&&N.forEach(function($d){return t(d,$d)}),j&&Pt(d,_),w}function M(d,a,f,h){if(typeof f=="object"&&f!==null&&f.type===Zt&&f.key===null&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case Dr:e:{for(var w=f.key,C=a;C!==null;){if(C.key===w){if(w=f.type,w===Zt){if(C.tag===7){n(d,C.sibling),a=l(C,f.props.children),a.return=d,d=a;break e}}else if(C.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===st&&js(w)===C.type){n(d,C.sibling),a=l(C,f.props),a.ref=Fn(d,C,f),a.return=d,d=a;break e}n(d,C);break}else t(d,C);C=C.sibling}f.type===Zt?(a=Ft(f.props.children,d.mode,h,f.key),a.return=d,d=a):(h=il(f.type,f.key,f.props,null,d.mode,h),h.ref=Fn(d,a,f),h.return=d,d=h)}return i(d);case Xt:e:{for(C=f.key;a!==null;){if(a.key===C)if(a.tag===4&&a.stateNode.containerInfo===f.containerInfo&&a.stateNode.implementation===f.implementation){n(d,a.sibling),a=l(a,f.children||[]),a.return=d,d=a;break e}else{n(d,a);break}else t(d,a);a=a.sibling}a=Lo(f,d.mode,h),a.return=d,d=a}return i(d);case st:return C=f._init,M(d,a,C(f._payload),h)}if(Un(f))return x(d,a,f,h);if(Ln(f))return S(d,a,f,h);Yr(d,f)}return typeof f=="string"&&f!==""||typeof f=="number"?(f=""+f,a!==null&&a.tag===6?(n(d,a.sibling),a=l(a,f),a.return=d,d=a):(n(d,a),a=Ro(f,d.mode,h),a.return=d,d=a),i(d)):n(d,a)}return M}var vn=ac(!0),cc=ac(!1),wl=Nt(null),kl=null,on=null,Vi=null;function Wi(){Vi=on=kl=null}function Hi(e){var t=wl.current;A(wl),e._currentValue=t}function ui(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function pn(e,t){kl=e,Vi=on=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(pe=!0),e.firstContext=null)}function Pe(e){var t=e._currentValue;if(Vi!==e)if(e={context:e,memoizedValue:t,next:null},on===null){if(kl===null)throw Error(y(308));on=e,kl.dependencies={lanes:0,firstContext:e}}else on=on.next=e;return t}var Dt=null;function Qi(e){Dt===null?Dt=[e]:Dt.push(e)}function dc(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,Qi(t)):(n.next=l.next,l.next=n),t.interleaved=n,nt(e,r)}function nt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var at=!1;function Yi(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function fc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function qe(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function vt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,L&2){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,nt(e,n)}return l=r.interleaved,l===null?(t.next=t,Qi(r)):(t.next=l.next,l.next=t),r.interleaved=t,nt(e,n)}function el(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Di(e,n)}}function Us(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?l=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?l=o=t:o=o.next=t}else l=o=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Sl(e,t,n,r){var l=e.updateQueue;at=!1;var o=l.firstBaseUpdate,i=l.lastBaseUpdate,u=l.shared.pending;if(u!==null){l.shared.pending=null;var s=u,c=s.next;s.next=null,i===null?o=c:i.next=c,i=s;var g=e.alternate;g!==null&&(g=g.updateQueue,u=g.lastBaseUpdate,u!==i&&(u===null?g.firstBaseUpdate=c:u.next=c,g.lastBaseUpdate=s))}if(o!==null){var p=l.baseState;i=0,g=c=s=null,u=o;do{var m=u.lane,v=u.eventTime;if((r&m)===m){g!==null&&(g=g.next={eventTime:v,lane:0,tag:u.tag,payload:u.payload,callback:u.callback,next:null});e:{var x=e,S=u;switch(m=t,v=n,S.tag){case 1:if(x=S.payload,typeof x=="function"){p=x.call(v,p,m);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=S.payload,m=typeof x=="function"?x.call(v,p,m):x,m==null)break e;p=V({},p,m);break e;case 2:at=!0}}u.callback!==null&&u.lane!==0&&(e.flags|=64,m=l.effects,m===null?l.effects=[u]:m.push(u))}else v={eventTime:v,lane:m,tag:u.tag,payload:u.payload,callback:u.callback,next:null},g===null?(c=g=v,s=p):g=g.next=v,i|=m;if(u=u.next,u===null){if(u=l.shared.pending,u===null)break;m=u,u=m.next,m.next=null,l.lastBaseUpdate=m,l.shared.pending=null}}while(!0);if(g===null&&(s=p),l.baseState=s,l.firstBaseUpdate=c,l.lastBaseUpdate=g,t=l.shared.interleaved,t!==null){l=t;do i|=l.lane,l=l.next;while(l!==t)}else o===null&&(l.shared.lanes=0);jt|=i,e.lanes=i,e.memoizedState=p}}function bs(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(y(191,l));l.call(r)}}}var vr={},He=Nt(vr),ar=Nt(vr),cr=Nt(vr);function Mt(e){if(e===vr)throw Error(y(174));return e}function Ki(e,t){switch(F(cr,t),F(ar,e),F(He,vr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:bo(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=bo(t,e)}A(He),F(He,t)}function xn(){A(He),A(ar),A(cr)}function pc(e){Mt(cr.current);var t=Mt(He.current),n=bo(t,e.type);t!==n&&(F(ar,e),F(He,n))}function Gi(e){ar.current===e&&(A(He),A(ar))}var b=Nt(0);function El(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Co=[];function Xi(){for(var e=0;e<Co.length;e++)Co[e]._workInProgressVersionPrimary=null;Co.length=0}var tl=lt.ReactCurrentDispatcher,No=lt.ReactCurrentBatchConfig,$t=0,B=null,G=null,Z=null,Cl=!1,Kn=!1,dr=0,Lp=0;function le(){throw Error(y(321))}function Zi(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!$e(e[n],t[n]))return!1;return!0}function Ji(e,t,n,r,l,o){if($t=o,B=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,tl.current=e===null||e.memoizedState===null?Fp:Op,e=n(r,l),Kn){o=0;do{if(Kn=!1,dr=0,25<=o)throw Error(y(301));o+=1,Z=G=null,t.updateQueue=null,tl.current=Ap,e=n(r,l)}while(Kn)}if(tl.current=Nl,t=G!==null&&G.next!==null,$t=0,Z=G=B=null,Cl=!1,t)throw Error(y(300));return e}function qi(){var e=dr!==0;return dr=0,e}function Be(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Z===null?B.memoizedState=Z=e:Z=Z.next=e,Z}function Re(){if(G===null){var e=B.alternate;e=e!==null?e.memoizedState:null}else e=G.next;var t=Z===null?B.memoizedState:Z.next;if(t!==null)Z=t,G=e;else{if(e===null)throw Error(y(310));G=e,e={memoizedState:G.memoizedState,baseState:G.baseState,baseQueue:G.baseQueue,queue:G.queue,next:null},Z===null?B.memoizedState=Z=e:Z=Z.next=e}return Z}function fr(e,t){return typeof t=="function"?t(e):t}function _o(e){var t=Re(),n=t.queue;if(n===null)throw Error(y(311));n.lastRenderedReducer=e;var r=G,l=r.baseQueue,o=n.pending;if(o!==null){if(l!==null){var i=l.next;l.next=o.next,o.next=i}r.baseQueue=l=o,n.pending=null}if(l!==null){o=l.next,r=r.baseState;var u=i=null,s=null,c=o;do{var g=c.lane;if(($t&g)===g)s!==null&&(s=s.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var p={lane:g,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};s===null?(u=s=p,i=r):s=s.next=p,B.lanes|=g,jt|=g}c=c.next}while(c!==null&&c!==o);s===null?i=r:s.next=u,$e(r,t.memoizedState)||(pe=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do o=l.lane,B.lanes|=o,jt|=o,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function To(e){var t=Re(),n=t.queue;if(n===null)throw Error(y(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,o=t.memoizedState;if(l!==null){n.pending=null;var i=l=l.next;do o=e(o,i.action),i=i.next;while(i!==l);$e(o,t.memoizedState)||(pe=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function mc(){}function gc(e,t){var n=B,r=Re(),l=t(),o=!$e(r.memoizedState,l);if(o&&(r.memoizedState=l,pe=!0),r=r.queue,eu(vc.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||Z!==null&&Z.memoizedState.tag&1){if(n.flags|=2048,pr(9,yc.bind(null,n,r,l,t),void 0,null),J===null)throw Error(y(349));$t&30||hc(n,t,l)}return l}function hc(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=B.updateQueue,t===null?(t={lastEffect:null,stores:null},B.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function yc(e,t,n,r){t.value=n,t.getSnapshot=r,xc(t)&&wc(e)}function vc(e,t,n){return n(function(){xc(t)&&wc(e)})}function xc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!$e(e,n)}catch{return!0}}function wc(e){var t=nt(e,1);t!==null&&Ae(t,e,1,-1)}function Bs(e){var t=Be();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:fr,lastRenderedState:e},t.queue=e,e=e.dispatch=Ip.bind(null,B,e),[t.memoizedState,e]}function pr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=B.updateQueue,t===null?(t={lastEffect:null,stores:null},B.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function kc(){return Re().memoizedState}function nl(e,t,n,r){var l=Be();B.flags|=e,l.memoizedState=pr(1|t,n,void 0,r===void 0?null:r)}function Al(e,t,n,r){var l=Re();r=r===void 0?null:r;var o=void 0;if(G!==null){var i=G.memoizedState;if(o=i.destroy,r!==null&&Zi(r,i.deps)){l.memoizedState=pr(t,n,o,r);return}}B.flags|=e,l.memoizedState=pr(1|t,n,o,r)}function Vs(e,t){return nl(8390656,8,e,t)}function eu(e,t){return Al(2048,8,e,t)}function Sc(e,t){return Al(4,2,e,t)}function Ec(e,t){return Al(4,4,e,t)}function Cc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Nc(e,t,n){return n=n!=null?n.concat([e]):null,Al(4,4,Cc.bind(null,t,e),n)}function tu(){}function _c(e,t){var n=Re();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Zi(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Tc(e,t){var n=Re();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Zi(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function zc(e,t,n){return $t&21?($e(n,t)||(n=Ma(),B.lanes|=n,jt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,pe=!0),e.memoizedState=n)}function Dp(e,t){var n=D;D=n!==0&&4>n?n:4,e(!0);var r=No.transition;No.transition={};try{e(!1),t()}finally{D=n,No.transition=r}}function Pc(){return Re().memoizedState}function Mp(e,t,n){var r=wt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Rc(e))Lc(t,n);else if(n=dc(e,t,n,r),n!==null){var l=ce();Ae(n,e,r,l),Dc(n,t,r)}}function Ip(e,t,n){var r=wt(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Rc(e))Lc(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,u=o(i,n);if(l.hasEagerState=!0,l.eagerState=u,$e(u,i)){var s=t.interleaved;s===null?(l.next=l,Qi(t)):(l.next=s.next,s.next=l),t.interleaved=l;return}}catch{}finally{}n=dc(e,t,l,r),n!==null&&(l=ce(),Ae(n,e,r,l),Dc(n,t,r))}}function Rc(e){var t=e.alternate;return e===B||t!==null&&t===B}function Lc(e,t){Kn=Cl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Dc(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Di(e,n)}}var Nl={readContext:Pe,useCallback:le,useContext:le,useEffect:le,useImperativeHandle:le,useInsertionEffect:le,useLayoutEffect:le,useMemo:le,useReducer:le,useRef:le,useState:le,useDebugValue:le,useDeferredValue:le,useTransition:le,useMutableSource:le,useSyncExternalStore:le,useId:le,unstable_isNewReconciler:!1},Fp={readContext:Pe,useCallback:function(e,t){return Be().memoizedState=[e,t===void 0?null:t],e},useContext:Pe,useEffect:Vs,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,nl(4194308,4,Cc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return nl(4194308,4,e,t)},useInsertionEffect:function(e,t){return nl(4,2,e,t)},useMemo:function(e,t){var n=Be();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Be();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Mp.bind(null,B,e),[r.memoizedState,e]},useRef:function(e){var t=Be();return e={current:e},t.memoizedState=e},useState:Bs,useDebugValue:tu,useDeferredValue:function(e){return Be().memoizedState=e},useTransition:function(){var e=Bs(!1),t=e[0];return e=Dp.bind(null,e[1]),Be().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=B,l=Be();if(j){if(n===void 0)throw Error(y(407));n=n()}else{if(n=t(),J===null)throw Error(y(349));$t&30||hc(r,t,n)}l.memoizedState=n;var o={value:n,getSnapshot:t};return l.queue=o,Vs(vc.bind(null,r,o,e),[e]),r.flags|=2048,pr(9,yc.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=Be(),t=J.identifierPrefix;if(j){var n=Je,r=Ze;n=(r&~(1<<32-Oe(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=dr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Lp++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Op={readContext:Pe,useCallback:_c,useContext:Pe,useEffect:eu,useImperativeHandle:Nc,useInsertionEffect:Sc,useLayoutEffect:Ec,useMemo:Tc,useReducer:_o,useRef:kc,useState:function(){return _o(fr)},useDebugValue:tu,useDeferredValue:function(e){var t=Re();return zc(t,G.memoizedState,e)},useTransition:function(){var e=_o(fr)[0],t=Re().memoizedState;return[e,t]},useMutableSource:mc,useSyncExternalStore:gc,useId:Pc,unstable_isNewReconciler:!1},Ap={readContext:Pe,useCallback:_c,useContext:Pe,useEffect:eu,useImperativeHandle:Nc,useInsertionEffect:Sc,useLayoutEffect:Ec,useMemo:Tc,useReducer:To,useRef:kc,useState:function(){return To(fr)},useDebugValue:tu,useDeferredValue:function(e){var t=Re();return G===null?t.memoizedState=e:zc(t,G.memoizedState,e)},useTransition:function(){var e=To(fr)[0],t=Re().memoizedState;return[e,t]},useMutableSource:mc,useSyncExternalStore:gc,useId:Pc,unstable_isNewReconciler:!1};function Me(e,t){if(e&&e.defaultProps){t=V({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function si(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:V({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var $l={isMounted:function(e){return(e=e._reactInternals)?Bt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ce(),l=wt(e),o=qe(r,l);o.payload=t,n!=null&&(o.callback=n),t=vt(e,o,l),t!==null&&(Ae(t,e,l,r),el(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ce(),l=wt(e),o=qe(r,l);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=vt(e,o,l),t!==null&&(Ae(t,e,l,r),el(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ce(),r=wt(e),l=qe(n,r);l.tag=2,t!=null&&(l.callback=t),t=vt(e,l,r),t!==null&&(Ae(t,e,r,n),el(t,e,r))}};function Ws(e,t,n,r,l,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!or(n,r)||!or(l,o):!0}function Mc(e,t,n){var r=!1,l=Et,o=t.contextType;return typeof o=="object"&&o!==null?o=Pe(o):(l=ge(t)?Ot:ue.current,r=t.contextTypes,o=(r=r!=null)?hn(e,l):Et),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=$l,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=o),t}function Hs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&$l.enqueueReplaceState(t,t.state,null)}function ai(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},Yi(e);var o=t.contextType;typeof o=="object"&&o!==null?l.context=Pe(o):(o=ge(t)?Ot:ue.current,l.context=hn(e,o)),l.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(si(e,t,o,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&$l.enqueueReplaceState(l,l.state,null),Sl(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function wn(e,t){try{var n="",r=t;do n+=pf(r),r=r.return;while(r);var l=n}catch(o){l=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:l,digest:null}}function zo(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function ci(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var $p=typeof WeakMap=="function"?WeakMap:Map;function Ic(e,t,n){n=qe(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Tl||(Tl=!0,wi=r),ci(e,t)},n}function Fc(e,t,n){n=qe(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){ci(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){ci(e,t),typeof r!="function"&&(xt===null?xt=new Set([this]):xt.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Qs(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new $p;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=Jp.bind(null,e,t,n),t.then(e,e))}function Ys(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Ks(e,t,n,r,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=qe(-1,1),t.tag=2,vt(n,t,1))),n.lanes|=1),e)}var jp=lt.ReactCurrentOwner,pe=!1;function ae(e,t,n,r){t.child=e===null?cc(t,null,n,r):vn(t,e.child,n,r)}function Gs(e,t,n,r,l){n=n.render;var o=t.ref;return pn(t,l),r=Ji(e,t,n,r,o,l),n=qi(),e!==null&&!pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,rt(e,t,l)):(j&&n&&Ui(t),t.flags|=1,ae(e,t,r,l),t.child)}function Xs(e,t,n,r,l){if(e===null){var o=n.type;return typeof o=="function"&&!au(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Oc(e,t,o,r,l)):(e=il(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&l)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:or,n(i,r)&&e.ref===t.ref)return rt(e,t,l)}return t.flags|=1,e=kt(o,r),e.ref=t.ref,e.return=t,t.child=e}function Oc(e,t,n,r,l){if(e!==null){var o=e.memoizedProps;if(or(o,r)&&e.ref===t.ref)if(pe=!1,t.pendingProps=r=o,(e.lanes&l)!==0)e.flags&131072&&(pe=!0);else return t.lanes=e.lanes,rt(e,t,l)}return di(e,t,n,r,l)}function Ac(e,t,n){var r=t.pendingProps,l=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},F(sn,ve),ve|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,F(sn,ve),ve|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,F(sn,ve),ve|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,F(sn,ve),ve|=r;return ae(e,t,l,n),t.child}function $c(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function di(e,t,n,r,l){var o=ge(n)?Ot:ue.current;return o=hn(t,o),pn(t,l),n=Ji(e,t,n,r,o,l),r=qi(),e!==null&&!pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,rt(e,t,l)):(j&&r&&Ui(t),t.flags|=1,ae(e,t,n,l),t.child)}function Zs(e,t,n,r,l){if(ge(n)){var o=!0;yl(t)}else o=!1;if(pn(t,l),t.stateNode===null)rl(e,t),Mc(t,n,r),ai(t,n,r,l),r=!0;else if(e===null){var i=t.stateNode,u=t.memoizedProps;i.props=u;var s=i.context,c=n.contextType;typeof c=="object"&&c!==null?c=Pe(c):(c=ge(n)?Ot:ue.current,c=hn(t,c));var g=n.getDerivedStateFromProps,p=typeof g=="function"||typeof i.getSnapshotBeforeUpdate=="function";p||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==r||s!==c)&&Hs(t,i,r,c),at=!1;var m=t.memoizedState;i.state=m,Sl(t,r,i,l),s=t.memoizedState,u!==r||m!==s||me.current||at?(typeof g=="function"&&(si(t,n,g,r),s=t.memoizedState),(u=at||Ws(t,n,u,r,m,s,c))?(p||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),i.props=r,i.state=s,i.context=c,r=u):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,fc(e,t),u=t.memoizedProps,c=t.type===t.elementType?u:Me(t.type,u),i.props=c,p=t.pendingProps,m=i.context,s=n.contextType,typeof s=="object"&&s!==null?s=Pe(s):(s=ge(n)?Ot:ue.current,s=hn(t,s));var v=n.getDerivedStateFromProps;(g=typeof v=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==p||m!==s)&&Hs(t,i,r,s),at=!1,m=t.memoizedState,i.state=m,Sl(t,r,i,l);var x=t.memoizedState;u!==p||m!==x||me.current||at?(typeof v=="function"&&(si(t,n,v,r),x=t.memoizedState),(c=at||Ws(t,n,c,r,m,x,s)||!1)?(g||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,x,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,x,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=x),i.props=r,i.state=x,i.context=s,r=c):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),r=!1)}return fi(e,t,n,r,o,l)}function fi(e,t,n,r,l,o){$c(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return l&&Os(t,n,!1),rt(e,t,o);r=t.stateNode,jp.current=t;var u=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=vn(t,e.child,null,o),t.child=vn(t,null,u,o)):ae(e,t,u,o),t.memoizedState=r.state,l&&Os(t,n,!0),t.child}function jc(e){var t=e.stateNode;t.pendingContext?Fs(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Fs(e,t.context,!1),Ki(e,t.containerInfo)}function Js(e,t,n,r,l){return yn(),Bi(l),t.flags|=256,ae(e,t,n,r),t.child}var pi={dehydrated:null,treeContext:null,retryLane:0};function mi(e){return{baseLanes:e,cachePool:null,transitions:null}}function Uc(e,t,n){var r=t.pendingProps,l=b.current,o=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(l&2)!==0),u?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),F(b,l&1),e===null)return ii(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(i=r.children,e=r.fallback,o?(r=t.mode,o=t.child,i={mode:"hidden",children:i},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=i):o=bl(i,r,0,null),e=Ft(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=mi(n),t.memoizedState=pi,e):nu(t,i));if(l=e.memoizedState,l!==null&&(u=l.dehydrated,u!==null))return Up(e,t,i,r,u,l,n);if(o){o=r.fallback,i=t.mode,l=e.child,u=l.sibling;var s={mode:"hidden",children:r.children};return!(i&1)&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=kt(l,s),r.subtreeFlags=l.subtreeFlags&14680064),u!==null?o=kt(u,o):(o=Ft(o,i,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,i=e.child.memoizedState,i=i===null?mi(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},o.memoizedState=i,o.childLanes=e.childLanes&~n,t.memoizedState=pi,r}return o=e.child,e=o.sibling,r=kt(o,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function nu(e,t){return t=bl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Kr(e,t,n,r){return r!==null&&Bi(r),vn(t,e.child,null,n),e=nu(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Up(e,t,n,r,l,o,i){if(n)return t.flags&256?(t.flags&=-257,r=zo(Error(y(422))),Kr(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,l=t.mode,r=bl({mode:"visible",children:r.children},l,0,null),o=Ft(o,l,i,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&vn(t,e.child,null,i),t.child.memoizedState=mi(i),t.memoizedState=pi,o);if(!(t.mode&1))return Kr(e,t,i,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var u=r.dgst;return r=u,o=Error(y(419)),r=zo(o,r,void 0),Kr(e,t,i,r)}if(u=(i&e.childLanes)!==0,pe||u){if(r=J,r!==null){switch(i&-i){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(r.suspendedLanes|i)?0:l,l!==0&&l!==o.retryLane&&(o.retryLane=l,nt(e,l),Ae(r,e,l,-1))}return su(),r=zo(Error(y(421))),Kr(e,t,i,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=qp.bind(null,e),l._reactRetry=t,null):(e=o.treeContext,xe=yt(l.nextSibling),we=t,j=!0,Fe=null,e!==null&&(Ne[_e++]=Ze,Ne[_e++]=Je,Ne[_e++]=At,Ze=e.id,Je=e.overflow,At=t),t=nu(t,r.children),t.flags|=4096,t)}function qs(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ui(e.return,t,n)}function Po(e,t,n,r,l){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=l)}function bc(e,t,n){var r=t.pendingProps,l=r.revealOrder,o=r.tail;if(ae(e,t,r.children,n),r=b.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&qs(e,n,t);else if(e.tag===19)qs(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(F(b,r),!(t.mode&1))t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&El(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Po(t,!1,l,n,o);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&El(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Po(t,!0,n,null,o);break;case"together":Po(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function rl(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function rt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),jt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(y(153));if(t.child!==null){for(e=t.child,n=kt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=kt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function bp(e,t,n){switch(t.tag){case 3:jc(t),yn();break;case 5:pc(t);break;case 1:ge(t.type)&&yl(t);break;case 4:Ki(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;F(wl,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(F(b,b.current&1),t.flags|=128,null):n&t.child.childLanes?Uc(e,t,n):(F(b,b.current&1),e=rt(e,t,n),e!==null?e.sibling:null);F(b,b.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return bc(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),F(b,b.current),r)break;return null;case 22:case 23:return t.lanes=0,Ac(e,t,n)}return rt(e,t,n)}var Bc,gi,Vc,Wc;Bc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};gi=function(){};Vc=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,Mt(He.current);var o=null;switch(n){case"input":l=Ao(e,l),r=Ao(e,r),o=[];break;case"select":l=V({},l,{value:void 0}),r=V({},r,{value:void 0}),o=[];break;case"textarea":l=Uo(e,l),r=Uo(e,r),o=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=gl)}Bo(n,r);var i;n=null;for(c in l)if(!r.hasOwnProperty(c)&&l.hasOwnProperty(c)&&l[c]!=null)if(c==="style"){var u=l[c];for(i in u)u.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Jn.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));for(c in r){var s=r[c];if(u=l?.[c],r.hasOwnProperty(c)&&s!==u&&(s!=null||u!=null))if(c==="style")if(u){for(i in u)!u.hasOwnProperty(i)||s&&s.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in s)s.hasOwnProperty(i)&&u[i]!==s[i]&&(n||(n={}),n[i]=s[i])}else n||(o||(o=[]),o.push(c,n)),n=s;else c==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,u=u?u.__html:void 0,s!=null&&u!==s&&(o=o||[]).push(c,s)):c==="children"?typeof s!="string"&&typeof s!="number"||(o=o||[]).push(c,""+s):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Jn.hasOwnProperty(c)?(s!=null&&c==="onScroll"&&O("scroll",e),o||u===s||(o=[])):(o=o||[]).push(c,s))}n&&(o=o||[]).push("style",n);var c=o;(t.updateQueue=c)&&(t.flags|=4)}};Wc=function(e,t,n,r){n!==r&&(t.flags|=4)};function On(e,t){if(!j)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function oe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Bp(e,t,n){var r=t.pendingProps;switch(bi(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return oe(t),null;case 1:return ge(t.type)&&hl(),oe(t),null;case 3:return r=t.stateNode,xn(),A(me),A(ue),Xi(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Qr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Fe!==null&&(Ei(Fe),Fe=null))),gi(e,t),oe(t),null;case 5:Gi(t);var l=Mt(cr.current);if(n=t.type,e!==null&&t.stateNode!=null)Vc(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(y(166));return oe(t),null}if(e=Mt(He.current),Qr(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[Ve]=t,r[sr]=o,e=(t.mode&1)!==0,n){case"dialog":O("cancel",r),O("close",r);break;case"iframe":case"object":case"embed":O("load",r);break;case"video":case"audio":for(l=0;l<Bn.length;l++)O(Bn[l],r);break;case"source":O("error",r);break;case"img":case"image":case"link":O("error",r),O("load",r);break;case"details":O("toggle",r);break;case"input":us(r,o),O("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},O("invalid",r);break;case"textarea":as(r,o),O("invalid",r)}Bo(n,o),l=null;for(var i in o)if(o.hasOwnProperty(i)){var u=o[i];i==="children"?typeof u=="string"?r.textContent!==u&&(o.suppressHydrationWarning!==!0&&Hr(r.textContent,u,e),l=["children",u]):typeof u=="number"&&r.textContent!==""+u&&(o.suppressHydrationWarning!==!0&&Hr(r.textContent,u,e),l=["children",""+u]):Jn.hasOwnProperty(i)&&u!=null&&i==="onScroll"&&O("scroll",r)}switch(n){case"input":Mr(r),ss(r,o,!0);break;case"textarea":Mr(r),cs(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=gl)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=va(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Ve]=t,e[sr]=r,Bc(e,t,!1,!1),t.stateNode=e;e:{switch(i=Vo(n,r),n){case"dialog":O("cancel",e),O("close",e),l=r;break;case"iframe":case"object":case"embed":O("load",e),l=r;break;case"video":case"audio":for(l=0;l<Bn.length;l++)O(Bn[l],e);l=r;break;case"source":O("error",e),l=r;break;case"img":case"image":case"link":O("error",e),O("load",e),l=r;break;case"details":O("toggle",e),l=r;break;case"input":us(e,r),l=Ao(e,r),O("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=V({},r,{value:void 0}),O("invalid",e);break;case"textarea":as(e,r),l=Uo(e,r),O("invalid",e);break;default:l=r}Bo(n,l),u=l;for(o in u)if(u.hasOwnProperty(o)){var s=u[o];o==="style"?ka(e,s):o==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&xa(e,s)):o==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&qn(e,s):typeof s=="number"&&qn(e,""+s):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Jn.hasOwnProperty(o)?s!=null&&o==="onScroll"&&O("scroll",e):s!=null&&_i(e,o,s,i))}switch(n){case"input":Mr(e),ss(e,r,!1);break;case"textarea":Mr(e),cs(e);break;case"option":r.value!=null&&e.setAttribute("value",""+St(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?an(e,!!r.multiple,o,!1):r.defaultValue!=null&&an(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=gl)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return oe(t),null;case 6:if(e&&t.stateNode!=null)Wc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(y(166));if(n=Mt(cr.current),Mt(He.current),Qr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ve]=t,(o=r.nodeValue!==n)&&(e=we,e!==null))switch(e.tag){case 3:Hr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Hr(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ve]=t,t.stateNode=r}return oe(t),null;case 13:if(A(b),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(j&&xe!==null&&t.mode&1&&!(t.flags&128))sc(),yn(),t.flags|=98560,o=!1;else if(o=Qr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(y(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(y(317));o[Ve]=t}else yn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;oe(t),o=!1}else Fe!==null&&(Ei(Fe),Fe=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||b.current&1?X===0&&(X=3):su())),t.updateQueue!==null&&(t.flags|=4),oe(t),null);case 4:return xn(),gi(e,t),e===null&&ir(t.stateNode.containerInfo),oe(t),null;case 10:return Hi(t.type._context),oe(t),null;case 17:return ge(t.type)&&hl(),oe(t),null;case 19:if(A(b),o=t.memoizedState,o===null)return oe(t),null;if(r=(t.flags&128)!==0,i=o.rendering,i===null)if(r)On(o,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(i=El(e),i!==null){for(t.flags|=128,On(o,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,i=o.alternate,i===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,o.type=i.type,e=i.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return F(b,b.current&1|2),t.child}e=e.sibling}o.tail!==null&&H()>kn&&(t.flags|=128,r=!0,On(o,!1),t.lanes=4194304)}else{if(!r)if(e=El(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),On(o,!0),o.tail===null&&o.tailMode==="hidden"&&!i.alternate&&!j)return oe(t),null}else 2*H()-o.renderingStartTime>kn&&n!==1073741824&&(t.flags|=128,r=!0,On(o,!1),t.lanes=4194304);o.isBackwards?(i.sibling=t.child,t.child=i):(n=o.last,n!==null?n.sibling=i:t.child=i,o.last=i)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=H(),t.sibling=null,n=b.current,F(b,r?n&1|2:n&1),t):(oe(t),null);case 22:case 23:return uu(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?ve&1073741824&&(oe(t),t.subtreeFlags&6&&(t.flags|=8192)):oe(t),null;case 24:return null;case 25:return null}throw Error(y(156,t.tag))}function Vp(e,t){switch(bi(t),t.tag){case 1:return ge(t.type)&&hl(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return xn(),A(me),A(ue),Xi(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Gi(t),null;case 13:if(A(b),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(y(340));yn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return A(b),null;case 4:return xn(),null;case 10:return Hi(t.type._context),null;case 22:case 23:return uu(),null;case 24:return null;default:return null}}var Gr=!1,ie=!1,Wp=typeof WeakSet=="function"?WeakSet:Set,k=null;function un(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){W(e,t,r)}else n.current=null}function hi(e,t,n){try{n()}catch(r){W(e,t,r)}}var ea=!1;function Hp(e,t){if(qo=fl,e=Ga(),ji(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var i=0,u=-1,s=-1,c=0,g=0,p=e,m=null;t:for(;;){for(var v;p!==n||l!==0&&p.nodeType!==3||(u=i+l),p!==o||r!==0&&p.nodeType!==3||(s=i+r),p.nodeType===3&&(i+=p.nodeValue.length),(v=p.firstChild)!==null;)m=p,p=v;for(;;){if(p===e)break t;if(m===n&&++c===l&&(u=i),m===o&&++g===r&&(s=i),(v=p.nextSibling)!==null)break;p=m,m=p.parentNode}p=v}n=u===-1||s===-1?null:{start:u,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(ei={focusedElem:e,selectionRange:n},fl=!1,k=t;k!==null;)if(t=k,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,k=e;else for(;k!==null;){t=k;try{var x=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var S=x.memoizedProps,M=x.memoizedState,d=t.stateNode,a=d.getSnapshotBeforeUpdate(t.elementType===t.type?S:Me(t.type,S),M);d.__reactInternalSnapshotBeforeUpdate=a}break;case 3:var f=t.stateNode.containerInfo;f.nodeType===1?f.textContent="":f.nodeType===9&&f.documentElement&&f.removeChild(f.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(y(163))}}catch(h){W(t,t.return,h)}if(e=t.sibling,e!==null){e.return=t.return,k=e;break}k=t.return}return x=ea,ea=!1,x}function Gn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var o=l.destroy;l.destroy=void 0,o!==void 0&&hi(t,n,o)}l=l.next}while(l!==r)}}function jl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function yi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Hc(e){var t=e.alternate;t!==null&&(e.alternate=null,Hc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ve],delete t[sr],delete t[ri],delete t[Tp],delete t[zp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Qc(e){return e.tag===5||e.tag===3||e.tag===4}function ta(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Qc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function vi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=gl));else if(r!==4&&(e=e.child,e!==null))for(vi(e,t,n),e=e.sibling;e!==null;)vi(e,t,n),e=e.sibling}function xi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(xi(e,t,n),e=e.sibling;e!==null;)xi(e,t,n),e=e.sibling}var q=null,Ie=!1;function ut(e,t,n){for(n=n.child;n!==null;)Yc(e,t,n),n=n.sibling}function Yc(e,t,n){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(Ll,n)}catch{}switch(n.tag){case 5:ie||un(n,t);case 6:var r=q,l=Ie;q=null,ut(e,t,n),q=r,Ie=l,q!==null&&(Ie?(e=q,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):q.removeChild(n.stateNode));break;case 18:q!==null&&(Ie?(e=q,n=n.stateNode,e.nodeType===8?So(e.parentNode,n):e.nodeType===1&&So(e,n),rr(e)):So(q,n.stateNode));break;case 4:r=q,l=Ie,q=n.stateNode.containerInfo,Ie=!0,ut(e,t,n),q=r,Ie=l;break;case 0:case 11:case 14:case 15:if(!ie&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var o=l,i=o.destroy;o=o.tag,i!==void 0&&(o&2||o&4)&&hi(n,t,i),l=l.next}while(l!==r)}ut(e,t,n);break;case 1:if(!ie&&(un(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(u){W(n,t,u)}ut(e,t,n);break;case 21:ut(e,t,n);break;case 22:n.mode&1?(ie=(r=ie)||n.memoizedState!==null,ut(e,t,n),ie=r):ut(e,t,n);break;default:ut(e,t,n)}}function na(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Wp),t.forEach(function(r){var l=e0.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function De(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var o=e,i=t,u=i;e:for(;u!==null;){switch(u.tag){case 5:q=u.stateNode,Ie=!1;break e;case 3:q=u.stateNode.containerInfo,Ie=!0;break e;case 4:q=u.stateNode.containerInfo,Ie=!0;break e}u=u.return}if(q===null)throw Error(y(160));Yc(o,i,l),q=null,Ie=!1;var s=l.alternate;s!==null&&(s.return=null),l.return=null}catch(c){W(l,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Kc(t,e),t=t.sibling}function Kc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(De(t,e),be(e),r&4){try{Gn(3,e,e.return),jl(3,e)}catch(S){W(e,e.return,S)}try{Gn(5,e,e.return)}catch(S){W(e,e.return,S)}}break;case 1:De(t,e),be(e),r&512&&n!==null&&un(n,n.return);break;case 5:if(De(t,e),be(e),r&512&&n!==null&&un(n,n.return),e.flags&32){var l=e.stateNode;try{qn(l,"")}catch(S){W(e,e.return,S)}}if(r&4&&(l=e.stateNode,l!=null)){var o=e.memoizedProps,i=n!==null?n.memoizedProps:o,u=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{u==="input"&&o.type==="radio"&&o.name!=null&&ha(l,o),Vo(u,i);var c=Vo(u,o);for(i=0;i<s.length;i+=2){var g=s[i],p=s[i+1];g==="style"?ka(l,p):g==="dangerouslySetInnerHTML"?xa(l,p):g==="children"?qn(l,p):_i(l,g,p,c)}switch(u){case"input":$o(l,o);break;case"textarea":ya(l,o);break;case"select":var m=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!o.multiple;var v=o.value;v!=null?an(l,!!o.multiple,v,!1):m!==!!o.multiple&&(o.defaultValue!=null?an(l,!!o.multiple,o.defaultValue,!0):an(l,!!o.multiple,o.multiple?[]:"",!1))}l[sr]=o}catch(S){W(e,e.return,S)}}break;case 6:if(De(t,e),be(e),r&4){if(e.stateNode===null)throw Error(y(162));l=e.stateNode,o=e.memoizedProps;try{l.nodeValue=o}catch(S){W(e,e.return,S)}}break;case 3:if(De(t,e),be(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{rr(t.containerInfo)}catch(S){W(e,e.return,S)}break;case 4:De(t,e),be(e);break;case 13:De(t,e),be(e),l=e.child,l.flags&8192&&(o=l.memoizedState!==null,l.stateNode.isHidden=o,!o||l.alternate!==null&&l.alternate.memoizedState!==null||(ou=H())),r&4&&na(e);break;case 22:if(g=n!==null&&n.memoizedState!==null,e.mode&1?(ie=(c=ie)||g,De(t,e),ie=c):De(t,e),be(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!g&&e.mode&1)for(k=e,g=e.child;g!==null;){for(p=k=g;k!==null;){switch(m=k,v=m.child,m.tag){case 0:case 11:case 14:case 15:Gn(4,m,m.return);break;case 1:un(m,m.return);var x=m.stateNode;if(typeof x.componentWillUnmount=="function"){r=m,n=m.return;try{t=r,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(S){W(r,n,S)}}break;case 5:un(m,m.return);break;case 22:if(m.memoizedState!==null){la(p);continue}}v!==null?(v.return=m,k=v):la(p)}g=g.sibling}e:for(g=null,p=e;;){if(p.tag===5){if(g===null){g=p;try{l=p.stateNode,c?(o=l.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(u=p.stateNode,s=p.memoizedProps.style,i=s!=null&&s.hasOwnProperty("display")?s.display:null,u.style.display=wa("display",i))}catch(S){W(e,e.return,S)}}}else if(p.tag===6){if(g===null)try{p.stateNode.nodeValue=c?"":p.memoizedProps}catch(S){W(e,e.return,S)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===e)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break e;for(;p.sibling===null;){if(p.return===null||p.return===e)break e;g===p&&(g=null),p=p.return}g===p&&(g=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:De(t,e),be(e),r&4&&na(e);break;case 21:break;default:De(t,e),be(e)}}function be(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Qc(n)){var r=n;break e}n=n.return}throw Error(y(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(qn(l,""),r.flags&=-33);var o=ta(e);xi(e,o,l);break;case 3:case 4:var i=r.stateNode.containerInfo,u=ta(e);vi(e,u,i);break;default:throw Error(y(161))}}catch(s){W(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Qp(e,t,n){k=e,Gc(e,t,n)}function Gc(e,t,n){for(var r=(e.mode&1)!==0;k!==null;){var l=k,o=l.child;if(l.tag===22&&r){var i=l.memoizedState!==null||Gr;if(!i){var u=l.alternate,s=u!==null&&u.memoizedState!==null||ie;u=Gr;var c=ie;if(Gr=i,(ie=s)&&!c)for(k=l;k!==null;)i=k,s=i.child,i.tag===22&&i.memoizedState!==null?oa(l):s!==null?(s.return=i,k=s):oa(l);for(;o!==null;)k=o,Gc(o,t,n),o=o.sibling;k=l,Gr=u,ie=c}ra(e,t,n)}else l.subtreeFlags&8772&&o!==null?(o.return=l,k=o):ra(e,t,n)}}function ra(e){for(;k!==null;){var t=k;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ie||jl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ie)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:Me(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&bs(t,o,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}bs(t,i,n)}break;case 5:var u=t.stateNode;if(n===null&&t.flags&4){n=u;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var g=c.memoizedState;if(g!==null){var p=g.dehydrated;p!==null&&rr(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(y(163))}ie||t.flags&512&&yi(t)}catch(m){W(t,t.return,m)}}if(t===e){k=null;break}if(n=t.sibling,n!==null){n.return=t.return,k=n;break}k=t.return}}function la(e){for(;k!==null;){var t=k;if(t===e){k=null;break}var n=t.sibling;if(n!==null){n.return=t.return,k=n;break}k=t.return}}function oa(e){for(;k!==null;){var t=k;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{jl(4,t)}catch(s){W(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(s){W(t,l,s)}}var o=t.return;try{yi(t)}catch(s){W(t,o,s)}break;case 5:var i=t.return;try{yi(t)}catch(s){W(t,i,s)}}}catch(s){W(t,t.return,s)}if(t===e){k=null;break}var u=t.sibling;if(u!==null){u.return=t.return,k=u;break}k=t.return}}var Yp=Math.ceil,_l=lt.ReactCurrentDispatcher,ru=lt.ReactCurrentOwner,ze=lt.ReactCurrentBatchConfig,L=0,J=null,K=null,ee=0,ve=0,sn=Nt(0),X=0,mr=null,jt=0,Ul=0,lu=0,Xn=null,fe=null,ou=0,kn=1/0,Ge=null,Tl=!1,wi=null,xt=null,Xr=!1,pt=null,zl=0,Zn=0,ki=null,ll=-1,ol=0;function ce(){return L&6?H():ll!==-1?ll:ll=H()}function wt(e){return e.mode&1?L&2&&ee!==0?ee&-ee:Rp.transition!==null?(ol===0&&(ol=Ma()),ol):(e=D,e!==0||(e=window.event,e=e===void 0?16:Ua(e.type)),e):1}function Ae(e,t,n,r){if(50<Zn)throw Zn=0,ki=null,Error(y(185));gr(e,n,r),(!(L&2)||e!==J)&&(e===J&&(!(L&2)&&(Ul|=n),X===4&&dt(e,ee)),he(e,r),n===1&&L===0&&!(t.mode&1)&&(kn=H()+500,Ol&&_t()))}function he(e,t){var n=e.callbackNode;Df(e,t);var r=dl(e,e===J?ee:0);if(r===0)n!==null&&ps(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ps(n),t===1)e.tag===0?Pp(ia.bind(null,e)):oc(ia.bind(null,e)),Np(function(){!(L&6)&&_t()}),n=null;else{switch(Ia(r)){case 1:n=Li;break;case 4:n=La;break;case 16:n=cl;break;case 536870912:n=Da;break;default:n=cl}n=rd(n,Xc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Xc(e,t){if(ll=-1,ol=0,L&6)throw Error(y(327));var n=e.callbackNode;if(mn()&&e.callbackNode!==n)return null;var r=dl(e,e===J?ee:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=Pl(e,r);else{t=r;var l=L;L|=2;var o=Jc();(J!==e||ee!==t)&&(Ge=null,kn=H()+500,It(e,t));do try{Xp();break}catch(u){Zc(e,u)}while(!0);Wi(),_l.current=o,L=l,K!==null?t=0:(J=null,ee=0,t=X)}if(t!==0){if(t===2&&(l=Ko(e),l!==0&&(r=l,t=Si(e,l))),t===1)throw n=mr,It(e,0),dt(e,r),he(e,H()),n;if(t===6)dt(e,r);else{if(l=e.current.alternate,!(r&30)&&!Kp(l)&&(t=Pl(e,r),t===2&&(o=Ko(e),o!==0&&(r=o,t=Si(e,o))),t===1))throw n=mr,It(e,0),dt(e,r),he(e,H()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(y(345));case 2:Rt(e,fe,Ge);break;case 3:if(dt(e,r),(r&130023424)===r&&(t=ou+500-H(),10<t)){if(dl(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){ce(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=ni(Rt.bind(null,e,fe,Ge),t);break}Rt(e,fe,Ge);break;case 4:if(dt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var i=31-Oe(r);o=1<<i,i=t[i],i>l&&(l=i),r&=~o}if(r=l,r=H()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Yp(r/1960))-r,10<r){e.timeoutHandle=ni(Rt.bind(null,e,fe,Ge),r);break}Rt(e,fe,Ge);break;case 5:Rt(e,fe,Ge);break;default:throw Error(y(329))}}}return he(e,H()),e.callbackNode===n?Xc.bind(null,e):null}function Si(e,t){var n=Xn;return e.current.memoizedState.isDehydrated&&(It(e,t).flags|=256),e=Pl(e,t),e!==2&&(t=fe,fe=n,t!==null&&Ei(t)),e}function Ei(e){fe===null?fe=e:fe.push.apply(fe,e)}function Kp(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],o=l.getSnapshot;l=l.value;try{if(!$e(o(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function dt(e,t){for(t&=~lu,t&=~Ul,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Oe(t),r=1<<n;e[n]=-1,t&=~r}}function ia(e){if(L&6)throw Error(y(327));mn();var t=dl(e,0);if(!(t&1))return he(e,H()),null;var n=Pl(e,t);if(e.tag!==0&&n===2){var r=Ko(e);r!==0&&(t=r,n=Si(e,r))}if(n===1)throw n=mr,It(e,0),dt(e,t),he(e,H()),n;if(n===6)throw Error(y(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Rt(e,fe,Ge),he(e,H()),null}function iu(e,t){var n=L;L|=1;try{return e(t)}finally{L=n,L===0&&(kn=H()+500,Ol&&_t())}}function Ut(e){pt!==null&&pt.tag===0&&!(L&6)&&mn();var t=L;L|=1;var n=ze.transition,r=D;try{if(ze.transition=null,D=1,e)return e()}finally{D=r,ze.transition=n,L=t,!(L&6)&&_t()}}function uu(){ve=sn.current,A(sn)}function It(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Cp(n)),K!==null)for(n=K.return;n!==null;){var r=n;switch(bi(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&hl();break;case 3:xn(),A(me),A(ue),Xi();break;case 5:Gi(r);break;case 4:xn();break;case 13:A(b);break;case 19:A(b);break;case 10:Hi(r.type._context);break;case 22:case 23:uu()}n=n.return}if(J=e,K=e=kt(e.current,null),ee=ve=t,X=0,mr=null,lu=Ul=jt=0,fe=Xn=null,Dt!==null){for(t=0;t<Dt.length;t++)if(n=Dt[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,o=n.pending;if(o!==null){var i=o.next;o.next=l,r.next=i}n.pending=r}Dt=null}return e}function Zc(e,t){do{var n=K;try{if(Wi(),tl.current=Nl,Cl){for(var r=B.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}Cl=!1}if($t=0,Z=G=B=null,Kn=!1,dr=0,ru.current=null,n===null||n.return===null){X=1,mr=t,K=null;break}e:{var o=e,i=n.return,u=n,s=t;if(t=ee,u.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=s,g=u,p=g.tag;if(!(g.mode&1)&&(p===0||p===11||p===15)){var m=g.alternate;m?(g.updateQueue=m.updateQueue,g.memoizedState=m.memoizedState,g.lanes=m.lanes):(g.updateQueue=null,g.memoizedState=null)}var v=Ys(i);if(v!==null){v.flags&=-257,Ks(v,i,u,o,t),v.mode&1&&Qs(o,c,t),t=v,s=c;var x=t.updateQueue;if(x===null){var S=new Set;S.add(s),t.updateQueue=S}else x.add(s);break e}else{if(!(t&1)){Qs(o,c,t),su();break e}s=Error(y(426))}}else if(j&&u.mode&1){var M=Ys(i);if(M!==null){!(M.flags&65536)&&(M.flags|=256),Ks(M,i,u,o,t),Bi(wn(s,u));break e}}o=s=wn(s,u),X!==4&&(X=2),Xn===null?Xn=[o]:Xn.push(o),o=i;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var d=Ic(o,s,t);Us(o,d);break e;case 1:u=s;var a=o.type,f=o.stateNode;if(!(o.flags&128)&&(typeof a.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(xt===null||!xt.has(f)))){o.flags|=65536,t&=-t,o.lanes|=t;var h=Fc(o,u,t);Us(o,h);break e}}o=o.return}while(o!==null)}ed(n)}catch(w){t=w,K===n&&n!==null&&(K=n=n.return);continue}break}while(!0)}function Jc(){var e=_l.current;return _l.current=Nl,e===null?Nl:e}function su(){(X===0||X===3||X===2)&&(X=4),J===null||!(jt&268435455)&&!(Ul&268435455)||dt(J,ee)}function Pl(e,t){var n=L;L|=2;var r=Jc();(J!==e||ee!==t)&&(Ge=null,It(e,t));do try{Gp();break}catch(l){Zc(e,l)}while(!0);if(Wi(),L=n,_l.current=r,K!==null)throw Error(y(261));return J=null,ee=0,X}function Gp(){for(;K!==null;)qc(K)}function Xp(){for(;K!==null&&!Ef();)qc(K)}function qc(e){var t=nd(e.alternate,e,ve);e.memoizedProps=e.pendingProps,t===null?ed(e):K=t,ru.current=null}function ed(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Vp(n,t),n!==null){n.flags&=32767,K=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{X=6,K=null;return}}else if(n=Bp(n,t,ve),n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);X===0&&(X=5)}function Rt(e,t,n){var r=D,l=ze.transition;try{ze.transition=null,D=1,Zp(e,t,n,r)}finally{ze.transition=l,D=r}return null}function Zp(e,t,n,r){do mn();while(pt!==null);if(L&6)throw Error(y(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(y(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(Mf(e,o),e===J&&(K=J=null,ee=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Xr||(Xr=!0,rd(cl,function(){return mn(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=ze.transition,ze.transition=null;var i=D;D=1;var u=L;L|=4,ru.current=null,Hp(e,n),Kc(n,e),xp(ei),fl=!!qo,ei=qo=null,e.current=n,Qp(n,e,l),Cf(),L=u,D=i,ze.transition=o}else e.current=n;if(Xr&&(Xr=!1,pt=e,zl=l),o=e.pendingLanes,o===0&&(xt=null),Tf(n.stateNode,r),he(e,H()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(Tl)throw Tl=!1,e=wi,wi=null,e;return zl&1&&e.tag!==0&&mn(),o=e.pendingLanes,o&1?e===ki?Zn++:(Zn=0,ki=e):Zn=0,_t(),null}function mn(){if(pt!==null){var e=Ia(zl),t=ze.transition,n=D;try{if(ze.transition=null,D=16>e?16:e,pt===null)var r=!1;else{if(e=pt,pt=null,zl=0,L&6)throw Error(y(331));var l=L;for(L|=4,k=e.current;k!==null;){var o=k,i=o.child;if(k.flags&16){var u=o.deletions;if(u!==null){for(var s=0;s<u.length;s++){var c=u[s];for(k=c;k!==null;){var g=k;switch(g.tag){case 0:case 11:case 15:Gn(8,g,o)}var p=g.child;if(p!==null)p.return=g,k=p;else for(;k!==null;){g=k;var m=g.sibling,v=g.return;if(Hc(g),g===c){k=null;break}if(m!==null){m.return=v,k=m;break}k=v}}}var x=o.alternate;if(x!==null){var S=x.child;if(S!==null){x.child=null;do{var M=S.sibling;S.sibling=null,S=M}while(S!==null)}}k=o}}if(o.subtreeFlags&2064&&i!==null)i.return=o,k=i;else e:for(;k!==null;){if(o=k,o.flags&2048)switch(o.tag){case 0:case 11:case 15:Gn(9,o,o.return)}var d=o.sibling;if(d!==null){d.return=o.return,k=d;break e}k=o.return}}var a=e.current;for(k=a;k!==null;){i=k;var f=i.child;if(i.subtreeFlags&2064&&f!==null)f.return=i,k=f;else e:for(i=a;k!==null;){if(u=k,u.flags&2048)try{switch(u.tag){case 0:case 11:case 15:jl(9,u)}}catch(w){W(u,u.return,w)}if(u===i){k=null;break e}var h=u.sibling;if(h!==null){h.return=u.return,k=h;break e}k=u.return}}if(L=l,_t(),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(Ll,e)}catch{}r=!0}return r}finally{D=n,ze.transition=t}}return!1}function ua(e,t,n){t=wn(n,t),t=Ic(e,t,1),e=vt(e,t,1),t=ce(),e!==null&&(gr(e,1,t),he(e,t))}function W(e,t,n){if(e.tag===3)ua(e,e,n);else for(;t!==null;){if(t.tag===3){ua(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(xt===null||!xt.has(r))){e=wn(n,e),e=Fc(t,e,1),t=vt(t,e,1),e=ce(),t!==null&&(gr(t,1,e),he(t,e));break}}t=t.return}}function Jp(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=ce(),e.pingedLanes|=e.suspendedLanes&n,J===e&&(ee&n)===n&&(X===4||X===3&&(ee&130023424)===ee&&500>H()-ou?It(e,0):lu|=n),he(e,t)}function td(e,t){t===0&&(e.mode&1?(t=Or,Or<<=1,!(Or&130023424)&&(Or=4194304)):t=1);var n=ce();e=nt(e,t),e!==null&&(gr(e,t,n),he(e,n))}function qp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),td(e,n)}function e0(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(y(314))}r!==null&&r.delete(t),td(e,n)}var nd;nd=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||me.current)pe=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return pe=!1,bp(e,t,n);pe=!!(e.flags&131072)}else pe=!1,j&&t.flags&1048576&&ic(t,xl,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;rl(e,t),e=t.pendingProps;var l=hn(t,ue.current);pn(t,n),l=Ji(null,t,r,e,l,n);var o=qi();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ge(r)?(o=!0,yl(t)):o=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Yi(t),l.updater=$l,t.stateNode=l,l._reactInternals=t,ai(t,r,e,n),t=fi(null,t,r,!0,o,n)):(t.tag=0,j&&o&&Ui(t),ae(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(rl(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=n0(r),e=Me(r,e),l){case 0:t=di(null,t,r,e,n);break e;case 1:t=Zs(null,t,r,e,n);break e;case 11:t=Gs(null,t,r,e,n);break e;case 14:t=Xs(null,t,r,Me(r.type,e),n);break e}throw Error(y(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Me(r,l),di(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Me(r,l),Zs(e,t,r,l,n);case 3:e:{if(jc(t),e===null)throw Error(y(387));r=t.pendingProps,o=t.memoizedState,l=o.element,fc(e,t),Sl(t,r,null,n);var i=t.memoizedState;if(r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){l=wn(Error(y(423)),t),t=Js(e,t,r,n,l);break e}else if(r!==l){l=wn(Error(y(424)),t),t=Js(e,t,r,n,l);break e}else for(xe=yt(t.stateNode.containerInfo.firstChild),we=t,j=!0,Fe=null,n=cc(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(yn(),r===l){t=rt(e,t,n);break e}ae(e,t,r,n)}t=t.child}return t;case 5:return pc(t),e===null&&ii(t),r=t.type,l=t.pendingProps,o=e!==null?e.memoizedProps:null,i=l.children,ti(r,l)?i=null:o!==null&&ti(r,o)&&(t.flags|=32),$c(e,t),ae(e,t,i,n),t.child;case 6:return e===null&&ii(t),null;case 13:return Uc(e,t,n);case 4:return Ki(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=vn(t,null,r,n):ae(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Me(r,l),Gs(e,t,r,l,n);case 7:return ae(e,t,t.pendingProps,n),t.child;case 8:return ae(e,t,t.pendingProps.children,n),t.child;case 12:return ae(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,o=t.memoizedProps,i=l.value,F(wl,r._currentValue),r._currentValue=i,o!==null)if($e(o.value,i)){if(o.children===l.children&&!me.current){t=rt(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var u=o.dependencies;if(u!==null){i=o.child;for(var s=u.firstContext;s!==null;){if(s.context===r){if(o.tag===1){s=qe(-1,n&-n),s.tag=2;var c=o.updateQueue;if(c!==null){c=c.shared;var g=c.pending;g===null?s.next=s:(s.next=g.next,g.next=s),c.pending=s}}o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),ui(o.return,n,t),u.lanes|=n;break}s=s.next}}else if(o.tag===10)i=o.type===t.type?null:o.child;else if(o.tag===18){if(i=o.return,i===null)throw Error(y(341));i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),ui(i,n,t),i=o.sibling}else i=o.child;if(i!==null)i.return=o;else for(i=o;i!==null;){if(i===t){i=null;break}if(o=i.sibling,o!==null){o.return=i.return,i=o;break}i=i.return}o=i}ae(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,pn(t,n),l=Pe(l),r=r(l),t.flags|=1,ae(e,t,r,n),t.child;case 14:return r=t.type,l=Me(r,t.pendingProps),l=Me(r.type,l),Xs(e,t,r,l,n);case 15:return Oc(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Me(r,l),rl(e,t),t.tag=1,ge(r)?(e=!0,yl(t)):e=!1,pn(t,n),Mc(t,r,l),ai(t,r,l,n),fi(null,t,r,!0,e,n);case 19:return bc(e,t,n);case 22:return Ac(e,t,n)}throw Error(y(156,t.tag))};function rd(e,t){return Ra(e,t)}function t0(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Te(e,t,n,r){return new t0(e,t,n,r)}function au(e){return e=e.prototype,!(!e||!e.isReactComponent)}function n0(e){if(typeof e=="function")return au(e)?1:0;if(e!=null){if(e=e.$$typeof,e===zi)return 11;if(e===Pi)return 14}return 2}function kt(e,t){var n=e.alternate;return n===null?(n=Te(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function il(e,t,n,r,l,o){var i=2;if(r=e,typeof e=="function")au(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case Zt:return Ft(n.children,l,o,t);case Ti:i=8,l|=8;break;case Mo:return e=Te(12,n,t,l|2),e.elementType=Mo,e.lanes=o,e;case Io:return e=Te(13,n,t,l),e.elementType=Io,e.lanes=o,e;case Fo:return e=Te(19,n,t,l),e.elementType=Fo,e.lanes=o,e;case pa:return bl(n,l,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case da:i=10;break e;case fa:i=9;break e;case zi:i=11;break e;case Pi:i=14;break e;case st:i=16,r=null;break e}throw Error(y(130,e==null?e:typeof e,""))}return t=Te(i,n,t,l),t.elementType=e,t.type=r,t.lanes=o,t}function Ft(e,t,n,r){return e=Te(7,e,r,t),e.lanes=n,e}function bl(e,t,n,r){return e=Te(22,e,r,t),e.elementType=pa,e.lanes=n,e.stateNode={isHidden:!1},e}function Ro(e,t,n){return e=Te(6,e,null,t),e.lanes=n,e}function Lo(e,t,n){return t=Te(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function r0(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=mo(0),this.expirationTimes=mo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mo(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function cu(e,t,n,r,l,o,i,u,s){return e=new r0(e,t,n,u,s),t===1?(t=1,o===!0&&(t|=8)):t=0,o=Te(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Yi(o),e}function l0(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Xt,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function ld(e){if(!e)return Et;e=e._reactInternals;e:{if(Bt(e)!==e||e.tag!==1)throw Error(y(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ge(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(y(171))}if(e.tag===1){var n=e.type;if(ge(n))return lc(e,n,t)}return t}function od(e,t,n,r,l,o,i,u,s){return e=cu(n,r,!0,e,l,o,i,u,s),e.context=ld(null),n=e.current,r=ce(),l=wt(n),o=qe(r,l),o.callback=t??null,vt(n,o,l),e.current.lanes=l,gr(e,l,r),he(e,r),e}function Bl(e,t,n,r){var l=t.current,o=ce(),i=wt(l);return n=ld(n),t.context===null?t.context=n:t.pendingContext=n,t=qe(o,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=vt(l,t,i),e!==null&&(Ae(e,l,i,o),el(e,l,i)),i}function Rl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function sa(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function du(e,t){sa(e,t),(e=e.alternate)&&sa(e,t)}function o0(){return null}var id=typeof reportError=="function"?reportError:function(e){console.error(e)};function fu(e){this._internalRoot=e}Vl.prototype.render=fu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(y(409));Bl(e,t,null,null)};Vl.prototype.unmount=fu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ut(function(){Bl(null,e,null,null)}),t[tt]=null}};function Vl(e){this._internalRoot=e}Vl.prototype.unstable_scheduleHydration=function(e){if(e){var t=Aa();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ct.length&&t!==0&&t<ct[n].priority;n++);ct.splice(n,0,e),n===0&&ja(e)}};function pu(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Wl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function aa(){}function i0(e,t,n,r,l){if(l){if(typeof r=="function"){var o=r;r=function(){var c=Rl(i);o.call(c)}}var i=od(t,r,e,0,null,!1,!1,"",aa);return e._reactRootContainer=i,e[tt]=i.current,ir(e.nodeType===8?e.parentNode:e),Ut(),i}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var u=r;r=function(){var c=Rl(s);u.call(c)}}var s=cu(e,0,!1,null,null,!1,!1,"",aa);return e._reactRootContainer=s,e[tt]=s.current,ir(e.nodeType===8?e.parentNode:e),Ut(function(){Bl(t,s,n,r)}),s}function Hl(e,t,n,r,l){var o=n._reactRootContainer;if(o){var i=o;if(typeof l=="function"){var u=l;l=function(){var s=Rl(i);u.call(s)}}Bl(t,i,e,l)}else i=i0(n,t,e,l,r);return Rl(i)}Fa=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=bn(t.pendingLanes);n!==0&&(Di(t,n|1),he(t,H()),!(L&6)&&(kn=H()+500,_t()))}break;case 13:Ut(function(){var r=nt(e,1);if(r!==null){var l=ce();Ae(r,e,1,l)}}),du(e,1)}};Mi=function(e){if(e.tag===13){var t=nt(e,134217728);if(t!==null){var n=ce();Ae(t,e,134217728,n)}du(e,134217728)}};Oa=function(e){if(e.tag===13){var t=wt(e),n=nt(e,t);if(n!==null){var r=ce();Ae(n,e,t,r)}du(e,t)}};Aa=function(){return D};$a=function(e,t){var n=D;try{return D=e,t()}finally{D=n}};Ho=function(e,t,n){switch(t){case"input":if($o(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=Fl(r);if(!l)throw Error(y(90));ga(r),$o(r,l)}}}break;case"textarea":ya(e,n);break;case"select":t=n.value,t!=null&&an(e,!!n.multiple,t,!1)}};Ca=iu;Na=Ut;var u0={usingClientEntryPoint:!1,Events:[yr,tn,Fl,Sa,Ea,iu]},An={findFiberByHostInstance:Lt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},s0={bundleType:An.bundleType,version:An.version,rendererPackageName:An.rendererPackageName,rendererConfig:An.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:lt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=za(e),e===null?null:e.stateNode},findFiberByHostInstance:An.findFiberByHostInstance||o0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&($n=__REACT_DEVTOOLS_GLOBAL_HOOK__,!$n.isDisabled&&$n.supportsFiber))try{Ll=$n.inject(s0),We=$n}catch{}var $n;Ee.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=u0;Ee.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!pu(t))throw Error(y(200));return l0(e,t,null,n)};Ee.createRoot=function(e,t){if(!pu(e))throw Error(y(299));var n=!1,r="",l=id;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=cu(e,1,!1,null,null,n,!1,r,l),e[tt]=t.current,ir(e.nodeType===8?e.parentNode:e),new fu(t)};Ee.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(y(188)):(e=Object.keys(e).join(","),Error(y(268,e)));return e=za(t),e=e===null?null:e.stateNode,e};Ee.flushSync=function(e){return Ut(e)};Ee.hydrate=function(e,t,n){if(!Wl(t))throw Error(y(200));return Hl(null,e,t,!0,n)};Ee.hydrateRoot=function(e,t,n){if(!pu(e))throw Error(y(405));var r=n!=null&&n.hydratedSources||null,l=!1,o="",i=id;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=od(t,null,e,1,n??null,l,!1,o,i),e[tt]=t.current,ir(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new Vl(t)};Ee.render=function(e,t,n){if(!Wl(t))throw Error(y(200));return Hl(null,e,t,!1,n)};Ee.unmountComponentAtNode=function(e){if(!Wl(e))throw Error(y(40));return e._reactRootContainer?(Ut(function(){Hl(null,null,e,!1,function(){e._reactRootContainer=null,e[tt]=null})}),!0):!1};Ee.unstable_batchedUpdates=iu;Ee.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Wl(n))throw Error(y(200));if(e==null||e._reactInternals===void 0)throw Error(y(38));return Hl(e,t,n,!1,r)};Ee.version="18.3.1-next-f1338f8080-20240426"});var cd=Ke((vm,ad)=>{"use strict";function sd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(sd)}catch(e){console.error(e)}}sd(),ad.exports=ud()});var fd=Ke(mu=>{"use strict";var dd=cd();mu.createRoot=dd.createRoot,mu.hydrateRoot=dd.hydrateRoot;var xm});var md=Ke(Ql=>{"use strict";var a0=je(),c0=Symbol.for("react.element"),d0=Symbol.for("react.fragment"),f0=Object.prototype.hasOwnProperty,p0=a0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,m0={key:!0,ref:!0,__self:!0,__source:!0};function pd(e,t,n){var r,l={},o=null,i=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)f0.call(t,r)&&!m0.hasOwnProperty(r)&&(l[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)l[r]===void 0&&(l[r]=t[r]);return{$$typeof:c0,type:e,key:o,ref:i,props:l,_owner:p0.current}}Ql.Fragment=d0;Ql.jsx=pd;Ql.jsxs=pd});var ne=Ke((Sm,gd)=>{"use strict";gd.exports=md()});var Od=$(je()),Ad=$(fd());var _n=$(je());var hd=$(je()),U=$(ne()),g0="#0A0A0A",h0="#2A2D33",y0="rgba(255, 255, 255, 0.05)",v0=100,xr=88,x0=1.5;function Qe(e,t,n,r){return Number.isFinite(e)?Math.min(Math.max(e,t),n):r}function Vt({settings:e,size:t=220}){let n=(0,hd.useId)().replace(/:/g,""),[r,l,o]=e.color,i=Math.round(Qe(r,0,255,0)),u=Math.round(Qe(l,0,255,255)),s=Math.round(Qe(o,0,255,127)),c=Qe(e.opacity/255,0,1,1),g=`rgba(${i}, ${u}, ${s}, ${c})`,p=v0,m=Qe(e.thickness,.5,40,2),v=Math.max(m,1),x=Qe(e.gap,0,xr-1,6),S=Math.min(Qe(e.length,1,xr,42),xr-x),M=x,d=x+S,a=m>=x0&&c>0,f=Qe(m*.6,1,3.5,2),h;if(e.kind==="dot"){let w=Qe(Math.max(v,2),2,xr,2);h=(0,U.jsx)("circle",{cx:p,cy:p,r:w,fill:g,shapeRendering:"geometricPrecision"})}else if(e.kind==="ring"){let w=Qe(e.length,8,xr,42);h=(0,U.jsx)("circle",{cx:p,cy:p,r:w,fill:"none",stroke:g,strokeWidth:v,shapeRendering:"geometricPrecision"})}else{let w=[[p-d,p,p-M,p],[p+M,p,p+d,p],[p,p-d,p,p-M],[p,p+M,p,p+d]];h=(0,U.jsx)("g",{stroke:g,strokeWidth:v,strokeLinecap:"round",shapeRendering:"geometricPrecision",children:w.map(([C,N,_,Y],P)=>(0,U.jsx)("line",{x1:C,y1:N,x2:_,y2:Y,shapeRendering:"geometricPrecision"},P))})}return(0,U.jsxs)("svg",{width:t,height:t,viewBox:"0 0 200 200",role:"img","aria-label":"\u041F\u0440\u0435\u0432\u044C\u044E \u043F\u0440\u0438\u0446\u0435\u043B\u0430",shapeRendering:"geometricPrecision",style:{display:"block",maxWidth:"100%",height:"auto"},children:[(0,U.jsxs)("defs",{children:[(0,U.jsxs)("radialGradient",{id:`${n}-vignette`,cx:"50%",cy:"50%",r:"70%",children:[(0,U.jsx)("stop",{offset:"0%",stopColor:"#000000",stopOpacity:"0"}),(0,U.jsx)("stop",{offset:"58%",stopColor:"#000000",stopOpacity:"0"}),(0,U.jsx)("stop",{offset:"88%",stopColor:"#000000",stopOpacity:"0.45"}),(0,U.jsx)("stop",{offset:"100%",stopColor:"#000000",stopOpacity:"0.8"})]}),a&&(0,U.jsx)("filter",{id:`${n}-glow`,filterUnits:"userSpaceOnUse",x:"0",y:"0",width:"200",height:"200",colorInterpolationFilters:"sRGB",children:(0,U.jsx)("feDropShadow",{dx:"0",dy:"0",stdDeviation:f,floodColor:`rgb(${i}, ${u}, ${s})`,floodOpacity:.6*c})})]}),(0,U.jsx)("circle",{cx:p,cy:p,r:92,fill:g0}),(0,U.jsxs)("g",{stroke:y0,strokeWidth:1,fill:"none",shapeRendering:"crispEdges",children:[(0,U.jsx)("circle",{cx:p,cy:p,r:78}),(0,U.jsx)("circle",{cx:p,cy:p,r:40}),(0,U.jsx)("line",{x1:10,y1:p,x2:190,y2:p,shapeRendering:"crispEdges"}),(0,U.jsx)("line",{x1:p,y1:10,x2:p,y2:190,shapeRendering:"crispEdges"})]}),(0,U.jsx)("circle",{cx:p,cy:p,r:92,fill:`url(#${n}-vignette)`}),(0,U.jsx)("g",{filter:a?`url(#${n}-glow)`:void 0,shapeRendering:"geometricPrecision",children:h}),(0,U.jsx)("circle",{cx:p,cy:p,r:91.5,fill:"none",stroke:h0,strokeWidth:1,shapeRendering:"geometricPrecision"})]})}var Sr=$(je());function yd(e){let t=JSON.stringify(e);return btoa(unescape(encodeURIComponent(t))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function vd(e){try{let t=e.trim().replace(/-/g,"+").replace(/_/g,"/");if(t.length===0)return null;let n=t.padEnd(Math.ceil(t.length/4)*4,"="),r=decodeURIComponent(escape(atob(n))),l=JSON.parse(r);return w0(l)?l:null}catch{return null}}function w0(e){if(typeof e!="object"||e===null||Array.isArray(e))return!1;let t=e;return typeof t.name=="string"&&typeof t.created=="string"&&(t.kind==="cross"||t.kind==="dot"||t.kind==="ring")&&typeof t.thickness=="number"&&typeof t.gap=="number"&&typeof t.length=="number"&&typeof t.opacity=="number"&&Array.isArray(t.color)&&t.color.length===4&&t.color.every(n=>typeof n=="number")}var Ed=$(je());var Cn=$(je()),Ye=$(ne()),xd="#00FF7F",k0="rgba(42, 42, 42, 0.96)",S0="#E6E8EB",E0=`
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
`;function Wt({message:e,duration:t=2500,onClose:n}){let[r,l]=(0,Cn.useState)(!1),o=(0,Cn.useRef)(n);return o.current=n,(0,Cn.useEffect)(()=>{let u=window.setTimeout(()=>l(!0),Math.max(t-220,0)),s=window.setTimeout(()=>o.current?.(),t);return()=>{window.clearTimeout(u),window.clearTimeout(s)}},[t]),(0,Ye.jsxs)(Ye.Fragment,{children:[(0,Ye.jsx)("style",{children:E0}),(0,Ye.jsxs)("div",{className:"toast-root",role:"status","aria-live":"polite",style:{position:"fixed",left:"50%",bottom:28,transform:"translate(-50%, 0)",display:"flex",alignItems:"center",gap:12,padding:"12px 18px 12px 14px",borderRadius:14,background:k0,border:"1px solid rgba(0, 255, 127, 0.6)",color:S0,fontSize:13.5,boxShadow:"0 18px 40px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(0, 255, 127, 0.08)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",zIndex:1e3,pointerEvents:"none",maxWidth:"calc(100vw - 32px)",boxSizing:"border-box",overflow:"hidden",animation:r?"toast-out 220ms ease-in forwards":"toast-in 300ms cubic-bezier(0.22, 1, 0.36, 1) both"},children:[(0,Ye.jsx)("span",{"aria-hidden":"true",style:{display:"inline-flex",alignItems:"center",justifyContent:"center",width:26,height:26,flex:"0 0 auto",borderRadius:"50%",background:xd,color:"#07160D",fontSize:15,fontWeight:700,lineHeight:1},children:"\u2713"}),(0,Ye.jsx)("span",{children:e}),(0,Ye.jsx)("span",{"aria-hidden":"true",className:"toast-progress",style:{position:"absolute",left:0,bottom:0,width:"100%",height:2,background:xd,transformOrigin:"left center",animation:`toast-progress ${t}ms linear forwards`}})]})]})}var E=$(ne()),Nn="#00FF7F",C0="#07160D",N0="#34383F",_0="#E6E8EB",wd="#9AA0A6",kd="#6E747C",T0="Inter, Segoe UI, system-ui, -apple-system, sans-serif",z0="https://github.com/los71ng/crosshair-overlay-rust/releases/latest",P0="https://github.com/los71ng/crosshair-overlay-rust",gu="0079FA4751FFD81B11227A50E878581BCBFFB7ED54E4E4506664DBC166E69461",R0=`
.trust-download {
  width: 100%;
  color: ${_0};
  font-family: ${T0};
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
  color: ${Nn};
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
  color: ${wd};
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
  background: linear-gradient(180deg, #4dffab 0%, ${Nn} 44%, #00cf68 100%);
  color: ${C0};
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
  border: 1px solid ${N0};
  border-radius: 10px;
  background: #101216;
  color: ${wd};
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
  color: ${Nn};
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
  color: ${kd};
  transition: color 150ms ease;
}
.trust-hash:hover .trust-hash-copy {
  color: ${Nn};
}

.trust-hash-hint {
  margin: -4px 0 0;
  color: ${kd};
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
  color: ${Nn};
  filter: drop-shadow(0 0 6px rgba(0, 255, 127, 0.35));
}

.trust-github-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  align-self: flex-start;
  margin-top: auto;
  padding-top: 4px;
  color: ${Nn};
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
`;function wr(){let[e,t]=(0,Ed.useState)(null);async function n(){try{if(!navigator.clipboard?.writeText)throw new Error("Clipboard API \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D");await navigator.clipboard.writeText(gu),t("SHA-256 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D!");return}catch{}let r=document.createElement("textarea");r.value=gu,r.setAttribute("readonly",""),r.style.position="fixed",r.style.left="-9999px",r.style.opacity="0",document.body.appendChild(r),r.select();let l=!1;try{l=document.execCommand("copy")}catch{l=!1}r.remove(),t(l?"SHA-256 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D!":"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u2014 \u0432\u044B\u0434\u0435\u043B\u0438\u0442\u0435 \u0445\u0435\u0448 \u0432\u0440\u0443\u0447\u043D\u0443\u044E")}return(0,E.jsxs)("section",{className:"trust-download","aria-label":"\u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435 \u0438 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C",children:[(0,E.jsx)("style",{children:R0}),(0,E.jsxs)("div",{className:"trust-grid",children:[(0,E.jsxs)("article",{className:"trust-card",children:[(0,E.jsxs)("div",{className:"trust-head",children:[(0,E.jsx)("span",{className:"trust-icon","aria-hidden":"true",children:(0,E.jsx)(Sd,{})}),(0,E.jsxs)("div",{children:[(0,E.jsx)("h2",{className:"trust-title",children:"\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0434\u043B\u044F Windows"}),(0,E.jsxs)("p",{className:"trust-text",children:["\u0413\u043E\u0442\u043E\u0432\u044B\u0439 ",(0,E.jsx)("code",{children:".exe"})," \u0434\u043B\u044F Windows 10/11. \u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0444\u0430\u0439\u043B \u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043F\u0440\u0438\u0446\u0435\u043B."]})]})]}),(0,E.jsxs)("a",{className:"trust-download-btn",href:z0,target:"_blank",rel:"noreferrer noopener",children:[(0,E.jsx)(Sd,{size:17}),"\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0434\u043B\u044F Windows"]}),(0,E.jsxs)("button",{type:"button",className:"trust-hash",onClick:n,title:"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C SHA-256","aria-label":"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C SHA-256 \u0445\u0435\u0448 \u0444\u0430\u0439\u043B\u0430",children:[(0,E.jsx)("span",{className:"trust-hash-label",children:"SHA-256"}),(0,E.jsx)("code",{className:"trust-hash-code",children:gu}),(0,E.jsx)("span",{className:"trust-hash-copy","aria-hidden":"true",children:(0,E.jsx)(D0,{})})]}),(0,E.jsx)("p",{className:"trust-hash-hint",children:"\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0445\u0435\u0448, \u0447\u0442\u043E\u0431\u044B \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C"})]}),(0,E.jsxs)("article",{className:"trust-card",children:[(0,E.jsxs)("div",{className:"trust-head",children:[(0,E.jsx)("span",{className:"trust-icon","aria-hidden":"true",children:(0,E.jsx)(L0,{})}),(0,E.jsxs)("div",{children:[(0,E.jsx)("h2",{className:"trust-title",children:"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u043E\u0434 \u0438 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C"}),(0,E.jsx)("p",{className:"trust-text",children:"Crosshair Overlay \u2014 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0441 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u043C \u043A\u043E\u0434\u043E\u043C \u043D\u0430 GitHub. \u041E\u0432\u0435\u0440\u043B\u0435\u0439 \u043D\u0435 \u0447\u0438\u0442\u0430\u0435\u0442 \u043F\u0430\u043C\u044F\u0442\u044C \u0438\u0433\u0440 \u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043A\u0430\u043A \u0432\u043D\u0435\u0448\u043D\u0435\u0435 \u043E\u043A\u043D\u043E."})]})]}),(0,E.jsxs)("ul",{className:"trust-points",children:[(0,E.jsxs)("li",{className:"trust-point",children:[(0,E.jsx)("span",{className:"trust-check","aria-hidden":"true",children:(0,E.jsx)(hu,{})}),"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u043E\u0434 \u043D\u0430 GitHub \u2014 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0441\u0431\u043E\u0440\u043A\u0443 \u0438 \u043B\u043E\u0433\u0438\u043A\u0443."]}),(0,E.jsxs)("li",{className:"trust-point",children:[(0,E.jsx)("span",{className:"trust-check","aria-hidden":"true",children:(0,E.jsx)(hu,{})}),"\u041D\u0435 \u0447\u0438\u0442\u0430\u0435\u0442 \u043F\u0430\u043C\u044F\u0442\u044C \u0438\u0433\u0440 \u0438 \u043D\u0435 \u0432\u043D\u0435\u0434\u0440\u044F\u0435\u0442\u0441\u044F \u0432 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u044B."]}),(0,E.jsxs)("li",{className:"trust-point",children:[(0,E.jsx)("span",{className:"trust-check","aria-hidden":"true",children:(0,E.jsx)(hu,{})}),"\u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043A\u0430\u043A \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u043E\u0432\u0435\u0440\u043B\u0435\u0439 \u043F\u043E\u0432\u0435\u0440\u0445 \u043E\u043A\u043E\u043D."]})]}),(0,E.jsxs)("a",{className:"trust-github-link",href:P0,target:"_blank",rel:"noreferrer noopener",children:["\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u043E\u0434 \u043D\u0430 GitHub",(0,E.jsx)(M0,{})]})]})]}),e!==null&&(0,E.jsx)(Wt,{message:e,duration:2200,onClose:()=>t(null)})]})}function Sd({size:e=20}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,E.jsx)("path",{d:"M12 3v11"}),(0,E.jsx)("path",{d:"m7.5 10 4.5 4.5 4.5-4.5"}),(0,E.jsx)("path",{d:"M4 20h16"})]})}function L0(){return(0,E.jsxs)("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,E.jsx)("path",{d:"M12 2.8 20 6v5.4c0 4.7-3.2 8.1-8 9.8-4.8-1.7-8-5.1-8-9.8V6l8-3.2Z"}),(0,E.jsx)("path",{d:"m8.6 11.8 2.3 2.3 4.5-4.5"})]})}function hu(){return(0,E.jsx)("svg",{width:15,height:15,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,E.jsx)("path",{d:"m2.8 8.4 3.1 3.1 7.3-7.3"})})}function D0(){return(0,E.jsxs)("svg",{width:15,height:15,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,E.jsx)("rect",{x:"9",y:"9",width:"11",height:"11",rx:"2",shapeRendering:"geometricPrecision"}),(0,E.jsx)("path",{d:"M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"})]})}function M0(){return(0,E.jsxs)("svg",{width:14,height:14,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,E.jsx)("path",{d:"M7 17 17 7"}),(0,E.jsx)("path",{d:"M8 7h9v9"})]})}var yu="savedCrosshairs",Nd="/?view=library",_d="library",vu="crosshair-overlay:apply",I0="\u0411\u0435\u0437 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F",F0="cross",O0=2,A0=6,$0=42,Cd=[0,255,127,255],j0=255;function Tt(e,t,n,r){return typeof e!="number"||!Number.isFinite(e)?r:Math.min(Math.max(e,t),n)}function U0(){let e=new Date,t=String(e.getDate()).padStart(2,"0"),n=String(e.getMonth()+1).padStart(2,"0");return`${t}.${n}.${e.getFullYear()}`}function b0(e){if(!Array.isArray(e))return[...Cd];let t=Tt(e[0],0,255,NaN),n=Tt(e[1],0,255,NaN),r=Tt(e[2],0,255,NaN);if(Number.isNaN(t)||Number.isNaN(n)||Number.isNaN(r))return[...Cd];let l=e.length>=4?Tt(e[3],0,255,255):255;return[Math.round(t),Math.round(n),Math.round(r),Math.round(l)]}function Td(e){let t=typeof e.name=="string"&&e.name.trim()!==""?e.name.trim():I0,n=typeof e.created=="string"&&e.created.trim()!==""?e.created:U0(),r=e.kind==="cross"||e.kind==="dot"||e.kind==="ring"?e.kind:F0,l=Tt(e.thickness,.1,50,O0),o=Tt(e.gap,0,200,A0),i=Tt(e.length,0,200,$0),u=b0(e.color),s=Math.round(Tt(e.opacity,0,255,j0));return{name:t,created:n,kind:r,thickness:l,gap:o,length:i,color:u,opacity:s}}function B0(e,t){if(typeof e!="object"||e===null||Array.isArray(e))return null;let n=e,r=Td(n),l=n.id,o=typeof l=="number"&&Number.isFinite(l)?Math.trunc(l):t;return{...r,id:o}}function V0(e){let t=1;for(let l of e){if(typeof l!="object"||l===null)continue;let o=l.id;typeof o=="number"&&Number.isFinite(o)&&o>=t&&(t=Math.trunc(o)+1)}let n=new Set,r=[];for(let l of e){let o=B0(l,t);if(o!==null){if(n.has(o.id)){for(;n.has(t);)t+=1;o.id=t}n.add(o.id),o.id>=t&&(t=o.id+1),r.push(o)}}return r}function zd(e){try{window.sessionStorage.setItem(vu,JSON.stringify(e))}catch{}}function Pd(){if(typeof window>"u")return null;try{let e=window.sessionStorage.getItem(vu);if(e===null)return null;let t=JSON.parse(e);return typeof t!="object"||t===null||Array.isArray(t)?null:Td(t)}catch{return null}}function Rd(){try{window.sessionStorage.removeItem(vu)}catch{}}function Yl(){if(typeof window>"u")return[];try{let e=window.localStorage.getItem(yu);if(e===null)return[];let t=JSON.parse(e);if(!Array.isArray(t))return[];let n=V0(t),r=JSON.stringify(n);if(r!==e)try{window.localStorage.setItem(yu,r)}catch{}return n}catch{return[]}}function Kl(e){window.localStorage.setItem(yu,JSON.stringify(e))}function Ld(e,t){let n=new Set(t.map(o=>o.name));if(!n.has(e))return e;let r=`${e} (\u043A\u043E\u043F\u0438\u044F)`;if(!n.has(r))return r;let l=2;for(;n.has(`${e} (\u043A\u043E\u043F\u0438\u044F ${l})`);)l+=1;return`${e} (\u043A\u043E\u043F\u0438\u044F ${l})`}var z=$(ne()),kr="#00FF7F",xu="#07160D",wu="#34383F",ku="#E6E8EB",Su="#9AA0A6",W0="Inter, Segoe UI, system-ui, -apple-system, sans-serif",H0=[{value:"cross",label:"\u041A\u0440\u0435\u0441\u0442"},{value:"dot",label:"\u0422\u043E\u0447\u043A\u0430"},{value:"ring",label:"\u041A\u0440\u0443\u0433"}],Q0={name:"Neon Fang",created:"09.12.2026",kind:"cross",thickness:2,gap:6,length:42,color:[0,255,127,255],opacity:255},Y0=`
.designer-page {
  min-height: calc(100vh - var(--app-header-height, 64px));
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: clamp(20px, 5vw, 56px) clamp(16px, 4vw, 40px);
  color: ${ku};
  font-family: ${W0};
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
  color: ${Su};
  font-size: 13.5px;
}

.designer-badge {
  flex: 0 0 auto;
  margin-top: 4px;
  padding: 5px 11px;
  border: 1px solid rgba(0, 255, 127, 0.4);
  border-radius: 999px;
  background: rgba(0, 255, 127, 0.09);
  color: ${kr};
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
  color: ${Su};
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
  color: ${Su};
  font-size: 12px;
}

.designer-input {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid ${wu};
  border-radius: 10px;
  background: #14161a;
  color: ${ku};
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
  border: 1px solid ${wu};
  border-radius: 10px;
  background: #15171b;
  color: ${ku};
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
  color: ${kr};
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
  border: 2px solid ${xu};
  border-radius: 50%;
  background: ${kr};
  box-shadow: 0 0 10px rgba(0, 255, 127, 0.55);
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;
}
.designer-range::-moz-range-thumb {
  width: 14px;
  height: 14px;
  border: 2px solid ${xu};
  border-radius: 50%;
  background: ${kr};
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
  border: 1px solid ${wu};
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
  background: linear-gradient(180deg, #4dffab 0%, ${kr} 44%, #00cf68 100%);
  color: ${xu};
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
`;function Cu(){let[e,t]=(0,Sr.useState)(()=>Pd()??Q0),[n,r]=(0,Sr.useState)(null);(0,Sr.useEffect)(()=>{Rd()},[]);function l(u,s){t(c=>({...c,[u]:s}))}async function o(){let u=yd(e),s=`${window.location.origin}?d=${u}`;if(!navigator.clipboard?.writeText){window.prompt("\u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443:",s);return}try{await navigator.clipboard.writeText(s),r("\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430!")}catch{window.prompt("\u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443:",s)}}let i=Math.round((1-e.opacity/255)*100);return(0,z.jsxs)("main",{className:"designer-page",children:[(0,z.jsx)("style",{children:Y0}),(0,z.jsxs)("div",{className:"designer-shell",children:[(0,z.jsxs)("section",{className:"designer-card",children:[(0,z.jsxs)("header",{className:"designer-header",children:[(0,z.jsxs)("div",{children:[(0,z.jsx)("h1",{className:"designer-title",children:"Designer"}),(0,z.jsx)("p",{className:"designer-subtitle",children:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043F\u0440\u0438\u0446\u0435\u043B \u0438 \u043F\u043E\u0434\u0435\u043B\u0438\u0442\u0435\u0441\u044C \u0438\u043C \u0441\u0441\u044B\u043B\u043A\u043E\u0439."})]}),(0,z.jsx)("span",{className:"designer-badge",children:"Demo"})]}),(0,z.jsxs)("div",{className:"designer-grid",children:[(0,z.jsxs)("div",{className:"designer-preview-panel",children:[(0,z.jsx)(Vt,{settings:e,size:260}),(0,z.jsx)("p",{className:"designer-preview-caption",children:"Live preview (demo)"})]}),(0,z.jsxs)("div",{className:"designer-controls",children:[(0,z.jsx)(Ht,{label:"\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",children:(0,z.jsx)("input",{className:"designer-input",value:e.name,onChange:u=>l("name",u.target.value),placeholder:"\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, Neon Fang"})}),(0,z.jsx)(Ht,{label:"\u0422\u0438\u043F",children:(0,z.jsx)("div",{className:"designer-kinds",children:H0.map(({value:u,label:s})=>{let c=e.kind===u;return(0,z.jsx)("button",{type:"button",className:"designer-kind","aria-pressed":c,onClick:()=>l("kind",u),children:s},u)})})}),(0,z.jsx)(Ht,{label:`\u0422\u043E\u043B\u0449\u0438\u043D\u0430 \xB7 ${e.thickness.toFixed(1)}`,children:(0,z.jsx)("input",{className:"designer-range",type:"range",min:1,max:20,step:.5,value:e.thickness,onChange:u=>l("thickness",Number(u.target.value))})}),(0,z.jsx)(Ht,{label:`\u041E\u0442\u0441\u0442\u0443\u043F \u043E\u0442 \u0446\u0435\u043D\u0442\u0440\u0430 \xB7 ${e.gap.toFixed(1)}`,children:(0,z.jsx)("input",{className:"designer-range",type:"range",min:0,max:40,step:.5,value:e.gap,onChange:u=>l("gap",Number(u.target.value))})}),(0,z.jsx)(Ht,{label:`\u0414\u043B\u0438\u043D\u0430 \u043B\u0443\u0447\u0435\u0439 \xB7 ${e.length.toFixed(1)}`,children:(0,z.jsx)("input",{className:"designer-range",type:"range",min:0,max:120,step:.5,value:e.length,onChange:u=>l("length",Number(u.target.value))})}),(0,z.jsx)(Ht,{label:"\u0426\u0432\u0435\u0442",children:(0,z.jsx)("input",{className:"designer-color",type:"color",value:K0(e.color),onChange:u=>l("color",G0(u.target.value))})}),(0,z.jsx)(Ht,{label:`\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C \xB7 ${i}%`,children:(0,z.jsx)("input",{className:"designer-range",type:"range",min:0,max:100,step:1,value:i,onChange:u=>l("opacity",Math.round((1-Number(u.target.value)/100)*255))})}),(0,z.jsx)("button",{type:"button",className:"designer-share",onClick:o,children:"Share"})]})]})]}),(0,z.jsx)(wr,{})]}),n!==null&&(0,z.jsx)(Wt,{message:n,onClose:()=>r(null)})]})}function Ht({label:e,children:t}){return(0,z.jsxs)("label",{className:"designer-field",children:[(0,z.jsx)("span",{className:"designer-label",children:e}),t]})}function K0([e,t,n]){return`#${Eu(e)}${Eu(t)}${Eu(n)}`}function G0(e){let[t,n,r]=X0(e);return[t,n,r,255]}function X0(e){let t=e.replace("#",""),n=t.length===3?t.split("").map(l=>l+l).join(""):t.slice(0,6),r=Number.parseInt(n,16);return Number.isNaN(r)?[0,255,127]:[r>>16&255,r>>8&255,r&255]}function Eu(e){return Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0")}var Q=$(ne()),Er="#00FF7F",Nu="#E6E8EB",Z0="#9AA0A6",J0="Inter, Segoe UI, system-ui, -apple-system, sans-serif",q0="https://github.com/los71ng/crosshair-overlay-rust",em=`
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
  font-family: ${J0};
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
  color: ${Nu};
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
  color: ${Er};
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
  color: ${Z0};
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
  color: ${Nu};
  background: rgba(255, 255, 255, 0.04);
}
.app-nav-btn:focus-visible {
  outline: 2px solid rgba(0, 255, 127, 0.65);
  outline-offset: 2px;
}
.app-nav-btn[aria-current="page"] {
  color: ${Er};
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
  background: ${Er};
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
  color: ${Nu};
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
`;function _u({active:e,onNavigate:t}){return(0,Q.jsxs)("header",{className:"app-header",children:[(0,Q.jsx)("style",{children:em}),(0,Q.jsxs)("div",{className:"app-header-inner",children:[(0,Q.jsxs)("button",{type:"button",className:"app-logo","aria-label":"Crosshair Overlay \u2014 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0414\u0438\u0437\u0430\u0439\u043D\u0435\u0440",onClick:()=>t("designer"),children:[(0,Q.jsx)("span",{className:"app-logo-mark","aria-hidden":"true",children:(0,Q.jsxs)("svg",{width:28,height:28,viewBox:"0 0 28 28",children:[(0,Q.jsx)("circle",{cx:14,cy:14,r:11.5,fill:"none",stroke:"rgba(0, 255, 127, 0.28)",strokeWidth:1}),(0,Q.jsx)("path",{d:"M14 4.5v5.5M14 18v5.5M4.5 14H10M18 14h5.5",fill:"none",stroke:Er,strokeWidth:2,strokeLinecap:"round"}),(0,Q.jsx)("circle",{cx:14,cy:14,r:1.7,fill:Er})]})}),(0,Q.jsxs)("span",{className:"app-logo-text",children:["Crosshair ",(0,Q.jsx)("em",{children:"Overlay"})]})]}),(0,Q.jsxs)("nav",{className:"app-nav","aria-label":"\u0420\u0430\u0437\u0434\u0435\u043B\u044B \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F",children:[(0,Q.jsx)("button",{type:"button",className:"app-nav-btn","aria-current":e==="designer"?"page":void 0,onClick:()=>t("designer"),children:"\u0414\u0438\u0437\u0430\u0439\u043D\u0435\u0440"}),(0,Q.jsx)("button",{type:"button",className:"app-nav-btn","aria-current":e==="library"?"page":void 0,onClick:()=>t("library"),children:"\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430"})]}),(0,Q.jsxs)("a",{className:"app-github",href:q0,target:"_blank",rel:"noreferrer noopener","aria-label":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0440\u0435\u043F\u043E\u0437\u0438\u0442\u043E\u0440\u0438\u0439 Crosshair Overlay \u043D\u0430 GitHub",children:[(0,Q.jsx)("span",{className:"app-github-icon","aria-hidden":"true",children:(0,Q.jsx)("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"currentColor",children:(0,Q.jsx)("path",{d:"M12 2C6.48 2 2 6.58 2 12.26c0 4.51 2.87 8.33 6.84 9.68.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.4 9.4 0 0 1 2.5-.34c.85 0 1.71.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"})})}),(0,Q.jsx)("span",{className:"app-github-text",children:"GitHub"})]})]})]})}var Tu=$(je());var R=$(ne()),Qt="#00FF7F",Dd="#07160D",tm="#363A41",nm="#34383F",Md="#E6E8EB",zu="#9AA0A6",rm="#6E747C",lm="Inter, Segoe UI, system-ui, -apple-system, sans-serif",om=`
.mylib-page {
  min-height: calc(100vh - var(--app-header-height, 64px));
  padding: clamp(20px, 4vw, 44px) clamp(16px, 4vw, 40px);
  color: ${Md};
  font-family: ${lm};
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
  color: ${zu};
  font-size: 13.5px;
}

.mylib-back {
  color: ${Qt};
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
  color: ${zu};
  font-size: 12px;
}

.mylib-meta {
  margin: 6px 0 0;
  color: ${rm};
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
  background: ${Qt};
  border-color: ${Qt};
  color: ${Dd};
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
  background: ${tm};
  border-color: ${nm};
  color: ${Md};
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
  border: 1px solid ${Qt};
  border-radius: 11px;
  background: linear-gradient(180deg, #35ff9d 0%, ${Qt} 48%, #00d36a 100%);
  color: ${Dd};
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
`;function Pu(){let[e,t]=(0,Tu.useState)(()=>Yl()),[n,r]=(0,Tu.useState)(null);function l(i){zd(i),window.location.assign("/")}function o(i){let u=e.filter(s=>s.id!==i);try{Kl(u),t(u),r(null)}catch{r("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u0440\u0438\u0446\u0435\u043B: \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0437\u0430\u043F\u0440\u0435\u0442\u0438\u043B \u0437\u0430\u043F\u0438\u0441\u044C.")}}return(0,R.jsxs)("main",{className:"mylib-page",children:[(0,R.jsx)("style",{children:om}),(0,R.jsxs)("div",{className:"mylib-shell",children:[(0,R.jsxs)("header",{className:"mylib-header",children:[(0,R.jsxs)("div",{children:[(0,R.jsx)("h1",{className:"mylib-title",children:"My Library"}),(0,R.jsxs)("p",{className:"mylib-subtitle",children:["\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 \u043F\u0440\u0438\u0446\u0435\u043B\u044B: ",e.length]})]}),(0,R.jsx)("a",{className:"mylib-back",href:"/",children:"\u2190 \u0412 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440"})]}),n!==null&&(0,R.jsx)("p",{className:"mylib-error",role:"alert",children:n}),e.length===0?(0,R.jsx)(im,{}):(0,R.jsx)("div",{className:"mylib-grid",children:e.map(i=>(0,R.jsxs)("article",{className:"mylib-card",children:[(0,R.jsx)("div",{className:"mylib-preview",children:(0,R.jsx)(Vt,{settings:i,size:150})}),(0,R.jsx)("h2",{className:"mylib-name",title:i.name,children:i.name}),(0,R.jsxs)("p",{className:"mylib-date",children:["\u0421\u043E\u0437\u0434\u0430\u043D ",i.created]}),(0,R.jsxs)("p",{className:"mylib-meta",children:[um(i.kind)," \xB7 \u0442\u043E\u043B\u0449\u0438\u043D\u0430"," ",i.thickness.toFixed(1)," \xB7 \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C"," ",Math.round((1-i.opacity/255)*100),"%"]}),(0,R.jsxs)("div",{className:"mylib-actions",children:[(0,R.jsx)("button",{type:"button",className:"mylib-btn mylib-btn-use",onClick:()=>l(i),children:"Use"}),(0,R.jsx)("button",{type:"button",className:"mylib-btn mylib-btn-edit",onClick:()=>l(i),children:"Edit"}),(0,R.jsx)("button",{type:"button",className:"mylib-btn mylib-btn-delete",onClick:()=>o(i.id),children:"Delete"})]})]},i.id))}),(0,R.jsx)("div",{className:"mylib-trust",children:(0,R.jsx)(wr,{})})]})]})}function im(){return(0,R.jsxs)("div",{className:"mylib-empty",children:[(0,R.jsxs)("svg",{className:"mylib-empty-icon",width:120,height:120,viewBox:"0 0 120 120","aria-hidden":"true",style:{marginBottom:6},children:[(0,R.jsx)("circle",{cx:60,cy:60,r:46,fill:"none",stroke:"rgba(0,255,127,0.25)",strokeWidth:2}),(0,R.jsx)("circle",{cx:60,cy:60,r:30,fill:"none",stroke:"rgba(0,255,127,0.45)",strokeWidth:2}),(0,R.jsx)("path",{d:"M60 4v18M60 98v18M4 60h18M98 60h18",stroke:Qt,strokeWidth:2,strokeLinecap:"round"}),(0,R.jsx)("circle",{cx:60,cy:60,r:5,fill:Qt})]}),(0,R.jsx)("h2",{style:{margin:0,fontSize:20,fontWeight:600},children:"\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u043F\u0443\u0441\u0442\u0430"}),(0,R.jsx)("p",{style:{margin:0,maxWidth:380,color:zu,fontSize:13.5},children:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043F\u0440\u0438\u0446\u0435\u043B \u0432 Designer \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0447\u0443\u0436\u0443\u044E \u0441\u0441\u044B\u043B\u043A\u0443 \u2014 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 \u043F\u0440\u0438\u0446\u0435\u043B\u044B \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0437\u0434\u0435\u0441\u044C."}),(0,R.jsx)("a",{href:"/",className:"mylib-cta",children:"\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u0435\u0440\u0432\u044B\u0439 \u043F\u0440\u0438\u0446\u0435\u043B"})]})}function um(e){switch(e){case"dot":return"\u0422\u043E\u0447\u043A\u0430";case"ring":return"\u041A\u0440\u0443\u0433";default:return"\u041A\u0440\u0435\u0441\u0442"}}var ye=$(ne()),sm="#E6E8EB",am=2e3,cm=2100;function Id(){if(typeof window>"u")return{kind:"designer"};let e=new URLSearchParams(window.location.search),t=e.get("d");if(t!==null){let n=vd(t);if(n!==null)return{kind:"shared",settings:n}}return e.get("view")===_d?{kind:"library"}:{kind:"designer"}}function Ru(){let[e,t]=(0,_n.useState)(()=>Id());(0,_n.useEffect)(()=>{let l=()=>t(Id());return window.addEventListener("popstate",l),()=>window.removeEventListener("popstate",l)},[]);function n(l){if(e.kind===l){window.scrollTo(0,0);return}let o=l==="library"?"/?view=library":"/";window.history.pushState({view:l},"",o),t({kind:l}),window.scrollTo(0,0)}let r=e.kind==="shared"?null:e.kind;return(0,ye.jsxs)(ye.Fragment,{children:[(0,ye.jsx)(_u,{active:r,onNavigate:n}),e.kind==="library"?(0,ye.jsx)(Pu,{}):e.kind==="shared"?(0,ye.jsx)(dm,{settings:e.settings}):(0,ye.jsx)(Cu,{})]})}function dm({settings:e}){let[t,n]=(0,_n.useState)(!1),[r,l]=(0,_n.useState)(null);function o(){if(!t){n(!0);try{let i=Yl(),u={...e,id:Date.now(),name:Ld(e.name,i)};Kl([...i,u]),l("\u041F\u0440\u0438\u0446\u0435\u043B \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D \u0432 \u0432\u0430\u0448\u0443 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443!"),window.setTimeout(()=>{window.location.assign(Nd)},cm)}catch{n(!1),l("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u0438\u0446\u0435\u043B")}}}return(0,ye.jsxs)("main",{style:{minHeight:"calc(100vh - var(--app-header-height, 64px))",color:sm,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:28,padding:24,boxSizing:"border-box",fontFamily:"Inter, Segoe UI, system-ui, -apple-system, sans-serif"},children:[(0,ye.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:26,padding:"clamp(20px, 5vw, 36px)",borderRadius:24,border:"1px solid rgba(255, 255, 255, 0.08)",background:"radial-gradient(120% 130% at 50% 0%, rgba(0, 255, 127, 0.07), transparent 52%), linear-gradient(180deg, #202329 0%, #15171b 100%)",boxShadow:"0 1px 0 rgba(255, 255, 255, 0.08) inset, 0 -1px 0 rgba(0, 0, 0, 0.55) inset, 0 36px 80px rgba(0, 0, 0, 0.55), 0 4px 14px rgba(0, 0, 0, 0.4)"},children:[(0,ye.jsx)(Vt,{settings:e,size:360}),(0,ye.jsx)("button",{type:"button",onClick:o,disabled:t,style:{minWidth:280,minHeight:52,padding:"14px 28px",borderRadius:12,border:"1px solid rgba(0, 255, 127, 0.9)",background:t?"#234034":"linear-gradient(180deg, #4dffab 0%, #00ff7f 44%, #00cf68 100%)",color:t?"#8A8F98":"#07160D",fontFamily:"inherit",fontSize:15,fontWeight:700,cursor:t?"default":"pointer",boxShadow:t?"none":"0 1px 0 rgba(255, 255, 255, 0.5) inset, 0 12px 26px rgba(0, 255, 127, 0.26)"},children:t?"\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u043C\u2026":"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0432 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443"})]}),r!==null&&(0,ye.jsx)(Wt,{message:r,duration:am,onClose:()=>l(null)})]})}var Lu=$(ne()),Fd=document.getElementById("root");Fd!==null&&(0,Ad.createRoot)(Fd).render((0,Lu.jsx)(Od.StrictMode,{children:(0,Lu.jsx)(Ru,{})}));})();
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
