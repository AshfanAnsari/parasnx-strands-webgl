(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const u of s)if(u.type==="childList")for(const f of u.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&a(f)}).observe(document,{childList:!0,subtree:!0});function i(s){const u={};return s.integrity&&(u.integrity=s.integrity),s.referrerPolicy&&(u.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?u.credentials="include":s.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(s){if(s.ep)return;s.ep=!0;const u=i(s);fetch(s.href,u)}})();var Hp={exports:{}},lu={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hy;function $1(){if(hy)return lu;hy=1;var l=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(a,s,u){var f=null;if(u!==void 0&&(f=""+u),s.key!==void 0&&(f=""+s.key),"key"in s){u={};for(var h in s)h!=="key"&&(u[h]=s[h])}else u=s;return s=u.ref,{$$typeof:l,type:a,key:f,ref:s!==void 0?s:null,props:u}}return lu.Fragment=t,lu.jsx=i,lu.jsxs=i,lu}var dy;function tb(){return dy||(dy=1,Hp.exports=$1()),Hp.exports}var Ds=tb(),Gp={exports:{}},ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var py;function eb(){if(py)return ne;py=1;var l=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(L){return L===null||typeof L!="object"?null:(L=M&&L[M]||L["@@iterator"],typeof L=="function"?L:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function U(L,k,mt){this.props=L,this.context=k,this.refs=S,this.updater=mt||E}U.prototype.isReactComponent={},U.prototype.setState=function(L,k){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,k,"setState")},U.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function N(){}N.prototype=U.prototype;function R(L,k,mt){this.props=L,this.context=k,this.refs=S,this.updater=mt||E}var F=R.prototype=new N;F.constructor=R,y(F,U.prototype),F.isPureReactComponent=!0;var I=Array.isArray;function O(){}var z={H:null,A:null,T:null,S:null},A=Object.prototype.hasOwnProperty;function C(L,k,mt){var ft=mt.ref;return{$$typeof:l,type:L,key:k,ref:ft!==void 0?ft:null,props:mt}}function H(L,k){return C(L.type,k,L.props)}function at(L){return typeof L=="object"&&L!==null&&L.$$typeof===l}function j(L){var k={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(mt){return k[mt]})}var ut=/\/+/g;function rt(L,k){return typeof L=="object"&&L!==null&&L.key!=null?j(""+L.key):k.toString(36)}function V(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(O,O):(L.status="pending",L.then(function(k){L.status==="pending"&&(L.status="fulfilled",L.value=k)},function(k){L.status==="pending"&&(L.status="rejected",L.reason=k)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function tt(L,k,mt,ft,Tt){var Ct=typeof L;(Ct==="undefined"||Ct==="boolean")&&(L=null);var Bt=!1;if(L===null)Bt=!0;else switch(Ct){case"bigint":case"string":case"number":Bt=!0;break;case"object":switch(L.$$typeof){case l:case t:Bt=!0;break;case _:return Bt=L._init,tt(Bt(L._payload),k,mt,ft,Tt)}}if(Bt)return Tt=Tt(L),Bt=ft===""?"."+rt(L,0):ft,I(Tt)?(mt="",Bt!=null&&(mt=Bt.replace(ut,"$&/")+"/"),tt(Tt,k,mt,"",function(Ce){return Ce})):Tt!=null&&(at(Tt)&&(Tt=H(Tt,mt+(Tt.key==null||L&&L.key===Tt.key?"":(""+Tt.key).replace(ut,"$&/")+"/")+Bt)),k.push(Tt)),1;Bt=0;var Et=ft===""?".":ft+":";if(I(L))for(var bt=0;bt<L.length;bt++)ft=L[bt],Ct=Et+rt(ft,bt),Bt+=tt(ft,k,mt,Ct,Tt);else if(bt=T(L),typeof bt=="function")for(L=bt.call(L),bt=0;!(ft=L.next()).done;)ft=ft.value,Ct=Et+rt(ft,bt++),Bt+=tt(ft,k,mt,Ct,Tt);else if(Ct==="object"){if(typeof L.then=="function")return tt(V(L),k,mt,ft,Tt);throw k=String(L),Error("Objects are not valid as a React child (found: "+(k==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":k)+"). If you meant to render a collection of children, use an array instead.")}return Bt}function Y(L,k,mt){if(L==null)return L;var ft=[],Tt=0;return tt(L,ft,"","",function(Ct){return k.call(mt,Ct,Tt++)}),ft}function vt(L){if(L._status===-1){var k=L._result,mt=k();mt.then(function(ft){(L._status===0||L._status===-1)&&(L._status=1,L._result=ft,mt.status===void 0&&(mt.status="fulfilled",mt.value=ft))},function(ft){(L._status===0||L._status===-1)&&(L._status=2,L._result=ft,mt.status===void 0&&(mt.status="rejected",mt.reason=ft))}),L._status===-1&&(L._status=0,L._result=mt)}if(L._status===1)return L._result.default;throw L._result}var yt=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var k=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(k))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function It(L){var k=z.T,mt={};mt.types=k!==null?k.types:null,z.T=mt;try{var ft=L(),Tt=z.S;Tt!==null&&Tt(mt,ft),typeof ft=="object"&&ft!==null&&typeof ft.then=="function"&&ft.then(O,yt)}catch(Ct){yt(Ct)}finally{k!==null&&mt.types!==null&&(k.types=mt.types),z.T=k}}function Kt(L){var k=z.T;if(k!==null){var mt=k.types;mt===null?k.types=[L]:mt.indexOf(L)===-1&&mt.push(L)}else It(Kt.bind(null,L))}var de={map:Y,forEach:function(L,k,mt){Y(L,function(){k.apply(this,arguments)},mt)},count:function(L){var k=0;return Y(L,function(){k++}),k},toArray:function(L){return Y(L,function(k){return k})||[]},only:function(L){if(!at(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return ne.Activity=g,ne.Children=de,ne.Component=U,ne.Fragment=i,ne.Profiler=s,ne.PureComponent=R,ne.StrictMode=a,ne.Suspense=p,ne.ViewTransition=v,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,ne.__COMPILER_RUNTIME={__proto__:null,c:function(L){return z.H.useMemoCache(L)}},ne.addTransitionType=Kt,ne.cache=function(L){return function(){return L.apply(null,arguments)}},ne.cacheSignal=function(){return null},ne.cloneElement=function(L,k,mt){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var ft=y({},L.props),Tt=L.key;if(k!=null)for(Ct in k.key!==void 0&&(Tt=""+k.key),k)!A.call(k,Ct)||Ct==="key"||Ct==="__self"||Ct==="__source"||Ct==="ref"&&k.ref===void 0||(ft[Ct]=k[Ct]);var Ct=arguments.length-2;if(Ct===1)ft.children=mt;else if(1<Ct){for(var Bt=Array(Ct),Et=0;Et<Ct;Et++)Bt[Et]=arguments[Et+2];ft.children=Bt}return C(L.type,Tt,ft)},ne.createContext=function(L){return L={$$typeof:f,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:u,_context:L},L},ne.createElement=function(L,k,mt){var ft,Tt={},Ct=null;if(k!=null)for(ft in k.key!==void 0&&(Ct=""+k.key),k)A.call(k,ft)&&ft!=="key"&&ft!=="__self"&&ft!=="__source"&&(Tt[ft]=k[ft]);var Bt=arguments.length-2;if(Bt===1)Tt.children=mt;else if(1<Bt){for(var Et=Array(Bt),bt=0;bt<Bt;bt++)Et[bt]=arguments[bt+2];Tt.children=Et}if(L&&L.defaultProps)for(ft in Bt=L.defaultProps,Bt)Tt[ft]===void 0&&(Tt[ft]=Bt[ft]);return C(L,Ct,Tt)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(L){return{$$typeof:h,render:L}},ne.isValidElement=at,ne.lazy=function(L){return{$$typeof:_,_payload:{_status:-1,_result:L},_init:vt}},ne.memo=function(L,k){return{$$typeof:m,type:L,compare:k===void 0?null:k}},ne.startTransition=It,ne.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},ne.use=function(L){return z.H.use(L)},ne.useActionState=function(L,k,mt){return z.H.useActionState(L,k,mt)},ne.useCallback=function(L,k){return z.H.useCallback(L,k)},ne.useContext=function(L){return z.H.useContext(L)},ne.useDebugValue=function(){},ne.useDeferredValue=function(L,k){return z.H.useDeferredValue(L,k)},ne.useEffect=function(L,k){return z.H.useEffect(L,k)},ne.useEffectEvent=function(L){return z.H.useEffectEvent(L)},ne.useId=function(){return z.H.useId()},ne.useImperativeHandle=function(L,k,mt){return z.H.useImperativeHandle(L,k,mt)},ne.useInsertionEffect=function(L,k){return z.H.useInsertionEffect(L,k)},ne.useLayoutEffect=function(L,k){return z.H.useLayoutEffect(L,k)},ne.useMemo=function(L,k){return z.H.useMemo(L,k)},ne.useOptimistic=function(L,k){return z.H.useOptimistic(L,k)},ne.useReducer=function(L,k,mt){return z.H.useReducer(L,k,mt)},ne.useRef=function(L){return z.H.useRef(L)},ne.useState=function(L){return z.H.useState(L)},ne.useSyncExternalStore=function(L,k,mt){return z.H.useSyncExternalStore(L,k,mt)},ne.useTransition=function(){return z.H.useTransition()},ne.version="19.3.1",ne}var my;function U_(){return my||(my=1,Gp.exports=eb()),Gp.exports}var ff=U_(),Vp={exports:{}},uu={},Xp={exports:{}},kp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _y;function nb(){return _y||(_y=1,(function(l){function t(V,tt){var Y=V.length;V.push(tt);t:for(;0<Y;){var vt=Y-1>>>1,yt=V[vt];if(0<s(yt,tt))V[vt]=tt,V[Y]=yt,Y=vt;else break t}}function i(V){return V.length===0?null:V[0]}function a(V){if(V.length===0)return null;var tt=V[0],Y=V.pop();if(Y!==tt){V[0]=Y;t:for(var vt=0,yt=V.length,It=yt>>>1;vt<It;){var Kt=2*(vt+1)-1,de=V[Kt],L=Kt+1,k=V[L];if(0>s(de,Y))L<yt&&0>s(k,de)?(V[vt]=k,V[L]=Y,vt=L):(V[vt]=de,V[Kt]=Y,vt=Kt);else if(L<yt&&0>s(k,Y))V[vt]=k,V[L]=Y,vt=L;else break t}}return tt}function s(V,tt){var Y=V.sortIndex-tt.sortIndex;return Y!==0?Y:V.id-tt.id}if(l.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;l.unstable_now=function(){return u.now()}}else{var f=Date,h=f.now();l.unstable_now=function(){return f.now()-h}}var p=[],m=[],_=1,g=null,v=3,M=!1,T=!1,E=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function R(V){for(var tt=i(m);tt!==null;){if(tt.callback===null)a(m);else if(tt.startTime<=V)a(m),tt.sortIndex=tt.expirationTime,t(p,tt);else break;tt=i(m)}}function F(V){if(E=!1,R(V),!T)if(i(p)!==null)T=!0,I||(I=!0,at());else{var tt=i(m);tt!==null&&rt(F,tt.startTime-V)}}var I=!1,O=-1,z=5,A=-1;function C(){return y?!0:!(l.unstable_now()-A<z)}function H(){if(y=!1,I){var V=l.unstable_now();A=V;var tt=!0;try{t:{T=!1,E&&(E=!1,U(O),O=-1),M=!0;var Y=v;try{e:{for(R(V),g=i(p);g!==null&&!(g.expirationTime>V&&C());){var vt=g.callback;if(typeof vt=="function"){g.callback=null,v=g.priorityLevel;var yt=vt(g.expirationTime<=V);if(V=l.unstable_now(),typeof yt=="function"){g.callback=yt,R(V),tt=!0;break e}g===i(p)&&a(p),R(V)}else a(p);g=i(p)}if(g!==null)tt=!0;else{var It=i(m);It!==null&&rt(F,It.startTime-V),tt=!1}}break t}finally{g=null,v=Y,M=!1}tt=void 0}}finally{tt?at():I=!1}}}var at;if(typeof N=="function")at=function(){N(H)};else if(typeof MessageChannel<"u"){var j=new MessageChannel,ut=j.port2;j.port1.onmessage=H,at=function(){ut.postMessage(null)}}else at=function(){S(H,0)};function rt(V,tt){O=S(function(){V(l.unstable_now())},tt)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(V){V.callback=null},l.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<V?Math.floor(1e3/V):5},l.unstable_getCurrentPriorityLevel=function(){return v},l.unstable_next=function(V){switch(v){case 1:case 2:case 3:var tt=3;break;default:tt=v}var Y=v;v=tt;try{return V()}finally{v=Y}},l.unstable_requestPaint=function(){y=!0},l.unstable_runWithPriority=function(V,tt){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var Y=v;v=V;try{return tt()}finally{v=Y}},l.unstable_scheduleCallback=function(V,tt,Y){var vt=l.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?vt+Y:vt):Y=vt,V){case 1:var yt=-1;break;case 2:yt=250;break;case 5:yt=1073741823;break;case 4:yt=1e4;break;default:yt=5e3}return yt=Y+yt,V={id:_++,callback:tt,priorityLevel:V,startTime:Y,expirationTime:yt,sortIndex:-1},Y>vt?(V.sortIndex=Y,t(m,V),i(p)===null&&V===i(m)&&(E?(U(O),O=-1):E=!0,rt(F,Y-vt))):(V.sortIndex=yt,t(p,V),T||M||(T=!0,I||(I=!0,at()))),V},l.unstable_shouldYield=C,l.unstable_wrapCallback=function(V){var tt=v;return function(){var Y=v;v=tt;try{return V.apply(this,arguments)}finally{v=Y}}}})(kp)),kp}var gy;function ib(){return gy||(gy=1,Xp.exports=nb()),Xp.exports}var qp={exports:{}},Ln={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vy;function ab(){if(vy)return Ln;vy=1;var l=U_();function t(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)g+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var a={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},s=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),f=Symbol.for("react.optimistic_key");function h(_,g,v){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:s,key:M==null?null:M===f?f:""+M,children:_,containerInfo:g,implementation:v}}var p=l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Ln.browser=function(_){return{$$typeof:u,_reason:_}},Ln.createPortal=function(_,g){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return h(_,g,null,v)},Ln.flushSync=function(_){var g=p.T,v=a.p;try{if(p.T=null,a.p=2,_)return _()}finally{p.T=g,a.p=v,a.d.f()}},Ln.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,a.d.C(_,g))},Ln.prefetchDNS=function(_){typeof _=="string"&&a.d.D(_)},Ln.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var v=g.as,M=m(v,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,E=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;v==="style"?a.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:E}):v==="script"&&a.d.X(_,{crossOrigin:M,integrity:T,fetchPriority:E,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Ln.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var v=m(g.as,g.crossOrigin);a.d.M(_,{crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&a.d.M(_)},Ln.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var v=g.as,M=m(v,g.crossOrigin);a.d.L(_,v,{crossOrigin:M,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Ln.preloadModule=function(_,g){if(typeof _=="string")if(g){var v=m(g.as,g.crossOrigin);a.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else a.d.m(_)},Ln.requestFormReset=function(_){a.d.r(_)},Ln.unstable_batchedUpdates=function(_,g){return _(g)},Ln.useFormState=function(_,g,v){return p.H.useFormState(_,g,v)},Ln.useFormStatus=function(){return p.H.useHostTransitionStatus()},Ln.version="19.3.1",Ln}var Sy;function rb(){if(Sy)return qp.exports;Sy=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(t){console.error(t)}}return l(),qp.exports=ab(),qp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yy;function sb(){if(yy)return uu;yy=1;var l=ib(),t=U_(),i=rb();function a(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){for(var n=e,r=n;r&&!r.alternate;)n=r,(n.flags&4098)!==0&&(e=n.return),r=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function f(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(a(188))}function m(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(a(188));return n!==e?null:e}for(var r=e,o=n;;){var c=r.return;if(c===null)break;var d=c.alternate;if(d===null){if(o=c.return,o!==null){r=o;continue}break}if(c.child===d.child){for(d=c.child;d;){if(d===r)return p(c),e;if(d===o)return p(c),n;d=d.sibling}throw Error(a(188))}if(r.return!==o.return)r=c,o=d;else{for(var x=!1,b=c.child;b;){if(b===r){x=!0,r=c,o=d;break}if(b===o){x=!0,o=c,r=d;break}b=b.sibling}if(!x){for(b=d.child;b;){if(b===r){x=!0,r=d,o=c;break}if(b===o){x=!0,o=d,r=c;break}b=b.sibling}if(!x)throw Error(a(189))}}if(r.alternate!==o)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function g(e,n,r,o,c,d){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&r(e,o,c,d)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,r,o,c,d))return!0;e=e.sibling}return!1}function v(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function M(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function T(e){var n=[null,null],r=v(e);return r===null||E(n,e,r.child,{foundSelf:!1}),n}function E(e,n,r,o){for(;r!==null;){if(r===n)o.foundSelf=!0;else if(r.tag===5||r.tag===27||r.tag===6){if(o.foundSelf)return e[1]=r,!0;e[0]=r}else if((r.tag!==22||r.memoizedState===null)&&E(e,n,r.child,o))return!0;r=r.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(a(559))}}var S=null,U=null;function N(e,n,r){return e===r?!0:e===n?(S=e,!0):!1}function R(e,n,r){return e===r?(U=e,!1):e===n?(U!==null&&(S=e),!0):!1}function F(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function I(e,n,r){for(var o=0,c=e;c;c=r(c))o++;c=0;for(var d=n;d;d=r(d))c++;for(;0<o-c;)e=r(e),o--;for(;0<c-o;)n=r(n),c--;for(;o--;){if(e===n||n!==null&&e===n.alternate)return e;e=r(e),n=r(n)}return null}var O=Object.assign,z=Symbol.for("react.element"),A=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),at=Symbol.for("react.strict_mode"),j=Symbol.for("react.profiler"),ut=Symbol.for("react.consumer"),rt=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),tt=Symbol.for("react.suspense"),Y=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),yt=Symbol.for("react.lazy"),It=Symbol.for("react.activity"),Kt=Symbol.for("react.legacy_hidden"),de=Symbol.for("react.memo_cache_sentinel"),L=Symbol.for("react.view_transition"),k=Symbol.for("react.recoverable"),mt=Symbol.iterator;function ft(e){return e===null||typeof e!="object"?null:(e=mt&&e[mt]||e["@@iterator"],typeof e=="function"?e:null)}var Tt=Symbol.for("react.client.reference");function Ct(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Tt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case H:return"Fragment";case j:return"Profiler";case at:return"StrictMode";case tt:return"Suspense";case Y:return"SuspenseList";case It:return"Activity";case L:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case C:return"Portal";case rt:return e.displayName||"Context";case ut:return(e._context.displayName||"Context")+".Consumer";case V:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case vt:return n=e.displayName||null,n!==null?n:Ct(e.type)||"Memo";case yt:n=e._payload,e=e._init;try{return Ct(e(n))}catch{}}return null}var Bt=Array.isArray,Et=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,bt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ce={pending:!1,data:null,method:null,action:null},J=[],mn=-1;function ie(e){return{current:e}}function Jt(e){0>mn||(e.current=J[mn],J[mn]=null,mn--)}function Rt(e,n){mn++,J[mn]=e.current,e.current=n}var ve=ie(null),jt=ie(null),P=ie(null),w=ie(null);function nt(e,n){switch(Rt(P,n),Rt(jt,e),Rt(ve,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?xS(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=xS(n),e=MS(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Jt(ve),Rt(ve,e)}function _t(){Jt(ve),Jt(jt),Jt(P)}function St(e){var n=e.memoizedState;n!==null&&(wo._currentValue=n.memoizedState,Rt(w,e)),n=ve.current;var r=MS(n,e.type);n!==r&&(Rt(jt,e),Rt(ve,r))}function pt(e){jt.current===e&&(Jt(ve),Jt(jt)),w.current===e&&(Jt(w),wo._currentValue=Ce)}var Yt,Dt;function Ot(e){if(Yt===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);Yt=n&&n[1]||"",Dt=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Yt+e+Dt}var me=!1;function xt(e,n){if(!e||me)return"";me=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var dt=function(){throw Error()};if(Object.defineProperty(dt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(dt,[])}catch(At){var q=At}Reflect.construct(e,[],dt)}else{try{dt.call()}catch(At){q=At}dt=!1;try{var et=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),dt=!0,new e}finally{dt&&(et!==void 0?Object.defineProperty(e.prototype,"props",et):delete e.prototype.props)}}}else{try{throw Error()}catch(At){q=At}(dt=e())&&typeof dt.catch=="function"&&dt.catch(function(){})}}catch(At){if(At&&q&&typeof At.stack=="string")return[At.stack,q.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),x=d[0],b=d[1];if(x&&b){var B=x.split(`
`),Z=b.split(`
`);for(c=o=0;o<B.length&&!B[o].includes("DetermineComponentFrameRoot");)o++;for(;c<Z.length&&!Z[c].includes("DetermineComponentFrameRoot");)c++;if(o===B.length||c===Z.length)for(o=B.length-1,c=Z.length-1;1<=o&&0<=c&&B[o]!==Z[c];)c--;for(;1<=o&&0<=c;o--,c--)if(B[o]!==Z[c]){if(o!==1||c!==1)do if(o--,c--,0>c||B[o]!==Z[c]){var it=`
`+B[o].replace(" at new "," at ");return e.displayName&&it.includes("<anonymous>")&&(it=it.replace("<anonymous>",e.displayName)),it}while(1<=o&&0<=c);break}}}finally{me=!1,Error.prepareStackTrace=r}return(r=e?e.displayName||e.name:"")?Ot(r):""}function Gt(e,n){switch(e.tag){case 26:case 27:case 5:return Ot(e.type);case 16:return Ot("Lazy");case 13:return e.child!==n&&n!==null?Ot("Suspense Fallback"):Ot("Suspense");case 19:return Ot("SuspenseList");case 0:case 15:return xt(e.type,!1);case 11:return xt(e.type.render,!1);case 1:return xt(e.type,!0);case 31:return Ot("Activity");case 30:return Ot("ViewTransition");default:return""}}function $t(e){try{var n="",r=null;do n+=Gt(e,r),r=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var ee=Object.prototype.hasOwnProperty,Ht=l.unstable_scheduleCallback,pe=l.unstable_cancelCallback,se=l.unstable_shouldYield,ze=l.unstable_requestPaint,X=l.unstable_now,Ut=l.unstable_getCurrentPriorityLevel,ct=l.unstable_ImmediatePriority,gt=l.unstable_UserBlockingPriority,Nt=l.unstable_NormalPriority,zt=l.unstable_LowPriority,ae=l.unstable_IdlePriority,We=l.log,xn=l.unstable_setDisableYieldValue,xe=null,Ye=null;function Mn(e){if(typeof We=="function"&&xn(e),Ye&&typeof Ye.setStrictMode=="function")try{Ye.setStrictMode(xe,e)}catch{}}var Pn=Math.clz32?Math.clz32:gl,Gu=Math.log,ba=Math.LN2;function gl(e){return e>>>=0,e===0?32:31-(Gu(e)/ba|0)|0}var ts=256,es=262144,Aa=4194304;function oa(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ra(e,n,r){var o=e.pendingLanes;if(o===0)return 0;var c=0,d=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var b=o&134217727;return b!==0?(o=b&~d,o!==0?c=oa(o):(x&=b,x!==0?c=oa(x):r||(r=b&~e,r!==0&&(c=oa(r))))):(b=o&~d,b!==0?c=oa(b):x!==0?c=oa(x):r||(r=o&~e,r!==0&&(c=oa(r)))),c===0?0:n!==0&&n!==c&&(n&d)===0&&(d=c&-c,r=n&-n,d>=r||d===32&&(r&4194048)!==0)?n:c}function or(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function vl(e,n){(n&8)!==0&&(n|=n&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=n;0<r;){var o=31-Pn(r),c=1<<o;n|=e[o],r&=~c}return n}function mh(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vu(){var e=Aa;return Aa<<=1,(Aa&62914560)===0&&(Aa=4194304),e}function Sl(e){for(var n=[],r=0;31>r;r++)n.push(e);return n}function D(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function K(e,n,r,o,c,d){var x=e.pendingLanes;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=r,e.entangledLanes&=r,e.errorRecoveryDisabledLanes&=r,e.shellSuspendCounter=0;var b=e.entanglements,B=e.expirationTimes,Z=e.hiddenUpdates;for(r=x&~r;0<r;){var it=31-Pn(r),dt=1<<it;b[it]=0,B[it]=-1;var q=Z[it];if(q!==null)for(Z[it]=null,it=0;it<q.length;it++){var et=q[it];et!==null&&(et.lane&=-536870913)}r&=~dt}o!==0&&st(e,o,0),d!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=d&~(x&~n))}function st(e,n,r){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-Pn(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|r&261930}function lt(e,n){var r=e.entangledLanes|=n;for(e=e.entanglements;r;){var o=31-Pn(r),c=1<<o;c&n|e[o]&n&&(e[o]|=n),r&=~c}}function Q(e,n){var r=n&-n;return r=(r&42)!==0?1:Mt(r),(r&(e.suspendedLanes|n))!==0?0:r}function Mt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Lt(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function kt(){var e=bt.p;return e!==0?e:(e=window.event,e===void 0?32:ry(e.type))}function qt(e,n){var r=bt.p;try{return bt.p=e,n()}finally{bt.p=r}}var Qt=Math.random().toString(36).slice(2),Wt="__reactFiber$"+Qt,Pt="__reactProps$"+Qt,fe="__reactContainer$"+Qt,Ne="__reactEvents$"+Qt,Ge="__reactListeners$"+Qt,zn="__reactHandles$"+Qt,be="__reactResources$"+Qt,Xt="__reactMarker$"+Qt,Qn="__reactLoad$"+Qt;function Me(e){delete e[Wt],delete e[Pt],delete e[Ge],delete e[zn]}function _n(e){var n;if(n=e[Wt])return n;for(var r=e.parentNode;r;){if(n=r[fe]||r[Wt]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(e=FS(e);e!==null;){if(r=e[Wt])return r;e=FS(e)}return n}e=r,r=e.parentNode}return null}function di(e){if(e=e[Wt]||e[fe]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function gn(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(a(33))}function Ni(e){var n=e[be];return n||(n=e[be]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function re(e){e[Xt]=!0}function pi(e){e[Qn]=void 0}var lr=new Set,Xn={};function In(e,n){kn(e,n),kn(e+"Capture",n)}function kn(e,n){for(Xn[e]=n,e=0;e<n.length;e++)lr.add(n[e])}var Xu=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),rg={},sg={};function vE(e){return ee.call(sg,e)?!0:ee.call(rg,e)?!1:Xu.test(e)?sg[e]=!0:(rg[e]=!0,!1)}var Re=!1;function og(){var e=Re;return Re=!1,e}function ku(e,n,r){if(vE(n))if(r===null)e.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,r)}}function qu(e,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,r)}}function Ca(e,n,r,o){if(o===null)e.removeAttribute(r);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(r);return}e.setAttributeNS(n,r,o)}}function mi(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function lg(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function SE(e,n,r){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,d=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){r=""+x,d.call(this,x)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return r},setValue:function(x){r=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function _h(e){if(!e._valueTracker){var n=lg(e)?"checked":"value";e._valueTracker=SE(e,n,""+e[n])}}function ug(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var r=n.getValue(),o="";return e&&(o=lg(e)?e.checked?"true":"false":e.value),e=o,e!==r?(n.setValue(e),!0):!1}var yE=/[\n"\\]/g;function Li(e){return e.replace(yE,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function gh(e,n,r,o,c,d,x,b){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+mi(n)):e.value!==""+mi(n)&&(e.value=""+mi(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?x==="number"&&e.value==n?vh(e,mi(e.value)):vh(e,mi(n)):r!=null?vh(e,mi(r)):o!=null&&e.removeAttribute("value"),c==null&&d!=null&&(e.defaultChecked=!!d),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?e.name=""+mi(b):e.removeAttribute("name")}function cg(e,n,r,o,c,d,x,b){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.type=d),n!=null||r!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){_h(e);return}r=r!=null?""+mi(r):"",n=n!=null?""+mi(n):r,b||n===e.value||(e.value=n),e.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=b?e.checked:!!o,e.defaultChecked=!!o,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),_h(e)}function vh(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Ys(e,n,r,o){if(e=e.options,n){n={};for(var c=0;c<r.length;c++)n["$"+r[c]]=!0;for(r=0;r<e.length;r++)c=n.hasOwnProperty("$"+e[r].value),e[r].selected!==c&&(e[r].selected=c),c&&o&&(e[r].defaultSelected=!0)}else{for(r=""+mi(r),n=null,c=0;c<e.length;c++){if(e[c].value===r){e[c].selected=!0,o&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function fg(e,n,r){if(n!=null&&(n=""+mi(n),n!==e.value&&(e.value=n),r==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=r!=null?""+mi(r):""}function hg(e,n,r,o){if(n==null){if(o!=null){if(r!=null)throw Error(a(92));if(Bt(o)){if(1<o.length)throw Error(a(93));o=o[0]}r=o}r==null&&(r=""),n=r}r=mi(n),e.defaultValue=r,o=e.textContent,o===r&&o!==""&&o!==null&&(e.value=o),_h(e)}function Ws(e,n){if(n){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=n;return}}e.textContent=n}var xE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function dg(e,n,r){var o=n.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,r):typeof r!="number"||r===0||xE.has(n)?n==="float"?e.cssFloat=r:e[n]=(""+r).trim():e[n]=r+"px"}function pg(e,n,r){if(n!=null&&typeof n!="object")throw Error(a(62));if(e=e.style,r!=null){for(var o in r)!r.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",Re=!0);for(var c in n)o=n[c],n.hasOwnProperty(c)&&r[c]!==o&&(dg(e,c,o),Re=!0)}else for(var d in n)n.hasOwnProperty(d)&&dg(e,d,n[d])}function Sh(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ME=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),EE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Yu(e){return EE.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function la(){}var yh=null;function xh(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Zs=null,js=null;function mg(e){var n=di(e);if(n&&(e=n.stateNode)){var r=e[Pt]||null;t:switch(e=n.stateNode,n.type){case"input":if(gh(e,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),n=r.name,r.type==="radio"&&n!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+Li(""+n)+'"][type="radio"]'),n=0;n<r.length;n++){var o=r[n];if(o!==e&&o.form===e.form){var c=o[Pt]||null;if(!c)throw Error(a(90));gh(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<r.length;n++)o=r[n],o.form===e.form&&ug(o)}break t;case"textarea":fg(e,r.value,r.defaultValue);break t;case"select":n=r.value,n!=null&&Ys(e,!!r.multiple,n,!1)}}}var Mh=!1;function _g(e,n,r){if(Mh)return e(n,r);Mh=!0;try{var o=e(n);return o}finally{if(Mh=!1,(Zs!==null||js!==null)&&(Yc(),Zs&&(n=Zs,e=js,js=Zs=null,mg(n),e)))for(n=0;n<e.length;n++)mg(e[n])}}function yl(e,n){var r=e.stateNode;if(r===null)return null;var o=r[Pt]||null;if(o===null)return null;r=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(a(231,n,typeof r));return r}var wa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Eh=!1;if(wa)try{var xl={};Object.defineProperty(xl,"passive",{get:function(){Eh=!0}}),window.addEventListener("test",xl,xl),window.removeEventListener("test",xl,xl)}catch{Eh=!1}var ur=null,Th=null,Wu=null;function gg(){if(Wu)return Wu;var e,n=Th,r=n.length,o,c="value"in ur?ur.value:ur.textContent,d=c.length;for(e=0;e<r&&n[e]===c[e];e++);var x=r-e;for(o=1;o<=x&&n[r-o]===c[d-o];o++);return Wu=c.slice(e,1<o?1-o:void 0)}function Zu(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ju(){return!0}function vg(){return!1}function qn(e){function n(r,o,c,d,x){this._reactName=r,this._targetInst=c,this.type=o,this.nativeEvent=d,this.target=x,this.currentTarget=null;for(var b in e)e.hasOwnProperty(b)&&(r=e[b],this[b]=r?r(d):d[b]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?ju:vg,this.isPropagationStopped=vg,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=ju)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=ju)},persist:function(){},isPersistent:ju}),n}var cr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ku=qn(cr),Ml=O({},cr,{view:0,detail:0}),TE=qn(Ml),bh,Ah,El,Qu=O({},Ml,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ch,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==El&&(El&&e.type==="mousemove"?(bh=e.screenX-El.screenX,Ah=e.screenY-El.screenY):Ah=bh=0,El=e),bh)},movementY:function(e){return"movementY"in e?e.movementY:Ah}}),Sg=qn(Qu),bE=O({},Qu,{dataTransfer:0}),AE=qn(bE),RE=O({},Ml,{relatedTarget:0}),Rh=qn(RE),CE=O({},cr,{animationName:0,elapsedTime:0,pseudoElement:0}),wE=qn(CE),DE=O({},cr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),UE=qn(DE),NE=O({},cr,{data:0}),yg=qn(NE),LE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},OE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},PE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zE(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=PE[e])?!!n[e]:!1}function Ch(){return zE}var IE=O({},Ml,{key:function(e){if(e.key){var n=LE[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Zu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?OE[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ch,charCode:function(e){return e.type==="keypress"?Zu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Zu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),BE=qn(IE),FE=O({},Qu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xg=qn(FE),HE=O({},cr,{submitter:0}),GE=qn(HE),VE=O({},Ml,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ch}),XE=qn(VE),kE=O({},cr,{propertyName:0,elapsedTime:0,pseudoElement:0}),qE=qn(kE),YE=O({},Qu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),WE=qn(YE),ZE=O({},cr,{newState:0,oldState:0,source:0}),jE=qn(ZE),KE=[9,13,27,32],wh=wa&&"CompositionEvent"in window,Tl=null;wa&&"documentMode"in document&&(Tl=document.documentMode);var QE=wa&&"TextEvent"in window&&!Tl,Mg=wa&&(!wh||Tl&&8<Tl&&11>=Tl),Eg=" ",Tg=!1;function bg(e,n){switch(e){case"keyup":return KE.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ag(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ks=!1;function JE(e,n){switch(e){case"compositionend":return Ag(n);case"keypress":return n.which!==32?null:(Tg=!0,Eg);case"textInput":return e=n.data,e===Eg&&Tg?null:e;default:return null}}function $E(e,n){if(Ks)return e==="compositionend"||!wh&&bg(e,n)?(e=gg(),Wu=Th=ur=null,Ks=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Mg&&n.locale!=="ko"?null:n.data;default:return null}}var tT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rg(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!tT[e.type]:n==="textarea"}function Cg(e,n,r,o){Zs?js?js.push(o):js=[o]:Zs=o,n=Jc(n,"onChange"),0<n.length&&(r=new Ku("onChange","change",null,r,o),e.push({event:r,listeners:n}))}var bl=null,Al=null;function eT(e){mS(e,0)}function Ju(e){var n=gn(e);if(ug(n))return e}function wg(e,n){if(e==="change")return n}var Dg=!1;if(wa){var Dh;if(wa){var Uh="oninput"in document;if(!Uh){var Ug=document.createElement("div");Ug.setAttribute("oninput","return;"),Uh=typeof Ug.oninput=="function"}Dh=Uh}else Dh=!1;Dg=Dh&&(!document.documentMode||9<document.documentMode)}function Ng(){bl&&(bl.detachEvent("onpropertychange",Lg),Al=bl=null)}function Lg(e){if(e.propertyName==="value"&&Ju(Al)){var n=[];Cg(n,Al,e,xh(e)),_g(eT,n)}}function nT(e,n,r){e==="focusin"?(Ng(),bl=n,Al=r,bl.attachEvent("onpropertychange",Lg)):e==="focusout"&&Ng()}function iT(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ju(Al)}function aT(e,n){if(e==="click")return Ju(n)}function rT(e,n){if(e==="input"||e==="change")return Ju(n)}function sT(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var _i=typeof Object.is=="function"?Object.is:sT;function Rl(e,n){if(_i(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var r=Object.keys(e),o=Object.keys(n);if(r.length!==o.length)return!1;for(o=0;o<r.length;o++){var c=r[o];if(!ee.call(n,c)||!_i(e[c],n[c]))return!1}return!0}function Nh(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Og(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Pg(e,n){var r=Og(e);e=0;for(var o;r;){if(r.nodeType===3){if(o=e+r.textContent.length,e<=n&&o>=n)return{node:r,offset:n-e};e=o}t:{for(;r;){if(r.nextSibling){r=r.nextSibling;break t}r=r.parentNode}r=void 0}r=Og(r)}}function zg(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?zg(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Ig(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Nh(e.document);n instanceof e.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)e=n.contentWindow;else break;n=Nh(e.document)}return n}function Lh(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var oT=wa&&"documentMode"in document&&11>=document.documentMode,Qs=null,Oh=null,Cl=null,Ph=!1;function Bg(e,n,r){var o=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Ph||Qs==null||Qs!==Nh(o)||(o=Qs,"selectionStart"in o&&Lh(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Cl&&Rl(Cl,o)||(Cl=o,o=Jc(Oh,"onSelect"),0<o.length&&(n=new Ku("onSelect","select",null,n,r),e.push({event:n,listeners:o}),n.target=Qs)))}function ns(e,n){var r={};return r[e.toLowerCase()]=n.toLowerCase(),r["Webkit"+e]="webkit"+n,r["Moz"+e]="moz"+n,r}var Js={animationend:ns("Animation","AnimationEnd"),animationiteration:ns("Animation","AnimationIteration"),animationstart:ns("Animation","AnimationStart"),transitionrun:ns("Transition","TransitionRun"),transitionstart:ns("Transition","TransitionStart"),transitioncancel:ns("Transition","TransitionCancel"),transitionend:ns("Transition","TransitionEnd")},zh={},Fg={};wa&&(Fg=document.createElement("div").style,"AnimationEvent"in window||(delete Js.animationend.animation,delete Js.animationiteration.animation,delete Js.animationstart.animation),"TransitionEvent"in window||delete Js.transitionend.transition);function is(e){if(zh[e])return zh[e];if(!Js[e])return e;var n=Js[e],r;for(r in n)if(n.hasOwnProperty(r)&&r in Fg)return zh[e]=n[r];return e}var Hg=is("animationend"),Gg=is("animationiteration"),Vg=is("animationstart"),lT=is("transitionrun"),uT=is("transitionstart"),cT=is("transitioncancel"),Xg=is("transitionend"),kg=new Map,Ih="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ih.push("scrollEnd");function Zi(e,n){kg.set(e,n),In(n,[e])}var fT=0;function Da(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Ji.identifierPrefix;var r=fT++;return e="_"+e+"t_"+r.toString(32)+"_",n.autoName=e}function qg(e){if(e==null||typeof e=="string")return e;var n=null,r=So;if(r!==null)for(var o=0;o<r.length;o++){var c=e[r[o]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function Ua(e,n){return e=qg(e),n=qg(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var $u=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Oi=[],$s=0,Bh=0;function tc(){for(var e=$s,n=Bh=$s=0;n<e;){var r=Oi[n];Oi[n++]=null;var o=Oi[n];Oi[n++]=null;var c=Oi[n];Oi[n++]=null;var d=Oi[n];if(Oi[n++]=null,o!==null&&c!==null){var x=o.pending;x===null?c.next=c:(c.next=x.next,x.next=c),o.pending=c}d!==0&&Yg(r,c,d)}}function ec(e,n,r,o){Oi[$s++]=e,Oi[$s++]=n,Oi[$s++]=r,Oi[$s++]=o,Bh|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function Fh(e,n,r,o){return ec(e,n,r,o),nc(e)}function as(e,n){return ec(e,null,null,n),nc(e)}function Yg(e,n,r){e.lanes|=r;var o=e.alternate;o!==null&&(o.lanes|=r);for(var c=!1,d=e.return;d!==null;)d.childLanes|=r,o=d.alternate,o!==null&&(o.childLanes|=r),d.tag===22&&(e=d.stateNode,e===null||e._visibility&1||(c=!0)),e=d,d=d.return;return e.tag===3?(d=e.stateNode,c&&n!==null&&(c=31-Pn(r),e=d.hiddenUpdates,o=e[c],o===null?e[c]=[n]:o.push(n),n.lane=r|536870912),d):null}function nc(e){if(50<Kl)throw Kl=0,qc=null,Error(a(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var to={};function hT(e,n,r,o){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(e,n,r,o){return new hT(e,n,r,o)}function Hh(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Na(e,n){var r=e.alternate;return r===null?(r=Jn(e.tag,n,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=n,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&1206910976,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,n=e.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r}function Wg(e,n){e.flags&=1206910978;var r=e.alternate;return r===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=r.childLanes,e.lanes=r.lanes,e.child=r.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=r.memoizedProps,e.memoizedState=r.memoizedState,e.updateQueue=r.updateQueue,e.type=r.type,n=r.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function ic(e,n,r,o,c,d){var x=0;if(o=e,typeof o=="function")Hh(o)&&(x=1);else if(typeof o=="string")x=H1(e,r,ve.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(o){case It:return e=Jn(31,r,n,c),e.elementType=It,e.lanes=d,e;case H:return rs(r.children,c,d,n);case at:x=8,c|=24;break;case j:return e=Jn(12,r,n,c|2),e.elementType=j,e.lanes=d,e;case tt:return e=Jn(13,r,n,c),e.elementType=tt,e.lanes=d,e;case Y:return e=Jn(19,r,n,c),e.elementType=Y,e.lanes=d,e;case Kt:case L:return e=c|32,e=Jn(30,r,n,e),e.elementType=L,e.lanes=d,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case rt:x=10;break t;case ut:x=9;break t;case V:x=11;break t;case vt:x=14;break t;case yt:x=16,o=null;break t}x=29,r=Error(a(130,e===null?"null":typeof e,"")),o=null}return n=Jn(x,r,n,c),n.elementType=e,n.type=o,n.lanes=d,n}function rs(e,n,r,o){return e=Jn(7,e,o,n),e.lanes=r,e}function Gh(e,n,r){return e=Jn(6,e,null,n),e.lanes=r,e}function Zg(e){var n=Jn(18,null,null,0);return n.stateNode=e,n}function Vh(e,n,r){return n=Jn(4,e.children!==null?e.children:[],e.key,n),n.lanes=r,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var jg=new WeakMap;function Pi(e,n){if(typeof e=="object"&&e!==null){var r=jg.get(e);return r!==void 0?r:(n={value:e,source:n,stack:$t(n)},jg.set(e,n),n)}return{value:e,source:n,stack:$t(n)}}var eo=[],no=0,ac=null,wl=0,zi=[],Ii=0,fr=null,ua=1,ca="";function La(e,n){eo[no++]=wl,eo[no++]=ac,ac=e,wl=n}function Kg(e,n,r){zi[Ii++]=ua,zi[Ii++]=ca,zi[Ii++]=fr,fr=e;var o=ua;e=ca;var c=32-Pn(o)-1;o&=~(1<<c),r+=1;var d=32-Pn(n)+c;if(30<d){var x=c-c%5;d=(o&(1<<x)-1).toString(32),o>>=x,c-=x,ua=1<<32-Pn(n)+c|r<<c|o,ca=d+e}else ua=1<<d|r<<c|o,ca=e}function rc(e){e.return!==null&&(La(e,1),Kg(e,1,0))}function Xh(e){for(;e===ac;)ac=eo[--no],eo[no]=null,wl=eo[--no],eo[no]=null;for(;e===fr;)fr=zi[--Ii],zi[Ii]=null,ca=zi[--Ii],zi[Ii]=null,ua=zi[--Ii],zi[Ii]=null}function Qg(e,n){zi[Ii++]=ua,zi[Ii++]=ca,zi[Ii++]=fr,ua=n.id,ca=n.overflow,fr=e}var En=null,ke=null,he=!1,hr=null,Bi=!1,kh=Error(a(519));function dr(e){var n=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Dl(Pi(n,e)),kh}function Jg(e){var n=e.stateNode,r=e.type,o=e.memoizedProps;switch(n[Wt]=e,n[Pt]=o,r){case"dialog":ge("cancel",n),ge("close",n);break;case"iframe":case"object":case"embed":ge("load",n);break;case"video":case"audio":for(r=0;r<Jl.length;r++)ge(Jl[r],n);break;case"source":ge("error",n);break;case"img":case"image":case"link":ge("error",n),ge("load",n);break;case"details":ge("toggle",n);break;case"input":ge("invalid",n),cg(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":ge("invalid",n);break;case"textarea":ge("invalid",n),hg(n,o.value,o.defaultValue,o.children)}r=o.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||n.textContent===""+r||o.suppressHydrationWarning===!0||SS(n.textContent,r)?(o.popover!=null&&(ge("beforetoggle",n),ge("toggle",n)),o.onScroll!=null&&ge("scroll",n),o.onScrollEnd!=null&&ge("scrollend",n),o.onClick!=null&&(n.onclick=la),n=!0):n=!1,n||dr(e,!0)}function sc(e){for(En=e.return;En;)switch(En.tag){case 5:case 31:case 13:Bi=!1;return;case 27:case 3:Bi=!0;return;default:En=En.return}}function io(e){if(e!==En)return!1;if(!he)return sc(e),he=!0,!1;var n=e.tag,r;if((r=n!==3&&n!==27)&&((r=n===5)&&(r=e.type,r=!(r!=="form"&&r!=="button")||yp(e.type,e.memoizedProps)),r=!r),r&&ke&&dr(e),sc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));ke=BS(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));ke=BS(e)}else n===27?(n=ke,wr(e.type)?(e=wp,wp=null,ke=e):ke=n):ke=En?Hi(e.stateNode.nextSibling):null;return!0}function ss(){ke=En=null,he=!1}function qh(){var e=hr;return e!==null&&(ei===null?ei=e:ei.push.apply(ei,e),hr=null),e}function Dl(e){hr===null?hr=[e]:hr.push(e)}var Yh=ie(null),os=null,Oa=null;function pr(e,n,r){Rt(Yh,n._currentValue),n._currentValue=r}function Pa(e){e._currentValue=Yh.current,Jt(Yh)}function oc(e,n,r){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===r)break;e=e.return}}function Wh(e,n,r,o){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var d=c.dependencies;if(d!==null){var x=c.child;d=d.firstContext;t:for(;d!==null;){var b=d;d=c;for(var B=0;B<n.length;B++)if(b.context===n[B]){d.lanes|=r,b=d.alternate,b!==null&&(b.lanes|=r),oc(d.return,r,e),o||(x=null);break t}d=b.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(a(341));x.lanes|=r,d=x.alternate,d!==null&&(d.lanes|=r),oc(x,r,e),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=r,x=c.alternate,x!==null&&(x.lanes|=r),oc(c.return,r,e),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===e){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function ls(e,n,r,o){e=null;for(var c=n,d=!1;c!==null;){if(!d){if((c.flags&524288)!==0)d=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(a(387));if(x=x.memoizedProps,x!==null){var b=c.type;_i(c.pendingProps.value,x.value)||(e!==null?e.push(b):e=[b])}}else if(c===w.current){if(x=c.alternate,x===null)throw Error(a(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(wo):e=[wo])}c=c.return}return e!==null&&Wh(n,e,r,o),n.flags|=262144,e!==null}function lc(e){for(e=e.firstContext;e!==null;){if(!_i(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function us(e){os=e,Oa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Cn(e){return $g(os,e)}function uc(e,n){return os===null&&us(e),$g(e,n)}function $g(e,n){var r=n._currentValue;if(n={context:n,memoizedValue:r,next:null},Oa===null){if(e===null)throw Error(a(308));Oa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Oa=Oa.next=n;return r}var dT=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(r,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(r){return r()})}},pT=l.unstable_scheduleCallback,mT=l.unstable_NormalPriority,ln={$$typeof:rt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Zh(){return{controller:new dT,data:new Map,refCount:0}}function Ul(e){e.refCount--,e.refCount===0&&pT(mT,function(){e.controller.abort()})}function t0(e,n){if((e.pendingLanes&4194048)!==0){var r=e.transitionTypes;for(r===null&&(r=e.transitionTypes=[]),e=0;e<n.length;e++){var o=n[e];r.indexOf(o)===-1&&r.push(o)}}}var Nl=null;function _T(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Ll=null,jh=0,cs=0,ao=null;function gT(e,n){if(Ll===null){var r=Ll=[];jh=0,cs=fp(),ao={status:"pending",value:void 0,then:function(o){r.push(o)}}}return jh++,n.then(e0,e0),n}function e0(){if(--jh===0&&(Nl=null,Ll!==null)){ao!==null&&(ao.status="fulfilled");var e=Ll;Ll=null,cs=0,ao=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function vT(e,n){var r=[],o={status:"pending",value:null,reason:null,then:function(c){r.push(c)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<r.length;c++)(0,r[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<r.length;c++)(0,r[c])(void 0)}),o}var n0=Et.S;Et.S=function(e,n){if(Zv=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&gT(e,n),Nl!==null)for(var r=Eo;r!==null;)t0(r,Nl),r=r.next;if(r=e.types,r!==null){for(var o=Eo;o!==null;)t0(o,r),o=o.next;if(cs!==0){o=Nl,o===null&&(o=Nl=[]);for(var c=0;c<r.length;c++){var d=r[c];o.indexOf(d)===-1&&o.push(d)}}}n0!==null&&n0(e,n)};var fs=ie(null);function Kh(){var e=fs.current;return e!==null?e:Ve.pooledCache}function cc(e,n){n===null?Rt(fs,fs.current):Rt(fs,n.pool)}function i0(){var e=Kh();return e===null?null:{parent:ln._currentValue,pool:e}}var ro=Error(a(460)),Qh=Error(a(474)),fc=Error(a(542)),hc={then:function(){}};function a0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function r0(e,n,r){switch(r=e[r],r===void 0?e.push(n):r!==n&&(n.then(la,la),n=r),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,o0(e),e===void 0&&!("reason"in n)?Error(a(600)):e;default:if(typeof n.status=="string")n.then(la,la);else{if(e=Ve,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,o0(e),e}throw ds=n,ro}}function hs(e){try{var n=e._init;return n(e._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(ds=r,ro):r}}var ds=null;function s0(){if(ds===null)throw Error(a(459));var e=ds;return ds=null,e}function o0(e){if(e===ro||e===fc)throw Error(a(483))}var so=null,Ol=0;function dc(e){var n=Ol;return Ol+=1,so===null&&(so=[]),r0(so,e,n)}function mr(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function pc(e,n){throw n.$$typeof===z?Error(a(525)):(e=Object.prototype.toString.call(n),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function l0(e){function n(W,G){if(e){var $=W.deletions;$===null?(W.deletions=[G],W.flags|=16):$.push(G)}}function r(W,G){if(!e)return null;for(;G!==null;)n(W,G),G=G.sibling;return null}function o(W){for(var G=new Map;W!==null;)W.key===null?G.set(W.index,W):G.set(W.key,W),W=W.sibling;return G}function c(W,G){return W=Na(W,G),W.index=0,W.sibling=null,W}function d(W,G,$){return W.index=$,e?($=W.alternate,$!==null?($=$.index,$<G?(W.flags|=2,G):$):(W.flags|=134217730,G)):(W.flags|=1048576,G)}function x(W){return e&&W.alternate===null&&(W.flags|=134217730),W}function b(W,G,$,ht){return G===null||G.tag!==6?(G=Gh($,W.mode,ht),G.return=W,G):(G=c(G,$),G.return=W,G)}function B(W,G,$,ht){var Ft=$.type;return Ft===H?(W=it(W,G,$.props.children,ht,$.key),mr(W,$),W):G!==null&&(G.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===yt&&hs(Ft)===G.type)?(G=c(G,$.props),mr(G,$),G.return=W,G):(G=ic($.type,$.key,$.props,null,W.mode,ht),mr(G,$),G.return=W,G)}function Z(W,G,$,ht){return G===null||G.tag!==4||G.stateNode.containerInfo!==$.containerInfo||G.stateNode.implementation!==$.implementation?(G=Vh($,W.mode,ht),G.return=W,G):(G=c(G,$.children||[]),G.return=W,G)}function it(W,G,$,ht,Ft){return G===null||G.tag!==7?(G=rs($,W.mode,ht,Ft),G.return=W,G):(G=c(G,$),G.return=W,G)}function dt(W,G,$){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=Gh(""+G,W.mode,$),G.return=W,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case A:return $=ic(G.type,G.key,G.props,null,W.mode,$),mr($,G),$.return=W,$;case C:return G=Vh(G,W.mode,$),G.return=W,G;case yt:return G=hs(G),dt(W,G,$)}if(Bt(G)||ft(G))return G=rs(G,W.mode,$,null),G.return=W,G;if(typeof G.then=="function")return dt(W,dc(G),$);if(G.$$typeof===rt)return dt(W,uc(W,G),$);pc(W,G)}return null}function q(W,G,$,ht){var Ft=G!==null?G.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Ft!==null?null:b(W,G,""+$,ht);if(typeof $=="object"&&$!==null){switch($.$$typeof){case A:return $.key===Ft?B(W,G,$,ht):null;case C:return $.key===Ft?Z(W,G,$,ht):null;case yt:return $=hs($),q(W,G,$,ht)}if(Bt($)||ft($))return Ft!==null?null:it(W,G,$,ht,null);if(typeof $.then=="function")return q(W,G,dc($),ht);if($.$$typeof===rt)return q(W,G,uc(W,$),ht);pc(W,$)}return null}function et(W,G,$,ht,Ft){if(typeof ht=="string"&&ht!==""||typeof ht=="number"||typeof ht=="bigint")return W=W.get($)||null,b(G,W,""+ht,Ft);if(typeof ht=="object"&&ht!==null){switch(ht.$$typeof){case A:return W=W.get(ht.key===null?$:ht.key)||null,B(G,W,ht,Ft);case C:return W=W.get(ht.key===null?$:ht.key)||null,Z(G,W,ht,Ft);case yt:return ht=hs(ht),et(W,G,$,ht,Ft)}if(Bt(ht)||ft(ht))return W=W.get($)||null,it(G,W,ht,Ft,null);if(typeof ht.then=="function")return et(W,G,$,dc(ht),Ft);if(ht.$$typeof===rt)return et(W,G,$,uc(G,ht),Ft);pc(G,ht)}return null}function At(W,G,$,ht){for(var Ft=null,ye=null,Zt=G,te=G=0,fn=null;Zt!==null&&te<$.length;te++){Zt.index>te?(fn=Zt,Zt=null):fn=Zt.sibling;var Te=q(W,Zt,$[te],ht);if(Te===null){Zt===null&&(Zt=fn);break}e&&Zt&&Te.alternate===null&&n(W,Zt),G=d(Te,G,te),ye===null?Ft=Te:ye.sibling=Te,ye=Te,Zt=fn}if(te===$.length)return r(W,Zt),he&&La(W,te),Ft;if(Zt===null){for(;te<$.length;te++)Zt=dt(W,$[te],ht),Zt!==null&&(G=d(Zt,G,te),ye===null?Ft=Zt:ye.sibling=Zt,ye=Zt);return he&&La(W,te),Ft}for(Zt=o(Zt);te<$.length;te++)fn=et(Zt,W,te,$[te],ht),fn!==null&&(e&&(Te=fn.alternate,Te!==null&&Zt.delete(Te.key===null?te:Te.key)),G=d(fn,G,te),ye===null?Ft=fn:ye.sibling=fn,ye=fn);return e&&Zt.forEach(function(Or){return n(W,Or)}),he&&La(W,te),Ft}function Vt(W,G,$,ht){if($==null)throw Error(a(151));for(var Ft=null,ye=null,Zt=G,te=G=0,fn=null,Te=$.next();Zt!==null&&!Te.done;te++,Te=$.next()){Zt.index>te?(fn=Zt,Zt=null):fn=Zt.sibling;var Or=q(W,Zt,Te.value,ht);if(Or===null){Zt===null&&(Zt=fn);break}e&&Zt&&Or.alternate===null&&n(W,Zt),G=d(Or,G,te),ye===null?Ft=Or:ye.sibling=Or,ye=Or,Zt=fn}if(Te.done)return r(W,Zt),he&&La(W,te),Ft;if(Zt===null){for(;!Te.done;te++,Te=$.next())Te=dt(W,Te.value,ht),Te!==null&&(G=d(Te,G,te),ye===null?Ft=Te:ye.sibling=Te,ye=Te);return he&&La(W,te),Ft}for(Zt=o(Zt);!Te.done;te++,Te=$.next())Te=et(Zt,W,te,Te.value,ht),Te!==null&&(e&&(fn=Te.alternate,fn!==null&&Zt.delete(fn.key===null?te:fn.key)),G=d(Te,G,te),ye===null?Ft=Te:ye.sibling=Te,ye=Te);return e&&Zt.forEach(function(J1){return n(W,J1)}),he&&La(W,te),Ft}function le(W,G,$,ht){if(typeof $=="object"&&$!==null&&$.type===H&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case A:t:{for(var Ft=$.key;G!==null;){if(G.key===Ft){if(Ft=$.type,Ft===H){if(G.tag===7){r(W,G.sibling),ht=c(G,$.props.children),mr(ht,$),ht.return=W,W=ht;break t}}else if(G.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===yt&&hs(Ft)===G.type){r(W,G.sibling),ht=c(G,$.props),mr(ht,$),ht.return=W,W=ht;break t}r(W,G);break}else n(W,G);G=G.sibling}$.type===H?(ht=rs($.props.children,W.mode,ht,$.key),mr(ht,$),ht.return=W,W=ht):(ht=ic($.type,$.key,$.props,null,W.mode,ht),mr(ht,$),ht.return=W,W=ht)}return x(W);case C:t:{for(Ft=$.key;G!==null;){if(G.key===Ft)if(G.tag===4&&G.stateNode.containerInfo===$.containerInfo&&G.stateNode.implementation===$.implementation){r(W,G.sibling),ht=c(G,$.children||[]),ht.return=W,W=ht;break t}else{r(W,G);break}else n(W,G);G=G.sibling}ht=Vh($,W.mode,ht),ht.return=W,W=ht}return x(W);case yt:return $=hs($),le(W,G,$,ht)}if(Bt($))return At(W,G,$,ht);if(ft($)){if(Ft=ft($),typeof Ft!="function")throw Error(a(150));return $=Ft.call($),Vt(W,G,$,ht)}if(typeof $.then=="function")return le(W,G,dc($),ht);if($.$$typeof===rt)return le(W,G,uc(W,$),ht);pc(W,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,G!==null&&G.tag===6?(r(W,G.sibling),ht=c(G,$),ht.return=W,W=ht):(r(W,G),ht=Gh($,W.mode,ht),ht.return=W,W=ht),x(W)):r(W,G)}return function(W,G,$,ht){try{Ol=0;var Ft=le(W,G,$,ht);return so=null,Ft}catch(Zt){if(Zt===ro||Zt===fc)throw Zt;var ye=Jn(29,Zt,null,W.mode);return ye.lanes=ht,ye.return=W,ye}finally{}}}var ps=l0(!0),u0=l0(!1),_r=!1;function Jh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function $h(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function gr(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function vr(e,n,r){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(we&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=nc(e),Yg(e,null,r),n}return ec(e,o,n,r),nc(e)}function Pl(e,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,r|=o,n.lanes=r,lt(e,r)}}function td(e,n){var r=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,r===o)){var c=null,d=null;if(r=r.firstBaseUpdate,r!==null){do{var x={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};d===null?c=d=x:d=d.next=x,r=r.next}while(r!==null);d===null?c=d=n:d=d.next=n}else c=d=n;r={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=n:e.next=n,r.lastBaseUpdate=n}var ed=!1;function zl(){if(ed){var e=ao;if(e!==null)throw e}}function Il(e,n,r,o){ed=!1;var c=e.updateQueue;_r=!1;var d=c.firstBaseUpdate,x=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var B=b,Z=B.next;B.next=null,x===null?d=Z:x.next=Z,x=B;var it=e.alternate;it!==null&&(it=it.updateQueue,b=it.lastBaseUpdate,b!==x&&(b===null?it.firstBaseUpdate=Z:b.next=Z,it.lastBaseUpdate=B))}if(d!==null){var dt=c.baseState;x=0,it=Z=B=null,b=d;do{var q=b.lane&-536870913,et=q!==b.lane;if(et?(Se&q)===q:(o&q)===q){q!==0&&q===cs&&(ed=!0),it!==null&&(it=it.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var At=e,Vt=b;q=n;var le=r;switch(Vt.tag){case 1:if(At=Vt.payload,typeof At=="function"){dt=At.call(le,dt,q);break t}dt=At;break t;case 3:At.flags=At.flags&-65537|128;case 0:if(At=Vt.payload,q=typeof At=="function"?At.call(le,dt,q):At,q==null)break t;dt=O({},dt,q);break t;case 2:_r=!0}}q=b.callback,q!==null&&(e.flags|=64,et&&(e.flags|=8192),et=c.callbacks,et===null?c.callbacks=[q]:et.push(q))}else et={lane:q,tag:b.tag,payload:b.payload,callback:b.callback,next:null},it===null?(Z=it=et,B=dt):it=it.next=et,x|=q;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;et=b,b=et.next,et.next=null,c.lastBaseUpdate=et,c.shared.pending=null}}while(!0);it===null&&(B=dt),c.baseState=B,c.firstBaseUpdate=Z,c.lastBaseUpdate=it,d===null&&(c.shared.lanes=0),br|=x,e.lanes=x,e.memoizedState=dt}}function c0(e,n){if(typeof e!="function")throw Error(a(191,e));e.call(n)}function f0(e,n){var r=e.callbacks;if(r!==null)for(e.callbacks=null,e=0;e<r.length;e++)c0(r[e],n)}var Sr=ie(null),mc=ie(0);function h0(e,n){e=Ha,Rt(mc,e),Rt(Sr,n),Ha=e|n.baseLanes}function nd(){Rt(mc,Ha),Rt(Sr,Sr.current)}function id(){Ha=mc.current,Jt(Sr),Jt(mc)}var wn=ie(null),Bn=null;function yr(e){var n=e.alternate;Rt(Dn,Dn.current&1),Rt(wn,e),Bn===null&&(n===null||Sr.current!==null||n.memoizedState!==null)&&(Bn=e)}function ad(e){Rt(Dn,Dn.current),Rt(wn,e),Bn===null&&(Bn=e)}function d0(e){e.tag===22?(Rt(Dn,Dn.current),Rt(wn,e),Bn===null&&(Bn=e)):xr()}function xr(){Rt(Dn,Dn.current),Rt(wn,wn.current)}function gi(e){Jt(wn),Bn===e&&(Bn=null),Jt(Dn)}var Dn=ie(0);function Bl(e,n){Rt(wn,wn.current),Rt(Dn,n)}function rd(e){Jt(Dn),Jt(wn),Bn===e&&(Bn=null)}function _c(e){for(var n=e;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||Rp(r)||Cp(r)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var za=0,oe=null,Ie=null,un=null,gc=!1,oo=!1,ms=!1,vc=0,Fl=0,lo=null,ST=0;function tn(){throw Error(a(321))}function sd(e,n){if(n===null)return!1;for(var r=0;r<n.length&&r<e.length;r++)if(!_i(e[r],n[r]))return!1;return!0}function od(e,n,r,o,c,d){return za=d,oe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Et.H=e===null||e.memoizedState===null?K0:Q0,ms=!1,d=r(o,c),ms=!1,oo&&(d=m0(n,r,o,c)),p0(e),d}function p0(e){Et.H=bc;var n=Ie!==null&&Ie.next!==null;if(za=0,un=Ie=oe=null,gc=!1,Fl=0,lo=null,n)throw Error(a(300));e===null||cn||(e=e.dependencies,e!==null&&lc(e)&&(cn=!0))}function m0(e,n,r,o){oe=e;var c=0;do{if(oo&&(lo=null),Fl=0,oo=!1,25<=c)throw Error(a(301));if(c+=1,un=Ie=null,e.updateQueue!=null){var d=e.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}Et.H=RT,d=n(r,o)}while(oo);return d}function yT(){var e=Et.H,n=e.useState()[0];return n=typeof n.then=="function"?Hl(n):n,e=e.useState()[0],(Ie!==null?Ie.memoizedState:null)!==e&&(oe.flags|=1024),n}function ld(){var e=vc!==0;return vc=0,e}function ud(e,n,r){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~r}function cd(e){if(gc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}gc=!1}za=0,un=Ie=oe=null,oo=!1,Fl=vc=0,lo=null}function Yn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?oe.memoizedState=un=e:un=un.next=e,un}function rn(){if(Ie===null){var e=oe.alternate;e=e!==null?e.memoizedState:null}else e=Ie.next;var n=un===null?oe.memoizedState:un.next;if(n!==null)un=n,Ie=e;else{if(e===null)throw oe.alternate===null?Error(a(467)):Error(a(310));Ie=e,e={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},un===null?oe.memoizedState=un=e:un=un.next=e}return un}function Sc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Hl(e){var n=Fl;return Fl+=1,lo===null&&(lo=[]),e=r0(lo,e,n),n=oe,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,Et.H=n===null||n.memoizedState===null?K0:Q0),e}function yc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Hl(e);if(e.$$typeof===k)return;if(e.$$typeof===rt)return Cn(e)}throw Error(a(438,String(e)))}function fd(e){var n=null,r=oe.updateQueue;if(r!==null&&(n=r.memoCache),n==null){var o=oe.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),r===null&&(r=Sc(),oe.updateQueue=r),r.memoCache=n,r=n.data[n.index],r===void 0)for(r=n.data[n.index]=Array(e),o=0;o<e;o++)r[o]=de;return n.index++,r}function Ia(e,n){return typeof n=="function"?n(e):n}function xc(e){var n=rn();return hd(n,Ie,e)}function hd(e,n,r){var o=e.queue;if(o===null)throw Error(a(311));o.lastRenderedReducer=r;var c=e.baseQueue,d=o.pending;if(d!==null){if(c!==null){var x=c.next;c.next=d.next,d.next=x}n.baseQueue=c=d,o.pending=null}if(d=e.baseState,c===null)e.memoizedState=d;else{n=c.next;var b=x=null,B=null,Z=n,it=!1;do{var dt=Z.lane&-536870913;if(dt!==Z.lane?(Se&dt)===dt:(za&dt)===dt){var q=Z.revertLane;if(q===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),dt===cs&&(it=!0);else if((za&q)===q){Z=Z.next,q===cs&&(it=!0);continue}else dt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},B===null?(b=B=dt,x=d):B=B.next=dt,oe.lanes|=q,br|=q;dt=Z.action,ms&&r(d,dt),d=Z.hasEagerState?Z.eagerState:r(d,dt)}else q={lane:dt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},B===null?(b=B=q,x=d):B=B.next=q,oe.lanes|=dt,br|=dt;Z=Z.next}while(Z!==null&&Z!==n);if(B===null?x=d:B.next=b,!_i(d,e.memoizedState)&&(cn=!0,it&&(r=ao,r!==null)))throw r;e.memoizedState=d,e.baseState=x,e.baseQueue=B,o.lastRenderedState=d}return c===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function dd(e){var n=rn(),r=n.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var o=r.dispatch,c=r.pending,d=n.memoizedState;if(c!==null){r.pending=null;var x=c=c.next;do d=e(d,x.action),x=x.next;while(x!==c);_i(d,n.memoizedState)||(cn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),r.lastRenderedState=d}return[d,o]}function _0(e,n,r){var o=oe,c=rn(),d=he;if(d){if(r===void 0)throw Error(a(407));r=r()}else r=n();var x=!_i((Ie||c).memoizedState,r);if(x&&(c.memoizedState=r,cn=!0),c=c.queue,_d(S0.bind(null,o,c,e),[e]),e=c.getSnapshot!==n||x||un!==null&&(un.memoizedState.tag&1)!==0,uo(e?9:8,{destroy:void 0},v0.bind(null,o,c,r,n),null),e){if(o.flags|=2048,Ve===null)throw Error(a(349));d||(za&127)!==0||g0(o,n,r)}return r}function g0(e,n,r){e.flags|=16384,e={getSnapshot:n,value:r},n=oe.updateQueue,n===null?(n=Sc(),oe.updateQueue=n,n.stores=[e]):(r=n.stores,r===null?n.stores=[e]:r.push(e))}function v0(e,n,r,o){n.value=r,n.getSnapshot=o,y0(n)&&x0(e)}function S0(e,n,r){return r(function(){y0(n)&&x0(e)})}function y0(e){var n=e.getSnapshot;e=e.value;try{var r=n();return!_i(e,r)}catch{return!0}}function x0(e){var n=as(e,2);n!==null&&ni(n,e,2)}function pd(e){var n=Yn();if(typeof e=="function"){var r=e;if(e=r(),ms){Mn(!0);try{r()}finally{Mn(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ia,lastRenderedState:e},n}function M0(e,n,r,o){return e.baseState=r,hd(e,Ie,typeof o=="function"?o:Ia)}function xT(e,n,r,o,c){if(Tc(e))throw Error(a(485));if(e=n.action,e!==null){var d={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){d.listeners.push(x)}};Et.T!==null?r(!0):d.isTransition=!1,o(d),r=n.pending,r===null?(d.next=n.pending=d,E0(n,d)):(d.next=r.next,n.pending=r.next=d)}}function E0(e,n){var r=n.action,o=n.payload,c=e.state;if(n.isTransition){var d=Et.T,x={};x.types=d!==null?d.types:null,Et.T=x;try{var b=r(c,o),B=Et.S;B!==null&&B(x,b),T0(e,n,b)}catch(Z){md(e,n,Z)}finally{d!==null&&x.types!==null&&(d.types=x.types),Et.T=d}}else try{d=r(c,o),T0(e,n,d)}catch(Z){md(e,n,Z)}}function T0(e,n,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(o){b0(e,n,o)},function(o){return md(e,n,o)}):b0(e,n,r)}function b0(e,n,r){n.status="fulfilled",n.value=r,A0(n),e.state=r,n=e.pending,n!==null&&(r=n.next,r===n?e.pending=null:(r=r.next,n.next=r,E0(e,r)))}function md(e,n,r){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=r,A0(n),n=n.next;while(n!==o)}e.action=null}function A0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function R0(e,n){return n}function C0(e,n){if(he){var r=Ve.formState;if(r!==null){t:{var o=oe;if(he){if(ke){e:{for(var c=ke,d=Bi;c.nodeType!==8;){if(!d){c=null;break e}if(c=Hi(c.nextSibling),c===null){c=null;break e}}d=c.data,c=d==="F!"||d==="F"?c:null}if(c){ke=Hi(c.nextSibling),o=c.data==="F!";break t}}dr(o)}o=!1}o&&(n=r[0])}}return r=Yn(),r.memoizedState=r.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:R0,lastRenderedState:n},r.queue=o,r=W0.bind(null,oe,o),o.dispatch=r,o=pd(!1),d=xd.bind(null,oe,!1,o.queue),o=Yn(),c={state:n,dispatch:null,action:e,pending:null},o.queue=c,r=xT.bind(null,oe,c,d,r),c.dispatch=r,o.memoizedState=e,[n,r,!1]}function w0(e){var n=rn();return D0(n,Ie,e)}function D0(e,n,r){if(n=hd(e,n,R0)[0],e=xc(Ia)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Hl(n)}catch(x){throw x===ro?fc:x}else o=n;n=rn();var c=n.queue,d=c.dispatch;return r!==n.memoizedState&&(oe.flags|=2048,uo(9,{destroy:void 0},MT.bind(null,c,r),null)),[o,d,e]}function MT(e,n){e.action=n}function U0(e){var n=rn(),r=Ie;if(r!==null)return D0(n,r,e);rn(),n=n.memoizedState,r=rn();var o=r.queue.dispatch;return r.memoizedState=e,[n,o,!1]}function uo(e,n,r,o){return e={tag:e,create:r,deps:o,inst:n,next:null},n=oe.updateQueue,n===null&&(n=Sc(),oe.updateQueue=n),r=n.lastEffect,r===null?n.lastEffect=e.next=e:(o=r.next,r.next=e,e.next=o,n.lastEffect=e),e}function N0(){return rn().memoizedState}function Mc(e,n,r,o){var c=Yn();oe.flags|=e,c.memoizedState=uo(1|n,{destroy:void 0},r,o===void 0?null:o)}function Ec(e,n,r,o){var c=rn();o=o===void 0?null:o;var d=c.memoizedState.inst;Ie!==null&&o!==null&&sd(o,Ie.memoizedState.deps)?c.memoizedState=uo(n,d,r,o):(oe.flags|=e,c.memoizedState=uo(1|n,d,r,o))}function L0(e,n){Mc(8390656,8,e,n)}function _d(e,n){Ec(2048,8,e,n)}function ET(e){oe.flags|=4;var n=oe.updateQueue;if(n===null)n=Sc(),oe.updateQueue=n,n.events=[e];else{var r=n.events;r===null?n.events=[e]:r.push(e)}}function O0(e){var n=rn().memoizedState;return ET({ref:n,nextImpl:e}),function(){if((we&2)!==0)throw Error(a(440));return n.impl.apply(void 0,arguments)}}function P0(e,n){return Ec(4,2,e,n)}function z0(e,n){return Ec(4,4,e,n)}function I0(e,n){if(typeof n=="function"){e=e();var r=n(e);return function(){typeof r=="function"?r():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function B0(e,n,r){r=r!=null?r.concat([e]):null,Ec(4,4,I0.bind(null,n,e),r)}function gd(){}function F0(e,n){var r=rn();n=n===void 0?null:n;var o=r.memoizedState;return n!==null&&sd(n,o[1])?o[0]:(r.memoizedState=[e,n],e)}function H0(e,n){var r=rn();n=n===void 0?null:n;var o=r.memoizedState;if(n!==null&&sd(n,o[1]))return o[0];if(o=e(),ms){Mn(!0);try{e()}finally{Mn(!1)}}return r.memoizedState=[o,n],o}function vd(e,n,r){return r===void 0||(za&1073741824)!==0&&(Se&261930)===0?e.memoizedState=n:(e.memoizedState=r,e=Kv(),oe.lanes|=e,br|=e,r)}function G0(e,n,r,o){return _i(r,n)?r:Sr.current!==null?(e=vd(e,r,o),_i(e,n)||(cn=!0),e):(za&106)===0||(za&1073741824)!==0&&(Se&261930)===0?(cn=!0,e.memoizedState=r):(e=Kv(),oe.lanes|=e,br|=e,n)}function V0(e,n,r,o,c){var d=bt.p;bt.p=d!==0&&8>d?d:8;var x=Et.T,b={};b.types=x!==null?x.types:null,Et.T=b,xd(e,!1,n,r);try{var B=c(),Z=Et.S;if(Z!==null&&Z(b,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var it=vT(B,o);Gl(e,n,it,xi(e))}else Gl(e,n,o,xi(e))}catch(dt){Gl(e,n,{then:function(){},status:"rejected",reason:dt},xi())}finally{bt.p=d,x!==null&&b.types!==null&&(x.types=b.types),Et.T=x}}function TT(){}function Sd(e,n,r,o){if(e.tag!==5)throw Error(a(476));var c=X0(e).queue;V0(e,c,n,Ce,r===null?TT:function(){return k0(e),r(o)})}function X0(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Ce,baseState:Ce,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ia,lastRenderedState:Ce},next:null};var r={};return n.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ia,lastRenderedState:r},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function k0(e){var n=X0(e);n.next===null&&(n=e.alternate.memoizedState),Gl(e,n.next.queue,{},xi())}function yd(){return Cn(wo)}function q0(){return rn().memoizedState}function Y0(){return rn().memoizedState}function bT(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var r=xi();e=gr(r);var o=vr(n,e,r);o!==null&&(ni(o,n,r),Pl(o,n,r)),n={cache:Zh()},e.payload=n;return}n=n.return}}function AT(e,n,r){var o=xi();r={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Tc(e)?Z0(n,r):(r=Fh(e,n,r,o),r!==null&&(ni(r,e,o),j0(r,n,o)))}function W0(e,n,r){var o=xi();Gl(e,n,r,o)}function Gl(e,n,r,o){var c={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(Tc(e))Z0(n,c);else{var d=e.alternate;if(e.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var x=n.lastRenderedState,b=d(x,r);if(c.hasEagerState=!0,c.eagerState=b,_i(b,x))return ec(e,n,c,0),Ve===null&&tc(),!1}catch{}finally{}if(r=Fh(e,n,c,o),r!==null)return ni(r,e,o),j0(r,n,o),!0}return!1}function xd(e,n,r,o){if(o={lane:2,revertLane:fp(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Tc(e)){if(n)throw Error(a(479))}else n=Fh(e,r,o,2),n!==null&&ni(n,e,2)}function Tc(e){var n=e.alternate;return e===oe||n!==null&&n===oe}function Z0(e,n){oo=gc=!0;var r=e.pending;r===null?n.next=n:(n.next=r.next,r.next=n),e.pending=n}function j0(e,n,r){if((r&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,r|=o,n.lanes=r,lt(e,r)}}var bc={readContext:Cn,use:yc,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useLayoutEffect:tn,useInsertionEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useSyncExternalStore:tn,useId:tn,useHostTransitionStatus:tn,useFormState:tn,useActionState:tn,useOptimistic:tn,useMemoCache:tn,useCacheRefresh:tn,useEffectEvent:tn},K0={readContext:Cn,use:yc,useCallback:function(e,n){return Yn().memoizedState=[e,n===void 0?null:n],e},useContext:Cn,useEffect:L0,useImperativeHandle:function(e,n,r){r=r!=null?r.concat([e]):null,Mc(4194308,4,I0.bind(null,n,e),r)},useLayoutEffect:function(e,n){return Mc(4194308,4,e,n)},useInsertionEffect:function(e,n){Mc(4,2,e,n)},useMemo:function(e,n){var r=Yn();n=n===void 0?null:n;var o=e();if(ms){Mn(!0);try{e()}finally{Mn(!1)}}return r.memoizedState=[o,n],o},useReducer:function(e,n,r){var o=Yn();if(r!==void 0){var c=r(n);if(ms){Mn(!0);try{r(n)}finally{Mn(!1)}}}else c=n;return o.memoizedState=o.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},o.queue=e,e=e.dispatch=AT.bind(null,oe,e),[o.memoizedState,e]},useRef:function(e){var n=Yn();return e={current:e},n.memoizedState=e},useState:function(e){e=pd(e);var n=e.queue,r=W0.bind(null,oe,n);return n.dispatch=r,[e.memoizedState,r]},useDebugValue:gd,useDeferredValue:function(e,n){var r=Yn();return vd(r,e,n)},useTransition:function(){var e=pd(!1);return e=V0.bind(null,oe,e.queue,!0,!1),Yn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,r){var o=oe,c=Yn();if(he){if(r===void 0)throw Error(a(407));r=r()}else{if(r=n(),Ve===null)throw Error(a(349));(Se&127)!==0||g0(o,n,r)}c.memoizedState=r;var d={value:r,getSnapshot:n};return c.queue=d,L0(S0.bind(null,o,d,e),[e]),o.flags|=2048,uo(9,{destroy:void 0},v0.bind(null,o,d,r,n),null),r},useId:function(){var e=Yn(),n=Ve.identifierPrefix;if(he){var r=ca,o=ua;r=(o&~(1<<32-Pn(o)-1)).toString(32)+r,n="_"+n+"R_"+r,r=vc++,0<r&&(n+="H"+r.toString(32)),n+="_"}else r=ST++,n="_"+n+"r_"+r.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:yd,useFormState:C0,useActionState:C0,useOptimistic:function(e){var n=Yn();n.memoizedState=n.baseState=e;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=r,n=xd.bind(null,oe,!0,r),r.dispatch=n,[e,n]},useMemoCache:fd,useCacheRefresh:function(){return Yn().memoizedState=bT.bind(null,oe)},useEffectEvent:function(e){var n=Yn(),r={impl:e};return n.memoizedState=r,function(){if((we&2)!==0)throw Error(a(440));return r.impl.apply(void 0,arguments)}}},Q0={readContext:Cn,use:yc,useCallback:F0,useContext:Cn,useEffect:_d,useImperativeHandle:B0,useInsertionEffect:P0,useLayoutEffect:z0,useMemo:H0,useReducer:xc,useRef:N0,useState:function(){return xc(Ia)},useDebugValue:gd,useDeferredValue:function(e,n){var r=rn();return G0(r,Ie.memoizedState,e,n)},useTransition:function(){var e=xc(Ia)[0],n=rn().memoizedState;return[typeof e=="boolean"?e:Hl(e),n]},useSyncExternalStore:_0,useId:q0,useHostTransitionStatus:yd,useFormState:w0,useActionState:w0,useOptimistic:function(e,n){var r=rn();return M0(r,Ie,e,n)},useMemoCache:fd,useCacheRefresh:Y0,useEffectEvent:O0},RT={readContext:Cn,use:yc,useCallback:F0,useContext:Cn,useEffect:_d,useImperativeHandle:B0,useInsertionEffect:P0,useLayoutEffect:z0,useMemo:H0,useReducer:dd,useRef:N0,useState:function(){return dd(Ia)},useDebugValue:gd,useDeferredValue:function(e,n){var r=rn();return Ie===null?vd(r,e,n):G0(r,Ie.memoizedState,e,n)},useTransition:function(){var e=dd(Ia)[0],n=rn().memoizedState;return[typeof e=="boolean"?e:Hl(e),n]},useSyncExternalStore:_0,useId:q0,useHostTransitionStatus:yd,useFormState:U0,useActionState:U0,useOptimistic:function(e,n){var r=rn();return Ie!==null?M0(r,Ie,e,n):(r.baseState=e,[e,r.queue.dispatch])},useMemoCache:fd,useCacheRefresh:Y0,useEffectEvent:O0};function Md(e,n,r,o){n=e.memoizedState,r=r(o,n),r=r==null?n:O({},n,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Ed={enqueueSetState:function(e,n,r){e=e._reactInternals;var o=xi(),c=gr(o);c.payload=n,r!=null&&(c.callback=r),n=vr(e,c,o),n!==null&&(ni(n,e,o),Pl(n,e,o))},enqueueReplaceState:function(e,n,r){e=e._reactInternals;var o=xi(),c=gr(o);c.tag=1,c.payload=n,r!=null&&(c.callback=r),n=vr(e,c,o),n!==null&&(ni(n,e,o),Pl(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var r=xi(),o=gr(r);o.tag=2,n!=null&&(o.callback=n),n=vr(e,o,r),n!==null&&(ni(n,e,r),Pl(n,e,r))}};function J0(e,n,r,o,c,d,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,d,x):n.prototype&&n.prototype.isPureReactComponent?!Rl(r,o)||!Rl(c,d):!0}function $0(e,n,r,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,o),n.state!==e&&Ed.enqueueReplaceState(n,n.state,null)}function _s(e,n){var r=n;if("ref"in n){r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}if(e=e.defaultProps){r===n&&(r=O({},r));for(var c in e)r[c]===void 0&&(r[c]=e[c])}return r}function tv(e){$u(e)}function ev(e){console.error(e)}function nv(e){$u(e)}function Ac(e,n){try{var r=e.onUncaughtError;r(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function iv(e,n,r){try{var o=e.onCaughtError;o(r.value,{componentStack:r.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Td(e,n,r){return r=gr(r),r.tag=3,r.payload={element:null},r.callback=function(){Ac(e,n)},r}function av(e){return e=gr(e),e.tag=3,e}function rv(e,n,r,o){var c=r.type.getDerivedStateFromError;if(typeof c=="function"){var d=o.value;e.payload=function(){return c(d)},e.callback=function(){iv(n,r,o)}}var x=r.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){iv(n,r,o),typeof c!="function"&&(Ar===null?Ar=new Set([this]):Ar.add(this));var b=o.stack;this.componentDidCatch(o.value,{componentStack:b!==null?b:""})})}function CT(e,n,r,o,c){if(r.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=r.alternate,n!==null&&ls(n,r,c,!0),r=wn.current,r!==null){switch(r.tag){case 31:case 13:case 19:return Bn===null?Wc():r.alternate===null&&en===0&&(en=3),r.flags&=-257,r.flags|=65536,r.lanes=c,o===hc?r.flags|=16384:(n=r.updateQueue,n===null?r.updateQueue=new Set([o]):n.add(o),lp(e,o,c)),!1;case 22:return r.flags|=65536,o===hc?r.flags|=16384:(n=r.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},r.updateQueue=n):(r=n.retryQueue,r===null?n.retryQueue=new Set([o]):r.add(o)),lp(e,o,c)),!1}throw Error(a(435,r.tag))}return lp(e,o,c),Wc(),!1}if(he)return n=wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==kh&&(e=Error(a(422),{cause:o}),Dl(Pi(e,r)))):(o!==kh&&(n=Error(a(423),{cause:o}),Dl(Pi(n,r))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,o=Pi(o,r),c=Td(e.stateNode,o,c),td(e,c),en!==4&&(en=2)),!1;var d=Error(a(520),{cause:o});if(d=Pi(d,r),jl===null?jl=[d]:jl.push(d),en!==4&&(en=2),n===null)return!0;o=Pi(o,r),r=n;do{switch(r.tag){case 3:return r.flags|=65536,e=c&-c,r.lanes|=e,e=Td(r.stateNode,o,e),td(r,e),!1;case 1:if(n=r.type,d=r.stateNode,(r.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Ar===null||!Ar.has(d))))return r.flags|=65536,c&=-c,r.lanes|=c,c=av(c),rv(c,e,r,o),td(r,c),!1;break;case 22:if(r.memoizedState!==null)return r.flags|=65536,!1}r=r.return}while(r!==null);return!1}var bd=Error(a(461)),cn=!1;function vn(e,n,r,o){n.child=e===null?u0(n,null,r,o):ps(n,e.child,r,o)}function sv(e,n,r,o,c){r=r.render;var d=n.ref;if("ref"in o){var x={};for(var b in o)b!=="ref"&&(x[b]=o[b])}else x=o;return us(n),o=od(e,n,r,x,d,c),b=ld(),e!==null&&!cn?(ud(e,n,c),Ba(e,n,c)):(he&&b&&rc(n),n.flags|=1,vn(e,n,o,c),n.child)}function ov(e,n,r,o,c){if(e===null){var d=r.type;return typeof d=="function"&&!Hh(d)&&d.defaultProps===void 0&&r.compare===null?(n.tag=15,n.type=d,lv(e,n,d,o,c)):(e=ic(r.type,null,o,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(d=e.child,!Ld(e,c)){var x=d.memoizedProps;if(r=r.compare,r=r!==null?r:Rl,r(x,o)&&e.ref===n.ref)return Ba(e,n,c)}return n.flags|=1,e=Na(d,o),e.ref=n.ref,e.return=n,n.child=e}function lv(e,n,r,o,c){if(e!==null){var d=e.memoizedProps;if(Rl(d,o)&&e.ref===n.ref)if(cn=!1,n.pendingProps=o=d,Ld(e,c))(e.flags&131072)!==0&&(cn=!0);else return n.lanes=e.lanes,Ba(e,n,c)}return Ad(e,n,r,o,c)}function uv(e,n,r,o){var c=o.children,d=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|r:r,e!==null){for(o=n.child=e.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~d}else o=0,n.child=null;return cv(e,n,d,r,o)}if((r&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&cc(n,d!==null?d.cachePool:null),d!==null?h0(n,d):nd(),d0(n);else return o=n.lanes=536870912,cv(e,n,d!==null?d.baseLanes|r:r,r,o)}else d!==null?(cc(n,d.cachePool),h0(n,d),xr(),n.memoizedState=null):(e!==null&&cc(n,null),nd(),xr());return vn(e,n,c,r),n.child}function Vl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function cv(e,n,r,o,c){var d=Kh();return d=d===null?null:{parent:ln._currentValue,pool:d},n.memoizedState={baseLanes:r,cachePool:d},e!==null&&cc(n,null),nd(),d0(n),e!==null&&ls(e,n,o,!0),n.childLanes=c,null}function Rc(e,n){return n=Cc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function fv(e,n,r){return ps(n,e.child,null,r),e=Rc(n,n.pendingProps),e.flags|=2,gi(n),n.memoizedState=null,e}function wT(e,n,r){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(he){if(o.mode==="hidden")return e=Rc(n,o),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Vl(null,e);if(ad(n),(e=ke)?(e=IS(e,Bi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:fr!==null?{id:ua,overflow:ca}:null,retryLane:536870912,hydrationErrors:null},r=Zg(e),r.return=n,n.child=r,En=n,ke=null)):e=null,e===null)throw dr(n);return n.lanes=536870912,null}return Rc(n,o)}var d=e.memoizedState;if(d!==null){var x=d.dehydrated;if(ad(n),c)if(n.flags&256)n.flags&=-257,n=fv(e,n,r);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(a(558));else if(cn||ls(e,n,r,!1),c=(r&e.childLanes)!==0,cn||c){if(Sr.current===null){if(o=Ve,o!==null&&(x=Q(o,r),x!==0&&x!==d.retryLane))throw d.retryLane=x,as(e,x),ni(o,e,x),bd;Wc()}n=fv(e,n,r)}else e=d.treeContext,ke=Hi(x.nextSibling),En=n,he=!0,hr=null,Bi=!1,e!==null&&Qg(n,e),n=Rc(n,o),n.flags|=134221824;return n}return e=Na(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function co(e,n){var r=n.ref;if(r===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(a(284));(e===null||e.ref!==r)&&(n.flags|=4194816)}}function Ad(e,n,r,o,c){return us(n),r=od(e,n,r,o,void 0,c),o=ld(),e!==null&&!cn?(ud(e,n,c),Ba(e,n,c)):(he&&o&&rc(n),n.flags|=1,vn(e,n,r,c),n.child)}function hv(e,n,r,o,c,d){return us(n),n.updateQueue=null,r=m0(n,o,r,c),p0(e),o=ld(),e!==null&&!cn?(ud(e,n,d),Ba(e,n,d)):(he&&o&&rc(n),n.flags|=1,vn(e,n,r,d),n.child)}function dv(e,n,r,o,c){if(us(n),n.stateNode===null){var d=to,x=r.contextType;typeof x=="object"&&x!==null&&(d=Cn(x)),d=new r(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=Ed,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},Jh(n),x=r.contextType,d.context=typeof x=="object"&&x!==null?Cn(x):to,d.state=n.memoizedState,x=r.getDerivedStateFromProps,typeof x=="function"&&(Md(n,r,x,o),d.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(x=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),x!==d.state&&Ed.enqueueReplaceState(d,d.state,null),Il(n,o,d,c),zl(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){d=n.stateNode;var b=n.memoizedProps,B=_s(r,b);d.props=B;var Z=d.context,it=r.contextType;x=to,typeof it=="object"&&it!==null&&(x=Cn(it));var dt=r.getDerivedStateFromProps;it=typeof dt=="function"||typeof d.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,it||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(b||Z!==x)&&$0(n,d,o,x),_r=!1;var q=n.memoizedState;d.state=q,Il(n,o,d,c),zl(),Z=n.memoizedState,b||q!==Z||_r?(typeof dt=="function"&&(Md(n,r,dt,o),Z=n.memoizedState),(B=_r||J0(n,r,B,o,q,Z,x))?(it||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=Z),d.props=o,d.state=Z,d.context=x,o=B):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,$h(e,n),x=n.memoizedProps,it=_s(r,x),d.props=it,dt=n.pendingProps,q=d.context,Z=r.contextType,B=to,typeof Z=="object"&&Z!==null&&(B=Cn(Z)),b=r.getDerivedStateFromProps,(Z=typeof b=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(x!==dt||q!==B)&&$0(n,d,o,B),_r=!1,q=n.memoizedState,d.state=q,Il(n,o,d,c),zl();var et=n.memoizedState;x!==dt||q!==et||_r||e!==null&&e.dependencies!==null&&lc(e.dependencies)?(typeof b=="function"&&(Md(n,r,b,o),et=n.memoizedState),(it=_r||J0(n,r,it,o,q,et,B)||e!==null&&e.dependencies!==null&&lc(e.dependencies))?(Z||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,et,B),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,et,B)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||x===e.memoizedProps&&q===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&q===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=et),d.props=o,d.state=et,d.context=B,o=it):(typeof d.componentDidUpdate!="function"||x===e.memoizedProps&&q===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&q===e.memoizedState||(n.flags|=1024),o=!1)}return d=o,co(e,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,r=o&&typeof r.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,e!==null&&o?(n.child=ps(n,e.child,null,c),n.child=ps(n,null,r,c)):vn(e,n,r,c),n.memoizedState=d.state,e=n.child):e=Ba(e,n,c),e}function pv(e,n,r,o){return ss(),n.flags|=256,vn(e,n,r,o),n.child}var Rd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Cd(e){return{baseLanes:e,cachePool:i0()}}function wd(e,n,r){return e=e!==null?e.childLanes&~r:0,n&&(e|=yi),e}function mv(e,n,r){var o=n.pendingProps,c=!1,d=(n.flags&128)!==0,x;if((x=d)||(x=e!==null&&e.memoizedState===null?!1:(Dn.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(he){if(c?yr(n):xr(),(e=ke)?(e=IS(e,Bi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:fr!==null?{id:ua,overflow:ca}:null,retryLane:536870912,hydrationErrors:null},r=Zg(e),r.return=n,n.child=r,En=n,ke=null)):e=null,e===null)throw dr(n);return Cp(e)?n.lanes=32:n.lanes=536870912,null}return d=o.children,o=o.fallback,c?(xr(),c=n.mode,d=Cc({mode:"hidden",children:d},c),o=rs(o,c,r,null),d.return=n,o.return=n,d.sibling=o,n.child=d,o=n.child,o.memoizedState=Cd(r),o.childLanes=wd(e,x,r),n.memoizedState=Rd,Vl(null,o)):(yr(n),Dd(n,d))}var b=e.memoizedState;if(b!==null){var B=b.dehydrated;if(B!==null)return DT(e,n,d,x,o,B,b,r)}return c?(xr(),c=o.fallback,d=n.mode,b=e.child,B=b.sibling,o=Na(b,{mode:"hidden",children:o.children}),o.subtreeFlags=b.subtreeFlags&1206910976,B!==null?c=Na(B,c):(c=rs(c,d,r,null),c.flags|=2),c.return=n,o.return=n,o.sibling=c,n.child=o,Vl(null,o),o=n.child,c=e.child.memoizedState,c===null?c=Cd(r):(d=c.cachePool,d!==null?(b=ln._currentValue,d=d.parent!==b?{parent:b,pool:b}:d):d=i0(),c={baseLanes:c.baseLanes|r,cachePool:d}),o.memoizedState=c,o.childLanes=wd(e,x,r),n.memoizedState=Rd,Vl(e.child,o)):(yr(n),r=e.child,e=r.sibling,r=Na(r,{mode:"visible",children:o.children}),r.return=n,r.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=r,n.memoizedState=null,r)}function Dd(e,n){return n=Cc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Cc(e,n){return e=Jn(22,e,null,n),e.lanes=0,e}function wc(e,n,r){return ps(n,e.child,null,r),e=Dd(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function DT(e,n,r,o,c,d,x,b){if(r)return n.flags&256?(yr(n),n.flags&=-257,wc(e,n,b)):n.memoizedState!==null?(xr(),n.child=e.child,n.flags|=128,null):(xr(),d=c.fallback,x=n.mode,c=Cc({mode:"visible",children:c.children},x),d=rs(d,x,b,null),d.flags|=2,c.return=n,d.return=n,c.sibling=d,n.child=c,ps(n,e.child,null,b),c=n.child,c.memoizedState=Cd(b),c.childLanes=wd(e,o,b),n.memoizedState=Rd,Vl(null,c));if(yr(n),Cp(d)){if(o=d.nextSibling&&d.nextSibling.dataset,o)var B=o.dgst;return o=B,o!==""&&(c=Error(a(419)),c.stack="",c.digest=o,Dl({value:c,source:null,stack:null})),wc(e,n,b)}if(cn||ls(e,n,b,!1),o=(b&e.childLanes)!==0,cn||o){if(Sr.current!==null)return wc(e,n,b);if(o=Ve,o!==null&&(c=Q(o,b),c!==0&&c!==x.retryLane))throw x.retryLane=c,as(e,c),ni(o,e,c),bd;return Rp(d)||Wc(),wc(e,n,b)}return Rp(d)?(n.flags|=192,n.child=e.child,null):(e=x.treeContext,ke=Hi(d.nextSibling),En=n,he=!0,hr=null,Bi=!1,e!==null&&Qg(n,e),n=Dd(n,c.children),n.flags|=134221824,n)}function _v(e,n,r){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),oc(e.return,n,r)}function gv(e){for(var n=null;e!==null;){var r=e.alternate;r!==null&&_c(r)===null&&(n=e),e=e.sibling}return n}function Dc(e,n,r,o,c,d){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:r,tailMode:c,treeForkCount:d}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=o,x.tail=r,x.tailMode=c,x.treeForkCount=d)}function Ud(e){var n=e.child;for(e.child=null;n!==null;){var r=n.sibling;n.sibling=e.child,e.child=n,n=r}}function Nd(e,n,r){var o=n.pendingProps,c=o.revealOrder,d=o.tail;o=o.children;var x=Dn.current;if(n.flags&128)return Bl(n,x),null;var b=(x&2)!==0;if(b?(x=x&1|2,n.flags|=128):x&=1,Bl(n,x),c==="backwards"&&e!==null?(Ud(e),vn(e,n,o,r),Ud(e)):vn(e,n,o,r),o=he?wl:0,!b&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&_v(e,r,n);else if(e.tag===19)_v(e,r,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":r=gv(n.child),r===null?(c=n.child,n.child=null):(c=r.sibling,r.sibling=null,Ud(n)),Dc(n,!0,c,null,d,o);break;case"unstable_legacy-backwards":for(r=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&_c(e)===null){n.child=c;break}e=c.sibling,c.sibling=r,r=c,c=e}Dc(n,!0,r,null,d,o);break;case"together":Dc(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:r=gv(n.child),r===null?(c=n.child,n.child=null):(c=r.sibling,r.sibling=null),Dc(n,!1,c,r,d,o)}return n.child}function vv(e,n,r){var o=n.pendingProps;return pr(n,n.type,o.value),vn(e,n,o.children,r),n.child}function Ba(e,n,r){if(e!==null&&(n.dependencies=e.dependencies),br|=n.lanes,(r&n.childLanes)===0)if(e!==null){if(ls(e,n,r,!1),(r&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(a(153));if(n.child!==null){for(e=n.child,r=Na(e,e.pendingProps),n.child=r,r.return=n;e.sibling!==null;)e=e.sibling,r=r.sibling=Na(e,e.pendingProps),r.return=n;r.sibling=null}return n.child}function Ld(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&lc(e)))}function UT(e,n,r){switch(n.tag){case 3:nt(n,n.stateNode.containerInfo),pr(n,ln,e.memoizedState.cache),ss();break;case 27:case 5:St(n);break;case 4:nt(n,n.stateNode.containerInfo);break;case 10:pr(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,ad(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return yr(n),n.flags|=128,null;o=ls(e,n,r,!1);var c=n.child.childLanes;return o||(r&c)!==0?mv(e,n,r):(yr(n),e=Ba(e,n,r),e!==null?e.sibling:null)}yr(n);break;case 19:if(n.flags&128)return Nd(e,n,r);if(c=(e.flags&128)!==0,o=(r&n.childLanes)!==0,o||(ls(e,n,r,!1),o=(r&n.childLanes)!==0),c){if(o)return Nd(e,n,r);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Bl(n,Dn.current),o)break;return null;case 22:return n.lanes=0,uv(e,n,r,n.pendingProps);case 24:pr(n,ln,e.memoizedState.cache)}return Ba(e,n,r)}function Sv(e,n,r){if(e!==null)if(e.memoizedProps!==n.pendingProps)cn=!0;else{if(!Ld(e,r)&&(n.flags&128)===0)return cn=!1,UT(e,n,r);cn=(e.flags&131072)!==0}else cn=!1,he&&(n.flags&1048576)!==0&&Kg(n,wl,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=hs(n.elementType),n.type=e,typeof e=="function")Hh(e)?(o=_s(e,o),n.tag=1,n=dv(null,n,e,o,r)):(n.tag=0,n=Ad(null,n,e,o,r));else{if(e!=null){var c=e.$$typeof;if(c===V){n.tag=11,n=sv(null,n,e,o,r);break t}else if(c===vt){n.tag=14,n=ov(null,n,e,o,r);break t}else if(c===rt){n.tag=10,n.type=e,n=vv(null,n,r);break t}}throw n=Ct(e)||e,Error(a(306,n,""))}}return n;case 0:return Ad(e,n,n.type,n.pendingProps,r);case 1:return o=n.type,c=_s(o,n.pendingProps),dv(e,n,o,c,r);case 3:t:{if(nt(n,n.stateNode.containerInfo),e===null)throw Error(a(387));o=n.pendingProps;var d=n.memoizedState;c=d.element,$h(e,n),Il(n,o,null,r);var x=n.memoizedState;if(o=x.cache,pr(n,ln,o),o!==d.cache&&Wh(n,[ln],r,!0),zl(),o=x.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=pv(e,n,o,r);break t}else if(o!==c){c=Pi(Error(a(424)),n),Dl(c),n=pv(e,n,o,r);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ke=Hi(e.firstChild),En=n,he=!0,hr=null,Bi=!0,r=u0(n,null,o,r),n.child=r;r;)r.flags=r.flags&-3|134221824,r=r.sibling}else{if(ss(),o===c){n=Ba(e,n,r);break t}vn(e,n,o,r)}n=n.child}return n;case 26:return co(e,n),e===null?(r=kS(n.type,null,n.pendingProps,null))?n.memoizedState=r:he||(n.stateNode=ES(n.type,n.pendingProps,P.current,n)):n.memoizedState=kS(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return St(n),e===null&&he&&(o=n.stateNode=HS(n.type,n.pendingProps,P.current),En=n,Bi=!0,c=ke,wr(n.type)?(wp=c,ke=Hi(o.firstChild)):ke=c),vn(e,n,n.pendingProps.children,r),co(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&he&&((c=o=ke)&&(o=b1(o,n.type,n.pendingProps,Bi),o!==null?(n.stateNode=o,En=n,ke=Hi(o.firstChild),Bi=!1,c=!0):c=!1),c||dr(n)),St(n),c=n.type,d=n.pendingProps,x=e!==null?e.memoizedProps:null,o=d.children,yp(c,d)?o=null:x!==null&&yp(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=od(e,n,yT,null,null,r),wo._currentValue=c),co(e,n),vn(e,n,o,r),n.child;case 6:return e===null&&he&&((e=r=ke)&&(r=A1(r,n.pendingProps,Bi),r!==null?(n.stateNode=r,En=n,ke=null,e=!0):e=!1),e||dr(n)),null;case 13:return mv(e,n,r);case 4:return nt(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=ps(n,null,o,r):vn(e,n,o,r),n.child;case 11:return sv(e,n,n.type,n.pendingProps,r);case 7:return o=n.pendingProps,co(e,n),vn(e,n,o,r),n.child;case 8:return vn(e,n,n.pendingProps.children,r),n.child;case 12:return vn(e,n,n.pendingProps.children,r),n.child;case 10:return vv(e,n,r);case 9:return c=n.type._context,o=n.pendingProps.children,us(n),c=Cn(c),o=o(c),n.flags|=1,vn(e,n,o,r),n.child;case 14:return ov(e,n,n.type,n.pendingProps,r);case 15:return lv(e,n,n.type,n.pendingProps,r);case 19:return Nd(e,n,r);case 31:return wT(e,n,r);case 22:return uv(e,n,r,n.pendingProps);case 24:return us(n),o=Cn(ln),e===null?(c=Kh(),c===null&&(c=Ve,d=Zh(),c.pooledCache=d,d.refCount++,d!==null&&(c.pooledCacheLanes|=r),c=d),n.memoizedState={parent:o,cache:c},Jh(n),pr(n,ln,c)):((e.lanes&r)!==0&&($h(e,n),Il(n,null,null,r),zl()),c=e.memoizedState,d=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),pr(n,ln,o)):(o=d.cache,pr(n,ln,o),o!==c.cache&&Wh(n,[ln],r,!0))),vn(e,n,n.pendingProps.children,r),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=e===null?18882560:18874368:he&&rc(n),e!==null&&e.memoizedProps.name!==o.name?n.flags|=4194816:co(e,n),vn(e,n,o.children,r),n.child;case 29:throw n.pendingProps}throw Error(a(156,n.tag))}function Fa(e){e.flags|=4}function Od(e,n,r,o,c){var d;if((d=(e.mode&32)!==0)&&(d=r===null?ZS(n,o):ZS(n,o)&&(o.src!==r.src||o.srcSet!==r.srcSet)),d){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(tS())e.flags|=8192;else throw ds=hc,Qh}else e.flags&=-16777217}function yv(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!jS(n))if(tS())e.flags|=8192;else throw ds=hc,Qh}function Uc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Vu():536870912,e.lanes|=n,_o|=n)}function Xl(e,n){if(!he)switch(e.tailMode){case"visible":break;case"collapsed":for(var r=e.tail,o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;break;default:for(n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e.tail=null:r.sibling=null}}function qe(e){var n=e.alternate!==null&&e.alternate.child===e.child,r=0,o=0;if(n)for(var c=e.child;c!==null;)r|=c.lanes|c.childLanes,o|=c.subtreeFlags&1206910976,o|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)r|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=o,e.childLanes=r,n}function NT(e,n,r){var o=n.pendingProps;switch(Xh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(n),null;case 1:return qe(n),null;case 3:return r=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Pa(ln),_t(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(io(n)?Fa(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,qh())),qe(n),null;case 26:var c=n.type,d=n.memoizedState;return e===null?(Fa(n),d!==null?(qe(n),yv(n,d)):(qe(n),Od(n,c,null,o,r))):d?d!==e.memoizedState?(Fa(n),qe(n),yv(n,d)):(qe(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&Fa(n),qe(n),Od(n,c,e,o,r)),null;case 27:if(pt(n),r=P.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Fa(n);else{if(!o){if(n.stateNode===null)throw Error(a(166));return qe(n),n.subtreeFlags&=-33554433,null}e=ve.current,io(n)?Jg(n):(e=HS(c,o,r),n.stateNode=e,Fa(n))}return qe(n),n.subtreeFlags&=-33554433,null;case 5:if(pt(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Fa(n);else{if(!o){if(n.stateNode===null)throw Error(a(166));return qe(n),n.subtreeFlags&=-33554433,null}if(d=ve.current,io(n))Jg(n);else{var x=tu(P.current);switch(d){case 1:d=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:d=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":d=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":d=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":d=x.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof o.is=="string"?x.createElement("select",{is:o.is}):x.createElement("select"),o.multiple?d.multiple=!0:o.size&&(d.size=o.size);break;default:d=typeof o.is=="string"?x.createElement(c,{is:o.is}):x.createElement(c)}}d[Wt]=n,d[Pt]=o;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)d.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=d;t:switch(Nn(d,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Fa(n)}}return qe(n),n.subtreeFlags&=-33554433,Od(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,r),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&Fa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(a(166));if(e=P.current,io(n)){if(e=n.stateNode,r=n.memoizedProps,o=null,c=En,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}e[Wt]=n,e=!!(e.nodeValue===r||o!==null&&o.suppressHydrationWarning===!0||SS(e.nodeValue,r)),e||dr(n,!0)}else e=tu(e).createTextNode(o),e[Wt]=n,n.stateNode=e}return qe(n),null;case 31:if(r=n.memoizedState,e===null||e.memoizedState!==null){if(o=io(n),r!==null){if(e===null){if(!o)throw Error(a(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(557));e[Wt]=n}else ss(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),e=!1}else r=qh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),e=!0;if(!e)return n.flags&256?(gi(n),n):(gi(n),null);if((n.flags&128)!==0)throw Error(a(558))}return qe(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=io(n),o!==null&&o.dehydrated!==null){if(e===null){if(!c)throw Error(a(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(a(317));c[Wt]=n}else ss(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),c=!1}else c=qh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(gi(n),n):(gi(n),null)}return gi(n),(n.flags&128)!==0?(n.lanes=r,n):(r=o!==null,e=e!==null&&e.memoizedState!==null,r&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),d=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==c&&(o.flags|=2048)),r!==e&&r&&(n.child.flags|=8192),Uc(n,n.updateQueue),qe(n),null);case 4:return _t(),e===null&&mp(n.stateNode.containerInfo),n.flags|=67108864,qe(n),null;case 10:return Pa(n.type),qe(n),null;case 19:if(rd(n),o=n.memoizedState,o===null)return qe(n),null;if(c=(n.flags&128)!==0,d=o.rendering,d===null)if(c)Xl(o,!1);else{if(en!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(d=_c(e),d!==null){for(n.flags|=128,Xl(o,!1),e=d.updateQueue,n.updateQueue=e,Uc(n,e),n.subtreeFlags=0,e=r,r=n.child;r!==null;)Wg(r,e),r=r.sibling;return Bl(n,Dn.current&1|2),he&&La(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&X()>Xc&&(n.flags|=128,c=!0,Xl(o,!1),n.lanes=4194304)}else{if(!c)if(e=_c(d),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,Uc(n,e),Xl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!d.alternate&&!he)return qe(n),null}else 2*X()-o.renderingStartTime>Xc&&r!==536870912&&(n.flags|=128,c=!0,Xl(o,!1),n.lanes=4194304);o.isBackwards?(d.sibling=n.child,n.child=d):(e=o.last,e!==null?e.sibling=d:n.child=d,o.last=d)}if(o.tail!==null){e=o.tail;t:{for(r=e;r!==null;){if(r.alternate!==null){r=!1;break t}r=r.sibling}r=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=X(),e.sibling=null,d=Dn.current,d=c?d&1|2:d&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!r||he?Bl(n,d):(r=d,Rt(wn,n),Rt(Dn,r),Bn===null&&(Bn=n)),he&&La(n,o.treeForkCount),e}return qe(n),null;case 22:case 23:return gi(n),id(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(r&536870912)!==0&&(n.flags&128)===0&&(qe(n),n.subtreeFlags&6&&(n.flags|=8192)):qe(n),r=n.updateQueue,r!==null&&Uc(n,r.retryQueue),r=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==r&&(n.flags|=2048),e!==null&&Jt(fs),null;case 24:return r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Pa(ln),qe(n),null;case 25:return null;case 30:return n.flags|=33554432,qe(n),null}throw Error(a(156,n.tag))}function LT(e,n){switch(Xh(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Pa(ln),_t(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return pt(n),null;case 31:if(n.memoizedState!==null){if(gi(n),n.alternate===null)throw Error(a(340));ss()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(gi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(a(340));ss()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return rd(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return _t(),null;case 10:return Pa(n.type),null;case 22:case 23:return gi(n),id(),e!==null&&Jt(fs),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Pa(ln),null;case 25:return null;default:return null}}function xv(e,n){switch(Xh(n),n.tag){case 3:Pa(ln),_t();break;case 26:case 27:case 5:pt(n);break;case 4:_t();break;case 31:n.memoizedState!==null&&gi(n);break;case 13:gi(n);break;case 19:rd(n);break;case 10:Pa(n.type);break;case 22:case 23:gi(n),id(),e!==null&&Jt(fs);break;case 24:Pa(ln)}}function kl(e,n){try{var r=n.updateQueue,o=r!==null?r.lastEffect:null;if(o!==null){var c=o.next;r=c;do{if((r.tag&e)===e){o=void 0;var d=r.create,x=r.inst;o=d(),x.destroy=o}r=r.next}while(r!==c)}}catch(b){Oe(n,n.return,b)}}function Mr(e,n,r){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var d=c.next;o=d;do{if((o.tag&e)===e){var x=o.inst,b=x.destroy;if(b!==void 0){x.destroy=void 0,c=n;var B=r,Z=b;try{Z()}catch(it){Oe(c,B,it)}}}o=o.next}while(o!==d)}}catch(it){Oe(n,n.return,it)}}function Mv(e){var n=e.updateQueue;if(n!==null){var r=e.stateNode;try{f0(n,r)}catch(o){Oe(e,e.return,o)}}}function Ev(e,n,r){r.props=_s(e.type,e.memoizedProps),r.state=e.memoizedState;try{r.componentWillUnmount()}catch(o){Oe(e,n,o)}}function fa(e,n){try{var r=e.ref;if(r!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var c=e.stateNode,d=Da(e.memoizedProps,c);(c.ref===null||c.ref.name!==d)&&(c.ref=DS(d)),o=c.ref;break;case 7:if(e.stateNode===null){var x=new Mi(e);g(e.child,!1,E1,x,void 0,void 0),e.stateNode=x}o=e.stateNode;break;default:o=e.stateNode}typeof r=="function"?e.refCleanup=r(o):r.current=o}}catch(b){Oe(e,n,b)}}function Un(e,n){var r=e.ref,o=e.refCleanup;if(r!==null)if(typeof o=="function")try{o()}catch(c){Oe(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(c){Oe(e,n,c)}else r.current=null}function Nc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var r=0;r<n.length;r++)zS(e.stateNode,n[r])}function Tv(e){for(var n=e.return;n!==null&&(zd(n)&&zS(e.stateNode,n.stateNode),!Pd(n));)n=n.return}function ql(e){for(var n=e.return;n!==null&&(zd(n)&&T1(e.stateNode,n.stateNode),!Pd(n));)n=n.return}function Pd(e){return e.tag===5||e.tag===3||e.tag===27}function zd(e){return e&&e.tag===7&&e.stateNode!==null}function Id(e){var n=e.type,r=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":r.autoFocus&&o.focus();break t;case"img":r.src?o.src=r.src:r.srcSet&&(o.srcset=r.srcSet)}}catch(c){Oe(e,e.return,c)}}function Bd(e,n,r){try{var o=e.stateNode;r1(o,e.type,r,n),o[Pt]=n}catch(c){Oe(e,e.return,c)}}function bv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&wr(e.type)||e.tag===4}function Fd(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||bv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&wr(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Hd(e,n,r,o){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(c,n):(n=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,n.appendChild(c),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=la)),Nc(e,o),Re=!0;else if(c!==4&&(c===27&&(Nc(e,o),o=null,wr(e.type)&&(r=e.stateNode,n=null)),e=e.child,e!==null))for(Hd(e,n,r,o),e=e.sibling;e!==null;)Hd(e,n,r,o),e=e.sibling}function Lc(e,n,r,o){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?r.insertBefore(c,n):r.appendChild(c),Nc(e,o),Re=!0;else if(c!==4&&(c===27&&(Nc(e,o),o=null,wr(e.type)&&(r=e.stateNode)),e=e.child,e!==null))for(Lc(e,n,r,o),e=e.sibling;e!==null;)Lc(e,n,r,o),e=e.sibling}function Av(e){var n=e.stateNode,r=e.memoizedProps;try{for(var o=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Nn(n,o,r),n[Wt]=e,n[Pt]=r}catch(d){Oe(e,e.return,d)}}var Oc=!1,vi=null;function Rv(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Oc=!0)}var ha=null;function Cv(){var e=ha;return ha=null,e}var $n=0;function fo(e,n,r,o,c){return $n=0,wv(e.child,n,r,o,c)}function wv(e,n,r,o,c){for(var d=!1;e!==null;){if(e.tag===5){var x=e.stateNode;if(o!==null){var b=Ep(x);o.push(b),b.view&&(d=!0)}else d||Ep(x).view&&(d=!0);Oc=!0,CS(x,$n===0?n:n+"_"+$n,r),$n++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||wv(e.child,n,r,o,c)&&(d=!0));e=e.sibling}return d}function da(e,n){for(;e!==null;)e.tag===5?wS(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||da(e.child,n)),e=e.sibling}function Pc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Pc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(a(544));var r=n.name;n=Ua(n.default,n.share),n!=="none"&&(fo(e,r,n,null,!1)||da(e.child,!1))}e=e.sibling}}function Gd(e,n){if(e.tag===30){var r=e.stateNode,o=e.memoizedProps,c=Da(o,r),d=Ua(o.default,r.paired?o.share:o.enter);d!=="none"?fo(e,c,d,null,!1)?(Pc(e),r.paired||n||yo(e,o.onEnter)):da(e.child,!1):Pc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Gd(e,n),e=e.sibling;else Pc(e)}function Vd(e){if(vi!==null&&vi.size!==0){var n=vi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var r=e.memoizedProps,o=r.name;if(o!=null&&o!=="auto"){var c=n.get(o);if(c!==void 0){var d=Ua(r.default,r.share);if(d!=="none"&&(fo(e,o,d,null,!1)?(d=e.stateNode,c.paired=d,d.paired=c,yo(e,r.onShare)):da(e.child,!1)),n.delete(o),n.size===0)break}}}Vd(e)}e=e.sibling}}}function Xd(e){if(e.tag===30){var n=e.memoizedProps,r=Da(n,e.stateNode),o=vi!==null?vi.get(r):void 0,c=Ua(n.default,o!==void 0?n.share:n.exit);c!=="none"&&(fo(e,r,c,null,!1)?o!==void 0?(c=e.stateNode,o.paired=c,c.paired=o,vi.delete(r),yo(e,n.onShare)):yo(e,n.onExit):da(e.child,!1)),vi!==null&&Vd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Xd(e),e=e.sibling;else vi!==null&&Vd(e)}function Dv(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=Da(n,e.stateNode);n=Ua(n.default,n.update),e.flags&=-5,n!=="none"&&fo(e,r,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Dv(e);e=e.sibling}}function kd(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,da(e.child,!1))}kd(e)}e=e.sibling}}function zc(e){if(e.tag===30)e.stateNode.paired=null,da(e.child,!1),kd(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)zc(e),e=e.sibling;else kd(e)}function Uv(e){for(e=e.child;e!==null;)e.tag===30?da(e.child,!1):(e.subtreeFlags&33554432)!==0&&Uv(e),e=e.sibling}function qd(e,n,r,o,c,d,x){for(var b=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(d!==null&&$n<d.length){var Z=d[$n],it=Ep(B);(Z.view||it.view)&&(b=!0);var dt;if(dt=(e.flags&4)===0)if(it.clip)dt=!0;else{dt=Z.rect;var q=it.rect;dt=dt.y!==q.y||dt.x!==q.x||dt.height!==q.height||dt.width!==q.width}dt&&(e.flags|=4),it.abs?it=!Z.abs:(Z=Z.rect,it=it.rect,it=Z.height!==it.height||Z.width!==it.width),it&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&CS(B,$n===0?r:r+"_"+$n,c),b&&(e.flags&4)!==0||(ha===null&&(ha=[]),ha.push(B,$n===0?o:o+"_"+$n,n.memoizedProps)),$n++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?e.flags|=n.flags&32:qd(e,n.child,r,o,c,d,x)&&(b=!0));n=n.sibling}return b}function Nv(e,n){for(e=e.child;e!==null;){if(e.tag===30){var r=e.memoizedProps,o=e.stateNode,c=Da(r,o),d=Ua(r.default,r.update),x;x=e.memoizedState,e.memoizedState=null,o=e;var b=e.child;$n=0,c=qd(o,b,c,c,d,x,!1),(e.flags&4)!==0&&c&&yo(e,r.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Nv(e);e=e.sibling}}var Tn=!1,De=!1,pa=!1,Yd=!1,Lv=typeof WeakSet=="function"?WeakSet:Set,bn=null,ma=!1,Yl=!1,Ic=!1,Wd=!1;function OT(e,n,r){if(e=e.containerInfo,vp=Do,e=Ig(e),Lh(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else t:{o=(o=e.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var d=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break t}var b=0,B=-1,Z=-1,it=0,dt=0,q=e,et=null;e:for(;;){for(var At;q!==o||d!==0&&q.nodeType!==3||(B=b+d),q!==x||c!==0&&q.nodeType!==3||(Z=b+c),q.nodeType===3&&(b+=q.nodeValue.length),(At=q.firstChild)!==null;)et=q,q=At;for(;;){if(q===e)break e;if(et===o&&++it===d&&(B=b),et===x&&++dt===c&&(Z=b),(At=q.nextSibling)!==null)break;q=et,et=q.parentNode}q=At}o=B===-1||Z===-1?null:{start:B,end:Z}}else o=null}o=o||{start:0,end:0}}else o=null;for(Sp={focusedElem:e,selectionRange:o},Do=!1,r=(r&335544064)===r,bn=n,n=r?9270:1024;bn!==null;){if(e=bn,r&&(o=e.deletions,o!==null))for(d=0;d<o.length;d++)r&&Xd(o[d]);if(e.alternate===null&&(e.flags&2)!==0)r&&Rv(e),Bc(r);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&r&&Xd(o),Bc(r);continue}else if(o!==null&&o.memoizedState!==null){r&&Rv(e),Bc(r);continue}}o=e.child,(e.subtreeFlags&n)!==0&&o!==null?(o.return=e,bn=o):(r&&Dv(e),Bc(r))}}vi=null}function Bc(e){for(;bn!==null;){var n=bn,r=e,o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&o!==null){r=void 0,c=o.memoizedProps,o=o.memoizedState;var d=n.stateNode;try{var x=_s(n.type,c);r=d.getSnapshotBeforeUpdate(x,o),d.__reactInternalSnapshotBeforeUpdate=r}catch(b){Oe(n,n.return,b)}}break;case 3:if((c&1024)!==0){if(o=n.stateNode.containerInfo,r=o.nodeType,r===9)Ap(o);else if(r===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Ap(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&o!==null&&(r=Da(o.memoizedProps,o.stateNode),c=n.memoizedProps,c=Ua(c.default,c.update),c!=="none"&&fo(o,r,c,o.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(a(163))}if(o=n.sibling,o!==null){o.return=n.return,bn=o;break}bn=n.return}}function Ov(e,n,r){var o=r.flags;switch(r.tag){case 0:case 11:case 15:_a(e,r),o&4&&kl(5,r);break;case 1:if(_a(e,r),o&4)if(e=r.stateNode,n===null)try{e.componentDidMount()}catch(x){Oe(r,r.return,x)}else{var c=_s(r.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){Oe(r,r.return,x)}}o&64&&Mv(r),o&512&&fa(r,r.return);break;case 3:if(_a(e,r),o&64&&(e=r.updateQueue,e!==null)){if(n=null,r.child!==null)switch(r.child.tag){case 27:case 5:n=r.child.stateNode;break;case 1:n=r.child.stateNode}try{f0(e,n)}catch(x){Oe(r,r.return,x)}}break;case 27:n===null&&o&4&&Av(r);case 26:case 5:_a(e,r),n===null&&o&4&&Id(r),o&512&&fa(r,r.return);break;case 12:_a(e,r);break;case 31:_a(e,r),o&4&&Bv(e,r);break;case 13:_a(e,r),o&4&&Fv(e,r),o&64&&(e=r.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(r=YT.bind(null,r),R1(e,r))));break;case 22:if(o=r.memoizedState!==null||Tn,!o){var d=n!==null&&n.memoizedState!==null||De;n=Tn,c=De,Tn=o,(De=d)&&!c?(o=2,(r.subtreeFlags&8772)!==0&&(o|=1),Qi(e,r,o)):_a(e,r),Tn=n,De=c}break;case 30:_a(e,r),o&512&&fa(r,r.return);break;case 7:o&512&&fa(r,r.return);default:_a(e,r)}}function Zd(e,n){for(e=e.child;e!==null;)Pv(e,n),e=e.sibling}function Pv(e,n){switch(e.tag){case 5:case 26:try{var r=e.stateNode;if(n){var o=r.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var c=e.stateNode,d=e.memoizedProps.style,x=d!=null&&d.hasOwnProperty("display")?d.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(B){Oe(e,e.return,B)}jd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Re=!0}catch(B){Oe(e,e.return,B)}break;case 18:try{var b=e.stateNode;n?RS(b,!0):RS(e.stateNode,!1)}catch(B){Oe(e,e.return,B)}break;case 22:case 23:e.memoizedState===null&&Zd(e,n);break;default:Zd(e,n)}}function jd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var r=e,o=n;switch(r.tag){case 4:Pv(r,o);break t;case 22:r.memoizedState===null&&jd(r,o);break t;default:jd(r,o)}}e=e.sibling}}function zv(e){var n=e.alternate;n!==null&&(e.alternate=null,zv(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Me(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ze=null,ti=!1;function ji(e,n,r){for(r=r.child;r!==null;)Iv(e,n,r),r=r.sibling}function Iv(e,n,r){if(Ye&&typeof Ye.onCommitFiberUnmount=="function")try{Ye.onCommitFiberUnmount(xe,r)}catch{}switch(r.tag){case 26:De||Un(r,n),ji(e,n,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&!De&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:De||Un(r,n),ql(r);var o=Ze,c=ti;wr(r.type)&&(Ze=r.stateNode,ti=!1),ji(e,n,r),GS(r.stateNode,r.type,r.memoizedProps),Ze=o,ti=c;break;case 5:De||Un(r,n),ql(r);case 6:if(r.tag===6&&ql(r),o=Ze,c=ti,Ze=null,ji(e,n,r),Ze=o,ti=c,Ze!==null)if(ti)try{(Ze.nodeType===9?Ze.body:Ze.nodeName==="HTML"?Ze.ownerDocument.body:Ze).removeChild(r.stateNode),Re=!0}catch(d){Oe(r,n,d)}else try{Ze.removeChild(r.stateNode),Re=!0}catch(d){Oe(r,n,d)}break;case 18:Ze!==null&&(ti?(e=Ze,AS(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,r.stateNode),Uo(e)):AS(Ze,r.stateNode));break;case 4:o=Ze,c=ti,Ze=r.stateNode.containerInfo,ti=!0,ji(e,n,r),Ze=o,ti=c;break;case 0:case 11:case 14:case 15:Mr(2,r,n),De||Mr(4,r,n),ji(e,n,r);break;case 1:De||(Un(r,n),o=r.stateNode,typeof o.componentWillUnmount=="function"&&Ev(r,n,o)),ji(e,n,r);break;case 21:ji(e,n,r);break;case 22:De=(o=De)||r.memoizedState!==null,ji(e,n,r),De=o;break;case 30:Un(r,n),ji(e,n,r);break;case 7:De||Un(r,n),ji(e,n,r);break;default:ji(e,n,r)}}function Bv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Uo(e)}catch(r){Oe(n,n.return,r)}}}function Fv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Uo(e)}catch(r){Oe(n,n.return,r)}}function PT(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Lv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Lv),n;default:throw Error(a(435,e.tag))}}function Fc(e,n){var r=PT(e);n.forEach(function(o){if(!r.has(o)){r.add(o);var c=WT.bind(null,e,o);o.then(c,c)}})}function Wn(e,n,r){var o=n.deletions;if(o!==null)for(var c=0;c<o.length;c++){var d=o[c],x=e,b=n,B=b;t:for(;B!==null;){switch(B.tag){case 27:if(wr(B.type)){Ze=B.stateNode,ti=!1;break t}break;case 5:Ze=B.stateNode,ti=!1;break t;case 3:case 4:Ze=B.stateNode.containerInfo,ti=!0;break t}B=B.return}if(Ze===null)throw Error(a(160));Iv(x,b,d),Ze=null,ti=!1,x=d.alternate,x!==null&&(x.return=null),d.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Hv(n,e,r),n=n.sibling}var Ki=null;function Hv(e,n,r){var o=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var d=0;d<o.length;d++){var x=o[d];x.ref.impl=x.nextImpl}Wn(n,e,r),Zn(e),c&4&&(Mr(3,e,e.return),kl(3,e),Mr(5,e,e.return));break;case 1:Wn(n,e,r),Zn(e),c&512&&(De||o===null||Un(o,o.return)),c&64&&Tn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(r=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=r===null?n:r.concat(n))));break;case 26:if(d=Ki,Wn(n,e,r),Zn(e),c&512&&(De||o===null||Un(o,o.return)),c&4)if(c=o!==null?o.memoizedState:null,r=e.memoizedState,o===null)if(r===null)if(e.stateNode===null)if(Tn)e.stateNode=ES(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,r=e.memoizedProps,c=d.ownerDocument||d;e:switch(n){case"title":o=c.getElementsByTagName("title")[0],(!o||o[Xt]||o[Wt]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=c.createElement(n),c.head.insertBefore(o,c.querySelector("head > title"))),Nn(o,n,r),o[Wt]=e,re(o),n=o;break t;case"link":if(d=WS("link","href",c).get(n+(r.href||""))){for(x=0;x<d.length;x++)if(o=d[x],o.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&o.getAttribute("rel")===(r.rel==null?null:r.rel)&&o.getAttribute("title")===(r.title==null?null:r.title)&&o.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){d.splice(x,1);break e}}o=c.createElement(n),Nn(o,n,r),c.head.appendChild(o);break;case"meta":if(d=WS("meta","content",c).get(n+(r.content||""))){for(x=0;x<d.length;x++)if(o=d[x],o.getAttribute("content")===(r.content==null?null:""+r.content)&&o.getAttribute("name")===(r.name==null?null:r.name)&&o.getAttribute("property")===(r.property==null?null:r.property)&&o.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&o.getAttribute("charset")===(r.charSet==null?null:r.charSet)){d.splice(x,1);break e}}o=c.createElement(n),Nn(o,n,r),c.head.appendChild(o);break;default:throw Error(a(468,n))}o[Wt]=e,re(o),n=o}e.stateNode=n}else Tn||Lp(d,e.type,e.stateNode);else e.stateNode=YS(d,r,e.memoizedProps);else c!==r?(c===null?(n=o.stateNode,n===null||De||n.parentNode.removeChild(n)):c.count--,r===null?Tn||Lp(d,e.type,e.stateNode):YS(d,r,e.memoizedProps)):r===null&&e.stateNode!==null&&Bd(e,e.memoizedProps,o.memoizedProps);break;case 27:Wn(n,e,r),Zn(e),c&512&&(De||o===null||Un(o,o.return)),o!==null&&c&4&&Bd(e,e.memoizedProps,o.memoizedProps);break;case 5:if(d=pa,pa=!1,Wn(n,e,r),pa=d,Zn(e),c&512&&(De||o===null||Un(o,o.return)),e.flags&32){n=e.stateNode;try{Ws(n,""),Re=!0}catch(it){Oe(e,e.return,it)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,Bd(e,n,o!==null?o.memoizedProps:n)),c&1024&&(Yd=!0);break;case 6:if(Wn(n,e,r),Zn(e),c&4){if(e.stateNode===null)throw Error(a(162));n=e.memoizedProps,r=e.stateNode;try{r.nodeValue=n,Re=!0}catch(it){Oe(e,e.return,it)}}break;case 3:if(Re=!1,tf=null,d=Ki,Ki=eu(n.containerInfo),Wn(n,e,r),Ki=d,Zn(e),c&4&&o!==null&&o.memoizedState.isDehydrated)try{Uo(n.containerInfo)}catch(it){Oe(e,e.return,it)}Yd&&(Yd=!1,Gv(e)),Re=!1;break;case 4:c=pa,pa=Tn,o=og(),d=Ki,Ki=eu(e.stateNode.containerInfo),Wn(n,e,r),Zn(e),Ki=d,Re&&Yl&&(Ic=!0),Re=o,pa=c;break;case 12:Wn(n,e,r),Zn(e);break;case 31:Wn(n,e,r),Zn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Fc(e,n)));break;case 13:Wn(n,e,r),Zn(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Vc=X()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Fc(e,n)));break;case 22:d=e.memoizedState!==null,x=o!==null&&o.memoizedState!==null;var b=Tn,B=De,Z=pa;Tn=b||d,pa=Z||d,De=B||x,Wn(n,e,r),De=B,pa=Z,Tn=b,Zn(e),c&8192&&(n=e.stateNode,n._visibility=d?n._visibility&-2:n._visibility|1,!d||o===null||x||Tn||De||(n=x||De,r=Tn,o=De,Tn=d||Tn,De=n,Er(e,2),Tn=r,De=o),!d&&pa||Zd(e,d)),c&4&&(n=e.updateQueue,n!==null&&(r=n.retryQueue,r!==null&&(n.retryQueue=null,Fc(e,r))));break;case 19:Wn(n,e,r),Zn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Fc(e,n)));break;case 30:c&512&&(De||o===null||Un(o,o.return)),c=og(),d=Yl,x=(r&335544064)===r,b=e.memoizedProps,Yl=x&&Ua(b.default,b.update)!=="none",Wn(n,e,r),Zn(e),x&&o!==null&&Re&&(e.flags|=4),Yl=d,Re=c;break;case 21:break;case 7:c&512&&(De||o===null||Un(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:Wn(n,e,r),Zn(e)}}function Zn(e){var n=e.flags;if(n&2){try{for(var r,o=e.return;o!==null;){if(bv(o)){r=o;break}o=o.return}o=null;for(var c=e.return;c!==null;){if(zd(c)){var d=c.stateNode;o===null?o=[d]:o.push(d)}if(Pd(c))break;c=c.return}var x=o;if(r==null)throw Error(a(160));switch(r.tag){case 27:var b=r.stateNode,B=Fd(e);Lc(e,B,b,x);break;case 5:var Z=r.stateNode;r.flags&32&&(Ws(Z,""),r.flags&=-33);var it=Fd(e);Lc(e,it,Z,x);break;case 3:case 4:var dt=r.stateNode.containerInfo,q=Fd(e);Hd(e,q,dt,x);break;default:throw Error(a(161))}}catch(et){Oe(e,e.return,et)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Gv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Gv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Do=!0,n.reset(),Do=!1),e=e.sibling}}function ho(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Vv(n,e),n=n.sibling;else Nv(n)}function Vv(e,n){var r=e.alternate;if(r===null)Gd(e,!1);else switch(e.tag){case 3:if(Wd=ma=!1,Cv(),ho(n,e),!ma&&!Ic){if(e=ha,e!==null)for(var o=0;o<e.length;o+=3){r=e[o];var c=e[o+1];wS(r,e[o+2]),r=r.ownerDocument.documentElement,r!==null&&r.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Wd=!0}ha=null;break;case 5:ho(n,e);break;case 4:o=ma,ma=!1,ho(n,e),ma&&(Ic=!0),ma=o;break;case 22:e.memoizedState===null&&(r.memoizedState!==null?Gd(e,!1):ho(n,e));break;case 30:o=ma,c=Cv(),ma=!1,ho(n,e),ma&&(e.flags|=4);var d=e.memoizedProps,x=e.stateNode;n=Da(d,x),x=Da(r.memoizedProps,x);var b=Ua(d.default,d.update);b==="none"?n=!1:(d=r.memoizedState,r.memoizedState=null,r=e.child,$n=0,n=qd(e,r,n,x,b,d,!0),$n!==(d===null?0:d.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(yo(e,e.memoizedProps.onUpdate),ha=c):c!==null&&(c.push.apply(c,ha),ha=c),ma=(e.flags&32)!==0?!0:o;break;default:ho(n,e)}}function _a(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Ov(e,n.alternate,n),n=n.sibling}function Er(e,n){for(e=e.child;e!==null;){var r=e,o=n;switch(r.tag){case 0:case 11:case 14:case 15:Mr(4,r,r.return),Er(r,o);break;case 1:Un(r,r.return);var c=r.stateNode;typeof c.componentWillUnmount=="function"&&Ev(r,r.return,c),Er(r,o);break;case 27:(o&2)!==0&&GS(r.stateNode,r.type,r.memoizedProps);case 5:Un(r,r.return),r.tag!==5&&r.tag!==27||ql(r),Er(r,o);break;case 6:ql(r);break;case 26:Un(r,r.return),c=r.stateNode,r.memoizedState!==null||c===null||De||c.parentNode.removeChild(c),Er(r,o);break;case 22:r.memoizedState===null&&Er(r,o);break;case 30:Un(r,r.return),Er(r,o);break;case 7:Un(r,r.return);default:Er(r,o)}e=e.sibling}}function Qi(e,n,r){for(r=(n.subtreeFlags&8772)!==0?r:r&-2,n=n.child;n!==null;){var o=n.alternate,c=e,d=n,x=d.flags,b=(r&1)!==0;switch(d.tag){case 0:case 11:case 15:Qi(c,d,r),kl(4,d);break;case 1:if(Qi(c,d,r),o=d,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(it){Oe(o,o.return,it)}if(o=d,c=o.updateQueue,c!==null){var B=o.stateNode;try{var Z=c.shared.hiddenCallbacks;if(Z!==null)for(c.shared.hiddenCallbacks=null,c=0;c<Z.length;c++)c0(Z[c],B)}catch(it){Oe(o,o.return,it)}}b&&x&64&&Mv(d),fa(d,d.return);break;case 27:(r&2)!==0&&Av(d);case 5:d.tag!==5&&d.tag!==27||Tv(d),Qi(c,d,r),b&&o===null&&x&4&&Id(d),fa(d,d.return);break;case 6:Tv(d);break;case 26:B=d.stateNode,d.memoizedState!==null||B===null||Tn||Lp(eu(B.ownerDocument),d.type,B),Qi(c,d,r),b&&o===null&&x&4&&Id(d),fa(d,d.return);break;case 12:Qi(c,d,r);break;case 31:Qi(c,d,r),b&&x&4&&Bv(c,d);break;case 13:Qi(c,d,r),b&&x&4&&Fv(c,d);break;case 22:d.memoizedState===null&&Qi(c,d,r),fa(d,d.return);break;case 30:Qi(c,d,r),fa(d,d.return);break;case 7:fa(d,d.return);default:Qi(c,d,r)}n=n.sibling}}function Kd(e,n){var r=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==r&&(e!=null&&e.refCount++,r!=null&&Ul(r))}function Qd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Ul(e))}function Fi(e,n,r,o){var c=(r&335544064)===r;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Xv(e,n,r,o),n=n.sibling;else c&&Uv(n)}function Xv(e,n,r,o){var c=(r&335544064)===r;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&zc(n);var d=n.flags;switch(n.tag){case 0:case 11:case 15:Fi(e,n,r,o),d&2048&&kl(9,n);break;case 1:Fi(e,n,r,o);break;case 3:Fi(e,n,r,o),c&&Wd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),d&2048&&(d=null,n.alternate!==null&&(d=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==d&&(n.refCount++,d!=null&&Ul(d)));break;case 12:if(d&2048){Fi(e,n,r,o),d=n.stateNode;try{var x=n.memoizedProps,b=x.id,B=x.onPostCommit;typeof B=="function"&&B(b,n.alternate===null?"mount":"update",d.passiveEffectDuration,-0)}catch(Z){Oe(n,n.return,Z)}}else Fi(e,n,r,o);break;case 31:Fi(e,n,r,o);break;case 13:Fi(e,n,r,o);break;case 23:break;case 22:x=n.stateNode,b=n.alternate,n.memoizedState!==null?(c&&b!==null&&b.memoizedState===null&&zc(b),x._visibility&2?Fi(e,n,r,o):Wl(e,n)):(c&&b!==null&&b.memoizedState!==null&&zc(n),x._visibility&2?Fi(e,n,r,o):(x._visibility|=2,po(e,n,r,o,(n.subtreeFlags&10256)!==0||!1))),d&2048&&Kd(b,n);break;case 24:Fi(e,n,r,o),d&2048&&Qd(n.alternate,n);break;case 30:c&&(d=n.alternate,d!==null&&(da(d.child,!0),da(n.child,!0))),Fi(e,n,r,o);break;default:Fi(e,n,r,o)}}function po(e,n,r,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=e,x=n,b=r,B=o,Z=x.flags;switch(x.tag){case 0:case 11:case 15:po(d,x,b,B,c),kl(8,x);break;case 23:break;case 22:var it=x.stateNode;x.memoizedState!==null?it._visibility&2?po(d,x,b,B,c):Wl(d,x):(it._visibility|=2,po(d,x,b,B,c)),c&&Z&2048&&Kd(x.alternate,x);break;case 24:po(d,x,b,B,c),c&&Z&2048&&Qd(x.alternate,x);break;default:po(d,x,b,B,c)}n=n.sibling}}function Wl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var r=e,o=n,c=o.flags;switch(o.tag){case 22:Wl(r,o),c&2048&&Kd(o.alternate,o);break;case 24:Wl(r,o),c&2048&&Qd(o.alternate,o);break;default:Wl(r,o)}n=n.sibling}}var gs=8192;function vs(e,n,r){if(e.subtreeFlags&gs)for(e=e.child;e!==null;)kv(e,n,r),e=e.sibling}function kv(e,n,r){switch(e.tag){case 26:vs(e,n,r),e.flags&gs&&(e.memoizedState!==null?G1(r,Ki,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&QS(r,e)));break;case 5:vs(e,n,r),e.flags&gs&&(e=e.stateNode,(n&335544128)===n&&QS(r,e));break;case 3:case 4:var o=Ki;Ki=eu(e.stateNode.containerInfo),vs(e,n,r),Ki=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=gs,gs=16777216,vs(e,n,r),gs=o):vs(e,n,r));break;case 30:if((e.flags&gs)!==0&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var c=e.stateNode;c.paired=null,vi===null&&(vi=new Map),vi.set(o,c)}vs(e,n,r);break;default:vs(e,n,r)}}function qv(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Zl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];bn=o,Wv(o,e)}qv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Yv(e),e=e.sibling}function Yv(e){switch(e.tag){case 0:case 11:case 15:Zl(e),e.flags&2048&&Mr(9,e,e.return);break;case 3:Zl(e);break;case 12:Zl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Hc(e)):Zl(e);break;default:Zl(e)}}function Hc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];bn=o,Wv(o,e)}qv(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Mr(8,n,n.return),Hc(n);break;case 22:r=n.stateNode,r._visibility&2&&(r._visibility&=-3,Hc(n));break;default:Hc(n)}e=e.sibling}}function Wv(e,n){for(;bn!==null;){var r=bn;switch(r.tag){case 0:case 11:case 15:Mr(8,r,n);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var o=r.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Ul(r.memoizedState.cache)}if(o=r.child,o!==null)o.return=r,bn=o;else t:for(r=e;bn!==null;){o=bn;var c=o.sibling,d=o.return;if(zv(o),o===r){bn=null;break t}if(c!==null){c.return=d,bn=c;break t}bn=d}}}var zT={getCacheForType:function(e){var n=Cn(ln),r=n.data.get(e);return r===void 0&&(r=e(),n.data.set(e,r)),r},cacheSignal:function(){return Cn(ln).controller.signal}},IT=typeof WeakMap=="function"?WeakMap:Map,we=0,Ve=null,_e=null,Se=0,Le=0,Si=null,Tr=!1,mo=!1,Jd=!1,Ha=0,en=0,br=0,Ss=0,Gc=0,yi=0,_o=0,jl=null,ei=null,$d=!1,Vc=0,Zv=0,Xc=1/0,kc=null,Ar=null,Ke=0,Ji=null,ys=null,ga=0,tp=0,ep=null,jv=null,go=null,vo=null,So=null,Kl=0,qc=null;function xi(){return(we&2)!==0&&Se!==0?Se&-Se:Et.T!==null?fp():kt()}function Kv(){if(yi===0)if((Se&536870912)===0||he){var e=es;es<<=1,(es&3932160)===0&&(es=262144),yi=e}else yi=536870912;return e=wn.current,e!==null&&(e.flags|=32),yi}function yo(e,n){if(n!=null){var r=e.stateNode,o=r.ref;o===null&&(o=r.ref=DS(Da(e.memoizedProps,r))),vo===null&&(vo=[]),vo.push(n.bind(null,o))}}function ni(e,n,r){(e===Ve&&(Le===2||Le===9)||e.cancelPendingCommit!==null)&&(xo(e,0),Rr(e,Se,yi,!1)),D(e,r),((we&2)===0||e!==Ve)&&(e===Ve&&((we&2)===0&&(Ss|=r),en===4&&Rr(e,Se,yi,!1)),va(e))}function Qv(e,n,r){if((we&6)!==0)throw Error(a(327));var o=!r&&(n&127)===0&&(n&e.expiredLanes)===0||or(e,n),c=o?HT(e,n):ip(e,n,!0),d=o;do{if(c===0){mo&&!o&&Rr(e,n,0,!1);break}else{if(r=e.current.alternate,d&&!BT(r)){c=ip(e,n,!1),d=!1;continue}if(c===2){if(d=n,e.errorRecoveryDisabledLanes&d)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var b=e;c=jl;var B=b.current.memoizedState.isDehydrated;if(B&&(xo(b,x).flags|=256),x=ip(b,x,!1),x!==2&&x!==6){if(Jd&&!B){b.errorRecoveryDisabledLanes|=d,Ss|=d,c=4;break t}d=ei,ei=c,d!==null&&(ei===null?ei=d:ei.push.apply(ei,d))}c=x}if(d=!1,c!==2)continue}}if(c===1){xo(e,0),Rr(e,n,0,!0);break}t:{switch(o=e,d=c,d){case 0:case 1:throw Error(a(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Rr(o,n,yi,!Tr);break t;case 2:ei=null;break;case 3:case 5:break;default:throw Error(a(329))}if((n&62914560)===n&&(c=Vc+300-X(),10<c)){if(Rr(o,n,yi,!Tr),Ra(o,0,!0)!==0)break t;ga=n,o.timeoutHandle=Mp(Jv.bind(null,o,r,ei,kc,$d,n,yi,Ss,_o,Tr,d,"Throttled",-0,0),c);break t}Jv(o,r,ei,kc,$d,n,yi,Ss,_o,Tr,d,null,-0,0)}}break}while(!0);va(e)}function Jv(e,n,r,o,c,d,x,b,B,Z,it,dt,q,et){e.timeoutHandle=-1;var At=n.subtreeFlags,Vt=(d&335544064)===d;if(dt=null,(Vt||At&8192||(At&16785408)===16785408)&&(dt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:la},vi=null,kv(n,d,dt),Vt&&(At=dt,Vt=e.containerInfo,Vt=(Vt.nodeType===9?Vt:Vt.ownerDocument).__reactViewTransition,Vt!=null&&(At.count++,At.waitingForViewTransition=!0,At=au.bind(At),Vt.finished.then(At,At))),At=(d&62914560)===d?Vc-X():(d&4194048)===d?Zv-X():0,At=V1(dt,At),At!==null)){ga=d,e.cancelPendingCommit=At(sS.bind(null,e,n,d,r,o,c,x,b,B,Z,it,dt,null,q,et)),Rr(e,d,x,!Z);return}sS(e,n,d,r,o,c,x,b,B,Z,it,dt)}function BT(e){for(var n=e;;){var r=n.tag;if((r===0||r===11||r===15)&&n.flags&16384&&(r=n.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var o=0;o<r.length;o++){var c=r[o],d=c.getSnapshot;c=c.value;try{if(!_i(d(),c))return!1}catch{return!1}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Rr(e,n,r,o){n=vl(e,n),n&=~Gc,n&=~Ss,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var c=n;0<c;){var d=31-Pn(c),x=1<<d;o[d]=-1,c&=~x}r!==0&&st(e,r,n)}function Yc(){return(we&6)===0?(Ql(0),!1):!0}function np(){if(_e!==null){if(Le===0)var e=_e.return;else e=_e,Oa=os=null,cd(e),so=null,Ol=0,e=_e;for(;e!==null;)xv(e.alternate,e),e=e.return;_e=null}}function xo(e,n){var r=e.timeoutHandle;return r!==-1&&(e.timeoutHandle=-1,l1(r)),r=e.cancelPendingCommit,r!==null&&(e.cancelPendingCommit=null,r()),ga=0,np(),Ve=e,_e=r=Na(e.current,null),Se=n,Le=0,Si=null,Tr=!1,mo=or(e,n),Jd=!1,_o=yi=Gc=Ss=br=en=0,ei=jl=null,$d=!1,Ha=vl(e,n),tc(),r}function $v(e,n){oe=null,Et.H=bc,n===ro||n===fc?(n=s0(),Le=3):n===Qh?(n=s0(),Le=4):Le=n===bd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Si=n,_e===null&&(en=1,Ac(e,Pi(n,e.current)))}function tS(){var e=wn.current;return e===null?!0:(Se&4194048)===Se?Bn===null:(Se&62914560)===Se||(Se&536870912)!==0?e===Bn:!1}function eS(){var e=Et.H;return Et.H=bc,e===null?bc:e}function nS(){var e=Et.A;return Et.A=zT,e}function Wc(){en=4,Tr||(Se&4194048)!==Se&&wn.current!==null||(mo=!0),(br&134217727)===0&&(Ss&134217727)===0||Ve===null||Rr(Ve,Se,yi,!1)}function ip(e,n,r){var o=we;we|=2;var c=eS(),d=nS();(Ve!==e||Se!==n)&&(kc=null,xo(e,n)),n=!1;var x=en;t:do try{if(Le!==0&&_e!==null){var b=_e,B=Si;switch(Le){case 8:np(),x=6;break t;case 3:case 2:case 9:case 6:wn.current===null&&(n=!0);var Z=Le;if(Le=0,Si=null,Mo(e,b,B,Z),r&&mo){x=0;break t}break;default:Z=Le,Le=0,Si=null,Mo(e,b,B,Z)}}FT(),x=en;break}catch(it){$v(e,it)}while(!0);return n&&e.shellSuspendCounter++,Oa=os=null,we=o,Et.H=c,Et.A=d,_e===null&&(Ve=null,Se=0,tc()),x}function FT(){for(;_e!==null;)iS(_e)}function HT(e,n){var r=we;we|=2;var o=eS(),c=nS();Ve!==e||Se!==n?(kc=null,Xc=X()+500,xo(e,n)):mo=or(e,n);t:do try{if(Le!==0&&_e!==null){n=_e;var d=Si;e:switch(Le){case 1:Le=0,Si=null,Mo(e,n,d,1);break;case 2:case 9:if(a0(d)){Le=0,Si=null,aS(n);break}n=function(){Le!==2&&Le!==9||Ve!==e||(Le=7),va(e)},d.then(n,n);break t;case 3:Le=7;break t;case 4:Le=5;break t;case 7:a0(d)?(Le=0,Si=null,aS(n)):(Le=0,Si=null,Mo(e,n,d,7));break;case 5:var x=null;switch(_e.tag){case 26:x=_e.memoizedState;case 5:case 27:var b=_e;if(x?jS(x):b.stateNode.complete){Le=0,Si=null;var B=b.sibling;if(B!==null)_e=B;else{var Z=b.return;Z!==null?(_e=Z,Zc(Z)):_e=null}break e}}Le=0,Si=null,Mo(e,n,d,5);break;case 6:Le=0,Si=null,Mo(e,n,d,6);break;case 8:np(),en=6;break t;default:throw Error(a(462))}}GT();break}catch(it){$v(e,it)}while(!0);return Oa=os=null,Et.H=o,Et.A=c,we=r,_e!==null?0:(Ve=null,Se=0,tc(),en)}function GT(){for(;_e!==null&&!se();)iS(_e)}function iS(e){var n=Sv(e.alternate,e,Ha);e.memoizedProps=e.pendingProps,n===null?Zc(e):_e=n}function aS(e){var n=e,r=n.alternate;switch(n.tag){case 15:case 0:n=hv(r,n,n.pendingProps,n.type,void 0,Se);break;case 11:n=hv(r,n,n.pendingProps,n.type.render,n.ref,Se);break;case 5:cd(n);var o=n;o===En&&(he?(sc(o),o.tag===5&&o.stateNode!=null&&(ke=o.stateNode)):(sc(o),he=!0));default:xv(r,n),n=_e=Wg(n,Ha),n=Sv(r,n,Ha)}e.memoizedProps=e.pendingProps,n===null?Zc(e):_e=n}function Mo(e,n,r,o){Oa=os=null,cd(n),so=null,Ol=0;var c=n.return;try{if(CT(e,c,n,r,Se)){en=1,Ac(e,Pi(r,e.current)),_e=null;return}}catch(d){if(c!==null)throw _e=c,d;en=1,Ac(e,Pi(r,e.current)),_e=null;return}n.flags&32768?(he||o===1?e=!0:mo||(Se&536870912)!==0?e=!1:(Tr=e=!0,(o===2||o===9||o===3||o===6)&&(o=wn.current,o!==null&&o.tag===13&&(o.flags|=16384))),rS(n,e)):Zc(n)}function Zc(e){var n=e;do{if((n.flags&32768)!==0){rS(n,Tr);return}e=n.return;var r=NT(n.alternate,n,Ha);if(r!==null){_e=r;return}if(n=n.sibling,n!==null){_e=n;return}_e=n=e}while(n!==null);en===0&&(en=5)}function rS(e,n){do{var r=LT(e.alternate,e);if(r!==null){r.flags&=32767,_e=r;return}if(r=e.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!n&&(e=e.sibling,e!==null)){_e=e;return}_e=e=r}while(e!==null);en=6,_e=null}function sS(e,n,r,o,c,d,x,b,B,Z,it,dt){e.cancelPendingCommit=null;do jc();while(Ke!==0);if((we&6)!==0)throw Error(a(327));if(n!==null){if(n===e.current)throw Error(a(177));e===Ve&&(_e=Ve=null,Se=0),ys=n,Ji=e,ga=r,ep=c,jv=o,VT(e,n,r,x,b,B,dt)}}function VT(e,n,r,o,c,d,x){var b=n.lanes|n.childLanes;if(tp=b,b|=Bh,K(e,r,b,o,c,d),vo=null,(r&335544064)===r?(So=_T(e),o=10262):(So=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(e.callbackNode=null,e.callbackPriority=0,ZT(Nt,function(){return op(),null})):(e.callbackNode=null,e.callbackPriority=0),Oc=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=Et.T,Et.T=null,c=bt.p,bt.p=2,d=we,we|=4;try{OT(e,n,r)}finally{we=d,bt.p=c,Et.T=o}}Ke=1,Oc?go=p1(x,e.containerInfo,So,ap,rp,kT,sp,op,XT):(ap(),rp(),sp())}function XT(e){if(Ke!==0){var n=Ji.onRecoverableError;n(e,{componentStack:null})}}function kT(){Ke===3&&(Ke=0,Vv(ys,Ji),Ke=4)}function ap(){if(Ke===1){Ke=0;var e=Ji,n=ys,r=ga,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=Et.T,Et.T=null;var c=bt.p;bt.p=2;var d=we;we|=4;try{Yl=Ic=!1,Hv(n,e,r),r=Sp;var x=Ig(e.containerInfo),b=r.focusedElem,B=r.selectionRange;if(x!==b&&b&&b.ownerDocument&&zg(b.ownerDocument.documentElement,b)){if(B!==null&&Lh(b)){var Z=B.start,it=B.end;if(it===void 0&&(it=Z),"selectionStart"in b)b.selectionStart=Z,b.selectionEnd=Math.min(it,b.value.length);else{var dt=b.ownerDocument||document,q=dt&&dt.defaultView||window;if(q.getSelection){var et=q.getSelection(),At=b.textContent.length,Vt=Math.min(B.start,At),le=B.end===void 0?Vt:Math.min(B.end,At);!et.extend&&Vt>le&&(x=le,le=Vt,Vt=x);var W=Pg(b,Vt),G=Pg(b,le);if(W&&G&&(et.rangeCount!==1||et.anchorNode!==W.node||et.anchorOffset!==W.offset||et.focusNode!==G.node||et.focusOffset!==G.offset)){var $=dt.createRange();$.setStart(W.node,W.offset),et.removeAllRanges(),Vt>le?(et.addRange($),et.extend(G.node,G.offset)):($.setEnd(G.node,G.offset),et.addRange($))}}}}for(dt=[],et=b;et=et.parentNode;)et.nodeType===1&&dt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<dt.length;b++){var ht=dt[b];ht.element.scrollLeft=ht.left,ht.element.scrollTop=ht.top}}Do=!!vp,Sp=vp=null}finally{we=d,bt.p=c,Et.T=o}}e.current=n,Ke=2}}function rp(){if(Ke===2){Ke=0;var e=Ji,n=ys,r=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||r){r=Et.T,Et.T=null;var o=bt.p;bt.p=2;var c=we;we|=4;try{Ov(e,n.alternate,n)}finally{we=c,bt.p=o,Et.T=r}}Ke=3}}function sp(){if(Ke===4||Ke===3){Ke=0;var e=go;go=null,ze();var n=Ji,r=ys,o=ga,c=jv,d=(o&335544064)===o?10262:10256;if((r.subtreeFlags&d)!==0||(r.flags&d)!==0?Ke=5:(Ke=0,ys=Ji=null,oS(n,n.pendingLanes)),d=n.pendingLanes,d===0&&(Ar=null),Lt(o),r=r.stateNode,Ye&&typeof Ye.onCommitFiberRoot=="function")try{Ye.onCommitFiberRoot(xe,r,void 0,(r.current.flags&128)===128)}catch{}if(c!==null){r=Et.T,d=bt.p,bt.p=2,Et.T=null;try{for(var x=n.onRecoverableError,b=0;b<c.length;b++){var B=c[b];x(B.value,{componentStack:B.stack})}}finally{Et.T=r,bt.p=d}}if(c=vo,x=So,So=null,c!==null&&(vo=null,x===null&&(x=[]),e!==null))for(B=0;B<c.length;B++)r=(0,c[B])(x),r!==void 0&&e.finished.finally(r);(ga&3)!==0&&jc(),va(n),d=n.pendingLanes,(o&261930)!==0&&(d&42)!==0?n===qc?Kl++:(Kl=0,qc=n):(Kl=0,qc=null),Ql(0)}}function oS(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Ul(n)))}function jc(){return go!==null&&(go.skipTransition(),go=null),ap(),rp(),sp(),op()}function op(){if(Ke!==5)return!1;var e=Ji,n=tp;tp=0;var r=Lt(ga),o=Et.T,c=bt.p;try{bt.p=32>r?32:r,Et.T=null,r=ep,ep=null;var d=Ji,x=ga;if(Ke=0,ys=Ji=null,ga=0,(we&6)!==0)throw Error(a(331));var b=we;if(we|=4,Yv(d.current),Xv(d,d.current,x,r),we=b,Ql(0,!1),Ye&&typeof Ye.onPostCommitFiberRoot=="function")try{Ye.onPostCommitFiberRoot(xe,d)}catch{}return!0}finally{bt.p=c,Et.T=o,oS(e,n)}}function lS(e,n,r){n=Pi(r,n),n=Td(e.stateNode,n,2),e=vr(e,n,2),e!==null&&(D(e,2),va(e))}function Oe(e,n,r){if(e.tag===3)lS(e,e,r);else for(;n!==null;){if(n.tag===3){lS(n,e,r);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Ar===null||!Ar.has(o))){e=Pi(r,e),r=av(2),o=vr(n,r,2),o!==null&&(rv(r,o,n,e),D(o,2),va(o));break}}n=n.return}}function lp(e,n,r){var o=e.pingCache;if(o===null){o=e.pingCache=new IT;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(r)||(Jd=!0,c.add(r),e=qT.bind(null,e,n,r),n.then(e,e))}function qT(e,n,r){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&r,e.warmLanes&=~r,Ve===e&&(Se&r)===r&&((en===4||en===3&&(Se&62914560)===Se&&300>X()-Vc)&&(we&2)===0?xo(e,0):Gc|=r,_o===Se&&(_o=0)),va(e)}function uS(e,n){n===0&&(n=Vu()),e=as(e,n),e!==null&&(D(e,n),va(e))}function YT(e){var n=e.memoizedState,r=0;n!==null&&(r=n.retryLane),uS(e,r)}function WT(e,n){var r=0;switch(e.tag){case 31:case 13:var o=e.stateNode,c=e.memoizedState;c!==null&&(r=c.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(a(314))}o!==null&&o.delete(n),uS(e,r)}function ZT(e,n){return Ht(e,n)}var Eo=null,To=null,up=!1,Kc=!1,cp=!1,Cr=0;function va(e){e!==To&&e.next===null&&(To===null?Eo=To=e:To=To.next=e),Kc=!0,up||(up=!0,KT())}function Ql(e,n){if(!cp&&Kc){cp=!0;do for(var r=!1,o=Eo;o!==null;){if(e!==0){var c=o.pendingLanes;if(c===0)var d=0;else{var x=o.suspendedLanes,b=o.pingedLanes;d=(1<<31-Pn(42|e)+1)-1,d&=c&~(x&~b),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(r=!0,dS(o,d))}else d=Se,d=Ra(o,o===Ve?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||or(o,d)||(r=!0,dS(o,d));o=o.next}while(r);cp=!1}}function jT(){cS()}function cS(){Kc=up=!1;var e=0;Cr!==0&&o1()&&(e=Cr);for(var n=X(),r=null,o=Eo;o!==null;){var c=o.next,d=fS(o,n);d===0?(o.next=null,r===null?Eo=c:r.next=c,c===null&&(To=r)):(r=o,(e!==0||(d&3)!==0)&&(Kc=!0)),o=c}Ke!==0&&Ke!==5||Ql(e),Cr!==0&&(Cr=0)}function fS(e,n){for(var r=e.suspendedLanes,o=e.pingedLanes,c=e.expirationTimes,d=e.pendingLanes&-62914561;0<d;){var x=31-Pn(d),b=1<<x,B=c[x];B===-1?((b&r)===0||(b&o)!==0)&&(c[x]=mh(b,n)):B<=n&&(e.expiredLanes|=b),d&=~b}if(n=Ve,r=Se,r=Ra(e,e===n?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,r===0||e===n&&(Le===2||Le===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&pe(o),e.callbackNode=null,e.callbackPriority=0;if((r&3)===0||or(e,r)){if(n=r&-r,n===e.callbackPriority)return n;switch(o!==null&&pe(o),Lt(r)){case 2:case 8:r=gt;break;case 32:r=Nt;break;case 268435456:r=ae;break;default:r=Nt}return o=hS.bind(null,e),r=Ht(r,o),e.callbackPriority=n,e.callbackNode=r,n}return o!==null&&o!==null&&pe(o),e.callbackPriority=2,e.callbackNode=null,2}function hS(e,n){if(Ke!==0&&Ke!==5)return e.callbackNode=null,e.callbackPriority=0,null;var r=e.callbackNode;if(jc()&&e.callbackNode!==r)return null;var o=Se;return o=Ra(e,e===Ve?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(Qv(e,o,n),fS(e,X()),e.callbackNode!=null&&e.callbackNode===r?hS.bind(null,e):null)}function dS(e,n){if(jc())return null;Qv(e,n,!0)}function KT(){u1(function(){(we&6)!==0?Ht(ct,jT):cS()})}function fp(){if(Cr===0){var e=cs;e===0&&(e=ts,ts<<=1,(ts&261888)===0&&(ts=256)),Cr=e}return Cr}function pS(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Yu(e)}function QT(e,n,r,o,c){if(n==="submit"&&r&&r.stateNode===c){var d=pS((c[Pt]||null).action),x=o.submitter;x&&(n=(n=x[Pt]||null)?pS(n.formAction):x.getAttribute("formAction"),n!==null&&(d=n,x=null));var b=new Ku("action","action",null,o,c);e.push({event:b,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Cr!==0){var B=new FormData(c,x);Sd(r,{pending:!0,data:B,method:c.method,action:d},null,B)}}else typeof d=="function"&&(b.preventDefault(),B=new FormData(c,x),Sd(r,{pending:!0,data:B,method:c.method,action:d},d,B))},currentTarget:c}]})}}for(var hp=0;hp<Ih.length;hp++){var dp=Ih[hp],JT=dp.toLowerCase(),$T=dp[0].toUpperCase()+dp.slice(1);Zi(JT,"on"+$T)}Zi(Hg,"onAnimationEnd"),Zi(Gg,"onAnimationIteration"),Zi(Vg,"onAnimationStart"),Zi("dblclick","onDoubleClick"),Zi("focusin","onFocus"),Zi("focusout","onBlur"),Zi(lT,"onTransitionRun"),Zi(uT,"onTransitionStart"),Zi(cT,"onTransitionCancel"),Zi(Xg,"onTransitionEnd"),kn("onMouseEnter",["mouseout","mouseover"]),kn("onMouseLeave",["mouseout","mouseover"]),kn("onPointerEnter",["pointerout","pointerover"]),kn("onPointerLeave",["pointerout","pointerover"]),In("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),In("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),In("onBeforeInput",["compositionend","keypress","textInput","paste"]),In("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),In("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),In("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Jl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),t1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Jl));function mS(e,n){n=(n&4)!==0;for(var r=0;r<e.length;r++){var o=e[r],c=o.event;o=o.listeners;t:{var d=void 0;if(n)for(var x=o.length-1;0<=x;x--){var b=o[x],B=b.instance,Z=b.currentTarget;if(b=b.listener,B!==d&&c.isPropagationStopped())break t;d=b,c.currentTarget=Z;try{d(c)}catch(it){$u(it)}c.currentTarget=null,d=B}else for(x=0;x<o.length;x++){if(b=o[x],B=b.instance,Z=b.currentTarget,b=b.listener,B!==d&&c.isPropagationStopped())break t;d=b,c.currentTarget=Z;try{d(c)}catch(it){$u(it)}c.currentTarget=null,d=B}}}}function ge(e,n){var r=n[Ne];r===void 0&&(r=n[Ne]=new Set);var o=e+"__bubble";r.has(o)||(_S(n,e,2,!1),r.add(o))}function pp(e,n,r){var o=0;n&&(o|=4),_S(r,e,o,n)}var Qc="_reactListening"+Math.random().toString(36).slice(2);function mp(e){if(!e[Qc]){e[Qc]=!0,lr.forEach(function(r){r!=="selectionchange"&&(t1.has(r)||pp(r,!1,e),pp(r,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Qc]||(n[Qc]=!0,pp("selectionchange",!1,n))}}function _S(e,n,r,o){switch(ry(n)){case 2:var c=Y1;break;case 8:c=W1;break;default:c=Pp}r=c.bind(null,n,r,e),c=void 0,!Eh||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?e.addEventListener(n,r,{capture:!0,passive:c}):e.addEventListener(n,r,!0):c!==void 0?e.addEventListener(n,r,{passive:c}):e.addEventListener(n,r,!1)}function _p(e,n,r,o,c){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var b=o.stateNode.containerInfo;if(b===c)break;if(x===4)for(x=o.return;x!==null;){var B=x.tag;if((B===3||B===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;b!==null;){if(x=_n(b),x===null)return;if(B=x.tag,B===5||B===6||B===26||B===27){o=d=x;continue t}b=b.parentNode}}o=o.return}_g(function(){var Z=d,it=xh(r),dt=[];t:{var q=kg.get(e);if(q!==void 0){var et=Ku,At=e;switch(e){case"keypress":if(Zu(r)===0)break t;case"keydown":case"keyup":et=BE;break;case"focusin":At="focus",et=Rh;break;case"focusout":At="blur",et=Rh;break;case"beforeblur":case"afterblur":et=Rh;break;case"click":if(r.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=Sg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=AE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=XE;break;case Hg:case Gg:case Vg:et=wE;break;case Xg:et=qE;break;case"scroll":case"scrollend":et=TE;break;case"wheel":et=WE;break;case"copy":case"cut":case"paste":et=UE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=xg;break;case"submit":et=GE;break;case"toggle":case"beforetoggle":et=jE}var Vt=(n&4)!==0,le=!Vt&&(e==="scroll"||e==="scrollend"),W=Vt?q!==null?q+"Capture":null:q;Vt=[];for(var G=Z,$;G!==null;){var ht=G;if($=ht.stateNode,ht=ht.tag,ht!==5&&ht!==26&&ht!==27||$===null||W===null||(ht=yl(G,W),ht!=null&&Vt.push($l(G,ht,$))),le)break;G=G.return}0<Vt.length&&(q=new et(q,At,null,r,it),dt.push({event:q,listeners:Vt}))}}if((n&7)===0){t:{if(et=e==="mouseover"||e==="pointerover",q=e==="mouseout"||e==="pointerout",et&&r!==yh&&(At=r.relatedTarget||r.fromElement)&&(_n(At)||At[fe]))break t;(q||et)&&(At=it.window===it?it:(et=it.ownerDocument)?et.defaultView||et.parentWindow:window,q?(et=r.relatedTarget||r.toElement,q=Z,et=et?_n(et):null,et!==null&&(le=u(et),Vt=et.tag,et!==le||Vt!==5&&Vt!==27&&Vt!==6)&&(et=null)):(q=null,et=Z),q!==et&&(Vt=Sg,ht="onMouseLeave",W="onMouseEnter",G="mouse",(e==="pointerout"||e==="pointerover")&&(Vt=xg,ht="onPointerLeave",W="onPointerEnter",G="pointer"),le=q==null?At:gn(q),$=et==null?At:gn(et),At=new Vt(ht,G+"leave",q,r,it),At.target=le,At.relatedTarget=$,ht=null,_n(it)===Z&&(Vt=new Vt(W,G+"enter",et,r,it),Vt.target=$,Vt.relatedTarget=le,ht=Vt),le=ht,Vt=q&&et?I(q,et,e1):null,q!==null&&gS(dt,At,q,Vt,!1),et!==null&&le!==null&&gS(dt,le,et,Vt,!0)))}t:{if(q=Z?gn(Z):window,et=q.nodeName&&q.nodeName.toLowerCase(),et==="select"||et==="input"&&q.type==="file")var Ft=wg;else if(Rg(q))if(Dg)Ft=rT;else{Ft=iT;var ye=nT}else et=q.nodeName,!et||et.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?Z&&Sh(Z.elementType)&&(Ft=wg):Ft=aT;if(Ft&&(Ft=Ft(e,Z))){Cg(dt,Ft,r,it);break t}ye&&ye(e,q,Z)}switch(ye=Z?gn(Z):window,e){case"focusin":(Rg(ye)||ye.contentEditable==="true")&&(Qs=ye,Oh=Z,Cl=null);break;case"focusout":Cl=Oh=Qs=null;break;case"mousedown":Ph=!0;break;case"contextmenu":case"mouseup":case"dragend":Ph=!1,Bg(dt,r,it);break;case"selectionchange":if(oT)break;case"keydown":case"keyup":Bg(dt,r,it)}var Zt;if(wh)t:{switch(e){case"compositionstart":var te="onCompositionStart";break t;case"compositionend":te="onCompositionEnd";break t;case"compositionupdate":te="onCompositionUpdate";break t}te=void 0}else Ks?bg(e,r)&&(te="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(te="onCompositionStart");te&&(Mg&&r.locale!=="ko"&&(Ks||te!=="onCompositionStart"?te==="onCompositionEnd"&&Ks&&(Zt=gg()):(ur=it,Th="value"in ur?ur.value:ur.textContent,Ks=!0)),ye=Jc(Z,te),0<ye.length&&(te=new yg(te,e,null,r,it),dt.push({event:te,listeners:ye}),Zt?te.data=Zt:(Zt=Ag(r),Zt!==null&&(te.data=Zt)))),(Zt=QE?JE(e,r):$E(e,r))&&(te=Jc(Z,"onBeforeInput"),0<te.length&&(ye=new yg("onBeforeInput","beforeinput",null,r,it),dt.push({event:ye,listeners:te}),ye.data=Zt)),QT(dt,e,Z,r,it)}mS(dt,n)})}function $l(e,n,r){return{instance:e,listener:n,currentTarget:r}}function Jc(e,n){for(var r=n+"Capture",o=[];e!==null;){var c=e,d=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||d===null||(c=yl(e,r),c!=null&&o.unshift($l(e,c,d)),c=yl(e,n),c!=null&&o.push($l(e,c,d))),e.tag===3)return o;e=e.return}return[]}function e1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function gS(e,n,r,o,c){for(var d=n._reactName,x=[];r!==null&&r!==o;){var b=r,B=b.alternate,Z=b.stateNode;if(b=b.tag,B!==null&&B===o)break;b!==5&&b!==26&&b!==27||Z===null||(B=Z,c?(Z=yl(r,d),Z!=null&&x.unshift($l(r,Z,B))):c||(Z=yl(r,d),Z!=null&&x.push($l(r,Z,B)))),r=r.return}x.length!==0&&e.push({event:n,listeners:x})}var n1=/\r\n?/g,i1=/\u0000|\uFFFD/g;function vS(e){return(typeof e=="string"?e:""+e).replace(n1,`
`).replace(i1,"")}function SS(e,n){return n=vS(n),vS(e)===n}function Pe(e,n,r,o,c,d){switch(r){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||Ws(e,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&Ws(e,""+o);else return;break;case"className":qu(e,"class",o);break;case"tabIndex":qu(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":qu(e,r,o);break;case"style":pg(e,o,d);return;case"data":if(n!=="object"){qu(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||r!=="href")){e.removeAttribute(r);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(r);break}o=Yu(o),e.setAttribute(r,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(r==="formAction"?(n!=="input"&&Pe(e,n,"name",c.name,c,null),Pe(e,n,"formEncType",c.formEncType,c,null),Pe(e,n,"formMethod",c.formMethod,c,null),Pe(e,n,"formTarget",c.formTarget,c,null)):(Pe(e,n,"encType",c.encType,c,null),Pe(e,n,"method",c.method,c,null),Pe(e,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(r);break}o=Yu(o),e.setAttribute(r,o);break;case"onClick":o!=null&&(e.onclick=la);return;case"onScroll":o!=null&&ge("scroll",e);return;case"onScrollEnd":o!=null&&ge("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(a(61));if(r=o.__html,r!=null){if(c.children!=null)throw Error(a(60));(d!=null?d.__html:void 0)!==r&&(e.innerHTML=r)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}r=Yu(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(r,o):e.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(r,""):e.removeAttribute(r);break;case"capture":case"download":o===!0?e.setAttribute(r,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(r,o):e.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(r,o):e.removeAttribute(r);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(r):e.setAttribute(r,o);break;case"popover":ge("beforetoggle",e),ge("toggle",e),ku(e,"popover",o);break;case"xlinkActuate":Ca(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Ca(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Ca(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Ca(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Ca(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Ca(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Ca(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Ca(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Ca(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":ku(e,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")r=ME.get(r)||r,ku(e,r,o);else return}Re=!0}function gp(e,n,r,o,c,d){switch(r){case"style":pg(e,o,d);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(a(61));if(r=o.__html,r!=null){if(c.children!=null)throw Error(a(60));(d!=null?d.__html:void 0)!==r&&(e.innerHTML=r)}}break;case"children":if(typeof o=="string")Ws(e,o);else if(typeof o=="number"||typeof o=="bigint")Ws(e,""+o);else return;break;case"onScroll":o!=null&&ge("scroll",e);return;case"onScrollEnd":o!=null&&ge("scrollend",e);return;case"onClick":o!=null&&(e.onclick=la);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xn.hasOwnProperty(r))t:{if(r[0]==="o"&&r[1]==="n"&&(c=r.endsWith("Capture"),d=r.slice(2,c?r.length-7:void 0),n=e[Pt]||null,n=n!=null?n[r]:null,typeof n=="function"&&e.removeEventListener(d,n,c),typeof o=="function")){typeof n!="function"&&n!==null&&(r in e?e[r]=null:e.hasAttribute(r)&&e.removeAttribute(r)),e.addEventListener(d,o,c);break t}Re=!0,r in e?e[r]=o:o===!0?e.setAttribute(r,""):ku(e,r,o)}return}Re=!0}function Nn(e,n,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ge("error",e),ge("load",e);var o=!1,c=!1,d;for(d in r)if(r.hasOwnProperty(d)){var x=r[d];if(x!=null)switch(d){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:Pe(e,n,d,x,r,null)}}c&&Pe(e,n,"srcSet",r.srcSet,r,null),o&&Pe(e,n,"src",r.src,r,null);return;case"input":ge("invalid",e);var b=d=x=c=null,B=null,Z=null;for(o in r)if(r.hasOwnProperty(o)){var it=r[o];if(it!=null)switch(o){case"name":c=it;break;case"type":x=it;break;case"checked":B=it;break;case"defaultChecked":Z=it;break;case"value":d=it;break;case"defaultValue":b=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(a(137,n));break;default:Pe(e,n,o,it,r,null)}}cg(e,d,b,B,Z,x,c,!1);return;case"select":ge("invalid",e),o=x=d=null;for(c in r)if(r.hasOwnProperty(c)&&(b=r[c],b!=null))switch(c){case"value":d=b;break;case"defaultValue":x=b;break;case"multiple":o=b;default:Pe(e,n,c,b,r,null)}n=d,r=x,e.multiple=!!o,n!=null?Ys(e,!!o,n,!1):r!=null&&Ys(e,!!o,r,!0);return;case"textarea":ge("invalid",e),d=c=o=null;for(x in r)if(r.hasOwnProperty(x)&&(b=r[x],b!=null))switch(x){case"value":o=b;break;case"defaultValue":c=b;break;case"children":d=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(a(91));break;default:Pe(e,n,x,b,r,null)}hg(e,o,c,d);return;case"option":for(B in r)if(r.hasOwnProperty(B)&&(o=r[B],o!=null))switch(B){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Pe(e,n,B,o,r,null)}return;case"dialog":ge("beforetoggle",e),ge("toggle",e),ge("cancel",e),ge("close",e);break;case"iframe":case"object":ge("load",e);break;case"video":case"audio":for(o=0;o<Jl.length;o++)ge(Jl[o],e);break;case"image":ge("error",e),ge("load",e);break;case"details":ge("toggle",e);break;case"embed":case"source":case"link":ge("error",e),ge("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in r)if(r.hasOwnProperty(Z)&&(o=r[Z],o!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:Pe(e,n,Z,o,r,null)}return;default:if(Sh(n)){for(it in r)r.hasOwnProperty(it)&&(o=r[it],o!==void 0&&gp(e,n,it,o,r,void 0));return}}for(b in r)r.hasOwnProperty(b)&&(o=r[b],o!=null&&Pe(e,n,b,o,r,null))}var a1={};function r1(e,n,r,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,d=null,x=null,b=null,B=null,Z=null,it=null;for(et in r){var dt=r[et];if(r.hasOwnProperty(et)&&dt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":B=dt;default:o.hasOwnProperty(et)||Pe(e,n,et,null,o,dt)}}for(var q in o){var et=o[q];if(dt=r[q],o.hasOwnProperty(q)&&(et!=null||dt!=null))switch(q){case"type":et!==dt&&(Re=!0),d=et;break;case"name":et!==dt&&(Re=!0),c=et;break;case"checked":et!==dt&&(Re=!0),Z=et;break;case"defaultChecked":et!==dt&&(Re=!0),it=et;break;case"value":et!==dt&&(Re=!0),x=et;break;case"defaultValue":et!==dt&&(Re=!0),b=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(a(137,n));break;default:et!==dt&&Pe(e,n,q,et,o,dt)}}gh(e,x,b,B,Z,it,d,c);return;case"select":et=x=b=q=null;for(d in r)if(B=r[d],r.hasOwnProperty(d)&&B!=null)switch(d){case"value":break;case"multiple":et=B;default:o.hasOwnProperty(d)||Pe(e,n,d,null,o,B)}for(c in o)if(d=o[c],B=r[c],o.hasOwnProperty(c)&&(d!=null||B!=null))switch(c){case"value":d!==B&&(Re=!0),q=d;break;case"defaultValue":d!==B&&(Re=!0),b=d;break;case"multiple":d!==B&&(Re=!0),x=d;default:d!==B&&Pe(e,n,c,d,o,B)}n=b,r=x,o=et,q!=null?Ys(e,!!r,q,!1):!!o!=!!r&&(n!=null?Ys(e,!!r,n,!0):Ys(e,!!r,r?[]:"",!1));return;case"textarea":et=q=null;for(b in r)if(c=r[b],r.hasOwnProperty(b)&&c!=null&&!o.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Pe(e,n,b,null,o,c)}for(x in o)if(c=o[x],d=r[x],o.hasOwnProperty(x)&&(c!=null||d!=null))switch(x){case"value":c!==d&&(Re=!0),q=c;break;case"defaultValue":c!==d&&(Re=!0),et=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(a(91));break;default:c!==d&&Pe(e,n,x,c,o,d)}fg(e,q,et);return;case"option":for(var At in r)if(q=r[At],r.hasOwnProperty(At)&&q!=null&&!o.hasOwnProperty(At))switch(At){case"selected":e.selected=!1;break;default:Pe(e,n,At,null,o,q)}for(B in o)if(q=o[B],et=r[B],o.hasOwnProperty(B)&&q!==et&&(q!=null||et!=null))switch(B){case"selected":q!==et&&(Re=!0),e.selected=q&&typeof q!="function"&&typeof q!="symbol";break;default:Pe(e,n,B,q,o,et)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Vt in r)q=r[Vt],r.hasOwnProperty(Vt)&&q!=null&&!o.hasOwnProperty(Vt)&&Pe(e,n,Vt,null,o,q);for(Z in o)if(q=o[Z],et=r[Z],o.hasOwnProperty(Z)&&q!==et&&(q!=null||et!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(a(137,n));break;default:Pe(e,n,Z,q,o,et)}return;default:if(Sh(n)){for(var le in r)q=r[le],r.hasOwnProperty(le)&&q!==void 0&&!o.hasOwnProperty(le)&&gp(e,n,le,void 0,o,q);for(it in o)q=o[it],et=r[it],!o.hasOwnProperty(it)||q===et||q===void 0&&et===void 0||gp(e,n,it,q,o,et);return}}for(var W in r)q=r[W],r.hasOwnProperty(W)&&q!=null&&!o.hasOwnProperty(W)&&Pe(e,n,W,null,o,q);for(dt in o)q=o[dt],et=r[dt],!o.hasOwnProperty(dt)||q===et||q==null&&et==null||Pe(e,n,dt,q,o,et)}function yS(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function s1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,r=performance.getEntriesByType("resource"),o=0;o<r.length;o++){var c=r[o],d=c.transferSize,x=c.initiatorType,b=c.duration;if(d&&b&&yS(x)){for(x=0,b=c.responseEnd,o+=1;o<r.length;o++){var B=r[o],Z=B.startTime;if(Z>b)break;var it=B.transferSize,dt=B.initiatorType;it&&yS(dt)&&(B=B.responseEnd,x+=it*(B<b?1:(b-Z)/(B-Z)))}if(--o,n+=8*(d+x)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var vp=null,Sp=null;function tu(e){return e.nodeType===9?e:e.ownerDocument}function xS(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function MS(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function ES(e,n,r,o){return r=tu(r).createElement(e),r[Wt]=o,r[Pt]=n,Nn(r,e,n),re(r),r}function yp(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var xp=null;function o1(){var e=window.event;return e&&e.type==="popstate"?e===xp?!1:(xp=e,!0):(xp=null,!1)}var Mp=typeof setTimeout=="function"?setTimeout:void 0,l1=typeof clearTimeout=="function"?clearTimeout:void 0,TS=typeof Promise=="function"?Promise:void 0,bS=typeof requestAnimationFrame=="function"?requestAnimationFrame:Mp,u1=typeof queueMicrotask=="function"?queueMicrotask:typeof TS<"u"?function(e){return TS.resolve(null).then(e).catch(c1)}:Mp;function c1(e){setTimeout(function(){throw e})}function wr(e){return e==="head"}function AS(e,n){var r=n,o=0;do{var c=r.nextSibling;if(e.removeChild(r),c&&c.nodeType===8)if(r=c.data,r==="/$"||r==="/&"){if(o===0){e.removeChild(c),Uo(n);return}o--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")o++;else if(r==="html")Dp(e.ownerDocument.documentElement);else if(r==="head"){r=e.ownerDocument.head,Dp(r);for(var d=r.firstChild;d;){var x=d.nextSibling,b=d.nodeName;d[Xt]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&d.rel.toLowerCase()==="stylesheet"||r.removeChild(d),d=x}}else r==="body"&&Dp(e.ownerDocument.body);r=c}while(r);Uo(n)}function RS(e,n){var r=e;e=0;do{var o=r.nextSibling;if(r.nodeType===1?n?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(n?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),o&&o.nodeType===8)if(r=o.data,r==="/$"){if(e===0)break;e--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||e++;r=o}while(r)}function CS(e,n,r){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,r!=null&&(e.style.viewTransitionClass=r),r=getComputedStyle(e),r.display==="inline"){if(n=e.getClientRects(),n.length===1)var o=1;else for(var c=o=0;c<n.length;c++){var d=n[c];0<d.width&&0<d.height&&o++}o===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+r.paddingTop,e.marginBottom="-"+r.paddingBottom)}}function wS(e,n){e=e.style,n=n.style;var r=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=r==null||typeof r=="boolean"?"":(""+r).trim(),r=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=r==null||typeof r=="boolean"?"":(""+r).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(r=n.display,e.display=r==null||typeof r=="boolean"?"":r,r=n.margin,r!=null?e.margin=r:(r=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=r==null||typeof r=="boolean"?"":r,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function f1(e,n,r){return r=r.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=r.innerHeight&&e.left<=r.innerWidth}}function Ep(e){var n=e.getBoundingClientRect(),r=getComputedStyle(e);return f1(n,r,e)}function h1(e){return e.documentElement.clientHeight}function d1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function p1(e,n,r,o,c,d,x,b,B){var Z=n.nodeType===9?n:n.ownerDocument;try{var it=Z.startViewTransition({update:function(){var q=Z.defaultView,et=q.navigation&&q.navigation.transition,At=Z.fonts.status;o();var Vt=[];if(At==="loaded"&&(h1(Z),Z.fonts.status==="loading"&&Vt.push(Z.fonts.ready)),At=Vt.length,e!==null)for(var le=e.suspenseyImages,W=0,G=0;G<le.length;G++){var $=le[G];if(!$.complete){var ht=$.getBoundingClientRect();if(0<ht.bottom&&0<ht.right&&ht.top<q.innerHeight&&ht.left<q.innerWidth){if(W+=KS($),W>ef){Vt.length=At;break}$=new Promise(d1.bind($)),Vt.push($)}}}if(0<Vt.length)return q=Promise.race([Promise.all(Vt),new Promise(function(Ft){return setTimeout(Ft,500)})]).then(c,c),(et?Promise.allSettled([et.finished,q]):q).then(d,d);if(c(),et)return et.finished.then(d,d);d()},types:r});Z.__reactViewTransition=it;var dt=[];return it.ready.then(function(){for(var q=Z.documentElement.getAnimations({subtree:!0}),et=0;et<q.length;et++){var At=q[et],Vt=At.effect,le=Vt.pseudoElement;if(le!=null&&le.startsWith("::view-transition")){dt.push(At),At=Vt.getKeyframes();for(var W=le=void 0,G=!0,$=0;$<At.length;$++){var ht=At[$],Ft=ht.width;if(le===void 0)le=Ft;else if(le!==Ft){G=!1;break}if(Ft=ht.height,W===void 0)W=Ft;else if(W!==Ft){G=!1;break}delete ht.width,delete ht.height,ht.transform==="none"&&delete ht.transform}G&&le!==void 0&&W!==void 0&&(Vt.setKeyframes(At),G=getComputedStyle(Vt.target,Vt.pseudoElement),G.width!==le||G.height!==W)&&(G=At[0],G.width=le,G.height=W,G=At[At.length-1],G.width=le,G.height=W,Vt.setKeyframes(At))}}x()},function(q){Z.__reactViewTransition===it&&(Z.__reactViewTransition=null);try{if(typeof q=="object"&&q!==null)switch(q.name){case"InvalidStateError":(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null)}q!==null&&B(q)}finally{o(),c(),x()}}),it.finished.finally(function(){for(var q=0;q<dt.length;q++)dt[q].cancel();Z.__reactViewTransition===it&&(Z.__reactViewTransition=null),b()}),it}catch{return o(),c(),x(),null}}function xs(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}xs.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},xs.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,r=e.getAnimations({subtree:!0}),o=[],c=0;c<r.length;c++){var d=r[c].effect;d!==null&&d.target===e&&d.pseudoElement===n&&o.push(r[c])}return o},xs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function DS(e){return{name:e,group:new xs("group",e),imagePair:new xs("image-pair",e),old:new xs("old",e),new:new xs("new",e)}}function Mi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Mi.prototype.addEventListener=function(e,n,r){var o=null,c=null;if(!(r!=null&&typeof r!="boolean"&&(o=r.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var d=this._eventListeners;if(NS(d,e,n,r)===-1){var x=this,b=n;r!=null&&typeof r!="boolean"&&r.once===!0&&(b=function(B){x.removeEventListener(e,n,r),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),o!==null&&(c=x.removeEventListener.bind(x,e,n,r),o.addEventListener("abort",c,{once:!0}),c=o.removeEventListener.bind(o,"abort",c)),o=bo(r),d.push({type:e,listener:n,optionsOrUseCapture:r,attachedListener:b,cleanup:c}),g(this._fragmentFiber.child,!1,m1,e,b,o)}this._eventListeners=d}};function m1(e,n,r,o){return y(e).addEventListener(n,r,o),!1}Mi.prototype.removeEventListener=function(e,n,r){var o=this._eventListeners;if(o!==null&&(n=NS(o,e,n,r),n!==-1)){var c=o[n];r=c.attachedListener;var d=c.cleanup;c=bo(c.optionsOrUseCapture),g(this._fragmentFiber.child,!1,_1,e,r,c),o.splice(n,1),d!==null&&d()}};function _1(e,n,r,o){return y(e).removeEventListener(n,r,o),!1}function bo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function US(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function NS(e,n,r,o){if(e.length===0)return-1;o=US(o);for(var c=0;c<e.length;c++){var d=e[c];if(d.type===n&&d.listener===r&&US(d.optionsOrUseCapture)===o)return c}return-1}Mi.prototype.dispatchEvent=function(e){var n=v(this._fragmentFiber);if(n===null)return!0;n=y(n);var r=this._eventListeners;if(r!==null&&0<r.length||!e.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(r)for(var c=0;c<r.length;c++){var d=r[c];o.addEventListener(d.type,d.attachedListener,bo(d.optionsOrUseCapture))}if(n.appendChild(o),e=o.dispatchEvent(e),r)for(c=0;c<r.length;c++)d=r[c],o.removeEventListener(d.type,d.attachedListener,bo(d.optionsOrUseCapture));return n.removeChild(o),e}return n.dispatchEvent(e)},Mi.prototype.focus=function(e){g(this._fragmentFiber.child,!0,LS,e,void 0,void 0)};function LS(e,n){return e.tag===6?!1:(e=y(e),C1(e,n))}Mi.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,Tp,n,void 0,void 0);for(var r=n.length-1;0<=r&&!LS(n[r],e);r--);};function Tp(e,n){return n.push(e),!1}Mi.prototype.blur=function(){var e=v(this._fragmentFiber);e!==null&&(e=y(e),e=tu(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,g1,e,void 0,void 0))};function g1(e,n){return e.tag===6?!1:(e=y(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Mi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,v1,e,void 0,void 0)};function v1(e,n){return e.tag===6||(e=y(e),n.observe(e)),!1}Mi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,S1,e,void 0,void 0);for(var r=n=0;r<$i.length;r++){var o=$i[r];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):$i[n++]=o}$i.length=n}};function S1(e,n){return e.tag===6||(e=y(e),n.unobserve(e)),!1}var $i=[],bp=!1;function y1(e,n,r){$i.push({fragmentInstance:e,observer:n,instance:r}),bp||(bp=!0,w1(function(){bp=!1;var o=$i;$i=[];for(var c=0;c<o.length;c++){var d=o[c];d.observer.unobserve(d.instance)}}))}Mi.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,x1,e,void 0,void 0),e};function x1(e,n){if(e.tag===6){e=e.stateNode;var r=e.ownerDocument.createRange();r.selectNodeContents(e),n.push.apply(n,r.getClientRects())}else e=y(e),n.push.apply(n,e.getClientRects());return!1}Mi.prototype.getRootNode=function(e){var n=v(this._fragmentFiber);return n===null?this:y(n).getRootNode(e)},Mi.prototype.compareDocumentPosition=function(e){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var r=[];g(this._fragmentFiber.child,!1,Tp,r,void 0,void 0);var o=y(n);if(r.length===0){if(r=o,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(r=n)}n=this._fragmentFiber;var c=o=r.compareDocumentPosition(e);return r===e?c=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(r=T(n)[1],r===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=y(r).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(r[0]),c=y(r[r.length-1]);var d=M(this._fragmentFiber)?n.parentElement:o;if(d==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=d.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,d=d.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(e),b=c.compareDocumentPosition(e),B=x&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=o&&d&&x&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===e||d&&c===e||B||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===e||!d&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||M1(n,this._fragmentFiber,r[0],r[r.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function M1(e,n,r,o,c){var d=_n(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(r=!!d)t:{for(;d!==null;){if(d.tag===7&&(d===n||d.alternate===n)){r=!0;break t}d=d.return}r=!1}return r}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(d===null)return d=c.ownerDocument,c===d||c===d.documentElement||c===d.body;t:{for(d=n,n=v(n);d!==null;){if(!(d.tag!==5&&d.tag!==3&&d.tag!==27||d!==n&&d.alternate!==n)){d=!0;break t}d=d.return}d=!1}return d}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!d)&&!(n=d===r)&&(n=I(r,d,F),n===null?n=!1:(g(n,!0,N,d,r),d=S,S=null,n=d!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!d)&&!(n=d===o)&&(n=I(o,d,F),n===null?n=!1:(g(n,!0,R,d,o),d=S,U=S=null,n=d!==null)),n):!1}function OS(e,n){var r=e.ownerDocument.createRange();r.selectNodeContents(e),e=r.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Mi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(a(566));var n=[];g(this._fragmentFiber.child,!1,Tp,n,void 0,void 0);var r=e!==!1;if(n.length===0){var o=T(this._fragmentFiber);if(o=r?o[1]||o[0]||v(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=y(o),OS(e,r);return}if(o=y(o),o.nodeType!==9){if(o.nodeType===11){r="host"in o?o.host:null,r!==null&&r.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=r?n.length-1:0;o!==(r?-1:n.length);){var c=n[o];c.tag===6?(c=y(c),OS(c,r)):y(c).scrollIntoView(e),o+=r?-1:1}};function E1(e,n){return e=y(e),PS(e,n),!1}function PS(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function zS(e,n){var r=n._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var c=r[o];e.addEventListener(c.type,c.attachedListener,bo(c.optionsOrUseCapture))}e.nodeType!==3&&(r=n._observers,r!==null&&r.forEach(function(d){for(var x=0,b=0;b<$i.length;b++){var B=$i[b];(B.fragmentInstance!==n||B.observer!==d||B.instance!==e)&&($i[x++]=B)}$i.length=x,d.observe(e)}),PS(e,n))}function T1(e,n){var r=n._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var c=r[o];e.removeEventListener(c.type,c.attachedListener,bo(c.optionsOrUseCapture))}e.nodeType!==3&&(r=n._observers,r!==null&&r.forEach(function(d){typeof d.rootMargin=="string"?y1(n,d,e):d.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Ap(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var r=n;switch(n=n.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":Ap(r),Me(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}e.removeChild(r)}}function b1(e,n,r,o){for(;e.nodeType===1;){var c=r;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[Xt])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(d=e.getAttribute("rel"),d==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(d!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(d=e.getAttribute("src"),(d!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&d&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var d=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===d)return e}else return e;if(e=Hi(e.nextSibling),e===null)break}return null}function A1(e,n,r){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!r||(e=Hi(e.nextSibling),e===null))return null;return e}function IS(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Hi(e.nextSibling),e===null))return null;return e}function Rp(e){return e.data==="$?"||e.data==="$~"}function Cp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function R1(e,n){var r=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||r.readyState!=="loading")n();else{var o=function(){n(),r.removeEventListener("DOMContentLoaded",o)};r.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function Hi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var wp=null;function BS(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"||r==="/&"){if(n===0)return Hi(e.nextSibling);n--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||n++}e=e.nextSibling}return null}function FS(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(n===0)return e;n--}else r!=="/$"&&r!=="/&"||n++}e=e.previousSibling}return null}function C1(e,n){function r(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",r,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",r,!0)}return o}function w1(e){bS(function(){bS(function(n){return e(n)})})}function HS(e,n,r){switch(n=tu(r),e){case"html":if(e=n.documentElement,!e)throw Error(a(452));return e;case"head":if(e=n.head,!e)throw Error(a(453));return e;case"body":if(e=n.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function GS(e,n,r){for(var o in r){var c=r[o];r.hasOwnProperty(o)&&c!=null&&Pe(e,n,o,null,a1,c)}r.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===la&&(e.onclick=null),Me(e)}function Dp(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Me(e)}var Gi=new Map,VS=new Set;function eu(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ga=bt.d;bt.d={f:D1,r:U1,D:N1,C:L1,L:O1,m:P1,X:I1,S:z1,M:B1};function D1(){var e=Ga.f(),n=Yc();return e||n}function U1(e){var n=di(e);n!==null&&n.tag===5&&n.type==="form"?k0(n):Ga.r(e)}var Ao=typeof document>"u"?null:document;function XS(e,n,r){var o=Ao;if(o&&typeof n=="string"&&n){var c=Li(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof r=="string"&&(c+='[crossorigin="'+r+'"]'),VS.has(c)||(VS.add(c),e={rel:e,crossOrigin:r,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),Nn(n,"link",e),re(n),o.head.appendChild(n)))}}function N1(e){Ga.D(e),XS("dns-prefetch",e,null)}function L1(e,n){Ga.C(e,n),XS("preconnect",e,n)}function O1(e,n,r){Ga.L(e,n,r);var o=Ao;if(o&&e&&n){var c='link[rel="preload"][as="'+Li(n)+'"]';n==="image"&&r&&r.imageSrcSet?(c+='[imagesrcset="'+Li(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(c+='[imagesizes="'+Li(r.imageSizes)+'"]')):c+='[href="'+Li(e)+'"]';var d=c;switch(n){case"style":d=Ro(e);break;case"script":d=Co(e)}if(!(Gi.has(d)||(e=O({rel:"preload",href:n==="image"&&r&&r.imageSrcSet?void 0:e,as:n},r),Gi.set(d,e),o.querySelector(c)!==null||n==="style"&&o.querySelector(nu(d))||n==="script"&&o.querySelector(iu(d))))){var x=o.createElement("link");Nn(x,"link",e),n==="style"&&(x[Qn]=!0,x.onload=x.onerror=function(){pi(x)}),re(x),o.head.appendChild(x)}}}function P1(e,n){Ga.m(e,n);var r=Ao;if(r&&e){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Li(o)+'"][href="'+Li(e)+'"]',d=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Co(e)}if(!Gi.has(d)&&(e=O({rel:"modulepreload",href:e},n),Gi.set(d,e),r.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(iu(d)))return}o=r.createElement("link"),Nn(o,"link",e),re(o),r.head.appendChild(o)}}}function z1(e,n,r){Ga.S(e,n,r);var o=Ao;if(o&&e){var c=Ni(o).hoistableStyles,d=Ro(e);n=n||"default";var x=c.get(d);if(!x){var b={loading:0,preload:null};if(x=o.querySelector(nu(d)))b.loading=5;else{e=O({rel:"stylesheet",href:e,"data-precedence":n},r),(r=Gi.get(d))&&Up(e,r);var B=x=o.createElement("link");re(B),Nn(B,"link",e),B._p=new Promise(function(Z,it){B.onload=Z,B.onerror=it}),B.addEventListener("load",function(){b.loading|=1}),B.addEventListener("error",function(){b.loading|=2}),b.loading|=4,$c(x,n,o)}x={type:"stylesheet",instance:x,count:1,state:b},c.set(d,x)}}}function I1(e,n){Ga.X(e,n);var r=Ao;if(r&&e){var o=Ni(r).hoistableScripts,c=Co(e),d=o.get(c);d||(d=r.querySelector(iu(c)),d||(e=O({src:e,async:!0},n),(n=Gi.get(c))&&Np(e,n),d=r.createElement("script"),re(d),Nn(d,"link",e),r.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(c,d))}}function B1(e,n){Ga.M(e,n);var r=Ao;if(r&&e){var o=Ni(r).hoistableScripts,c=Co(e),d=o.get(c);d||(d=r.querySelector(iu(c)),d||(e=O({src:e,async:!0,type:"module"},n),(n=Gi.get(c))&&Np(e,n),d=r.createElement("script"),re(d),Nn(d,"link",e),r.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(c,d))}}function kS(e,n,r,o){var c=(c=P.current)?eu(c):null;if(!c)throw Error(a(446));switch(e){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(r=Ro(r.href),n=Ni(c).hoistableStyles,o=n.get(r),o||(o={type:"style",instance:null,count:0,state:null},n.set(r,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){e=Ro(r.href);var d=Ni(c).hoistableStyles,x=d.get(e);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(e,x),(d=c.querySelector(nu(e)))?d._p||(x.instance=d,x.state.loading=5):(d=Gi.get(e),d||(d={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},Gi.set(e,d)),F1(c,e,d,x.state))),n&&o===null)throw Error(a(528,""));return x}if(n&&o!==null)throw Error(a(529,""));return null;case"script":return n=r.async,r=r.src,typeof r=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(r=Co(r),n=Ni(c).hoistableScripts,o=n.get(r),o||(o={type:"script",instance:null,count:0,state:null},n.set(r,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,e))}}function Ro(e){return'href="'+Li(e)+'"'}function nu(e){return'link[rel="stylesheet"]['+e+"]"}function qS(e){return O({},e,{"data-precedence":e.precedence,precedence:null})}function F1(e,n,r,o){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Qn]!==!0){o.loading=1;return}}else n=e.createElement("link"),n[Qn]=!0,n.onload=n.onerror=pi.bind(null,n),Nn(n,"link",r),re(n),e.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function Co(e){return'[src="'+Li(e)+'"]'}function iu(e){return"script[async]"+e}function YS(e,n,r){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+Li(r.href)+'"]');if(o)return n.instance=o,re(o),o;var c=O({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),re(o),Nn(o,"style",c),$c(o,r.precedence,e),n.instance=o;case"stylesheet":c=Ro(r.href);var d=e.querySelector(nu(c));if(d)return n.state.loading|=4,n.instance=d,re(d),d;o=qS(r),(c=Gi.get(c))&&Up(o,c),d=(e.ownerDocument||e).createElement("link"),re(d);var x=d;return x._p=new Promise(function(b,B){x.onload=b,x.onerror=B}),Nn(d,"link",o),n.state.loading|=4,$c(d,r.precedence,e),n.instance=d;case"script":return d=Co(r.src),(c=e.querySelector(iu(d)))?(n.instance=c,re(c),c):(o=r,(c=Gi.get(d))&&(o=O({},r),Np(o,c)),e=e.ownerDocument||e,c=e.createElement("script"),re(c),Nn(c,"link",o),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(a(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,$c(o,r.precedence,e));return n.instance}function $c(e,n,r){for(var o=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,d=c,x=0;x<o.length;x++){var b=o[x];if(b.dataset.precedence===n)d=b;else if(d!==c)break}d?d.parentNode.insertBefore(e,d.nextSibling):(n=r.nodeType===9?r.head:r,n.insertBefore(e,n.firstChild))}function Up(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Np(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var tf=null;function WS(e,n,r){if(tf===null){var o=new Map,c=tf=new Map;c.set(r,o)}else c=tf,o=c.get(r),o||(o=new Map,c.set(r,o));if(o.has(e))return o;for(o.set(e,null),r=r.getElementsByTagName(e),c=0;c<r.length;c++){var d=r[c];if(!(d[Xt]||d[Wt]||e==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var x=d.getAttribute(n)||"";x=e+x;var b=o.get(x);b?b.push(d):o.set(x,[d])}}return o}function Lp(e,n,r){e=e.ownerDocument||e,e.head.insertBefore(r,n==="title"?e.querySelector("head > title"):null)}function H1(e,n,r){if(r===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function ZS(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function jS(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function KS(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function QS(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=KS(n),e.suspenseyImages.push(n)),e=X1.bind(e),n.decode().then(e,e))}function G1(e,n,r,o){if(r.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var c=Ro(o.href),d=n.querySelector(nu(c));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=au.bind(e),n.then(e,e)),r.state.loading|=4,r.instance=d,re(d);return}d=n.ownerDocument||n,o=qS(o),(c=Gi.get(c))&&Up(o,c),d=d.createElement("link"),re(d);var x=d;x._p=new Promise(function(b,B){x.onload=b,x.onerror=B}),Nn(d,"link",o),r.instance=d}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(r,n),(n=r.state.preload)&&(r.state.loading&3)===0&&(e.count++,r=au.bind(e),n.addEventListener("load",r),n.addEventListener("error",r))}}var ef=0;function V1(e,n){return e.stylesheets&&e.count===0&&af(e,e.stylesheets),0<e.count||0<e.imgCount?function(r){var o=setTimeout(function(){if(e.stylesheets&&af(e,e.stylesheets),e.unsuspend){var d=e.unsuspend;e.unsuspend=null,d()}},6e4+n);0<e.imgBytes&&ef===0&&(ef=62500*s1());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&af(e,e.stylesheets),e.unsuspend)){var d=e.unsuspend;e.unsuspend=null,d()}},(e.imgBytes>ef?50:800)+n);return e.unsuspend=r,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function JS(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)af(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function au(){this.count--,JS(this)}function X1(){this.imgCount--,JS(this)}var nf=null;function af(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,nf=new Map,n.forEach(k1,e),nf=null,au.call(e))}function k1(e,n){if(!(n.state.loading&4)){var r=nf.get(e);if(r)var o=r.get(null);else{r=new Map,nf.set(e,r);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<c.length;d++){var x=c[d];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(r.set(x.dataset.precedence,x),o=x)}o&&r.set(null,o)}c=n.instance,x=c.getAttribute("data-precedence"),d=r.get(x)||o,d===o&&r.set(null,c),r.set(x,c),this.count++,o=au.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),d?d.parentNode.insertBefore(c,d.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var wo={$$typeof:rt,Provider:null,Consumer:null,_currentValue:Ce,_currentValue2:Ce,_threadCount:0};function q1(e,n,r,o,c,d,x,b,B){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Sl(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sl(0),this.hiddenUpdates=Sl(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=d,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function $S(e,n,r,o,c,d,x,b,B,Z,it,dt){return e=new q1(e,n,r,x,B,Z,it,dt,b),n=1,d===!0&&(n|=24),d=Jn(3,null,null,n),e.current=d,d.stateNode=e,n=Zh(),n.refCount++,e.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:r,cache:n},Jh(d),e}function ty(e){return e?(e=to,e):to}function ey(e,n,r,o,c,d){c=ty(c),o.context===null?o.context=c:o.pendingContext=c,o=gr(n),o.payload={element:r},d=d===void 0?null:d,d!==null&&(o.callback=d),r=vr(e,o,n),r!==null&&(ni(r,e,n),Pl(r,e,n))}function ny(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<n?r:n}}function Op(e,n){ny(e,n),(e=e.alternate)&&ny(e,n)}function iy(e){if(e.tag===13||e.tag===31){var n=as(e,67108864);n!==null&&ni(n,e,67108864),Op(e,67108864)}}function ay(e){if(e.tag===13||e.tag===31){var n=xi();n=Mt(n);var r=as(e,n);r!==null&&ni(r,e,n),Op(e,n)}}var Do=!0;function Y1(e,n,r,o){var c=Et.T;Et.T=null;var d=bt.p;try{bt.p=2,Pp(e,n,r,o)}finally{bt.p=d,Et.T=c}}function W1(e,n,r,o){var c=Et.T;Et.T=null;var d=bt.p;try{bt.p=8,Pp(e,n,r,o)}finally{bt.p=d,Et.T=c}}function Pp(e,n,r,o){if(Do){var c=zp(o);if(c===null)_p(e,n,o,rf,r),sy(e,o);else if(j1(c,e,n,r,o))o.stopPropagation();else if(sy(e,o),n&4&&-1<Z1.indexOf(e)){for(;c!==null;){var d=di(c);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var x=oa(d.pendingLanes);if(x!==0){var b=d;for(b.pendingLanes|=2,b.entangledLanes|=2;x;){var B=1<<31-Pn(x);b.entanglements[1]|=B,x&=~B}va(d),(we&6)===0&&(Xc=X()+500,Ql(0))}}break;case 31:case 13:b=as(d,2),b!==null&&ni(b,d,2),Yc(),Op(d,2)}if(d=zp(o),d===null&&_p(e,n,o,rf,r),d===c)break;c=d}c!==null&&o.stopPropagation()}else _p(e,n,o,null,r)}}function zp(e){return e=xh(e),Ip(e)}var rf=null;function Ip(e){if(rf=null,e=_n(e),e!==null){var n=u(e);if(n===null)e=null;else{var r=n.tag;if(r===13){if(e=f(n),e!==null)return e;e=null}else if(r===31){if(e=h(n),e!==null)return e;e=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return rf=e,null}function ry(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ut()){case ct:return 2;case gt:return 8;case Nt:case zt:return 32;case ae:return 268435456;default:return 32}default:return 32}}var Bp=!1,Dr=null,Ur=null,Nr=null,ru=new Map,su=new Map,Lr=[],Z1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function sy(e,n){switch(e){case"focusin":case"focusout":Dr=null;break;case"dragenter":case"dragleave":Ur=null;break;case"mouseover":case"mouseout":Nr=null;break;case"pointerover":case"pointerout":ru.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":su.delete(n.pointerId)}}function ou(e,n,r,o,c,d){return e===null||e.nativeEvent!==d?(e={blockedOn:n,domEventName:r,eventSystemFlags:o,nativeEvent:d,targetContainers:[c]},n!==null&&(n=di(n),n!==null&&iy(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function j1(e,n,r,o,c){switch(n){case"focusin":return Dr=ou(Dr,e,n,r,o,c),!0;case"dragenter":return Ur=ou(Ur,e,n,r,o,c),!0;case"mouseover":return Nr=ou(Nr,e,n,r,o,c),!0;case"pointerover":var d=c.pointerId;return ru.set(d,ou(ru.get(d)||null,e,n,r,o,c)),!0;case"gotpointercapture":return d=c.pointerId,su.set(d,ou(su.get(d)||null,e,n,r,o,c)),!0}return!1}function oy(e){var n=_n(e.target);if(n!==null){var r=u(n);if(r!==null){if(n=r.tag,n===13){if(n=f(r),n!==null){e.blockedOn=n,qt(e.priority,function(){ay(r)});return}}else if(n===31){if(n=h(r),n!==null){e.blockedOn=n,qt(e.priority,function(){ay(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function sf(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var r=zp(e.nativeEvent);if(r===null){r=e.nativeEvent;var o=new r.constructor(r.type,r);yh=o,r.target.dispatchEvent(o),yh=null}else return n=di(r),n!==null&&iy(n),e.blockedOn=r,!1;n.shift()}return!0}function ly(e,n,r){sf(e)&&r.delete(n)}function K1(){Bp=!1,Dr!==null&&sf(Dr)&&(Dr=null),Ur!==null&&sf(Ur)&&(Ur=null),Nr!==null&&sf(Nr)&&(Nr=null),ru.forEach(ly),su.forEach(ly)}function of(e,n){e.blockedOn===n&&(e.blockedOn=null,Bp||(Bp=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,K1)))}var lf=null;function uy(e){lf!==e&&(lf=e,l.unstable_scheduleCallback(l.unstable_NormalPriority,function(){lf===e&&(lf=null);for(var n=0;n<e.length;n+=3){var r=e[n],o=e[n+1],c=e[n+2];if(typeof o!="function"){if(Ip(o||r)===null)continue;break}var d=di(r);d!==null&&(e.splice(n,3),n-=3,Sd(d,{pending:!0,data:c,method:r.method,action:o},o,c))}}))}function Uo(e){function n(B){return of(B,e)}Dr!==null&&of(Dr,e),Ur!==null&&of(Ur,e),Nr!==null&&of(Nr,e),ru.forEach(n),su.forEach(n);for(var r=0;r<Lr.length;r++){var o=Lr[r];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Lr.length&&(r=Lr[0],r.blockedOn===null);)oy(r),r.blockedOn===null&&Lr.shift();if(r=(e.ownerDocument||e).$$reactFormReplay,r!=null)for(o=0;o<r.length;o+=3){var c=r[o],d=r[o+1],x=c[Pt]||null;if(typeof d=="function")x||uy(r);else if(x){var b=null;if(d&&d.hasAttribute("formAction")){if(c=d,x=d[Pt]||null)b=x.formAction;else if(Ip(c)!==null)continue}else b=x.action;typeof b=="function"?r[o+1]=b:(r.splice(o,3),o-=3),uy(r)}}}function cy(){function e(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(r,20)}function r(){if(!o&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(r,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Fp(e){this._internalRoot=e}uf.prototype.render=Fp.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(a(409));var r=n.current,o=xi();ey(r,o,e,n,null,null)},uf.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;ey(e.current,2,null,e,null,null),Yc(),n[fe]=null}};function uf(e){this._internalRoot=e}uf.prototype.unstable_scheduleHydration=function(e){if(e){var n=kt();e={blockedOn:null,target:e,priority:n};for(var r=0;r<Lr.length&&n!==0&&n<Lr[r].priority;r++);Lr.splice(r,0,e),r===0&&oy(e)}};var fy=t.version;if(fy!=="19.3.1")throw Error(a(527,fy,"19.3.1"));bt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=m(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var Q1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var cf=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!cf.isDisabled&&cf.supportsFiber)try{xe=cf.inject(Q1),Ye=cf}catch{}}return uu.createRoot=function(e,n){if(!s(e))throw Error(a(299));var r=!1,o="",c=tv,d=ev,x=nv;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=$S(e,1,!1,null,null,r,o,null,c,d,x,cy),e[fe]=n.current,mp(e),new Fp(n)},uu.hydrateRoot=function(e,n,r){if(!s(e))throw Error(a(299));var o=!1,c="",d=tv,x=ev,b=nv,B=null;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(c=r.identifierPrefix),r.onUncaughtError!==void 0&&(d=r.onUncaughtError),r.onCaughtError!==void 0&&(x=r.onCaughtError),r.onRecoverableError!==void 0&&(b=r.onRecoverableError),r.formState!==void 0&&(B=r.formState)),n=$S(e,1,!0,n,r??null,o,c,B,d,x,b,cy),n.context=ty(null),r=n.current,o=xi(),o=Mt(o),c=gr(o),c.callback=null,vr(r,c,o),r=o,n.current.lanes=r,D(n,r),va(n),e[fe]=n.current,mp(e),new uf(n)},uu.version="19.3.1",uu}var xy;function ob(){if(xy)return Vp.exports;xy=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(t){console.error(t)}}return l(),Vp.exports=sb(),Vp.exports}var lb=ob();function Za(l){if(l===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return l}function qx(l,t){l.prototype=Object.create(t.prototype),l.prototype.constructor=l,l.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var wi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Tu={duration:.5,overwrite:!1,delay:0},N_,On,je,Yi=1e8,Fe=1/Yi,Um=Math.PI*2,ub=Um/4,cb=0,Yx=Math.sqrt,fb=Math.cos,hb=Math.sin,Rn=function(t){return typeof t=="string"},nn=function(t){return typeof t=="function"},nr=function(t){return typeof t=="number"},L_=function(t){return typeof t>"u"},Ta=function(t){return typeof t=="object"},si=function(t){return t!==!1},O_=function(){return typeof window<"u"},hf=function(t){return nn(t)||Rn(t)},Wx=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Vn=Array.isArray,db=/random\([^)]+\)/g,pb=/,\s*/g,My=/(?:-?\.?\d|\.)+/gi,Zx=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Wo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Yp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,jx=/[+-]=-?[.\d]+/,mb=/[^,'"\[\]\s]+/gi,_b=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Je,Sa,Nm,P_,Di={},jf={},Kx,Qx=function(t){return(jf=nl(t,Di))&&hi},z_=function(t,i){return console.warn("Invalid property",t,"set to",i,"Missing plugin? gsap.registerPlugin()")},bu=function(t,i){return!i&&console.warn(t)},Jx=function(t,i){return t&&(Di[t]=i)&&jf&&(jf[t]=i)||Di},Au=function(){return 0},gb={suppressEvents:!0,isStart:!0,kill:!1},Ff={suppressEvents:!0,kill:!1},vb={suppressEvents:!0},I_={},qr=[],Lm={},$x,bi={},Wp={},Ey=30,Hf=[],B_="",F_=function(t){var i=t[0],a,s;if(Ta(i)||nn(i)||(t=[t]),!(a=(i._gsap||{}).harness)){for(s=Hf.length;s--&&!Hf[s].targetTest(i););a=Hf[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new xM(t[s],a)))||t.splice(s,1);return t},Fs=function(t){return t._gsap||F_(Wi(t))[0]._gsap},tM=function(t,i,a){return(a=t[i])&&nn(a)?t[i]():L_(a)&&t.getAttribute&&t.getAttribute(i)||a},oi=function(t,i){return(t=t.split(",")).forEach(i)||t},sn=function(t){return Math.round(t*1e5)/1e5||0},Qe=function(t){return Math.round(t*1e7)/1e7||0},Ko=function(t,i){var a=i.charAt(0),s=parseFloat(i.substr(2));return t=parseFloat(t),a==="+"?t+s:a==="-"?t-s:a==="*"?t*s:t/s},Sb=function(t,i){for(var a=i.length,s=0;t.indexOf(i[s])<0&&++s<a;);return s<a},Kf=function(){var t=qr.length,i=qr.slice(0),a,s;for(Lm={},qr.length=0,a=0;a<t;a++)s=i[a],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},H_=function(t){return!!(t._initted||t._startAt||t.add)},eM=function(t,i,a,s){qr.length&&!On&&Kf(),t.render(i,a,!!(On&&i<0&&H_(t))),qr.length&&!On&&Kf()},nM=function(t){var i=parseFloat(t);return(i||i===0)&&(t+"").match(mb).length<2?i:Rn(t)?t.trim():t},iM=function(t){return t},Ui=function(t,i){for(var a in i)a in t||(t[a]=i[a]);return t},yb=function(t){return function(i,a){for(var s in a)s in i||s==="duration"&&t||s==="ease"||(i[s]=a[s])}},nl=function(t,i){for(var a in i)t[a]=i[a];return t},Ty=function l(t,i){for(var a in i)a!=="__proto__"&&a!=="constructor"&&a!=="prototype"&&(t[a]=Ta(i[a])?l(t[a]||(t[a]={}),i[a]):i[a]);return t},Qf=function(t,i){var a={},s;for(s in t)s in i||(a[s]=t[s]);return a},xu=function(t){var i=t.parent||Je,a=t.keyframes?yb(Vn(t.keyframes)):Ui;if(si(t.inherit))for(;i;)a(t,i.vars.defaults),i=i.parent||i._dp;return t},xb=function(t,i){for(var a=t.length,s=a===i.length;s&&a--&&t[a]===i[a];);return a<0},aM=function(t,i,a,s,u){var f=t[s],h;if(u)for(h=i[u];f&&f[u]>h;)f=f._prev;return f?(i._next=f._next,f._next=i):(i._next=t[a],t[a]=i),i._next?i._next._prev=i:t[s]=i,i._prev=f,i.parent=i._dp=t,i},lh=function(t,i,a,s){a===void 0&&(a="_first"),s===void 0&&(s="_last");var u=i._prev,f=i._next;u?u._next=f:t[a]===i&&(t[a]=f),f?f._prev=u:t[s]===i&&(t[s]=u),i._next=i._prev=i.parent=null},jr=function(t,i){t.parent&&(!i||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Hs=function(t,i){if(t&&(!i||i._end>t._dur||i._start<0))for(var a=t;a;)a._dirty=1,a=a.parent;return t},Mb=function(t){for(var i=t.parent;i&&i.parent;)i._dirty=1,i.totalDuration(),i=i.parent;return t},Om=function(t,i,a,s){return t._startAt&&(On?t._startAt.revert(Ff):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(i,!0,s))},Eb=function l(t){return!t||t._ts&&l(t.parent)},by=function(t){return t._repeat?il(t._tTime,t=t.duration()+t._rDelay)*t:0},il=function(t,i){var a=Math.floor(t=Qe(t/i));return t&&a===t?a-1:a},Jf=function(t,i){return(t-i._start)*i._ts+(i._ts>=0?0:i._dirty?i.totalDuration():i._tDur)},uh=function(t){return t._end=Qe(t._start+(t._tDur/Math.abs(t._ts||t._rts||Fe)||0))},ch=function(t,i){var a=t._dp;return a&&a.smoothChildTiming&&t._ts&&(t._start=Qe(a._time-(t._ts>0?i/t._ts:((t._dirty?t.totalDuration():t._tDur)-i)/-t._ts)),uh(t),a._dirty||Hs(a,t)),t},rM=function(t,i){var a;if((i._time||!i._dur&&i._initted||i._start<t._time&&(i._dur||!i.add))&&(a=Jf(t.rawTime(),i),(!i._dur||Ou(0,i.totalDuration(),a)-i._tTime>Fe)&&i.render(a,!0)),Hs(t,i)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(a=t;a._dp;)a.rawTime()>=0&&a.totalTime(a._tTime),a=a._dp;t._zTime=-Fe}},xa=function(t,i,a,s){return i.parent&&jr(i),i._start=Qe((nr(a)?a:!a&&$f(i)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:a||t!==Je?Xi(t,a,i):t._time)+i._delay),i._end=Qe(i._start+(i.totalDuration()/Math.abs(i.timeScale())||0)),aM(t,i,"_first","_last",t._sort?"_start":0),$f(i)||(t._recent=i),s||rM(t,i),t._ts<0&&ch(t,t._tTime),t},sM=function(t,i){return(Di.ScrollTrigger||z_("scrollTrigger",i))&&Di.ScrollTrigger.create(i,t)},oM=function(t,i,a,s,u){if(V_(t,i,u),!t._initted)return 1;if(!a&&t._pt&&!On&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&$x!==Ai.frame)return qr.push(t),t._lazy=[u,s],1},Tb=function l(t){var i=t.parent;return i&&i._ts&&i._initted&&!i._lock&&(i.rawTime()<0||l(i))},$f=function(t){var i=t.data;return i==="isFromStart"||i==="isStart"},bb=function(t,i,a,s){var u=t.ratio,f=i<0||!i&&(!t._start&&Tb(t)&&!(!t._initted&&$f(t))||(t._ts<0||t._dp._ts<0)&&!$f(t))?0:1,h=t._rDelay,p=0,m,_,g;if(h&&t._repeat&&(p=Ou(0,t._tDur,i),_=il(p,h),t._yoyo&&_&1&&(f=1-f),_!==il(t._tTime,h)&&(u=1-f,t.vars.repeatRefresh&&t._initted&&t.invalidate())),f!==u||On||s||t._zTime===Fe||!i&&t._zTime){if(!t._initted&&oM(t,i,s,a,p))return;for(g=t._zTime,t._zTime=i||(a?Fe:0),a||(a=i&&!g),t.ratio=f,t._from&&(f=1-f),t._time=0,t._tTime=p,m=t._pt;m;)m.r(f,m.d),m=m._next;i<0&&Om(t,i,a,!0),t._onUpdate&&!a&&Ri(t,"onUpdate"),p&&t._repeat&&!a&&t.parent&&Ri(t,"onRepeat"),(i>=t._tDur||i<0)&&t.ratio===f&&(f&&jr(t,1),!a&&!On&&(Ri(t,f?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=i)},Ab=function(t,i,a){var s;if(a>i)for(s=t._first;s&&s._start<=a;){if(s.data==="isPause"&&s._start>i)return s;s=s._next}else for(s=t._last;s&&s._start>=a;){if(s.data==="isPause"&&s._start<i)return s;s=s._prev}},al=function(t,i,a,s){var u=t._repeat,f=Qe(i)||0,h=t._tTime/t._tDur;return h&&!s&&(t._time*=f/t._dur),t._dur=f,t._tDur=u?u<0?1e10:Qe(f*(u+1)+t._rDelay*u):f,h>0&&!s&&ch(t,t._tTime=t._tDur*h),t.parent&&uh(t),a||Hs(t.parent,t),t},Ay=function(t){return t instanceof ri?Hs(t):al(t,t._dur)},Rb={_start:0,endTime:Au,totalDuration:Au},Xi=function l(t,i,a){var s=t.labels,u=t._recent||Rb,f=t.duration()>=Yi?u.endTime(!1):t._dur,h,p,m;return Rn(i)&&(isNaN(i)||i in s)?(p=i.charAt(0),m=i.substr(-1)==="%",h=i.indexOf("="),p==="<"||p===">"?(h>=0&&(i=i.replace(/=/,"")),(p==="<"?u._start:u.endTime(u._repeat>=0))+(parseFloat(i.substr(1))||0)*(m?(h<0?u:a).totalDuration()/100:1)):h<0?(i in s||(s[i]=f),s[i]):(p=parseFloat(i.charAt(h-1)+i.substr(h+1)),m&&a&&(p=p/100*(Vn(a)?a[0]:a).totalDuration()),h>1?l(t,i.substr(0,h-1),a)+p:f+p)):i==null?f:+i},Mu=function(t,i,a){var s=nr(i[1]),u=(s?2:1)+(t<2?0:1),f=i[u],h,p;if(s&&(f.duration=i[1]),f.parent=a,t){for(h=f,p=a;p&&!("immediateRender"in h);)h=p.vars.defaults||{},p=si(p.vars.inherit)&&p.parent;f.immediateRender=si(h.immediateRender),t<2?f.runBackwards=1:f.startAt=i[u-1]}return new pn(i[0],f,i[u+1])},$r=function(t,i){return t||t===0?i(t):i},Ou=function(t,i,a){return a<t?t:a>i?i:a},Gn=function(t,i){return!Rn(t)||!(i=_b.exec(t))?"":i[1]},Cb=function(t,i,a){return $r(a,function(s){return Ou(t,i,s)})},Pm=[].slice,lM=function(t,i){return t&&Ta(t)&&"length"in t&&(!i&&!t.length||t.length-1 in t&&Ta(t[0]))&&!t.nodeType&&t!==Sa},wb=function(t,i,a){return a===void 0&&(a=[]),t.forEach(function(s){var u;return Rn(s)&&!i||lM(s,1)?(u=a).push.apply(u,Wi(s)):a.push(s)})||a},Wi=function(t,i,a){return je&&!i&&je.selector?je.selector(t):Rn(t)&&!a&&(Nm||!rl())?Pm.call((i||P_).querySelectorAll(t),0):Vn(t)?wb(t,a):lM(t)?Pm.call(t,0):t?[t]:[]},zm=function(t){return t=Wi(t)[0]||bu("Invalid scope")||{},function(i){var a=t.current||t.nativeElement||t;return Wi(i,a.querySelectorAll?a:a===t?bu("Invalid scope")||P_.createElement("div"):t)}},uM=function(t){return t.sort(function(){return .5-Math.random()})},cM=function(t){if(nn(t))return t;var i=Ta(t)?t:{each:t},a=Gs(i.ease),s=i.from||0,u=parseFloat(i.base)||0,f={},h=s>0&&s<1,p=isNaN(s)||h,m=i.axis,_=s,g=s;return Rn(s)?_=g={center:.5,edges:.5,end:1}[s]||0:!h&&p&&(_=s[0],g=s[1]),function(v,M,T){var E=(T||i).length,y=f[E],S,U,N,R,F,I,O,z,A;if(!y){if(A=i.grid==="auto"?0:(i.grid||[1,Yi])[1],!A){for(O=-Yi;O<(O=T[A++].getBoundingClientRect().left)&&A<E;);A<E&&A--}for(y=f[E]=[],S=p?Math.min(A,E)*_-.5:s%A,U=A===Yi?0:p?E*g/A-.5:s/A|0,O=0,z=Yi,I=0;I<E;I++)N=I%A-S,R=U-(I/A|0),y[I]=F=m?Math.abs(m==="y"?R:N):Yx(N*N+R*R),F>O&&(O=F),F<z&&(z=F);s==="random"&&uM(y),y.max=O-z,y.min=z,y.v=E=(parseFloat(i.amount)||parseFloat(i.each)*(A>E?E-1:m?m==="y"?E/A:A:Math.max(A,E/A))||0)*(s==="edges"?-1:1),y.b=E<0?u-E:u,y.u=Gn(i.amount||i.each)||0,a=a&&E<0?Vb(a):a}return E=(y[v]-y.min)/y.max||0,Qe(y.b+(a?a(E):E)*y.v)+y.u}},Im=function(t){var i=Math.pow(10,((t+"").split(".")[1]||"").length);return function(a){var s=Qe(Math.round(parseFloat(a)/t)*t*i);return(s-s%1)/i+(nr(a)?0:Gn(a))}},fM=function(t,i){var a=Vn(t),s,u;return!a&&Ta(t)&&(s=a=t.radius||Yi,t.values?(t=Wi(t.values),(u=!nr(t[0]))&&(s*=s)):t=Im(t.increment)),$r(i,a?nn(t)?function(f){return u=t(f),Math.abs(u-f)<=s?u:f}:function(f){for(var h=parseFloat(u?f.x:f),p=parseFloat(u?f.y:0),m=Yi,_=0,g=t.length,v,M;g--;)u?(v=t[g].x-h,M=t[g].y-p,v=v*v+M*M):v=Math.abs(t[g]-h),v<m&&(m=v,_=g);return _=!s||m<=s?t[_]:f,u||_===f||nr(f)?_:_+Gn(f)}:Im(t))},hM=function(t,i,a,s){return $r(Vn(t)?!i:a===!0?!!(a=0):!s,function(){return Vn(t)?t[~~(Math.random()*t.length)]:(a=a||1e-5)&&(s=a<1?Math.pow(10,(a+"").length-2):1)&&Math.floor(Math.round((t-a/2+Math.random()*(i-t+a*.99))/a)*a*s)/s})},Db=function(){for(var t=arguments.length,i=new Array(t),a=0;a<t;a++)i[a]=arguments[a];return function(s){return i.reduce(function(u,f){return f(u)},s)}},Ub=function(t,i){return function(a){return t(parseFloat(a))+(i||Gn(a))}},Nb=function(t,i,a){return pM(t,i,0,1,a)},dM=function(t,i,a){return $r(a,function(s){return t[~~i(s)]})},Lb=function l(t,i,a){var s=i-t;return Vn(t)?dM(t,l(0,t.length),i):$r(a,function(u){return(s+(u-t)%s)%s+t})},Ob=function l(t,i,a){var s=i-t,u=s*2;return Vn(t)?dM(t,l(0,t.length-1),i):$r(a,function(f){return f=(u+(f-t)%u)%u||0,t+(f>s?u-f:f)})},Ru=function(t){return t.replace(db,function(i){var a=i.indexOf("[")+1,s=i.substring(a||7,a?i.indexOf("]"):i.length-1).split(pb);return hM(a?s:+s[0],a?0:+s[1],+s[2]||1e-5)})},pM=function(t,i,a,s,u){var f=i-t,h=s-a;return $r(u,function(p){return a+((p-t)/f*h||0)})},Pb=function l(t,i,a,s){var u=isNaN(t+i)?0:function(M){return(1-M)*t+M*i};if(!u){var f=Rn(t),h={},p,m,_,g,v;if(a===!0&&(s=1)&&(a=null),f)t={p:t},i={p:i};else if(Vn(t)&&!Vn(i)){for(_=[],g=t.length,v=g-2,m=1;m<g;m++)_.push(l(t[m-1],t[m]));g--,u=function(T){T*=g;var E=Math.min(v,~~T);return _[E](T-E)},a=i}else s||(t=nl(Vn(t)?[]:{},t));if(!_){for(p in i)G_.call(h,t,p,"get",i[p]);u=function(T){return q_(T,h)||(f?t.p:t)}}}return $r(a,u)},Ry=function(t,i,a){var s=t.labels,u=Yi,f,h,p;for(f in s)h=s[f]-i,h<0==!!a&&h&&u>(h=Math.abs(h))&&(p=f,u=h);return p},Ri=function(t,i,a){var s=t.vars,u=s[i],f=je,h=t._ctx,p,m,_;if(u)return p=s[i+"Params"],m=s.callbackScope||t,a&&qr.length&&Kf(),h&&(je=h),_=p?u.apply(m,p):u.call(m),je=f,_},gu=function(t){return jr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!On),t.progress()<1&&Ri(t,"onInterrupt"),t},Zo,mM=[],_M=function(t){if(t)if(t=!t.name&&t.default||t,O_()||t.headless){var i=t.name,a=nn(t),s=i&&!a&&t.init?function(){this._props=[]}:t,u={init:Au,render:q_,add:G_,kill:Jb,modifier:Qb,rawVars:0},f={targetTest:0,get:0,getSetter:k_,aliases:{},register:0};if(rl(),t!==s){if(bi[i])return;Ui(s,Ui(Qf(t,u),f)),nl(s.prototype,nl(u,Qf(t,f))),bi[s.prop=i]=s,t.targetTest&&(Hf.push(s),I_[i]=1),i=(i==="css"?"CSS":i.charAt(0).toUpperCase()+i.substr(1))+"Plugin"}Jx(i,s),t.register&&t.register(hi,s,li)}else mM.push(t)},Xe=255,vu={aqua:[0,Xe,Xe],lime:[0,Xe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Xe],navy:[0,0,128],white:[Xe,Xe,Xe],olive:[128,128,0],yellow:[Xe,Xe,0],orange:[Xe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Xe,0,0],pink:[Xe,192,203],cyan:[0,Xe,Xe],transparent:[Xe,Xe,Xe,0]},Zp=function(t,i,a){return t+=t<0?1:t>1?-1:0,(t*6<1?i+(a-i)*t*6:t<.5?a:t*3<2?i+(a-i)*(2/3-t)*6:i)*Xe+.5|0},gM=function(t,i,a){var s=t?nr(t)?[t>>16,t>>8&Xe,t&Xe]:0:vu.black,u,f,h,p,m,_,g,v,M,T;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),vu[t])s=vu[t];else if(t.charAt(0)==="#"){if(t.length<6&&(u=t.charAt(1),f=t.charAt(2),h=t.charAt(3),t="#"+u+u+f+f+h+h+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&Xe,s&Xe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&Xe,t&Xe]}else if(t.substr(0,3)==="hsl"){if(s=T=t.match(My),!i)p=+s[0]%360/360,m=+s[1]/100,_=+s[2]/100,f=_<=.5?_*(m+1):_+m-_*m,u=_*2-f,s.length>3&&(s[3]*=1),s[0]=Zp(p+1/3,u,f),s[1]=Zp(p,u,f),s[2]=Zp(p-1/3,u,f);else if(~t.indexOf("="))return s=t.match(Zx),a&&s.length<4&&(s[3]=1),s}else s=t.match(My)||vu.transparent;s=s.map(Number)}return i&&!T&&(u=s[0]/Xe,f=s[1]/Xe,h=s[2]/Xe,g=Math.max(u,f,h),v=Math.min(u,f,h),_=(g+v)/2,g===v?p=m=0:(M=g-v,m=_>.5?M/(2-g-v):M/(g+v),p=g===u?(f-h)/M+(f<h?6:0):g===f?(h-u)/M+2:(u-f)/M+4,p*=60),s[0]=~~(p+.5),s[1]=~~(m*100+.5),s[2]=~~(_*100+.5)),a&&s.length<4&&(s[3]=1),s},vM=function(t){var i=[],a=[],s=-1;return t.split(Yr).forEach(function(u){var f=u.match(Wo)||[];i.push.apply(i,f),a.push(s+=f.length+1)}),i.c=a,i},Cy=function(t,i,a){var s="",u=(t+s).match(Yr),f=i?"hsla(":"rgba(",h=0,p,m,_,g;if(!u)return t;if(u=u.map(function(v){return(v=gM(v,i,1))&&f+(i?v[0]+","+v[1]+"%,"+v[2]+"%,"+v[3]:v.join(","))+")"}),a&&(_=vM(t),p=a.c,p.join(s)!==_.c.join(s)))for(m=t.replace(Yr,"1").split(Wo),g=m.length-1;h<g;h++)s+=m[h]+(~p.indexOf(h)?u.shift()||f+"0,0,0,0)":(_.length?_:u.length?u:a).shift());if(!m)for(m=t.split(Yr),g=m.length-1;h<g;h++)s+=m[h]+u[h];return s+m[g]},Yr=(function(){var l="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in vu)l+="|"+t+"\\b";return new RegExp(l+")","gi")})(),zb=/hsl[a]?\(/,SM=function(t){var i=t.join(" "),a;if(Yr.lastIndex=0,Yr.test(i))return a=zb.test(i),t[1]=Cy(t[1],a),t[0]=Cy(t[0],a,vM(t[1])),!0},Cu,Ai=(function(){var l=Date.now,t=500,i=33,a=l(),s=a,u=1e3/240,f=u,h=[],p,m,_,g,v,M,T=function E(y){var S=l()-s,U=y===!0,N,R,F,I;if((S>t||S<0)&&(a+=S-i),s+=S,F=s-a,N=F-f,(N>0||U)&&(I=++g.frame,v=F-g.time*1e3,g.time=F=F/1e3,f+=N+(N>=u?0:u-N),R=1),U||(p=m(E)),R)for(M=0;M<h.length;M++)h[M](F,v,I,y)};return g={time:0,frame:0,tick:function(){T(!0)},deltaRatio:function(y){return v/(1e3/(y||60))},wake:function(){Kx&&(!Nm&&O_()&&(Sa=Nm=window,P_=Sa.document||{},Di.gsap=hi,(Sa.gsapVersions||(Sa.gsapVersions=[])).push(hi.version),Qx(jf||Sa.GreenSockGlobals||!Sa.gsap&&Sa||{}),mM.forEach(_M)),_=typeof requestAnimationFrame<"u"&&requestAnimationFrame,p&&g.sleep(),m=_||function(y){return setTimeout(y,f-g.time*1e3+1|0)},Cu=1,T(2))},sleep:function(){(_?cancelAnimationFrame:clearTimeout)(p),Cu=0,m=Au},lagSmoothing:function(y,S){t=y||1/0,i=Math.min(S||33,t)},fps:function(y){u=1e3/(y||240),f=g.time*1e3+u},add:function(y,S,U){var N=S?function(R,F,I,O){y(R,F,I,O),g.remove(N)}:y;return g.remove(y),h[U?"unshift":"push"](N),rl(),N},remove:function(y,S){~(S=h.indexOf(y))&&h.splice(S,1)&&M>=S&&M--},_listeners:h},g})(),rl=function(){return!Cu&&Ai.wake()},Ee={},Ib=/^[\d.\-M][\d.\-,\s]/,Bb=/["']/g,Fb=function(t){for(var i={},a=t.substr(1,t.length-3).split(":"),s=a[0],u=1,f=a.length,h,p,m;u<f;u++)p=a[u],h=u!==f-1?p.lastIndexOf(","):p.length,m=p.substr(0,h),i[s]=isNaN(m)?m.replace(Bb,"").trim():+m,s=p.substr(h+1).trim();return i},Hb=function(t){var i=t.indexOf("(")+1,a=t.indexOf(")"),s=t.indexOf("(",i);return t.substring(i,~s&&s<a?t.indexOf(")",a+1):a)},Gb=function(t){var i=(t+"").split("("),a=Ee[i[0]];return a&&i.length>1&&a.config?a.config.apply(null,~t.indexOf("{")?[Fb(i[1])]:Hb(t).split(",").map(nM)):Ee._CE&&Ib.test(t)?Ee._CE("",t):a},Vb=function(t){return function(i){return 1-t(1-i)}},Gs=function(t,i){return t&&(nn(t)?t:Ee[t]||Gb(t))||i},qs=function(t,i,a,s){a===void 0&&(a=function(p){return 1-i(1-p)}),s===void 0&&(s=function(p){return p<.5?i(p*2)/2:1-i((1-p)*2)/2});var u={easeIn:i,easeOut:a,easeInOut:s},f;return oi(t,function(h){Ee[h]=Di[h]=u,Ee[f=h.toLowerCase()]=a;for(var p in u)Ee[f+(p==="easeIn"?".in":p==="easeOut"?".out":".inOut")]=Ee[h+"."+p]=u[p]}),u},yM=function(t){return function(i){return i<.5?(1-t(1-i*2))/2:.5+t((i-.5)*2)/2}},jp=function l(t,i,a){var s=i>=1?i:1,u=(a||(t?.3:.45))/(i<1?i:1),f=u/Um*(Math.asin(1/s)||0),h=function(_){return _===1?1:s*Math.pow(2,-10*_)*hb((_-f)*u)+1},p=t==="out"?h:t==="in"?function(m){return 1-h(1-m)}:yM(h);return u=Um/u,p.config=function(m,_){return l(t,m,_)},p},Kp=function l(t,i){i===void 0&&(i=1.70158);var a=function(f){return f?--f*f*((i+1)*f+i)+1:0},s=t==="out"?a:t==="in"?function(u){return 1-a(1-u)}:yM(a);return s.config=function(u){return l(t,u)},s};oi("Linear,Quad,Cubic,Quart,Quint,Strong",function(l,t){var i=t<5?t+1:t;qs(l+",Power"+(i-1),t?function(a){return Math.pow(a,i)}:function(a){return a},function(a){return 1-Math.pow(1-a,i)},function(a){return a<.5?Math.pow(a*2,i)/2:1-Math.pow((1-a)*2,i)/2})});Ee.Linear.easeNone=Ee.none=Ee.Linear.easeIn;qs("Elastic",jp("in"),jp("out"),jp());(function(l,t){var i=1/t,a=2*i,s=2.5*i,u=function(h){return h<i?l*h*h:h<a?l*Math.pow(h-1.5/t,2)+.75:h<s?l*(h-=2.25/t)*h+.9375:l*Math.pow(h-2.625/t,2)+.984375};qs("Bounce",function(f){return 1-u(1-f)},u)})(7.5625,2.75);qs("Expo",function(l){return Math.pow(2,10*(l-1))*l+l*l*l*l*l*l*(1-l)});qs("Circ",function(l){return-(Yx(1-l*l)-1)});qs("Sine",function(l){return l===1?1:-fb(l*ub)+1});qs("Back",Kp("in"),Kp("out"),Kp());Ee.SteppedEase=Ee.steps=Di.SteppedEase={config:function(t,i){t===void 0&&(t=1);var a=1/t,s=t+(i?0:1),u=i?1:0,f=1-Fe;return function(h){return((s*Ou(0,f,h)|0)+u)*a}}};Tu.ease=Ee["quad.out"];oi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(l){return B_+=l+","+l+"Params,"});var xM=function(t,i){this.id=cb++,t._gsap=this,this.target=t,this.harness=i,this.get=i?i.get:tM,this.set=i?i.getSetter:k_},wu=(function(){function l(i){this.vars=i,this._delay=+i.delay||0,(this._repeat=i.repeat===1/0?-2:i.repeat||0)&&(this._rDelay=i.repeatDelay||0,this._yoyo=!!i.yoyo||!!i.yoyoEase),this._ts=1,al(this,+i.duration,1,1),this.data=i.data,je&&(this._ctx=je,je.data.push(this)),Cu||Ai.wake()}var t=l.prototype;return t.delay=function(a){return a||a===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+a-this._delay),this._delay=a,this):this._delay},t.duration=function(a){return arguments.length?this.totalDuration(this._repeat>0?a+(a+this._rDelay)*this._repeat:a):this.totalDuration()&&this._dur},t.totalDuration=function(a){return arguments.length?(this._dirty=0,al(this,this._repeat<0?a:(a-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(a,s){if(rl(),!arguments.length)return this._tTime;var u=this._dp;if(u&&u.smoothChildTiming&&this._ts){for(ch(this,a),!u._dp||u.parent||rM(u,this);u&&u.parent;)u.parent._time!==u._start+(u._ts>=0?u._tTime/u._ts:(u.totalDuration()-u._tTime)/-u._ts)&&u.totalTime(u._tTime,!0),u=u.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&a<this._tDur||this._ts<0&&a>0||!this._tDur&&!a)&&xa(this._dp,this,this._start-this._delay)}return(this._tTime!==a||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===Fe||!this._initted&&this._dur&&a||!a&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=a),eM(this,a,s)),this},t.time=function(a,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),a+by(this))%(this._dur+this._rDelay)||(a?this._dur:0),s):this._time},t.totalProgress=function(a,s){return arguments.length?this.totalTime(this.totalDuration()*a,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(a,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-a:a)+by(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(a,s){var u=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(a-1)*u,s):this._repeat?il(this._tTime,u)+1:1},t.timeScale=function(a,s){if(!arguments.length)return this._rts===-Fe?0:this._rts;if(this._rts===a)return this;var u=this.parent&&this._ts?Jf(this.parent._time,this):this._tTime,f=this._rts<0;this._rts=+a||0,this._ts=this._ps||a===-Fe?0:this._rts;var h=this.totalDuration();return(f!==this._rts<0||u>0&&u<h)&&this.totalTime(Ou(-Math.abs(this._delay),h,u),s!==!1),uh(this),Mb(this)},t.paused=function(a){if(!arguments.length)return this._ps;if(this._ps!==a)if(this._ps=a,a)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{rl(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,u=this.progress()===1&&Math.abs(this._zTime)!==Fe,f;if(u)for(this._tTime-=Fe,f=this._first;f;){if(!f._dur&&f._zTime<0&&f._ts&&f._start<=s+Fe){u=!1;break}f=f._next}this.totalTime(s,u)}return this},t.startTime=function(a){if(arguments.length){this._start=Qe(a);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&xa(s,this,this._start-this._delay),this}return this._start},t.endTime=function(a){return this._start+(si(a)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(a){var s=this.parent||this._dp;return s?a&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Jf(s.rawTime(a),this):this._tTime:this._tTime},t.revert=function(a){a===void 0&&(a=vb);var s=On;return On=a,H_(this)&&(this.timeline&&this.timeline.revert(a),this.totalTime(-.01,a.suppressEvents)),this.data!=="nested"&&a.kill!==!1&&this.kill(),On=s,this},t.globalTime=function(a){for(var s=this,u=arguments.length?a:s.rawTime();s;)u=s._start+u/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(a):u},t.repeat=function(a){return arguments.length?(this._repeat=a===1/0?-2:a,Ay(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(a){if(arguments.length){var s=this._time;return this._rDelay=a,Ay(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(a){return arguments.length?(this._yoyo=a,this):this._yoyo},t.seek=function(a,s){return this.totalTime(Xi(this,a),si(s))},t.restart=function(a,s){return this.play().totalTime(a?-this._delay:0,si(s)),this._dur||(this._zTime=-Fe),this},t.play=function(a,s){return a!=null&&this.seek(a,s),this.reversed(!1).paused(!1)},t.reverse=function(a,s){return a!=null&&this.seek(a||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(a,s){return a!=null&&this.seek(a,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(a){return arguments.length?(!!a!==this.reversed()&&this.timeScale(-this._rts||(a?-Fe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Fe,this},t.isActive=function(){var a=this.parent||this._dp,s=this._start,u;return!!(!a||this._ts&&this._initted&&a.isActive()&&(u=a.rawTime(!0))>=s&&u<this.endTime(!0)-Fe)},t.eventCallback=function(a,s,u){var f=this.vars;return arguments.length>1?(s?(f[a]=s,u&&(f[a+"Params"]=u),a==="onUpdate"&&(this._onUpdate=s)):delete f[a],this):f[a]},t.then=function(a){var s=this,u=s._prom;return new Promise(function(f){var h=nn(a)?a:iM,p=function(){var _=s.then;s.then=null,u&&u(),nn(h)&&(h=h(s))&&(h.then||h===s)&&(s.then=_),f(h),s.then=_};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?p():s._prom=p})},t.kill=function(){gu(this)},l})();Ui(wu.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Fe,_prom:0,_ps:!1,_rts:1});var ri=(function(l){qx(t,l);function t(a,s){var u;return a===void 0&&(a={}),u=l.call(this,a)||this,u.labels={},u.smoothChildTiming=!!a.smoothChildTiming,u.autoRemoveChildren=!!a.autoRemoveChildren,u._sort=si(a.sortChildren),Je&&xa(a.parent||Je,Za(u),s),a.reversed&&u.reverse(),a.paused&&u.paused(!0),a.scrollTrigger&&sM(Za(u),a.scrollTrigger),u}var i=t.prototype;return i.to=function(s,u,f){return Mu(0,arguments,this),this},i.from=function(s,u,f){return Mu(1,arguments,this),this},i.fromTo=function(s,u,f,h){return Mu(2,arguments,this),this},i.set=function(s,u,f){return u.duration=0,u.parent=this,xu(u).repeatDelay||(u.repeat=0),u.immediateRender=!!u.immediateRender,new pn(s,u,Xi(this,f),1),this},i.call=function(s,u,f){return xa(this,pn.delayedCall(0,s,u),f)},i.staggerTo=function(s,u,f,h,p,m,_){return f.duration=u,f.stagger=f.stagger||h,f.onComplete=m,f.onCompleteParams=_,f.parent=this,new pn(s,f,Xi(this,p)),this},i.staggerFrom=function(s,u,f,h,p,m,_){return f.runBackwards=1,xu(f).immediateRender=si(f.immediateRender),this.staggerTo(s,u,f,h,p,m,_)},i.staggerFromTo=function(s,u,f,h,p,m,_,g){return h.startAt=f,xu(h).immediateRender=si(h.immediateRender),this.staggerTo(s,u,h,p,m,_,g)},i.render=function(s,u,f){var h=this._time,p=this._dirty?this.totalDuration():this._tDur,m=this._dur,_=s<=0?0:Qe(s),g=this._zTime<0!=s<0&&(this._initted||!m),v,M,T,E,y,S,U,N,R,F,I,O;if(this!==Je&&_>p&&s>=0&&(_=p),_!==this._tTime||f||g){if(h!==this._time&&m&&(_+=this._time-h,s+=this._time-h),v=_,R=this._start,N=this._ts,S=!N,g&&(m||(h=this._zTime),(s||!u)&&(this._zTime=s)),this._repeat){if(I=this._yoyo,y=m+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(y*100+s,u,f);if(v=Qe(_%y),_===p?(E=this._repeat,v=m):(F=Qe(_/y),E=~~F,E&&E===F&&(v=m,E--),v>m&&(v=m)),F=il(this._tTime,y),!h&&this._tTime&&F!==E&&this._tTime-F*y-this._dur<=0&&(F=E),I&&E&1&&(v=m-v,O=1),E!==F&&!this._lock){var z=I&&F&1,A=z===(I&&E&1);if(E<F&&(z=!z),h=z?0:_%m?m:_,this._lock=1,this.render(h||(O?0:Qe(E*y)),u,!m)._lock=0,this._tTime=_,!u&&this.parent&&Ri(this,"onRepeat"),this.vars.repeatRefresh&&!O&&(this.invalidate()._lock=1,F=E),h&&h!==this._time||S!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(m=this._dur,p=this._tDur,A&&(this._lock=2,h=z?m:-1e-4,this.render(h,!0),this.vars.repeatRefresh&&!O&&this.invalidate()),this._lock=0,!this._ts&&!S)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(U=Ab(this,Qe(h),Qe(v)),U&&(_-=v-(v=U._start))),this._tTime=_,this._time=v,this._act=!!N,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,h=0),!h&&_&&m&&!u&&!F&&(Ri(this,"onStart"),this._tTime!==_))return this;if(v>=h&&s>=0)for(M=this._first;M;){if(T=M._next,(M._act||v>=M._start)&&M._ts&&U!==M){if(M.parent!==this)return this.render(s,u,f);if(M.render(M._ts>0?(v-M._start)*M._ts:(M._dirty?M.totalDuration():M._tDur)+(v-M._start)*M._ts,u,f),v!==this._time||!this._ts&&!S){U=0,T&&(_+=this._zTime=-Fe);break}}M=T}else{M=this._last;for(var C=s<0?s:v;M;){if(T=M._prev,(M._act||C<=M._end)&&M._ts&&U!==M){if(M.parent!==this)return this.render(s,u,f);if(M.render(M._ts>0?(C-M._start)*M._ts:(M._dirty?M.totalDuration():M._tDur)+(C-M._start)*M._ts,u,f||On&&H_(M)),v!==this._time||!this._ts&&!S){U=0,T&&(_+=this._zTime=C?-Fe:Fe);break}}M=T}}if(U&&!u&&(this.pause(),U.render(v>=h?0:-Fe)._zTime=v>=h?1:-1,this._ts))return this._start=R,uh(this),this.render(s,u,f);this._onUpdate&&!u&&Ri(this,"onUpdate",!0),(_===p&&this._tTime>=this.totalDuration()||!_&&h)&&(R===this._start||Math.abs(N)!==Math.abs(this._ts))&&(this._lock||((s||!m)&&(_===p&&this._ts>0||!_&&this._ts<0)&&jr(this,1),!u&&!(s<0&&!h)&&(_||h||!p)&&(Ri(this,_===p&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(_<p&&this.timeScale()>0)&&this._prom())))}return this},i.add=function(s,u){var f=this;if(nr(u)||(u=Xi(this,u,s)),!(s instanceof wu)){if(Vn(s))return s.forEach(function(h){return f.add(h,u)}),this;if(Rn(s))return this.addLabel(s,u);if(nn(s))s=pn.delayedCall(0,s);else return this}return this!==s?xa(this,s,u):this},i.getChildren=function(s,u,f,h){s===void 0&&(s=!0),u===void 0&&(u=!0),f===void 0&&(f=!0),h===void 0&&(h=-Yi);for(var p=[],m=this._first;m;)m._start>=h&&(m instanceof pn?u&&p.push(m):(f&&p.push(m),s&&p.push.apply(p,m.getChildren(!0,u,f)))),m=m._next;return p},i.getById=function(s){for(var u=this.getChildren(1,1,1),f=u.length;f--;)if(u[f].vars.id===s)return u[f]},i.remove=function(s){return Rn(s)?this.removeLabel(s):nn(s)?this.killTweensOf(s):(s.parent===this&&lh(this,s),s===this._recent&&(this._recent=this._last),Hs(this))},i.totalTime=function(s,u){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Qe(Ai.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),l.prototype.totalTime.call(this,s,u),this._forcing=0,this):this._tTime},i.addLabel=function(s,u){return this.labels[s]=Xi(this,u),this},i.removeLabel=function(s){return delete this.labels[s],this},i.addPause=function(s,u,f){var h=pn.delayedCall(0,u||Au,f);return h.data="isPause",this._hasPause=1,xa(this,h,Xi(this,s))},i.removePause=function(s){var u=this._first;for(s=Xi(this,s);u;)u._start===s&&u.data==="isPause"&&jr(u),u=u._next},i.killTweensOf=function(s,u,f){for(var h=this.getTweensOf(s,f),p=h.length;p--;)Vr!==h[p]&&h[p].kill(s,u);return this},i.getTweensOf=function(s,u){for(var f=[],h=Wi(s),p=this._first,m=nr(u),_;p;)p instanceof pn?Sb(p._targets,h)&&(m?(!Vr||p._initted&&p._ts)&&p.globalTime(0)<=u&&p.globalTime(p.totalDuration())>u:!u||p.isActive())&&f.push(p):(_=p.getTweensOf(h,u)).length&&f.push.apply(f,_),p=p._next;return f},i.tweenTo=function(s,u){u=u||{};var f=this,h=Xi(f,s),p=u,m=p.startAt,_=p.onStart,g=p.onStartParams,v=p.immediateRender,M,T=pn.to(f,Ui({ease:u.ease||"none",lazy:!1,immediateRender:!1,time:h,overwrite:"auto",duration:u.duration||Math.abs((h-(m&&"time"in m?m.time:f._time))/f.timeScale())||Fe,onStart:function(){if(f.pause(),!M){var y=u.duration||Math.abs((h-(m&&"time"in m?m.time:f._time))/f.timeScale());T._dur!==y&&al(T,y,0,1).render(T._time,!0,!0),M=1}_&&_.apply(T,g||[])}},u));return v?T.render(0):T},i.tweenFromTo=function(s,u,f){return this.tweenTo(u,Ui({startAt:{time:Xi(this,s)}},f))},i.recent=function(){return this._recent},i.nextLabel=function(s){return s===void 0&&(s=this._time),Ry(this,Xi(this,s))},i.previousLabel=function(s){return s===void 0&&(s=this._time),Ry(this,Xi(this,s),1)},i.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+Fe)},i.shiftChildren=function(s,u,f){f===void 0&&(f=0);var h=this._first,p=this.labels,m;for(s=Qe(s);h;)h._start>=f&&(h._start+=s,h._end+=s),h=h._next;if(u)for(m in p)p[m]>=f&&(p[m]+=s);return Hs(this)},i.invalidate=function(s){var u=this._first;for(this._lock=0;u;)u.invalidate(s),u=u._next;return l.prototype.invalidate.call(this,s)},i.clear=function(s){s===void 0&&(s=!0);for(var u=this._first,f;u;)f=u._next,this.remove(u),u=f;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),Hs(this)},i.totalDuration=function(s){var u=0,f=this,h=f._last,p=Yi,m,_,g;if(arguments.length)return f.timeScale((f._repeat<0?f.duration():f.totalDuration())/(f.reversed()?-s:s));if(f._dirty){for(g=f.parent;h;)m=h._prev,h._dirty&&h.totalDuration(),_=h._start,_>p&&f._sort&&h._ts&&!f._lock?(f._lock=1,xa(f,h,_-h._delay,1)._lock=0):p=_,_<0&&h._ts&&(u-=_,(!g&&!f._dp||g&&g.smoothChildTiming)&&(f._start+=Qe(_/f._ts),f._time-=_,f._tTime-=_),f.shiftChildren(-_,!1,-1/0),p=0),h._end>u&&h._ts&&(u=h._end),h=m;al(f,f===Je&&f._time>u?f._time:u,1,1),f._dirty=0}return f._tDur},t.updateRoot=function(s){if(Je._ts&&(eM(Je,Jf(s,Je)),$x=Ai.frame),Ai.frame>=Ey){Ey+=wi.autoSleep||120;var u=Je._first;if((!u||!u._ts)&&wi.autoSleep&&Ai._listeners.length<2){for(;u&&!u._ts;)u=u._next;u||Ai.sleep()}}},t})(wu);Ui(ri.prototype,{_lock:0,_hasPause:0,_forcing:0});var Xb=function(t,i,a,s,u,f,h){var p=new li(this._pt,t,i,0,1,AM,null,u),m=0,_=0,g,v,M,T,E,y,S,U;for(p.b=a,p.e=s,a+="",s+="",(S=~s.indexOf("random("))&&(s=Ru(s)),f&&(U=[a,s],f(U,t,i),a=U[0],s=U[1]),v=a.match(Yp)||[];g=Yp.exec(s);)T=g[0],E=s.substring(m,g.index),M?M=(M+1)%5:E.substr(-5)==="rgba("&&(M=1),T!==v[_++]&&(y=parseFloat(v[_-1])||0,p._pt={_next:p._pt,p:E||_===1?E:",",s:y,c:T.charAt(1)==="="?Ko(y,T)-y:parseFloat(T)-y,m:M&&M<4?Math.round:0},m=Yp.lastIndex);return p.c=m<s.length?s.substring(m,s.length):"",p.fp=h,(jx.test(s)||S)&&(p.e=0),this._pt=p,p},G_=function(t,i,a,s,u,f,h,p,m,_){nn(s)&&(s=s(u||0,t,f));var g=t[i],v=a!=="get"?a:nn(g)?m?t[i.indexOf("set")||!nn(t["get"+i.substr(3)])?i:"get"+i.substr(3)](m):t[i]():g,M=nn(g)?m?Zb:TM:X_,T;if(Rn(s)&&(~s.indexOf("random(")&&(s=Ru(s)),s.charAt(1)==="="&&(T=Ko(v,s)+(Gn(v)||0),(T||T===0)&&(s=T))),!_||v!==s||Bm)return!isNaN(v*s)&&s!==""?(T=new li(this._pt,t,i,+v||0,s-(v||0),typeof g=="boolean"?Kb:bM,0,M),m&&(T.fp=m),h&&T.modifier(h,this,t),this._pt=T):(!g&&!(i in t)&&z_(i,s),Xb.call(this,t,i,v,s,M,p||wi.stringFilter,m))},kb=function(t,i,a,s,u){if(nn(t)&&(t=Eu(t,u,i,a,s)),!Ta(t)||t.style&&t.nodeType||Vn(t)||Wx(t))return Rn(t)?Eu(t,u,i,a,s):t;var f={},h;for(h in t)f[h]=Eu(t[h],u,i,a,s);return f},MM=function(t,i,a,s,u,f){var h,p,m,_;if(bi[t]&&(h=new bi[t]).init(u,h.rawVars?i[t]:kb(i[t],s,u,f,a),a,s,f)!==!1&&(a._pt=p=new li(a._pt,u,t,0,1,h.render,h,0,h.priority),a!==Zo))for(m=a._ptLookup[a._targets.indexOf(u)],_=h._props.length;_--;)m[h._props[_]]=p;return h},Vr,Bm,V_=function l(t,i,a){var s=t.vars,u=s.ease,f=s.startAt,h=s.immediateRender,p=s.lazy,m=s.onUpdate,_=s.runBackwards,g=s.yoyoEase,v=s.keyframes,M=s.autoRevert,T=t._dur,E=t._startAt,y=t._targets,S=t.parent,U=S&&S.data==="nested"?S.vars.targets:y,N=t._overwrite==="auto"&&!N_,R=t.timeline,F=s.easeReverse||g,I,O,z,A,C,H,at,j,ut,rt,V,tt,Y;if(R&&(!v||!u)&&(u="none"),t._ease=Gs(u,Tu.ease),t._rEase=F&&(Gs(F)||t._ease),t._from=!R&&!!s.runBackwards,t._from&&(t.ratio=1),!R||v&&!s.stagger){if(j=y[0]?Fs(y[0]).harness:0,tt=j&&s[j.prop],I=Qf(s,I_),E&&(E._zTime<0&&E.progress(1),i<0&&_&&h&&!M?E.render(-1,!0):E.revert(_&&T?Ff:gb),E._lazy=0),f){if(jr(t._startAt=pn.set(y,Ui({data:"isStart",overwrite:!1,parent:S,immediateRender:!0,lazy:!E&&si(p),startAt:null,delay:0,onUpdate:m&&function(){return Ri(t,"onUpdate")},stagger:0},f))),t._startAt._dp=0,t._startAt._sat=t,i<0&&(On||!h&&!M)&&t._startAt.revert(Ff),h&&T&&i<=0&&a<=0){i&&(t._zTime=i);return}}else if(_&&T&&!E){if(i&&(h=!1),z=Ui({overwrite:!1,data:"isFromStart",lazy:h&&!E&&si(p),immediateRender:h,stagger:0,parent:S},I),tt&&(z[j.prop]=tt),jr(t._startAt=pn.set(y,z)),t._startAt._dp=0,t._startAt._sat=t,i<0&&(On?t._startAt.revert(Ff):t._startAt.render(-1,!0)),t._zTime=i,!h)l(t._startAt,Fe,Fe);else if(!i)return}for(t._pt=t._ptCache=0,p=T&&si(p)||p&&!T,O=0;O<y.length;O++){if(C=y[O],at=C._gsap||F_(y)[O]._gsap,t._ptLookup[O]=rt={},Lm[at.id]&&qr.length&&Kf(),V=U===y?O:U.indexOf(C),j&&(ut=new j).init(C,tt||I,t,V,U)!==!1&&(t._pt=A=new li(t._pt,C,ut.name,0,1,ut.render,ut,0,ut.priority),ut._props.forEach(function(vt){rt[vt]=A}),ut.priority&&(H=1)),!j||tt)for(z in I)bi[z]&&(ut=MM(z,I,t,V,C,U))?ut.priority&&(H=1):rt[z]=A=G_.call(t,C,z,"get",I[z],V,U,0,s.stringFilter);t._op&&t._op[O]&&t.kill(C,t._op[O]),N&&t._pt&&(Vr=t,Je.killTweensOf(C,rt,t.globalTime(i)),Y=!t.parent,Vr=0),t._pt&&p&&(Lm[at.id]=1)}H&&RM(t),t._onInit&&t._onInit(t)}t._onUpdate=m,t._initted=(!t._op||t._pt)&&!Y,v&&i<=0&&R.render(Yi,!0,!0)},qb=function(t,i,a,s,u,f,h,p){var m=(t._pt&&t._ptCache||(t._ptCache={}))[i],_,g,v,M;if(!m)for(m=t._ptCache[i]=[],v=t._ptLookup,M=t._targets.length;M--;){if(_=v[M][i],_&&_.d&&_.d._pt)for(_=_.d._pt;_&&_.p!==i&&_.fp!==i;)_=_._next;if(!_)return Bm=1,t.vars[i]="+=0",V_(t,h),Bm=0,p?bu(i+" not eligible for reset. Try splitting into individual properties"):1;m.push(_)}for(M=m.length;M--;)g=m[M],_=g._pt||g,_.s=(s||s===0)&&!u?s:_.s+(s||0)+f*_.c,_.c=a-_.s,g.e&&(g.e=sn(a)+Gn(g.e)),g.b&&(g.b=_.s+Gn(g.b))},Yb=function(t,i){var a=t[0]?Fs(t[0]).harness:0,s=a&&a.aliases,u,f,h,p;if(!s)return i;u=nl({},i);for(f in s)if(f in u)for(p=s[f].split(","),h=p.length;h--;)u[p[h]]=u[f];return u},Wb=function(t,i,a,s){var u=i.ease||s||"power1.inOut",f,h;if(Vn(i))h=a[t]||(a[t]=[]),i.forEach(function(p,m){return h.push({t:m/(i.length-1)*100,v:p,e:u})});else for(f in i)h=a[f]||(a[f]=[]),f==="ease"||h.push({t:parseFloat(t),v:i[f],e:u})},Eu=function(t,i,a,s,u){return nn(t)?t.call(i,a,s,u):Rn(t)&&~t.indexOf("random(")?Ru(t):t},th=B_+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",EM={};oi(th+",id,stagger,delay,duration,paused,scrollTrigger",function(l){return EM[l]=1});th=th.split(",");var pn=(function(l){qx(t,l);function t(a,s,u,f){var h;typeof s=="number"&&(u.duration=s,s=u,u=null),h=l.call(this,f?s:xu(s))||this;var p=h.vars,m=p.duration,_=p.delay,g=p.immediateRender,v=p.stagger,M=p.overwrite,T=p.keyframes,E=p.defaults,y=p.scrollTrigger,S=s.parent||Je,U=(Vn(a)||Wx(a)?nr(a[0]):"length"in s)?[a]:Wi(a),N,R,F,I,O,z,A,C;if(h._targets=U.length?F_(U):bu("GSAP target "+a+" not found. https://gsap.com",!wi.nullTargetWarn)||[],h._ptLookup=[],h._overwrite=M,T||v||hf(m)||hf(_)){s=h.vars;var H=s.easeReverse||s.yoyoEase;if(N=h.timeline=new ri({data:"nested",defaults:E||{},targets:S&&S.data==="nested"?S.vars.targets:U}),N.kill(),N.parent=N._dp=Za(h),N._start=0,v||hf(m)||hf(_)){if(I=U.length,A=v&&cM(v),Ta(v))for(O in v)~th.indexOf(O)&&(C||(C={}),C[O]=v[O]);for(R=0;R<I;R++)F=Qf(s,EM),F.stagger=0,H&&(F.easeReverse=H),C&&nl(F,C),z=U[R],F.duration=+Eu(m,Za(h),R,z,U),F.delay=(+Eu(_,Za(h),R,z,U)||0)-h._delay,!v&&I===1&&F.delay&&(h._delay=_=F.delay,h._start+=_,F.delay=0),N.to(z,F,A?A(R,z,U):0),N._ease=Ee.none;N.duration()?m=_=0:h.timeline=0}else if(T){xu(Ui(N.vars.defaults,{ease:"none"})),N._ease=Gs(T.ease||s.ease||"none");var at=0,j,ut,rt;if(Vn(T))T.forEach(function(V){return N.to(U,V,">")}),N.duration();else{F={};for(O in T)O==="ease"||O==="easeEach"||Wb(O,T[O],F,T.easeEach);for(O in F)for(j=F[O].sort(function(V,tt){return V.t-tt.t}),at=0,R=0;R<j.length;R++)ut=j[R],rt={ease:ut.e,duration:(ut.t-(R?j[R-1].t:0))/100*m},rt[O]=ut.v,N.to(U,rt,at),at+=rt.duration;N.duration()<m&&N.to({},{duration:m-N.duration()})}}m||h.duration(m=N.duration())}else h.timeline=0;return M===!0&&!N_&&(Vr=Za(h),Je.killTweensOf(U),Vr=0),xa(S,Za(h),u),s.reversed&&h.reverse(),s.paused&&h.paused(!0),(g||!m&&!T&&h._start===Qe(S._time)&&si(g)&&Eb(Za(h))&&S.data!=="nested")&&(h._tTime=-Fe,h.render(Math.max(0,-_)||0)),y&&sM(Za(h),y),h}var i=t.prototype;return i.render=function(s,u,f){var h=this._time,p=this._tDur,m=this._dur,_=s<0,g=s>p-Fe&&!_?p:s<Fe?0:s,v,M,T,E,y,S,U,N;if(!m)bb(this,s,u,f);else if(g!==this._tTime||!s||f||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==_||this._lazy){if(v=g,N=this.timeline,this._repeat){if(E=m+this._rDelay,this._repeat<-1&&_)return this.totalTime(E*100+s,u,f);if(v=Qe(g%E),g===p?(T=this._repeat,v=m):(y=Qe(g/E),T=~~y,T&&T===y?(v=m,T--):v>m&&(v=m)),S=this._yoyo&&T&1,S&&(v=m-v),y=il(this._tTime,E),v===h&&!f&&this._initted&&T===y)return this._tTime=g,this;T!==y&&this.vars.repeatRefresh&&!S&&!this._lock&&v!==E&&this._initted&&(this._lock=f=1,this.render(Qe(E*T),!0).invalidate()._lock=0)}if(!this._initted){if(oM(this,_?s:v,f,u,g))return this._tTime=0,this;if(h!==this._time&&!(f&&this.vars.repeatRefresh&&T!==y))return this;if(m!==this._dur)return this.render(s,u,f)}if(this._rEase){var R=v<h;if(R!==this._inv){var F=R?h:m-h;this._inv=R,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=h,this._invRecip=F?(R?-1:1)/F:0,this._invScale=R?-this.ratio:1-this.ratio,this._invEase=R?this._rEase:this._ease}this.ratio=U=this._invRatio+this._invScale*this._invEase((v-this._invTime)*this._invRecip)}else this.ratio=U=this._ease(v/m);if(this._from&&(this.ratio=U=1-U),this._tTime=g,this._time=v,!this._act&&this._ts&&(this._act=1,this._lazy=0),!h&&g&&!u&&!y&&(Ri(this,"onStart"),this._tTime!==g))return this;for(M=this._pt;M;)M.r(U,M.d),M=M._next;N&&N.render(s<0?s:N._dur*N._ease(v/this._dur),u,f)||this._startAt&&(this._zTime=s),this._onUpdate&&!u&&(_&&Om(this,s,u,f),Ri(this,"onUpdate")),this._repeat&&T!==y&&this.vars.onRepeat&&!u&&this.parent&&Ri(this,"onRepeat"),(g===this._tDur||!g)&&this._tTime===g&&(_&&!this._onUpdate&&Om(this,s,!0,!0),(s||!m)&&(g===this._tDur&&this._ts>0||!g&&this._ts<0)&&jr(this,1),!u&&!(_&&!h)&&(g||h||S)&&(Ri(this,g===p?"onComplete":"onReverseComplete",!0),this._prom&&!(g<p&&this.timeScale()>0)&&this._prom()))}return this},i.targets=function(){return this._targets},i.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),l.prototype.invalidate.call(this,s)},i.resetTo=function(s,u,f,h,p){Cu||Ai.wake(),this._ts||this.play();var m=Math.min(this._dur,(this._dp._time-this._start)*this._ts),_;return this._initted||V_(this,m),_=this._ease(m/this._dur),qb(this,s,u,f,h,_,m,p)?this.resetTo(s,u,f,h,1):(ch(this,0),this.parent||aM(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},i.kill=function(s,u){if(u===void 0&&(u="all"),!s&&(!u||u==="all"))return this._lazy=this._pt=0,this.parent?gu(this):this.scrollTrigger&&this.scrollTrigger.kill(!!On),this;if(this.timeline){var f=this.timeline.totalDuration();return this.timeline.killTweensOf(s,u,Vr&&Vr.vars.overwrite!==!0)._first||gu(this),this.parent&&f!==this.timeline.totalDuration()&&al(this,this._dur*this.timeline._tDur/f,0,1),this}var h=this._targets,p=s?Wi(s):h,m=this._ptLookup,_=this._pt,g,v,M,T,E,y,S;if((!u||u==="all")&&xb(h,p))return u==="all"&&(this._pt=0),gu(this);for(g=this._op=this._op||[],u!=="all"&&(Rn(u)&&(E={},oi(u,function(U){return E[U]=1}),u=E),u=Yb(h,u)),S=h.length;S--;)if(~p.indexOf(h[S])){v=m[S],u==="all"?(g[S]=u,T=v,M={}):(M=g[S]=g[S]||{},T=u);for(E in T)y=v&&v[E],y&&((!("kill"in y.d)||y.d.kill(E)===!0)&&lh(this,y,"_pt"),delete v[E]),M!=="all"&&(M[E]=1)}return this._initted&&!this._pt&&_&&gu(this),this},t.to=function(s,u){return new t(s,u,arguments[2])},t.from=function(s,u){return Mu(1,arguments)},t.delayedCall=function(s,u,f,h){return new t(u,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:u,onReverseComplete:u,onCompleteParams:f,onReverseCompleteParams:f,callbackScope:h})},t.fromTo=function(s,u,f){return Mu(2,arguments)},t.set=function(s,u){return u.duration=0,u.repeatDelay||(u.repeat=0),new t(s,u)},t.killTweensOf=function(s,u,f){return Je.killTweensOf(s,u,f)},t})(wu);Ui(pn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});oi("staggerTo,staggerFrom,staggerFromTo",function(l){pn[l]=function(){var t=new ri,i=Pm.call(arguments,0);return i.splice(l==="staggerFromTo"?5:4,0,0),t[l].apply(t,i)}});var X_=function(t,i,a){return t[i]=a},TM=function(t,i,a){return t[i](a)},Zb=function(t,i,a,s){return t[i](s.fp,a)},jb=function(t,i,a){return t.setAttribute(i,a)},k_=function(t,i){return nn(t[i])?TM:L_(t[i])&&t.setAttribute?jb:X_},bM=function(t,i){return i.set(i.t,i.p,Math.round((i.s+i.c*t)*1e6)/1e6,i)},Kb=function(t,i){return i.set(i.t,i.p,!!(i.s+i.c*t),i)},AM=function(t,i){var a=i._pt,s="";if(!t&&i.b)s=i.b;else if(t===1&&i.e)s=i.e;else{for(;a;)s=a.p+(a.m?a.m(a.s+a.c*t):Math.round((a.s+a.c*t)*1e4)/1e4)+s,a=a._next;s+=i.c}i.set(i.t,i.p,s,i)},q_=function(t,i){for(var a=i._pt;a;)a.r(t,a.d),a=a._next},Qb=function(t,i,a,s){for(var u=this._pt,f;u;)f=u._next,u.p===s&&u.modifier(t,i,a),u=f},Jb=function(t){for(var i=this._pt,a,s;i;)s=i._next,i.p===t&&!i.op||i.op===t?lh(this,i,"_pt"):i.dep||(a=1),i=s;return!a},$b=function(t,i,a,s){s.mSet(t,i,s.m.call(s.tween,a,s.mt),s)},RM=function(t){for(var i=t._pt,a,s,u,f;i;){for(a=i._next,s=u;s&&s.pr>i.pr;)s=s._next;(i._prev=s?s._prev:f)?i._prev._next=i:u=i,(i._next=s)?s._prev=i:f=i,i=a}t._pt=u},li=(function(){function l(i,a,s,u,f,h,p,m,_){this.t=a,this.s=u,this.c=f,this.p=s,this.r=h||bM,this.d=p||this,this.set=m||X_,this.pr=_||0,this._next=i,i&&(i._prev=this)}var t=l.prototype;return t.modifier=function(a,s,u){this.mSet=this.mSet||this.set,this.set=$b,this.m=a,this.mt=u,this.tween=s},l})();oi(B_+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(l){return I_[l]=1});Di.TweenMax=Di.TweenLite=pn;Di.TimelineLite=Di.TimelineMax=ri;Je=new ri({sortChildren:!1,defaults:Tu,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});wi.stringFilter=SM;var Vs=[],Gf={},tA=[],wy=0,eA=0,Qp=function(t){return(Gf[t]||tA).map(function(i){return i()})},Du=function(){var t=Date.now(),i=[];t-wy>2&&(Qp("matchMediaInit"),Vs.forEach(function(a){var s=a.queries,u=a.conditions,f,h,p,m;for(h in s)f=Sa.matchMedia(s[h]).matches,f&&(p=1),f!==u[h]&&(u[h]=f,m=1);m&&(a.revert(),p&&i.push(a))}),Qp("matchMediaRevert"),i.forEach(function(a){return a.onMatch(a,function(s){return a.add(null,s)})}),wy=t,Qp("matchMedia"))},CM=(function(){function l(i,a){this.selector=a&&zm(a),this.data=[],this._r=[],this.isReverted=!1,this.id=eA++,i&&this.add(i)}var t=l.prototype;return t.add=function(a,s,u){nn(a)&&(u=s,s=a,a=nn);var f=this,h=function(){var m=je,_=f.selector,g;return m&&m!==f&&m.data.push(f),u&&(f.selector=zm(u)),je=f,g=s.apply(f,arguments),nn(g)&&f._r.push(g),je=m,f.selector=_,f.isReverted=!1,g};return f.last=h,a===nn?h(f,function(p){return f.add(null,p)}):a?f[a]=h:h},t.ignore=function(a){var s=je;je=null,a(this),je=s},t.getTweens=function(){var a=[];return this.data.forEach(function(s){return s instanceof l?a.push.apply(a,s.getTweens()):s instanceof pn&&!(s.parent&&s.parent.data==="nested")&&a.push(s)}),a},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(a,s){var u=this;if(a?(function(){for(var h=u.getTweens(),p=u.data.length,m;p--;)m=u.data[p],m.data==="isFlip"&&(m.revert(),m.getChildren(!0,!0,!1).forEach(function(_){return h.splice(h.indexOf(_),1)}));for(h.map(function(_){return{g:_._dur||_._delay||_._sat&&!_._sat.vars.immediateRender?_.globalTime(0):-1/0,t:_}}).sort(function(_,g){return g.g-_.g||-1/0}).forEach(function(_){return _.t.revert(a)}),p=u.data.length;p--;)m=u.data[p],m instanceof ri?m.data!=="nested"&&(m.scrollTrigger&&m.scrollTrigger.revert(),m.kill()):!(m instanceof pn)&&m.revert&&m.revert(a);u._r.forEach(function(_){return _(a,u)}),u.isReverted=!0})():this.data.forEach(function(h){return h.kill&&h.kill()}),this.clear(),s){for(var f=Vs.length;f--;)Vs[f].id===this.id&&Vs.splice(f,1);this._mqs&&this._mqs.forEach(function(h){return h.removeListener?h.removeListener(Du):h.removeEventListener("change",Du)}),this._mqs=null}},t.revert=function(a){this.kill(a||{})},l})(),nA=(function(){function l(i){this.contexts=[],this.scope=i,je&&je.data.push(this)}var t=l.prototype;return t.add=function(a,s,u){Ta(a)||(a={matches:a});var f=new CM(0,u||this.scope),h=f.conditions={},p,m,_;je&&!f.selector&&(f.selector=je.selector),this.contexts.push(f),s=f.add("onMatch",s),f.queries=a;for(m in a)m==="all"?_=1:(p=Sa.matchMedia(a[m]),p&&(Vs.indexOf(f)<0&&Vs.push(f),(h[m]=p.matches)&&(_=1),p.addListener?p.addListener(Du):p.addEventListener("change",Du),(f._mqs||(f._mqs=[])).push(p)));return _&&s(f,function(g){return f.add(null,g)}),this},t.revert=function(a){this.kill(a||{})},t.kill=function(a){this.contexts.forEach(function(s){return s.kill(a,!0)})},l})(),eh={registerPlugin:function(){for(var t=arguments.length,i=new Array(t),a=0;a<t;a++)i[a]=arguments[a];i.forEach(function(s){return _M(s)})},timeline:function(t){return new ri(t)},getTweensOf:function(t,i){return Je.getTweensOf(t,i)},getProperty:function(t,i,a,s){Rn(t)&&(t=Wi(t)[0]);var u=Fs(t||{}).get,f=a?iM:nM;return a==="native"&&(a=""),t&&(i?f((bi[i]&&bi[i].get||u)(t,i,a,s)):function(h,p,m){return f((bi[h]&&bi[h].get||u)(t,h,p,m))})},quickSetter:function(t,i,a){if(t=Wi(t),t.length>1){var s=t.map(function(_){return hi.quickSetter(_,i,a)}),u=s.length;return function(_){for(var g=u;g--;)s[g](_)}}t=t[0]||{};var f=bi[i],h=Fs(t),p=h.harness&&(h.harness.aliases||{})[i]||i,m=f?function(_){var g=new f;Zo._pt=0,g.init(t,a?_+a:_,Zo,0,[t]),g.render(1,g),Zo._pt&&q_(1,Zo)}:h.set(t,p);return f?m:function(_){return m(t,p,a?_+a:_,h,1)}},quickTo:function(t,i,a){var s,u=hi.to(t,Ui((s={},s[i]="+=0.1",s.paused=!0,s.stagger=0,s),a||{})),f=function(p,m,_){return u.resetTo(i,p,m,_)};return f.tween=u,f},isTweening:function(t){return Je.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Gs(t.ease,Tu.ease)),Ty(Tu,t||{})},config:function(t){return Ty(wi,t||{})},registerEffect:function(t){var i=t.name,a=t.effect,s=t.plugins,u=t.defaults,f=t.extendTimeline;(s||"").split(",").forEach(function(h){return h&&!bi[h]&&!Di[h]&&bu(i+" effect requires "+h+" plugin.")}),Wp[i]=function(h,p,m){return a(Wi(h),Ui(p||{},u),m)},f&&(ri.prototype[i]=function(h,p,m){return this.add(Wp[i](h,Ta(p)?p:(m=p)&&{},this),m)})},registerEase:function(t,i){Ee[t]=Gs(i)},parseEase:function(t,i){return arguments.length?Gs(t,i):Ee},getById:function(t){return Je.getById(t)},exportRoot:function(t,i){t===void 0&&(t={});var a=new ri(t),s,u;for(a.smoothChildTiming=si(t.smoothChildTiming),Je.remove(a),a._dp=0,a._time=a._tTime=Je._time,s=Je._first;s;)u=s._next,(i||!(!s._dur&&s instanceof pn&&s.vars.onComplete===s._targets[0]))&&xa(a,s,s._start-s._delay),s=u;return xa(Je,a,0),a},context:function(t,i){return t?new CM(t,i):je},matchMedia:function(t){return new nA(t)},matchMediaRefresh:function(){return Vs.forEach(function(t){var i=t.conditions,a,s;for(s in i)i[s]&&(i[s]=!1,a=1);a&&t.revert()})||Du()},addEventListener:function(t,i){var a=Gf[t]||(Gf[t]=[]);~a.indexOf(i)||a.push(i)},removeEventListener:function(t,i){var a=Gf[t],s=a&&a.indexOf(i);s>=0&&a.splice(s,1)},utils:{wrap:Lb,wrapYoyo:Ob,distribute:cM,random:hM,snap:fM,normalize:Nb,getUnit:Gn,clamp:Cb,splitColor:gM,toArray:Wi,selector:zm,mapRange:pM,pipe:Db,unitize:Ub,interpolate:Pb,shuffle:uM},install:Qx,effects:Wp,ticker:Ai,updateRoot:ri.updateRoot,plugins:bi,globalTimeline:Je,core:{PropTween:li,globals:Jx,Tween:pn,Timeline:ri,Animation:wu,getCache:Fs,_removeLinkedListItem:lh,reverting:function(){return On},context:function(t){return t&&je&&(je.data.push(t),t._ctx=je),je},suppressOverwrites:function(t){return N_=t}}};oi("to,from,fromTo,delayedCall,set,killTweensOf",function(l){return eh[l]=pn[l]});Ai.add(ri.updateRoot);Zo=eh.to({},{duration:0});var iA=function(t,i){for(var a=t._pt;a&&a.p!==i&&a.op!==i&&a.fp!==i;)a=a._next;return a},aA=function(t,i){var a=t._targets,s,u,f;for(s in i)for(u=a.length;u--;)f=t._ptLookup[u][s],f&&(f=f.d)&&(f._pt&&(f=iA(f,s)),f&&f.modifier&&f.modifier(i[s],t,a[u],s))},Jp=function(t,i){return{name:t,headless:1,rawVars:1,init:function(s,u,f){f._onInit=function(h){var p,m;if(Rn(u)&&(p={},oi(u,function(_){return p[_]=1}),u=p),i){p={};for(m in u)p[m]=i(u[m]);u=p}aA(h,u)}}}},hi=eh.registerPlugin({name:"attr",init:function(t,i,a,s,u){var f,h,p;this.tween=a;for(f in i)p=t.getAttribute(f)||"",h=this.add(t,"setAttribute",(p||0)+"",i[f],s,u,0,0,f),h.op=f,h.b=p,this._props.push(f)},render:function(t,i){for(var a=i._pt;a;)On?a.set(a.t,a.p,a.b,a):a.r(t,a.d),a=a._next}},{name:"endArray",headless:1,init:function(t,i){for(var a=i.length;a--;)this.add(t,a,t[a]||0,i[a],0,0,0,0,0,1)}},Jp("roundProps",Im),Jp("modifiers"),Jp("snap",fM))||eh;pn.version=ri.version=hi.version="3.15.1";Kx=1;O_()&&rl();Ee.Power0;Ee.Power1;Ee.Power2;Ee.Power3;Ee.Power4;Ee.Linear;Ee.Quad;Ee.Cubic;Ee.Quart;Ee.Quint;Ee.Strong;Ee.Elastic;Ee.Back;Ee.SteppedEase;Ee.Bounce;Ee.Sine;Ee.Expo;Ee.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Dy,Xr,Qo,Y_,zs,Uy,W_,rA=function(){return typeof window<"u"},ir={},Us=180/Math.PI,Jo=Math.PI/180,No=Math.atan2,Ny=1e8,Z_=/([A-Z])/g,sA=/(left|right|width|margin|padding|x)/i,oA=/[\s,\(]\S/,Ma={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Fm=function(t,i){return i.set(i.t,i.p,Math.round((i.s+i.c*t)*1e4)/1e4+i.u,i)},lA=function(t,i){return i.set(i.t,i.p,t===1?i.e:Math.round((i.s+i.c*t)*1e4)/1e4+i.u,i)},uA=function(t,i){return i.set(i.t,i.p,t?Math.round((i.s+i.c*t)*1e4)/1e4+i.u:i.b,i)},cA=function(t,i){return i.set(i.t,i.p,t===1?i.e:t?Math.round((i.s+i.c*t)*1e4)/1e4+i.u:i.b,i)},fA=function(t,i){var a=i.s+i.c*t;i.set(i.t,i.p,~~(a+(a<0?-.5:.5))+i.u,i)},wM=function(t,i){return i.set(i.t,i.p,t?i.e:i.b,i)},DM=function(t,i){return i.set(i.t,i.p,t!==1?i.b:i.e,i)},hA=function(t,i,a){return t.style[i]=a},dA=function(t,i,a){return t.style.setProperty(i,a)},pA=function(t,i,a){return t._gsap[i]=a},mA=function(t,i,a){return t._gsap.scaleX=t._gsap.scaleY=a},_A=function(t,i,a,s,u){var f=t._gsap;f.scaleX=f.scaleY=a,f.renderTransform(u,f)},gA=function(t,i,a,s,u){var f=t._gsap;f[i]=a,f.renderTransform(u,f)},$e="transform",ui=$e+"Origin",vA=function l(t,i){var a=this,s=this.target,u=s.style,f=s._gsap;if(t in ir&&u){if(this.tfm=this.tfm||{},t!=="transform")t=Ma[t]||t,~t.indexOf(",")?t.split(",").forEach(function(h){return a.tfm[h]=ja(s,h)}):this.tfm[t]=f.x?f[t]:ja(s,t),t===ui&&(this.tfm.zOrigin=f.zOrigin);else return Ma.transform.split(",").forEach(function(h){return l.call(a,h,i)});if(this.props.indexOf($e)>=0)return;f.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(ui,i,"")),t=$e}(u||i)&&this.props.push(t,i,u[t])},UM=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},SA=function(){var t=this.props,i=this.target,a=i.style,s=i._gsap,u,f;for(u=0;u<t.length;u+=3)t[u+1]?t[u+1]===2?i[t[u]](t[u+2]):i[t[u]]=t[u+2]:t[u+2]?a[t[u]]=t[u+2]:a.removeProperty(t[u].substr(0,2)==="--"?t[u]:t[u].replace(Z_,"-$1").toLowerCase());if(this.tfm){for(f in this.tfm)s[f]=this.tfm[f];s.svg&&(s.renderTransform(),i.setAttribute("data-svg-origin",this.svgo||"")),u=W_(),(!u||!u.isStart)&&!a[$e]&&(UM(a),s.zOrigin&&a[ui]&&(a[ui]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},NM=function(t,i){var a={target:t,props:[],revert:SA,save:vA};return t._gsap||hi.core.getCache(t),i&&t.style&&t.nodeType&&i.split(",").forEach(function(s){return a.save(s)}),a},LM,Hm=function(t,i){var a=Xr.createElementNS?Xr.createElementNS((i||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Xr.createElement(t);return a&&a.style?a:Xr.createElement(t)},Ci=function l(t,i,a){var s=getComputedStyle(t);return s[i]||s.getPropertyValue(i.replace(Z_,"-$1").toLowerCase())||s.getPropertyValue(i)||!a&&l(t,sl(i)||i,1)||""},Ly="O,Moz,ms,Ms,Webkit".split(","),sl=function(t,i,a){var s=i||zs,u=s.style,f=5;if(t in u&&!a)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);f--&&!(Ly[f]+t in u););return f<0?null:(f===3?"ms":f>=0?Ly[f]:"")+t},Gm=function(){rA()&&window.document&&(Dy=window,Xr=Dy.document,Qo=Xr.documentElement,zs=Hm("div")||{style:{}},Hm("div"),$e=sl($e),ui=$e+"Origin",zs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",LM=!!sl("perspective"),W_=hi.core.reverting,Y_=1)},Oy=function(t){var i=t.ownerSVGElement,a=Hm("svg",i&&i.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=t.cloneNode(!0),u;s.style.display="block",a.appendChild(s),Qo.appendChild(a);try{u=s.getBBox()}catch{}return a.removeChild(s),Qo.removeChild(a),u},Py=function(t,i){for(var a=i.length;a--;)if(t.hasAttribute(i[a]))return t.getAttribute(i[a])},OM=function(t){var i,a;try{i=t.getBBox()}catch{i=Oy(t),a=1}return i&&(i.width||i.height)||a||(i=Oy(t)),i&&!i.width&&!i.x&&!i.y?{x:+Py(t,["x","cx","x1"])||0,y:+Py(t,["y","cy","y1"])||0,width:0,height:0}:i},PM=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&OM(t))},Kr=function(t,i){if(i){var a=t.style,s;i in ir&&i!==ui&&(i=$e),a.removeProperty?(s=i.substr(0,2),(s==="ms"||i.substr(0,6)==="webkit")&&(i="-"+i),a.removeProperty(s==="--"?i:i.replace(Z_,"-$1").toLowerCase())):a.removeAttribute(i)}},kr=function(t,i,a,s,u,f){var h=new li(t._pt,i,a,0,1,f?DM:wM);return t._pt=h,h.b=s,h.e=u,t._props.push(a),h},zy={deg:1,rad:1,turn:1},yA={grid:1,flex:1},Qr=function l(t,i,a,s){var u=parseFloat(a)||0,f=(a+"").trim().substr((u+"").length)||"px",h=zs.style,p=sA.test(i),m=t.tagName.toLowerCase()==="svg",_=(m?"client":"offset")+(p?"Width":"Height"),g=100,v=s==="px",M=s==="%",T,E,y,S;if(s===f||!u||zy[s]||zy[f])return u;if(f!=="px"&&!v&&(u=l(t,i,a,"px")),S=t.getCTM&&PM(t),(M||f==="%")&&(ir[i]||~i.indexOf("adius")))return T=S?t.getBBox()[p?"width":"height"]:t[_],sn(M?u/T*g:u/100*T);if(h[p?"width":"height"]=g+(v?f:s),E=s!=="rem"&&~i.indexOf("adius")||s==="em"&&t.appendChild&&!m?t:t.parentNode,S&&(E=(t.ownerSVGElement||{}).parentNode),(!E||E===Xr||!E.appendChild)&&(E=Xr.body),y=E._gsap,y&&M&&y.width&&p&&y.time===Ai.time&&!y.uncache)return sn(u/y.width*g);if(M&&(i==="height"||i==="width")){var U=t.style[i];t.style[i]=g+s,T=t[_],U?t.style[i]=U:Kr(t,i)}else(M||f==="%")&&!yA[Ci(E,"display")]&&(h.position=Ci(t,"position")),E===t&&(h.position="static"),E.appendChild(zs),T=zs[_],E.removeChild(zs),h.position="absolute";return p&&M&&(y=Fs(E),y.time=Ai.time,y.width=E[_]),sn(v?T*u/g:T&&u?g/T*u:0)},ja=function(t,i,a,s){var u;return Y_||Gm(),i in Ma&&i!=="transform"&&(i=Ma[i],~i.indexOf(",")&&(i=i.split(",")[0])),ir[i]&&i!=="transform"?(u=Nu(t,s),u=i!=="transformOrigin"?u[i]:u.svg?u.origin:ih(Ci(t,ui))+" "+u.zOrigin+"px"):(u=t.style[i],(!u||u==="auto"||s||~(u+"").indexOf("calc("))&&(u=nh[i]&&nh[i](t,i,a)||Ci(t,i)||tM(t,i)||(i==="opacity"?1:0))),a&&!~(u+"").trim().indexOf(" ")?Qr(t,i,u,a)+a:u},xA=function(t,i,a,s){if(!a||a==="none"){var u=sl(i,t,1),f=u&&Ci(t,u,1);f&&f!==a?(i=u,a=f):i==="borderColor"&&(a=Ci(t,"borderTopColor"))}var h=new li(this._pt,t.style,i,0,1,AM),p=0,m=0,_,g,v,M,T,E,y,S,U,N,R,F;if(h.b=a,h.e=s,a+="",s+="",s.substring(0,6)==="var(--"&&(s=Ci(t,s.substring(4,s.indexOf(")")))),s==="auto"&&(E=t.style[i],t.style[i]=s,s=Ci(t,i)||s,E?t.style[i]=E:Kr(t,i)),_=[a,s],SM(_),a=_[0],s=_[1],v=a.match(Wo)||[],F=s.match(Wo)||[],F.length){for(;g=Wo.exec(s);)y=g[0],U=s.substring(p,g.index),T?T=(T+1)%5:(U.substr(-5)==="rgba("||U.substr(-5)==="hsla(")&&(T=1),y!==(E=v[m++]||"")&&(M=parseFloat(E)||0,R=E.substr((M+"").length),y.charAt(1)==="="&&(y=Ko(M,y)+R),S=parseFloat(y),N=y.substr((S+"").length),p=Wo.lastIndex-N.length,N||(N=N||wi.units[i]||R,p===s.length&&(s+=N,h.e+=N)),R!==N&&(M=Qr(t,i,E,N)||0),h._pt={_next:h._pt,p:U||m===1?U:",",s:M,c:S-M,m:T&&T<4||i==="zIndex"?Math.round:0});h.c=p<s.length?s.substring(p,s.length):""}else h.r=i==="display"&&s==="none"?DM:wM;return jx.test(s)&&(h.e=0),this._pt=h,h},Iy={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},MA=function(t){var i=t.split(" "),a=i[0],s=i[1]||"50%";return(a==="top"||a==="bottom"||s==="left"||s==="right")&&(t=a,a=s,s=t),i[0]=Iy[a]||a,i[1]=Iy[s]||s,i.join(" ")},EA=function(t,i){if(i.tween&&i.tween._time===i.tween._dur){var a=i.t,s=a.style,u=i.u,f=a._gsap,h,p,m;if(u==="all"||u===!0)s.cssText="",p=1;else for(u=u.split(","),m=u.length;--m>-1;)h=u[m],ir[h]&&(p=1,h=h==="transformOrigin"?ui:$e),Kr(a,h);p&&(Kr(a,$e),f&&(f.svg&&a.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",Nu(a,1),f.uncache=1,UM(s)))}},nh={clearProps:function(t,i,a,s,u){if(u.data!=="isFromStart"){var f=t._pt=new li(t._pt,i,a,0,0,EA);return f.u=s,f.pr=-10,f.tween=u,t._props.push(a),1}}},Uu=[1,0,0,1,0,0],zM={},IM=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},By=function(t){var i=Ci(t,$e);return IM(i)?Uu:i.substr(7).match(Zx).map(sn)},j_=function(t,i){var a=t._gsap||Fs(t),s=t.style,u=By(t),f,h,p,m;return a.svg&&t.getAttribute("transform")?(p=t.transform.baseVal.consolidate().matrix,u=[p.a,p.b,p.c,p.d,p.e,p.f],u.join(",")==="1,0,0,1,0,0"?Uu:u):(u===Uu&&!t.offsetParent&&t!==Qo&&!a.svg&&(p=s.display,s.display="block",f=t.parentNode,(!f||!t.offsetParent&&!t.getBoundingClientRect().width)&&(m=1,h=t.nextElementSibling,Qo.appendChild(t)),u=By(t),p?s.display=p:Kr(t,"display"),m&&(h?f.insertBefore(t,h):f?f.appendChild(t):Qo.removeChild(t))),i&&u.length>6?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)},Vm=function(t,i,a,s,u,f){var h=t._gsap,p=u||j_(t,!0),m=h.xOrigin||0,_=h.yOrigin||0,g=h.xOffset||0,v=h.yOffset||0,M=p[0],T=p[1],E=p[2],y=p[3],S=p[4],U=p[5],N=i.split(" "),R=parseFloat(N[0])||0,F=parseFloat(N[1])||0,I,O,z,A;a?p!==Uu&&(O=M*y-T*E)&&(z=R*(y/O)+F*(-E/O)+(E*U-y*S)/O,A=R*(-T/O)+F*(M/O)-(M*U-T*S)/O,R=z,F=A):(I=OM(t),R=I.x+(~N[0].indexOf("%")?R/100*I.width:R),F=I.y+(~(N[1]||N[0]).indexOf("%")?F/100*I.height:F)),s||s!==!1&&h.smooth?(S=R-m,U=F-_,h.xOffset=g+(S*M+U*E)-S,h.yOffset=v+(S*T+U*y)-U):h.xOffset=h.yOffset=0,h.xOrigin=R,h.yOrigin=F,h.smooth=!!s,h.origin=i,h.originIsAbsolute=!!a,t.style[ui]="0px 0px",f&&(kr(f,h,"xOrigin",m,R),kr(f,h,"yOrigin",_,F),kr(f,h,"xOffset",g,h.xOffset),kr(f,h,"yOffset",v,h.yOffset)),t.setAttribute("data-svg-origin",R+" "+F)},Nu=function(t,i){var a=t._gsap||new xM(t);if("x"in a&&!i&&!a.uncache)return a;var s=t.style,u=a.scaleX<0,f="px",h="deg",p=getComputedStyle(t),m=Ci(t,ui)||"0",_,g,v,M,T,E,y,S,U,N,R,F,I,O,z,A,C,H,at,j,ut,rt,V,tt,Y,vt,yt,It,Kt,de,L,k;return _=g=v=E=y=S=U=N=R=0,M=T=1,a.svg=!!(t.getCTM&&PM(t)),p.translate&&((p.translate!=="none"||p.scale!=="none"||p.rotate!=="none")&&(s[$e]=(p.translate!=="none"?"translate3d("+(p.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(p.rotate!=="none"?"rotate("+p.rotate+") ":"")+(p.scale!=="none"?"scale("+p.scale.split(" ").join(",")+") ":"")+(p[$e]!=="none"?p[$e]:"")),s.scale=s.rotate=s.translate="none"),O=j_(t,a.svg),a.svg&&(a.uncache?(Y=t.getBBox(),m=a.xOrigin-Y.x+"px "+(a.yOrigin-Y.y)+"px",tt=""):tt=!i&&t.getAttribute("data-svg-origin"),Vm(t,tt||m,!!tt||a.originIsAbsolute,a.smooth!==!1,O)),F=a.xOrigin||0,I=a.yOrigin||0,O!==Uu&&(H=O[0],at=O[1],j=O[2],ut=O[3],_=rt=O[4],g=V=O[5],O.length===6?(M=Math.sqrt(H*H+at*at),T=Math.sqrt(ut*ut+j*j),E=H||at?No(at,H)*Us:0,U=j||ut?No(j,ut)*Us+E:0,U&&(T*=Math.abs(Math.cos(U*Jo))),a.svg&&(_-=F-(F*H+I*j),g-=I-(F*at+I*ut))):(k=O[6],de=O[7],yt=O[8],It=O[9],Kt=O[10],L=O[11],_=O[12],g=O[13],v=O[14],z=No(k,Kt),y=z*Us,z&&(A=Math.cos(-z),C=Math.sin(-z),tt=rt*A+yt*C,Y=V*A+It*C,vt=k*A+Kt*C,yt=rt*-C+yt*A,It=V*-C+It*A,Kt=k*-C+Kt*A,L=de*-C+L*A,rt=tt,V=Y,k=vt),z=No(-j,Kt),S=z*Us,z&&(A=Math.cos(-z),C=Math.sin(-z),tt=H*A-yt*C,Y=at*A-It*C,vt=j*A-Kt*C,L=ut*C+L*A,H=tt,at=Y,j=vt),z=No(at,H),E=z*Us,z&&(A=Math.cos(z),C=Math.sin(z),tt=H*A+at*C,Y=rt*A+V*C,at=at*A-H*C,V=V*A-rt*C,H=tt,rt=Y),y&&Math.abs(y)+Math.abs(E)>359.9&&(y=E=0,S=180-S),M=sn(Math.sqrt(H*H+at*at+j*j)),T=sn(Math.sqrt(V*V+k*k)),z=No(rt,V),U=Math.abs(z)>2e-4?z*Us:0,R=L?1/(L<0?-L:L):0),a.svg&&(tt=t.getAttribute("transform"),a.forceCSS=t.setAttribute("transform","")||!IM(Ci(t,$e)),tt&&t.setAttribute("transform",tt))),Math.abs(U)>90&&Math.abs(U)<270&&(u?(M*=-1,U+=E<=0?180:-180,E+=E<=0?180:-180):(T*=-1,U+=U<=0?180:-180)),i=i||a.uncache,a.x=_-((a.xPercent=_&&(!i&&a.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-_)?-50:0)))?t.offsetWidth*a.xPercent/100:0)+f,a.y=g-((a.yPercent=g&&(!i&&a.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-g)?-50:0)))?t.offsetHeight*a.yPercent/100:0)+f,a.z=v+f,a.scaleX=sn(M),a.scaleY=sn(T),a.rotation=sn(E)+h,a.rotationX=sn(y)+h,a.rotationY=sn(S)+h,a.skewX=U+h,a.skewY=N+h,a.transformPerspective=R+f,(a.zOrigin=parseFloat(m.split(" ")[2])||!i&&a.zOrigin||0)&&(s[ui]=ih(m)),a.xOffset=a.yOffset=0,a.force3D=wi.force3D,a.renderTransform=a.svg?bA:LM?BM:TA,a.uncache=0,a},ih=function(t){return(t=t.split(" "))[0]+" "+t[1]},$p=function(t,i,a){var s=Gn(i);return sn(parseFloat(i)+parseFloat(Qr(t,"x",a+"px",s)))+s},TA=function(t,i){i.z="0px",i.rotationY=i.rotationX="0deg",i.force3D=0,BM(t,i)},Ms="0deg",cu="0px",Es=") ",BM=function(t,i){var a=i||this,s=a.xPercent,u=a.yPercent,f=a.x,h=a.y,p=a.z,m=a.rotation,_=a.rotationY,g=a.rotationX,v=a.skewX,M=a.skewY,T=a.scaleX,E=a.scaleY,y=a.transformPerspective,S=a.force3D,U=a.target,N=a.zOrigin,R="",F=S==="auto"&&t&&t!==1||S===!0;if(N&&(g!==Ms||_!==Ms)){var I=parseFloat(_)*Jo,O=Math.sin(I),z=Math.cos(I),A;I=parseFloat(g)*Jo,A=Math.cos(I),f=$p(U,f,O*A*-N),h=$p(U,h,-Math.sin(I)*-N),p=$p(U,p,z*A*-N+N)}y!==cu&&(R+="perspective("+y+Es),(s||u)&&(R+="translate("+s+"%, "+u+"%) "),(F||f!==cu||h!==cu||p!==cu)&&(R+=p!==cu||F?"translate3d("+f+", "+h+", "+p+") ":"translate("+f+", "+h+Es),m!==Ms&&(R+="rotate("+m+Es),_!==Ms&&(R+="rotateY("+_+Es),g!==Ms&&(R+="rotateX("+g+Es),(v!==Ms||M!==Ms)&&(R+="skew("+v+", "+M+Es),(T!==1||E!==1)&&(R+="scale("+T+", "+E+Es),U.style[$e]=R||"translate(0, 0)"},bA=function(t,i){var a=i||this,s=a.xPercent,u=a.yPercent,f=a.x,h=a.y,p=a.rotation,m=a.skewX,_=a.skewY,g=a.scaleX,v=a.scaleY,M=a.target,T=a.xOrigin,E=a.yOrigin,y=a.xOffset,S=a.yOffset,U=a.forceCSS,N=parseFloat(f),R=parseFloat(h),F,I,O,z,A;p=parseFloat(p),m=parseFloat(m),_=parseFloat(_),_&&(_=parseFloat(_),m+=_,p+=_),p||m?(p*=Jo,m*=Jo,F=Math.cos(p)*g,I=Math.sin(p)*g,O=Math.sin(p-m)*-v,z=Math.cos(p-m)*v,m&&(_*=Jo,A=Math.tan(m-_),A=Math.sqrt(1+A*A),O*=A,z*=A,_&&(A=Math.tan(_),A=Math.sqrt(1+A*A),F*=A,I*=A)),F=sn(F),I=sn(I),O=sn(O),z=sn(z)):(F=g,z=v,I=O=0),(N&&!~(f+"").indexOf("px")||R&&!~(h+"").indexOf("px"))&&(N=Qr(M,"x",f,"px"),R=Qr(M,"y",h,"px")),(T||E||y||S)&&(N=sn(N+T-(T*F+E*O)+y),R=sn(R+E-(T*I+E*z)+S)),(s||u)&&(A=M.getBBox(),N=sn(N+s/100*A.width),R=sn(R+u/100*A.height)),A="matrix("+F+","+I+","+O+","+z+","+N+","+R+")",M.setAttribute("transform",A),U&&(M.style[$e]=A)},AA=function(t,i,a,s,u){var f=360,h=Rn(u),p=parseFloat(u)*(h&&~u.indexOf("rad")?Us:1),m=p-s,_=s+m+"deg",g,v;return h&&(g=u.split("_")[1],g==="short"&&(m%=f,m!==m%(f/2)&&(m+=m<0?f:-f)),g==="cw"&&m<0?m=(m+f*Ny)%f-~~(m/f)*f:g==="ccw"&&m>0&&(m=(m-f*Ny)%f-~~(m/f)*f)),t._pt=v=new li(t._pt,i,a,s,m,lA),v.e=_,v.u="deg",t._props.push(a),v},Fy=function(t,i){for(var a in i)t[a]=i[a];return t},RA=function(t,i,a){var s=Fy({},a._gsap),u="perspective,force3D,transformOrigin,svgOrigin",f=a.style,h,p,m,_,g,v,M,T;s.svg?(m=a.getAttribute("transform"),a.setAttribute("transform",""),f[$e]=i,h=Nu(a,1),Kr(a,$e),a.setAttribute("transform",m)):(m=getComputedStyle(a)[$e],f[$e]=i,h=Nu(a,1),f[$e]=m);for(p in ir)m=s[p],_=h[p],m!==_&&u.indexOf(p)<0&&(M=Gn(m),T=Gn(_),g=M!==T?Qr(a,p,m,T):parseFloat(m),v=parseFloat(_),t._pt=new li(t._pt,h,p,g,v-g,Fm),t._pt.u=T||0,t._props.push(p));Fy(h,s)};oi("padding,margin,Width,Radius",function(l,t){var i="Top",a="Right",s="Bottom",u="Left",f=(t<3?[i,a,s,u]:[i+u,i+a,s+a,s+u]).map(function(h){return t<2?l+h:"border"+h+l});nh[t>1?"border"+l:l]=function(h,p,m,_,g){var v,M;if(arguments.length<4)return v=f.map(function(T){return ja(h,T,m)}),M=v.join(" "),M.split(v[0]).length===5?v[0]:M;v=(_+"").split(" "),M={},f.forEach(function(T,E){return M[T]=v[E]=v[E]||v[(E-1)/2|0]}),h.init(p,M,g)}});var FM={name:"css",register:Gm,targetTest:function(t){return t.style&&t.nodeType},init:function(t,i,a,s,u){var f=this._props,h=t.style,p=a.vars.startAt,m,_,g,v,M,T,E,y,S,U,N,R,F,I,O,z,A;Y_||Gm(),this.styles=this.styles||NM(t),z=this.styles.props,this.tween=a;for(E in i)if(E!=="autoRound"&&(_=i[E],!(bi[E]&&MM(E,i,a,s,t,u)))){if(M=typeof _,T=nh[E],M==="function"&&(_=_.call(a,s,t,u),M=typeof _),M==="string"&&~_.indexOf("random(")&&(_=Ru(_)),T)T(this,t,E,_,a)&&(O=1);else if(E.substr(0,2)==="--")m=(getComputedStyle(t).getPropertyValue(E)+"").trim(),_+="",Yr.lastIndex=0,Yr.test(m)||(y=Gn(m),S=Gn(_),S?y!==S&&(m=Qr(t,E,m,S)+S):y&&(_+=y)),this.add(h,"setProperty",m,_,s,u,0,0,E),f.push(E),z.push(E,0,h[E]);else if(M!=="undefined"){if(p&&E in p?(m=typeof p[E]=="function"?p[E].call(a,s,t,u):p[E],Rn(m)&&~m.indexOf("random(")&&(m=Ru(m)),Gn(m+"")||m==="auto"||(m+=wi.units[E]||Gn(ja(t,E))||""),(m+"").charAt(1)==="="&&(m=ja(t,E))):m=ja(t,E),v=parseFloat(m),U=M==="string"&&_.charAt(1)==="="&&_.substr(0,2),U&&(_=_.substr(2)),g=parseFloat(_),E in Ma&&(E==="autoAlpha"&&(v===1&&ja(t,"visibility")==="hidden"&&g&&(v=0),z.push("visibility",0,h.visibility),kr(this,h,"visibility",v?"inherit":"hidden",g?"inherit":"hidden",!g)),E!=="scale"&&E!=="transform"&&(E=Ma[E],~E.indexOf(",")&&(E=E.split(",")[0]))),N=E in ir,N){if(this.styles.save(E),A=_,M==="string"&&_.substring(0,6)==="var(--"){if(_=Ci(t,_.substring(4,_.indexOf(")"))),_.substring(0,5)==="calc("){var C=t.style.perspective;t.style.perspective=_,_=Ci(t,"perspective"),C?t.style.perspective=C:Kr(t,"perspective")}g=parseFloat(_)}if(R||(F=t._gsap,F.renderTransform&&!i.parseTransform||Nu(t,i.parseTransform),I=i.smoothOrigin!==!1&&F.smooth,R=this._pt=new li(this._pt,h,$e,0,1,F.renderTransform,F,0,-1),R.dep=1),E==="scale")this._pt=new li(this._pt,F,"scaleY",F.scaleY,(U?Ko(F.scaleY,U+g):g)-F.scaleY||0,Fm),this._pt.u=0,f.push("scaleY",E),E+="X";else if(E==="transformOrigin"){z.push(ui,0,h[ui]),_=MA(_),F.svg?Vm(t,_,0,I,0,this):(S=parseFloat(_.split(" ")[2])||0,S!==F.zOrigin&&kr(this,F,"zOrigin",F.zOrigin,S),kr(this,h,E,ih(m),ih(_)));continue}else if(E==="svgOrigin"){Vm(t,_,1,I,0,this);continue}else if(E in zM){AA(this,F,E,v,U?Ko(v,U+_):_);continue}else if(E==="smoothOrigin"){kr(this,F,"smooth",F.smooth,_);continue}else if(E==="force3D"){F[E]=_;continue}else if(E==="transform"){RA(this,_,t);continue}}else E in h||(E=sl(E)||E);if(N||(g||g===0)&&(v||v===0)&&!oA.test(_)&&E in h)y=(m+"").substr((v+"").length),g||(g=0),S=Gn(_)||(E in wi.units?wi.units[E]:y),y!==S&&(v=Qr(t,E,m,S)),this._pt=new li(this._pt,N?F:h,E,v,(U?Ko(v,U+g):g)-v,!N&&(S==="px"||E==="zIndex")&&i.autoRound!==!1?fA:Fm),this._pt.u=S||0,N&&A!==_?(this._pt.b=m,this._pt.e=A,this._pt.r=cA):y!==S&&S!=="%"&&(this._pt.b=m,this._pt.r=uA);else if(E in h)xA.call(this,t,E,m,U?U+_:_);else if(E in t)this.add(t,E,m||t[E],U?U+_:_,s,u);else if(E!=="parseTransform"){z_(E,_);continue}N||(E in h?z.push(E,0,h[E]):typeof t[E]=="function"?z.push(E,2,t[E]()):z.push(E,1,m||t[E])),f.push(E)}}O&&RM(this)},render:function(t,i){if(i.tween._time||!W_())for(var a=i._pt;a;)a.r(t,a.d),a=a._next;else i.styles.revert()},get:ja,aliases:Ma,getSetter:function(t,i,a){var s=Ma[i];return s&&s.indexOf(",")<0&&(i=s),i in ir&&i!==ui&&(t._gsap.x||ja(t,"x"))?a&&Uy===a?i==="scale"?mA:pA:(Uy=a||{})&&(i==="scale"?_A:gA):t.style&&!L_(t.style[i])?hA:~i.indexOf("-")?dA:k_(t,i)},core:{_removeProperty:Kr,_getMatrix:j_}};hi.utils.checkPrefix=sl;hi.core.getStyleSaver=NM;(function(l,t,i,a){var s=oi(l+","+t+","+i,function(u){ir[u]=1});oi(t,function(u){wi.units[u]="deg",zM[u]=1}),Ma[s[13]]=l+","+t,oi(a,function(u){var f=u.split(":");Ma[f[1]]=s[f[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");oi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(l){wi.units[l]="px"});hi.registerPlugin(FM);var Vf=hi.registerPlugin(FM)||hi;Vf.core.Tween;/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const K_="170",CA=0,Hy=1,wA=2,HM=1,DA=2,Wa=3,Jr=0,ci=1,Ka=2,Wr=0,$o=1,Gy=2,Vy=3,Xy=4,UA=5,Os=100,NA=101,LA=102,OA=103,PA=104,zA=200,IA=201,BA=202,FA=203,Xm=204,km=205,HA=206,GA=207,VA=208,XA=209,kA=210,qA=211,YA=212,WA=213,ZA=214,qm=0,Ym=1,Wm=2,ol=3,Zm=4,jm=5,Km=6,Qm=7,GM=0,jA=1,KA=2,Zr=0,QA=1,JA=2,$A=3,tR=4,eR=5,nR=6,iR=7,VM=300,ll=301,ul=302,Jm=303,$m=304,fh=306,t_=1e3,Is=1001,e_=1002,ra=1003,aR=1004,df=1005,Ea=1006,tm=1007,Bs=1008,ar=1009,XM=1010,kM=1011,Lu=1012,Q_=1013,Xs=1014,Qa=1015,Pu=1016,J_=1017,$_=1018,cl=1020,qM=35902,YM=1021,WM=1022,aa=1023,ZM=1024,jM=1025,tl=1026,fl=1027,KM=1028,tg=1029,QM=1030,eg=1031,ng=1033,Xf=33776,kf=33777,qf=33778,Yf=33779,n_=35840,i_=35841,a_=35842,r_=35843,s_=36196,o_=37492,l_=37496,u_=37808,c_=37809,f_=37810,h_=37811,d_=37812,p_=37813,m_=37814,__=37815,g_=37816,v_=37817,S_=37818,y_=37819,x_=37820,M_=37821,Wf=36492,E_=36494,T_=36495,JM=36283,b_=36284,A_=36285,R_=36286,rR=3200,sR=3201,oR=0,lR=1,Gr="",ki="srgb",dl="srgb-linear",hh="linear",Be="srgb",Lo=7680,ky=519,uR=512,cR=513,fR=514,$M=515,hR=516,dR=517,pR=518,mR=519,qy=35044,Yy="300 es",Ja=2e3,ah=2001;class pl{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(i)===-1&&a[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const a=this._listeners;return a[t]!==void 0&&a[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const u=s.indexOf(i);u!==-1&&s.splice(u,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const a=this._listeners[t.type];if(a!==void 0){t.target=this;const s=a.slice(0);for(let u=0,f=s.length;u<f;u++)s[u].call(this,t);t.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],em=Math.PI/180,C_=180/Math.PI;function zu(){const l=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Fn[l&255]+Fn[l>>8&255]+Fn[l>>16&255]+Fn[l>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[a&255]+Fn[a>>8&255]+Fn[a>>16&255]+Fn[a>>24&255]).toLowerCase()}function ai(l,t,i){return Math.max(t,Math.min(i,l))}function _R(l,t){return(l%t+t)%t}function nm(l,t,i){return(1-i)*l+i*t}function fu(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return l/4294967295;case Uint16Array:return l/65535;case Uint8Array:return l/255;case Int32Array:return Math.max(l/2147483647,-1);case Int16Array:return Math.max(l/32767,-1);case Int8Array:return Math.max(l/127,-1);default:throw new Error("Invalid component type.")}}function ii(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return Math.round(l*4294967295);case Uint16Array:return Math.round(l*65535);case Uint8Array:return Math.round(l*255);case Int32Array:return Math.round(l*2147483647);case Int16Array:return Math.round(l*32767);case Int8Array:return Math.round(l*127);default:throw new Error("Invalid component type.")}}class He{constructor(t=0,i=0){He.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,a=this.y,s=t.elements;return this.x=s[0]*i+s[3]*a+s[6],this.y=s[1]*i+s[4]*a+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(t,Math.min(i,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const a=this.dot(t)/i;return Math.acos(ai(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,a=this.y-t.y;return i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,a){return this.x=t.x+(i.x-t.x)*a,this.y=t.y+(i.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const a=Math.cos(i),s=Math.sin(i),u=this.x-t.x,f=this.y-t.y;return this.x=u*a-f*s+t.x,this.y=u*s+f*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ue{constructor(t,i,a,s,u,f,h,p,m){ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,a,s,u,f,h,p,m)}set(t,i,a,s,u,f,h,p,m){const _=this.elements;return _[0]=t,_[1]=s,_[2]=h,_[3]=i,_[4]=u,_[5]=p,_[6]=a,_[7]=f,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,a=t.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],this}extractBasis(t,i,a){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const a=t.elements,s=i.elements,u=this.elements,f=a[0],h=a[3],p=a[6],m=a[1],_=a[4],g=a[7],v=a[2],M=a[5],T=a[8],E=s[0],y=s[3],S=s[6],U=s[1],N=s[4],R=s[7],F=s[2],I=s[5],O=s[8];return u[0]=f*E+h*U+p*F,u[3]=f*y+h*N+p*I,u[6]=f*S+h*R+p*O,u[1]=m*E+_*U+g*F,u[4]=m*y+_*N+g*I,u[7]=m*S+_*R+g*O,u[2]=v*E+M*U+T*F,u[5]=v*y+M*N+T*I,u[8]=v*S+M*R+T*O,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],a=t[1],s=t[2],u=t[3],f=t[4],h=t[5],p=t[6],m=t[7],_=t[8];return i*f*_-i*h*m-a*u*_+a*h*p+s*u*m-s*f*p}invert(){const t=this.elements,i=t[0],a=t[1],s=t[2],u=t[3],f=t[4],h=t[5],p=t[6],m=t[7],_=t[8],g=_*f-h*m,v=h*p-_*u,M=m*u-f*p,T=i*g+a*v+s*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=g*E,t[1]=(s*m-_*a)*E,t[2]=(h*a-s*f)*E,t[3]=v*E,t[4]=(_*i-s*p)*E,t[5]=(s*u-h*i)*E,t[6]=M*E,t[7]=(a*p-m*i)*E,t[8]=(f*i-a*u)*E,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,a,s,u,f,h){const p=Math.cos(u),m=Math.sin(u);return this.set(a*p,a*m,-a*(p*f+m*h)+f+t,-s*m,s*p,-s*(-m*f+p*h)+h+i,0,0,1),this}scale(t,i){return this.premultiply(im.makeScale(t,i)),this}rotate(t){return this.premultiply(im.makeRotation(-t)),this}translate(t,i){return this.premultiply(im.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),a=Math.sin(t);return this.set(i,-a,0,a,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,a=t.elements;for(let s=0;s<9;s++)if(i[s]!==a[s])return!1;return!0}fromArray(t,i=0){for(let a=0;a<9;a++)this.elements[a]=t[a+i];return this}toArray(t=[],i=0){const a=this.elements;return t[i]=a[0],t[i+1]=a[1],t[i+2]=a[2],t[i+3]=a[3],t[i+4]=a[4],t[i+5]=a[5],t[i+6]=a[6],t[i+7]=a[7],t[i+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const im=new ue;function tE(l){for(let t=l.length-1;t>=0;--t)if(l[t]>=65535)return!0;return!1}function rh(l){return document.createElementNS("http://www.w3.org/1999/xhtml",l)}function gR(){const l=rh("canvas");return l.style.display="block",l}const Wy={};function Su(l){l in Wy||(Wy[l]=!0,console.warn(l))}function vR(l,t,i){return new Promise(function(a,s){function u(){switch(l.clientWaitSync(t,l.SYNC_FLUSH_COMMANDS_BIT,0)){case l.WAIT_FAILED:s();break;case l.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:a()}}setTimeout(u,i)})}function SR(l){const t=l.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function yR(l){const t=l.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ae={enabled:!0,workingColorSpace:dl,spaces:{},convert:function(l,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===Be&&(l.r=tr(l.r),l.g=tr(l.g),l.b=tr(l.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(l.applyMatrix3(this.spaces[t].toXYZ),l.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Be&&(l.r=el(l.r),l.g=el(l.g),l.b=el(l.b))),l},fromWorkingColorSpace:function(l,t){return this.convert(l,this.workingColorSpace,t)},toWorkingColorSpace:function(l,t){return this.convert(l,t,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Gr?hh:this.spaces[l].transfer},getLuminanceCoefficients:function(l,t=this.workingColorSpace){return l.fromArray(this.spaces[t].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,t,i){return l.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}};function tr(l){return l<.04045?l*.0773993808:Math.pow(l*.9478672986+.0521327014,2.4)}function el(l){return l<.0031308?l*12.92:1.055*Math.pow(l,.41666)-.055}const Zy=[.64,.33,.3,.6,.15,.06],jy=[.2126,.7152,.0722],Ky=[.3127,.329],Qy=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jy=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ae.define({[dl]:{primaries:Zy,whitePoint:Ky,transfer:hh,toXYZ:Qy,fromXYZ:Jy,luminanceCoefficients:jy,workingColorSpaceConfig:{unpackColorSpace:ki},outputColorSpaceConfig:{drawingBufferColorSpace:ki}},[ki]:{primaries:Zy,whitePoint:Ky,transfer:Be,toXYZ:Qy,fromXYZ:Jy,luminanceCoefficients:jy,outputColorSpaceConfig:{drawingBufferColorSpace:ki}}});let Oo;class xR{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Oo===void 0&&(Oo=rh("canvas")),Oo.width=t.width,Oo.height=t.height;const a=Oo.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),i=Oo}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=rh("canvas");i.width=t.width,i.height=t.height;const a=i.getContext("2d");a.drawImage(t,0,0,t.width,t.height);const s=a.getImageData(0,0,t.width,t.height),u=s.data;for(let f=0;f<u.length;f++)u[f]=tr(u[f]/255)*255;return a.putImageData(s,0,0),i}else if(t.data){const i=t.data.slice(0);for(let a=0;a<i.length;a++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[a]=Math.floor(tr(i[a]/255)*255):i[a]=tr(i[a]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let MR=0;class eE{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:MR++}),this.uuid=zu(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const a={uuid:this.uuid,url:""},s=this.data;if(s!==null){let u;if(Array.isArray(s)){u=[];for(let f=0,h=s.length;f<h;f++)s[f].isDataTexture?u.push(am(s[f].image)):u.push(am(s[f]))}else u=am(s);a.url=u}return i||(t.images[this.uuid]=a),a}}function am(l){return typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&l instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&l instanceof ImageBitmap?xR.getDataURL(l):l.data?{data:Array.from(l.data),width:l.width,height:l.height,type:l.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ER=0;class fi extends pl{constructor(t=fi.DEFAULT_IMAGE,i=fi.DEFAULT_MAPPING,a=Is,s=Is,u=Ea,f=Bs,h=aa,p=ar,m=fi.DEFAULT_ANISOTROPY,_=Gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ER++}),this.uuid=zu(),this.name="",this.source=new eE(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=a,this.wrapT=s,this.magFilter=u,this.minFilter=f,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const a={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),i||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==VM)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case t_:t.x=t.x-Math.floor(t.x);break;case Is:t.x=t.x<0?0:1;break;case e_:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case t_:t.y=t.y-Math.floor(t.y);break;case Is:t.y=t.y<0?0:1;break;case e_:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=VM;fi.DEFAULT_ANISOTROPY=1;class on{constructor(t=0,i=0,a=0,s=1){on.prototype.isVector4=!0,this.x=t,this.y=i,this.z=a,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,a,s){return this.x=t,this.y=i,this.z=a,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,a=this.y,s=this.z,u=this.w,f=t.elements;return this.x=f[0]*i+f[4]*a+f[8]*s+f[12]*u,this.y=f[1]*i+f[5]*a+f[9]*s+f[13]*u,this.z=f[2]*i+f[6]*a+f[10]*s+f[14]*u,this.w=f[3]*i+f[7]*a+f[11]*s+f[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,a,s,u;const p=t.elements,m=p[0],_=p[4],g=p[8],v=p[1],M=p[5],T=p[9],E=p[2],y=p[6],S=p[10];if(Math.abs(_-v)<.01&&Math.abs(g-E)<.01&&Math.abs(T-y)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+E)<.1&&Math.abs(T+y)<.1&&Math.abs(m+M+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(m+1)/2,R=(M+1)/2,F=(S+1)/2,I=(_+v)/4,O=(g+E)/4,z=(T+y)/4;return N>R&&N>F?N<.01?(a=0,s=.707106781,u=.707106781):(a=Math.sqrt(N),s=I/a,u=O/a):R>F?R<.01?(a=.707106781,s=0,u=.707106781):(s=Math.sqrt(R),a=I/s,u=z/s):F<.01?(a=.707106781,s=.707106781,u=0):(u=Math.sqrt(F),a=O/u,s=z/u),this.set(a,s,u,i),this}let U=Math.sqrt((y-T)*(y-T)+(g-E)*(g-E)+(v-_)*(v-_));return Math.abs(U)<.001&&(U=1),this.x=(y-T)/U,this.y=(g-E)/U,this.z=(v-_)/U,this.w=Math.acos((m+M+S-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(t,Math.min(i,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,a){return this.x=t.x+(i.x-t.x)*a,this.y=t.y+(i.y-t.y)*a,this.z=t.z+(i.z-t.z)*a,this.w=t.w+(i.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class TR extends pl{constructor(t=1,i=1,a={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new on(0,0,t,i),this.scissorTest=!1,this.viewport=new on(0,0,t,i);const s={width:t,height:i,depth:1};a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ea,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},a);const u=new fi(s,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace);u.flipY=!1,u.generateMipmaps=a.generateMipmaps,u.internalFormat=a.internalFormat,this.textures=[];const f=a.count;for(let h=0;h<f;h++)this.textures[h]=u.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.depthTexture=a.depthTexture,this.samples=a.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,a=1){if(this.width!==t||this.height!==i||this.depth!==a){this.width=t,this.height=i,this.depth=a;for(let s=0,u=this.textures.length;s<u;s++)this.textures[s].image.width=t,this.textures[s].image.height=i,this.textures[s].image.depth=a;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let a=0,s=t.textures.length;a<s;a++)this.textures[a]=t.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new eE(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ks extends TR{constructor(t=1,i=1,a={}){super(t,i,a),this.isWebGLRenderTarget=!0}}class nE extends fi{constructor(t=null,i=1,a=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:a,depth:s},this.magFilter=ra,this.minFilter=ra,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bR extends fi{constructor(t=null,i=1,a=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:a,depth:s},this.magFilter=ra,this.minFilter=ra,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Iu{constructor(t=0,i=0,a=0,s=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=a,this._w=s}static slerpFlat(t,i,a,s,u,f,h){let p=a[s+0],m=a[s+1],_=a[s+2],g=a[s+3];const v=u[f+0],M=u[f+1],T=u[f+2],E=u[f+3];if(h===0){t[i+0]=p,t[i+1]=m,t[i+2]=_,t[i+3]=g;return}if(h===1){t[i+0]=v,t[i+1]=M,t[i+2]=T,t[i+3]=E;return}if(g!==E||p!==v||m!==M||_!==T){let y=1-h;const S=p*v+m*M+_*T+g*E,U=S>=0?1:-1,N=1-S*S;if(N>Number.EPSILON){const F=Math.sqrt(N),I=Math.atan2(F,S*U);y=Math.sin(y*I)/F,h=Math.sin(h*I)/F}const R=h*U;if(p=p*y+v*R,m=m*y+M*R,_=_*y+T*R,g=g*y+E*R,y===1-h){const F=1/Math.sqrt(p*p+m*m+_*_+g*g);p*=F,m*=F,_*=F,g*=F}}t[i]=p,t[i+1]=m,t[i+2]=_,t[i+3]=g}static multiplyQuaternionsFlat(t,i,a,s,u,f){const h=a[s],p=a[s+1],m=a[s+2],_=a[s+3],g=u[f],v=u[f+1],M=u[f+2],T=u[f+3];return t[i]=h*T+_*g+p*M-m*v,t[i+1]=p*T+_*v+m*g-h*M,t[i+2]=m*T+_*M+h*v-p*g,t[i+3]=_*T-h*g-p*v-m*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,a,s){return this._x=t,this._y=i,this._z=a,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const a=t._x,s=t._y,u=t._z,f=t._order,h=Math.cos,p=Math.sin,m=h(a/2),_=h(s/2),g=h(u/2),v=p(a/2),M=p(s/2),T=p(u/2);switch(f){case"XYZ":this._x=v*_*g+m*M*T,this._y=m*M*g-v*_*T,this._z=m*_*T+v*M*g,this._w=m*_*g-v*M*T;break;case"YXZ":this._x=v*_*g+m*M*T,this._y=m*M*g-v*_*T,this._z=m*_*T-v*M*g,this._w=m*_*g+v*M*T;break;case"ZXY":this._x=v*_*g-m*M*T,this._y=m*M*g+v*_*T,this._z=m*_*T+v*M*g,this._w=m*_*g-v*M*T;break;case"ZYX":this._x=v*_*g-m*M*T,this._y=m*M*g+v*_*T,this._z=m*_*T-v*M*g,this._w=m*_*g+v*M*T;break;case"YZX":this._x=v*_*g+m*M*T,this._y=m*M*g+v*_*T,this._z=m*_*T-v*M*g,this._w=m*_*g-v*M*T;break;case"XZY":this._x=v*_*g-m*M*T,this._y=m*M*g-v*_*T,this._z=m*_*T+v*M*g,this._w=m*_*g+v*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const a=i/2,s=Math.sin(a);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,a=i[0],s=i[4],u=i[8],f=i[1],h=i[5],p=i[9],m=i[2],_=i[6],g=i[10],v=a+h+g;if(v>0){const M=.5/Math.sqrt(v+1);this._w=.25/M,this._x=(_-p)*M,this._y=(u-m)*M,this._z=(f-s)*M}else if(a>h&&a>g){const M=2*Math.sqrt(1+a-h-g);this._w=(_-p)/M,this._x=.25*M,this._y=(s+f)/M,this._z=(u+m)/M}else if(h>g){const M=2*Math.sqrt(1+h-a-g);this._w=(u-m)/M,this._x=(s+f)/M,this._y=.25*M,this._z=(p+_)/M}else{const M=2*Math.sqrt(1+g-a-h);this._w=(f-s)/M,this._x=(u+m)/M,this._y=(p+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let a=t.dot(i)+1;return a<Number.EPSILON?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ai(this.dot(t),-1,1)))}rotateTowards(t,i){const a=this.angleTo(t);if(a===0)return this;const s=Math.min(1,i/a);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const a=t._x,s=t._y,u=t._z,f=t._w,h=i._x,p=i._y,m=i._z,_=i._w;return this._x=a*_+f*h+s*m-u*p,this._y=s*_+f*p+u*h-a*m,this._z=u*_+f*m+a*p-s*h,this._w=f*_-a*h-s*p-u*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const a=this._x,s=this._y,u=this._z,f=this._w;let h=f*t._w+a*t._x+s*t._y+u*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=f,this._x=a,this._y=s,this._z=u,this;const p=1-h*h;if(p<=Number.EPSILON){const M=1-i;return this._w=M*f+i*this._w,this._x=M*a+i*this._x,this._y=M*s+i*this._y,this._z=M*u+i*this._z,this.normalize(),this}const m=Math.sqrt(p),_=Math.atan2(m,h),g=Math.sin((1-i)*_)/m,v=Math.sin(i*_)/m;return this._w=f*g+this._w*v,this._x=a*g+this._x*v,this._y=s*g+this._y*v,this._z=u*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(t,i,a){return this.copy(t).slerp(i,a)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),a=Math.random(),s=Math.sqrt(1-a),u=Math.sqrt(a);return this.set(s*Math.sin(t),s*Math.cos(t),u*Math.sin(i),u*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ot{constructor(t=0,i=0,a=0){ot.prototype.isVector3=!0,this.x=t,this.y=i,this.z=a}set(t,i,a){return a===void 0&&(a=this.z),this.x=t,this.y=i,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion($y.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion($y.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,a=this.y,s=this.z,u=t.elements;return this.x=u[0]*i+u[3]*a+u[6]*s,this.y=u[1]*i+u[4]*a+u[7]*s,this.z=u[2]*i+u[5]*a+u[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,a=this.y,s=this.z,u=t.elements,f=1/(u[3]*i+u[7]*a+u[11]*s+u[15]);return this.x=(u[0]*i+u[4]*a+u[8]*s+u[12])*f,this.y=(u[1]*i+u[5]*a+u[9]*s+u[13])*f,this.z=(u[2]*i+u[6]*a+u[10]*s+u[14])*f,this}applyQuaternion(t){const i=this.x,a=this.y,s=this.z,u=t.x,f=t.y,h=t.z,p=t.w,m=2*(f*s-h*a),_=2*(h*i-u*s),g=2*(u*a-f*i);return this.x=i+p*m+f*g-h*_,this.y=a+p*_+h*m-u*g,this.z=s+p*g+u*_-f*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,a=this.y,s=this.z,u=t.elements;return this.x=u[0]*i+u[4]*a+u[8]*s,this.y=u[1]*i+u[5]*a+u[9]*s,this.z=u[2]*i+u[6]*a+u[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(t,Math.min(i,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,a){return this.x=t.x+(i.x-t.x)*a,this.y=t.y+(i.y-t.y)*a,this.z=t.z+(i.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const a=t.x,s=t.y,u=t.z,f=i.x,h=i.y,p=i.z;return this.x=s*p-u*h,this.y=u*f-a*p,this.z=a*h-s*f,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const a=t.dot(this)/i;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return rm.copy(this).projectOnVector(t),this.sub(rm)}reflect(t){return this.sub(rm.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const a=this.dot(t)/i;return Math.acos(ai(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,a=this.y-t.y,s=this.z-t.z;return i*i+a*a+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,a){const s=Math.sin(i)*t;return this.x=s*Math.sin(a),this.y=Math.cos(i)*t,this.z=s*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,a){return this.x=t*Math.sin(i),this.y=a,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=a,this.z=s,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,a=Math.sqrt(1-i*i);return this.x=a*Math.cos(t),this.y=i,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rm=new ot,$y=new Iu;class Bu{constructor(t=new ot(1/0,1/0,1/0),i=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,a=t.length;i<a;i+=3)this.expandByPoint(ta.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,a=t.count;i<a;i++)this.expandByPoint(ta.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,a=t.length;i<a;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const a=ta.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const a=t.geometry;if(a!==void 0){const u=a.getAttribute("position");if(i===!0&&u!==void 0&&t.isInstancedMesh!==!0)for(let f=0,h=u.count;f<h;f++)t.isMesh===!0?t.getVertexPosition(f,ta):ta.fromBufferAttribute(u,f),ta.applyMatrix4(t.matrixWorld),this.expandByPoint(ta);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pf.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),pf.copy(a.boundingBox)),pf.applyMatrix4(t.matrixWorld),this.union(pf)}const s=t.children;for(let u=0,f=s.length;u<f;u++)this.expandByObject(s[u],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ta),ta.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,a;return t.normal.x>0?(i=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),i<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hu),mf.subVectors(this.max,hu),Po.subVectors(t.a,hu),zo.subVectors(t.b,hu),Io.subVectors(t.c,hu),Pr.subVectors(zo,Po),zr.subVectors(Io,zo),Ts.subVectors(Po,Io);let i=[0,-Pr.z,Pr.y,0,-zr.z,zr.y,0,-Ts.z,Ts.y,Pr.z,0,-Pr.x,zr.z,0,-zr.x,Ts.z,0,-Ts.x,-Pr.y,Pr.x,0,-zr.y,zr.x,0,-Ts.y,Ts.x,0];return!sm(i,Po,zo,Io,mf)||(i=[1,0,0,0,1,0,0,0,1],!sm(i,Po,zo,Io,mf))?!1:(_f.crossVectors(Pr,zr),i=[_f.x,_f.y,_f.z],sm(i,Po,zo,Io,mf))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ta).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ta).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Va),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Va=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],ta=new ot,pf=new Bu,Po=new ot,zo=new ot,Io=new ot,Pr=new ot,zr=new ot,Ts=new ot,hu=new ot,mf=new ot,_f=new ot,bs=new ot;function sm(l,t,i,a,s){for(let u=0,f=l.length-3;u<=f;u+=3){bs.fromArray(l,u);const h=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),p=t.dot(bs),m=i.dot(bs),_=a.dot(bs);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>h)return!1}return!0}const AR=new Bu,du=new ot,om=new ot;class Fu{constructor(t=new ot,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const a=this.center;i!==void 0?a.copy(i):AR.setFromPoints(t).getCenter(a);let s=0;for(let u=0,f=t.length;u<f;u++)s=Math.max(s,a.distanceToSquared(t[u]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const a=this.center.distanceToSquared(t);return i.copy(t),a>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;du.subVectors(t,this.center);const i=du.lengthSq();if(i>this.radius*this.radius){const a=Math.sqrt(i),s=(a-this.radius)*.5;this.center.addScaledVector(du,s/a),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(om.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(du.copy(t.center).add(om)),this.expandByPoint(du.copy(t.center).sub(om))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xa=new ot,lm=new ot,gf=new ot,Ir=new ot,um=new ot,vf=new ot,cm=new ot;class ig{constructor(t=new ot,i=new ot(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xa)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const a=i.dot(this.direction);return a<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Xa.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Xa.copy(this.origin).addScaledVector(this.direction,i),Xa.distanceToSquared(t))}distanceSqToSegment(t,i,a,s){lm.copy(t).add(i).multiplyScalar(.5),gf.copy(i).sub(t).normalize(),Ir.copy(this.origin).sub(lm);const u=t.distanceTo(i)*.5,f=-this.direction.dot(gf),h=Ir.dot(this.direction),p=-Ir.dot(gf),m=Ir.lengthSq(),_=Math.abs(1-f*f);let g,v,M,T;if(_>0)if(g=f*p-h,v=f*h-p,T=u*_,g>=0)if(v>=-T)if(v<=T){const E=1/_;g*=E,v*=E,M=g*(g+f*v+2*h)+v*(f*g+v+2*p)+m}else v=u,g=Math.max(0,-(f*v+h)),M=-g*g+v*(v+2*p)+m;else v=-u,g=Math.max(0,-(f*v+h)),M=-g*g+v*(v+2*p)+m;else v<=-T?(g=Math.max(0,-(-f*u+h)),v=g>0?-u:Math.min(Math.max(-u,-p),u),M=-g*g+v*(v+2*p)+m):v<=T?(g=0,v=Math.min(Math.max(-u,-p),u),M=v*(v+2*p)+m):(g=Math.max(0,-(f*u+h)),v=g>0?u:Math.min(Math.max(-u,-p),u),M=-g*g+v*(v+2*p)+m);else v=f>0?-u:u,g=Math.max(0,-(f*v+h)),M=-g*g+v*(v+2*p)+m;return a&&a.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(lm).addScaledVector(gf,v),M}intersectSphere(t,i){Xa.subVectors(t.center,this.origin);const a=Xa.dot(this.direction),s=Xa.dot(Xa)-a*a,u=t.radius*t.radius;if(s>u)return null;const f=Math.sqrt(u-s),h=a-f,p=a+f;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(t.normal)+t.constant)/i;return a>=0?a:null}intersectPlane(t,i){const a=this.distanceToPlane(t);return a===null?null:this.at(a,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let a,s,u,f,h,p;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return m>=0?(a=(t.min.x-v.x)*m,s=(t.max.x-v.x)*m):(a=(t.max.x-v.x)*m,s=(t.min.x-v.x)*m),_>=0?(u=(t.min.y-v.y)*_,f=(t.max.y-v.y)*_):(u=(t.max.y-v.y)*_,f=(t.min.y-v.y)*_),a>f||u>s||((u>a||isNaN(a))&&(a=u),(f<s||isNaN(s))&&(s=f),g>=0?(h=(t.min.z-v.z)*g,p=(t.max.z-v.z)*g):(h=(t.max.z-v.z)*g,p=(t.min.z-v.z)*g),a>p||h>s)||((h>a||a!==a)&&(a=h),(p<s||s!==s)&&(s=p),s<0)?null:this.at(a>=0?a:s,i)}intersectsBox(t){return this.intersectBox(t,Xa)!==null}intersectTriangle(t,i,a,s,u){um.subVectors(i,t),vf.subVectors(a,t),cm.crossVectors(um,vf);let f=this.direction.dot(cm),h;if(f>0){if(s)return null;h=1}else if(f<0)h=-1,f=-f;else return null;Ir.subVectors(this.origin,t);const p=h*this.direction.dot(vf.crossVectors(Ir,vf));if(p<0)return null;const m=h*this.direction.dot(um.cross(Ir));if(m<0||p+m>f)return null;const _=-h*Ir.dot(cm);return _<0?null:this.at(_/f,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class an{constructor(t,i,a,s,u,f,h,p,m,_,g,v,M,T,E,y){an.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,a,s,u,f,h,p,m,_,g,v,M,T,E,y)}set(t,i,a,s,u,f,h,p,m,_,g,v,M,T,E,y){const S=this.elements;return S[0]=t,S[4]=i,S[8]=a,S[12]=s,S[1]=u,S[5]=f,S[9]=h,S[13]=p,S[2]=m,S[6]=_,S[10]=g,S[14]=v,S[3]=M,S[7]=T,S[11]=E,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new an().fromArray(this.elements)}copy(t){const i=this.elements,a=t.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],i[9]=a[9],i[10]=a[10],i[11]=a[11],i[12]=a[12],i[13]=a[13],i[14]=a[14],i[15]=a[15],this}copyPosition(t){const i=this.elements,a=t.elements;return i[12]=a[12],i[13]=a[13],i[14]=a[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,a){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(t,i,a){return this.set(t.x,i.x,a.x,0,t.y,i.y,a.y,0,t.z,i.z,a.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,a=t.elements,s=1/Bo.setFromMatrixColumn(t,0).length(),u=1/Bo.setFromMatrixColumn(t,1).length(),f=1/Bo.setFromMatrixColumn(t,2).length();return i[0]=a[0]*s,i[1]=a[1]*s,i[2]=a[2]*s,i[3]=0,i[4]=a[4]*u,i[5]=a[5]*u,i[6]=a[6]*u,i[7]=0,i[8]=a[8]*f,i[9]=a[9]*f,i[10]=a[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,a=t.x,s=t.y,u=t.z,f=Math.cos(a),h=Math.sin(a),p=Math.cos(s),m=Math.sin(s),_=Math.cos(u),g=Math.sin(u);if(t.order==="XYZ"){const v=f*_,M=f*g,T=h*_,E=h*g;i[0]=p*_,i[4]=-p*g,i[8]=m,i[1]=M+T*m,i[5]=v-E*m,i[9]=-h*p,i[2]=E-v*m,i[6]=T+M*m,i[10]=f*p}else if(t.order==="YXZ"){const v=p*_,M=p*g,T=m*_,E=m*g;i[0]=v+E*h,i[4]=T*h-M,i[8]=f*m,i[1]=f*g,i[5]=f*_,i[9]=-h,i[2]=M*h-T,i[6]=E+v*h,i[10]=f*p}else if(t.order==="ZXY"){const v=p*_,M=p*g,T=m*_,E=m*g;i[0]=v-E*h,i[4]=-f*g,i[8]=T+M*h,i[1]=M+T*h,i[5]=f*_,i[9]=E-v*h,i[2]=-f*m,i[6]=h,i[10]=f*p}else if(t.order==="ZYX"){const v=f*_,M=f*g,T=h*_,E=h*g;i[0]=p*_,i[4]=T*m-M,i[8]=v*m+E,i[1]=p*g,i[5]=E*m+v,i[9]=M*m-T,i[2]=-m,i[6]=h*p,i[10]=f*p}else if(t.order==="YZX"){const v=f*p,M=f*m,T=h*p,E=h*m;i[0]=p*_,i[4]=E-v*g,i[8]=T*g+M,i[1]=g,i[5]=f*_,i[9]=-h*_,i[2]=-m*_,i[6]=M*g+T,i[10]=v-E*g}else if(t.order==="XZY"){const v=f*p,M=f*m,T=h*p,E=h*m;i[0]=p*_,i[4]=-g,i[8]=m*_,i[1]=v*g+E,i[5]=f*_,i[9]=M*g-T,i[2]=T*g-M,i[6]=h*_,i[10]=E*g+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(RR,t,CR)}lookAt(t,i,a){const s=this.elements;return Ei.subVectors(t,i),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),Br.crossVectors(a,Ei),Br.lengthSq()===0&&(Math.abs(a.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),Br.crossVectors(a,Ei)),Br.normalize(),Sf.crossVectors(Ei,Br),s[0]=Br.x,s[4]=Sf.x,s[8]=Ei.x,s[1]=Br.y,s[5]=Sf.y,s[9]=Ei.y,s[2]=Br.z,s[6]=Sf.z,s[10]=Ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const a=t.elements,s=i.elements,u=this.elements,f=a[0],h=a[4],p=a[8],m=a[12],_=a[1],g=a[5],v=a[9],M=a[13],T=a[2],E=a[6],y=a[10],S=a[14],U=a[3],N=a[7],R=a[11],F=a[15],I=s[0],O=s[4],z=s[8],A=s[12],C=s[1],H=s[5],at=s[9],j=s[13],ut=s[2],rt=s[6],V=s[10],tt=s[14],Y=s[3],vt=s[7],yt=s[11],It=s[15];return u[0]=f*I+h*C+p*ut+m*Y,u[4]=f*O+h*H+p*rt+m*vt,u[8]=f*z+h*at+p*V+m*yt,u[12]=f*A+h*j+p*tt+m*It,u[1]=_*I+g*C+v*ut+M*Y,u[5]=_*O+g*H+v*rt+M*vt,u[9]=_*z+g*at+v*V+M*yt,u[13]=_*A+g*j+v*tt+M*It,u[2]=T*I+E*C+y*ut+S*Y,u[6]=T*O+E*H+y*rt+S*vt,u[10]=T*z+E*at+y*V+S*yt,u[14]=T*A+E*j+y*tt+S*It,u[3]=U*I+N*C+R*ut+F*Y,u[7]=U*O+N*H+R*rt+F*vt,u[11]=U*z+N*at+R*V+F*yt,u[15]=U*A+N*j+R*tt+F*It,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],a=t[4],s=t[8],u=t[12],f=t[1],h=t[5],p=t[9],m=t[13],_=t[2],g=t[6],v=t[10],M=t[14],T=t[3],E=t[7],y=t[11],S=t[15];return T*(+u*p*g-s*m*g-u*h*v+a*m*v+s*h*M-a*p*M)+E*(+i*p*M-i*m*v+u*f*v-s*f*M+s*m*_-u*p*_)+y*(+i*m*g-i*h*M-u*f*g+a*f*M+u*h*_-a*m*_)+S*(-s*h*_-i*p*g+i*h*v+s*f*g-a*f*v+a*p*_)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,a){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=i,s[14]=a),this}invert(){const t=this.elements,i=t[0],a=t[1],s=t[2],u=t[3],f=t[4],h=t[5],p=t[6],m=t[7],_=t[8],g=t[9],v=t[10],M=t[11],T=t[12],E=t[13],y=t[14],S=t[15],U=g*y*m-E*v*m+E*p*M-h*y*M-g*p*S+h*v*S,N=T*v*m-_*y*m-T*p*M+f*y*M+_*p*S-f*v*S,R=_*E*m-T*g*m+T*h*M-f*E*M-_*h*S+f*g*S,F=T*g*p-_*E*p-T*h*v+f*E*v+_*h*y-f*g*y,I=i*U+a*N+s*R+u*F;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/I;return t[0]=U*O,t[1]=(E*v*u-g*y*u-E*s*M+a*y*M+g*s*S-a*v*S)*O,t[2]=(h*y*u-E*p*u+E*s*m-a*y*m-h*s*S+a*p*S)*O,t[3]=(g*p*u-h*v*u-g*s*m+a*v*m+h*s*M-a*p*M)*O,t[4]=N*O,t[5]=(_*y*u-T*v*u+T*s*M-i*y*M-_*s*S+i*v*S)*O,t[6]=(T*p*u-f*y*u-T*s*m+i*y*m+f*s*S-i*p*S)*O,t[7]=(f*v*u-_*p*u+_*s*m-i*v*m-f*s*M+i*p*M)*O,t[8]=R*O,t[9]=(T*g*u-_*E*u-T*a*M+i*E*M+_*a*S-i*g*S)*O,t[10]=(f*E*u-T*h*u+T*a*m-i*E*m-f*a*S+i*h*S)*O,t[11]=(_*h*u-f*g*u-_*a*m+i*g*m+f*a*M-i*h*M)*O,t[12]=F*O,t[13]=(_*E*s-T*g*s+T*a*v-i*E*v-_*a*y+i*g*y)*O,t[14]=(T*h*s-f*E*s-T*a*p+i*E*p+f*a*y-i*h*y)*O,t[15]=(f*g*s-_*h*s+_*a*p-i*g*p-f*a*v+i*h*v)*O,this}scale(t){const i=this.elements,a=t.x,s=t.y,u=t.z;return i[0]*=a,i[4]*=s,i[8]*=u,i[1]*=a,i[5]*=s,i[9]*=u,i[2]*=a,i[6]*=s,i[10]*=u,i[3]*=a,i[7]*=s,i[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,a,s))}makeTranslation(t,i,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,a,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,i,-a,0,0,a,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),a=Math.sin(t);return this.set(i,0,a,0,0,1,0,0,-a,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),a=Math.sin(t);return this.set(i,-a,0,0,a,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const a=Math.cos(i),s=Math.sin(i),u=1-a,f=t.x,h=t.y,p=t.z,m=u*f,_=u*h;return this.set(m*f+a,m*h-s*p,m*p+s*h,0,m*h+s*p,_*h+a,_*p-s*f,0,m*p-s*h,_*p+s*f,u*p*p+a,0,0,0,0,1),this}makeScale(t,i,a){return this.set(t,0,0,0,0,i,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,i,a,s,u,f){return this.set(1,a,u,0,t,1,f,0,i,s,1,0,0,0,0,1),this}compose(t,i,a){const s=this.elements,u=i._x,f=i._y,h=i._z,p=i._w,m=u+u,_=f+f,g=h+h,v=u*m,M=u*_,T=u*g,E=f*_,y=f*g,S=h*g,U=p*m,N=p*_,R=p*g,F=a.x,I=a.y,O=a.z;return s[0]=(1-(E+S))*F,s[1]=(M+R)*F,s[2]=(T-N)*F,s[3]=0,s[4]=(M-R)*I,s[5]=(1-(v+S))*I,s[6]=(y+U)*I,s[7]=0,s[8]=(T+N)*O,s[9]=(y-U)*O,s[10]=(1-(v+E))*O,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,i,a){const s=this.elements;let u=Bo.set(s[0],s[1],s[2]).length();const f=Bo.set(s[4],s[5],s[6]).length(),h=Bo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(u=-u),t.x=s[12],t.y=s[13],t.z=s[14],ea.copy(this);const m=1/u,_=1/f,g=1/h;return ea.elements[0]*=m,ea.elements[1]*=m,ea.elements[2]*=m,ea.elements[4]*=_,ea.elements[5]*=_,ea.elements[6]*=_,ea.elements[8]*=g,ea.elements[9]*=g,ea.elements[10]*=g,i.setFromRotationMatrix(ea),a.x=u,a.y=f,a.z=h,this}makePerspective(t,i,a,s,u,f,h=Ja){const p=this.elements,m=2*u/(i-t),_=2*u/(a-s),g=(i+t)/(i-t),v=(a+s)/(a-s);let M,T;if(h===Ja)M=-(f+u)/(f-u),T=-2*f*u/(f-u);else if(h===ah)M=-f/(f-u),T=-f*u/(f-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=_,p[9]=v,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,a,s,u,f,h=Ja){const p=this.elements,m=1/(i-t),_=1/(a-s),g=1/(f-u),v=(i+t)*m,M=(a+s)*_;let T,E;if(h===Ja)T=(f+u)*g,E=-2*g;else if(h===ah)T=u*g,E=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-v,p[1]=0,p[5]=2*_,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=E,p[14]=-T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,a=t.elements;for(let s=0;s<16;s++)if(i[s]!==a[s])return!1;return!0}fromArray(t,i=0){for(let a=0;a<16;a++)this.elements[a]=t[a+i];return this}toArray(t=[],i=0){const a=this.elements;return t[i]=a[0],t[i+1]=a[1],t[i+2]=a[2],t[i+3]=a[3],t[i+4]=a[4],t[i+5]=a[5],t[i+6]=a[6],t[i+7]=a[7],t[i+8]=a[8],t[i+9]=a[9],t[i+10]=a[10],t[i+11]=a[11],t[i+12]=a[12],t[i+13]=a[13],t[i+14]=a[14],t[i+15]=a[15],t}}const Bo=new ot,ea=new an,RR=new ot(0,0,0),CR=new ot(1,1,1),Br=new ot,Sf=new ot,Ei=new ot,tx=new an,ex=new Iu;class rr{constructor(t=0,i=0,a=0,s=rr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=a,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,a,s=this._order){return this._x=t,this._y=i,this._z=a,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,a=!0){const s=t.elements,u=s[0],f=s[4],h=s[8],p=s[1],m=s[5],_=s[9],g=s[2],v=s[6],M=s[10];switch(i){case"XYZ":this._y=Math.asin(ai(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-f,u)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-ai(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,u),this._z=0);break;case"ZXY":this._x=Math.asin(ai(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-f,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-ai(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,M),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-f,m));break;case"YZX":this._z=Math.asin(ai(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,u)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-ai(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-_,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,a){return tx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tx,i,a)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return ex.setFromEuler(this),this.setFromQuaternion(ex,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rr.DEFAULT_ORDER="XYZ";class iE{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wR=0;const nx=new ot,Fo=new Iu,ka=new an,yf=new ot,pu=new ot,DR=new ot,UR=new Iu,ix=new ot(1,0,0),ax=new ot(0,1,0),rx=new ot(0,0,1),sx={type:"added"},NR={type:"removed"},Ho={type:"childadded",child:null},fm={type:"childremoved",child:null};class Kn extends pl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wR++}),this.uuid=zu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kn.DEFAULT_UP.clone();const t=new ot,i=new rr,a=new Iu,s=new ot(1,1,1);function u(){a.setFromEuler(i,!1)}function f(){i.setFromQuaternion(a,void 0,!1)}i._onChange(u),a._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new an},normalMatrix:{value:new ue}}),this.matrix=new an,this.matrixWorld=new an,this.matrixAutoUpdate=Kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new iE,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Fo.setFromAxisAngle(t,i),this.quaternion.multiply(Fo),this}rotateOnWorldAxis(t,i){return Fo.setFromAxisAngle(t,i),this.quaternion.premultiply(Fo),this}rotateX(t){return this.rotateOnAxis(ix,t)}rotateY(t){return this.rotateOnAxis(ax,t)}rotateZ(t){return this.rotateOnAxis(rx,t)}translateOnAxis(t,i){return nx.copy(t).applyQuaternion(this.quaternion),this.position.add(nx.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(ix,t)}translateY(t){return this.translateOnAxis(ax,t)}translateZ(t){return this.translateOnAxis(rx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ka.copy(this.matrixWorld).invert())}lookAt(t,i,a){t.isVector3?yf.copy(t):yf.set(t,i,a);const s=this.parent;this.updateWorldMatrix(!0,!1),pu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ka.lookAt(pu,yf,this.up):ka.lookAt(yf,pu,this.up),this.quaternion.setFromRotationMatrix(ka),s&&(ka.extractRotation(s.matrixWorld),Fo.setFromRotationMatrix(ka),this.quaternion.premultiply(Fo.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sx),Ho.child=t,this.dispatchEvent(Ho),Ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(NR),fm.child=t,this.dispatchEvent(fm),fm.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ka.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ka.multiply(t.parent.matrixWorld)),t.applyMatrix4(ka),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sx),Ho.child=t,this.dispatchEvent(Ho),Ho.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let a=0,s=this.children.length;a<s;a++){const f=this.children[a].getObjectByProperty(t,i);if(f!==void 0)return f}}getObjectsByProperty(t,i,a=[]){this[t]===i&&a.push(this);const s=this.children;for(let u=0,f=s.length;u<f;u++)s[u].getObjectsByProperty(t,i,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pu,t,DR),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pu,UR,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].updateMatrixWorld(t)}updateWorldMatrix(t,i){const a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const s=this.children;for(let u=0,f=s.length;u<f;u++)s[u].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",a={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function u(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=u(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const g=p[m];u(t.shapes,g)}else u(t.shapes,p)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(u(t.materials,this.material[p]));s.material=h}else s.material=u(t.materials,this.material);if(this.children.length>0){s.children=[];for(let h=0;h<this.children.length;h++)s.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];s.animations.push(u(t.animations,p))}}if(i){const h=f(t.geometries),p=f(t.materials),m=f(t.textures),_=f(t.images),g=f(t.shapes),v=f(t.skeletons),M=f(t.animations),T=f(t.nodes);h.length>0&&(a.geometries=h),p.length>0&&(a.materials=p),m.length>0&&(a.textures=m),_.length>0&&(a.images=_),g.length>0&&(a.shapes=g),v.length>0&&(a.skeletons=v),M.length>0&&(a.animations=M),T.length>0&&(a.nodes=T)}return a.object=s,a;function f(h){const p=[];for(const m in h){const _=h[m];delete _.metadata,p.push(_)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let a=0;a<t.children.length;a++){const s=t.children[a];this.add(s.clone())}return this}}Kn.DEFAULT_UP=new ot(0,1,0);Kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const na=new ot,qa=new ot,hm=new ot,Ya=new ot,Go=new ot,Vo=new ot,ox=new ot,dm=new ot,pm=new ot,mm=new ot,_m=new on,gm=new on,vm=new on;class ia{constructor(t=new ot,i=new ot,a=new ot){this.a=t,this.b=i,this.c=a}static getNormal(t,i,a,s){s.subVectors(a,i),na.subVectors(t,i),s.cross(na);const u=s.lengthSq();return u>0?s.multiplyScalar(1/Math.sqrt(u)):s.set(0,0,0)}static getBarycoord(t,i,a,s,u){na.subVectors(s,i),qa.subVectors(a,i),hm.subVectors(t,i);const f=na.dot(na),h=na.dot(qa),p=na.dot(hm),m=qa.dot(qa),_=qa.dot(hm),g=f*m-h*h;if(g===0)return u.set(0,0,0),null;const v=1/g,M=(m*p-h*_)*v,T=(f*_-h*p)*v;return u.set(1-M-T,T,M)}static containsPoint(t,i,a,s){return this.getBarycoord(t,i,a,s,Ya)===null?!1:Ya.x>=0&&Ya.y>=0&&Ya.x+Ya.y<=1}static getInterpolation(t,i,a,s,u,f,h,p){return this.getBarycoord(t,i,a,s,Ya)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Ya.x),p.addScaledVector(f,Ya.y),p.addScaledVector(h,Ya.z),p)}static getInterpolatedAttribute(t,i,a,s,u,f){return _m.setScalar(0),gm.setScalar(0),vm.setScalar(0),_m.fromBufferAttribute(t,i),gm.fromBufferAttribute(t,a),vm.fromBufferAttribute(t,s),f.setScalar(0),f.addScaledVector(_m,u.x),f.addScaledVector(gm,u.y),f.addScaledVector(vm,u.z),f}static isFrontFacing(t,i,a,s){return na.subVectors(a,i),qa.subVectors(t,i),na.cross(qa).dot(s)<0}set(t,i,a){return this.a.copy(t),this.b.copy(i),this.c.copy(a),this}setFromPointsAndIndices(t,i,a,s){return this.a.copy(t[i]),this.b.copy(t[a]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,i,a,s){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return na.subVectors(this.c,this.b),qa.subVectors(this.a,this.b),na.cross(qa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ia.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ia.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,a,s,u){return ia.getInterpolation(t,this.a,this.b,this.c,i,a,s,u)}containsPoint(t){return ia.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ia.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const a=this.a,s=this.b,u=this.c;let f,h;Go.subVectors(s,a),Vo.subVectors(u,a),dm.subVectors(t,a);const p=Go.dot(dm),m=Vo.dot(dm);if(p<=0&&m<=0)return i.copy(a);pm.subVectors(t,s);const _=Go.dot(pm),g=Vo.dot(pm);if(_>=0&&g<=_)return i.copy(s);const v=p*g-_*m;if(v<=0&&p>=0&&_<=0)return f=p/(p-_),i.copy(a).addScaledVector(Go,f);mm.subVectors(t,u);const M=Go.dot(mm),T=Vo.dot(mm);if(T>=0&&M<=T)return i.copy(u);const E=M*m-p*T;if(E<=0&&m>=0&&T<=0)return h=m/(m-T),i.copy(a).addScaledVector(Vo,h);const y=_*T-M*g;if(y<=0&&g-_>=0&&M-T>=0)return ox.subVectors(u,s),h=(g-_)/(g-_+(M-T)),i.copy(s).addScaledVector(ox,h);const S=1/(y+E+v);return f=E*S,h=v*S,i.copy(a).addScaledVector(Go,f).addScaledVector(Vo,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const aE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},xf={h:0,s:0,l:0};function Sm(l,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?l+(t-l)*6*i:i<1/2?t:i<2/3?l+(t-l)*6*(2/3-i):l}class Ue{constructor(t,i,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,a)}set(t,i,a){if(i===void 0&&a===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,i,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=ki){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,i),this}setRGB(t,i,a,s=Ae.workingColorSpace){return this.r=t,this.g=i,this.b=a,Ae.toWorkingColorSpace(this,s),this}setHSL(t,i,a,s=Ae.workingColorSpace){if(t=_R(t,1),i=ai(i,0,1),a=ai(a,0,1),i===0)this.r=this.g=this.b=a;else{const u=a<=.5?a*(1+i):a+i-a*i,f=2*a-u;this.r=Sm(f,u,t+1/3),this.g=Sm(f,u,t),this.b=Sm(f,u,t-1/3)}return Ae.toWorkingColorSpace(this,s),this}setStyle(t,i=ki){function a(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const f=s[1],h=s[2];switch(f){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=s[1],f=u.length;if(f===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=ki){const a=aE[t.toLowerCase()];return a!==void 0?this.setHex(a,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}copyLinearToSRGB(t){return this.r=el(t.r),this.g=el(t.g),this.b=el(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ki){return Ae.fromWorkingColorSpace(Hn.copy(this),t),Math.round(ai(Hn.r*255,0,255))*65536+Math.round(ai(Hn.g*255,0,255))*256+Math.round(ai(Hn.b*255,0,255))}getHexString(t=ki){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ae.workingColorSpace){Ae.fromWorkingColorSpace(Hn.copy(this),i);const a=Hn.r,s=Hn.g,u=Hn.b,f=Math.max(a,s,u),h=Math.min(a,s,u);let p,m;const _=(h+f)/2;if(h===f)p=0,m=0;else{const g=f-h;switch(m=_<=.5?g/(f+h):g/(2-f-h),f){case a:p=(s-u)/g+(s<u?6:0);break;case s:p=(u-a)/g+2;break;case u:p=(a-s)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=_,t}getRGB(t,i=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(Hn.copy(this),i),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=ki){Ae.fromWorkingColorSpace(Hn.copy(this),t);const i=Hn.r,a=Hn.g,s=Hn.b;return t!==ki?`color(${t} ${i.toFixed(3)} ${a.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(a*255)},${Math.round(s*255)})`}offsetHSL(t,i,a){return this.getHSL(Fr),this.setHSL(Fr.h+t,Fr.s+i,Fr.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,a){return this.r=t.r+(i.r-t.r)*a,this.g=t.g+(i.g-t.g)*a,this.b=t.b+(i.b-t.b)*a,this}lerpHSL(t,i){this.getHSL(Fr),t.getHSL(xf);const a=nm(Fr.h,xf.h,i),s=nm(Fr.s,xf.s,i),u=nm(Fr.l,xf.l,i);return this.setHSL(a,s,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,a=this.g,s=this.b,u=t.elements;return this.r=u[0]*i+u[3]*a+u[6]*s,this.g=u[1]*i+u[4]*a+u[7]*s,this.b=u[2]*i+u[5]*a+u[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new Ue;Ue.NAMES=aE;let LR=0;class ml extends pl{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:LR++}),this.uuid=zu(),this.name="",this.blending=$o,this.side=Jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xm,this.blendDst=km,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=ol,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ky,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const a=t[i];if(a===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const s=this[i];if(s===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(a):s&&s.isVector3&&a&&a.isVector3?s.copy(a):this[i]=a}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const a={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==$o&&(a.blending=this.blending),this.side!==Jr&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==Xm&&(a.blendSrc=this.blendSrc),this.blendDst!==km&&(a.blendDst=this.blendDst),this.blendEquation!==Os&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==ol&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ky&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lo&&(a.stencilFail=this.stencilFail),this.stencilZFail!==Lo&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==Lo&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function s(u){const f=[];for(const h in u){const p=u[h];delete p.metadata,f.push(p)}return f}if(i){const u=s(t.textures),f=s(t.images);u.length>0&&(a.textures=u),f.length>0&&(a.images=f)}return a}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let a=null;if(i!==null){const s=i.length;a=new Array(s);for(let u=0;u!==s;++u)a[u]=i[u].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class rE extends ml{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.combine=GM,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const hn=new ot,Mf=new He;class dn{constructor(t,i,a=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=a,this.usage=qy,this.updateRanges=[],this.gpuType=Qa,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,a){t*=this.itemSize,a*=i.itemSize;for(let s=0,u=this.itemSize;s<u;s++)this.array[t+s]=i.array[a+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,a=this.count;i<a;i++)Mf.fromBufferAttribute(this,i),Mf.applyMatrix3(t),this.setXY(i,Mf.x,Mf.y);else if(this.itemSize===3)for(let i=0,a=this.count;i<a;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix3(t),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let i=0,a=this.count;i<a;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix4(t),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let i=0,a=this.count;i<a;i++)hn.fromBufferAttribute(this,i),hn.applyNormalMatrix(t),this.setXYZ(i,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let i=0,a=this.count;i<a;i++)hn.fromBufferAttribute(this,i),hn.transformDirection(t),this.setXYZ(i,hn.x,hn.y,hn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let a=this.array[t*this.itemSize+i];return this.normalized&&(a=fu(a,this.array)),a}setComponent(t,i,a){return this.normalized&&(a=ii(a,this.array)),this.array[t*this.itemSize+i]=a,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=fu(i,this.array)),i}setX(t,i){return this.normalized&&(i=ii(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=fu(i,this.array)),i}setY(t,i){return this.normalized&&(i=ii(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=fu(i,this.array)),i}setZ(t,i){return this.normalized&&(i=ii(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=fu(i,this.array)),i}setW(t,i){return this.normalized&&(i=ii(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,a){return t*=this.itemSize,this.normalized&&(i=ii(i,this.array),a=ii(a,this.array)),this.array[t+0]=i,this.array[t+1]=a,this}setXYZ(t,i,a,s){return t*=this.itemSize,this.normalized&&(i=ii(i,this.array),a=ii(a,this.array),s=ii(s,this.array)),this.array[t+0]=i,this.array[t+1]=a,this.array[t+2]=s,this}setXYZW(t,i,a,s,u){return t*=this.itemSize,this.normalized&&(i=ii(i,this.array),a=ii(a,this.array),s=ii(s,this.array),u=ii(u,this.array)),this.array[t+0]=i,this.array[t+1]=a,this.array[t+2]=s,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qy&&(t.usage=this.usage),t}}class sE extends dn{constructor(t,i,a){super(new Uint16Array(t),i,a)}}class oE extends dn{constructor(t,i,a){super(new Uint32Array(t),i,a)}}class er extends dn{constructor(t,i,a){super(new Float32Array(t),i,a)}}let OR=0;const Vi=new an,ym=new Kn,Xo=new ot,Ti=new Bu,mu=new Bu,An=new ot;class sa extends pl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:OR++}),this.uuid=zu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tE(t)?oE:sE)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,a=0){this.groups.push({start:t,count:i,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const u=new ue().getNormalMatrix(t);a.applyNormalMatrix(u),a.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,i,a){return Vi.makeTranslation(t,i,a),this.applyMatrix4(Vi),this}scale(t,i,a){return Vi.makeScale(t,i,a),this.applyMatrix4(Vi),this}lookAt(t){return ym.lookAt(t),ym.updateMatrix(),this.applyMatrix4(ym.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xo).negate(),this.translate(Xo.x,Xo.y,Xo.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const a=[];for(let s=0,u=t.length;s<u;s++){const f=t[s];a.push(f.x,f.y,f.z||0)}this.setAttribute("position",new er(a,3))}else{for(let a=0,s=i.count;a<s;a++){const u=t[a];i.setXYZ(a,u.x,u.y,u.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bu);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let a=0,s=i.length;a<s;a++){const u=i[a];Ti.setFromBufferAttribute(u),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fu);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){const a=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),i)for(let u=0,f=i.length;u<f;u++){const h=i[u];mu.setFromBufferAttribute(h),this.morphTargetsRelative?(An.addVectors(Ti.min,mu.min),Ti.expandByPoint(An),An.addVectors(Ti.max,mu.max),Ti.expandByPoint(An)):(Ti.expandByPoint(mu.min),Ti.expandByPoint(mu.max))}Ti.getCenter(a);let s=0;for(let u=0,f=t.count;u<f;u++)An.fromBufferAttribute(t,u),s=Math.max(s,a.distanceToSquared(An));if(i)for(let u=0,f=i.length;u<f;u++){const h=i[u],p=this.morphTargetsRelative;for(let m=0,_=h.count;m<_;m++)An.fromBufferAttribute(h,m),p&&(Xo.fromBufferAttribute(t,m),An.add(Xo)),s=Math.max(s,a.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=i.position,s=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*a.count),4));const f=this.getAttribute("tangent"),h=[],p=[];for(let z=0;z<a.count;z++)h[z]=new ot,p[z]=new ot;const m=new ot,_=new ot,g=new ot,v=new He,M=new He,T=new He,E=new ot,y=new ot;function S(z,A,C){m.fromBufferAttribute(a,z),_.fromBufferAttribute(a,A),g.fromBufferAttribute(a,C),v.fromBufferAttribute(u,z),M.fromBufferAttribute(u,A),T.fromBufferAttribute(u,C),_.sub(m),g.sub(m),M.sub(v),T.sub(v);const H=1/(M.x*T.y-T.x*M.y);isFinite(H)&&(E.copy(_).multiplyScalar(T.y).addScaledVector(g,-M.y).multiplyScalar(H),y.copy(g).multiplyScalar(M.x).addScaledVector(_,-T.x).multiplyScalar(H),h[z].add(E),h[A].add(E),h[C].add(E),p[z].add(y),p[A].add(y),p[C].add(y))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let z=0,A=U.length;z<A;++z){const C=U[z],H=C.start,at=C.count;for(let j=H,ut=H+at;j<ut;j+=3)S(t.getX(j+0),t.getX(j+1),t.getX(j+2))}const N=new ot,R=new ot,F=new ot,I=new ot;function O(z){F.fromBufferAttribute(s,z),I.copy(F);const A=h[z];N.copy(A),N.sub(F.multiplyScalar(F.dot(A))).normalize(),R.crossVectors(I,A);const H=R.dot(p[z])<0?-1:1;f.setXYZW(z,N.x,N.y,N.z,H)}for(let z=0,A=U.length;z<A;++z){const C=U[z],H=C.start,at=C.count;for(let j=H,ut=H+at;j<ut;j+=3)O(t.getX(j+0)),O(t.getX(j+1)),O(t.getX(j+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new dn(new Float32Array(i.count*3),3),this.setAttribute("normal",a);else for(let v=0,M=a.count;v<M;v++)a.setXYZ(v,0,0,0);const s=new ot,u=new ot,f=new ot,h=new ot,p=new ot,m=new ot,_=new ot,g=new ot;if(t)for(let v=0,M=t.count;v<M;v+=3){const T=t.getX(v+0),E=t.getX(v+1),y=t.getX(v+2);s.fromBufferAttribute(i,T),u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,y),_.subVectors(f,u),g.subVectors(s,u),_.cross(g),h.fromBufferAttribute(a,T),p.fromBufferAttribute(a,E),m.fromBufferAttribute(a,y),h.add(_),p.add(_),m.add(_),a.setXYZ(T,h.x,h.y,h.z),a.setXYZ(E,p.x,p.y,p.z),a.setXYZ(y,m.x,m.y,m.z)}else for(let v=0,M=i.count;v<M;v+=3)s.fromBufferAttribute(i,v+0),u.fromBufferAttribute(i,v+1),f.fromBufferAttribute(i,v+2),_.subVectors(f,u),g.subVectors(s,u),_.cross(g),a.setXYZ(v+0,_.x,_.y,_.z),a.setXYZ(v+1,_.x,_.y,_.z),a.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,a=t.count;i<a;i++)An.fromBufferAttribute(t,i),An.normalize(),t.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function t(h,p){const m=h.array,_=h.itemSize,g=h.normalized,v=new m.constructor(p.length*_);let M=0,T=0;for(let E=0,y=p.length;E<y;E++){h.isInterleavedBufferAttribute?M=p[E]*h.data.stride+h.offset:M=p[E]*_;for(let S=0;S<_;S++)v[T++]=m[M++]}return new dn(v,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new sa,a=this.index.array,s=this.attributes;for(const h in s){const p=s[h],m=t(p,a);i.setAttribute(h,m)}const u=this.morphAttributes;for(const h in u){const p=[],m=u[h];for(let _=0,g=m.length;_<g;_++){const v=m[_],M=t(v,a);p.push(M)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let h=0,p=f.length;h<p;h++){const m=f[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const a=this.attributes;for(const p in a){const m=a[p];t.data.attributes[p]=m.toJSON(t.data)}const s={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let g=0,v=m.length;g<v;g++){const M=m[g];_.push(M.toJSON(t.data))}_.length>0&&(s[p]=_,u=!0)}u&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(t.data.groups=JSON.parse(JSON.stringify(f)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const a=t.index;a!==null&&this.setIndex(a.clone(i));const s=t.attributes;for(const m in s){const _=s[m];this.setAttribute(m,_.clone(i))}const u=t.morphAttributes;for(const m in u){const _=[],g=u[m];for(let v=0,M=g.length;v<M;v++)_.push(g[v].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=t.morphTargetsRelative;const f=t.groups;for(let m=0,_=f.length;m<_;m++){const g=f[m];this.addGroup(g.start,g.count,g.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lx=new an,As=new ig,Ef=new Fu,ux=new ot,Tf=new ot,bf=new ot,Af=new ot,xm=new ot,Rf=new ot,cx=new ot,Cf=new ot;class $a extends Kn{constructor(t=new sa,i=new rE){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const s=i[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=s.length;u<f;u++){const h=s[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(t,i){const a=this.geometry,s=a.attributes.position,u=a.morphAttributes.position,f=a.morphTargetsRelative;i.fromBufferAttribute(s,t);const h=this.morphTargetInfluences;if(u&&h){Rf.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const _=h[p],g=u[p];_!==0&&(xm.fromBufferAttribute(g,t),f?Rf.addScaledVector(xm,_):Rf.addScaledVector(xm.sub(i),_))}i.add(Rf)}return i}raycast(t,i){const a=this.geometry,s=this.material,u=this.matrixWorld;s!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Ef.copy(a.boundingSphere),Ef.applyMatrix4(u),As.copy(t.ray).recast(t.near),!(Ef.containsPoint(As.origin)===!1&&(As.intersectSphere(Ef,ux)===null||As.origin.distanceToSquared(ux)>(t.far-t.near)**2))&&(lx.copy(u).invert(),As.copy(t.ray).applyMatrix4(lx),!(a.boundingBox!==null&&As.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,i,As)))}_computeIntersections(t,i,a){let s;const u=this.geometry,f=this.material,h=u.index,p=u.attributes.position,m=u.attributes.uv,_=u.attributes.uv1,g=u.attributes.normal,v=u.groups,M=u.drawRange;if(h!==null)if(Array.isArray(f))for(let T=0,E=v.length;T<E;T++){const y=v[T],S=f[y.materialIndex],U=Math.max(y.start,M.start),N=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let R=U,F=N;R<F;R+=3){const I=h.getX(R),O=h.getX(R+1),z=h.getX(R+2);s=wf(this,S,t,a,m,_,g,I,O,z),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=y.materialIndex,i.push(s))}}else{const T=Math.max(0,M.start),E=Math.min(h.count,M.start+M.count);for(let y=T,S=E;y<S;y+=3){const U=h.getX(y),N=h.getX(y+1),R=h.getX(y+2);s=wf(this,f,t,a,m,_,g,U,N,R),s&&(s.faceIndex=Math.floor(y/3),i.push(s))}}else if(p!==void 0)if(Array.isArray(f))for(let T=0,E=v.length;T<E;T++){const y=v[T],S=f[y.materialIndex],U=Math.max(y.start,M.start),N=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let R=U,F=N;R<F;R+=3){const I=R,O=R+1,z=R+2;s=wf(this,S,t,a,m,_,g,I,O,z),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=y.materialIndex,i.push(s))}}else{const T=Math.max(0,M.start),E=Math.min(p.count,M.start+M.count);for(let y=T,S=E;y<S;y+=3){const U=y,N=y+1,R=y+2;s=wf(this,f,t,a,m,_,g,U,N,R),s&&(s.faceIndex=Math.floor(y/3),i.push(s))}}}}function PR(l,t,i,a,s,u,f,h){let p;if(t.side===ci?p=a.intersectTriangle(f,u,s,!0,h):p=a.intersectTriangle(s,u,f,t.side===Jr,h),p===null)return null;Cf.copy(h),Cf.applyMatrix4(l.matrixWorld);const m=i.ray.origin.distanceTo(Cf);return m<i.near||m>i.far?null:{distance:m,point:Cf.clone(),object:l}}function wf(l,t,i,a,s,u,f,h,p,m){l.getVertexPosition(h,Tf),l.getVertexPosition(p,bf),l.getVertexPosition(m,Af);const _=PR(l,t,i,a,Tf,bf,Af,cx);if(_){const g=new ot;ia.getBarycoord(cx,Tf,bf,Af,g),s&&(_.uv=ia.getInterpolatedAttribute(s,h,p,m,g,new He)),u&&(_.uv1=ia.getInterpolatedAttribute(u,h,p,m,g,new He)),f&&(_.normal=ia.getInterpolatedAttribute(f,h,p,m,g,new ot),_.normal.dot(a.direction)>0&&_.normal.multiplyScalar(-1));const v={a:h,b:p,c:m,normal:new ot,materialIndex:0};ia.getNormal(Tf,bf,Af,v.normal),_.face=v,_.barycoord=g}return _}class Hu extends sa{constructor(t=1,i=1,a=1,s=1,u=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:a,widthSegments:s,heightSegments:u,depthSegments:f};const h=this;s=Math.floor(s),u=Math.floor(u),f=Math.floor(f);const p=[],m=[],_=[],g=[];let v=0,M=0;T("z","y","x",-1,-1,a,i,t,f,u,0),T("z","y","x",1,-1,a,i,-t,f,u,1),T("x","z","y",1,1,t,a,i,s,f,2),T("x","z","y",1,-1,t,a,-i,s,f,3),T("x","y","z",1,-1,t,i,a,s,u,4),T("x","y","z",-1,-1,t,i,-a,s,u,5),this.setIndex(p),this.setAttribute("position",new er(m,3)),this.setAttribute("normal",new er(_,3)),this.setAttribute("uv",new er(g,2));function T(E,y,S,U,N,R,F,I,O,z,A){const C=R/O,H=F/z,at=R/2,j=F/2,ut=I/2,rt=O+1,V=z+1;let tt=0,Y=0;const vt=new ot;for(let yt=0;yt<V;yt++){const It=yt*H-j;for(let Kt=0;Kt<rt;Kt++){const de=Kt*C-at;vt[E]=de*U,vt[y]=It*N,vt[S]=ut,m.push(vt.x,vt.y,vt.z),vt[E]=0,vt[y]=0,vt[S]=I>0?1:-1,_.push(vt.x,vt.y,vt.z),g.push(Kt/O),g.push(1-yt/z),tt+=1}}for(let yt=0;yt<z;yt++)for(let It=0;It<O;It++){const Kt=v+It+rt*yt,de=v+It+rt*(yt+1),L=v+(It+1)+rt*(yt+1),k=v+(It+1)+rt*yt;p.push(Kt,de,k),p.push(de,L,k),Y+=6}h.addGroup(M,Y,A),M+=Y,v+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hu(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function hl(l){const t={};for(const i in l){t[i]={};for(const a in l[i]){const s=l[i][a];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][a]=null):t[i][a]=s.clone():Array.isArray(s)?t[i][a]=s.slice():t[i][a]=s}}return t}function jn(l){const t={};for(let i=0;i<l.length;i++){const a=hl(l[i]);for(const s in a)t[s]=a[s]}return t}function zR(l){const t=[];for(let i=0;i<l.length;i++)t.push(l[i].clone());return t}function lE(l){const t=l.getRenderTarget();return t===null?l.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const IR={clone:hl,merge:jn};var BR=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,FR=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sr extends ml{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=BR,this.fragmentShader=FR,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hl(t.uniforms),this.uniformsGroups=zR(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const s in this.uniforms){const f=this.uniforms[s].value;f&&f.isTexture?i.uniforms[s]={type:"t",value:f.toJSON(t).uuid}:f&&f.isColor?i.uniforms[s]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[s]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[s]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[s]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[s]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[s]={type:"m4",value:f.toArray()}:i.uniforms[s]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const a={};for(const s in this.extensions)this.extensions[s]===!0&&(a[s]=!0);return Object.keys(a).length>0&&(i.extensions=a),i}}class uE extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new an,this.projectionMatrix=new an,this.projectionMatrixInverse=new an,this.coordinateSystem=Ja}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hr=new ot,fx=new He,hx=new He;class qi extends uE{constructor(t=50,i=1,a=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=s,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=C_*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(em*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return C_*2*Math.atan(Math.tan(em*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,a){Hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hr.x,Hr.y).multiplyScalar(-t/Hr.z),Hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Hr.x,Hr.y).multiplyScalar(-t/Hr.z)}getViewSize(t,i){return this.getViewBounds(t,fx,hx),i.subVectors(hx,fx)}setViewOffset(t,i,a,s,u,f){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=s,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(em*.5*this.fov)/this.zoom,a=2*i,s=this.aspect*a,u=-.5*s;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,m=f.fullHeight;u+=f.offsetX*s/p,i-=f.offsetY*a/m,s*=f.width/p,a*=f.height/m}const h=this.filmOffset;h!==0&&(u+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+s,i,i-a,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ko=-90,qo=1;class HR extends Kn{constructor(t,i,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qi(ko,qo,t,i);s.layers=this.layers,this.add(s);const u=new qi(ko,qo,t,i);u.layers=this.layers,this.add(u);const f=new qi(ko,qo,t,i);f.layers=this.layers,this.add(f);const h=new qi(ko,qo,t,i);h.layers=this.layers,this.add(h);const p=new qi(ko,qo,t,i);p.layers=this.layers,this.add(p);const m=new qi(ko,qo,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[a,s,u,f,h,p]=i;for(const m of i)this.remove(m);if(t===Ja)a.up.set(0,1,0),a.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===ah)a.up.set(0,-1,0),a.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,f,h,p,m,_]=this.children,g=t.getRenderTarget(),v=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const E=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,t.setRenderTarget(a,0,s),t.render(i,u),t.setRenderTarget(a,1,s),t.render(i,f),t.setRenderTarget(a,2,s),t.render(i,h),t.setRenderTarget(a,3,s),t.render(i,p),t.setRenderTarget(a,4,s),t.render(i,m),a.texture.generateMipmaps=E,t.setRenderTarget(a,5,s),t.render(i,_),t.setRenderTarget(g,v,M),t.xr.enabled=T,a.texture.needsPMREMUpdate=!0}}class cE extends fi{constructor(t,i,a,s,u,f,h,p,m,_){t=t!==void 0?t:[],i=i!==void 0?i:ll,super(t,i,a,s,u,f,h,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class GR extends ks{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const a={width:t,height:t,depth:1},s=[a,a,a,a,a,a];this.texture=new cE(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ea}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hu(5,5,5),u=new sr({name:"CubemapFromEquirect",uniforms:hl(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:ci,blending:Wr});u.uniforms.tEquirect.value=i;const f=new $a(s,u),h=i.minFilter;return i.minFilter===Bs&&(i.minFilter=Ea),new HR(1,10,this).update(t,f),i.minFilter=h,f.geometry.dispose(),f.material.dispose(),this}clear(t,i,a,s){const u=t.getRenderTarget();for(let f=0;f<6;f++)t.setRenderTarget(this,f),t.clear(i,a,s);t.setRenderTarget(u)}}const Mm=new ot,VR=new ot,XR=new ue;class Ns{constructor(t=new ot(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,a,s){return this.normal.set(t,i,a),this.constant=s,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,a){const s=Mm.subVectors(a,i).cross(VR.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const a=t.delta(Mm),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const u=-(t.start.dot(this.normal)+this.constant)/s;return u<0||u>1?null:i.copy(t.start).addScaledVector(a,u)}intersectsLine(t){const i=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return i<0&&a>0||a<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const a=i||XR.getNormalMatrix(t),s=this.coplanarPoint(Mm).applyMatrix4(t),u=this.normal.applyMatrix3(a).normalize();return this.constant=-s.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Rs=new Fu,Df=new ot;class fE{constructor(t=new Ns,i=new Ns,a=new Ns,s=new Ns,u=new Ns,f=new Ns){this.planes=[t,i,a,s,u,f]}set(t,i,a,s,u,f){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(a),h[3].copy(s),h[4].copy(u),h[5].copy(f),this}copy(t){const i=this.planes;for(let a=0;a<6;a++)i[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,i=Ja){const a=this.planes,s=t.elements,u=s[0],f=s[1],h=s[2],p=s[3],m=s[4],_=s[5],g=s[6],v=s[7],M=s[8],T=s[9],E=s[10],y=s[11],S=s[12],U=s[13],N=s[14],R=s[15];if(a[0].setComponents(p-u,v-m,y-M,R-S).normalize(),a[1].setComponents(p+u,v+m,y+M,R+S).normalize(),a[2].setComponents(p+f,v+_,y+T,R+U).normalize(),a[3].setComponents(p-f,v-_,y-T,R-U).normalize(),a[4].setComponents(p-h,v-g,y-E,R-N).normalize(),i===Ja)a[5].setComponents(p+h,v+g,y+E,R+N).normalize();else if(i===ah)a[5].setComponents(h,g,E,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Rs.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){return Rs.center.set(0,0,0),Rs.radius=.7071067811865476,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){const i=this.planes,a=t.center,s=-t.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(a)<s)return!1;return!0}intersectsBox(t){const i=this.planes;for(let a=0;a<6;a++){const s=i[a];if(Df.x=s.normal.x>0?t.max.x:t.min.x,Df.y=s.normal.y>0?t.max.y:t.min.y,Df.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Df)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let a=0;a<6;a++)if(i[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hE(){let l=null,t=!1,i=null,a=null;function s(u,f){i(u,f),a=l.requestAnimationFrame(s)}return{start:function(){t!==!0&&i!==null&&(a=l.requestAnimationFrame(s),t=!0)},stop:function(){l.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(u){i=u},setContext:function(u){l=u}}}function kR(l){const t=new WeakMap;function i(h,p){const m=h.array,_=h.usage,g=m.byteLength,v=l.createBuffer();l.bindBuffer(p,v),l.bufferData(p,m,_),h.onUploadCallback();let M;if(m instanceof Float32Array)M=l.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?M=l.HALF_FLOAT:M=l.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=l.SHORT;else if(m instanceof Uint32Array)M=l.UNSIGNED_INT;else if(m instanceof Int32Array)M=l.INT;else if(m instanceof Int8Array)M=l.BYTE;else if(m instanceof Uint8Array)M=l.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=l.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:g}}function a(h,p,m){const _=p.array,g=p.updateRanges;if(l.bindBuffer(m,h),g.length===0)l.bufferSubData(m,0,_);else{g.sort((M,T)=>M.start-T.start);let v=0;for(let M=1;M<g.length;M++){const T=g[v],E=g[M];E.start<=T.start+T.count+1?T.count=Math.max(T.count,E.start+E.count-T.start):(++v,g[v]=E)}g.length=v+1;for(let M=0,T=g.length;M<T;M++){const E=g[M];l.bufferSubData(m,E.start*_.BYTES_PER_ELEMENT,_,E.start,E.count)}p.clearUpdateRanges()}p.onUploadCallback()}function s(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=t.get(h);p&&(l.deleteBuffer(p.buffer),t.delete(h))}function f(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=t.get(h);(!_||_.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=t.get(h);if(m===void 0)t.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(m.buffer,h,p),m.version=h.version}}return{get:s,remove:u,update:f}}class dh extends sa{constructor(t=1,i=1,a=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:a,heightSegments:s};const u=t/2,f=i/2,h=Math.floor(a),p=Math.floor(s),m=h+1,_=p+1,g=t/h,v=i/p,M=[],T=[],E=[],y=[];for(let S=0;S<_;S++){const U=S*v-f;for(let N=0;N<m;N++){const R=N*g-u;T.push(R,-U,0),E.push(0,0,1),y.push(N/h),y.push(1-S/p)}}for(let S=0;S<p;S++)for(let U=0;U<h;U++){const N=U+m*S,R=U+m*(S+1),F=U+1+m*(S+1),I=U+1+m*S;M.push(N,R,I),M.push(R,F,I)}this.setIndex(M),this.setAttribute("position",new er(T,3)),this.setAttribute("normal",new er(E,3)),this.setAttribute("uv",new er(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dh(t.width,t.height,t.widthSegments,t.heightSegments)}}var qR=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,YR=`#ifdef USE_ALPHAHASH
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
#endif`,WR=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ZR=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jR=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,KR=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,QR=`#ifdef USE_AOMAP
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
#endif`,JR=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$R=`#ifdef USE_BATCHING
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
#endif`,tC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aC=`#ifdef USE_IRIDESCENCE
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
#endif`,rC=`#ifdef USE_BUMPMAP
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
#endif`,sC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cC=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fC=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hC=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dC=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pC=`#define PI 3.141592653589793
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
} // validated`,mC=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_C=`vec3 transformedNormal = objectNormal;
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
#endif`,gC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,SC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xC="gl_FragColor = linearToOutputTexel( gl_FragColor );",MC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,EC=`#ifdef USE_ENVMAP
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
#endif`,TC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bC=`#ifdef USE_ENVMAP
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
#endif`,AC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RC=`#ifdef USE_ENVMAP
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
#endif`,CC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,DC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,UC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,NC=`#ifdef USE_GRADIENTMAP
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
}`,LC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,PC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zC=`uniform bool receiveShadow;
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
#endif`,IC=`#ifdef USE_ENVMAP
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
#endif`,BC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,FC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,HC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VC=`PhysicalMaterial material;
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
#endif`,XC=`struct PhysicalMaterial {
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
}`,kC=`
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
#endif`,qC=`#if defined( RE_IndirectDiffuse )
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
#endif`,YC=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,WC=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ZC=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jC=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KC=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,JC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$C=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t2=`#if defined( USE_POINTS_UV )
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
#endif`,e2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s2=`#ifdef USE_MORPHTARGETS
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
#endif`,o2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d2=`#ifdef USE_NORMALMAP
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
#endif`,p2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w2=`float getShadowMask() {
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
}`,D2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U2=`#ifdef USE_SKINNING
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
#endif`,N2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L2=`#ifdef USE_SKINNING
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
#endif`,O2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B2=`#ifdef USE_TRANSMISSION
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
#endif`,F2=`#ifdef USE_TRANSMISSION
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
#endif`,H2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const k2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q2=`uniform sampler2D t2D;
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
}`,Y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K2=`#include <common>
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
}`,Q2=`#if DEPTH_PACKING == 3200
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
}`,J2=`#define DISTANCE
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
}`,$2=`#define DISTANCE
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
}`,tw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ew=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nw=`uniform float scale;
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
}`,iw=`uniform vec3 diffuse;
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
}`,aw=`#include <common>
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
}`,rw=`uniform vec3 diffuse;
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
}`,sw=`#define LAMBERT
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
}`,ow=`#define LAMBERT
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
}`,lw=`#define MATCAP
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
}`,uw=`#define MATCAP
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
}`,cw=`#define NORMAL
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
}`,fw=`#define NORMAL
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
}`,hw=`#define PHONG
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
}`,dw=`#define PHONG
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
}`,pw=`#define STANDARD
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
}`,mw=`#define STANDARD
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
}`,_w=`#define TOON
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
}`,gw=`#define TOON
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
}`,vw=`uniform float size;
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
}`,Sw=`uniform vec3 diffuse;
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
}`,yw=`#include <common>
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
}`,xw=`uniform vec3 color;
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
}`,Mw=`uniform float rotation;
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
}`,Ew=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:qR,alphahash_pars_fragment:YR,alphamap_fragment:WR,alphamap_pars_fragment:ZR,alphatest_fragment:jR,alphatest_pars_fragment:KR,aomap_fragment:QR,aomap_pars_fragment:JR,batching_pars_vertex:$R,batching_vertex:tC,begin_vertex:eC,beginnormal_vertex:nC,bsdfs:iC,iridescence_fragment:aC,bumpmap_pars_fragment:rC,clipping_planes_fragment:sC,clipping_planes_pars_fragment:oC,clipping_planes_pars_vertex:lC,clipping_planes_vertex:uC,color_fragment:cC,color_pars_fragment:fC,color_pars_vertex:hC,color_vertex:dC,common:pC,cube_uv_reflection_fragment:mC,defaultnormal_vertex:_C,displacementmap_pars_vertex:gC,displacementmap_vertex:vC,emissivemap_fragment:SC,emissivemap_pars_fragment:yC,colorspace_fragment:xC,colorspace_pars_fragment:MC,envmap_fragment:EC,envmap_common_pars_fragment:TC,envmap_pars_fragment:bC,envmap_pars_vertex:AC,envmap_physical_pars_fragment:IC,envmap_vertex:RC,fog_vertex:CC,fog_pars_vertex:wC,fog_fragment:DC,fog_pars_fragment:UC,gradientmap_pars_fragment:NC,lightmap_pars_fragment:LC,lights_lambert_fragment:OC,lights_lambert_pars_fragment:PC,lights_pars_begin:zC,lights_toon_fragment:BC,lights_toon_pars_fragment:FC,lights_phong_fragment:HC,lights_phong_pars_fragment:GC,lights_physical_fragment:VC,lights_physical_pars_fragment:XC,lights_fragment_begin:kC,lights_fragment_maps:qC,lights_fragment_end:YC,logdepthbuf_fragment:WC,logdepthbuf_pars_fragment:ZC,logdepthbuf_pars_vertex:jC,logdepthbuf_vertex:KC,map_fragment:QC,map_pars_fragment:JC,map_particle_fragment:$C,map_particle_pars_fragment:t2,metalnessmap_fragment:e2,metalnessmap_pars_fragment:n2,morphinstance_vertex:i2,morphcolor_vertex:a2,morphnormal_vertex:r2,morphtarget_pars_vertex:s2,morphtarget_vertex:o2,normal_fragment_begin:l2,normal_fragment_maps:u2,normal_pars_fragment:c2,normal_pars_vertex:f2,normal_vertex:h2,normalmap_pars_fragment:d2,clearcoat_normal_fragment_begin:p2,clearcoat_normal_fragment_maps:m2,clearcoat_pars_fragment:_2,iridescence_pars_fragment:g2,opaque_fragment:v2,packing:S2,premultiplied_alpha_fragment:y2,project_vertex:x2,dithering_fragment:M2,dithering_pars_fragment:E2,roughnessmap_fragment:T2,roughnessmap_pars_fragment:b2,shadowmap_pars_fragment:A2,shadowmap_pars_vertex:R2,shadowmap_vertex:C2,shadowmask_pars_fragment:w2,skinbase_vertex:D2,skinning_pars_vertex:U2,skinning_vertex:N2,skinnormal_vertex:L2,specularmap_fragment:O2,specularmap_pars_fragment:P2,tonemapping_fragment:z2,tonemapping_pars_fragment:I2,transmission_fragment:B2,transmission_pars_fragment:F2,uv_pars_fragment:H2,uv_pars_vertex:G2,uv_vertex:V2,worldpos_vertex:X2,background_vert:k2,background_frag:q2,backgroundCube_vert:Y2,backgroundCube_frag:W2,cube_vert:Z2,cube_frag:j2,depth_vert:K2,depth_frag:Q2,distanceRGBA_vert:J2,distanceRGBA_frag:$2,equirect_vert:tw,equirect_frag:ew,linedashed_vert:nw,linedashed_frag:iw,meshbasic_vert:aw,meshbasic_frag:rw,meshlambert_vert:sw,meshlambert_frag:ow,meshmatcap_vert:lw,meshmatcap_frag:uw,meshnormal_vert:cw,meshnormal_frag:fw,meshphong_vert:hw,meshphong_frag:dw,meshphysical_vert:pw,meshphysical_frag:mw,meshtoon_vert:_w,meshtoon_frag:gw,points_vert:vw,points_frag:Sw,shadow_vert:yw,shadow_frag:xw,sprite_vert:Mw,sprite_frag:Ew},wt={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ya={basic:{uniforms:jn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:jn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:jn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:jn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:jn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:jn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:jn([wt.points,wt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:jn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:jn([wt.common,wt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:jn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:jn([wt.sprite,wt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:jn([wt.common,wt.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:jn([wt.lights,wt.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};ya.physical={uniforms:jn([ya.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const Uf={r:0,b:0,g:0},Cs=new rr,Tw=new an;function bw(l,t,i,a,s,u,f){const h=new Ue(0);let p=u===!0?0:1,m,_,g=null,v=0,M=null;function T(U){let N=U.isScene===!0?U.background:null;return N&&N.isTexture&&(N=(U.backgroundBlurriness>0?i:t).get(N)),N}function E(U){let N=!1;const R=T(U);R===null?S(h,p):R&&R.isColor&&(S(R,1),N=!0);const F=l.xr.getEnvironmentBlendMode();F==="additive"?a.buffers.color.setClear(0,0,0,1,f):F==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,f),(l.autoClear||N)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),l.clear(l.autoClearColor,l.autoClearDepth,l.autoClearStencil))}function y(U,N){const R=T(N);R&&(R.isCubeTexture||R.mapping===fh)?(_===void 0&&(_=new $a(new Hu(1,1,1),new sr({name:"BackgroundCubeMaterial",uniforms:hl(ya.backgroundCube.uniforms),vertexShader:ya.backgroundCube.vertexShader,fragmentShader:ya.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(F,I,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(_)),Cs.copy(N.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),_.material.uniforms.envMap.value=R,_.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Tw.makeRotationFromEuler(Cs)),_.material.toneMapped=Ae.getTransfer(R.colorSpace)!==Be,(g!==R||v!==R.version||M!==l.toneMapping)&&(_.material.needsUpdate=!0,g=R,v=R.version,M=l.toneMapping),_.layers.enableAll(),U.unshift(_,_.geometry,_.material,0,0,null)):R&&R.isTexture&&(m===void 0&&(m=new $a(new dh(2,2),new sr({name:"BackgroundMaterial",uniforms:hl(ya.background.uniforms),vertexShader:ya.background.vertexShader,fragmentShader:ya.background.fragmentShader,side:Jr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=R,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.toneMapped=Ae.getTransfer(R.colorSpace)!==Be,R.matrixAutoUpdate===!0&&R.updateMatrix(),m.material.uniforms.uvTransform.value.copy(R.matrix),(g!==R||v!==R.version||M!==l.toneMapping)&&(m.material.needsUpdate=!0,g=R,v=R.version,M=l.toneMapping),m.layers.enableAll(),U.unshift(m,m.geometry,m.material,0,0,null))}function S(U,N){U.getRGB(Uf,lE(l)),a.buffers.color.setClear(Uf.r,Uf.g,Uf.b,N,f)}return{getClearColor:function(){return h},setClearColor:function(U,N=1){h.set(U),p=N,S(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(U){p=U,S(h,p)},render:E,addToRenderList:y}}function Aw(l,t){const i=l.getParameter(l.MAX_VERTEX_ATTRIBS),a={},s=v(null);let u=s,f=!1;function h(C,H,at,j,ut){let rt=!1;const V=g(j,at,H);u!==V&&(u=V,m(u.object)),rt=M(C,j,at,ut),rt&&T(C,j,at,ut),ut!==null&&t.update(ut,l.ELEMENT_ARRAY_BUFFER),(rt||f)&&(f=!1,R(C,H,at,j),ut!==null&&l.bindBuffer(l.ELEMENT_ARRAY_BUFFER,t.get(ut).buffer))}function p(){return l.createVertexArray()}function m(C){return l.bindVertexArray(C)}function _(C){return l.deleteVertexArray(C)}function g(C,H,at){const j=at.wireframe===!0;let ut=a[C.id];ut===void 0&&(ut={},a[C.id]=ut);let rt=ut[H.id];rt===void 0&&(rt={},ut[H.id]=rt);let V=rt[j];return V===void 0&&(V=v(p()),rt[j]=V),V}function v(C){const H=[],at=[],j=[];for(let ut=0;ut<i;ut++)H[ut]=0,at[ut]=0,j[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:at,attributeDivisors:j,object:C,attributes:{},index:null}}function M(C,H,at,j){const ut=u.attributes,rt=H.attributes;let V=0;const tt=at.getAttributes();for(const Y in tt)if(tt[Y].location>=0){const yt=ut[Y];let It=rt[Y];if(It===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(It=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(It=C.instanceColor)),yt===void 0||yt.attribute!==It||It&&yt.data!==It.data)return!0;V++}return u.attributesNum!==V||u.index!==j}function T(C,H,at,j){const ut={},rt=H.attributes;let V=0;const tt=at.getAttributes();for(const Y in tt)if(tt[Y].location>=0){let yt=rt[Y];yt===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(yt=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(yt=C.instanceColor));const It={};It.attribute=yt,yt&&yt.data&&(It.data=yt.data),ut[Y]=It,V++}u.attributes=ut,u.attributesNum=V,u.index=j}function E(){const C=u.newAttributes;for(let H=0,at=C.length;H<at;H++)C[H]=0}function y(C){S(C,0)}function S(C,H){const at=u.newAttributes,j=u.enabledAttributes,ut=u.attributeDivisors;at[C]=1,j[C]===0&&(l.enableVertexAttribArray(C),j[C]=1),ut[C]!==H&&(l.vertexAttribDivisor(C,H),ut[C]=H)}function U(){const C=u.newAttributes,H=u.enabledAttributes;for(let at=0,j=H.length;at<j;at++)H[at]!==C[at]&&(l.disableVertexAttribArray(at),H[at]=0)}function N(C,H,at,j,ut,rt,V){V===!0?l.vertexAttribIPointer(C,H,at,ut,rt):l.vertexAttribPointer(C,H,at,j,ut,rt)}function R(C,H,at,j){E();const ut=j.attributes,rt=at.getAttributes(),V=H.defaultAttributeValues;for(const tt in rt){const Y=rt[tt];if(Y.location>=0){let vt=ut[tt];if(vt===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor)),vt!==void 0){const yt=vt.normalized,It=vt.itemSize,Kt=t.get(vt);if(Kt===void 0)continue;const de=Kt.buffer,L=Kt.type,k=Kt.bytesPerElement,mt=L===l.INT||L===l.UNSIGNED_INT||vt.gpuType===Q_;if(vt.isInterleavedBufferAttribute){const ft=vt.data,Tt=ft.stride,Ct=vt.offset;if(ft.isInstancedInterleavedBuffer){for(let Bt=0;Bt<Y.locationSize;Bt++)S(Y.location+Bt,ft.meshPerAttribute);C.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Bt=0;Bt<Y.locationSize;Bt++)y(Y.location+Bt);l.bindBuffer(l.ARRAY_BUFFER,de);for(let Bt=0;Bt<Y.locationSize;Bt++)N(Y.location+Bt,It/Y.locationSize,L,yt,Tt*k,(Ct+It/Y.locationSize*Bt)*k,mt)}else{if(vt.isInstancedBufferAttribute){for(let ft=0;ft<Y.locationSize;ft++)S(Y.location+ft,vt.meshPerAttribute);C.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let ft=0;ft<Y.locationSize;ft++)y(Y.location+ft);l.bindBuffer(l.ARRAY_BUFFER,de);for(let ft=0;ft<Y.locationSize;ft++)N(Y.location+ft,It/Y.locationSize,L,yt,It*k,It/Y.locationSize*ft*k,mt)}}else if(V!==void 0){const yt=V[tt];if(yt!==void 0)switch(yt.length){case 2:l.vertexAttrib2fv(Y.location,yt);break;case 3:l.vertexAttrib3fv(Y.location,yt);break;case 4:l.vertexAttrib4fv(Y.location,yt);break;default:l.vertexAttrib1fv(Y.location,yt)}}}}U()}function F(){z();for(const C in a){const H=a[C];for(const at in H){const j=H[at];for(const ut in j)_(j[ut].object),delete j[ut];delete H[at]}delete a[C]}}function I(C){if(a[C.id]===void 0)return;const H=a[C.id];for(const at in H){const j=H[at];for(const ut in j)_(j[ut].object),delete j[ut];delete H[at]}delete a[C.id]}function O(C){for(const H in a){const at=a[H];if(at[C.id]===void 0)continue;const j=at[C.id];for(const ut in j)_(j[ut].object),delete j[ut];delete at[C.id]}}function z(){A(),f=!0,u!==s&&(u=s,m(u.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:h,reset:z,resetDefaultState:A,dispose:F,releaseStatesOfGeometry:I,releaseStatesOfProgram:O,initAttributes:E,enableAttribute:y,disableUnusedAttributes:U}}function Rw(l,t,i){let a;function s(m){a=m}function u(m,_){l.drawArrays(a,m,_),i.update(_,a,1)}function f(m,_,g){g!==0&&(l.drawArraysInstanced(a,m,_,g),i.update(_,a,g))}function h(m,_,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,m,0,_,0,g);let M=0;for(let T=0;T<g;T++)M+=_[T];i.update(M,a,1)}function p(m,_,g,v){if(g===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<m.length;T++)f(m[T],_[T],v[T]);else{M.multiDrawArraysInstancedWEBGL(a,m,0,_,0,v,0,g);let T=0;for(let E=0;E<g;E++)T+=_[E]*v[E];i.update(T,a,1)}}this.setMode=s,this.render=u,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Cw(l,t,i,a){let s;function u(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const O=t.get("EXT_texture_filter_anisotropic");s=l.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function f(O){return!(O!==aa&&a.convert(O)!==l.getParameter(l.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(O){const z=O===Pu&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==ar&&a.convert(O)!==l.getParameter(l.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Qa&&!z)}function p(O){if(O==="highp"){if(l.getShaderPrecisionFormat(l.VERTEX_SHADER,l.HIGH_FLOAT).precision>0&&l.getShaderPrecisionFormat(l.FRAGMENT_SHADER,l.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&l.getShaderPrecisionFormat(l.VERTEX_SHADER,l.MEDIUM_FLOAT).precision>0&&l.getShaderPrecisionFormat(l.FRAGMENT_SHADER,l.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=i.logarithmicDepthBuffer===!0,v=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),M=l.getParameter(l.MAX_TEXTURE_IMAGE_UNITS),T=l.getParameter(l.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=l.getParameter(l.MAX_TEXTURE_SIZE),y=l.getParameter(l.MAX_CUBE_MAP_TEXTURE_SIZE),S=l.getParameter(l.MAX_VERTEX_ATTRIBS),U=l.getParameter(l.MAX_VERTEX_UNIFORM_VECTORS),N=l.getParameter(l.MAX_VARYING_VECTORS),R=l.getParameter(l.MAX_FRAGMENT_UNIFORM_VECTORS),F=T>0,I=l.getParameter(l.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:M,maxVertexTextures:T,maxTextureSize:E,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:U,maxVaryings:N,maxFragmentUniforms:R,vertexTextures:F,maxSamples:I}}function ww(l){const t=this;let i=null,a=0,s=!1,u=!1;const f=new Ns,h=new ue,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const M=g.length!==0||v||a!==0||s;return s=v,a=g.length,M},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(g,v){i=_(g,v,0)},this.setState=function(g,v,M){const T=g.clippingPlanes,E=g.clipIntersection,y=g.clipShadows,S=l.get(g);if(!s||T===null||T.length===0||u&&!y)u?_(null):m();else{const U=u?0:a,N=U*4;let R=S.clippingState||null;p.value=R,R=_(T,v,N,M);for(let F=0;F!==N;++F)R[F]=i[F];S.clippingState=R,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=U}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function _(g,v,M,T){const E=g!==null?g.length:0;let y=null;if(E!==0){if(y=p.value,T!==!0||y===null){const S=M+E*4,U=v.matrixWorldInverse;h.getNormalMatrix(U),(y===null||y.length<S)&&(y=new Float32Array(S));for(let N=0,R=M;N!==E;++N,R+=4)f.copy(g[N]).applyMatrix4(U,h),f.normal.toArray(y,R),y[R+3]=f.constant}p.value=y,p.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,y}}function Dw(l){let t=new WeakMap;function i(f,h){return h===Jm?f.mapping=ll:h===$m&&(f.mapping=ul),f}function a(f){if(f&&f.isTexture){const h=f.mapping;if(h===Jm||h===$m)if(t.has(f)){const p=t.get(f).texture;return i(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const m=new GR(p.height);return m.fromEquirectangularTexture(l,f),t.set(f,m),f.addEventListener("dispose",s),i(m.texture,f.mapping)}else return null}}return f}function s(f){const h=f.target;h.removeEventListener("dispose",s);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(){t=new WeakMap}return{get:a,dispose:u}}class Uw extends uE{constructor(t=-1,i=1,a=1,s=-1,u=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=a,this.bottom=s,this.near=u,this.far=f,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,a,s,u,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=s,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let u=a-t,f=a+t,h=s+i,p=s-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,f=u+m*this.view.width,h-=_*this.view.offsetY,p=h-_*this.view.height}this.projectionMatrix.makeOrthographic(u,f,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const jo=4,dx=[.125,.215,.35,.446,.526,.582],Ps=20,Em=new Uw,px=new Ue;let Tm=null,bm=0,Am=0,Rm=!1;const Ls=(1+Math.sqrt(5))/2,Yo=1/Ls,mx=[new ot(-Ls,Yo,0),new ot(Ls,Yo,0),new ot(-Yo,0,Ls),new ot(Yo,0,Ls),new ot(0,Ls,-Yo),new ot(0,Ls,Yo),new ot(-1,1,-1),new ot(1,1,-1),new ot(-1,1,1),new ot(1,1,1)];class _x{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,a=.1,s=100){Tm=this._renderer.getRenderTarget(),bm=this._renderer.getActiveCubeFace(),Am=this._renderer.getActiveMipmapLevel(),Rm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(t,a,s,u),i>0&&this._blur(u,0,0,i),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tm,bm,Am),this._renderer.xr.enabled=Rm,t.scissorTest=!1,Nf(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===ll||t.mapping===ul?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tm=this._renderer.getRenderTarget(),bm=this._renderer.getActiveCubeFace(),Am=this._renderer.getActiveMipmapLevel(),Rm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=i||this._allocateTargets();return this._textureToCubeUV(t,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,a={magFilter:Ea,minFilter:Ea,generateMipmaps:!1,type:Pu,format:aa,colorSpace:dl,depthBuffer:!1},s=gx(t,i,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gx(t,i,a);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nw(u)),this._blurMaterial=Lw(u,t,i)}return s}_compileMaterial(t){const i=new $a(this._lodPlanes[0],t);this._renderer.compile(i,Em)}_sceneToCubeUV(t,i,a,s){const h=new qi(90,1,i,a),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,v=_.toneMapping;_.getClearColor(px),_.toneMapping=Zr,_.autoClear=!1;const M=new rE({name:"PMREM.Background",side:ci,depthWrite:!1,depthTest:!1}),T=new $a(new Hu,M);let E=!1;const y=t.background;y?y.isColor&&(M.color.copy(y),t.background=null,E=!0):(M.color.copy(px),E=!0);for(let S=0;S<6;S++){const U=S%3;U===0?(h.up.set(0,p[S],0),h.lookAt(m[S],0,0)):U===1?(h.up.set(0,0,p[S]),h.lookAt(0,m[S],0)):(h.up.set(0,p[S],0),h.lookAt(0,0,m[S]));const N=this._cubeSize;Nf(s,U*N,S>2?N:0,N,N),_.setRenderTarget(s),E&&_.render(T,h),_.render(t,h)}T.geometry.dispose(),T.material.dispose(),_.toneMapping=v,_.autoClear=g,t.background=y}_textureToCubeUV(t,i){const a=this._renderer,s=t.mapping===ll||t.mapping===ul;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sx()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vx());const u=s?this._cubemapMaterial:this._equirectMaterial,f=new $a(this._lodPlanes[0],u),h=u.uniforms;h.envMap.value=t;const p=this._cubeSize;Nf(i,0,0,3*p,2*p),a.setRenderTarget(i),a.render(f,Em)}_applyPMREM(t){const i=this._renderer,a=i.autoClear;i.autoClear=!1;const s=this._lodPlanes.length;for(let u=1;u<s;u++){const f=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),h=mx[(s-u-1)%mx.length];this._blur(t,u-1,u,f,h)}i.autoClear=a}_blur(t,i,a,s,u){const f=this._pingPongRenderTarget;this._halfBlur(t,f,i,a,s,"latitudinal",u),this._halfBlur(f,t,a,a,s,"longitudinal",u)}_halfBlur(t,i,a,s,u,f,h){const p=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new $a(this._lodPlanes[s],m),v=m.uniforms,M=this._sizeLods[a]-1,T=isFinite(u)?Math.PI/(2*M):2*Math.PI/(2*Ps-1),E=u/T,y=isFinite(u)?1+Math.floor(_*E):Ps;y>Ps&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ps}`);const S=[];let U=0;for(let O=0;O<Ps;++O){const z=O/E,A=Math.exp(-z*z/2);S.push(A),O===0?U+=A:O<y&&(U+=2*A)}for(let O=0;O<S.length;O++)S[O]=S[O]/U;v.envMap.value=t.texture,v.samples.value=y,v.weights.value=S,v.latitudinal.value=f==="latitudinal",h&&(v.poleAxis.value=h);const{_lodMax:N}=this;v.dTheta.value=T,v.mipInt.value=N-a;const R=this._sizeLods[s],F=3*R*(s>N-jo?s-N+jo:0),I=4*(this._cubeSize-R);Nf(i,F,I,3*R,2*R),p.setRenderTarget(i),p.render(g,Em)}}function Nw(l){const t=[],i=[],a=[];let s=l;const u=l-jo+1+dx.length;for(let f=0;f<u;f++){const h=Math.pow(2,s);i.push(h);let p=1/h;f>l-jo?p=dx[f-l+jo-1]:f===0&&(p=0),a.push(p);const m=1/(h-2),_=-m,g=1+m,v=[_,_,g,_,g,g,_,_,g,g,_,g],M=6,T=6,E=3,y=2,S=1,U=new Float32Array(E*T*M),N=new Float32Array(y*T*M),R=new Float32Array(S*T*M);for(let I=0;I<M;I++){const O=I%3*2/3-1,z=I>2?0:-1,A=[O,z,0,O+2/3,z,0,O+2/3,z+1,0,O,z,0,O+2/3,z+1,0,O,z+1,0];U.set(A,E*T*I),N.set(v,y*T*I);const C=[I,I,I,I,I,I];R.set(C,S*T*I)}const F=new sa;F.setAttribute("position",new dn(U,E)),F.setAttribute("uv",new dn(N,y)),F.setAttribute("faceIndex",new dn(R,S)),t.push(F),s>jo&&s--}return{lodPlanes:t,sizeLods:i,sigmas:a}}function gx(l,t,i){const a=new ks(l,t,i);return a.texture.mapping=fh,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function Nf(l,t,i,a,s){l.viewport.set(t,i,a,s),l.scissor.set(t,i,a,s)}function Lw(l,t,i){const a=new Float32Array(Ps),s=new ot(0,1,0);return new sr({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${l}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ag(),fragmentShader:`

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
		`,blending:Wr,depthTest:!1,depthWrite:!1})}function vx(){return new sr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ag(),fragmentShader:`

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
		`,blending:Wr,depthTest:!1,depthWrite:!1})}function Sx(){return new sr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ag(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wr,depthTest:!1,depthWrite:!1})}function ag(){return`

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
	`}function Ow(l){let t=new WeakMap,i=null;function a(h){if(h&&h.isTexture){const p=h.mapping,m=p===Jm||p===$m,_=p===ll||p===ul;if(m||_){let g=t.get(h);const v=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return i===null&&(i=new _x(l)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const M=h.image;return m&&M&&M.height>0||_&&M&&s(M)?(i===null&&(i=new _x(l)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function s(h){let p=0;const m=6;for(let _=0;_<m;_++)h[_]!==void 0&&p++;return p===m}function u(h){const p=h.target;p.removeEventListener("dispose",u);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:f}}function Pw(l){const t={};function i(a){if(t[a]!==void 0)return t[a];let s;switch(a){case"WEBGL_depth_texture":s=l.getExtension("WEBGL_depth_texture")||l.getExtension("MOZ_WEBGL_depth_texture")||l.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=l.getExtension("EXT_texture_filter_anisotropic")||l.getExtension("MOZ_EXT_texture_filter_anisotropic")||l.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=l.getExtension("WEBGL_compressed_texture_s3tc")||l.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||l.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=l.getExtension("WEBGL_compressed_texture_pvrtc")||l.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=l.getExtension(a)}return t[a]=s,s}return{has:function(a){return i(a)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(a){const s=i(a);return s===null&&Su("THREE.WebGLRenderer: "+a+" extension not supported."),s}}}function zw(l,t,i,a){const s={},u=new WeakMap;function f(g){const v=g.target;v.index!==null&&t.remove(v.index);for(const T in v.attributes)t.remove(v.attributes[T]);for(const T in v.morphAttributes){const E=v.morphAttributes[T];for(let y=0,S=E.length;y<S;y++)t.remove(E[y])}v.removeEventListener("dispose",f),delete s[v.id];const M=u.get(v);M&&(t.remove(M),u.delete(v)),a.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function h(g,v){return s[v.id]===!0||(v.addEventListener("dispose",f),s[v.id]=!0,i.memory.geometries++),v}function p(g){const v=g.attributes;for(const T in v)t.update(v[T],l.ARRAY_BUFFER);const M=g.morphAttributes;for(const T in M){const E=M[T];for(let y=0,S=E.length;y<S;y++)t.update(E[y],l.ARRAY_BUFFER)}}function m(g){const v=[],M=g.index,T=g.attributes.position;let E=0;if(M!==null){const U=M.array;E=M.version;for(let N=0,R=U.length;N<R;N+=3){const F=U[N+0],I=U[N+1],O=U[N+2];v.push(F,I,I,O,O,F)}}else if(T!==void 0){const U=T.array;E=T.version;for(let N=0,R=U.length/3-1;N<R;N+=3){const F=N+0,I=N+1,O=N+2;v.push(F,I,I,O,O,F)}}else return;const y=new(tE(v)?oE:sE)(v,1);y.version=E;const S=u.get(g);S&&t.remove(S),u.set(g,y)}function _(g){const v=u.get(g);if(v){const M=g.index;M!==null&&v.version<M.version&&m(g)}else m(g);return u.get(g)}return{get:h,update:p,getWireframeAttribute:_}}function Iw(l,t,i){let a;function s(v){a=v}let u,f;function h(v){u=v.type,f=v.bytesPerElement}function p(v,M){l.drawElements(a,M,u,v*f),i.update(M,a,1)}function m(v,M,T){T!==0&&(l.drawElementsInstanced(a,M,u,v*f,T),i.update(M,a,T))}function _(v,M,T){if(T===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,M,0,u,v,0,T);let y=0;for(let S=0;S<T;S++)y+=M[S];i.update(y,a,1)}function g(v,M,T,E){if(T===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<v.length;S++)m(v[S]/f,M[S],E[S]);else{y.multiDrawElementsInstancedWEBGL(a,M,0,u,v,0,E,0,T);let S=0;for(let U=0;U<T;U++)S+=M[U]*E[U];i.update(S,a,1)}}this.setMode=s,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function Bw(l){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function a(u,f,h){switch(i.calls++,f){case l.TRIANGLES:i.triangles+=h*(u/3);break;case l.LINES:i.lines+=h*(u/2);break;case l.LINE_STRIP:i.lines+=h*(u-1);break;case l.LINE_LOOP:i.lines+=h*u;break;case l.POINTS:i.points+=h*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function s(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:s,update:a}}function Fw(l,t,i){const a=new WeakMap,s=new on;function u(f,h,p){const m=f.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=_!==void 0?_.length:0;let v=a.get(h);if(v===void 0||v.count!==g){let C=function(){z.dispose(),a.delete(h),h.removeEventListener("dispose",C)};var M=C;v!==void 0&&v.texture.dispose();const T=h.morphAttributes.position!==void 0,E=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],U=h.morphAttributes.normal||[],N=h.morphAttributes.color||[];let R=0;T===!0&&(R=1),E===!0&&(R=2),y===!0&&(R=3);let F=h.attributes.position.count*R,I=1;F>t.maxTextureSize&&(I=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const O=new Float32Array(F*I*4*g),z=new nE(O,F,I,g);z.type=Qa,z.needsUpdate=!0;const A=R*4;for(let H=0;H<g;H++){const at=S[H],j=U[H],ut=N[H],rt=F*I*4*H;for(let V=0;V<at.count;V++){const tt=V*A;T===!0&&(s.fromBufferAttribute(at,V),O[rt+tt+0]=s.x,O[rt+tt+1]=s.y,O[rt+tt+2]=s.z,O[rt+tt+3]=0),E===!0&&(s.fromBufferAttribute(j,V),O[rt+tt+4]=s.x,O[rt+tt+5]=s.y,O[rt+tt+6]=s.z,O[rt+tt+7]=0),y===!0&&(s.fromBufferAttribute(ut,V),O[rt+tt+8]=s.x,O[rt+tt+9]=s.y,O[rt+tt+10]=s.z,O[rt+tt+11]=ut.itemSize===4?s.w:1)}}v={count:g,texture:z,size:new He(F,I)},a.set(h,v),h.addEventListener("dispose",C)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(l,"morphTexture",f.morphTexture,i);else{let T=0;for(let y=0;y<m.length;y++)T+=m[y];const E=h.morphTargetsRelative?1:1-T;p.getUniforms().setValue(l,"morphTargetBaseInfluence",E),p.getUniforms().setValue(l,"morphTargetInfluences",m)}p.getUniforms().setValue(l,"morphTargetsTexture",v.texture,i),p.getUniforms().setValue(l,"morphTargetsTextureSize",v.size)}return{update:u}}function Hw(l,t,i,a){let s=new WeakMap;function u(p){const m=a.render.frame,_=p.geometry,g=t.get(p,_);if(s.get(g)!==m&&(t.update(g),s.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),s.get(p)!==m&&(i.update(p.instanceMatrix,l.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,l.ARRAY_BUFFER),s.set(p,m))),p.isSkinnedMesh){const v=p.skeleton;s.get(v)!==m&&(v.update(),s.set(v,m))}return g}function f(){s=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:u,dispose:f}}class dE extends fi{constructor(t,i,a,s,u,f,h,p,m,_=tl){if(_!==tl&&_!==fl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");a===void 0&&_===tl&&(a=Xs),a===void 0&&_===fl&&(a=cl),super(null,s,u,f,h,p,_,a,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=h!==void 0?h:ra,this.minFilter=p!==void 0?p:ra,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const pE=new fi,yx=new dE(1,1),mE=new nE,_E=new bR,gE=new cE,xx=[],Mx=[],Ex=new Float32Array(16),Tx=new Float32Array(9),bx=new Float32Array(4);function _l(l,t,i){const a=l[0];if(a<=0||a>0)return l;const s=t*i;let u=xx[s];if(u===void 0&&(u=new Float32Array(s),xx[s]=u),t!==0){a.toArray(u,0);for(let f=1,h=0;f!==t;++f)h+=i,l[f].toArray(u,h)}return u}function Sn(l,t){if(l.length!==t.length)return!1;for(let i=0,a=l.length;i<a;i++)if(l[i]!==t[i])return!1;return!0}function yn(l,t){for(let i=0,a=t.length;i<a;i++)l[i]=t[i]}function ph(l,t){let i=Mx[t];i===void 0&&(i=new Int32Array(t),Mx[t]=i);for(let a=0;a!==t;++a)i[a]=l.allocateTextureUnit();return i}function Gw(l,t){const i=this.cache;i[0]!==t&&(l.uniform1f(this.addr,t),i[0]=t)}function Vw(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(l.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Sn(i,t))return;l.uniform2fv(this.addr,t),yn(i,t)}}function Xw(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(l.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(l.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Sn(i,t))return;l.uniform3fv(this.addr,t),yn(i,t)}}function kw(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(l.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Sn(i,t))return;l.uniform4fv(this.addr,t),yn(i,t)}}function qw(l,t){const i=this.cache,a=t.elements;if(a===void 0){if(Sn(i,t))return;l.uniformMatrix2fv(this.addr,!1,t),yn(i,t)}else{if(Sn(i,a))return;bx.set(a),l.uniformMatrix2fv(this.addr,!1,bx),yn(i,a)}}function Yw(l,t){const i=this.cache,a=t.elements;if(a===void 0){if(Sn(i,t))return;l.uniformMatrix3fv(this.addr,!1,t),yn(i,t)}else{if(Sn(i,a))return;Tx.set(a),l.uniformMatrix3fv(this.addr,!1,Tx),yn(i,a)}}function Ww(l,t){const i=this.cache,a=t.elements;if(a===void 0){if(Sn(i,t))return;l.uniformMatrix4fv(this.addr,!1,t),yn(i,t)}else{if(Sn(i,a))return;Ex.set(a),l.uniformMatrix4fv(this.addr,!1,Ex),yn(i,a)}}function Zw(l,t){const i=this.cache;i[0]!==t&&(l.uniform1i(this.addr,t),i[0]=t)}function jw(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(l.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Sn(i,t))return;l.uniform2iv(this.addr,t),yn(i,t)}}function Kw(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(l.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Sn(i,t))return;l.uniform3iv(this.addr,t),yn(i,t)}}function Qw(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(l.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Sn(i,t))return;l.uniform4iv(this.addr,t),yn(i,t)}}function Jw(l,t){const i=this.cache;i[0]!==t&&(l.uniform1ui(this.addr,t),i[0]=t)}function $w(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(l.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Sn(i,t))return;l.uniform2uiv(this.addr,t),yn(i,t)}}function t3(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(l.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Sn(i,t))return;l.uniform3uiv(this.addr,t),yn(i,t)}}function e3(l,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(l.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Sn(i,t))return;l.uniform4uiv(this.addr,t),yn(i,t)}}function n3(l,t,i){const a=this.cache,s=i.allocateTextureUnit();a[0]!==s&&(l.uniform1i(this.addr,s),a[0]=s);let u;this.type===l.SAMPLER_2D_SHADOW?(yx.compareFunction=$M,u=yx):u=pE,i.setTexture2D(t||u,s)}function i3(l,t,i){const a=this.cache,s=i.allocateTextureUnit();a[0]!==s&&(l.uniform1i(this.addr,s),a[0]=s),i.setTexture3D(t||_E,s)}function a3(l,t,i){const a=this.cache,s=i.allocateTextureUnit();a[0]!==s&&(l.uniform1i(this.addr,s),a[0]=s),i.setTextureCube(t||gE,s)}function r3(l,t,i){const a=this.cache,s=i.allocateTextureUnit();a[0]!==s&&(l.uniform1i(this.addr,s),a[0]=s),i.setTexture2DArray(t||mE,s)}function s3(l){switch(l){case 5126:return Gw;case 35664:return Vw;case 35665:return Xw;case 35666:return kw;case 35674:return qw;case 35675:return Yw;case 35676:return Ww;case 5124:case 35670:return Zw;case 35667:case 35671:return jw;case 35668:case 35672:return Kw;case 35669:case 35673:return Qw;case 5125:return Jw;case 36294:return $w;case 36295:return t3;case 36296:return e3;case 35678:case 36198:case 36298:case 36306:case 35682:return n3;case 35679:case 36299:case 36307:return i3;case 35680:case 36300:case 36308:case 36293:return a3;case 36289:case 36303:case 36311:case 36292:return r3}}function o3(l,t){l.uniform1fv(this.addr,t)}function l3(l,t){const i=_l(t,this.size,2);l.uniform2fv(this.addr,i)}function u3(l,t){const i=_l(t,this.size,3);l.uniform3fv(this.addr,i)}function c3(l,t){const i=_l(t,this.size,4);l.uniform4fv(this.addr,i)}function f3(l,t){const i=_l(t,this.size,4);l.uniformMatrix2fv(this.addr,!1,i)}function h3(l,t){const i=_l(t,this.size,9);l.uniformMatrix3fv(this.addr,!1,i)}function d3(l,t){const i=_l(t,this.size,16);l.uniformMatrix4fv(this.addr,!1,i)}function p3(l,t){l.uniform1iv(this.addr,t)}function m3(l,t){l.uniform2iv(this.addr,t)}function _3(l,t){l.uniform3iv(this.addr,t)}function g3(l,t){l.uniform4iv(this.addr,t)}function v3(l,t){l.uniform1uiv(this.addr,t)}function S3(l,t){l.uniform2uiv(this.addr,t)}function y3(l,t){l.uniform3uiv(this.addr,t)}function x3(l,t){l.uniform4uiv(this.addr,t)}function M3(l,t,i){const a=this.cache,s=t.length,u=ph(i,s);Sn(a,u)||(l.uniform1iv(this.addr,u),yn(a,u));for(let f=0;f!==s;++f)i.setTexture2D(t[f]||pE,u[f])}function E3(l,t,i){const a=this.cache,s=t.length,u=ph(i,s);Sn(a,u)||(l.uniform1iv(this.addr,u),yn(a,u));for(let f=0;f!==s;++f)i.setTexture3D(t[f]||_E,u[f])}function T3(l,t,i){const a=this.cache,s=t.length,u=ph(i,s);Sn(a,u)||(l.uniform1iv(this.addr,u),yn(a,u));for(let f=0;f!==s;++f)i.setTextureCube(t[f]||gE,u[f])}function b3(l,t,i){const a=this.cache,s=t.length,u=ph(i,s);Sn(a,u)||(l.uniform1iv(this.addr,u),yn(a,u));for(let f=0;f!==s;++f)i.setTexture2DArray(t[f]||mE,u[f])}function A3(l){switch(l){case 5126:return o3;case 35664:return l3;case 35665:return u3;case 35666:return c3;case 35674:return f3;case 35675:return h3;case 35676:return d3;case 5124:case 35670:return p3;case 35667:case 35671:return m3;case 35668:case 35672:return _3;case 35669:case 35673:return g3;case 5125:return v3;case 36294:return S3;case 36295:return y3;case 36296:return x3;case 35678:case 36198:case 36298:case 36306:case 35682:return M3;case 35679:case 36299:case 36307:return E3;case 35680:case 36300:case 36308:case 36293:return T3;case 36289:case 36303:case 36311:case 36292:return b3}}class R3{constructor(t,i,a){this.id=t,this.addr=a,this.cache=[],this.type=i.type,this.setValue=s3(i.type)}}class C3{constructor(t,i,a){this.id=t,this.addr=a,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=A3(i.type)}}class w3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,a){const s=this.seq;for(let u=0,f=s.length;u!==f;++u){const h=s[u];h.setValue(t,i[h.id],a)}}}const Cm=/(\w+)(\])?(\[|\.)?/g;function Ax(l,t){l.seq.push(t),l.map[t.id]=t}function D3(l,t,i){const a=l.name,s=a.length;for(Cm.lastIndex=0;;){const u=Cm.exec(a),f=Cm.lastIndex;let h=u[1];const p=u[2]==="]",m=u[3];if(p&&(h=h|0),m===void 0||m==="["&&f+2===s){Ax(i,m===void 0?new R3(h,l,t):new C3(h,l,t));break}else{let g=i.map[h];g===void 0&&(g=new w3(h),Ax(i,g)),i=g}}}class Zf{constructor(t,i){this.seq=[],this.map={};const a=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let s=0;s<a;++s){const u=t.getActiveUniform(i,s),f=t.getUniformLocation(i,u.name);D3(u,f,this)}}setValue(t,i,a,s){const u=this.map[i];u!==void 0&&u.setValue(t,a,s)}setOptional(t,i,a){const s=i[a];s!==void 0&&this.setValue(t,a,s)}static upload(t,i,a,s){for(let u=0,f=i.length;u!==f;++u){const h=i[u],p=a[h.id];p.needsUpdate!==!1&&h.setValue(t,p.value,s)}}static seqWithValue(t,i){const a=[];for(let s=0,u=t.length;s!==u;++s){const f=t[s];f.id in i&&a.push(f)}return a}}function Rx(l,t,i){const a=l.createShader(t);return l.shaderSource(a,i),l.compileShader(a),a}const U3=37297;let N3=0;function L3(l,t){const i=l.split(`
`),a=[],s=Math.max(t-6,0),u=Math.min(t+6,i.length);for(let f=s;f<u;f++){const h=f+1;a.push(`${h===t?">":" "} ${h}: ${i[f]}`)}return a.join(`
`)}const Cx=new ue;function O3(l){Ae._getMatrix(Cx,Ae.workingColorSpace,l);const t=`mat3( ${Cx.elements.map(i=>i.toFixed(4))} )`;switch(Ae.getTransfer(l)){case hh:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",l),[t,"LinearTransferOETF"]}}function wx(l,t,i){const a=l.getShaderParameter(t,l.COMPILE_STATUS),s=l.getShaderInfoLog(t).trim();if(a&&s==="")return"";const u=/ERROR: 0:(\d+)/.exec(s);if(u){const f=parseInt(u[1]);return i.toUpperCase()+`

`+s+`

`+L3(l.getShaderSource(t),f)}else return s}function P3(l,t){const i=O3(t);return[`vec4 ${l}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function z3(l,t){let i;switch(t){case QA:i="Linear";break;case JA:i="Reinhard";break;case $A:i="Cineon";break;case tR:i="ACESFilmic";break;case nR:i="AgX";break;case iR:i="Neutral";break;case eR:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+l+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Lf=new ot;function I3(){Ae.getLuminanceCoefficients(Lf);const l=Lf.x.toFixed(4),t=Lf.y.toFixed(4),i=Lf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${l}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B3(l){return[l.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",l.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yu).join(`
`)}function F3(l){const t=[];for(const i in l){const a=l[i];a!==!1&&t.push("#define "+i+" "+a)}return t.join(`
`)}function H3(l,t){const i={},a=l.getProgramParameter(t,l.ACTIVE_ATTRIBUTES);for(let s=0;s<a;s++){const u=l.getActiveAttrib(t,s),f=u.name;let h=1;u.type===l.FLOAT_MAT2&&(h=2),u.type===l.FLOAT_MAT3&&(h=3),u.type===l.FLOAT_MAT4&&(h=4),i[f]={type:u.type,location:l.getAttribLocation(t,f),locationSize:h}}return i}function yu(l){return l!==""}function Dx(l,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return l.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ux(l,t){return l.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const G3=/^[ \t]*#include +<([\w\d./]+)>/gm;function w_(l){return l.replace(G3,X3)}const V3=new Map;function X3(l,t){let i=ce[t];if(i===void 0){const a=V3.get(t);if(a!==void 0)i=ce[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,a);else throw new Error("Can not resolve #include <"+t+">")}return w_(i)}const k3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nx(l){return l.replace(k3,q3)}function q3(l,t,i,a){let s="";for(let u=parseInt(t);u<parseInt(i);u++)s+=a.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return s}function Lx(l){let t=`precision ${l.precision} float;
	precision ${l.precision} int;
	precision ${l.precision} sampler2D;
	precision ${l.precision} samplerCube;
	precision ${l.precision} sampler3D;
	precision ${l.precision} sampler2DArray;
	precision ${l.precision} sampler2DShadow;
	precision ${l.precision} samplerCubeShadow;
	precision ${l.precision} sampler2DArrayShadow;
	precision ${l.precision} isampler2D;
	precision ${l.precision} isampler3D;
	precision ${l.precision} isamplerCube;
	precision ${l.precision} isampler2DArray;
	precision ${l.precision} usampler2D;
	precision ${l.precision} usampler3D;
	precision ${l.precision} usamplerCube;
	precision ${l.precision} usampler2DArray;
	`;return l.precision==="highp"?t+=`
#define HIGH_PRECISION`:l.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:l.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Y3(l){let t="SHADOWMAP_TYPE_BASIC";return l.shadowMapType===HM?t="SHADOWMAP_TYPE_PCF":l.shadowMapType===DA?t="SHADOWMAP_TYPE_PCF_SOFT":l.shadowMapType===Wa&&(t="SHADOWMAP_TYPE_VSM"),t}function W3(l){let t="ENVMAP_TYPE_CUBE";if(l.envMap)switch(l.envMapMode){case ll:case ul:t="ENVMAP_TYPE_CUBE";break;case fh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Z3(l){let t="ENVMAP_MODE_REFLECTION";if(l.envMap)switch(l.envMapMode){case ul:t="ENVMAP_MODE_REFRACTION";break}return t}function j3(l){let t="ENVMAP_BLENDING_NONE";if(l.envMap)switch(l.combine){case GM:t="ENVMAP_BLENDING_MULTIPLY";break;case jA:t="ENVMAP_BLENDING_MIX";break;case KA:t="ENVMAP_BLENDING_ADD";break}return t}function K3(l){const t=l.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,a=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:a,maxMip:i}}function Q3(l,t,i,a){const s=l.getContext(),u=i.defines;let f=i.vertexShader,h=i.fragmentShader;const p=Y3(i),m=W3(i),_=Z3(i),g=j3(i),v=K3(i),M=B3(i),T=F3(u),E=s.createProgram();let y,S,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(yu).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(yu).join(`
`),S.length>0&&(S+=`
`)):(y=[Lx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yu).join(`
`),S=[Lx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Zr?"#define TONE_MAPPING":"",i.toneMapping!==Zr?ce.tonemapping_pars_fragment:"",i.toneMapping!==Zr?z3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,P3("linearToOutputTexel",i.outputColorSpace),I3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(yu).join(`
`)),f=w_(f),f=Dx(f,i),f=Ux(f,i),h=w_(h),h=Dx(h,i),h=Ux(h,i),f=Nx(f),h=Nx(h),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",i.glslVersion===Yy?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Yy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const N=U+y+f,R=U+S+h,F=Rx(s,s.VERTEX_SHADER,N),I=Rx(s,s.FRAGMENT_SHADER,R);s.attachShader(E,F),s.attachShader(E,I),i.index0AttributeName!==void 0?s.bindAttribLocation(E,0,i.index0AttributeName):i.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function O(H){if(l.debug.checkShaderErrors){const at=s.getProgramInfoLog(E).trim(),j=s.getShaderInfoLog(F).trim(),ut=s.getShaderInfoLog(I).trim();let rt=!0,V=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(rt=!1,typeof l.debug.onShaderError=="function")l.debug.onShaderError(s,E,F,I);else{const tt=wx(s,F,"vertex"),Y=wx(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+at+`
`+tt+`
`+Y)}else at!==""?console.warn("THREE.WebGLProgram: Program Info Log:",at):(j===""||ut==="")&&(V=!1);V&&(H.diagnostics={runnable:rt,programLog:at,vertexShader:{log:j,prefix:y},fragmentShader:{log:ut,prefix:S}})}s.deleteShader(F),s.deleteShader(I),z=new Zf(s,E),A=H3(s,E)}let z;this.getUniforms=function(){return z===void 0&&O(this),z};let A;this.getAttributes=function(){return A===void 0&&O(this),A};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(E,U3)),C},this.destroy=function(){a.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=N3++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=F,this.fragmentShader=I,this}let J3=0;class $3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,a=t.fragmentShader,s=this._getShaderStage(i),u=this._getShaderStage(a),f=this._getShaderCacheForMaterial(t);return f.has(s)===!1&&(f.add(s),s.usedTimes++),f.has(u)===!1&&(f.add(u),u.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const a of i)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let a=i.get(t);return a===void 0&&(a=new Set,i.set(t,a)),a}_getShaderStage(t){const i=this.shaderCache;let a=i.get(t);return a===void 0&&(a=new tD(t),i.set(t,a)),a}}class tD{constructor(t){this.id=J3++,this.code=t,this.usedTimes=0}}function eD(l,t,i,a,s,u,f){const h=new iE,p=new $3,m=new Set,_=[],g=s.logarithmicDepthBuffer,v=s.vertexTextures;let M=s.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(A){return m.add(A),A===0?"uv":`uv${A}`}function y(A,C,H,at,j){const ut=at.fog,rt=j.geometry,V=A.isMeshStandardMaterial?at.environment:null,tt=(A.isMeshStandardMaterial?i:t).get(A.envMap||V),Y=tt&&tt.mapping===fh?tt.image.height:null,vt=T[A.type];A.precision!==null&&(M=s.getMaxPrecision(A.precision),M!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",M,"instead."));const yt=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,It=yt!==void 0?yt.length:0;let Kt=0;rt.morphAttributes.position!==void 0&&(Kt=1),rt.morphAttributes.normal!==void 0&&(Kt=2),rt.morphAttributes.color!==void 0&&(Kt=3);let de,L,k,mt;if(vt){const xe=ya[vt];de=xe.vertexShader,L=xe.fragmentShader}else de=A.vertexShader,L=A.fragmentShader,p.update(A),k=p.getVertexShaderID(A),mt=p.getFragmentShaderID(A);const ft=l.getRenderTarget(),Tt=l.state.buffers.depth.getReversed(),Ct=j.isInstancedMesh===!0,Bt=j.isBatchedMesh===!0,Et=!!A.map,bt=!!A.matcap,Ce=!!tt,J=!!A.aoMap,mn=!!A.lightMap,ie=!!A.bumpMap,Jt=!!A.normalMap,Rt=!!A.displacementMap,ve=!!A.emissiveMap,jt=!!A.metalnessMap,P=!!A.roughnessMap,w=A.anisotropy>0,nt=A.clearcoat>0,_t=A.dispersion>0,St=A.iridescence>0,pt=A.sheen>0,Yt=A.transmission>0,Dt=w&&!!A.anisotropyMap,Ot=nt&&!!A.clearcoatMap,me=nt&&!!A.clearcoatNormalMap,xt=nt&&!!A.clearcoatRoughnessMap,Gt=St&&!!A.iridescenceMap,$t=St&&!!A.iridescenceThicknessMap,ee=pt&&!!A.sheenColorMap,Ht=pt&&!!A.sheenRoughnessMap,pe=!!A.specularMap,se=!!A.specularColorMap,ze=!!A.specularIntensityMap,X=Yt&&!!A.transmissionMap,Ut=Yt&&!!A.thicknessMap,ct=!!A.gradientMap,gt=!!A.alphaMap,Nt=A.alphaTest>0,zt=!!A.alphaHash,ae=!!A.extensions;let We=Zr;A.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(We=l.toneMapping);const xn={shaderID:vt,shaderType:A.type,shaderName:A.name,vertexShader:de,fragmentShader:L,defines:A.defines,customVertexShaderID:k,customFragmentShaderID:mt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:M,batching:Bt,batchingColor:Bt&&j._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&j.instanceColor!==null,instancingMorph:Ct&&j.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:ft===null?l.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:dl,alphaToCoverage:!!A.alphaToCoverage,map:Et,matcap:bt,envMap:Ce,envMapMode:Ce&&tt.mapping,envMapCubeUVHeight:Y,aoMap:J,lightMap:mn,bumpMap:ie,normalMap:Jt,displacementMap:v&&Rt,emissiveMap:ve,normalMapObjectSpace:Jt&&A.normalMapType===lR,normalMapTangentSpace:Jt&&A.normalMapType===oR,metalnessMap:jt,roughnessMap:P,anisotropy:w,anisotropyMap:Dt,clearcoat:nt,clearcoatMap:Ot,clearcoatNormalMap:me,clearcoatRoughnessMap:xt,dispersion:_t,iridescence:St,iridescenceMap:Gt,iridescenceThicknessMap:$t,sheen:pt,sheenColorMap:ee,sheenRoughnessMap:Ht,specularMap:pe,specularColorMap:se,specularIntensityMap:ze,transmission:Yt,transmissionMap:X,thicknessMap:Ut,gradientMap:ct,opaque:A.transparent===!1&&A.blending===$o&&A.alphaToCoverage===!1,alphaMap:gt,alphaTest:Nt,alphaHash:zt,combine:A.combine,mapUv:Et&&E(A.map.channel),aoMapUv:J&&E(A.aoMap.channel),lightMapUv:mn&&E(A.lightMap.channel),bumpMapUv:ie&&E(A.bumpMap.channel),normalMapUv:Jt&&E(A.normalMap.channel),displacementMapUv:Rt&&E(A.displacementMap.channel),emissiveMapUv:ve&&E(A.emissiveMap.channel),metalnessMapUv:jt&&E(A.metalnessMap.channel),roughnessMapUv:P&&E(A.roughnessMap.channel),anisotropyMapUv:Dt&&E(A.anisotropyMap.channel),clearcoatMapUv:Ot&&E(A.clearcoatMap.channel),clearcoatNormalMapUv:me&&E(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&E(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&E(A.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&E(A.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&E(A.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&E(A.sheenRoughnessMap.channel),specularMapUv:pe&&E(A.specularMap.channel),specularColorMapUv:se&&E(A.specularColorMap.channel),specularIntensityMapUv:ze&&E(A.specularIntensityMap.channel),transmissionMapUv:X&&E(A.transmissionMap.channel),thicknessMapUv:Ut&&E(A.thicknessMap.channel),alphaMapUv:gt&&E(A.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(Jt||w),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!rt.attributes.uv&&(Et||gt),fog:!!ut,useFog:A.fog===!0,fogExp2:!!ut&&ut.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Tt,skinning:j.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Kt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:A.dithering,shadowMapEnabled:l.shadowMap.enabled&&H.length>0,shadowMapType:l.shadowMap.type,toneMapping:We,decodeVideoTexture:Et&&A.map.isVideoTexture===!0&&Ae.getTransfer(A.map.colorSpace)===Be,decodeVideoTextureEmissive:ve&&A.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(A.emissiveMap.colorSpace)===Be,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ka,flipSided:A.side===ci,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ae&&A.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&A.extensions.multiDraw===!0||Bt)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return xn.vertexUv1s=m.has(1),xn.vertexUv2s=m.has(2),xn.vertexUv3s=m.has(3),m.clear(),xn}function S(A){const C=[];if(A.shaderID?C.push(A.shaderID):(C.push(A.customVertexShaderID),C.push(A.customFragmentShaderID)),A.defines!==void 0)for(const H in A.defines)C.push(H),C.push(A.defines[H]);return A.isRawShaderMaterial===!1&&(U(C,A),N(C,A),C.push(l.outputColorSpace)),C.push(A.customProgramCacheKey),C.join()}function U(A,C){A.push(C.precision),A.push(C.outputColorSpace),A.push(C.envMapMode),A.push(C.envMapCubeUVHeight),A.push(C.mapUv),A.push(C.alphaMapUv),A.push(C.lightMapUv),A.push(C.aoMapUv),A.push(C.bumpMapUv),A.push(C.normalMapUv),A.push(C.displacementMapUv),A.push(C.emissiveMapUv),A.push(C.metalnessMapUv),A.push(C.roughnessMapUv),A.push(C.anisotropyMapUv),A.push(C.clearcoatMapUv),A.push(C.clearcoatNormalMapUv),A.push(C.clearcoatRoughnessMapUv),A.push(C.iridescenceMapUv),A.push(C.iridescenceThicknessMapUv),A.push(C.sheenColorMapUv),A.push(C.sheenRoughnessMapUv),A.push(C.specularMapUv),A.push(C.specularColorMapUv),A.push(C.specularIntensityMapUv),A.push(C.transmissionMapUv),A.push(C.thicknessMapUv),A.push(C.combine),A.push(C.fogExp2),A.push(C.sizeAttenuation),A.push(C.morphTargetsCount),A.push(C.morphAttributeCount),A.push(C.numDirLights),A.push(C.numPointLights),A.push(C.numSpotLights),A.push(C.numSpotLightMaps),A.push(C.numHemiLights),A.push(C.numRectAreaLights),A.push(C.numDirLightShadows),A.push(C.numPointLightShadows),A.push(C.numSpotLightShadows),A.push(C.numSpotLightShadowsWithMaps),A.push(C.numLightProbes),A.push(C.shadowMapType),A.push(C.toneMapping),A.push(C.numClippingPlanes),A.push(C.numClipIntersection),A.push(C.depthPacking)}function N(A,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),A.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reverseDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),A.push(h.mask)}function R(A){const C=T[A.type];let H;if(C){const at=ya[C];H=IR.clone(at.uniforms)}else H=A.uniforms;return H}function F(A,C){let H;for(let at=0,j=_.length;at<j;at++){const ut=_[at];if(ut.cacheKey===C){H=ut,++H.usedTimes;break}}return H===void 0&&(H=new Q3(l,C,A,u),_.push(H)),H}function I(A){if(--A.usedTimes===0){const C=_.indexOf(A);_[C]=_[_.length-1],_.pop(),A.destroy()}}function O(A){p.remove(A)}function z(){p.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:R,acquireProgram:F,releaseProgram:I,releaseShaderCache:O,programs:_,dispose:z}}function nD(){let l=new WeakMap;function t(f){return l.has(f)}function i(f){let h=l.get(f);return h===void 0&&(h={},l.set(f,h)),h}function a(f){l.delete(f)}function s(f,h,p){l.get(f)[h]=p}function u(){l=new WeakMap}return{has:t,get:i,remove:a,update:s,dispose:u}}function iD(l,t){return l.groupOrder!==t.groupOrder?l.groupOrder-t.groupOrder:l.renderOrder!==t.renderOrder?l.renderOrder-t.renderOrder:l.material.id!==t.material.id?l.material.id-t.material.id:l.z!==t.z?l.z-t.z:l.id-t.id}function Ox(l,t){return l.groupOrder!==t.groupOrder?l.groupOrder-t.groupOrder:l.renderOrder!==t.renderOrder?l.renderOrder-t.renderOrder:l.z!==t.z?t.z-l.z:l.id-t.id}function Px(){const l=[];let t=0;const i=[],a=[],s=[];function u(){t=0,i.length=0,a.length=0,s.length=0}function f(g,v,M,T,E,y){let S=l[t];return S===void 0?(S={id:g.id,object:g,geometry:v,material:M,groupOrder:T,renderOrder:g.renderOrder,z:E,group:y},l[t]=S):(S.id=g.id,S.object=g,S.geometry=v,S.material=M,S.groupOrder=T,S.renderOrder=g.renderOrder,S.z=E,S.group=y),t++,S}function h(g,v,M,T,E,y){const S=f(g,v,M,T,E,y);M.transmission>0?a.push(S):M.transparent===!0?s.push(S):i.push(S)}function p(g,v,M,T,E,y){const S=f(g,v,M,T,E,y);M.transmission>0?a.unshift(S):M.transparent===!0?s.unshift(S):i.unshift(S)}function m(g,v){i.length>1&&i.sort(g||iD),a.length>1&&a.sort(v||Ox),s.length>1&&s.sort(v||Ox)}function _(){for(let g=t,v=l.length;g<v;g++){const M=l[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:a,transparent:s,init:u,push:h,unshift:p,finish:_,sort:m}}function aD(){let l=new WeakMap;function t(a,s){const u=l.get(a);let f;return u===void 0?(f=new Px,l.set(a,[f])):s>=u.length?(f=new Px,u.push(f)):f=u[s],f}function i(){l=new WeakMap}return{get:t,dispose:i}}function rD(){const l={};return{get:function(t){if(l[t.id]!==void 0)return l[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new ot,color:new Ue};break;case"SpotLight":i={position:new ot,direction:new ot,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ot,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ot,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":i={color:new Ue,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return l[t.id]=i,i}}}function sD(){const l={};return{get:function(t){if(l[t.id]!==void 0)return l[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return l[t.id]=i,i}}}let oD=0;function lD(l,t){return(t.castShadow?2:0)-(l.castShadow?2:0)+(t.map?1:0)-(l.map?1:0)}function uD(l){const t=new rD,i=sD(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)a.probe.push(new ot);const s=new ot,u=new an,f=new an;function h(m){let _=0,g=0,v=0;for(let A=0;A<9;A++)a.probe[A].set(0,0,0);let M=0,T=0,E=0,y=0,S=0,U=0,N=0,R=0,F=0,I=0,O=0;m.sort(lD);for(let A=0,C=m.length;A<C;A++){const H=m[A],at=H.color,j=H.intensity,ut=H.distance,rt=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)_+=at.r*j,g+=at.g*j,v+=at.b*j;else if(H.isLightProbe){for(let V=0;V<9;V++)a.probe[V].addScaledVector(H.sh.coefficients[V],j);O++}else if(H.isDirectionalLight){const V=t.get(H);if(V.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const tt=H.shadow,Y=i.get(H);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,a.directionalShadow[M]=Y,a.directionalShadowMap[M]=rt,a.directionalShadowMatrix[M]=H.shadow.matrix,U++}a.directional[M]=V,M++}else if(H.isSpotLight){const V=t.get(H);V.position.setFromMatrixPosition(H.matrixWorld),V.color.copy(at).multiplyScalar(j),V.distance=ut,V.coneCos=Math.cos(H.angle),V.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),V.decay=H.decay,a.spot[E]=V;const tt=H.shadow;if(H.map&&(a.spotLightMap[F]=H.map,F++,tt.updateMatrices(H),H.castShadow&&I++),a.spotLightMatrix[E]=tt.matrix,H.castShadow){const Y=i.get(H);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,a.spotShadow[E]=Y,a.spotShadowMap[E]=rt,R++}E++}else if(H.isRectAreaLight){const V=t.get(H);V.color.copy(at).multiplyScalar(j),V.halfWidth.set(H.width*.5,0,0),V.halfHeight.set(0,H.height*.5,0),a.rectArea[y]=V,y++}else if(H.isPointLight){const V=t.get(H);if(V.color.copy(H.color).multiplyScalar(H.intensity),V.distance=H.distance,V.decay=H.decay,H.castShadow){const tt=H.shadow,Y=i.get(H);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,Y.shadowCameraNear=tt.camera.near,Y.shadowCameraFar=tt.camera.far,a.pointShadow[T]=Y,a.pointShadowMap[T]=rt,a.pointShadowMatrix[T]=H.shadow.matrix,N++}a.point[T]=V,T++}else if(H.isHemisphereLight){const V=t.get(H);V.skyColor.copy(H.color).multiplyScalar(j),V.groundColor.copy(H.groundColor).multiplyScalar(j),a.hemi[S]=V,S++}}y>0&&(l.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=wt.LTC_FLOAT_1,a.rectAreaLTC2=wt.LTC_FLOAT_2):(a.rectAreaLTC1=wt.LTC_HALF_1,a.rectAreaLTC2=wt.LTC_HALF_2)),a.ambient[0]=_,a.ambient[1]=g,a.ambient[2]=v;const z=a.hash;(z.directionalLength!==M||z.pointLength!==T||z.spotLength!==E||z.rectAreaLength!==y||z.hemiLength!==S||z.numDirectionalShadows!==U||z.numPointShadows!==N||z.numSpotShadows!==R||z.numSpotMaps!==F||z.numLightProbes!==O)&&(a.directional.length=M,a.spot.length=E,a.rectArea.length=y,a.point.length=T,a.hemi.length=S,a.directionalShadow.length=U,a.directionalShadowMap.length=U,a.pointShadow.length=N,a.pointShadowMap.length=N,a.spotShadow.length=R,a.spotShadowMap.length=R,a.directionalShadowMatrix.length=U,a.pointShadowMatrix.length=N,a.spotLightMatrix.length=R+F-I,a.spotLightMap.length=F,a.numSpotLightShadowsWithMaps=I,a.numLightProbes=O,z.directionalLength=M,z.pointLength=T,z.spotLength=E,z.rectAreaLength=y,z.hemiLength=S,z.numDirectionalShadows=U,z.numPointShadows=N,z.numSpotShadows=R,z.numSpotMaps=F,z.numLightProbes=O,a.version=oD++)}function p(m,_){let g=0,v=0,M=0,T=0,E=0;const y=_.matrixWorldInverse;for(let S=0,U=m.length;S<U;S++){const N=m[S];if(N.isDirectionalLight){const R=a.directional[g];R.direction.setFromMatrixPosition(N.matrixWorld),s.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(y),g++}else if(N.isSpotLight){const R=a.spot[M];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(y),R.direction.setFromMatrixPosition(N.matrixWorld),s.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(y),M++}else if(N.isRectAreaLight){const R=a.rectArea[T];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(y),f.identity(),u.copy(N.matrixWorld),u.premultiply(y),f.extractRotation(u),R.halfWidth.set(N.width*.5,0,0),R.halfHeight.set(0,N.height*.5,0),R.halfWidth.applyMatrix4(f),R.halfHeight.applyMatrix4(f),T++}else if(N.isPointLight){const R=a.point[v];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(y),v++}else if(N.isHemisphereLight){const R=a.hemi[E];R.direction.setFromMatrixPosition(N.matrixWorld),R.direction.transformDirection(y),E++}}}return{setup:h,setupView:p,state:a}}function zx(l){const t=new uD(l),i=[],a=[];function s(_){m.camera=_,i.length=0,a.length=0}function u(_){i.push(_)}function f(_){a.push(_)}function h(){t.setup(i)}function p(_){t.setupView(i,_)}const m={lightsArray:i,shadowsArray:a,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:m,setupLights:h,setupLightsView:p,pushLight:u,pushShadow:f}}function cD(l){let t=new WeakMap;function i(s,u=0){const f=t.get(s);let h;return f===void 0?(h=new zx(l),t.set(s,[h])):u>=f.length?(h=new zx(l),f.push(h)):h=f[u],h}function a(){t=new WeakMap}return{get:i,dispose:a}}class fD extends ml{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rR,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hD extends ml{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const dD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pD=`uniform sampler2D shadow_pass;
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
}`;function mD(l,t,i){let a=new fE;const s=new He,u=new He,f=new on,h=new fD({depthPacking:sR}),p=new hD,m={},_=i.maxTextureSize,g={[Jr]:ci,[ci]:Jr,[Ka]:Ka},v=new sr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:dD,fragmentShader:pD}),M=v.clone();M.defines.HORIZONTAL_PASS=1;const T=new sa;T.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new $a(T,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=HM;let S=this.type;this.render=function(I,O,z){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;const A=l.getRenderTarget(),C=l.getActiveCubeFace(),H=l.getActiveMipmapLevel(),at=l.state;at.setBlending(Wr),at.buffers.color.setClear(1,1,1,1),at.buffers.depth.setTest(!0),at.setScissorTest(!1);const j=S!==Wa&&this.type===Wa,ut=S===Wa&&this.type!==Wa;for(let rt=0,V=I.length;rt<V;rt++){const tt=I[rt],Y=tt.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const vt=Y.getFrameExtents();if(s.multiply(vt),u.copy(Y.mapSize),(s.x>_||s.y>_)&&(s.x>_&&(u.x=Math.floor(_/vt.x),s.x=u.x*vt.x,Y.mapSize.x=u.x),s.y>_&&(u.y=Math.floor(_/vt.y),s.y=u.y*vt.y,Y.mapSize.y=u.y)),Y.map===null||j===!0||ut===!0){const It=this.type!==Wa?{minFilter:ra,magFilter:ra}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ks(s.x,s.y,It),Y.map.texture.name=tt.name+".shadowMap",Y.camera.updateProjectionMatrix()}l.setRenderTarget(Y.map),l.clear();const yt=Y.getViewportCount();for(let It=0;It<yt;It++){const Kt=Y.getViewport(It);f.set(u.x*Kt.x,u.y*Kt.y,u.x*Kt.z,u.y*Kt.w),at.viewport(f),Y.updateMatrices(tt,It),a=Y.getFrustum(),R(O,z,Y.camera,tt,this.type)}Y.isPointLightShadow!==!0&&this.type===Wa&&U(Y,z),Y.needsUpdate=!1}S=this.type,y.needsUpdate=!1,l.setRenderTarget(A,C,H)};function U(I,O){const z=t.update(E);v.defines.VSM_SAMPLES!==I.blurSamples&&(v.defines.VSM_SAMPLES=I.blurSamples,M.defines.VSM_SAMPLES=I.blurSamples,v.needsUpdate=!0,M.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ks(s.x,s.y)),v.uniforms.shadow_pass.value=I.map.texture,v.uniforms.resolution.value=I.mapSize,v.uniforms.radius.value=I.radius,l.setRenderTarget(I.mapPass),l.clear(),l.renderBufferDirect(O,null,z,v,E,null),M.uniforms.shadow_pass.value=I.mapPass.texture,M.uniforms.resolution.value=I.mapSize,M.uniforms.radius.value=I.radius,l.setRenderTarget(I.map),l.clear(),l.renderBufferDirect(O,null,z,M,E,null)}function N(I,O,z,A){let C=null;const H=z.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(H!==void 0)C=H;else if(C=z.isPointLight===!0?p:h,l.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const at=C.uuid,j=O.uuid;let ut=m[at];ut===void 0&&(ut={},m[at]=ut);let rt=ut[j];rt===void 0&&(rt=C.clone(),ut[j]=rt,O.addEventListener("dispose",F)),C=rt}if(C.visible=O.visible,C.wireframe=O.wireframe,A===Wa?C.side=O.shadowSide!==null?O.shadowSide:O.side:C.side=O.shadowSide!==null?O.shadowSide:g[O.side],C.alphaMap=O.alphaMap,C.alphaTest=O.alphaTest,C.map=O.map,C.clipShadows=O.clipShadows,C.clippingPlanes=O.clippingPlanes,C.clipIntersection=O.clipIntersection,C.displacementMap=O.displacementMap,C.displacementScale=O.displacementScale,C.displacementBias=O.displacementBias,C.wireframeLinewidth=O.wireframeLinewidth,C.linewidth=O.linewidth,z.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const at=l.properties.get(C);at.light=z}return C}function R(I,O,z,A,C){if(I.visible===!1)return;if(I.layers.test(O.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&C===Wa)&&(!I.frustumCulled||a.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,I.matrixWorld);const j=t.update(I),ut=I.material;if(Array.isArray(ut)){const rt=j.groups;for(let V=0,tt=rt.length;V<tt;V++){const Y=rt[V],vt=ut[Y.materialIndex];if(vt&&vt.visible){const yt=N(I,vt,A,C);I.onBeforeShadow(l,I,O,z,j,yt,Y),l.renderBufferDirect(z,null,j,yt,I,Y),I.onAfterShadow(l,I,O,z,j,yt,Y)}}}else if(ut.visible){const rt=N(I,ut,A,C);I.onBeforeShadow(l,I,O,z,j,rt,null),l.renderBufferDirect(z,null,j,rt,I,null),I.onAfterShadow(l,I,O,z,j,rt,null)}}const at=I.children;for(let j=0,ut=at.length;j<ut;j++)R(at[j],O,z,A,C)}function F(I){I.target.removeEventListener("dispose",F);for(const z in m){const A=m[z],C=I.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}const _D={[qm]:Ym,[Wm]:Km,[Zm]:Qm,[ol]:jm,[Ym]:qm,[Km]:Wm,[Qm]:Zm,[jm]:ol};function gD(l,t){function i(){let X=!1;const Ut=new on;let ct=null;const gt=new on(0,0,0,0);return{setMask:function(Nt){ct!==Nt&&!X&&(l.colorMask(Nt,Nt,Nt,Nt),ct=Nt)},setLocked:function(Nt){X=Nt},setClear:function(Nt,zt,ae,We,xn){xn===!0&&(Nt*=We,zt*=We,ae*=We),Ut.set(Nt,zt,ae,We),gt.equals(Ut)===!1&&(l.clearColor(Nt,zt,ae,We),gt.copy(Ut))},reset:function(){X=!1,ct=null,gt.set(-1,0,0,0)}}}function a(){let X=!1,Ut=!1,ct=null,gt=null,Nt=null;return{setReversed:function(zt){if(Ut!==zt){const ae=t.get("EXT_clip_control");Ut?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT);const We=Nt;Nt=null,this.setClear(We)}Ut=zt},getReversed:function(){return Ut},setTest:function(zt){zt?ft(l.DEPTH_TEST):Tt(l.DEPTH_TEST)},setMask:function(zt){ct!==zt&&!X&&(l.depthMask(zt),ct=zt)},setFunc:function(zt){if(Ut&&(zt=_D[zt]),gt!==zt){switch(zt){case qm:l.depthFunc(l.NEVER);break;case Ym:l.depthFunc(l.ALWAYS);break;case Wm:l.depthFunc(l.LESS);break;case ol:l.depthFunc(l.LEQUAL);break;case Zm:l.depthFunc(l.EQUAL);break;case jm:l.depthFunc(l.GEQUAL);break;case Km:l.depthFunc(l.GREATER);break;case Qm:l.depthFunc(l.NOTEQUAL);break;default:l.depthFunc(l.LEQUAL)}gt=zt}},setLocked:function(zt){X=zt},setClear:function(zt){Nt!==zt&&(Ut&&(zt=1-zt),l.clearDepth(zt),Nt=zt)},reset:function(){X=!1,ct=null,gt=null,Nt=null,Ut=!1}}}function s(){let X=!1,Ut=null,ct=null,gt=null,Nt=null,zt=null,ae=null,We=null,xn=null;return{setTest:function(xe){X||(xe?ft(l.STENCIL_TEST):Tt(l.STENCIL_TEST))},setMask:function(xe){Ut!==xe&&!X&&(l.stencilMask(xe),Ut=xe)},setFunc:function(xe,Ye,Mn){(ct!==xe||gt!==Ye||Nt!==Mn)&&(l.stencilFunc(xe,Ye,Mn),ct=xe,gt=Ye,Nt=Mn)},setOp:function(xe,Ye,Mn){(zt!==xe||ae!==Ye||We!==Mn)&&(l.stencilOp(xe,Ye,Mn),zt=xe,ae=Ye,We=Mn)},setLocked:function(xe){X=xe},setClear:function(xe){xn!==xe&&(l.clearStencil(xe),xn=xe)},reset:function(){X=!1,Ut=null,ct=null,gt=null,Nt=null,zt=null,ae=null,We=null,xn=null}}}const u=new i,f=new a,h=new s,p=new WeakMap,m=new WeakMap;let _={},g={},v=new WeakMap,M=[],T=null,E=!1,y=null,S=null,U=null,N=null,R=null,F=null,I=null,O=new Ue(0,0,0),z=0,A=!1,C=null,H=null,at=null,j=null,ut=null;const rt=l.getParameter(l.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,tt=0;const Y=l.getParameter(l.VERSION);Y.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=tt>=1):Y.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=tt>=2);let vt=null,yt={};const It=l.getParameter(l.SCISSOR_BOX),Kt=l.getParameter(l.VIEWPORT),de=new on().fromArray(It),L=new on().fromArray(Kt);function k(X,Ut,ct,gt){const Nt=new Uint8Array(4),zt=l.createTexture();l.bindTexture(X,zt),l.texParameteri(X,l.TEXTURE_MIN_FILTER,l.NEAREST),l.texParameteri(X,l.TEXTURE_MAG_FILTER,l.NEAREST);for(let ae=0;ae<ct;ae++)X===l.TEXTURE_3D||X===l.TEXTURE_2D_ARRAY?l.texImage3D(Ut,0,l.RGBA,1,1,gt,0,l.RGBA,l.UNSIGNED_BYTE,Nt):l.texImage2D(Ut+ae,0,l.RGBA,1,1,0,l.RGBA,l.UNSIGNED_BYTE,Nt);return zt}const mt={};mt[l.TEXTURE_2D]=k(l.TEXTURE_2D,l.TEXTURE_2D,1),mt[l.TEXTURE_CUBE_MAP]=k(l.TEXTURE_CUBE_MAP,l.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[l.TEXTURE_2D_ARRAY]=k(l.TEXTURE_2D_ARRAY,l.TEXTURE_2D_ARRAY,1,1),mt[l.TEXTURE_3D]=k(l.TEXTURE_3D,l.TEXTURE_3D,1,1),u.setClear(0,0,0,1),f.setClear(1),h.setClear(0),ft(l.DEPTH_TEST),f.setFunc(ol),ie(!1),Jt(Hy),ft(l.CULL_FACE),J(Wr);function ft(X){_[X]!==!0&&(l.enable(X),_[X]=!0)}function Tt(X){_[X]!==!1&&(l.disable(X),_[X]=!1)}function Ct(X,Ut){return g[X]!==Ut?(l.bindFramebuffer(X,Ut),g[X]=Ut,X===l.DRAW_FRAMEBUFFER&&(g[l.FRAMEBUFFER]=Ut),X===l.FRAMEBUFFER&&(g[l.DRAW_FRAMEBUFFER]=Ut),!0):!1}function Bt(X,Ut){let ct=M,gt=!1;if(X){ct=v.get(Ut),ct===void 0&&(ct=[],v.set(Ut,ct));const Nt=X.textures;if(ct.length!==Nt.length||ct[0]!==l.COLOR_ATTACHMENT0){for(let zt=0,ae=Nt.length;zt<ae;zt++)ct[zt]=l.COLOR_ATTACHMENT0+zt;ct.length=Nt.length,gt=!0}}else ct[0]!==l.BACK&&(ct[0]=l.BACK,gt=!0);gt&&l.drawBuffers(ct)}function Et(X){return T!==X?(l.useProgram(X),T=X,!0):!1}const bt={[Os]:l.FUNC_ADD,[NA]:l.FUNC_SUBTRACT,[LA]:l.FUNC_REVERSE_SUBTRACT};bt[OA]=l.MIN,bt[PA]=l.MAX;const Ce={[zA]:l.ZERO,[IA]:l.ONE,[BA]:l.SRC_COLOR,[Xm]:l.SRC_ALPHA,[kA]:l.SRC_ALPHA_SATURATE,[VA]:l.DST_COLOR,[HA]:l.DST_ALPHA,[FA]:l.ONE_MINUS_SRC_COLOR,[km]:l.ONE_MINUS_SRC_ALPHA,[XA]:l.ONE_MINUS_DST_COLOR,[GA]:l.ONE_MINUS_DST_ALPHA,[qA]:l.CONSTANT_COLOR,[YA]:l.ONE_MINUS_CONSTANT_COLOR,[WA]:l.CONSTANT_ALPHA,[ZA]:l.ONE_MINUS_CONSTANT_ALPHA};function J(X,Ut,ct,gt,Nt,zt,ae,We,xn,xe){if(X===Wr){E===!0&&(Tt(l.BLEND),E=!1);return}if(E===!1&&(ft(l.BLEND),E=!0),X!==UA){if(X!==y||xe!==A){if((S!==Os||R!==Os)&&(l.blendEquation(l.FUNC_ADD),S=Os,R=Os),xe)switch(X){case $o:l.blendFuncSeparate(l.ONE,l.ONE_MINUS_SRC_ALPHA,l.ONE,l.ONE_MINUS_SRC_ALPHA);break;case Gy:l.blendFunc(l.ONE,l.ONE);break;case Vy:l.blendFuncSeparate(l.ZERO,l.ONE_MINUS_SRC_COLOR,l.ZERO,l.ONE);break;case Xy:l.blendFuncSeparate(l.ZERO,l.SRC_COLOR,l.ZERO,l.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case $o:l.blendFuncSeparate(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA,l.ONE,l.ONE_MINUS_SRC_ALPHA);break;case Gy:l.blendFunc(l.SRC_ALPHA,l.ONE);break;case Vy:l.blendFuncSeparate(l.ZERO,l.ONE_MINUS_SRC_COLOR,l.ZERO,l.ONE);break;case Xy:l.blendFunc(l.ZERO,l.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}U=null,N=null,F=null,I=null,O.set(0,0,0),z=0,y=X,A=xe}return}Nt=Nt||Ut,zt=zt||ct,ae=ae||gt,(Ut!==S||Nt!==R)&&(l.blendEquationSeparate(bt[Ut],bt[Nt]),S=Ut,R=Nt),(ct!==U||gt!==N||zt!==F||ae!==I)&&(l.blendFuncSeparate(Ce[ct],Ce[gt],Ce[zt],Ce[ae]),U=ct,N=gt,F=zt,I=ae),(We.equals(O)===!1||xn!==z)&&(l.blendColor(We.r,We.g,We.b,xn),O.copy(We),z=xn),y=X,A=!1}function mn(X,Ut){X.side===Ka?Tt(l.CULL_FACE):ft(l.CULL_FACE);let ct=X.side===ci;Ut&&(ct=!ct),ie(ct),X.blending===$o&&X.transparent===!1?J(Wr):J(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),f.setFunc(X.depthFunc),f.setTest(X.depthTest),f.setMask(X.depthWrite),u.setMask(X.colorWrite);const gt=X.stencilWrite;h.setTest(gt),gt&&(h.setMask(X.stencilWriteMask),h.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),h.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ve(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ft(l.SAMPLE_ALPHA_TO_COVERAGE):Tt(l.SAMPLE_ALPHA_TO_COVERAGE)}function ie(X){C!==X&&(X?l.frontFace(l.CW):l.frontFace(l.CCW),C=X)}function Jt(X){X!==CA?(ft(l.CULL_FACE),X!==H&&(X===Hy?l.cullFace(l.BACK):X===wA?l.cullFace(l.FRONT):l.cullFace(l.FRONT_AND_BACK))):Tt(l.CULL_FACE),H=X}function Rt(X){X!==at&&(V&&l.lineWidth(X),at=X)}function ve(X,Ut,ct){X?(ft(l.POLYGON_OFFSET_FILL),(j!==Ut||ut!==ct)&&(l.polygonOffset(Ut,ct),j=Ut,ut=ct)):Tt(l.POLYGON_OFFSET_FILL)}function jt(X){X?ft(l.SCISSOR_TEST):Tt(l.SCISSOR_TEST)}function P(X){X===void 0&&(X=l.TEXTURE0+rt-1),vt!==X&&(l.activeTexture(X),vt=X)}function w(X,Ut,ct){ct===void 0&&(vt===null?ct=l.TEXTURE0+rt-1:ct=vt);let gt=yt[ct];gt===void 0&&(gt={type:void 0,texture:void 0},yt[ct]=gt),(gt.type!==X||gt.texture!==Ut)&&(vt!==ct&&(l.activeTexture(ct),vt=ct),l.bindTexture(X,Ut||mt[X]),gt.type=X,gt.texture=Ut)}function nt(){const X=yt[vt];X!==void 0&&X.type!==void 0&&(l.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function _t(){try{l.compressedTexImage2D.apply(l,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{l.compressedTexImage3D.apply(l,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pt(){try{l.texSubImage2D.apply(l,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Yt(){try{l.texSubImage3D.apply(l,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Dt(){try{l.compressedTexSubImage2D.apply(l,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ot(){try{l.compressedTexSubImage3D.apply(l,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function me(){try{l.texStorage2D.apply(l,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{l.texStorage3D.apply(l,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Gt(){try{l.texImage2D.apply(l,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $t(){try{l.texImage3D.apply(l,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(X){de.equals(X)===!1&&(l.scissor(X.x,X.y,X.z,X.w),de.copy(X))}function Ht(X){L.equals(X)===!1&&(l.viewport(X.x,X.y,X.z,X.w),L.copy(X))}function pe(X,Ut){let ct=m.get(Ut);ct===void 0&&(ct=new WeakMap,m.set(Ut,ct));let gt=ct.get(X);gt===void 0&&(gt=l.getUniformBlockIndex(Ut,X.name),ct.set(X,gt))}function se(X,Ut){const gt=m.get(Ut).get(X);p.get(Ut)!==gt&&(l.uniformBlockBinding(Ut,gt,X.__bindingPointIndex),p.set(Ut,gt))}function ze(){l.disable(l.BLEND),l.disable(l.CULL_FACE),l.disable(l.DEPTH_TEST),l.disable(l.POLYGON_OFFSET_FILL),l.disable(l.SCISSOR_TEST),l.disable(l.STENCIL_TEST),l.disable(l.SAMPLE_ALPHA_TO_COVERAGE),l.blendEquation(l.FUNC_ADD),l.blendFunc(l.ONE,l.ZERO),l.blendFuncSeparate(l.ONE,l.ZERO,l.ONE,l.ZERO),l.blendColor(0,0,0,0),l.colorMask(!0,!0,!0,!0),l.clearColor(0,0,0,0),l.depthMask(!0),l.depthFunc(l.LESS),f.setReversed(!1),l.clearDepth(1),l.stencilMask(4294967295),l.stencilFunc(l.ALWAYS,0,4294967295),l.stencilOp(l.KEEP,l.KEEP,l.KEEP),l.clearStencil(0),l.cullFace(l.BACK),l.frontFace(l.CCW),l.polygonOffset(0,0),l.activeTexture(l.TEXTURE0),l.bindFramebuffer(l.FRAMEBUFFER,null),l.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),l.bindFramebuffer(l.READ_FRAMEBUFFER,null),l.useProgram(null),l.lineWidth(1),l.scissor(0,0,l.canvas.width,l.canvas.height),l.viewport(0,0,l.canvas.width,l.canvas.height),_={},vt=null,yt={},g={},v=new WeakMap,M=[],T=null,E=!1,y=null,S=null,U=null,N=null,R=null,F=null,I=null,O=new Ue(0,0,0),z=0,A=!1,C=null,H=null,at=null,j=null,ut=null,de.set(0,0,l.canvas.width,l.canvas.height),L.set(0,0,l.canvas.width,l.canvas.height),u.reset(),f.reset(),h.reset()}return{buffers:{color:u,depth:f,stencil:h},enable:ft,disable:Tt,bindFramebuffer:Ct,drawBuffers:Bt,useProgram:Et,setBlending:J,setMaterial:mn,setFlipSided:ie,setCullFace:Jt,setLineWidth:Rt,setPolygonOffset:ve,setScissorTest:jt,activeTexture:P,bindTexture:w,unbindTexture:nt,compressedTexImage2D:_t,compressedTexImage3D:St,texImage2D:Gt,texImage3D:$t,updateUBOMapping:pe,uniformBlockBinding:se,texStorage2D:me,texStorage3D:xt,texSubImage2D:pt,texSubImage3D:Yt,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Ot,scissor:ee,viewport:Ht,reset:ze}}function Ix(l,t,i,a){const s=vD(a);switch(i){case YM:return l*t;case ZM:return l*t;case jM:return l*t*2;case KM:return l*t/s.components*s.byteLength;case tg:return l*t/s.components*s.byteLength;case QM:return l*t*2/s.components*s.byteLength;case eg:return l*t*2/s.components*s.byteLength;case WM:return l*t*3/s.components*s.byteLength;case aa:return l*t*4/s.components*s.byteLength;case ng:return l*t*4/s.components*s.byteLength;case Xf:case kf:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*8;case qf:case Yf:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*16;case i_:case r_:return Math.max(l,16)*Math.max(t,8)/4;case n_:case a_:return Math.max(l,8)*Math.max(t,8)/2;case s_:case o_:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*8;case l_:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*16;case u_:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*16;case c_:return Math.floor((l+4)/5)*Math.floor((t+3)/4)*16;case f_:return Math.floor((l+4)/5)*Math.floor((t+4)/5)*16;case h_:return Math.floor((l+5)/6)*Math.floor((t+4)/5)*16;case d_:return Math.floor((l+5)/6)*Math.floor((t+5)/6)*16;case p_:return Math.floor((l+7)/8)*Math.floor((t+4)/5)*16;case m_:return Math.floor((l+7)/8)*Math.floor((t+5)/6)*16;case __:return Math.floor((l+7)/8)*Math.floor((t+7)/8)*16;case g_:return Math.floor((l+9)/10)*Math.floor((t+4)/5)*16;case v_:return Math.floor((l+9)/10)*Math.floor((t+5)/6)*16;case S_:return Math.floor((l+9)/10)*Math.floor((t+7)/8)*16;case y_:return Math.floor((l+9)/10)*Math.floor((t+9)/10)*16;case x_:return Math.floor((l+11)/12)*Math.floor((t+9)/10)*16;case M_:return Math.floor((l+11)/12)*Math.floor((t+11)/12)*16;case Wf:case E_:case T_:return Math.ceil(l/4)*Math.ceil(t/4)*16;case JM:case b_:return Math.ceil(l/4)*Math.ceil(t/4)*8;case A_:case R_:return Math.ceil(l/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function vD(l){switch(l){case ar:case XM:return{byteLength:1,components:1};case Lu:case kM:case Pu:return{byteLength:2,components:1};case J_:case $_:return{byteLength:2,components:4};case Xs:case Q_:case Qa:return{byteLength:4,components:1};case qM:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${l}.`)}function SD(l,t,i,a,s,u,f){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new He,_=new WeakMap;let g;const v=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(P,w){return M?new OffscreenCanvas(P,w):rh("canvas")}function E(P,w,nt){let _t=1;const St=jt(P);if((St.width>nt||St.height>nt)&&(_t=nt/Math.max(St.width,St.height)),_t<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const pt=Math.floor(_t*St.width),Yt=Math.floor(_t*St.height);g===void 0&&(g=T(pt,Yt));const Dt=w?T(pt,Yt):g;return Dt.width=pt,Dt.height=Yt,Dt.getContext("2d").drawImage(P,0,0,pt,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+pt+"x"+Yt+")."),Dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),P;return P}function y(P){return P.generateMipmaps}function S(P){l.generateMipmap(P)}function U(P){return P.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?l.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function N(P,w,nt,_t,St=!1){if(P!==null){if(l[P]!==void 0)return l[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pt=w;if(w===l.RED&&(nt===l.FLOAT&&(pt=l.R32F),nt===l.HALF_FLOAT&&(pt=l.R16F),nt===l.UNSIGNED_BYTE&&(pt=l.R8)),w===l.RED_INTEGER&&(nt===l.UNSIGNED_BYTE&&(pt=l.R8UI),nt===l.UNSIGNED_SHORT&&(pt=l.R16UI),nt===l.UNSIGNED_INT&&(pt=l.R32UI),nt===l.BYTE&&(pt=l.R8I),nt===l.SHORT&&(pt=l.R16I),nt===l.INT&&(pt=l.R32I)),w===l.RG&&(nt===l.FLOAT&&(pt=l.RG32F),nt===l.HALF_FLOAT&&(pt=l.RG16F),nt===l.UNSIGNED_BYTE&&(pt=l.RG8)),w===l.RG_INTEGER&&(nt===l.UNSIGNED_BYTE&&(pt=l.RG8UI),nt===l.UNSIGNED_SHORT&&(pt=l.RG16UI),nt===l.UNSIGNED_INT&&(pt=l.RG32UI),nt===l.BYTE&&(pt=l.RG8I),nt===l.SHORT&&(pt=l.RG16I),nt===l.INT&&(pt=l.RG32I)),w===l.RGB_INTEGER&&(nt===l.UNSIGNED_BYTE&&(pt=l.RGB8UI),nt===l.UNSIGNED_SHORT&&(pt=l.RGB16UI),nt===l.UNSIGNED_INT&&(pt=l.RGB32UI),nt===l.BYTE&&(pt=l.RGB8I),nt===l.SHORT&&(pt=l.RGB16I),nt===l.INT&&(pt=l.RGB32I)),w===l.RGBA_INTEGER&&(nt===l.UNSIGNED_BYTE&&(pt=l.RGBA8UI),nt===l.UNSIGNED_SHORT&&(pt=l.RGBA16UI),nt===l.UNSIGNED_INT&&(pt=l.RGBA32UI),nt===l.BYTE&&(pt=l.RGBA8I),nt===l.SHORT&&(pt=l.RGBA16I),nt===l.INT&&(pt=l.RGBA32I)),w===l.RGB&&nt===l.UNSIGNED_INT_5_9_9_9_REV&&(pt=l.RGB9_E5),w===l.RGBA){const Yt=St?hh:Ae.getTransfer(_t);nt===l.FLOAT&&(pt=l.RGBA32F),nt===l.HALF_FLOAT&&(pt=l.RGBA16F),nt===l.UNSIGNED_BYTE&&(pt=Yt===Be?l.SRGB8_ALPHA8:l.RGBA8),nt===l.UNSIGNED_SHORT_4_4_4_4&&(pt=l.RGBA4),nt===l.UNSIGNED_SHORT_5_5_5_1&&(pt=l.RGB5_A1)}return(pt===l.R16F||pt===l.R32F||pt===l.RG16F||pt===l.RG32F||pt===l.RGBA16F||pt===l.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function R(P,w){let nt;return P?w===null||w===Xs||w===cl?nt=l.DEPTH24_STENCIL8:w===Qa?nt=l.DEPTH32F_STENCIL8:w===Lu&&(nt=l.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Xs||w===cl?nt=l.DEPTH_COMPONENT24:w===Qa?nt=l.DEPTH_COMPONENT32F:w===Lu&&(nt=l.DEPTH_COMPONENT16),nt}function F(P,w){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==ra&&P.minFilter!==Ea?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function I(P){const w=P.target;w.removeEventListener("dispose",I),z(w),w.isVideoTexture&&_.delete(w)}function O(P){const w=P.target;w.removeEventListener("dispose",O),C(w)}function z(P){const w=a.get(P);if(w.__webglInit===void 0)return;const nt=P.source,_t=v.get(nt);if(_t){const St=_t[w.__cacheKey];St.usedTimes--,St.usedTimes===0&&A(P),Object.keys(_t).length===0&&v.delete(nt)}a.remove(P)}function A(P){const w=a.get(P);l.deleteTexture(w.__webglTexture);const nt=P.source,_t=v.get(nt);delete _t[w.__cacheKey],f.memory.textures--}function C(P){const w=a.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),a.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(w.__webglFramebuffer[_t]))for(let St=0;St<w.__webglFramebuffer[_t].length;St++)l.deleteFramebuffer(w.__webglFramebuffer[_t][St]);else l.deleteFramebuffer(w.__webglFramebuffer[_t]);w.__webglDepthbuffer&&l.deleteRenderbuffer(w.__webglDepthbuffer[_t])}else{if(Array.isArray(w.__webglFramebuffer))for(let _t=0;_t<w.__webglFramebuffer.length;_t++)l.deleteFramebuffer(w.__webglFramebuffer[_t]);else l.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&l.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&l.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let _t=0;_t<w.__webglColorRenderbuffer.length;_t++)w.__webglColorRenderbuffer[_t]&&l.deleteRenderbuffer(w.__webglColorRenderbuffer[_t]);w.__webglDepthRenderbuffer&&l.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const nt=P.textures;for(let _t=0,St=nt.length;_t<St;_t++){const pt=a.get(nt[_t]);pt.__webglTexture&&(l.deleteTexture(pt.__webglTexture),f.memory.textures--),a.remove(nt[_t])}a.remove(P)}let H=0;function at(){H=0}function j(){const P=H;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function ut(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function rt(P,w){const nt=a.get(P);if(P.isVideoTexture&&Rt(P),P.isRenderTargetTexture===!1&&P.version>0&&nt.__version!==P.version){const _t=P.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(nt,P,w);return}}i.bindTexture(l.TEXTURE_2D,nt.__webglTexture,l.TEXTURE0+w)}function V(P,w){const nt=a.get(P);if(P.version>0&&nt.__version!==P.version){L(nt,P,w);return}i.bindTexture(l.TEXTURE_2D_ARRAY,nt.__webglTexture,l.TEXTURE0+w)}function tt(P,w){const nt=a.get(P);if(P.version>0&&nt.__version!==P.version){L(nt,P,w);return}i.bindTexture(l.TEXTURE_3D,nt.__webglTexture,l.TEXTURE0+w)}function Y(P,w){const nt=a.get(P);if(P.version>0&&nt.__version!==P.version){k(nt,P,w);return}i.bindTexture(l.TEXTURE_CUBE_MAP,nt.__webglTexture,l.TEXTURE0+w)}const vt={[t_]:l.REPEAT,[Is]:l.CLAMP_TO_EDGE,[e_]:l.MIRRORED_REPEAT},yt={[ra]:l.NEAREST,[aR]:l.NEAREST_MIPMAP_NEAREST,[df]:l.NEAREST_MIPMAP_LINEAR,[Ea]:l.LINEAR,[tm]:l.LINEAR_MIPMAP_NEAREST,[Bs]:l.LINEAR_MIPMAP_LINEAR},It={[uR]:l.NEVER,[mR]:l.ALWAYS,[cR]:l.LESS,[$M]:l.LEQUAL,[fR]:l.EQUAL,[pR]:l.GEQUAL,[hR]:l.GREATER,[dR]:l.NOTEQUAL};function Kt(P,w){if(w.type===Qa&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ea||w.magFilter===tm||w.magFilter===df||w.magFilter===Bs||w.minFilter===Ea||w.minFilter===tm||w.minFilter===df||w.minFilter===Bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),l.texParameteri(P,l.TEXTURE_WRAP_S,vt[w.wrapS]),l.texParameteri(P,l.TEXTURE_WRAP_T,vt[w.wrapT]),(P===l.TEXTURE_3D||P===l.TEXTURE_2D_ARRAY)&&l.texParameteri(P,l.TEXTURE_WRAP_R,vt[w.wrapR]),l.texParameteri(P,l.TEXTURE_MAG_FILTER,yt[w.magFilter]),l.texParameteri(P,l.TEXTURE_MIN_FILTER,yt[w.minFilter]),w.compareFunction&&(l.texParameteri(P,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(P,l.TEXTURE_COMPARE_FUNC,It[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ra||w.minFilter!==df&&w.minFilter!==Bs||w.type===Qa&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||a.get(w).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");l.texParameterf(P,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),a.get(w).__currentAnisotropy=w.anisotropy}}}function de(P,w){let nt=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",I));const _t=w.source;let St=v.get(_t);St===void 0&&(St={},v.set(_t,St));const pt=ut(w);if(pt!==P.__cacheKey){St[pt]===void 0&&(St[pt]={texture:l.createTexture(),usedTimes:0},f.memory.textures++,nt=!0),St[pt].usedTimes++;const Yt=St[P.__cacheKey];Yt!==void 0&&(St[P.__cacheKey].usedTimes--,Yt.usedTimes===0&&A(w)),P.__cacheKey=pt,P.__webglTexture=St[pt].texture}return nt}function L(P,w,nt){let _t=l.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(_t=l.TEXTURE_2D_ARRAY),w.isData3DTexture&&(_t=l.TEXTURE_3D);const St=de(P,w),pt=w.source;i.bindTexture(_t,P.__webglTexture,l.TEXTURE0+nt);const Yt=a.get(pt);if(pt.version!==Yt.__version||St===!0){i.activeTexture(l.TEXTURE0+nt);const Dt=Ae.getPrimaries(Ae.workingColorSpace),Ot=w.colorSpace===Gr?null:Ae.getPrimaries(w.colorSpace),me=w.colorSpace===Gr||Dt===Ot?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,w.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,w.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let xt=E(w.image,!1,s.maxTextureSize);xt=ve(w,xt);const Gt=u.convert(w.format,w.colorSpace),$t=u.convert(w.type);let ee=N(w.internalFormat,Gt,$t,w.colorSpace,w.isVideoTexture);Kt(_t,w);let Ht;const pe=w.mipmaps,se=w.isVideoTexture!==!0,ze=Yt.__version===void 0||St===!0,X=pt.dataReady,Ut=F(w,xt);if(w.isDepthTexture)ee=R(w.format===fl,w.type),ze&&(se?i.texStorage2D(l.TEXTURE_2D,1,ee,xt.width,xt.height):i.texImage2D(l.TEXTURE_2D,0,ee,xt.width,xt.height,0,Gt,$t,null));else if(w.isDataTexture)if(pe.length>0){se&&ze&&i.texStorage2D(l.TEXTURE_2D,Ut,ee,pe[0].width,pe[0].height);for(let ct=0,gt=pe.length;ct<gt;ct++)Ht=pe[ct],se?X&&i.texSubImage2D(l.TEXTURE_2D,ct,0,0,Ht.width,Ht.height,Gt,$t,Ht.data):i.texImage2D(l.TEXTURE_2D,ct,ee,Ht.width,Ht.height,0,Gt,$t,Ht.data);w.generateMipmaps=!1}else se?(ze&&i.texStorage2D(l.TEXTURE_2D,Ut,ee,xt.width,xt.height),X&&i.texSubImage2D(l.TEXTURE_2D,0,0,0,xt.width,xt.height,Gt,$t,xt.data)):i.texImage2D(l.TEXTURE_2D,0,ee,xt.width,xt.height,0,Gt,$t,xt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){se&&ze&&i.texStorage3D(l.TEXTURE_2D_ARRAY,Ut,ee,pe[0].width,pe[0].height,xt.depth);for(let ct=0,gt=pe.length;ct<gt;ct++)if(Ht=pe[ct],w.format!==aa)if(Gt!==null)if(se){if(X)if(w.layerUpdates.size>0){const Nt=Ix(Ht.width,Ht.height,w.format,w.type);for(const zt of w.layerUpdates){const ae=Ht.data.subarray(zt*Nt/Ht.data.BYTES_PER_ELEMENT,(zt+1)*Nt/Ht.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,ct,0,0,zt,Ht.width,Ht.height,1,Gt,ae)}w.clearLayerUpdates()}else i.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,ct,0,0,0,Ht.width,Ht.height,xt.depth,Gt,Ht.data)}else i.compressedTexImage3D(l.TEXTURE_2D_ARRAY,ct,ee,Ht.width,Ht.height,xt.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?X&&i.texSubImage3D(l.TEXTURE_2D_ARRAY,ct,0,0,0,Ht.width,Ht.height,xt.depth,Gt,$t,Ht.data):i.texImage3D(l.TEXTURE_2D_ARRAY,ct,ee,Ht.width,Ht.height,xt.depth,0,Gt,$t,Ht.data)}else{se&&ze&&i.texStorage2D(l.TEXTURE_2D,Ut,ee,pe[0].width,pe[0].height);for(let ct=0,gt=pe.length;ct<gt;ct++)Ht=pe[ct],w.format!==aa?Gt!==null?se?X&&i.compressedTexSubImage2D(l.TEXTURE_2D,ct,0,0,Ht.width,Ht.height,Gt,Ht.data):i.compressedTexImage2D(l.TEXTURE_2D,ct,ee,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?X&&i.texSubImage2D(l.TEXTURE_2D,ct,0,0,Ht.width,Ht.height,Gt,$t,Ht.data):i.texImage2D(l.TEXTURE_2D,ct,ee,Ht.width,Ht.height,0,Gt,$t,Ht.data)}else if(w.isDataArrayTexture)if(se){if(ze&&i.texStorage3D(l.TEXTURE_2D_ARRAY,Ut,ee,xt.width,xt.height,xt.depth),X)if(w.layerUpdates.size>0){const ct=Ix(xt.width,xt.height,w.format,w.type);for(const gt of w.layerUpdates){const Nt=xt.data.subarray(gt*ct/xt.data.BYTES_PER_ELEMENT,(gt+1)*ct/xt.data.BYTES_PER_ELEMENT);i.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,gt,xt.width,xt.height,1,Gt,$t,Nt)}w.clearLayerUpdates()}else i.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Gt,$t,xt.data)}else i.texImage3D(l.TEXTURE_2D_ARRAY,0,ee,xt.width,xt.height,xt.depth,0,Gt,$t,xt.data);else if(w.isData3DTexture)se?(ze&&i.texStorage3D(l.TEXTURE_3D,Ut,ee,xt.width,xt.height,xt.depth),X&&i.texSubImage3D(l.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Gt,$t,xt.data)):i.texImage3D(l.TEXTURE_3D,0,ee,xt.width,xt.height,xt.depth,0,Gt,$t,xt.data);else if(w.isFramebufferTexture){if(ze)if(se)i.texStorage2D(l.TEXTURE_2D,Ut,ee,xt.width,xt.height);else{let ct=xt.width,gt=xt.height;for(let Nt=0;Nt<Ut;Nt++)i.texImage2D(l.TEXTURE_2D,Nt,ee,ct,gt,0,Gt,$t,null),ct>>=1,gt>>=1}}else if(pe.length>0){if(se&&ze){const ct=jt(pe[0]);i.texStorage2D(l.TEXTURE_2D,Ut,ee,ct.width,ct.height)}for(let ct=0,gt=pe.length;ct<gt;ct++)Ht=pe[ct],se?X&&i.texSubImage2D(l.TEXTURE_2D,ct,0,0,Gt,$t,Ht):i.texImage2D(l.TEXTURE_2D,ct,ee,Gt,$t,Ht);w.generateMipmaps=!1}else if(se){if(ze){const ct=jt(xt);i.texStorage2D(l.TEXTURE_2D,Ut,ee,ct.width,ct.height)}X&&i.texSubImage2D(l.TEXTURE_2D,0,0,0,Gt,$t,xt)}else i.texImage2D(l.TEXTURE_2D,0,ee,Gt,$t,xt);y(w)&&S(_t),Yt.__version=pt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function k(P,w,nt){if(w.image.length!==6)return;const _t=de(P,w),St=w.source;i.bindTexture(l.TEXTURE_CUBE_MAP,P.__webglTexture,l.TEXTURE0+nt);const pt=a.get(St);if(St.version!==pt.__version||_t===!0){i.activeTexture(l.TEXTURE0+nt);const Yt=Ae.getPrimaries(Ae.workingColorSpace),Dt=w.colorSpace===Gr?null:Ae.getPrimaries(w.colorSpace),Ot=w.colorSpace===Gr||Yt===Dt?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,w.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,w.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const me=w.isCompressedTexture||w.image[0].isCompressedTexture,xt=w.image[0]&&w.image[0].isDataTexture,Gt=[];for(let gt=0;gt<6;gt++)!me&&!xt?Gt[gt]=E(w.image[gt],!0,s.maxCubemapSize):Gt[gt]=xt?w.image[gt].image:w.image[gt],Gt[gt]=ve(w,Gt[gt]);const $t=Gt[0],ee=u.convert(w.format,w.colorSpace),Ht=u.convert(w.type),pe=N(w.internalFormat,ee,Ht,w.colorSpace),se=w.isVideoTexture!==!0,ze=pt.__version===void 0||_t===!0,X=St.dataReady;let Ut=F(w,$t);Kt(l.TEXTURE_CUBE_MAP,w);let ct;if(me){se&&ze&&i.texStorage2D(l.TEXTURE_CUBE_MAP,Ut,pe,$t.width,$t.height);for(let gt=0;gt<6;gt++){ct=Gt[gt].mipmaps;for(let Nt=0;Nt<ct.length;Nt++){const zt=ct[Nt];w.format!==aa?ee!==null?se?X&&i.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,0,0,zt.width,zt.height,ee,zt.data):i.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,pe,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?X&&i.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,0,0,zt.width,zt.height,ee,Ht,zt.data):i.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt,pe,zt.width,zt.height,0,ee,Ht,zt.data)}}}else{if(ct=w.mipmaps,se&&ze){ct.length>0&&Ut++;const gt=jt(Gt[0]);i.texStorage2D(l.TEXTURE_CUBE_MAP,Ut,pe,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(xt){se?X&&i.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Gt[gt].width,Gt[gt].height,ee,Ht,Gt[gt].data):i.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pe,Gt[gt].width,Gt[gt].height,0,ee,Ht,Gt[gt].data);for(let Nt=0;Nt<ct.length;Nt++){const ae=ct[Nt].image[gt].image;se?X&&i.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,0,0,ae.width,ae.height,ee,Ht,ae.data):i.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,pe,ae.width,ae.height,0,ee,Ht,ae.data)}}else{se?X&&i.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ee,Ht,Gt[gt]):i.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pe,ee,Ht,Gt[gt]);for(let Nt=0;Nt<ct.length;Nt++){const zt=ct[Nt];se?X&&i.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,0,0,ee,Ht,zt.image[gt]):i.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt+1,pe,ee,Ht,zt.image[gt])}}}y(w)&&S(l.TEXTURE_CUBE_MAP),pt.__version=St.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function mt(P,w,nt,_t,St,pt){const Yt=u.convert(nt.format,nt.colorSpace),Dt=u.convert(nt.type),Ot=N(nt.internalFormat,Yt,Dt,nt.colorSpace),me=a.get(w),xt=a.get(nt);if(xt.__renderTarget=w,!me.__hasExternalTextures){const Gt=Math.max(1,w.width>>pt),$t=Math.max(1,w.height>>pt);St===l.TEXTURE_3D||St===l.TEXTURE_2D_ARRAY?i.texImage3D(St,pt,Ot,Gt,$t,w.depth,0,Yt,Dt,null):i.texImage2D(St,pt,Ot,Gt,$t,0,Yt,Dt,null)}i.bindFramebuffer(l.FRAMEBUFFER,P),Jt(w)?h.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,_t,St,xt.__webglTexture,0,ie(w)):(St===l.TEXTURE_2D||St>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,_t,St,xt.__webglTexture,pt),i.bindFramebuffer(l.FRAMEBUFFER,null)}function ft(P,w,nt){if(l.bindRenderbuffer(l.RENDERBUFFER,P),w.depthBuffer){const _t=w.depthTexture,St=_t&&_t.isDepthTexture?_t.type:null,pt=R(w.stencilBuffer,St),Yt=w.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,Dt=ie(w);Jt(w)?h.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Dt,pt,w.width,w.height):nt?l.renderbufferStorageMultisample(l.RENDERBUFFER,Dt,pt,w.width,w.height):l.renderbufferStorage(l.RENDERBUFFER,pt,w.width,w.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,Yt,l.RENDERBUFFER,P)}else{const _t=w.textures;for(let St=0;St<_t.length;St++){const pt=_t[St],Yt=u.convert(pt.format,pt.colorSpace),Dt=u.convert(pt.type),Ot=N(pt.internalFormat,Yt,Dt,pt.colorSpace),me=ie(w);nt&&Jt(w)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,me,Ot,w.width,w.height):Jt(w)?h.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,me,Ot,w.width,w.height):l.renderbufferStorage(l.RENDERBUFFER,Ot,w.width,w.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Tt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(l.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=a.get(w.depthTexture);_t.__renderTarget=w,(!_t.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),rt(w.depthTexture,0);const St=_t.__webglTexture,pt=ie(w);if(w.depthTexture.format===tl)Jt(w)?h.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,St,0,pt):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,St,0);else if(w.depthTexture.format===fl)Jt(w)?h.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,St,0,pt):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Ct(P){const w=a.get(P),nt=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const _t=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),_t){const St=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,_t.removeEventListener("dispose",St)};_t.addEventListener("dispose",St),w.__depthDisposeCallback=St}w.__boundDepthTexture=_t}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Tt(w.__webglFramebuffer,P)}else if(nt){w.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(l.FRAMEBUFFER,w.__webglFramebuffer[_t]),w.__webglDepthbuffer[_t]===void 0)w.__webglDepthbuffer[_t]=l.createRenderbuffer(),ft(w.__webglDepthbuffer[_t],P,!1);else{const St=P.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer[_t];l.bindRenderbuffer(l.RENDERBUFFER,pt),l.framebufferRenderbuffer(l.FRAMEBUFFER,St,l.RENDERBUFFER,pt)}}else if(i.bindFramebuffer(l.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=l.createRenderbuffer(),ft(w.__webglDepthbuffer,P,!1);else{const _t=P.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,St=w.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,St),l.framebufferRenderbuffer(l.FRAMEBUFFER,_t,l.RENDERBUFFER,St)}i.bindFramebuffer(l.FRAMEBUFFER,null)}function Bt(P,w,nt){const _t=a.get(P);w!==void 0&&mt(_t.__webglFramebuffer,P,P.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),nt!==void 0&&Ct(P)}function Et(P){const w=P.texture,nt=a.get(P),_t=a.get(w);P.addEventListener("dispose",O);const St=P.textures,pt=P.isWebGLCubeRenderTarget===!0,Yt=St.length>1;if(Yt||(_t.__webglTexture===void 0&&(_t.__webglTexture=l.createTexture()),_t.__version=w.version,f.memory.textures++),pt){nt.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(w.mipmaps&&w.mipmaps.length>0){nt.__webglFramebuffer[Dt]=[];for(let Ot=0;Ot<w.mipmaps.length;Ot++)nt.__webglFramebuffer[Dt][Ot]=l.createFramebuffer()}else nt.__webglFramebuffer[Dt]=l.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Dt=0;Dt<w.mipmaps.length;Dt++)nt.__webglFramebuffer[Dt]=l.createFramebuffer()}else nt.__webglFramebuffer=l.createFramebuffer();if(Yt)for(let Dt=0,Ot=St.length;Dt<Ot;Dt++){const me=a.get(St[Dt]);me.__webglTexture===void 0&&(me.__webglTexture=l.createTexture(),f.memory.textures++)}if(P.samples>0&&Jt(P)===!1){nt.__webglMultisampledFramebuffer=l.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(l.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Dt=0;Dt<St.length;Dt++){const Ot=St[Dt];nt.__webglColorRenderbuffer[Dt]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,nt.__webglColorRenderbuffer[Dt]);const me=u.convert(Ot.format,Ot.colorSpace),xt=u.convert(Ot.type),Gt=N(Ot.internalFormat,me,xt,Ot.colorSpace,P.isXRRenderTarget===!0),$t=ie(P);l.renderbufferStorageMultisample(l.RENDERBUFFER,$t,Gt,P.width,P.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Dt,l.RENDERBUFFER,nt.__webglColorRenderbuffer[Dt])}l.bindRenderbuffer(l.RENDERBUFFER,null),P.depthBuffer&&(nt.__webglDepthRenderbuffer=l.createRenderbuffer(),ft(nt.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(l.FRAMEBUFFER,null)}}if(pt){i.bindTexture(l.TEXTURE_CUBE_MAP,_t.__webglTexture),Kt(l.TEXTURE_CUBE_MAP,w);for(let Dt=0;Dt<6;Dt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ot=0;Ot<w.mipmaps.length;Ot++)mt(nt.__webglFramebuffer[Dt][Ot],P,w,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ot);else mt(nt.__webglFramebuffer[Dt],P,w,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);y(w)&&S(l.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Yt){for(let Dt=0,Ot=St.length;Dt<Ot;Dt++){const me=St[Dt],xt=a.get(me);i.bindTexture(l.TEXTURE_2D,xt.__webglTexture),Kt(l.TEXTURE_2D,me),mt(nt.__webglFramebuffer,P,me,l.COLOR_ATTACHMENT0+Dt,l.TEXTURE_2D,0),y(me)&&S(l.TEXTURE_2D)}i.unbindTexture()}else{let Dt=l.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Dt=P.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),i.bindTexture(Dt,_t.__webglTexture),Kt(Dt,w),w.mipmaps&&w.mipmaps.length>0)for(let Ot=0;Ot<w.mipmaps.length;Ot++)mt(nt.__webglFramebuffer[Ot],P,w,l.COLOR_ATTACHMENT0,Dt,Ot);else mt(nt.__webglFramebuffer,P,w,l.COLOR_ATTACHMENT0,Dt,0);y(w)&&S(Dt),i.unbindTexture()}P.depthBuffer&&Ct(P)}function bt(P){const w=P.textures;for(let nt=0,_t=w.length;nt<_t;nt++){const St=w[nt];if(y(St)){const pt=U(P),Yt=a.get(St).__webglTexture;i.bindTexture(pt,Yt),S(pt),i.unbindTexture()}}}const Ce=[],J=[];function mn(P){if(P.samples>0){if(Jt(P)===!1){const w=P.textures,nt=P.width,_t=P.height;let St=l.COLOR_BUFFER_BIT;const pt=P.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,Yt=a.get(P),Dt=w.length>1;if(Dt)for(let Ot=0;Ot<w.length;Ot++)i.bindFramebuffer(l.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ot,l.RENDERBUFFER,null),i.bindFramebuffer(l.FRAMEBUFFER,Yt.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ot,l.TEXTURE_2D,null,0);i.bindFramebuffer(l.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.bindFramebuffer(l.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Ot=0;Ot<w.length;Ot++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(St|=l.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(St|=l.STENCIL_BUFFER_BIT)),Dt){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,Yt.__webglColorRenderbuffer[Ot]);const me=a.get(w[Ot]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,me,0)}l.blitFramebuffer(0,0,nt,_t,0,0,nt,_t,St,l.NEAREST),p===!0&&(Ce.length=0,J.length=0,Ce.push(l.COLOR_ATTACHMENT0+Ot),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ce.push(pt),J.push(pt),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,J)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ce))}if(i.bindFramebuffer(l.READ_FRAMEBUFFER,null),i.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),Dt)for(let Ot=0;Ot<w.length;Ot++){i.bindFramebuffer(l.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ot,l.RENDERBUFFER,Yt.__webglColorRenderbuffer[Ot]);const me=a.get(w[Ot]).__webglTexture;i.bindFramebuffer(l.FRAMEBUFFER,Yt.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ot,l.TEXTURE_2D,me,0)}i.bindFramebuffer(l.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&p){const w=P.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[w])}}}function ie(P){return Math.min(s.maxSamples,P.samples)}function Jt(P){const w=a.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Rt(P){const w=f.render.frame;_.get(P)!==w&&(_.set(P,w),P.update())}function ve(P,w){const nt=P.colorSpace,_t=P.format,St=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||nt!==dl&&nt!==Gr&&(Ae.getTransfer(nt)===Be?(_t!==aa||St!==ar)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),w}function jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(m.width=P.naturalWidth||P.width,m.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(m.width=P.displayWidth,m.height=P.displayHeight):(m.width=P.width,m.height=P.height),m}this.allocateTextureUnit=j,this.resetTextureUnits=at,this.setTexture2D=rt,this.setTexture2DArray=V,this.setTexture3D=tt,this.setTextureCube=Y,this.rebindTextures=Bt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=mn,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Jt}function yD(l,t){function i(a,s=Gr){let u;const f=Ae.getTransfer(s);if(a===ar)return l.UNSIGNED_BYTE;if(a===J_)return l.UNSIGNED_SHORT_4_4_4_4;if(a===$_)return l.UNSIGNED_SHORT_5_5_5_1;if(a===qM)return l.UNSIGNED_INT_5_9_9_9_REV;if(a===XM)return l.BYTE;if(a===kM)return l.SHORT;if(a===Lu)return l.UNSIGNED_SHORT;if(a===Q_)return l.INT;if(a===Xs)return l.UNSIGNED_INT;if(a===Qa)return l.FLOAT;if(a===Pu)return l.HALF_FLOAT;if(a===YM)return l.ALPHA;if(a===WM)return l.RGB;if(a===aa)return l.RGBA;if(a===ZM)return l.LUMINANCE;if(a===jM)return l.LUMINANCE_ALPHA;if(a===tl)return l.DEPTH_COMPONENT;if(a===fl)return l.DEPTH_STENCIL;if(a===KM)return l.RED;if(a===tg)return l.RED_INTEGER;if(a===QM)return l.RG;if(a===eg)return l.RG_INTEGER;if(a===ng)return l.RGBA_INTEGER;if(a===Xf||a===kf||a===qf||a===Yf)if(f===Be)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(a===Xf)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===kf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===qf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Yf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(a===Xf)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===kf)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===qf)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Yf)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===n_||a===i_||a===a_||a===r_)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(a===n_)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===i_)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===a_)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===r_)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===s_||a===o_||a===l_)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(a===s_||a===o_)return f===Be?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(a===l_)return f===Be?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===u_||a===c_||a===f_||a===h_||a===d_||a===p_||a===m_||a===__||a===g_||a===v_||a===S_||a===y_||a===x_||a===M_)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(a===u_)return f===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===c_)return f===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===f_)return f===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===h_)return f===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===d_)return f===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===p_)return f===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===m_)return f===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===__)return f===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===g_)return f===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===v_)return f===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===S_)return f===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===y_)return f===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===x_)return f===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===M_)return f===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Wf||a===E_||a===T_)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(a===Wf)return f===Be?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===E_)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===T_)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===JM||a===b_||a===A_||a===R_)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(a===Wf)return u.COMPRESSED_RED_RGTC1_EXT;if(a===b_)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===A_)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===R_)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===cl?l.UNSIGNED_INT_24_8:l[a]!==void 0?l[a]:null}return{convert:i}}class xD extends qi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Of extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const MD={type:"move"};class wm{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Of,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Of,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Of,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const a of t.hand.values())this._getHandJoint(i,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,a){let s=null,u=null,f=null;const h=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){f=!0;for(const E of t.hand.values()){const y=i.getJointPose(E,a),S=this._getHandJoint(m,E);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],v=_.position.distanceTo(g.position),M=.02,T=.005;m.inputState.pinching&&v>M+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&v<=M-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(u=i.getPose(t.gripSpace,a),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(s=i.getPose(t.targetRaySpace,a),s===null&&u!==null&&(s=u),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(MD)))}return h!==null&&(h.visible=s!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=f!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const a=new Of;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[i.jointName]=a,t.add(a)}return t.joints[i.jointName]}}const ED=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TD=`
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

}`;class bD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,a){if(this.texture===null){const s=new fi,u=t.properties.get(s);u.__webglTexture=i.texture,(i.depthNear!=a.depthNear||i.depthFar!=a.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,a=new sr({vertexShader:ED,fragmentShader:TD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new $a(new dh(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class AD extends pl{constructor(t,i){super();const a=this;let s=null,u=1,f=null,h="local-floor",p=1,m=null,_=null,g=null,v=null,M=null,T=null;const E=new bD,y=i.getContextAttributes();let S=null,U=null;const N=[],R=[],F=new He;let I=null;const O=new qi;O.viewport=new on;const z=new qi;z.viewport=new on;const A=[O,z],C=new xD;let H=null,at=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let k=N[L];return k===void 0&&(k=new wm,N[L]=k),k.getTargetRaySpace()},this.getControllerGrip=function(L){let k=N[L];return k===void 0&&(k=new wm,N[L]=k),k.getGripSpace()},this.getHand=function(L){let k=N[L];return k===void 0&&(k=new wm,N[L]=k),k.getHandSpace()};function j(L){const k=R.indexOf(L.inputSource);if(k===-1)return;const mt=N[k];mt!==void 0&&(mt.update(L.inputSource,L.frame,m||f),mt.dispatchEvent({type:L.type,data:L.inputSource}))}function ut(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",ut),s.removeEventListener("inputsourceschange",rt);for(let L=0;L<N.length;L++){const k=R[L];k!==null&&(R[L]=null,N[L].disconnect(k))}H=null,at=null,E.reset(),t.setRenderTarget(S),M=null,v=null,g=null,s=null,U=null,de.stop(),a.isPresenting=!1,t.setPixelRatio(I),t.setSize(F.width,F.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){u=L,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){h=L,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function(L){m=L},this.getBaseLayer=function(){return v!==null?v:M},this.getBinding=function(){return g},this.getFrame=function(){return T},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",ut),s.addEventListener("inputsourceschange",rt),y.xrCompatible!==!0&&await i.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){const k={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:u};M=new XRWebGLLayer(s,i,k),s.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new ks(M.framebufferWidth,M.framebufferHeight,{format:aa,type:ar,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let k=null,mt=null,ft=null;y.depth&&(ft=y.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,k=y.stencil?fl:tl,mt=y.stencil?cl:Xs);const Tt={colorFormat:i.RGBA8,depthFormat:ft,scaleFactor:u};g=new XRWebGLBinding(s,i),v=g.createProjectionLayer(Tt),s.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),U=new ks(v.textureWidth,v.textureHeight,{format:aa,type:ar,depthTexture:new dE(v.textureWidth,v.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(p),m=null,f=await s.requestReferenceSpace(h),de.setContext(s),de.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function rt(L){for(let k=0;k<L.removed.length;k++){const mt=L.removed[k],ft=R.indexOf(mt);ft>=0&&(R[ft]=null,N[ft].disconnect(mt))}for(let k=0;k<L.added.length;k++){const mt=L.added[k];let ft=R.indexOf(mt);if(ft===-1){for(let Ct=0;Ct<N.length;Ct++)if(Ct>=R.length){R.push(mt),ft=Ct;break}else if(R[Ct]===null){R[Ct]=mt,ft=Ct;break}if(ft===-1)break}const Tt=N[ft];Tt&&Tt.connect(mt)}}const V=new ot,tt=new ot;function Y(L,k,mt){V.setFromMatrixPosition(k.matrixWorld),tt.setFromMatrixPosition(mt.matrixWorld);const ft=V.distanceTo(tt),Tt=k.projectionMatrix.elements,Ct=mt.projectionMatrix.elements,Bt=Tt[14]/(Tt[10]-1),Et=Tt[14]/(Tt[10]+1),bt=(Tt[9]+1)/Tt[5],Ce=(Tt[9]-1)/Tt[5],J=(Tt[8]-1)/Tt[0],mn=(Ct[8]+1)/Ct[0],ie=Bt*J,Jt=Bt*mn,Rt=ft/(-J+mn),ve=Rt*-J;if(k.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(ve),L.translateZ(Rt),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),Tt[10]===-1)L.projectionMatrix.copy(k.projectionMatrix),L.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{const jt=Bt+Rt,P=Et+Rt,w=ie-ve,nt=Jt+(ft-ve),_t=bt*Et/P*jt,St=Ce*Et/P*jt;L.projectionMatrix.makePerspective(w,nt,_t,St,jt,P),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function vt(L,k){k===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(k.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let k=L.near,mt=L.far;E.texture!==null&&(E.depthNear>0&&(k=E.depthNear),E.depthFar>0&&(mt=E.depthFar)),C.near=z.near=O.near=k,C.far=z.far=O.far=mt,(H!==C.near||at!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),H=C.near,at=C.far),O.layers.mask=L.layers.mask|2,z.layers.mask=L.layers.mask|4,C.layers.mask=O.layers.mask|z.layers.mask;const ft=L.parent,Tt=C.cameras;vt(C,ft);for(let Ct=0;Ct<Tt.length;Ct++)vt(Tt[Ct],ft);Tt.length===2?Y(C,O,z):C.projectionMatrix.copy(O.projectionMatrix),yt(L,C,ft)};function yt(L,k,mt){mt===null?L.matrix.copy(k.matrixWorld):(L.matrix.copy(mt.matrixWorld),L.matrix.invert(),L.matrix.multiply(k.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(k.projectionMatrix),L.projectionMatrixInverse.copy(k.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=C_*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(v===null&&M===null))return p},this.setFoveation=function(L){p=L,v!==null&&(v.fixedFoveation=L),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=L)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(C)};let It=null;function Kt(L,k){if(_=k.getViewerPose(m||f),T=k,_!==null){const mt=_.views;M!==null&&(t.setRenderTargetFramebuffer(U,M.framebuffer),t.setRenderTarget(U));let ft=!1;mt.length!==C.cameras.length&&(C.cameras.length=0,ft=!0);for(let Ct=0;Ct<mt.length;Ct++){const Bt=mt[Ct];let Et=null;if(M!==null)Et=M.getViewport(Bt);else{const Ce=g.getViewSubImage(v,Bt);Et=Ce.viewport,Ct===0&&(t.setRenderTargetTextures(U,Ce.colorTexture,v.ignoreDepthValues?void 0:Ce.depthStencilTexture),t.setRenderTarget(U))}let bt=A[Ct];bt===void 0&&(bt=new qi,bt.layers.enable(Ct),bt.viewport=new on,A[Ct]=bt),bt.matrix.fromArray(Bt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Bt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Et.x,Et.y,Et.width,Et.height),Ct===0&&(C.matrix.copy(bt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ft===!0&&C.cameras.push(bt)}const Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){const Ct=g.getDepthInformation(mt[0]);Ct&&Ct.isValid&&Ct.texture&&E.init(t,Ct,s.renderState)}}for(let mt=0;mt<N.length;mt++){const ft=R[mt],Tt=N[mt];ft!==null&&Tt!==void 0&&Tt.update(ft,k,m||f)}It&&It(L,k),k.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:k}),T=null}const de=new hE;de.setAnimationLoop(Kt),this.setAnimationLoop=function(L){It=L},this.dispose=function(){}}}const ws=new rr,RD=new an;function CD(l,t){function i(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function a(y,S){S.color.getRGB(y.fogColor.value,lE(l)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function s(y,S,U,N,R){S.isMeshBasicMaterial||S.isMeshLambertMaterial?u(y,S):S.isMeshToonMaterial?(u(y,S),g(y,S)):S.isMeshPhongMaterial?(u(y,S),_(y,S)):S.isMeshStandardMaterial?(u(y,S),v(y,S),S.isMeshPhysicalMaterial&&M(y,S,R)):S.isMeshMatcapMaterial?(u(y,S),T(y,S)):S.isMeshDepthMaterial?u(y,S):S.isMeshDistanceMaterial?(u(y,S),E(y,S)):S.isMeshNormalMaterial?u(y,S):S.isLineBasicMaterial?(f(y,S),S.isLineDashedMaterial&&h(y,S)):S.isPointsMaterial?p(y,S,U,N):S.isSpriteMaterial?m(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function u(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,i(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===ci&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,i(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===ci&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,i(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,i(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const U=t.get(S),N=U.envMap,R=U.envMapRotation;N&&(y.envMap.value=N,ws.copy(R),ws.x*=-1,ws.y*=-1,ws.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),y.envMapRotation.value.setFromMatrix4(RD.makeRotationFromEuler(ws)),y.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,y.aoMapTransform))}function f(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform))}function h(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function p(y,S,U,N){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*U,y.scale.value=N*.5,S.map&&(y.map.value=S.map,i(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function m(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function _(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function g(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function v(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,U){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ci&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=U.texture,y.transmissionSamplerSize.value.set(U.width,U.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,S){S.matcap&&(y.matcap.value=S.matcap)}function E(y,S){const U=t.get(S).light;y.referencePosition.value.setFromMatrixPosition(U.matrixWorld),y.nearDistance.value=U.shadow.camera.near,y.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:s}}function wD(l,t,i,a){let s={},u={},f=[];const h=l.getParameter(l.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,N){const R=N.program;a.uniformBlockBinding(U,R)}function m(U,N){let R=s[U.id];R===void 0&&(T(U),R=_(U),s[U.id]=R,U.addEventListener("dispose",y));const F=N.program;a.updateUBOMapping(U,F);const I=t.render.frame;u[U.id]!==I&&(v(U),u[U.id]=I)}function _(U){const N=g();U.__bindingPointIndex=N;const R=l.createBuffer(),F=U.__size,I=U.usage;return l.bindBuffer(l.UNIFORM_BUFFER,R),l.bufferData(l.UNIFORM_BUFFER,F,I),l.bindBuffer(l.UNIFORM_BUFFER,null),l.bindBufferBase(l.UNIFORM_BUFFER,N,R),R}function g(){for(let U=0;U<h;U++)if(f.indexOf(U)===-1)return f.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(U){const N=s[U.id],R=U.uniforms,F=U.__cache;l.bindBuffer(l.UNIFORM_BUFFER,N);for(let I=0,O=R.length;I<O;I++){const z=Array.isArray(R[I])?R[I]:[R[I]];for(let A=0,C=z.length;A<C;A++){const H=z[A];if(M(H,I,A,F)===!0){const at=H.__offset,j=Array.isArray(H.value)?H.value:[H.value];let ut=0;for(let rt=0;rt<j.length;rt++){const V=j[rt],tt=E(V);typeof V=="number"||typeof V=="boolean"?(H.__data[0]=V,l.bufferSubData(l.UNIFORM_BUFFER,at+ut,H.__data)):V.isMatrix3?(H.__data[0]=V.elements[0],H.__data[1]=V.elements[1],H.__data[2]=V.elements[2],H.__data[3]=0,H.__data[4]=V.elements[3],H.__data[5]=V.elements[4],H.__data[6]=V.elements[5],H.__data[7]=0,H.__data[8]=V.elements[6],H.__data[9]=V.elements[7],H.__data[10]=V.elements[8],H.__data[11]=0):(V.toArray(H.__data,ut),ut+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}l.bufferSubData(l.UNIFORM_BUFFER,at,H.__data)}}}l.bindBuffer(l.UNIFORM_BUFFER,null)}function M(U,N,R,F){const I=U.value,O=N+"_"+R;if(F[O]===void 0)return typeof I=="number"||typeof I=="boolean"?F[O]=I:F[O]=I.clone(),!0;{const z=F[O];if(typeof I=="number"||typeof I=="boolean"){if(z!==I)return F[O]=I,!0}else if(z.equals(I)===!1)return z.copy(I),!0}return!1}function T(U){const N=U.uniforms;let R=0;const F=16;for(let O=0,z=N.length;O<z;O++){const A=Array.isArray(N[O])?N[O]:[N[O]];for(let C=0,H=A.length;C<H;C++){const at=A[C],j=Array.isArray(at.value)?at.value:[at.value];for(let ut=0,rt=j.length;ut<rt;ut++){const V=j[ut],tt=E(V),Y=R%F,vt=Y%tt.boundary,yt=Y+vt;R+=vt,yt!==0&&F-yt<tt.storage&&(R+=F-yt),at.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),at.__offset=R,R+=tt.storage}}}const I=R%F;return I>0&&(R+=F-I),U.__size=R,U.__cache={},this}function E(U){const N={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(N.boundary=4,N.storage=4):U.isVector2?(N.boundary=8,N.storage=8):U.isVector3||U.isColor?(N.boundary=16,N.storage=12):U.isVector4?(N.boundary=16,N.storage=16):U.isMatrix3?(N.boundary=48,N.storage=48):U.isMatrix4?(N.boundary=64,N.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),N}function y(U){const N=U.target;N.removeEventListener("dispose",y);const R=f.indexOf(N.__bindingPointIndex);f.splice(R,1),l.deleteBuffer(s[N.id]),delete s[N.id],delete u[N.id]}function S(){for(const U in s)l.deleteBuffer(s[U]);f=[],s={},u={}}return{bind:p,update:m,dispose:S}}class DD{constructor(t={}){const{canvas:i=gR(),context:a=null,depth:s=!0,stencil:u=!1,alpha:f=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=t;this.isWebGLRenderer=!0;let M;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=a.getContextAttributes().alpha}else M=f;const T=new Uint32Array(4),E=new Int32Array(4);let y=null,S=null;const U=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ki,this.toneMapping=Zr,this.toneMappingExposure=1;const R=this;let F=!1,I=0,O=0,z=null,A=-1,C=null;const H=new on,at=new on;let j=null;const ut=new Ue(0);let rt=0,V=i.width,tt=i.height,Y=1,vt=null,yt=null;const It=new on(0,0,V,tt),Kt=new on(0,0,V,tt);let de=!1;const L=new fE;let k=!1,mt=!1;const ft=new an,Tt=new an,Ct=new ot,Bt=new on,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function Ce(){return z===null?Y:1}let J=a;function mn(D,K){return i.getContext(D,K)}try{const D={alpha:!0,depth:s,stencil:u,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${K_}`),i.addEventListener("webglcontextlost",gt,!1),i.addEventListener("webglcontextrestored",Nt,!1),i.addEventListener("webglcontextcreationerror",zt,!1),J===null){const K="webgl2";if(J=mn(K,D),J===null)throw mn(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ie,Jt,Rt,ve,jt,P,w,nt,_t,St,pt,Yt,Dt,Ot,me,xt,Gt,$t,ee,Ht,pe,se,ze,X;function Ut(){ie=new Pw(J),ie.init(),se=new yD(J,ie),Jt=new Cw(J,ie,t,se),Rt=new gD(J,ie),Jt.reverseDepthBuffer&&v&&Rt.buffers.depth.setReversed(!0),ve=new Bw(J),jt=new nD,P=new SD(J,ie,Rt,jt,Jt,se,ve),w=new Dw(R),nt=new Ow(R),_t=new kR(J),ze=new Aw(J,_t),St=new zw(J,_t,ve,ze),pt=new Hw(J,St,_t,ve),ee=new Fw(J,Jt,P),xt=new ww(jt),Yt=new eD(R,w,nt,ie,Jt,ze,xt),Dt=new CD(R,jt),Ot=new aD,me=new cD(ie),$t=new bw(R,w,nt,Rt,pt,M,p),Gt=new mD(R,pt,Jt),X=new wD(J,ve,Jt,Rt),Ht=new Rw(J,ie,ve),pe=new Iw(J,ie,ve),ve.programs=Yt.programs,R.capabilities=Jt,R.extensions=ie,R.properties=jt,R.renderLists=Ot,R.shadowMap=Gt,R.state=Rt,R.info=ve}Ut();const ct=new AD(R,J);this.xr=ct,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const D=ie.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=ie.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(D){D!==void 0&&(Y=D,this.setSize(V,tt,!1))},this.getSize=function(D){return D.set(V,tt)},this.setSize=function(D,K,st=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=D,tt=K,i.width=Math.floor(D*Y),i.height=Math.floor(K*Y),st===!0&&(i.style.width=D+"px",i.style.height=K+"px"),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(V*Y,tt*Y).floor()},this.setDrawingBufferSize=function(D,K,st){V=D,tt=K,Y=st,i.width=Math.floor(D*st),i.height=Math.floor(K*st),this.setViewport(0,0,D,K)},this.getCurrentViewport=function(D){return D.copy(H)},this.getViewport=function(D){return D.copy(It)},this.setViewport=function(D,K,st,lt){D.isVector4?It.set(D.x,D.y,D.z,D.w):It.set(D,K,st,lt),Rt.viewport(H.copy(It).multiplyScalar(Y).round())},this.getScissor=function(D){return D.copy(Kt)},this.setScissor=function(D,K,st,lt){D.isVector4?Kt.set(D.x,D.y,D.z,D.w):Kt.set(D,K,st,lt),Rt.scissor(at.copy(Kt).multiplyScalar(Y).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(D){Rt.setScissorTest(de=D)},this.setOpaqueSort=function(D){vt=D},this.setTransparentSort=function(D){yt=D},this.getClearColor=function(D){return D.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(D=!0,K=!0,st=!0){let lt=0;if(D){let Q=!1;if(z!==null){const Mt=z.texture.format;Q=Mt===ng||Mt===eg||Mt===tg}if(Q){const Mt=z.texture.type,Lt=Mt===ar||Mt===Xs||Mt===Lu||Mt===cl||Mt===J_||Mt===$_,kt=$t.getClearColor(),qt=$t.getClearAlpha(),Qt=kt.r,Wt=kt.g,Pt=kt.b;Lt?(T[0]=Qt,T[1]=Wt,T[2]=Pt,T[3]=qt,J.clearBufferuiv(J.COLOR,0,T)):(E[0]=Qt,E[1]=Wt,E[2]=Pt,E[3]=qt,J.clearBufferiv(J.COLOR,0,E))}else lt|=J.COLOR_BUFFER_BIT}K&&(lt|=J.DEPTH_BUFFER_BIT),st&&(lt|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",gt,!1),i.removeEventListener("webglcontextrestored",Nt,!1),i.removeEventListener("webglcontextcreationerror",zt,!1),Ot.dispose(),me.dispose(),jt.dispose(),w.dispose(),nt.dispose(),pt.dispose(),ze.dispose(),X.dispose(),Yt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Pn),ct.removeEventListener("sessionend",Gu),ba.stop()};function gt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const D=ve.autoReset,K=Gt.enabled,st=Gt.autoUpdate,lt=Gt.needsUpdate,Q=Gt.type;Ut(),ve.autoReset=D,Gt.enabled=K,Gt.autoUpdate=st,Gt.needsUpdate=lt,Gt.type=Q}function zt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ae(D){const K=D.target;K.removeEventListener("dispose",ae),We(K)}function We(D){xn(D),jt.remove(D)}function xn(D){const K=jt.get(D).programs;K!==void 0&&(K.forEach(function(st){Yt.releaseProgram(st)}),D.isShaderMaterial&&Yt.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,st,lt,Q,Mt){K===null&&(K=Et);const Lt=Q.isMesh&&Q.matrixWorld.determinant()<0,kt=mh(D,K,st,lt,Q);Rt.setMaterial(lt,Lt);let qt=st.index,Qt=1;if(lt.wireframe===!0){if(qt=St.getWireframeAttribute(st),qt===void 0)return;Qt=2}const Wt=st.drawRange,Pt=st.attributes.position;let fe=Wt.start*Qt,Ne=(Wt.start+Wt.count)*Qt;Mt!==null&&(fe=Math.max(fe,Mt.start*Qt),Ne=Math.min(Ne,(Mt.start+Mt.count)*Qt)),qt!==null?(fe=Math.max(fe,0),Ne=Math.min(Ne,qt.count)):Pt!=null&&(fe=Math.max(fe,0),Ne=Math.min(Ne,Pt.count));const Ge=Ne-fe;if(Ge<0||Ge===1/0)return;ze.setup(Q,lt,kt,st,qt);let zn,be=Ht;if(qt!==null&&(zn=_t.get(qt),be=pe,be.setIndex(zn)),Q.isMesh)lt.wireframe===!0?(Rt.setLineWidth(lt.wireframeLinewidth*Ce()),be.setMode(J.LINES)):be.setMode(J.TRIANGLES);else if(Q.isLine){let Xt=lt.linewidth;Xt===void 0&&(Xt=1),Rt.setLineWidth(Xt*Ce()),Q.isLineSegments?be.setMode(J.LINES):Q.isLineLoop?be.setMode(J.LINE_LOOP):be.setMode(J.LINE_STRIP)}else Q.isPoints?be.setMode(J.POINTS):Q.isSprite&&be.setMode(J.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)be.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))be.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Xt=Q._multiDrawStarts,Qn=Q._multiDrawCounts,Me=Q._multiDrawCount,_n=qt?_t.get(qt).bytesPerElement:1,di=jt.get(lt).currentProgram.getUniforms();for(let gn=0;gn<Me;gn++)di.setValue(J,"_gl_DrawID",gn),be.render(Xt[gn]/_n,Qn[gn])}else if(Q.isInstancedMesh)be.renderInstances(fe,Ge,Q.count);else if(st.isInstancedBufferGeometry){const Xt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Qn=Math.min(st.instanceCount,Xt);be.renderInstances(fe,Ge,Qn)}else be.render(fe,Ge)};function xe(D,K,st){D.transparent===!0&&D.side===Ka&&D.forceSinglePass===!1?(D.side=ci,D.needsUpdate=!0,Ra(D,K,st),D.side=Jr,D.needsUpdate=!0,Ra(D,K,st),D.side=Ka):Ra(D,K,st)}this.compile=function(D,K,st=null){st===null&&(st=D),S=me.get(st),S.init(K),N.push(S),st.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),D!==st&&D.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights();const lt=new Set;return D.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Mt=Q.material;if(Mt)if(Array.isArray(Mt))for(let Lt=0;Lt<Mt.length;Lt++){const kt=Mt[Lt];xe(kt,st,Q),lt.add(kt)}else xe(Mt,st,Q),lt.add(Mt)}),N.pop(),S=null,lt},this.compileAsync=function(D,K,st=null){const lt=this.compile(D,K,st);return new Promise(Q=>{function Mt(){if(lt.forEach(function(Lt){jt.get(Lt).currentProgram.isReady()&&lt.delete(Lt)}),lt.size===0){Q(D);return}setTimeout(Mt,10)}ie.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Ye=null;function Mn(D){Ye&&Ye(D)}function Pn(){ba.stop()}function Gu(){ba.start()}const ba=new hE;ba.setAnimationLoop(Mn),typeof self<"u"&&ba.setContext(self),this.setAnimationLoop=function(D){Ye=D,ct.setAnimationLoop(D),D===null?ba.stop():ba.start()},ct.addEventListener("sessionstart",Pn),ct.addEventListener("sessionend",Gu),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(K),K=ct.getCamera()),D.isScene===!0&&D.onBeforeRender(R,D,K,z),S=me.get(D,N.length),S.init(K),N.push(S),Tt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),L.setFromProjectionMatrix(Tt),mt=this.localClippingEnabled,k=xt.init(this.clippingPlanes,mt),y=Ot.get(D,U.length),y.init(),U.push(y),ct.enabled===!0&&ct.isPresenting===!0){const Mt=R.xr.getDepthSensingMesh();Mt!==null&&gl(Mt,K,-1/0,R.sortObjects)}gl(D,K,0,R.sortObjects),y.finish(),R.sortObjects===!0&&y.sort(vt,yt),bt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,bt&&$t.addToRenderList(y,D),this.info.render.frame++,k===!0&&xt.beginShadows();const st=S.state.shadowsArray;Gt.render(st,D,K),k===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=y.opaque,Q=y.transmissive;if(S.setupLights(),K.isArrayCamera){const Mt=K.cameras;if(Q.length>0)for(let Lt=0,kt=Mt.length;Lt<kt;Lt++){const qt=Mt[Lt];es(lt,Q,D,qt)}bt&&$t.render(D);for(let Lt=0,kt=Mt.length;Lt<kt;Lt++){const qt=Mt[Lt];ts(y,D,qt,qt.viewport)}}else Q.length>0&&es(lt,Q,D,K),bt&&$t.render(D),ts(y,D,K);z!==null&&(P.updateMultisampleRenderTarget(z),P.updateRenderTargetMipmap(z)),D.isScene===!0&&D.onAfterRender(R,D,K),ze.resetDefaultState(),A=-1,C=null,N.pop(),N.length>0?(S=N[N.length-1],k===!0&&xt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,U.pop(),U.length>0?y=U[U.length-1]:y=null};function gl(D,K,st,lt){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)st=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLight)S.pushLight(D),D.castShadow&&S.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||L.intersectsSprite(D)){lt&&Bt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Tt);const Lt=pt.update(D),kt=D.material;kt.visible&&y.push(D,Lt,kt,st,Bt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||L.intersectsObject(D))){const Lt=pt.update(D),kt=D.material;if(lt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Bt.copy(D.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Bt.copy(Lt.boundingSphere.center)),Bt.applyMatrix4(D.matrixWorld).applyMatrix4(Tt)),Array.isArray(kt)){const qt=Lt.groups;for(let Qt=0,Wt=qt.length;Qt<Wt;Qt++){const Pt=qt[Qt],fe=kt[Pt.materialIndex];fe&&fe.visible&&y.push(D,Lt,fe,st,Bt.z,Pt)}}else kt.visible&&y.push(D,Lt,kt,st,Bt.z,null)}}const Mt=D.children;for(let Lt=0,kt=Mt.length;Lt<kt;Lt++)gl(Mt[Lt],K,st,lt)}function ts(D,K,st,lt){const Q=D.opaque,Mt=D.transmissive,Lt=D.transparent;S.setupLightsView(st),k===!0&&xt.setGlobalState(R.clippingPlanes,st),lt&&Rt.viewport(H.copy(lt)),Q.length>0&&Aa(Q,K,st),Mt.length>0&&Aa(Mt,K,st),Lt.length>0&&Aa(Lt,K,st),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function es(D,K,st,lt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[lt.id]===void 0&&(S.state.transmissionRenderTarget[lt.id]=new ks(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?Pu:ar,minFilter:Bs,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));const Mt=S.state.transmissionRenderTarget[lt.id],Lt=lt.viewport||H;Mt.setSize(Lt.z,Lt.w);const kt=R.getRenderTarget();R.setRenderTarget(Mt),R.getClearColor(ut),rt=R.getClearAlpha(),rt<1&&R.setClearColor(16777215,.5),R.clear(),bt&&$t.render(st);const qt=R.toneMapping;R.toneMapping=Zr;const Qt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),S.setupLightsView(lt),k===!0&&xt.setGlobalState(R.clippingPlanes,lt),Aa(D,st,lt),P.updateMultisampleRenderTarget(Mt),P.updateRenderTargetMipmap(Mt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Pt=0,fe=K.length;Pt<fe;Pt++){const Ne=K[Pt],Ge=Ne.object,zn=Ne.geometry,be=Ne.material,Xt=Ne.group;if(be.side===Ka&&Ge.layers.test(lt.layers)){const Qn=be.side;be.side=ci,be.needsUpdate=!0,oa(Ge,st,lt,zn,be,Xt),be.side=Qn,be.needsUpdate=!0,Wt=!0}}Wt===!0&&(P.updateMultisampleRenderTarget(Mt),P.updateRenderTargetMipmap(Mt))}R.setRenderTarget(kt),R.setClearColor(ut,rt),Qt!==void 0&&(lt.viewport=Qt),R.toneMapping=qt}function Aa(D,K,st){const lt=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,Mt=D.length;Q<Mt;Q++){const Lt=D[Q],kt=Lt.object,qt=Lt.geometry,Qt=lt===null?Lt.material:lt,Wt=Lt.group;kt.layers.test(st.layers)&&oa(kt,K,st,qt,Qt,Wt)}}function oa(D,K,st,lt,Q,Mt){D.onBeforeRender(R,K,st,lt,Q,Mt),D.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Q.onBeforeRender(R,K,st,lt,D,Mt),Q.transparent===!0&&Q.side===Ka&&Q.forceSinglePass===!1?(Q.side=ci,Q.needsUpdate=!0,R.renderBufferDirect(st,K,lt,Q,D,Mt),Q.side=Jr,Q.needsUpdate=!0,R.renderBufferDirect(st,K,lt,Q,D,Mt),Q.side=Ka):R.renderBufferDirect(st,K,lt,Q,D,Mt),D.onAfterRender(R,K,st,lt,Q,Mt)}function Ra(D,K,st){K.isScene!==!0&&(K=Et);const lt=jt.get(D),Q=S.state.lights,Mt=S.state.shadowsArray,Lt=Q.state.version,kt=Yt.getParameters(D,Q.state,Mt,K,st),qt=Yt.getProgramCacheKey(kt);let Qt=lt.programs;lt.environment=D.isMeshStandardMaterial?K.environment:null,lt.fog=K.fog,lt.envMap=(D.isMeshStandardMaterial?nt:w).get(D.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&D.envMap===null?K.environmentRotation:D.envMapRotation,Qt===void 0&&(D.addEventListener("dispose",ae),Qt=new Map,lt.programs=Qt);let Wt=Qt.get(qt);if(Wt!==void 0){if(lt.currentProgram===Wt&&lt.lightsStateVersion===Lt)return vl(D,kt),Wt}else kt.uniforms=Yt.getUniforms(D),D.onBeforeCompile(kt,R),Wt=Yt.acquireProgram(kt,qt),Qt.set(qt,Wt),lt.uniforms=kt.uniforms;const Pt=lt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Pt.clippingPlanes=xt.uniform),vl(D,kt),lt.needsLights=Sl(D),lt.lightsStateVersion=Lt,lt.needsLights&&(Pt.ambientLightColor.value=Q.state.ambient,Pt.lightProbe.value=Q.state.probe,Pt.directionalLights.value=Q.state.directional,Pt.directionalLightShadows.value=Q.state.directionalShadow,Pt.spotLights.value=Q.state.spot,Pt.spotLightShadows.value=Q.state.spotShadow,Pt.rectAreaLights.value=Q.state.rectArea,Pt.ltc_1.value=Q.state.rectAreaLTC1,Pt.ltc_2.value=Q.state.rectAreaLTC2,Pt.pointLights.value=Q.state.point,Pt.pointLightShadows.value=Q.state.pointShadow,Pt.hemisphereLights.value=Q.state.hemi,Pt.directionalShadowMap.value=Q.state.directionalShadowMap,Pt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Pt.spotShadowMap.value=Q.state.spotShadowMap,Pt.spotLightMatrix.value=Q.state.spotLightMatrix,Pt.spotLightMap.value=Q.state.spotLightMap,Pt.pointShadowMap.value=Q.state.pointShadowMap,Pt.pointShadowMatrix.value=Q.state.pointShadowMatrix),lt.currentProgram=Wt,lt.uniformsList=null,Wt}function or(D){if(D.uniformsList===null){const K=D.currentProgram.getUniforms();D.uniformsList=Zf.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function vl(D,K){const st=jt.get(D);st.outputColorSpace=K.outputColorSpace,st.batching=K.batching,st.batchingColor=K.batchingColor,st.instancing=K.instancing,st.instancingColor=K.instancingColor,st.instancingMorph=K.instancingMorph,st.skinning=K.skinning,st.morphTargets=K.morphTargets,st.morphNormals=K.morphNormals,st.morphColors=K.morphColors,st.morphTargetsCount=K.morphTargetsCount,st.numClippingPlanes=K.numClippingPlanes,st.numIntersection=K.numClipIntersection,st.vertexAlphas=K.vertexAlphas,st.vertexTangents=K.vertexTangents,st.toneMapping=K.toneMapping}function mh(D,K,st,lt,Q){K.isScene!==!0&&(K=Et),P.resetTextureUnits();const Mt=K.fog,Lt=lt.isMeshStandardMaterial?K.environment:null,kt=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:dl,qt=(lt.isMeshStandardMaterial?nt:w).get(lt.envMap||Lt),Qt=lt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Wt=!!st.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Pt=!!st.morphAttributes.position,fe=!!st.morphAttributes.normal,Ne=!!st.morphAttributes.color;let Ge=Zr;lt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ge=R.toneMapping);const zn=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,be=zn!==void 0?zn.length:0,Xt=jt.get(lt),Qn=S.state.lights;if(k===!0&&(mt===!0||D!==C)){const Xn=D===C&&lt.id===A;xt.setState(lt,D,Xn)}let Me=!1;lt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Qn.state.version||Xt.outputColorSpace!==kt||Q.isBatchedMesh&&Xt.batching===!1||!Q.isBatchedMesh&&Xt.batching===!0||Q.isBatchedMesh&&Xt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Xt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Xt.instancing===!1||!Q.isInstancedMesh&&Xt.instancing===!0||Q.isSkinnedMesh&&Xt.skinning===!1||!Q.isSkinnedMesh&&Xt.skinning===!0||Q.isInstancedMesh&&Xt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xt.instancingMorph===!1&&Q.morphTexture!==null||Xt.envMap!==qt||lt.fog===!0&&Xt.fog!==Mt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==xt.numPlanes||Xt.numIntersection!==xt.numIntersection)||Xt.vertexAlphas!==Qt||Xt.vertexTangents!==Wt||Xt.morphTargets!==Pt||Xt.morphNormals!==fe||Xt.morphColors!==Ne||Xt.toneMapping!==Ge||Xt.morphTargetsCount!==be)&&(Me=!0):(Me=!0,Xt.__version=lt.version);let _n=Xt.currentProgram;Me===!0&&(_n=Ra(lt,K,Q));let di=!1,gn=!1,Ni=!1;const re=_n.getUniforms(),pi=Xt.uniforms;if(Rt.useProgram(_n.program)&&(di=!0,gn=!0,Ni=!0),lt.id!==A&&(A=lt.id,gn=!0),di||C!==D){Rt.buffers.depth.getReversed()?(ft.copy(D.projectionMatrix),SR(ft),yR(ft),re.setValue(J,"projectionMatrix",ft)):re.setValue(J,"projectionMatrix",D.projectionMatrix),re.setValue(J,"viewMatrix",D.matrixWorldInverse);const In=re.map.cameraPosition;In!==void 0&&In.setValue(J,Ct.setFromMatrixPosition(D.matrixWorld)),Jt.logarithmicDepthBuffer&&re.setValue(J,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&re.setValue(J,"isOrthographic",D.isOrthographicCamera===!0),C!==D&&(C=D,gn=!0,Ni=!0)}if(Q.isSkinnedMesh){re.setOptional(J,Q,"bindMatrix"),re.setOptional(J,Q,"bindMatrixInverse");const Xn=Q.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),re.setValue(J,"boneTexture",Xn.boneTexture,P))}Q.isBatchedMesh&&(re.setOptional(J,Q,"batchingTexture"),re.setValue(J,"batchingTexture",Q._matricesTexture,P),re.setOptional(J,Q,"batchingIdTexture"),re.setValue(J,"batchingIdTexture",Q._indirectTexture,P),re.setOptional(J,Q,"batchingColorTexture"),Q._colorsTexture!==null&&re.setValue(J,"batchingColorTexture",Q._colorsTexture,P));const lr=st.morphAttributes;if((lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0)&&ee.update(Q,st,_n),(gn||Xt.receiveShadow!==Q.receiveShadow)&&(Xt.receiveShadow=Q.receiveShadow,re.setValue(J,"receiveShadow",Q.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(pi.envMap.value=qt,pi.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&K.environment!==null&&(pi.envMapIntensity.value=K.environmentIntensity),gn&&(re.setValue(J,"toneMappingExposure",R.toneMappingExposure),Xt.needsLights&&Vu(pi,Ni),Mt&&lt.fog===!0&&Dt.refreshFogUniforms(pi,Mt),Dt.refreshMaterialUniforms(pi,lt,Y,tt,S.state.transmissionRenderTarget[D.id]),Zf.upload(J,or(Xt),pi,P)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Zf.upload(J,or(Xt),pi,P),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&re.setValue(J,"center",Q.center),re.setValue(J,"modelViewMatrix",Q.modelViewMatrix),re.setValue(J,"normalMatrix",Q.normalMatrix),re.setValue(J,"modelMatrix",Q.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const Xn=lt.uniformsGroups;for(let In=0,kn=Xn.length;In<kn;In++){const Xu=Xn[In];X.update(Xu,_n),X.bind(Xu,_n)}}return _n}function Vu(D,K){D.ambientLightColor.needsUpdate=K,D.lightProbe.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function Sl(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(D,K,st){jt.get(D.texture).__webglTexture=K,jt.get(D.depthTexture).__webglTexture=st;const lt=jt.get(D);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=st===void 0,lt.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,K){const st=jt.get(D);st.__webglFramebuffer=K,st.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(D,K=0,st=0){z=D,I=K,O=st;let lt=!0,Q=null,Mt=!1,Lt=!1;if(D){const qt=jt.get(D);if(qt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(J.FRAMEBUFFER,null),lt=!1;else if(qt.__webglFramebuffer===void 0)P.setupRenderTarget(D);else if(qt.__hasExternalTextures)P.rebindTextures(D,jt.get(D.texture).__webglTexture,jt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Pt=D.depthTexture;if(qt.__boundDepthTexture!==Pt){if(Pt!==null&&jt.has(Pt)&&(D.width!==Pt.image.width||D.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(D)}}const Qt=D.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Lt=!0);const Wt=jt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Wt[K])?Q=Wt[K][st]:Q=Wt[K],Mt=!0):D.samples>0&&P.useMultisampledRTT(D)===!1?Q=jt.get(D).__webglMultisampledFramebuffer:Array.isArray(Wt)?Q=Wt[st]:Q=Wt,H.copy(D.viewport),at.copy(D.scissor),j=D.scissorTest}else H.copy(It).multiplyScalar(Y).floor(),at.copy(Kt).multiplyScalar(Y).floor(),j=de;if(Rt.bindFramebuffer(J.FRAMEBUFFER,Q)&&lt&&Rt.drawBuffers(D,Q),Rt.viewport(H),Rt.scissor(at),Rt.setScissorTest(j),Mt){const qt=jt.get(D.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+K,qt.__webglTexture,st)}else if(Lt){const qt=jt.get(D.texture),Qt=K||0;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,qt.__webglTexture,st||0,Qt)}A=-1},this.readRenderTargetPixels=function(D,K,st,lt,Q,Mt,Lt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=jt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Lt!==void 0&&(kt=kt[Lt]),kt){Rt.bindFramebuffer(J.FRAMEBUFFER,kt);try{const qt=D.texture,Qt=qt.format,Wt=qt.type;if(!Jt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-lt&&st>=0&&st<=D.height-Q&&J.readPixels(K,st,lt,Q,se.convert(Qt),se.convert(Wt),Mt)}finally{const qt=z!==null?jt.get(z).__webglFramebuffer:null;Rt.bindFramebuffer(J.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(D,K,st,lt,Q,Mt,Lt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=jt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Lt!==void 0&&(kt=kt[Lt]),kt){const qt=D.texture,Qt=qt.format,Wt=qt.type;if(!Jt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=D.width-lt&&st>=0&&st<=D.height-Q){Rt.bindFramebuffer(J.FRAMEBUFFER,kt);const Pt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Pt),J.bufferData(J.PIXEL_PACK_BUFFER,Mt.byteLength,J.STREAM_READ),J.readPixels(K,st,lt,Q,se.convert(Qt),se.convert(Wt),0);const fe=z!==null?jt.get(z).__webglFramebuffer:null;Rt.bindFramebuffer(J.FRAMEBUFFER,fe);const Ne=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await vR(J,Ne,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Pt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Mt),J.deleteBuffer(Pt),J.deleteSync(Ne),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,K=null,st=0){D.isTexture!==!0&&(Su("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,D=arguments[1]);const lt=Math.pow(2,-st),Q=Math.floor(D.image.width*lt),Mt=Math.floor(D.image.height*lt),Lt=K!==null?K.x:0,kt=K!==null?K.y:0;P.setTexture2D(D,0),J.copyTexSubImage2D(J.TEXTURE_2D,st,0,0,Lt,kt,Q,Mt),Rt.unbindTexture()},this.copyTextureToTexture=function(D,K,st=null,lt=null,Q=0){D.isTexture!==!0&&(Su("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,D=arguments[1],K=arguments[2],Q=arguments[3]||0,st=null);let Mt,Lt,kt,qt,Qt,Wt,Pt,fe,Ne;const Ge=D.isCompressedTexture?D.mipmaps[Q]:D.image;st!==null?(Mt=st.max.x-st.min.x,Lt=st.max.y-st.min.y,kt=st.isBox3?st.max.z-st.min.z:1,qt=st.min.x,Qt=st.min.y,Wt=st.isBox3?st.min.z:0):(Mt=Ge.width,Lt=Ge.height,kt=Ge.depth||1,qt=0,Qt=0,Wt=0),lt!==null?(Pt=lt.x,fe=lt.y,Ne=lt.z):(Pt=0,fe=0,Ne=0);const zn=se.convert(K.format),be=se.convert(K.type);let Xt;K.isData3DTexture?(P.setTexture3D(K,0),Xt=J.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(P.setTexture2DArray(K,0),Xt=J.TEXTURE_2D_ARRAY):(P.setTexture2D(K,0),Xt=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,K.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,K.unpackAlignment);const Qn=J.getParameter(J.UNPACK_ROW_LENGTH),Me=J.getParameter(J.UNPACK_IMAGE_HEIGHT),_n=J.getParameter(J.UNPACK_SKIP_PIXELS),di=J.getParameter(J.UNPACK_SKIP_ROWS),gn=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,Ge.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ge.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,qt),J.pixelStorei(J.UNPACK_SKIP_ROWS,Qt),J.pixelStorei(J.UNPACK_SKIP_IMAGES,Wt);const Ni=D.isDataArrayTexture||D.isData3DTexture,re=K.isDataArrayTexture||K.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const pi=jt.get(D),lr=jt.get(K),Xn=jt.get(pi.__renderTarget),In=jt.get(lr.__renderTarget);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,Xn.__webglFramebuffer),Rt.bindFramebuffer(J.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let kn=0;kn<kt;kn++)Ni&&J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,jt.get(D).__webglTexture,Q,Wt+kn),D.isDepthTexture?(re&&J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,jt.get(K).__webglTexture,Q,Ne+kn),J.blitFramebuffer(qt,Qt,Mt,Lt,Pt,fe,Mt,Lt,J.DEPTH_BUFFER_BIT,J.NEAREST)):re?J.copyTexSubImage3D(Xt,Q,Pt,fe,Ne+kn,qt,Qt,Mt,Lt):J.copyTexSubImage2D(Xt,Q,Pt,fe,Ne+kn,qt,Qt,Mt,Lt);Rt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else re?D.isDataTexture||D.isData3DTexture?J.texSubImage3D(Xt,Q,Pt,fe,Ne,Mt,Lt,kt,zn,be,Ge.data):K.isCompressedArrayTexture?J.compressedTexSubImage3D(Xt,Q,Pt,fe,Ne,Mt,Lt,kt,zn,Ge.data):J.texSubImage3D(Xt,Q,Pt,fe,Ne,Mt,Lt,kt,zn,be,Ge):D.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Q,Pt,fe,Mt,Lt,zn,be,Ge.data):D.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Q,Pt,fe,Ge.width,Ge.height,zn,Ge.data):J.texSubImage2D(J.TEXTURE_2D,Q,Pt,fe,Mt,Lt,zn,be,Ge);J.pixelStorei(J.UNPACK_ROW_LENGTH,Qn),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Me),J.pixelStorei(J.UNPACK_SKIP_PIXELS,_n),J.pixelStorei(J.UNPACK_SKIP_ROWS,di),J.pixelStorei(J.UNPACK_SKIP_IMAGES,gn),Q===0&&K.generateMipmaps&&J.generateMipmap(Xt),Rt.unbindTexture()},this.copyTextureToTexture3D=function(D,K,st=null,lt=null,Q=0){return D.isTexture!==!0&&(Su("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,lt=arguments[1]||null,D=arguments[2],K=arguments[3],Q=arguments[4]||0),Su('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,K,st,lt,Q)},this.initRenderTarget=function(D){jt.get(D).__webglFramebuffer===void 0&&P.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?P.setTextureCube(D,0):D.isData3DTexture?P.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?P.setTexture2DArray(D,0):P.setTexture2D(D,0),Rt.unbindTexture()},this.resetState=function(){I=0,O=0,z=null,Rt.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ja}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=Ae._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ae._getUnpackColorSpace()}}class UD extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rr,this.environmentIntensity=1,this.environmentRotation=new rr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class ND extends ml{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const sh=new ot,oh=new ot,Bx=new an,_u=new ig,Pf=new Fu,Dm=new ot,Fx=new ot;class LD extends Kn{constructor(t=new sa,i=new ND){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,a=[0];for(let s=1,u=i.count;s<u;s++)sh.fromBufferAttribute(i,s-1),oh.fromBufferAttribute(i,s),a[s]=a[s-1],a[s]+=sh.distanceTo(oh);t.setAttribute("lineDistance",new er(a,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const a=this.geometry,s=this.matrixWorld,u=t.params.Line.threshold,f=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Pf.copy(a.boundingSphere),Pf.applyMatrix4(s),Pf.radius+=u,t.ray.intersectsSphere(Pf)===!1)return;Bx.copy(s).invert(),_u.copy(t.ray).applyMatrix4(Bx);const h=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=this.isLineSegments?2:1,_=a.index,v=a.attributes.position;if(_!==null){const M=Math.max(0,f.start),T=Math.min(_.count,f.start+f.count);for(let E=M,y=T-1;E<y;E+=m){const S=_.getX(E),U=_.getX(E+1),N=zf(this,t,_u,p,S,U);N&&i.push(N)}if(this.isLineLoop){const E=_.getX(T-1),y=_.getX(M),S=zf(this,t,_u,p,E,y);S&&i.push(S)}}else{const M=Math.max(0,f.start),T=Math.min(v.count,f.start+f.count);for(let E=M,y=T-1;E<y;E+=m){const S=zf(this,t,_u,p,E,E+1);S&&i.push(S)}if(this.isLineLoop){const E=zf(this,t,_u,p,T-1,M);E&&i.push(E)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const s=i[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=s.length;u<f;u++){const h=s[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}}function zf(l,t,i,a,s,u){const f=l.geometry.attributes.position;if(sh.fromBufferAttribute(f,s),oh.fromBufferAttribute(f,u),i.distanceSqToSegment(sh,oh,Dm,Fx)>a)return;Dm.applyMatrix4(l.matrixWorld);const p=t.ray.origin.distanceTo(Dm);if(!(p<t.near||p>t.far))return{distance:p,point:Fx.clone().applyMatrix4(l.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:l}}const Hx=new ot,Gx=new ot;class OD extends LD{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,a=[];for(let s=0,u=i.count;s<u;s+=2)Hx.fromBufferAttribute(i,s),Gx.fromBufferAttribute(i,s+1),a[s]=s===0?0:a[s-1],a[s+1]=a[s]+Hx.distanceTo(Gx);t.setAttribute("lineDistance",new er(a,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class PD extends ml{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vx=new an,D_=new ig,If=new Fu,Bf=new ot;class zD extends Kn{constructor(t=new sa,i=new PD){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const a=this.geometry,s=this.matrixWorld,u=t.params.Points.threshold,f=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),If.copy(a.boundingSphere),If.applyMatrix4(s),If.radius+=u,t.ray.intersectsSphere(If)===!1)return;Vx.copy(s).invert(),D_.copy(t.ray).applyMatrix4(Vx);const h=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=a.index,g=a.attributes.position;if(m!==null){const v=Math.max(0,f.start),M=Math.min(m.count,f.start+f.count);for(let T=v,E=M;T<E;T++){const y=m.getX(T);Bf.fromBufferAttribute(g,y),Xx(Bf,y,p,s,t,i,this)}}else{const v=Math.max(0,f.start),M=Math.min(g.count,f.start+f.count);for(let T=v,E=M;T<E;T++)Bf.fromBufferAttribute(g,T),Xx(Bf,T,p,s,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const s=i[a[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=s.length;u<f;u++){const h=s[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}}function Xx(l,t,i,a,s,u,f){const h=D_.distanceSqToPoint(l);if(h<i){const p=new ot;D_.closestPointToPoint(l,p),p.applyMatrix4(a);const m=s.ray.origin.distanceTo(p);if(m<s.near||m>s.far)return;u.push({distance:m,distanceToRay:Math.sqrt(h),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:f})}}class ID{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=kx(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=kx();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}function kx(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:K_}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=K_);const BD=`
attribute vec3 aStart;   // bundle origin
attribute vec3 aTarget;  // logo point
attribute float aSeed;
attribute float aLag;    // 0 head, 1 trail tail
uniform float uP;        // 0..1 morph
uniform float uTime;
uniform float uScale;
uniform vec2 uOffset;
uniform float uSize;
varying float vSeed; varying float vP;
float ease(float t){ return 1.0 - pow(1.0-t, 3.0); }
void main(){
  vSeed = aSeed;
  float p = clamp((uP - aSeed*0.18) / 0.82, 0.0, 1.0);
  p = ease(p);
  vP = p;
  // fan: spread outward mid-flight, then curl into place
  vec3 pos = mix(aStart, aTarget, p);
  float fan = sin(p * 3.14159);
  vec2 dir = normalize(aTarget.xy + vec2(0.0001));
  pos.xy += dir * fan * (0.35 + aSeed*0.5);
  float ang = fan * (1.2 + aSeed*1.4) * (aSeed > 0.5 ? 1.0 : -1.0);
  float c = cos(ang*0.35), s = sin(ang*0.35);
  pos.xy = mat2(c,-s,s,c) * pos.xy;
  pos.x += sin(uTime*1.6 + aSeed*40.0) * 0.012 * (1.0-p);
  pos.y += cos(uTime*1.3 + aSeed*31.0) * 0.012 * (1.0-p);
  // trail tail lags behind along the path
  pos = mix(pos, aStart, aLag * 0.22 * (1.0-p));
  pos.xy = pos.xy * uScale + uOffset;
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (1.0 - aLag*0.6) * (140.0 / -mv.z);
}`,FD=`
precision mediump float;
varying float vSeed; varying float vP;
uniform float uAlpha;
void main(){
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  float a = smoothstep(0.5, 0.05, d) * uAlpha;
  if (a < 0.01) discard;
  vec3 root = vec3(0.16,0.09,0.05);      // dark espresso strand root
  vec3 bronze = vec3(0.55,0.34,0.14);
  vec3 gold = vec3(0.83,0.64,0.30);      // antique gold tip / logo
  vec3 col = mix(root, bronze, smoothstep(0.0,0.55,vP));
  col = mix(col, gold, smoothstep(0.55,1.0,vP));
  col *= 0.85 + vSeed*0.3;
  gl_FragColor = vec4(col, a);
}`;function HD(l,t){const s=document.createElement("canvas");s.width=310,s.height=290;const u=s.getContext("2d");u.drawImage(l,0,0,310,290);const f=u.getImageData(0,0,310,290).data,h=[];for(let m=0;m<290;m++)for(let _=0;_<310;_++)f[(m*310+_)*4+3]>120&&h.push([_/310-.5,-(m/290-.5)*(290/310)]);const p=new Float32Array(t*3);for(let m=0;m<t;m++){const _=h[Math.random()*h.length|0];p[m*3]=_[0]*2.1,p[m*3+1]=_[1]*2.1,p[m*3+2]=0}return p}function GD(){const l=ff.useRef(null),t=ff.useRef(null),i=ff.useRef(null);return ff.useEffect(()=>{let a,s,u=!1;const f=new Image;return f.src="pnx-gold.png",f.onload=()=>{if(u)return;const h=l.current;a=new DD({antialias:!0,alpha:!0}),a.setPixelRatio(Math.min(devicePixelRatio,2)),a.setSize(h.clientWidth,h.clientHeight),h.appendChild(a.domElement);const p=new UD,m=new qi(45,h.clientWidth/h.clientHeight,.1,100);m.position.z=5.2;const _=7e3,g=HD(f,_),v=new Float32Array(_*3),M=new Float32Array(_);for(let j=0;j<_;j++)v[j*3]=(Math.random()-.5)*.16,v[j*3+1]=-1.9+Math.random()*.5,v[j*3+2]=(Math.random()-.5)*.2,M[j]=Math.random();const T={uP:{value:0},uTime:{value:0},uScale:{value:1},uOffset:{value:new He(0,.05)},uSize:{value:h.clientWidth<500?.115:.14},uAlpha:{value:1}},E=new sr({vertexShader:BD,fragmentShader:FD,uniforms:T,transparent:!0,depthWrite:!1}),y=new sa;y.setAttribute("position",new dn(g.slice(),3)),y.setAttribute("aStart",new dn(v,3)),y.setAttribute("aTarget",new dn(g,3)),y.setAttribute("aSeed",new dn(M,1)),y.setAttribute("aLag",new dn(new Float32Array(_),1)),p.add(new zD(y,E));const S=1600,U=new Float32Array(S*2*3),N=new Float32Array(S*2*3),R=new Float32Array(S*2),F=new Float32Array(S*2);for(let j=0;j<S;j++){const ut=Math.random()*_|0;for(let rt=0;rt<2;rt++)U.set(g.subarray(ut*3,ut*3+3),(j*2+rt)*3),N.set(v.subarray(ut*3,ut*3+3),(j*2+rt)*3),R[j*2+rt]=M[ut],F[j*2+rt]=rt}const I=new sa;I.setAttribute("position",new dn(U.slice(),3)),I.setAttribute("aStart",new dn(N,3)),I.setAttribute("aTarget",new dn(U,3)),I.setAttribute("aSeed",new dn(R,1)),I.setAttribute("aLag",new dn(F,1)),p.add(new OD(I,E)),Vf.set(i.current,{xPercent:-50,yPercent:-50});const O=matchMedia("(prefers-reduced-motion: reduce)").matches,z={p:O?1:0},A=Vf.timeline({defaults:{ease:"expo.out"}});O?(T.uP.value=1,T.uAlpha.value=0,Vf.set([i.current,t.current],{opacity:1})):A.to(z,{p:1,duration:2.6,ease:"power3.inOut",onUpdate:()=>T.uP.value=z.p},.25).to(i.current,{opacity:1,duration:.7},2.55).to(T.uAlpha,{value:0,duration:.7},2.55).to({},{duration:.45}).to(i.current,{scale:.16,x:()=>-(h.clientWidth/2-52),y:()=>-(h.clientHeight/2-40),duration:.95,ease:"expo.inOut"}).to(t.current,{opacity:1,duration:.45},"-=0.35").to(i.current,{opacity:0,duration:.3},"-=0.3"),A.eventCallback("onUpdate",()=>T.uP.value=z.p),window.__tl=A,window.__setP=j=>{z.p=j,T.uP.value=j};const C=new ID,H=()=>{T.uTime.value=C.getElapsedTime(),a.render(p,m),s=requestAnimationFrame(H)};H();const at=()=>{m.aspect=h.clientWidth/h.clientHeight,m.updateProjectionMatrix(),a.setSize(h.clientWidth,h.clientHeight)};addEventListener("resize",at),l.current._cleanup=()=>{removeEventListener("resize",at),cancelAnimationFrame(s),A.kill(),a.dispose(),y.dispose(),I.dispose(),E.dispose()}},()=>{var h,p;u=!0,(p=(h=l.current)==null?void 0:h._cleanup)==null||p.call(h)}},[]),Ds.jsxs("main",{className:"hero",children:[Ds.jsx("div",{className:"stage",ref:l}),Ds.jsx("img",{className:"mark",ref:i,src:"pnx-gold.png",alt:"Paras NX gold logo"}),Ds.jsxs("div",{className:"pill",ref:t,children:[Ds.jsx("img",{src:"pnx-gold.png",alt:""}),Ds.jsx("span",{children:"PNX"})]})]})}lb.createRoot(document.getElementById("root")).render(Ds.jsx(GD,{}));
