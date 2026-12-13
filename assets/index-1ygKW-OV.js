(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(){let e=localStorage.getItem(`theme`),t=window.matchMedia(`(prefers-color-scheme: dark)`).matches;return e||(t?`dark`:`light`)}function t(e){let t=e===`dark`;document.documentElement.classList.toggle(`dark`,t),localStorage.setItem(`theme`,e)}t(e());function n(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var r={},i=[],a=()=>{},o=()=>!1,s=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),c=e=>e.startsWith(`onUpdate:`),l=Object.assign,u=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},d=Object.prototype.hasOwnProperty,f=(e,t)=>d.call(e,t),p=Array.isArray,m=e=>C(e)===`[object Map]`,h=e=>C(e)===`[object Set]`,g=e=>C(e)===`[object Date]`,_=e=>typeof e==`function`,v=e=>typeof e==`string`,y=e=>typeof e==`symbol`,b=e=>typeof e==`object`&&!!e,x=e=>(b(e)||_(e))&&_(e.then)&&_(e.catch),S=Object.prototype.toString,C=e=>S.call(e),w=e=>C(e).slice(8,-1),ee=e=>C(e)===`[object Object]`,te=e=>v(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,ne=n(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),re=e=>{let t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},ie=/-\w/g,T=re(e=>e.replace(ie,e=>e.slice(1).toUpperCase())),ae=/\B([A-Z])/g,oe=re(e=>e.replace(ae,`-$1`).toLowerCase()),se=re(e=>e.charAt(0).toUpperCase()+e.slice(1)),ce=re(e=>e?`on${se(e)}`:``),E=(e,t)=>!Object.is(e,t),le=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},ue=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},de=e=>{let t=parseFloat(e);return isNaN(t)?e:t},fe,pe=()=>fe||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function me(e){if(p(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=v(r)?ve(r):me(r);if(i)for(let e in i)t[e]=i[e]}return t}else if(v(e)||b(e))return e}var he=/;(?![^(]*\))/g,ge=/:([^]+)/,_e=/\/\*[^]*?\*\//g;function ve(e){let t={};return e.replace(_e,``).split(he).forEach(e=>{if(e){let n=e.split(ge);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function ye(e){let t=``;if(v(e))t=e;else if(p(e))for(let n=0;n<e.length;n++){let r=ye(e[n]);r&&(t+=r+` `)}else if(b(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}var be=`itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly`,xe=n(be);be+``;function Se(e){return!!e||e===``}function Ce(e,t){if(e.length!==t.length)return!1;let n=!0;for(let r=0;n&&r<e.length;r++)n=we(e[r],t[r]);return n}function we(e,t){if(e===t)return!0;let n=g(e),r=g(t);if(n||r)return n&&r?e.getTime()===t.getTime():!1;if(n=y(e),r=y(t),n||r)return e===t;if(n=p(e),r=p(t),n||r)return n&&r?Ce(e,t):!1;if(n=b(e),r=b(t),n||r){if(!n||!r||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e){let r=e.hasOwnProperty(n),i=t.hasOwnProperty(n);if(r&&!i||!r&&i||!we(e[n],t[n]))return!1}}return String(e)===String(t)}var Te=e=>!!(e&&e.__v_isRef===!0),D=e=>v(e)?e:e==null?``:p(e)||b(e)&&(e.toString===S||!_(e.toString))?Te(e)?D(e.value):JSON.stringify(e,Ee,2):String(e),Ee=(e,t)=>Te(t)?Ee(e,t.value):m(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[De(t,r)+` =>`]=n,e),{})}:h(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>De(e))}:y(t)?De(t):b(t)&&!p(t)&&!ee(t)?String(t):t,De=(e,t=``)=>y(e)?`Symbol(${e.description??t})`:e,Oe,ke=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=Oe,!e&&Oe&&(this.index=(Oe.scopes||=[]).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){let t=Oe;try{return Oe=this,e()}finally{Oe=t}}}on(){++this._on===1&&(this.prevScope=Oe,Oe=this)}off(){this._on>0&&--this._on===0&&(Oe=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function Ae(){return Oe}var O,je=new WeakSet,Me=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Oe&&Oe.active&&Oe.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,je.has(this)&&(je.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Ie(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ye(this),ze(this);let e=O,t=Ge;O=this,Ge=!0;try{return this.fn()}finally{Be(this),O=e,Ge=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Ue(e);this.deps=this.depsTail=void 0,Ye(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?je.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ve(this)&&this.run()}get dirty(){return Ve(this)}},Ne=0,Pe,Fe;function Ie(e,t=!1){if(e.flags|=8,t){e.next=Fe,Fe=e;return}e.next=Pe,Pe=e}function Le(){Ne++}function Re(){if(--Ne>0)return;if(Fe){let e=Fe;for(Fe=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;Pe;){let t=Pe;for(Pe=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function ze(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Be(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),Ue(r),We(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function Ve(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(He(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function He(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Xe)||(e.globalVersion=Xe,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Ve(e))))return;e.flags|=2;let t=e.dep,n=O,r=Ge;O=e,Ge=!0;try{ze(e);let n=e.fn(e._value);(t.version===0||E(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{O=n,Ge=r,Be(e),e.flags&=-3}}function Ue(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)Ue(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function We(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var Ge=!0,Ke=[];function qe(){Ke.push(Ge),Ge=!1}function Je(){let e=Ke.pop();Ge=e===void 0?!0:e}function Ye(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=O;O=void 0;try{t()}finally{O=e}}}var Xe=0,Ze=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Qe=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!O||!Ge||O===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==O)t=this.activeLink=new Ze(O,this),O.deps?(t.prevDep=O.depsTail,O.depsTail.nextDep=t,O.depsTail=t):O.deps=O.depsTail=t,$e(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=O.depsTail,t.nextDep=void 0,O.depsTail.nextDep=t,O.depsTail=t,O.deps===t&&(O.deps=e)}return t}trigger(e){this.version++,Xe++,this.notify(e)}notify(e){Le();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{Re()}}};function $e(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)$e(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var et=new WeakMap,tt=Symbol(``),nt=Symbol(``),rt=Symbol(``);function it(e,t,n){if(Ge&&O){let t=et.get(e);t||et.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new Qe),r.map=t,r.key=n),r.track()}}function at(e,t,n,r,i,a){let o=et.get(e);if(!o){Xe++;return}let s=e=>{e&&e.trigger()};if(Le(),t===`clear`)o.forEach(s);else{let i=p(e),a=i&&te(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===rt||!y(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(rt)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(tt)),m(e)&&s(o.get(nt)));break;case`delete`:i||(s(o.get(tt)),m(e)&&s(o.get(nt)));break;case`set`:m(e)&&s(o.get(tt));break}}Re()}function ot(e){let t=k(e);return t===e?t:(it(t,`iterate`,rt),Kt(e)?t:t.map(Yt))}function st(e){return it(e=k(e),`iterate`,rt),e}function ct(e,t){return Gt(e)?Xt(Wt(e)?Yt(t):t):Yt(t)}var lt={__proto__:null,[Symbol.iterator](){return ut(this,Symbol.iterator,e=>ct(this,e))},concat(...e){return ot(this).concat(...e.map(e=>p(e)?ot(e):e))},entries(){return ut(this,`entries`,e=>(e[1]=ct(this,e[1]),e))},every(e,t){return ft(this,`every`,e,t,void 0,arguments)},filter(e,t){return ft(this,`filter`,e,t,e=>e.map(e=>ct(this,e)),arguments)},find(e,t){return ft(this,`find`,e,t,e=>ct(this,e),arguments)},findIndex(e,t){return ft(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return ft(this,`findLast`,e,t,e=>ct(this,e),arguments)},findLastIndex(e,t){return ft(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return ft(this,`forEach`,e,t,void 0,arguments)},includes(...e){return mt(this,`includes`,e)},indexOf(...e){return mt(this,`indexOf`,e)},join(e){return ot(this).join(e)},lastIndexOf(...e){return mt(this,`lastIndexOf`,e)},map(e,t){return ft(this,`map`,e,t,void 0,arguments)},pop(){return ht(this,`pop`)},push(...e){return ht(this,`push`,e)},reduce(e,...t){return pt(this,`reduce`,e,t)},reduceRight(e,...t){return pt(this,`reduceRight`,e,t)},shift(){return ht(this,`shift`)},some(e,t){return ft(this,`some`,e,t,void 0,arguments)},splice(...e){return ht(this,`splice`,e)},toReversed(){return ot(this).toReversed()},toSorted(e){return ot(this).toSorted(e)},toSpliced(...e){return ot(this).toSpliced(...e)},unshift(...e){return ht(this,`unshift`,e)},values(){return ut(this,`values`,e=>ct(this,e))}};function ut(e,t,n){let r=st(e),i=r[t]();return r!==e&&!Kt(e)&&(i._next=i.next,i.next=()=>{let e=i._next();return e.done||(e.value=n(e.value)),e}),i}var dt=Array.prototype;function ft(e,t,n,r,i,a){let o=st(e),s=o!==e&&!Kt(e),c=o[t];if(c!==dt[t]){let t=c.apply(e,a);return s?Yt(t):t}let l=n;o!==e&&(s?l=function(t,r){return n.call(this,ct(e,t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));let u=c.call(o,l,r);return s&&i?i(u):u}function pt(e,t,n,r){let i=st(e),a=i!==e&&!Kt(e),o=n,s=!1;i!==e&&(a?(s=r.length===0,o=function(t,r,i){return s&&(s=!1,t=ct(e,t)),n.call(this,t,ct(e,r),i,e)}):n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)}));let c=i[t](o,...r);return s?ct(e,c):c}function mt(e,t,n){let r=k(e);it(r,`iterate`,rt);let i=r[t](...n);return(i===-1||i===!1)&&qt(n[0])?(n[0]=k(n[0]),r[t](...n)):i}function ht(e,t,n=[]){qe(),Le();let r=k(e)[t].apply(e,n);return Re(),Je(),r}var gt=n(`__proto__,__v_isRef,__isVue`),_t=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(y));function vt(e){y(e)||(e=String(e));let t=k(this);return it(t,`has`,e),t.hasOwnProperty(e)}var yt=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?Lt:It:i?Ft:Pt).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=p(e);if(!r){let e;if(a&&(e=lt[t]))return e;if(t===`hasOwnProperty`)return vt}let o=Reflect.get(e,t,Zt(e)?e:n);if((y(t)?_t.has(t):gt(t))||(r||it(e,`get`,t),i))return o;if(Zt(o)){let e=a&&te(t)?o:o.value;return r&&b(e)?Ht(e):e}return b(o)?r?Ht(o):Bt(o):o}},bt=class extends yt{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=p(e)&&te(t);if(!this._isShallow){let e=Gt(i);if(!Kt(n)&&!Gt(n)&&(i=k(i),n=k(n)),!a&&Zt(i)&&!Zt(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:f(e,t),s=Reflect.set(e,t,n,Zt(e)?e:r);return e===k(r)&&(o?E(n,i)&&at(e,`set`,t,n,i):at(e,`add`,t,n)),s}deleteProperty(e,t){let n=f(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&at(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return(!y(t)||!_t.has(t))&&it(e,`has`,t),n}ownKeys(e){return it(e,`iterate`,p(e)?`length`:tt),Reflect.ownKeys(e)}},xt=class extends yt{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},St=new bt,Ct=new xt,wt=new bt(!0),Tt=e=>e,Et=e=>Reflect.getPrototypeOf(e);function Dt(e,t,n){return function(...r){let i=this.__v_raw,a=k(i),o=m(a),s=e===`entries`||e===Symbol.iterator&&o,c=e===`keys`&&o,u=i[e](...r),d=n?Tt:t?Xt:Yt;return!t&&it(a,`iterate`,c?nt:tt),l(Object.create(u),{next(){let{value:e,done:t}=u.next();return t?{value:e,done:t}:{value:s?[d(e[0]),d(e[1])]:d(e),done:t}}})}}function Ot(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function kt(e,t){let n={get(n){let r=this.__v_raw,i=k(r),a=k(n);e||(E(n,a)&&it(i,`get`,n),it(i,`get`,a));let{has:o}=Et(i),s=t?Tt:e?Xt:Yt;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&it(k(t),`iterate`,tt),t.size},has(t){let n=this.__v_raw,r=k(n),i=k(t);return e||(E(t,i)&&it(r,`has`,t),it(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=k(a),s=t?Tt:e?Xt:Yt;return!e&&it(o,`iterate`,tt),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return l(n,e?{add:Ot(`add`),set:Ot(`set`),delete:Ot(`delete`),clear:Ot(`clear`)}:{add(e){let n=k(this),r=Et(n),i=k(e),a=!t&&!Kt(e)&&!Gt(e)?i:e;return r.has.call(n,a)||E(e,a)&&r.has.call(n,e)||E(i,a)&&r.has.call(n,i)||(n.add(a),at(n,`add`,a,a)),this},set(e,n){!t&&!Kt(n)&&!Gt(n)&&(n=k(n));let r=k(this),{has:i,get:a}=Et(r),o=i.call(r,e);o||=(e=k(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?E(n,s)&&at(r,`set`,e,n,s):at(r,`add`,e,n),this},delete(e){let t=k(this),{has:n,get:r}=Et(t),i=n.call(t,e);i||=(e=k(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&at(t,`delete`,e,void 0,a),o},clear(){let e=k(this),t=e.size!==0,n=e.clear();return t&&at(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=Dt(r,e,t)}),n}function At(e,t){let n=kt(e,t);return(t,r,i)=>r===`__v_isReactive`?!e:r===`__v_isReadonly`?e:r===`__v_raw`?t:Reflect.get(f(n,r)&&r in t?n:t,r,i)}var jt={get:At(!1,!1)},Mt={get:At(!1,!0)},Nt={get:At(!0,!1)},Pt=new WeakMap,Ft=new WeakMap,It=new WeakMap,Lt=new WeakMap;function Rt(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function zt(e){return e.__v_skip||!Object.isExtensible(e)?0:Rt(w(e))}function Bt(e){return Gt(e)?e:Ut(e,!1,St,jt,Pt)}function Vt(e){return Ut(e,!1,wt,Mt,Ft)}function Ht(e){return Ut(e,!0,Ct,Nt,It)}function Ut(e,t,n,r,i){if(!b(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;let a=zt(e);if(a===0)return e;let o=i.get(e);if(o)return o;let s=new Proxy(e,a===2?r:n);return i.set(e,s),s}function Wt(e){return Gt(e)?Wt(e.__v_raw):!!(e&&e.__v_isReactive)}function Gt(e){return!!(e&&e.__v_isReadonly)}function Kt(e){return!!(e&&e.__v_isShallow)}function qt(e){return e?!!e.__v_raw:!1}function k(e){let t=e&&e.__v_raw;return t?k(t):e}function Jt(e){return!f(e,`__v_skip`)&&Object.isExtensible(e)&&ue(e,`__v_skip`,!0),e}var Yt=e=>b(e)?Bt(e):e,Xt=e=>b(e)?Ht(e):e;function Zt(e){return e?e.__v_isRef===!0:!1}function Qt(e){return en(e,!1)}function $t(e){return en(e,!0)}function en(e,t){return Zt(e)?e:new tn(e,t)}var tn=class{constructor(e,t){this.dep=new Qe,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:k(e),this._value=t?e:Yt(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||Kt(e)||Gt(e);e=n?e:k(e),E(e,t)&&(this._rawValue=e,this._value=n?e:Yt(e),this.dep.trigger())}};function A(e){return Zt(e)?e.value:e}var nn={get:(e,t,n)=>t===`__v_raw`?e:A(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return Zt(i)&&!Zt(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function rn(e){return Wt(e)?e:new Proxy(e,nn)}var an=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Qe(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Xe-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&O!==this)return Ie(this,!0),!0}get value(){let e=this.dep.track();return He(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function on(e,t,n=!1){let r,i;return _(e)?r=e:(r=e.get,i=e.set),new an(r,i,n)}var sn={},cn=new WeakMap,ln=void 0;function un(e,t=!1,n=ln){if(n){let t=cn.get(n);t||cn.set(n,t=[]),t.push(e)}}function dn(e,t,n=r){let{immediate:i,deep:o,once:s,scheduler:c,augmentJob:l,call:d}=n,f=e=>o?e:Kt(e)||o===!1||o===0?fn(e,1):fn(e),m,h,g,v,y=!1,b=!1;if(Zt(e)?(h=()=>e.value,y=Kt(e)):Wt(e)?(h=()=>f(e),y=!0):p(e)?(b=!0,y=e.some(e=>Wt(e)||Kt(e)),h=()=>e.map(e=>{if(Zt(e))return e.value;if(Wt(e))return f(e);if(_(e))return d?d(e,2):e()})):h=_(e)?t?d?()=>d(e,2):e:()=>{if(g){qe();try{g()}finally{Je()}}let t=ln;ln=m;try{return d?d(e,3,[v]):e(v)}finally{ln=t}}:a,t&&o){let e=h,t=o===!0?1/0:o;h=()=>fn(e(),t)}let x=Ae(),S=()=>{m.stop(),x&&x.active&&u(x.effects,m)};if(s&&t){let e=t;t=(...t)=>{e(...t),S()}}let C=b?Array(e.length).fill(sn):sn,w=e=>{if(!(!(m.flags&1)||!m.dirty&&!e))if(t){let e=m.run();if(o||y||(b?e.some((e,t)=>E(e,C[t])):E(e,C))){g&&g();let n=ln;ln=m;try{let n=[e,C===sn?void 0:b&&C[0]===sn?[]:C,v];C=e,d?d(t,3,n):t(...n)}finally{ln=n}}}else m.run()};return l&&l(w),m=new Me(h),m.scheduler=c?()=>c(w,!1):w,v=e=>un(e,!1,m),g=m.onStop=()=>{let e=cn.get(m);if(e){if(d)d(e,4);else for(let t of e)t();cn.delete(m)}},t?i?w(!0):C=m.run():c?c(w.bind(null,!0),!0):m.run(),S.pause=m.pause.bind(m),S.resume=m.resume.bind(m),S.stop=S,S}function fn(e,t=1/0,n){if(t<=0||!b(e)||e.__v_skip||(n||=new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,Zt(e))fn(e.value,t,n);else if(p(e))for(let r=0;r<e.length;r++)fn(e[r],t,n);else if(h(e)||m(e))e.forEach(e=>{fn(e,t,n)});else if(ee(e)){for(let r in e)fn(e[r],t,n);for(let r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&fn(e[r],t,n)}return e}function pn(e,t,n,r){try{return r?e(...r):e()}catch(e){hn(e,t,n)}}function mn(e,t,n,r){if(_(e)){let i=pn(e,t,n,r);return i&&x(i)&&i.catch(e=>{hn(e,t,n)}),i}if(p(e)){let i=[];for(let a=0;a<e.length;a++)i.push(mn(e[a],t,n,r));return i}}function hn(e,t,n,i=!0){let a=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:s}=t&&t.appContext.config||r;if(t){let r=t.parent,i=t.proxy,a=`https://vuejs.org/error-reference/#runtime-${n}`;for(;r;){let t=r.ec;if(t){for(let n=0;n<t.length;n++)if(t[n](e,i,a)===!1)return}r=r.parent}if(o){qe(),pn(o,null,10,[e,i,a]),Je();return}}gn(e,n,a,i,s)}function gn(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var _n=[],vn=-1,yn=[],bn=null,xn=0,Sn=Promise.resolve(),Cn=null;function wn(e){let t=Cn||Sn;return e?t.then(this?e.bind(this):e):t}function Tn(e){let t=vn+1,n=_n.length;for(;t<n;){let r=t+n>>>1,i=_n[r],a=jn(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function En(e){if(!(e.flags&1)){let t=jn(e),n=_n[_n.length-1];!n||!(e.flags&2)&&t>=jn(n)?_n.push(e):_n.splice(Tn(t),0,e),e.flags|=1,Dn()}}function Dn(){Cn||=Sn.then(Mn)}function On(e){p(e)?yn.push(...e):bn&&e.id===-1?bn.splice(xn+1,0,e):e.flags&1||(yn.push(e),e.flags|=1),Dn()}function kn(e,t,n=vn+1){for(;n<_n.length;n++){let t=_n[n];if(t&&t.flags&2){if(e&&t.id!==e.uid)continue;_n.splice(n,1),n--,t.flags&4&&(t.flags&=-2),t(),t.flags&4||(t.flags&=-2)}}}function An(e){if(yn.length){let e=[...new Set(yn)].sort((e,t)=>jn(e)-jn(t));if(yn.length=0,bn){bn.push(...e);return}for(bn=e,xn=0;xn<bn.length;xn++){let e=bn[xn];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}bn=null,xn=0}}var jn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Mn(e){try{for(vn=0;vn<_n.length;vn++){let e=_n[vn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),pn(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;vn<_n.length;vn++){let e=_n[vn];e&&(e.flags&=-2)}vn=-1,_n.length=0,An(e),Cn=null,(_n.length||yn.length)&&Mn(e)}}var Nn=null,Pn=null;function Fn(e){let t=Nn;return Nn=e,Pn=e&&e.type.__scopeId||null,t}function In(e,t=Nn,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&ia(-1);let i=Fn(t),a;try{a=e(...n)}finally{Fn(i),r._d&&ia(1)}return a};return r._n=!0,r._c=!0,r._d=!0,r}function Ln(e,t,n,r){let i=e.dirs,a=t&&t.dirs;for(let o=0;o<i.length;o++){let s=i[o];a&&(s.oldValue=a[o].value);let c=s.dir[r];c&&(qe(),mn(c,n,8,[e.el,s,e,t]),Je())}}function Rn(e,t){if(Ta){let n=Ta.provides,r=Ta.parent&&Ta.parent.provides;r===n&&(n=Ta.provides=Object.create(r)),n[e]=t}}function zn(e,t,n=!1){let r=Ea();if(r||si){let i=si?si._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&_(t)?t.call(r&&r.proxy):t}}var Bn=Symbol.for(`v-scx`),Vn=()=>zn(Bn);function Hn(e,t,n){return Un(e,t,n)}function Un(e,t,n=r){let{immediate:i,deep:o,flush:s,once:c}=n,u=l({},n),d=t&&i||!t&&s!==`post`,f;if(Ma){if(s===`sync`){let e=Vn();f=e.__watcherHandles||=[]}else if(!d){let e=()=>{};return e.stop=a,e.resume=a,e.pause=a,e}}let p=Ta;u.call=(e,t,n)=>mn(e,p,t,n);let m=!1;s===`post`?u.scheduler=e=>{Ri(e,p&&p.suspense)}:s!==`sync`&&(m=!0,u.scheduler=(e,t)=>{t?e():En(e)}),u.augmentJob=e=>{t&&(e.flags|=4),m&&(e.flags|=2,p&&(e.id=p.uid,e.i=p))};let h=dn(e,t,u);return Ma&&(f?f.push(h):d&&h()),h}function Wn(e,t,n){let r=this.proxy,i=v(e)?e.includes(`.`)?Gn(r,e):()=>r[e]:e.bind(r,r),a;_(t)?a=t:(a=t.handler,n=t);let o=ka(this),s=Un(i,a.bind(r),n);return o(),s}function Gn(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var Kn=new WeakMap,qn=Symbol(`_vte`),Jn=e=>e.__isTeleport,Yn=e=>e&&(e.disabled||e.disabled===``),Xn=e=>e&&(e.defer||e.defer===``),Zn=e=>typeof SVGElement<`u`&&e instanceof SVGElement,Qn=e=>typeof MathMLElement==`function`&&e instanceof MathMLElement,$n=(e,t)=>{let n=e&&e.to;return v(n)?t?t(n):null:n},er={name:`Teleport`,__isTeleport:!0,process(e,t,n,r,i,a,o,s,c,l){let{mc:u,pc:d,pbc:f,o:{insert:p,querySelector:m,createText:h,createComment:g}}=l,_=Yn(t.props),{dynamicChildren:v}=t,y=(e,t,n)=>{e.shapeFlag&16&&u(e.children,t,n,i,a,o,s,c)},b=(e=t)=>{let n=Yn(e.props),r=e.target=$n(e.props,m),a=ar(r,e,h,p);r&&(o!==`svg`&&Zn(r)?o=`svg`:o!==`mathml`&&Qn(r)&&(o=`mathml`),i&&i.isCE&&(i.ce._teleportTargets||(i.ce._teleportTargets=new Set)).add(r),n||(y(e,r,a),ir(e,!1)))},x=e=>{let t=()=>{Kn.get(e)===t&&(Kn.delete(e),Yn(e.props)&&(y(e,n,e.anchor),ir(e,!0)),b(e))};Kn.set(e,t),Ri(t,a)};if(e==null){let e=t.el=h(``),i=t.anchor=h(``);if(p(e,n,r),p(i,n,r),Xn(t.props)||a&&a.pendingBranch){x(t);return}_&&(y(t,n,i),ir(t,!0)),b()}else{t.el=e.el;let r=t.anchor=e.anchor,u=Kn.get(e);if(u){u.flags|=8,Kn.delete(e),x(t);return}t.targetStart=e.targetStart;let p=t.target=e.target,h=t.targetAnchor=e.targetAnchor,g=Yn(e.props),y=g?n:p,b=g?r:h;if(o===`svg`||Zn(p)?o=`svg`:(o===`mathml`||Qn(p))&&(o=`mathml`),v?(f(e.dynamicChildren,v,y,i,a,o,s),Wi(e,t,!0)):c||d(e,t,y,b,i,a,o,s,!1),_)g?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):tr(t,n,r,l,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){let e=t.target=$n(t.props,m);e&&tr(t,e,null,l,0)}else g&&tr(t,p,h,l,1);ir(t,_)}},remove(e,t,n,{um:r,o:{remove:i}},a){let{shapeFlag:o,children:s,anchor:c,targetStart:l,targetAnchor:u,target:d,props:f}=e,p=a||!Yn(f),m=Kn.get(e);if(m&&(m.flags|=8,Kn.delete(e),p=!1),d&&(i(l),i(u)),a&&i(c),o&16)for(let e=0;e<s.length;e++){let i=s[e];r(i,t,n,p,!!i.dynamicChildren)}},move:tr,hydrate:nr};function tr(e,t,n,{o:{insert:r},m:i},a=2){a===0&&r(e.targetAnchor,t,n);let{el:o,anchor:s,shapeFlag:c,children:l,props:u}=e,d=a===2;if(d&&r(o,t,n),(!d||Yn(u))&&c&16)for(let e=0;e<l.length;e++)i(l[e],t,n,2);d&&r(s,t,n)}function nr(e,t,n,r,i,a,{o:{nextSibling:o,parentNode:s,querySelector:c,insert:l,createText:u}},d){function f(e,n){let r=n;for(;r;){if(r&&r.nodeType===8){if(r.data===`teleport start anchor`)t.targetStart=r;else if(r.data===`teleport anchor`){t.targetAnchor=r,e._lpa=t.targetAnchor&&o(t.targetAnchor);break}}r=o(r)}}function p(e,t){t.anchor=d(o(e),t,s(e),n,r,i,a)}let m=t.target=$n(t.props,c),h=Yn(t.props);if(m){let c=m._lpa||m.firstChild;t.shapeFlag&16&&(h?(p(e,t),f(m,c),t.targetAnchor||ar(m,t,u,l,s(e)===m?e:null)):(t.anchor=o(e),f(m,c),t.targetAnchor||ar(m,t,u,l),d(c&&o(c),t,m,n,r,i,a))),ir(t,h)}else h&&t.shapeFlag&16&&(p(e,t),t.targetStart=e,t.targetAnchor=o(e));return t.anchor&&o(t.anchor)}var rr=er;function ir(e,t){let n=e.ctx;if(n&&n.ut){let r,i;for(t?(r=e.el,i=e.anchor):(r=e.targetStart,i=e.targetAnchor);r&&r!==i;)r.nodeType===1&&r.setAttribute(`data-v-owner`,n.uid),r=r.nextSibling;n.ut()}}function ar(e,t,n,r,i=null){let a=t.targetStart=n(``),o=t.targetAnchor=n(``);return a[qn]=o,e&&(r(a,e,i),r(o,e,i)),o}var or=Symbol(`_leaveCb`);function sr(e,t){e.shapeFlag&6&&e.component?(e.transition=t,sr(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function j(e,t){return _(e)?l({name:e.name},t,{setup:e}):e}function cr(e){e.ids=[e.ids[0]+ e.ids[2]+++`-`,0,0]}function lr(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var ur=new WeakMap;function dr(e,t,n,i,a=!1){if(p(e)){e.forEach((e,r)=>dr(e,t&&(p(t)?t[r]:t),n,i,a));return}if(pr(i)&&!a){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&dr(e,t,n,i.component.subTree);return}let s=i.shapeFlag&4?Va(i.component):i.el,c=a?null:s,{i:l,r:d}=e,m=t&&t.r,h=l.refs===r?l.refs={}:l.refs,g=l.setupState,y=k(g),b=g===r?o:e=>lr(h,e)?!1:f(y,e),x=(e,t)=>!(t&&lr(h,t));if(m!=null&&m!==d){if(fr(t),v(m))h[m]=null,b(m)&&(g[m]=null);else if(Zt(m)){let e=t;x(m,e.k)&&(m.value=null),e.k&&(h[e.k]=null)}}if(_(d))pn(d,l,12,[c,h]);else{let t=v(d),r=Zt(d);if(t||r){let i=()=>{if(e.f){let n=t?b(d)?g[d]:h[d]:x(d)||!e.k?d.value:h[e.k];if(a)p(n)&&u(n,s);else if(p(n))n.includes(s)||n.push(s);else if(t)h[d]=[s],b(d)&&(g[d]=h[d]);else{let t=[s];x(d,e.k)&&(d.value=t),e.k&&(h[e.k]=t)}}else t?(h[d]=c,b(d)&&(g[d]=c)):r&&(x(d,e.k)&&(d.value=c),e.k&&(h[e.k]=c))};if(c){let t=()=>{i(),ur.delete(e)};t.id=-1,ur.set(e,t),Ri(t,n)}else fr(e),i()}}}function fr(e){let t=ur.get(e);t&&(t.flags|=8,ur.delete(e))}pe().requestIdleCallback,pe().cancelIdleCallback;var pr=e=>!!e.type.__asyncLoader,mr=e=>e.type.__isKeepAlive;function hr(e,t){_r(e,`a`,t)}function gr(e,t){_r(e,`da`,t)}function _r(e,t,n=Ta){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(yr(t,r,n),n){let e=n.parent;for(;e&&e.parent;)mr(e.parent.vnode)&&vr(r,t,n,e),e=e.parent}}function vr(e,t,n,r){let i=yr(t,e,r,!0);Er(()=>{u(r[t],i)},n)}function yr(e,t,n=Ta,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{qe();let i=ka(n),a=mn(t,n,e,r);return i(),Je(),a};return r?i.unshift(a):i.push(a),a}}var br=e=>(t,n=Ta)=>{(!Ma||e===`sp`)&&yr(e,(...e)=>t(...e),n)},xr=br(`bm`),Sr=br(`m`),Cr=br(`bu`),wr=br(`u`),Tr=br(`bum`),Er=br(`um`),Dr=br(`sp`),Or=br(`rtg`),kr=br(`rtc`);function Ar(e,t=Ta){yr(`ec`,e,t)}var jr=`components`;function Mr(e,t){return Pr(jr,e,!0,t)||e}var Nr=Symbol.for(`v-ndc`);function Pr(e,t,n=!0,r=!1){let i=Nn||Ta;if(i){let n=i.type;if(e===jr){let e=Ha(n,!1);if(e&&(e===t||e===T(t)||e===se(T(t))))return n}let a=Fr(i[e]||n[e],t)||Fr(i.appContext[e],t);return!a&&r?n:a}}function Fr(e,t){return e&&(e[t]||e[T(t)]||e[se(T(t))])}function M(e,t,n,r){let i,a=n&&n[r],o=p(e);if(o||v(e)){let n=o&&Wt(e),r=!1,s=!1;n&&(r=!Kt(e),s=Gt(e),e=st(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?Xt(Yt(e[n])):Yt(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}else if(b(e))if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}else i=[];return n&&(n[r]=i),i}function Ir(e,t,n={},r,i){if(Nn.ce||Nn.parent&&pr(Nn.parent)&&Nn.parent.ce){let e=Object.keys(n).length>0;return t!==`default`&&(n.name=t),P(),oa(N,null,[L(`slot`,n,r&&r())],e?-2:64)}let a=e[t];a&&a._c&&(a._d=!1),P();let o=a&&Lr(a(n)),s=n.key||o&&o.key,c=oa(N,{key:(s&&!y(s)?s:`_${t}`)+(!o&&r?`_fb`:``)},o||(r?r():[]),o&&e._===1?64:-2);return!i&&c.scopeId&&(c.slotScopeIds=[c.scopeId+`-s`]),a&&a._c&&(a._d=!0),c}function Lr(e){return e.some(e=>sa(e)?!(e.type===Qi||e.type===N&&!Lr(e.children)):!0)?e:null}var Rr=e=>e?ja(e)?Va(e):Rr(e.parent):null,zr=l(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Rr(e.parent),$root:e=>Rr(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Jr(e),$forceUpdate:e=>e.f||=()=>{En(e.update)},$nextTick:e=>e.n||=wn.bind(e.proxy),$watch:e=>Wn.bind(e)}),Br=(e,t)=>e!==r&&!e.__isScriptSetup&&f(e,t),Vr={get({_:e},t){if(t===`__v_skip`)return!0;let{ctx:n,setupState:i,data:a,props:o,accessCache:s,type:c,appContext:l}=e;if(t[0]!==`$`){let e=s[t];if(e!==void 0)switch(e){case 1:return i[t];case 2:return a[t];case 4:return n[t];case 3:return o[t]}else if(Br(i,t))return s[t]=1,i[t];else if(a!==r&&f(a,t))return s[t]=2,a[t];else if(f(o,t))return s[t]=3,o[t];else if(n!==r&&f(n,t))return s[t]=4,n[t];else Ur&&(s[t]=0)}let u=zr[t],d,p;if(u)return t===`$attrs`&&it(e.attrs,`get`,``),u(e);if((d=c.__cssModules)&&(d=d[t]))return d;if(n!==r&&f(n,t))return s[t]=4,n[t];if(p=l.config.globalProperties,f(p,t))return p[t]},set({_:e},t,n){let{data:i,setupState:a,ctx:o}=e;return Br(a,t)?(a[t]=n,!0):i!==r&&f(i,t)?(i[t]=n,!0):f(e.props,t)||t[0]===`$`&&t.slice(1)in e?!1:(o[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:i,appContext:a,props:o,type:s}},c){let l;return!!(n[c]||e!==r&&c[0]!==`$`&&f(e,c)||Br(t,c)||f(o,c)||f(i,c)||f(zr,c)||f(a.config.globalProperties,c)||(l=s.__cssModules)&&l[c])},defineProperty(e,t,n){return n.get==null?f(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function Hr(e){return p(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}var Ur=!0;function Wr(e){let t=Jr(e),n=e.proxy,r=e.ctx;Ur=!1,t.beforeCreate&&Kr(t.beforeCreate,e,`bc`);let{data:i,computed:o,methods:s,watch:c,provide:l,inject:u,created:d,beforeMount:f,mounted:m,beforeUpdate:h,updated:g,activated:v,deactivated:y,beforeDestroy:x,beforeUnmount:S,destroyed:C,unmounted:w,render:ee,renderTracked:te,renderTriggered:ne,errorCaptured:re,serverPrefetch:ie,expose:T,inheritAttrs:ae,components:oe,directives:se,filters:ce}=t;if(u&&Gr(u,r,null),s)for(let e in s){let t=s[e];_(t)&&(r[e]=t.bind(n))}if(i){let t=i.call(n,n);b(t)&&(e.data=Bt(t))}if(Ur=!0,o)for(let e in o){let t=o[e],i=Wa({get:_(t)?t.bind(n,n):_(t.get)?t.get.bind(n,n):a,set:!_(t)&&_(t.set)?t.set.bind(n):a});Object.defineProperty(r,e,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e})}if(c)for(let e in c)qr(c[e],r,n,e);if(l){let e=_(l)?l.call(n):l;Reflect.ownKeys(e).forEach(t=>{Rn(t,e[t])})}d&&Kr(d,e,`c`);function E(e,t){p(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(E(xr,f),E(Sr,m),E(Cr,h),E(wr,g),E(hr,v),E(gr,y),E(Ar,re),E(kr,te),E(Or,ne),E(Tr,S),E(Er,w),E(Dr,ie),p(T))if(T.length){let t=e.exposed||={};T.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={};ee&&e.render===a&&(e.render=ee),ae!=null&&(e.inheritAttrs=ae),oe&&(e.components=oe),se&&(e.directives=se),ie&&cr(e)}function Gr(e,t,n=a){p(e)&&(e=$r(e));for(let n in e){let r=e[n],i;i=b(r)?`default`in r?zn(r.from||n,r.default,!0):zn(r.from||n):zn(r),Zt(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function Kr(e,t,n){mn(p(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function qr(e,t,n,r){let i=r.includes(`.`)?Gn(n,r):()=>n[r];if(v(e)){let n=t[e];_(n)&&Hn(i,n)}else if(_(e))Hn(i,e.bind(n));else if(b(e))if(p(e))e.forEach(e=>qr(e,t,n,r));else{let r=_(e.handler)?e.handler.bind(n):t[e.handler];_(r)&&Hn(i,r,e)}}function Jr(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>Yr(c,e,o,!0)),Yr(c,t,o)),b(t)&&a.set(t,c),c}function Yr(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&Yr(e,a,n,!0),i&&i.forEach(t=>Yr(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=Xr[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var Xr={data:Zr,props:ni,emits:ni,methods:ti,computed:ti,beforeCreate:ei,created:ei,beforeMount:ei,mounted:ei,beforeUpdate:ei,updated:ei,beforeDestroy:ei,beforeUnmount:ei,destroyed:ei,unmounted:ei,activated:ei,deactivated:ei,errorCaptured:ei,serverPrefetch:ei,components:ti,directives:ti,watch:ri,provide:Zr,inject:Qr};function Zr(e,t){return t?e?function(){return l(_(e)?e.call(this,this):e,_(t)?t.call(this,this):t)}:t:e}function Qr(e,t){return ti($r(e),$r(t))}function $r(e){if(p(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function ei(e,t){return e?[...new Set([].concat(e,t))]:t}function ti(e,t){return e?l(Object.create(null),e,t):t}function ni(e,t){return e?p(e)&&p(t)?[...new Set([...e,...t])]:l(Object.create(null),Hr(e),Hr(t??{})):t}function ri(e,t){if(!e)return t;if(!t)return e;let n=l(Object.create(null),e);for(let r in t)n[r]=ei(e[r],t[r]);return n}function ii(){return{app:null,config:{isNativeTag:o,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var ai=0;function oi(e,t){return function(n,r=null){_(n)||(n=l({},n)),r!=null&&!b(r)&&(r=null);let i=ii(),a=new WeakSet,o=[],s=!1,c=i.app={_uid:ai++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:Ka,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&_(e.install)?(a.add(e),e.install(c,...t)):_(e)&&(a.add(e),e(c,...t))),c},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),c},component(e,t){return t?(i.components[e]=t,c):i.components[e]},directive(e,t){return t?(i.directives[e]=t,c):i.directives[e]},mount(a,o,l){if(!s){let u=c._ceVNode||L(n,r);return u.appContext=i,l===!0?l=`svg`:l===!1&&(l=void 0),o&&t?t(u,a):e(u,a,l),s=!0,c._container=a,a.__vue_app__=c,Va(u.component)}},onUnmount(e){o.push(e)},unmount(){s&&(mn(o,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(e,t){return i.provides[e]=t,c},runWithContext(e){let t=si;si=c;try{return e()}finally{si=t}}};return c}}var si=null,ci=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${T(t)}Modifiers`]||e[`${oe(t)}Modifiers`];function li(e,t,...n){if(e.isUnmounted)return;let i=e.vnode.props||r,a=n,o=t.startsWith(`update:`),s=o&&ci(i,t.slice(7));s&&(s.trim&&(a=n.map(e=>v(e)?e.trim():e)),s.number&&(a=n.map(de)));let c,l=i[c=ce(t)]||i[c=ce(T(t))];!l&&o&&(l=i[c=ce(oe(t))]),l&&mn(l,e,6,a);let u=i[c+`Once`];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[c])return;e.emitted[c]=!0,mn(u,e,6,a)}}var ui=new WeakMap;function di(e,t,n=!1){let r=n?ui:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},s=!1;if(!_(e)){let r=e=>{let n=di(e,t,!0);n&&(s=!0,l(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!s?(b(e)&&r.set(e,null),null):(p(a)?a.forEach(e=>o[e]=null):l(o,a),b(e)&&r.set(e,o),o)}function fi(e,t){return!e||!s(t)?!1:(t=t.slice(2).replace(/Once$/,``),f(e,t[0].toLowerCase()+t.slice(1))||f(e,oe(t))||f(e,t))}function pi(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:o,attrs:s,emit:l,render:u,renderCache:d,props:f,data:p,setupState:m,ctx:h,inheritAttrs:g}=e,_=Fn(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=_a(u.call(t,e,d,f,m,p,h)),y=s}else{let e=t;v=_a(e.length>1?e(f,{attrs:s,slots:o,emit:l}):e(f,null)),y=t.props?s:mi(s)}}catch(t){ea.length=0,hn(t,e,1),v=L(Qi)}let b=v;if(y&&g!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(c)&&(y=hi(y,a)),b=pa(b,y,!1,!0))}return n.dirs&&(b=pa(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&sr(b,n.transition),v=b,Fn(_),v}var mi=e=>{let t;for(let n in e)(n===`class`||n===`style`||s(n))&&((t||={})[n]=e[n]);return t},hi=(e,t)=>{let n={};for(let r in e)(!c(r)||!(r.slice(9)in t))&&(n[r]=e[r]);return n};function gi(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?_i(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(vi(o,r,n)&&!fi(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?o?_i(r,o,l):!0:!!o;return!1}function _i(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(vi(t,e,a)&&!fi(n,a))return!0}return!1}function vi(e,t,n){let r=e[n],i=t[n];return n===`style`&&b(r)&&b(i)?!we(r,i):r!==i}function yi({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}var bi={},xi=()=>Object.create(bi),Si=e=>Object.getPrototypeOf(e)===bi;function Ci(e,t,n,r=!1){let i={},a=xi();e.propsDefaults=Object.create(null),Ti(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);n?e.props=r?i:Vt(i):e.type.props?e.props=i:e.props=a,e.attrs=a}function wi(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=k(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(fi(e.emitsOptions,o))continue;let u=t[o];if(c)if(f(a,o))u!==a[o]&&(a[o]=u,l=!0);else{let t=T(o);i[t]=Ei(c,s,t,u,e,!1)}else u!==a[o]&&(a[o]=u,l=!0)}}}else{Ti(e,t,i,a)&&(l=!0);let r;for(let a in s)(!t||!f(t,a)&&((r=oe(a))===a||!f(t,r)))&&(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=Ei(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)(!t||!f(t,e))&&(delete a[e],l=!0)}l&&at(e.attrs,`set`,``)}function Ti(e,t,n,i){let[a,o]=e.propsOptions,s=!1,c;if(t)for(let r in t){if(ne(r))continue;let l=t[r],u;a&&f(a,u=T(r))?!o||!o.includes(u)?n[u]=l:(c||={})[u]=l:fi(e.emitsOptions,r)||(!(r in i)||l!==i[r])&&(i[r]=l,s=!0)}if(o){let t=k(n),i=c||r;for(let r=0;r<o.length;r++){let s=o[r];n[s]=Ei(a,t,s,i[s],e,!f(i,s))}}return s}function Ei(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=f(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&_(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=ka(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===oe(n))&&(r=!0))}return r}var Di=new WeakMap;function Oi(e,t,n=!1){let a=n?Di:t.propsCache,o=a.get(e);if(o)return o;let s=e.props,c={},u=[],d=!1;if(!_(e)){let r=e=>{d=!0;let[n,r]=Oi(e,t,!0);l(c,n),r&&u.push(...r)};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}if(!s&&!d)return b(e)&&a.set(e,i),i;if(p(s))for(let e=0;e<s.length;e++){let t=T(s[e]);ki(t)&&(c[t]=r)}else if(s)for(let e in s){let t=T(e);if(ki(t)){let n=s[e],r=c[t]=p(n)||_(n)?{type:n}:l({},n),i=r.type,a=!1,o=!0;if(p(i))for(let e=0;e<i.length;++e){let t=i[e],n=_(t)&&t.name;if(n===`Boolean`){a=!0;break}else n===`String`&&(o=!1)}else a=_(i)&&i.name===`Boolean`;r[0]=a,r[1]=o,(a||f(r,`default`))&&u.push(t)}}let m=[c,u];return b(e)&&a.set(e,m),m}function ki(e){return e[0]!==`$`&&!ne(e)}var Ai=e=>e===`_`||e===`_ctx`||e===`$stable`,ji=e=>p(e)?e.map(_a):[_a(e)],Mi=(e,t,n)=>{if(t._n)return t;let r=In((...e)=>ji(t(...e)),n);return r._c=!1,r},Ni=(e,t,n)=>{let r=e._ctx;for(let n in e){if(Ai(n))continue;let i=e[n];if(_(i))t[n]=Mi(n,i,r);else if(i!=null){let e=ji(i);t[n]=()=>e}}},Pi=(e,t)=>{let n=ji(t);e.slots.default=()=>n},Fi=(e,t,n)=>{for(let r in t)(n||!Ai(r))&&(e[r]=t[r])},Ii=(e,t,n)=>{let r=e.slots=xi();if(e.vnode.shapeFlag&32){let e=t._;e?(Fi(r,t,n),n&&ue(r,`_`,e,!0)):Ni(t,r)}else t&&Pi(e,t)},Li=(e,t,n)=>{let{vnode:i,slots:a}=e,o=!0,s=r;if(i.shapeFlag&32){let e=t._;e?n&&e===1?o=!1:Fi(a,t,n):(o=!t.$stable,Ni(t,a)),s=t}else t&&(Pi(e,t),s={default:1});if(o)for(let e in a)!Ai(e)&&s[e]==null&&delete a[e]},Ri=Xi;function zi(e){return Bi(e)}function Bi(e,t){let n=pe();n.__VUE__=!0;let{insert:o,remove:s,patchProp:c,createElement:l,createText:u,createComment:d,setText:f,setElementText:p,parentNode:m,nextSibling:h,setScopeId:g=a,insertStaticContent:_}=e,v=(e,t,n,r=null,i=null,a=null,o=void 0,s=null,c=!!t.dynamicChildren)=>{if(e===t)return;e&&!ca(e,t)&&(r=Se(e),_e(e,i,a,!0),e=null),t.patchFlag===-2&&(c=!1,t.dynamicChildren=null);let{type:l,ref:u,shapeFlag:d}=t;switch(l){case Zi:y(e,t,n,r);break;case Qi:b(e,t,n,r);break;case $i:e??x(t,n,r,o);break;case N:oe(e,t,n,r,i,a,o,s,c);break;default:d&1?w(e,t,n,r,i,a,o,s,c):d&6?se(e,t,n,r,i,a,o,s,c):(d&64||d&128)&&l.process(e,t,n,r,i,a,o,s,c,Te)}u!=null&&i?dr(u,e&&e.ref,a,t||e,!t):u==null&&e&&e.ref!=null&&dr(e.ref,null,a,e,!0)},y=(e,t,n,r)=>{if(e==null)o(t.el=u(t.children),n,r);else{let n=t.el=e.el;t.children!==e.children&&f(n,t.children)}},b=(e,t,n,r)=>{e==null?o(t.el=d(t.children||``),n,r):t.el=e.el},x=(e,t,n,r)=>{[e.el,e.anchor]=_(e.children,t,n,r,e.el,e.anchor)},S=({el:e,anchor:t},n,r)=>{let i;for(;e&&e!==t;)i=h(e),o(e,n,r),e=i;o(t,n,r)},C=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=h(e),s(e),e=n;s(t)},w=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)ee(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),ie(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},ee=(e,t,n,r,i,a,s,u)=>{let d,f,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(d=e.el=l(e.type,a,m&&m.is,m),h&8?p(d,e.children):h&16&&re(e.children,d,null,r,i,Vi(e,a),s,u),_&&Ln(e,null,r,`created`),te(d,e,e.scopeId,s,r),m){for(let e in m)e!==`value`&&!ne(e)&&c(d,e,null,m[e],a,r);`value`in m&&c(d,`value`,null,m.value,a),(f=m.onVnodeBeforeMount)&&xa(f,r,e)}_&&Ln(e,null,r,`beforeMount`);let v=Ui(i,g);v&&g.beforeEnter(d),o(d,t,n),((f=m&&m.onVnodeMounted)||v||_)&&Ri(()=>{try{f&&xa(f,r,e),v&&g.enter(d),_&&Ln(e,null,r,`mounted`)}finally{}},i)},te=(e,t,n,r,i)=>{if(n&&g(e,n),r)for(let t=0;t<r.length;t++)g(e,r[t]);if(i){let n=i.subTree;if(t===n||Yi(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;te(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},re=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++)v(null,e[l]=s?va(e[l]):_a(e[l]),t,n,r,i,a,o,s)},ie=(e,t,n,i,a,o,s)=>{let l=t.el=e.el,{patchFlag:u,dynamicChildren:d,dirs:f}=t;u|=e.patchFlag&16;let m=e.props||r,h=t.props||r,g;if(n&&Hi(n,!1),(g=h.onVnodeBeforeUpdate)&&xa(g,n,t,e),f&&Ln(t,e,n,`beforeUpdate`),n&&Hi(n,!0),(m.innerHTML&&h.innerHTML==null||m.textContent&&h.textContent==null)&&p(l,``),d?T(e.dynamicChildren,d,l,n,i,Vi(t,a),o):s||fe(e,t,l,null,n,i,Vi(t,a),o,!1),u>0){if(u&16)ae(l,m,h,n,a);else if(u&2&&m.class!==h.class&&c(l,`class`,null,h.class,a),u&4&&c(l,`style`,m.style,h.style,a),u&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let r=e[t],i=m[r],o=h[r];(o!==i||r===`value`)&&c(l,r,i,o,a,n)}}u&1&&e.children!==t.children&&p(l,t.children)}else !s&&d==null&&ae(l,m,h,n,a);((g=h.onVnodeUpdated)||f)&&Ri(()=>{g&&xa(g,n,t,e),f&&Ln(t,e,n,`updated`)},i)},T=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s];v(c,l,c.el&&(c.type===N||!ca(c,l)||c.shapeFlag&198)?m(c.el):n,null,r,i,a,o,!0)}},ae=(e,t,n,i,a)=>{if(t!==n){if(t!==r)for(let r in t)!ne(r)&&!(r in n)&&c(e,r,t[r],null,a,i);for(let r in n){if(ne(r))continue;let o=n[r],s=t[r];o!==s&&r!==`value`&&c(e,r,s,o,a,i)}`value`in n&&c(e,`value`,t.value,n.value,a)}},oe=(e,t,n,r,i,a,s,c,l)=>{let d=t.el=e?e.el:u(``),f=t.anchor=e?e.anchor:u(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(c=c?c.concat(h):h),e==null?(o(d,n,r),o(f,n,r),re(t.children||[],n,f,i,a,s,c,l)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(T(e.dynamicChildren,m,n,i,a,s,c),(t.key!=null||i&&t===i.subTree)&&Wi(e,t,!0)):fe(e,t,n,f,i,a,s,c,l)},se=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):ce(t,n,r,i,a,o,c):E(e,t,c)},ce=(e,t,n,r,i,a,o)=>{let s=e.component=wa(e,r,i);if(mr(e)&&(s.ctx.renderer=Te),Na(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,ue,o),!e.el){let r=s.subTree=L(Qi);b(null,r,t,n),e.placeholder=r.el}}else ue(s,e,t,n,i,a,o)},E=(e,t,n)=>{let r=t.component=e.component;if(gi(e,t,n))if(r.asyncDep&&!r.asyncResolved){de(r,t,n);return}else r.next=t,r.update();else t.el=e.el,r.vnode=t},ue=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=Ki(e);if(n){t&&(t.el=c.el,de(e,t,o)),n.asyncDep.then(()=>{Ri(()=>{e.isUnmounted||l()},i)});return}}let u=t,d;Hi(e,!1),t?(t.el=c.el,de(e,t,o)):t=c,n&&le(n),(d=t.props&&t.props.onVnodeBeforeUpdate)&&xa(d,s,t,c),Hi(e,!0);let f=pi(e),p=e.subTree;e.subTree=f,v(p,f,m(p.el),Se(p),e,i,a),t.el=f.el,u===null&&yi(e,f.el),r&&Ri(r,i),(d=t.props&&t.props.onVnodeUpdated)&&Ri(()=>xa(d,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=pr(t);if(Hi(e,!1),l&&le(l),!m&&(o=c&&c.onVnodeBeforeMount)&&xa(o,d,t),Hi(e,!0),s&&Ee){let t=()=>{e.subTree=pi(e),Ee(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=pi(e);v(null,o,n,r,e,i,a),t.el=o.el}if(u&&Ri(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;Ri(()=>xa(o,d,e),i)}(t.shapeFlag&256||d&&pr(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&Ri(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new Me(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>En(u),Hi(e,!0),l()},de=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,wi(e,t.props,r,n),Li(e,t.children,n),qe(),kn(e),Je()},fe=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,u=e?e.shapeFlag:0,d=t.children,{patchFlag:f,shapeFlag:m}=t;if(f>0){if(f&128){he(l,d,n,r,i,a,o,s,c);return}else if(f&256){me(l,d,n,r,i,a,o,s,c);return}}m&8?(u&16&&xe(l,i,a),d!==l&&p(n,d)):u&16?m&16?he(l,d,n,r,i,a,o,s,c):xe(l,i,a,!0):(u&8&&p(n,``),m&16&&re(d,n,r,i,a,o,s,c))},me=(e,t,n,r,a,o,s,c,l)=>{e||=i,t||=i;let u=e.length,d=t.length,f=Math.min(u,d),p;for(p=0;p<f;p++){let r=t[p]=l?va(t[p]):_a(t[p]);v(e[p],r,n,null,a,o,s,c,l)}u>d?xe(e,a,o,!0,!1,f):re(t,n,r,a,o,s,c,l,f)},he=(e,t,n,r,a,o,s,c,l)=>{let u=0,d=t.length,f=e.length-1,p=d-1;for(;u<=f&&u<=p;){let r=e[u],i=t[u]=l?va(t[u]):_a(t[u]);if(ca(r,i))v(r,i,n,null,a,o,s,c,l);else break;u++}for(;u<=f&&u<=p;){let r=e[f],i=t[p]=l?va(t[p]):_a(t[p]);if(ca(r,i))v(r,i,n,null,a,o,s,c,l);else break;f--,p--}if(u>f){if(u<=p){let e=p+1,i=e<d?t[e].el:r;for(;u<=p;)v(null,t[u]=l?va(t[u]):_a(t[u]),n,i,a,o,s,c,l),u++}}else if(u>p)for(;u<=f;)_e(e[u],a,o,!0),u++;else{let m=u,h=u,g=new Map;for(u=h;u<=p;u++){let e=t[u]=l?va(t[u]):_a(t[u]);e.key!=null&&g.set(e.key,u)}let _,y=0,b=p-h+1,x=!1,S=0,C=Array(b);for(u=0;u<b;u++)C[u]=0;for(u=m;u<=f;u++){let r=e[u];if(y>=b){_e(r,a,o,!0);continue}let i;if(r.key!=null)i=g.get(r.key);else for(_=h;_<=p;_++)if(C[_-h]===0&&ca(r,t[_])){i=_;break}i===void 0?_e(r,a,o,!0):(C[i-h]=u+1,i>=S?S=i:x=!0,v(r,t[i],n,null,a,o,s,c,l),y++)}let w=x?Gi(C):i;for(_=w.length-1,u=b-1;u>=0;u--){let e=h+u,i=t[e],f=t[e+1],p=e+1<d?f.el||Ji(f):r;C[u]===0?v(null,i,n,p,a,o,s,c,l):x&&(_<0||u!==w[_]?ge(i,n,p,2):_--)}}},ge=(e,t,n,r,i=null)=>{let{el:a,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6){ge(e.component.subTree,t,n,r);return}if(d&128){e.suspense.move(t,n,r);return}if(d&64){c.move(e,t,n,Te);return}if(c===N){o(a,t,n);for(let e=0;e<u.length;e++)ge(u[e],t,n,r);o(e.anchor,t,n);return}if(c===$i){S(e,t,n);return}if(r!==2&&d&1&&l)if(r===0)l.beforeEnter(a),o(a,t,n),Ri(()=>l.enter(a),i);else{let{leave:r,delayLeave:i,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?s(a):o(a,t,n)},d=()=>{a._isLeaving&&a[or](!0),r(a,()=>{u(),c&&c()})};i?i(a,u,d):d()}else o(a,t,n)},_e=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if(d===-2&&(i=!1),s!=null&&(qe(),dr(s,null,n,e,!0),Je()),p!=null&&(t.renderCache[p]=void 0),u&256){t.ctx.deactivate(e);return}let h=u&1&&f,g=!pr(e),_;if(g&&(_=o&&o.onVnodeBeforeUnmount)&&xa(_,t,e),u&6)be(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&Ln(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,Te,r):l&&!l.hasOnce&&(a!==N||d>0&&d&64)?xe(l,t,n,!1,!0):(a===N&&d&384||!i&&u&16)&&xe(c,t,n),r&&ve(e)}let v=m!=null&&p==null;(g&&(_=o&&o.onVnodeUnmounted)||h||v)&&Ri(()=>{_&&xa(_,t,e),h&&Ln(e,null,t,`unmounted`),v&&(e.el=null)},n)},ve=e=>{let{type:t,el:n,anchor:r,transition:i}=e;if(t===N){ye(n,r);return}if(t===$i){C(e);return}let a=()=>{s(n),i&&!i.persisted&&i.afterLeave&&i.afterLeave()};if(e.shapeFlag&1&&i&&!i.persisted){let{leave:t,delayLeave:r}=i,o=()=>t(n,a);r?r(e.el,a,o):o()}else a()},ye=(e,t)=>{let n;for(;e!==t;)n=h(e),s(e),e=n;s(t)},be=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;qi(c),qi(l),r&&le(r),i.stop(),a&&(a.flags|=8,_e(o,e,t,n)),s&&Ri(s,t),Ri(()=>{e.isUnmounted=!0},t)},xe=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)_e(e[o],t,n,r,i)},Se=e=>{if(e.shapeFlag&6)return Se(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=h(e.anchor||e.el),n=t&&t[qn];return n?h(n):t},Ce=!1,we=(e,t,n)=>{let r;e==null?t._vnode&&(_e(t._vnode,null,null,!0),r=t._vnode.component):v(t._vnode||null,e,t,null,null,null,n),t._vnode=e,Ce||=(Ce=!0,kn(r),An(),!1)},Te={p:v,um:_e,m:ge,r:ve,mt:ce,mc:re,pc:fe,pbc:T,n:Se,o:e},D,Ee;return t&&([D,Ee]=t(Te)),{render:we,hydrate:D,createApp:oi(we,D)}}function Vi({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function Hi({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Ui(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Wi(e,t,n=!1){let r=e.children,i=t.children;if(p(r)&&p(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=va(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&Wi(t,a)),a.type===Zi&&(a.patchFlag===-1&&(a=i[e]=va(a)),a.el=t.el),a.type===Qi&&!a.el&&(a.el=t.el)}}function Gi(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-- >0;)n[a]=o,o=t[o];return n}function Ki(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Ki(t)}function qi(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Ji(e){if(e.placeholder)return e.placeholder;let t=e.component;return t?Ji(t.subTree):null}var Yi=e=>e.__isSuspense;function Xi(e,t){t&&t.pendingBranch?p(e)?t.effects.push(...e):t.effects.push(e):On(e)}var N=Symbol.for(`v-fgt`),Zi=Symbol.for(`v-txt`),Qi=Symbol.for(`v-cmt`),$i=Symbol.for(`v-stc`),ea=[],ta=null;function P(e=!1){ea.push(ta=e?null:[])}function na(){ea.pop(),ta=ea[ea.length-1]||null}var ra=1;function ia(e,t=!1){ra+=e,e<0&&ta&&t&&(ta.hasOnce=!0)}function aa(e){return e.dynamicChildren=ra>0?ta||i:null,na(),ra>0&&ta&&ta.push(e),e}function F(e,t,n,r,i,a){return aa(I(e,t,n,r,i,a,!0))}function oa(e,t,n,r,i){return aa(L(e,t,n,r,i,!0))}function sa(e){return e?e.__v_isVNode===!0:!1}function ca(e,t){return e.type===t.type&&e.key===t.key}var la=({key:e})=>e??null,ua=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:v(e)||Zt(e)||_(e)?{i:Nn,r:e,k:t,f:!!n}:e);function I(e,t=null,n=null,r=0,i=null,a=e===N?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&la(t),ref:t&&ua(t),scopeId:Pn,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:Nn};return s?(ya(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=v(n)?8:16),ra>0&&!o&&ta&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&ta.push(c),c}var L=da;function da(e,t=null,n=null,r=0,i=null,a=!1){if((!e||e===Nr)&&(e=Qi),sa(e)){let r=pa(e,t,!0);return n&&ya(r,n),ra>0&&!a&&ta&&(r.shapeFlag&6?ta[ta.indexOf(e)]=r:ta.push(r)),r.patchFlag=-2,r}if(Ua(e)&&(e=e.__vccOpts),t){t=fa(t);let{class:e,style:n}=t;e&&!v(e)&&(t.class=ye(e)),b(n)&&(qt(n)&&!p(n)&&(n=l({},n)),t.style=me(n))}let o=v(e)?1:Yi(e)?128:Jn(e)?64:b(e)?4:_(e)?2:0;return I(e,t,n,r,i,o,a,!0)}function fa(e){return e?qt(e)||Si(e)?l({},e):e:null}function pa(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?ba(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&la(l),ref:t&&t.ref?n&&a?p(a)?a.concat(ua(t)):[a,ua(t)]:ua(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==N?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&pa(e.ssContent),ssFallback:e.ssFallback&&pa(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return c&&r&&sr(u,c.clone(u)),u}function ma(e=` `,t=0){return L(Zi,null,e,t)}function ha(e,t){let n=L($i,null,e);return n.staticCount=t,n}function ga(e=``,t=!1){return t?(P(),oa(Qi,null,e)):L(Qi,null,e)}function _a(e){return e==null||typeof e==`boolean`?L(Qi):p(e)?L(N,null,e.slice()):sa(e)?va(e):L(Zi,null,String(e))}function va(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:pa(e)}function ya(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(p(t))n=16;else if(typeof t==`object`)if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),ya(e,n()),n._c&&(n._d=!0));return}else{n=32;let r=t._;!r&&!Si(t)?t._ctx=Nn:r===3&&Nn&&(Nn.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else _(t)?(t={default:t,_ctx:Nn},n=32):(t=String(t),r&64?(n=16,t=[ma(t)]):n=8);e.children=t,e.shapeFlag|=n}function ba(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=ye([t.class,r.class]));else if(e===`style`)t.style=me([t.style,r.style]);else if(s(e)){let n=t[e],i=r[e];i&&n!==i&&!(p(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!c(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function xa(e,t,n,r=null){mn(e,t,7,[n,r])}var Sa=ii(),Ca=0;function wa(e,t,n){let i=e.type,a=(t?t.appContext:e.appContext)||Sa,o={uid:Ca++,vnode:e,type:i,parent:t,appContext:a,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new ke(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(a.provides),ids:t?t.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Oi(i,a),emitsOptions:di(i,a),emit:null,emitted:null,propsDefaults:r,inheritAttrs:i.inheritAttrs,ctx:r,data:r,props:r,attrs:r,slots:r,refs:r,setupState:r,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=t?t.root:o,o.emit=li.bind(null,o),e.ce&&e.ce(o),o}var Ta=null,Ea=()=>Ta||Nn,Da,Oa;{let e=pe(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};Da=t(`__VUE_INSTANCE_SETTERS__`,e=>Ta=e),Oa=t(`__VUE_SSR_SETTERS__`,e=>Ma=e)}var ka=e=>{let t=Ta;return Da(e),e.scope.on(),()=>{e.scope.off(),Da(t)}},Aa=()=>{Ta&&Ta.scope.off(),Da(null)};function ja(e){return e.vnode.shapeFlag&4}var Ma=!1;function Na(e,t=!1,n=!1){t&&Oa(t);let{props:r,children:i}=e.vnode,a=ja(e);Ci(e,r,a,t),Ii(e,i,n||t);let o=a?Pa(e,t):void 0;return t&&Oa(!1),o}function Pa(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Vr);let{setup:r}=n;if(r){qe();let n=e.setupContext=r.length>1?Ba(e):null,i=ka(e),a=pn(r,e,0,[e.props,n]),o=x(a);if(Je(),i(),(o||e.sp)&&!pr(e)&&cr(e),o){if(a.then(Aa,Aa),t)return a.then(n=>{Fa(e,n,t)}).catch(t=>{hn(t,e,0)});e.asyncDep=a}else Fa(e,a,t)}else Ra(e,t)}function Fa(e,t,n){_(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:b(t)&&(e.setupState=rn(t)),Ra(e,n)}var Ia,La;function Ra(e,t,n){let r=e.type;if(!e.render){if(!t&&Ia&&!r.render){let t=r.template||Jr(e).template;if(t){let{isCustomElement:n,compilerOptions:i}=e.appContext.config,{delimiters:a,compilerOptions:o}=r;r.render=Ia(t,l(l({isCustomElement:n,delimiters:a},i),o))}}e.render=r.render||a,La&&La(e)}{let t=ka(e);qe();try{Wr(e)}finally{Je(),t()}}}var za={get(e,t){return it(e,`get`,``),e[t]}};function Ba(e){return{attrs:new Proxy(e.attrs,za),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function Va(e){return e.exposed?e.exposeProxy||=new Proxy(rn(Jt(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in zr)return zr[n](e)},has(e,t){return t in e||t in zr}}):e.proxy}function Ha(e,t=!0){return _(e)?e.displayName||e.name:e.name||t&&e.__name}function Ua(e){return _(e)&&`__vccOpts`in e}var Wa=(e,t)=>on(e,t,Ma);function Ga(e,t,n){try{ia(-1);let r=arguments.length;return r===2?b(t)&&!p(t)?sa(t)?L(e,null,[t]):L(e,t):L(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&sa(n)&&(n=[n]),L(e,t,n))}finally{ia(1)}}var Ka=`3.5.32`,qa=void 0,Ja=typeof window<`u`&&window.trustedTypes;if(Ja)try{qa=Ja.createPolicy(`vue`,{createHTML:e=>e})}catch{}var Ya=qa?e=>qa.createHTML(e):e=>e,Xa=`http://www.w3.org/2000/svg`,Za=`http://www.w3.org/1998/Math/MathML`,Qa=typeof document<`u`?document:null,$a=Qa&&Qa.createElement(`template`),eo={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?Qa.createElementNS(Xa,e):t===`mathml`?Qa.createElementNS(Za,e):n?Qa.createElement(e,{is:n}):Qa.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>Qa.createTextNode(e),createComment:e=>Qa.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Qa.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),!(i===a||!(i=i.nextSibling)););else{$a.innerHTML=Ya(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=$a.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},to=Symbol(`_vtc`);function no(e,t,n){let r=e[to];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}var ro=Symbol(`_vod`),io=Symbol(`_vsh`),ao=Symbol(``),oo=/(?:^|;)\s*display\s*:/;function so(e,t,n){let r=e.style,i=v(n),a=!1;if(n&&!i){if(t)if(v(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??lo(r,t,``)}else for(let e in t)n[e]??lo(r,e,``);for(let e in n)e===`display`&&(a=!0),lo(r,e,n[e])}else if(i){if(t!==n){let e=r[ao];e&&(n+=`;`+e),r.cssText=n,a=oo.test(n)}}else t&&e.removeAttribute(`style`);ro in e&&(e[ro]=a?r.display:``,e[io]&&(r.display=`none`))}var co=/\s*!important$/;function lo(e,t,n){if(p(n))n.forEach(n=>lo(e,t,n));else if(n??=``,t.startsWith(`--`))e.setProperty(t,n);else{let r=po(e,t);co.test(n)?e.setProperty(oe(r),n.replace(co,``),`important`):e[r]=n}}var uo=[`Webkit`,`Moz`,`ms`],fo={};function po(e,t){let n=fo[t];if(n)return n;let r=T(t);if(r!==`filter`&&r in e)return fo[t]=r;r=se(r);for(let n=0;n<uo.length;n++){let i=uo[n]+r;if(i in e)return fo[t]=i}return t}var mo=`http://www.w3.org/1999/xlink`;function ho(e,t,n,r,i,a=xe(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(mo,t.slice(6,t.length)):e.setAttributeNS(mo,t,n):n==null||a&&!Se(n)?e.removeAttribute(t):e.setAttribute(t,a?``:y(n)?String(n):n)}function go(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?Ya(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);(r!==i||!(`_value`in e))&&(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=Se(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function _o(e,t,n,r){e.addEventListener(t,n,r)}function vo(e,t,n,r){e.removeEventListener(t,n,r)}var yo=Symbol(`_vei`);function bo(e,t,n,r,i=null){let a=e[yo]||(e[yo]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=So(t);r?_o(e,n,a[t]=Eo(r,i),s):o&&(vo(e,n,o,s),a[t]=void 0)}}var xo=/(?:Once|Passive|Capture)$/;function So(e){let t;if(xo.test(e)){t={};let n;for(;n=e.match(xo);)e=e.slice(0,e.length-n[0].length),t[n[0].toLowerCase()]=!0}return[e[2]===`:`?e.slice(3):oe(e.slice(2)),t]}var Co=0,wo=Promise.resolve(),To=()=>Co||=(wo.then(()=>Co=0),Date.now());function Eo(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;mn(Do(e,n.value),t,5,[e])};return n.value=e,n.attached=To(),n}function Do(e,t){if(p(t)){let n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(e=>t=>!t._stopped&&e&&e(t))}else return t}var Oo=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,ko=(e,t,n,r,i,a)=>{let o=i===`svg`;t===`class`?no(e,r,o):t===`style`?so(e,n,r):s(t)?c(t)||bo(e,t,n,r,a):(t[0]===`.`?(t=t.slice(1),!0):t[0]===`^`?(t=t.slice(1),!1):Ao(e,t,r,o))?(go(e,t,r),!e.tagName.includes(`-`)&&(t===`value`||t===`checked`||t===`selected`)&&ho(e,t,r,o,a,t!==`value`)):e._isVueCE&&(jo(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!v(r)))?go(e,T(t),r,a,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),ho(e,t,r,o))};function Ao(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&Oo(t)&&_(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return Oo(t)&&v(n)?!1:t in e}function jo(e,t){let n=e._def.props;if(!n)return!1;let r=T(t);return Array.isArray(n)?n.some(e=>T(e)===r):Object.keys(n).some(e=>T(e)===r)}var Mo=[`ctrl`,`shift`,`alt`,`meta`],No={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>Mo.some(n=>e[`${n}Key`]&&!t.includes(n))},Po=(e,t)=>{if(!e)return e;let n=e._withMods||={},r=t.join(`.`);return n[r]||(n[r]=((n,...r)=>{for(let e=0;e<t.length;e++){let r=No[t[e]];if(r&&r(n,t))return}return e(n,...r)}))},Fo=l({patchProp:ko},eo),Io;function Lo(){return Io||=zi(Fo)}var Ro=((...e)=>{let t=Lo().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=Bo(e);if(!r)return;let i=t._component;!_(i)&&!i.render&&!i.template&&(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,zo(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function zo(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function Bo(e){return v(e)?document.querySelector(e):e}var Vo=`/site-web/assets/babelio-DTnLLqQM.svg`,Ho=`/site-web/assets/geocaching-RborlvXY.svg`,Uo=`data:image/svg+xml,%3csvg%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%20width='2500'%20height='2500'%3e%3cpath%20d='M0%200h16v16H0z'%20fill='%23fc4c02'/%3e%3cg%20fill='%23fff'%20fill-rule='evenodd'%3e%3cpath%20d='M6.9%208.8l2.5%204.5%202.4-4.5h-1.5l-.9%201.7-1-1.7z'%20opacity='.6'/%3e%3cpath%20d='M7.2%202.5l3.1%206.3H4zm0%203.8l1.2%202.5H5.9z'/%3e%3c/g%3e%3c/svg%3e`,Wo=`data:image/svg+xml,%3csvg%20height='1756'%20viewBox='5.24%2013.434%2054.049%2037.945'%20width='2500'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='m41.272%2031.81c-4.942-2.641-9.674-5.069-14.511-7.604v15.165c5.09-2.767%2010.455-5.301%2014.532-7.561z'%20fill='%23fff'/%3e%3cpath%20d='m41.272%2031.81c-4.942-2.641-14.511-7.604-14.511-7.604l12.758%208.575c.001%200-2.324%201.289%201.753-.971z'%20fill='%23e8e0e0'/%3e%3cpath%20d='m27.691%2051.242c-10.265-.189-13.771-.359-15.926-.803-1.458-.295-2.725-.95-3.654-1.9-.718-.719-1.289-1.816-1.732-3.338-.38-1.268-.528-2.323-.739-4.9-.323-5.816-.4-10.571%200-15.884.33-2.934.49-6.417%202.682-8.449%201.035-.951%202.239-1.563%203.591-1.816%202.112-.401%2011.11-.718%2020.425-.718%209.294%200%2018.312.317%2020.426.718%201.689.317%203.273%201.267%204.203%202.492%202%203.146%202.035%207.058%202.238%2010.118.084%201.458.084%209.737%200%2011.195-.316%204.836-.57%206.547-1.288%208.321-.444%201.12-.823%201.711-1.479%202.366a7.085%207.085%200%200%201%20-3.76%201.922c-8.883.668-16.426.813-24.987.676zm13.603-19.432c-4.942-2.641-9.674-5.09-14.511-7.625v15.166c5.09-2.767%2010.456-5.302%2014.532-7.562z'%20fill='%23cd201f'/%3e%3c/svg%3e`,Go={class:`px-4 md:px-12 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6`},Ko={class:`flex flex-wrap justify-center items-center gap-4 md:gap-6`},qo=[`href`],Jo=[`src`,`alt`],Yo=j({__name:`FooterComponent`,setup(e){let t=[{name:`YouTube`,href:`https://www.youtube.com/@NiveauSup%C3%A9rieurNS`,icon:Wo},{name:`Strava`,href:`https://www.strava.com/athletes/186685638`,icon:Uo},{name:`Babelio`,href:`https://www.babelio.com/monprofil.php?id_user=2457762`,icon:Vo},{name:`Geocaching`,href:`https://www.geocaching.com/p/?guid=58ce5911-5ad0-4e26-a698-23e4ce3bdf78`,icon:Ho}];return(e,n)=>(P(),F(N,null,[n[2]||=I(`div`,{class:`separator h-px mx-16`},null,-1),I(`footer`,Go,[n[0]||=I(`span`,{class:`text-center`},` Suivez-moi sur les plateformes !`,-1),I(`div`,Ko,[(P(),F(N,null,M(t,e=>I(`a`,{key:e.name,href:e.href,target:`_blank`,rel:`noopener noreferrer`,class:`flex items-center gap-2 opacity-80 hover:opacity-100 transition`},[I(`img`,{src:e.icon,alt:e.name,class:`h-6 w-auto rounded-sm`},null,8,Jo),ma(` `+D(e.name),1)],8,qo)),64))]),n[1]||=I(`div`,{class:`flex flex-col md:flex-row items-center gap-4 text-center md:text-right`},[I(`span`,null,` Mail de contact : niveausuperieurns@gmail.com`),I(`img`,{src:`/site-web/assets/niveauSuperieurLogo-B64ZhEiZ.png`,alt:`Logo`,class:`h-10 w-auto opacity-80 hover:opacity-100 transition`})],-1)])],64))}}),Xo=typeof document<`u`;function Zo(e){return typeof e==`object`||`displayName`in e||`props`in e||`__vccOpts`in e}function Qo(e){return e.__esModule||e[Symbol.toStringTag]===`Module`||e.default&&Zo(e.default)}var R=Object.assign;function $o(e,t){let n={};for(let r in t){let i=t[r];n[r]=ts(i)?i.map(e):e(i)}return n}var es=()=>{},ts=Array.isArray;function ns(e,t){let n={};for(let r in e)n[r]=r in t?t[r]:e[r];return n}var z=function(e){return e[e.MATCHER_NOT_FOUND=1]=`MATCHER_NOT_FOUND`,e[e.NAVIGATION_GUARD_REDIRECT=2]=`NAVIGATION_GUARD_REDIRECT`,e[e.NAVIGATION_ABORTED=4]=`NAVIGATION_ABORTED`,e[e.NAVIGATION_CANCELLED=8]=`NAVIGATION_CANCELLED`,e[e.NAVIGATION_DUPLICATED=16]=`NAVIGATION_DUPLICATED`,e}({}),rs=Symbol(``);z.MATCHER_NOT_FOUND,z.NAVIGATION_GUARD_REDIRECT,z.NAVIGATION_ABORTED,z.NAVIGATION_CANCELLED,z.NAVIGATION_DUPLICATED;function is(e,t){return R(Error(),{type:e,[rs]:!0},t)}function as(e,t){return e instanceof Error&&rs in e&&(t==null||!!(e.type&t))}var os=Symbol(``),ss=Symbol(``),cs=Symbol(``),ls=Symbol(``),us=Symbol(``);function ds(){return zn(cs)}function fs(e){return zn(ls)}var ps=/#/g,ms=/&/g,hs=/\//g,gs=/=/g,_s=/\?/g,vs=/\+/g,ys=/%5B/g,bs=/%5D/g,xs=/%5E/g,Ss=/%60/g,Cs=/%7B/g,ws=/%7C/g,Ts=/%7D/g,Es=/%20/g;function Ds(e){return e==null?``:encodeURI(``+e).replace(ws,`|`).replace(ys,`[`).replace(bs,`]`)}function Os(e){return Ds(e).replace(Cs,`{`).replace(Ts,`}`).replace(xs,`^`)}function ks(e){return Ds(e).replace(vs,`%2B`).replace(Es,`+`).replace(ps,`%23`).replace(ms,`%26`).replace(Ss,"`").replace(Cs,`{`).replace(Ts,`}`).replace(xs,`^`)}function As(e){return ks(e).replace(gs,`%3D`)}function js(e){return Ds(e).replace(ps,`%23`).replace(_s,`%3F`)}function Ms(e){return js(e).replace(hs,`%2F`)}function Ns(e){if(e==null)return null;try{return decodeURIComponent(``+e)}catch{}return``+e}var Ps=/\/$/,Fs=e=>e.replace(Ps,``);function Is(e,t,n=`/`){let r,i={},a=``,o=``,s=t.indexOf(`#`),c=t.indexOf(`?`);return c=s>=0&&c>s?-1:c,c>=0&&(r=t.slice(0,c),a=t.slice(c,s>0?s:t.length),i=e(a.slice(1))),s>=0&&(r||=t.slice(0,s),o=t.slice(s,t.length)),r=Ws(r??t,n),{fullPath:r+a+o,path:r,query:i,hash:Ns(o)}}function Ls(e,t){let n=t.query?e(t.query):``;return t.path+(n&&`?`)+n+(t.hash||``)}function Rs(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||`/`}function zs(e,t,n){let r=t.matched.length-1,i=n.matched.length-1;return r>-1&&r===i&&Bs(t.matched[r],n.matched[i])&&Vs(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function Bs(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function Vs(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!Hs(e[n],t[n]))return!1;return!0}function Hs(e,t){return ts(e)?Us(e,t):ts(t)?Us(t,e):(e&&e.valueOf())===(t&&t.valueOf())}function Us(e,t){return ts(t)?e.length===t.length&&e.every((e,n)=>e===t[n]):e.length===1&&e[0]===t}function Ws(e,t){if(e.startsWith(`/`))return e;if(!e)return t;let n=t.split(`/`),r=e.split(`/`),i=r[r.length-1];(i===`..`||i===`.`)&&r.push(``);let a=n.length-1,o,s;for(o=0;o<r.length;o++)if(s=r[o],s!==`.`)if(s===`..`)a>1&&a--;else break;return n.slice(0,a).join(`/`)+`/`+r.slice(o).join(`/`)}var Gs={path:`/`,name:void 0,params:{},query:{},hash:``,fullPath:`/`,matched:[],meta:{},redirectedFrom:void 0},Ks=function(e){return e.pop=`pop`,e.push=`push`,e}({}),qs=function(e){return e.back=`back`,e.forward=`forward`,e.unknown=``,e}({});function Js(e){if(!e)if(Xo){let t=document.querySelector(`base`);e=t&&t.getAttribute(`href`)||`/`,e=e.replace(/^\w+:\/\/[^\/]+/,``)}else e=`/`;return e[0]!==`/`&&e[0]!==`#`&&(e=`/`+e),Fs(e)}var Ys=/^[^#]+#/;function Xs(e,t){return e.replace(Ys,`#`)+t}function Zs(e,t){let n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}var Qs=()=>({left:window.scrollX,top:window.scrollY});function $s(e){let t;if(`el`in e){let n=e.el,r=typeof n==`string`&&n.startsWith(`#`),i=typeof n==`string`?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;t=Zs(i,e)}else t=e;`scrollBehavior`in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left==null?window.scrollX:t.left,t.top==null?window.scrollY:t.top)}function ec(e,t){return(history.state?history.state.position-t:-1)+e}var tc=new Map;function nc(e,t){tc.set(e,t)}function rc(e){let t=tc.get(e);return tc.delete(e),t}function ic(e){return typeof e==`string`||e&&typeof e==`object`}function ac(e){return typeof e==`string`||typeof e==`symbol`}function oc(e){let t={};if(e===``||e===`?`)return t;let n=(e[0]===`?`?e.slice(1):e).split(`&`);for(let e=0;e<n.length;++e){let r=n[e].replace(vs,` `),i=r.indexOf(`=`),a=Ns(i<0?r:r.slice(0,i)),o=i<0?null:Ns(r.slice(i+1));if(a in t){let e=t[a];ts(e)||(e=t[a]=[e]),e.push(o)}else t[a]=o}return t}function sc(e){let t=``;for(let n in e){let r=e[n];if(n=As(n),r==null){r!==void 0&&(t+=(t.length?`&`:``)+n);continue}(ts(r)?r.map(e=>e&&ks(e)):[r&&ks(r)]).forEach(e=>{e!==void 0&&(t+=(t.length?`&`:``)+n,e!=null&&(t+=`=`+e))})}return t}function cc(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[n]=ts(r)?r.map(e=>e==null?null:``+e):r==null?r:``+r)}return t}function lc(){let e=[];function t(t){return e.push(t),()=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function uc(e,t,n,r,i,a=e=>e()){let o=r&&(r.enterCallbacks[i]=r.enterCallbacks[i]||[]);return()=>new Promise((s,c)=>{let l=e=>{e===!1?c(is(z.NAVIGATION_ABORTED,{from:n,to:t})):e instanceof Error?c(e):ic(e)?c(is(z.NAVIGATION_GUARD_REDIRECT,{from:t,to:e})):(o&&r.enterCallbacks[i]===o&&typeof e==`function`&&o.push(e),s())},u=a(()=>e.call(r&&r.instances[i],t,n,l)),d=Promise.resolve(u);e.length<3&&(d=d.then(l)),d.catch(e=>c(e))})}function dc(e,t,n,r,i=e=>e()){let a=[];for(let o of e)for(let e in o.components){let s=o.components[e];if(!(t!==`beforeRouteEnter`&&!o.instances[e]))if(Zo(s)){let c=(s.__vccOpts||s)[t];c&&a.push(uc(c,n,r,o,e,i))}else{let c=s();a.push(()=>c.then(a=>{if(!a)throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);let s=Qo(a)?a.default:a;o.mods[e]=a,o.components[e]=s;let c=(s.__vccOpts||s)[t];return c&&uc(c,n,r,o,e,i)()}))}}return a}function fc(e,t){let n=[],r=[],i=[],a=Math.max(t.matched.length,e.matched.length);for(let o=0;o<a;o++){let a=t.matched[o];a&&(e.matched.find(e=>Bs(e,a))?r.push(a):n.push(a));let s=e.matched[o];s&&(t.matched.find(e=>Bs(e,s))||i.push(s))}return[n,r,i]}var pc=()=>location.protocol+`//`+location.host;function mc(e,t){let{pathname:n,search:r,hash:i}=t,a=e.indexOf(`#`);if(a>-1){let t=i.includes(e.slice(a))?e.slice(a).length:1,n=i.slice(t);return n[0]!==`/`&&(n=`/`+n),Rs(n,``)}return Rs(n,e)+r+i}function hc(e,t,n,r){let i=[],a=[],o=null,s=({state:a})=>{let s=mc(e,location),c=n.value,l=t.value,u=0;if(a){if(n.value=s,t.value=a,o&&o===c){o=null;return}u=l?a.position-l.position:0}else r(s);i.forEach(e=>{e(n.value,c,{delta:u,type:Ks.pop,direction:u?u>0?qs.forward:qs.back:qs.unknown})})};function c(){o=n.value}function l(e){i.push(e);let t=()=>{let t=i.indexOf(e);t>-1&&i.splice(t,1)};return a.push(t),t}function u(){if(document.visibilityState===`hidden`){let{history:e}=window;if(!e.state)return;e.replaceState(R({},e.state,{scroll:Qs()}),``)}}function d(){for(let e of a)e();a=[],window.removeEventListener(`popstate`,s),window.removeEventListener(`pagehide`,u),document.removeEventListener(`visibilitychange`,u)}return window.addEventListener(`popstate`,s),window.addEventListener(`pagehide`,u),document.addEventListener(`visibilitychange`,u),{pauseListeners:c,listen:l,destroy:d}}function gc(e,t,n,r=!1,i=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length,scroll:i?Qs():null}}function _c(e){let{history:t,location:n}=window,r={value:mc(e,n)},i={value:t.state};i.value||a(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function a(r,a,o){let s=e.indexOf(`#`),c=s>-1?(n.host&&document.querySelector(`base`)?e:e.slice(s))+r:pc()+e+r;try{t[o?`replaceState`:`pushState`](a,``,c),i.value=a}catch(e){console.error(e),n[o?`replace`:`assign`](c)}}function o(e,n){a(e,R({},t.state,gc(i.value.back,e,i.value.forward,!0),n,{position:i.value.position}),!0),r.value=e}function s(e,n){let o=R({},i.value,t.state,{forward:e,scroll:Qs()});a(o.current,o,!0),a(e,R({},gc(r.value,e,null),{position:o.position+1},n),!1),r.value=e}return{location:r,state:i,push:s,replace:o}}function vc(e){e=Js(e);let t=_c(e),n=hc(e,t.state,t.location,t.replace);function r(e,t=!0){t||n.pauseListeners(),history.go(e)}let i=R({location:``,base:e,go:r,createHref:Xs.bind(null,e)},t,n);return Object.defineProperty(i,`location`,{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(i,`state`,{enumerable:!0,get:()=>t.state.value}),i}function yc(e){return e=location.host?e||location.pathname+location.search:``,e.includes(`#`)||(e+=`#`),vc(e)}var bc=function(e){return e[e.Static=0]=`Static`,e[e.Param=1]=`Param`,e[e.Group=2]=`Group`,e}({}),B=function(e){return e[e.Static=0]=`Static`,e[e.Param=1]=`Param`,e[e.ParamRegExp=2]=`ParamRegExp`,e[e.ParamRegExpEnd=3]=`ParamRegExpEnd`,e[e.EscapeNext=4]=`EscapeNext`,e}(B||{}),xc={type:bc.Static,value:``},Sc=/[a-zA-Z0-9_]/;function Cc(e){if(!e)return[[]];if(e===`/`)return[[xc]];if(!e.startsWith(`/`))throw Error(`Invalid path "${e}"`);function t(e){throw Error(`ERR (${n})/"${l}": ${e}`)}let n=B.Static,r=n,i=[],a;function o(){a&&i.push(a),a=[]}let s=0,c,l=``,u=``;function d(){l&&=(n===B.Static?a.push({type:bc.Static,value:l}):n===B.Param||n===B.ParamRegExp||n===B.ParamRegExpEnd?(a.length>1&&(c===`*`||c===`+`)&&t(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`),a.push({type:bc.Param,value:l,regexp:u,repeatable:c===`*`||c===`+`,optional:c===`*`||c===`?`})):t(`Invalid state to consume buffer`),``)}function f(){l+=c}for(;s<e.length;){if(c=e[s++],c===`\\`&&n!==B.ParamRegExp){r=n,n=B.EscapeNext;continue}switch(n){case B.Static:c===`/`?(l&&d(),o()):c===`:`?(d(),n=B.Param):f();break;case B.EscapeNext:f(),n=r;break;case B.Param:c===`(`?n=B.ParamRegExp:Sc.test(c)?f():(d(),n=B.Static,c!==`*`&&c!==`?`&&c!==`+`&&s--);break;case B.ParamRegExp:c===`)`?u[u.length-1]==`\\`?u=u.slice(0,-1)+c:n=B.ParamRegExpEnd:u+=c;break;case B.ParamRegExpEnd:d(),n=B.Static,c!==`*`&&c!==`?`&&c!==`+`&&s--,u=``;break;default:t(`Unknown state`);break}}return n===B.ParamRegExp&&t(`Unfinished custom RegExp for param "${l}"`),d(),o(),i}var wc=`[^/]+?`,Tc={sensitive:!1,strict:!1,start:!0,end:!0},Ec=function(e){return e[e._multiplier=10]=`_multiplier`,e[e.Root=90]=`Root`,e[e.Segment=40]=`Segment`,e[e.SubSegment=30]=`SubSegment`,e[e.Static=40]=`Static`,e[e.Dynamic=20]=`Dynamic`,e[e.BonusCustomRegExp=10]=`BonusCustomRegExp`,e[e.BonusWildcard=-50]=`BonusWildcard`,e[e.BonusRepeatable=-20]=`BonusRepeatable`,e[e.BonusOptional=-8]=`BonusOptional`,e[e.BonusStrict=.7000000000000001]=`BonusStrict`,e[e.BonusCaseSensitive=.25]=`BonusCaseSensitive`,e}(Ec||{}),Dc=/[.+*?^${}()[\]/\\]/g;function Oc(e,t){let n=R({},Tc,t),r=[],i=n.start?`^`:``,a=[];for(let t of e){let e=t.length?[]:[Ec.Root];n.strict&&!t.length&&(i+=`/`);for(let r=0;r<t.length;r++){let o=t[r],s=Ec.Segment+(n.sensitive?Ec.BonusCaseSensitive:0);if(o.type===bc.Static)r||(i+=`/`),i+=o.value.replace(Dc,`\\$&`),s+=Ec.Static;else if(o.type===bc.Param){let{value:e,repeatable:n,optional:c,regexp:l}=o;a.push({name:e,repeatable:n,optional:c});let u=l||wc;if(u!==wc){s+=Ec.BonusCustomRegExp;try{RegExp(`(${u})`)}catch(t){throw Error(`Invalid custom RegExp for param "${e}" (${u}): `+t.message)}}let d=n?`((?:${u})(?:/(?:${u}))*)`:`(${u})`;r||(d=c&&t.length<2?`(?:/${d})`:`/`+d),c&&(d+=`?`),i+=d,s+=Ec.Dynamic,c&&(s+=Ec.BonusOptional),n&&(s+=Ec.BonusRepeatable),u===`.*`&&(s+=Ec.BonusWildcard)}e.push(s)}r.push(e)}if(n.strict&&n.end){let e=r.length-1;r[e][r[e].length-1]+=Ec.BonusStrict}n.strict||(i+=`/?`),n.end?i+=`$`:n.strict&&!i.endsWith(`/`)&&(i+=`(?:/|$)`);let o=new RegExp(i,n.sensitive?``:`i`);function s(e){let t=e.match(o),n={};if(!t)return null;for(let e=1;e<t.length;e++){let r=t[e]||``,i=a[e-1];n[i.name]=r&&i.repeatable?r.split(`/`):r}return n}function c(t){let n=``,r=!1;for(let i of e){(!r||!n.endsWith(`/`))&&(n+=`/`),r=!1;for(let e of i)if(e.type===bc.Static)n+=e.value;else if(e.type===bc.Param){let{value:a,repeatable:o,optional:s}=e,c=a in t?t[a]:``;if(ts(c)&&!o)throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);let l=ts(c)?c.join(`/`):c;if(!l)if(s)i.length<2&&(n.endsWith(`/`)?n=n.slice(0,-1):r=!0);else throw Error(`Missing required param "${a}"`);n+=l}}return n||`/`}return{re:o,score:r,keys:a,parse:s,stringify:c}}function kc(e,t){let n=0;for(;n<e.length&&n<t.length;){let r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===Ec.Static+Ec.Segment?-1:1:e.length>t.length?t.length===1&&t[0]===Ec.Static+Ec.Segment?1:-1:0}function Ac(e,t){let n=0,r=e.score,i=t.score;for(;n<r.length&&n<i.length;){let e=kc(r[n],i[n]);if(e)return e;n++}if(Math.abs(i.length-r.length)===1){if(jc(r))return 1;if(jc(i))return-1}return i.length-r.length}function jc(e){let t=e[e.length-1];return e.length>0&&t[t.length-1]<0}var Mc={strict:!1,end:!0,sensitive:!1};function Nc(e,t,n){let r=R(Oc(Cc(e.path),n),{record:e,parent:t,children:[],alias:[]});return t&&!r.record.aliasOf==!t.record.aliasOf&&t.children.push(r),r}function Pc(e,t){let n=[],r=new Map;t=ns(Mc,t);function i(e){return r.get(e)}function a(e,n,r){let i=!r,s=Ic(e);s.aliasOf=r&&r.record;let l=ns(t,e),u=[s];if(`alias`in e){let t=typeof e.alias==`string`?[e.alias]:e.alias;for(let e of t)u.push(Ic(R({},s,{components:r?r.record.components:s.components,path:e,aliasOf:r?r.record:s})))}let d,f;for(let t of u){let{path:u}=t;if(n&&u[0]!==`/`){let e=n.record.path,r=e[e.length-1]===`/`?``:`/`;t.path=n.record.path+(u&&r+u)}if(d=Nc(t,n,l),r?r.alias.push(d):(f||=d,f!==d&&f.alias.push(d),i&&e.name&&!Rc(d)&&o(e.name)),Hc(d)&&c(d),s.children){let e=s.children;for(let t=0;t<e.length;t++)a(e[t],d,r&&r.children[t])}r||=d}return f?()=>{o(f)}:es}function o(e){if(ac(e)){let t=r.get(e);t&&(r.delete(e),n.splice(n.indexOf(t),1),t.children.forEach(o),t.alias.forEach(o))}else{let t=n.indexOf(e);t>-1&&(n.splice(t,1),e.record.name&&r.delete(e.record.name),e.children.forEach(o),e.alias.forEach(o))}}function s(){return n}function c(e){let t=Bc(e,n);n.splice(t,0,e),e.record.name&&!Rc(e)&&r.set(e.record.name,e)}function l(e,t){let i,a={},o,s;if(`name`in e&&e.name){if(i=r.get(e.name),!i)throw is(z.MATCHER_NOT_FOUND,{location:e});s=i.record.name,a=R(Fc(t.params,i.keys.filter(e=>!e.optional).concat(i.parent?i.parent.keys.filter(e=>e.optional):[]).map(e=>e.name)),e.params&&Fc(e.params,i.keys.map(e=>e.name))),o=i.stringify(a)}else if(e.path!=null)o=e.path,i=n.find(e=>e.re.test(o)),i&&(a=i.parse(o),s=i.record.name);else{if(i=t.name?r.get(t.name):n.find(e=>e.re.test(t.path)),!i)throw is(z.MATCHER_NOT_FOUND,{location:e,currentLocation:t});s=i.record.name,a=R({},t.params,e.params),o=i.stringify(a)}let c=[],l=i;for(;l;)c.unshift(l.record),l=l.parent;return{name:s,path:o,params:a,matched:c,meta:zc(c)}}e.forEach(e=>a(e));function u(){n.length=0,r.clear()}return{addRoute:a,resolve:l,removeRoute:o,clearRoutes:u,getRoutes:s,getRecordMatcher:i}}function Fc(e,t){let n={};for(let r of t)r in e&&(n[r]=e[r]);return n}function Ic(e){let t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:Lc(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:`components`in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,`mods`,{value:{}}),t}function Lc(e){let t={},n=e.props||!1;if(`component`in e)t.default=n;else for(let r in e.components)t[r]=typeof n==`object`?n[r]:n;return t}function Rc(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function zc(e){return e.reduce((e,t)=>R(e,t.meta),{})}function Bc(e,t){let n=0,r=t.length;for(;n!==r;){let i=n+r>>1;Ac(e,t[i])<0?r=i:n=i+1}let i=Vc(e);return i&&(r=t.lastIndexOf(i,r-1)),r}function Vc(e){let t=e;for(;t=t.parent;)if(Hc(t)&&Ac(e,t)===0)return t}function Hc({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function Uc(e){let t=zn(cs),n=zn(ls),r=Wa(()=>{let n=A(e.to);return t.resolve(n)}),i=Wa(()=>{let{matched:e}=r.value,{length:t}=e,i=e[t-1],a=n.matched;if(!i||!a.length)return-1;let o=a.findIndex(Bs.bind(null,i));if(o>-1)return o;let s=Jc(e[t-2]);return t>1&&Jc(i)===s&&a[a.length-1].path!==s?a.findIndex(Bs.bind(null,e[t-2])):o}),a=Wa(()=>i.value>-1&&qc(n.params,r.value.params)),o=Wa(()=>i.value>-1&&i.value===n.matched.length-1&&Vs(n.params,r.value.params));function s(n={}){if(Kc(n)){let n=t[A(e.replace)?`replace`:`push`](A(e.to)).catch(es);return e.viewTransition&&typeof document<`u`&&`startViewTransition`in document&&document.startViewTransition(()=>n),n}return Promise.resolve()}return{route:r,href:Wa(()=>r.value.href),isActive:a,isExactActive:o,navigate:s}}function Wc(e){return e.length===1?e[0]:e}var Gc=j({name:`RouterLink`,compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:`page`},viewTransition:Boolean},useLink:Uc,setup(e,{slots:t}){let n=Bt(Uc(e)),{options:r}=zn(cs),i=Wa(()=>({[Yc(e.activeClass,r.linkActiveClass,`router-link-active`)]:n.isActive,[Yc(e.exactActiveClass,r.linkExactActiveClass,`router-link-exact-active`)]:n.isExactActive}));return()=>{let r=t.default&&Wc(t.default(n));return e.custom?r:Ga(`a`,{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:i.value},r)}}});function Kc(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){let t=e.currentTarget.getAttribute(`target`);if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function qc(e,t){for(let n in t){let r=t[n],i=e[n];if(typeof r==`string`){if(r!==i)return!1}else if(!ts(i)||i.length!==r.length||r.some((e,t)=>e.valueOf()!==i[t].valueOf()))return!1}return!0}function Jc(e){return e?e.aliasOf?e.aliasOf.path:e.path:``}var Yc=(e,t,n)=>e??t??n,Xc=j({name:`RouterView`,inheritAttrs:!1,props:{name:{type:String,default:`default`},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){let r=zn(us),i=Wa(()=>e.route||r.value),a=zn(ss,0),o=Wa(()=>{let e=A(a),{matched:t}=i.value,n;for(;(n=t[e])&&!n.components;)e++;return e}),s=Wa(()=>i.value.matched[o.value]);Rn(ss,Wa(()=>o.value+1)),Rn(os,s),Rn(us,i);let c=Qt();return Hn(()=>[c.value,s.value,e.name],([e,t,n],[r,i,a])=>{t&&(t.instances[n]=e,i&&i!==t&&e&&e===r&&(t.leaveGuards.size||(t.leaveGuards=i.leaveGuards),t.updateGuards.size||(t.updateGuards=i.updateGuards))),e&&t&&(!i||!Bs(t,i)||!r)&&(t.enterCallbacks[n]||[]).forEach(t=>t(e))},{flush:`post`}),()=>{let r=i.value,a=e.name,o=s.value,l=o&&o.components[a];if(!l)return Zc(n.default,{Component:l,route:r});let u=o.props[a],d=Ga(l,R({},u?u===!0?r.params:typeof u==`function`?u(r):u:null,t,{onVnodeUnmounted:e=>{e.component.isUnmounted&&(o.instances[a]=null)},ref:c}));return Zc(n.default,{Component:d,route:r})||d}}});function Zc(e,t){if(!e)return null;let n=e(t);return n.length===1?n[0]:n}var Qc=Xc;function $c(e){let t=Pc(e.routes,e),n=e.parseQuery||oc,r=e.stringifyQuery||sc,i=e.history,a=lc(),o=lc(),s=lc(),c=$t(Gs),l=Gs;Xo&&e.scrollBehavior&&`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let u=$o.bind(null,e=>``+e),d=$o.bind(null,Ms),f=$o.bind(null,Ns);function p(e,n){let r,i;return ac(e)?(r=t.getRecordMatcher(e),i=n):i=e,t.addRoute(i,r)}function m(e){let n=t.getRecordMatcher(e);n&&t.removeRoute(n)}function h(){return t.getRoutes().map(e=>e.record)}function g(e){return!!t.getRecordMatcher(e)}function _(e,a){if(a=R({},a||c.value),typeof e==`string`){let r=Is(n,e,a.path),o=t.resolve({path:r.path},a),s=i.createHref(r.fullPath);return R(r,o,{params:f(o.params),hash:Ns(r.hash),redirectedFrom:void 0,href:s})}let o;if(e.path!=null)o=R({},e,{path:Is(n,e.path,a.path).path});else{let t=R({},e.params);for(let e in t)t[e]??delete t[e];o=R({},e,{params:d(t)}),a.params=d(a.params)}let s=t.resolve(o,a),l=e.hash||``;s.params=u(f(s.params));let p=Ls(r,R({},e,{hash:Os(l),path:s.path})),m=i.createHref(p);return R({fullPath:p,hash:l,query:r===sc?cc(e.query):e.query||{}},s,{redirectedFrom:void 0,href:m})}function v(e){return typeof e==`string`?Is(n,e,c.value.path):R({},e)}function y(e,t){if(l!==e)return is(z.NAVIGATION_CANCELLED,{from:t,to:e})}function b(e){return C(e)}function x(e){return b(R(v(e),{replace:!0}))}function S(e,t){let n=e.matched[e.matched.length-1];if(n&&n.redirect){let{redirect:r}=n,i=typeof r==`function`?r(e,t):r;return typeof i==`string`&&(i=i.includes(`?`)||i.includes(`#`)?i=v(i):{path:i},i.params={}),R({query:e.query,hash:e.hash,params:i.path==null?e.params:{}},i)}}function C(e,t){let n=l=_(e),i=c.value,a=e.state,o=e.force,s=e.replace===!0,u=S(n,i);if(u)return C(R(v(u),{state:typeof u==`object`?R({},a,u.state):a,force:o,replace:s}),t||n);let d=n;d.redirectedFrom=t;let f;return!o&&zs(r,i,n)&&(f=is(z.NAVIGATION_DUPLICATED,{to:d,from:i}),ue(i,i,!0,!1)),(f?Promise.resolve(f):te(d,i)).catch(e=>as(e)?as(e,z.NAVIGATION_GUARD_REDIRECT)?e:le(e):ce(e,d,i)).then(e=>{if(e){if(as(e,z.NAVIGATION_GUARD_REDIRECT))return C(R({replace:s},v(e.to),{state:typeof e.to==`object`?R({},a,e.to.state):a,force:o}),t||d)}else e=re(d,i,!0,s,a);return ne(d,i,e),e})}function w(e,t){let n=y(e,t);return n?Promise.reject(n):Promise.resolve()}function ee(e){let t=pe.values().next().value;return t&&typeof t.runWithContext==`function`?t.runWithContext(e):e()}function te(e,t){let n,[r,i,s]=fc(e,t);n=dc(r.reverse(),`beforeRouteLeave`,e,t);for(let i of r)i.leaveGuards.forEach(r=>{n.push(uc(r,e,t))});let c=w.bind(null,e,t);return n.push(c),he(n).then(()=>{n=[];for(let r of a.list())n.push(uc(r,e,t));return n.push(c),he(n)}).then(()=>{n=dc(i,`beforeRouteUpdate`,e,t);for(let r of i)r.updateGuards.forEach(r=>{n.push(uc(r,e,t))});return n.push(c),he(n)}).then(()=>{n=[];for(let r of s)if(r.beforeEnter)if(ts(r.beforeEnter))for(let i of r.beforeEnter)n.push(uc(i,e,t));else n.push(uc(r.beforeEnter,e,t));return n.push(c),he(n)}).then(()=>(e.matched.forEach(e=>e.enterCallbacks={}),n=dc(s,`beforeRouteEnter`,e,t,ee),n.push(c),he(n))).then(()=>{n=[];for(let r of o.list())n.push(uc(r,e,t));return n.push(c),he(n)}).catch(e=>as(e,z.NAVIGATION_CANCELLED)?e:Promise.reject(e))}function ne(e,t,n){s.list().forEach(r=>ee(()=>r(e,t,n)))}function re(e,t,n,r,a){let o=y(e,t);if(o)return o;let s=t===Gs,l=Xo?history.state:{};n&&(r||s?i.replace(e.fullPath,R({scroll:s&&l&&l.scroll},a)):i.push(e.fullPath,a)),c.value=e,ue(e,t,n,s),le()}let ie;function T(){ie||=i.listen((e,t,n)=>{if(!me.listening)return;let r=_(e),a=S(r,me.currentRoute.value);if(a){C(R(a,{replace:!0,force:!0}),r).catch(es);return}l=r;let o=c.value;Xo&&nc(ec(o.fullPath,n.delta),Qs()),te(r,o).catch(e=>as(e,z.NAVIGATION_ABORTED|z.NAVIGATION_CANCELLED)?e:as(e,z.NAVIGATION_GUARD_REDIRECT)?(C(R(v(e.to),{force:!0}),r).then(e=>{as(e,z.NAVIGATION_ABORTED|z.NAVIGATION_DUPLICATED)&&!n.delta&&n.type===Ks.pop&&i.go(-1,!1)}).catch(es),Promise.reject()):(n.delta&&i.go(-n.delta,!1),ce(e,r,o))).then(e=>{e||=re(r,o,!1),e&&(n.delta&&!as(e,z.NAVIGATION_CANCELLED)?i.go(-n.delta,!1):n.type===Ks.pop&&as(e,z.NAVIGATION_ABORTED|z.NAVIGATION_DUPLICATED)&&i.go(-1,!1)),ne(r,o,e)}).catch(es)})}let ae=lc(),oe=lc(),se;function ce(e,t,n){le(e);let r=oe.list();return r.length?r.forEach(r=>r(e,t,n)):console.error(e),Promise.reject(e)}function E(){return se&&c.value!==Gs?Promise.resolve():new Promise((e,t)=>{ae.add([e,t])})}function le(e){return se||(se=!e,T(),ae.list().forEach(([t,n])=>e?n(e):t()),ae.reset()),e}function ue(t,n,r,i){let{scrollBehavior:a}=e;if(!Xo||!a)return Promise.resolve();let o=!r&&rc(ec(t.fullPath,0))||(i||!r)&&history.state&&history.state.scroll||null;return wn().then(()=>a(t,n,o)).then(e=>e&&$s(e)).catch(e=>ce(e,t,n))}let de=e=>i.go(e),fe,pe=new Set,me={currentRoute:c,listening:!0,addRoute:p,removeRoute:m,clearRoutes:t.clearRoutes,hasRoute:g,getRoutes:h,resolve:_,options:e,push:b,replace:x,go:de,back:()=>de(-1),forward:()=>de(1),beforeEach:a.add,beforeResolve:o.add,afterEach:s.add,onError:oe.add,isReady:E,install(e){e.component(`RouterLink`,Gc),e.component(`RouterView`,Qc),e.config.globalProperties.$router=me,Object.defineProperty(e.config.globalProperties,`$route`,{enumerable:!0,get:()=>A(c)}),Xo&&!fe&&c.value===Gs&&(fe=!0,b(i.location).catch(e=>{}));let t={};for(let e in Gs)Object.defineProperty(t,e,{get:()=>c.value[e],enumerable:!0});e.provide(cs,me),e.provide(ls,Vt(t)),e.provide(us,c);let n=e.unmount;pe.add(e),e.unmount=function(){pe.delete(e),pe.size<1&&(l=Gs,ie&&ie(),ie=null,c.value=Gs,fe=!1,se=!1),n()}}};function he(e){return e.reduce((e,t)=>e.then(()=>ee(t)),Promise.resolve())}return me}var el=j({__name:`ThemeButtonComponent`,setup(n){let r=Qt(!1);Sr(()=>{r.value=e()===`dark`});function i(){r.value=!r.value,t(r.value?`dark`:`light`)}return(e,t)=>(P(),F(`button`,{onClick:i,class:`relative w-14 h-7 flex items-center theme-toggle rounded-full p-1 transition`},[t[0]||=I(`svg`,{class:`w-4 h-4 theme-toggle-icon ml-0.5`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`},[I(`circle`,{cx:`12`,cy:`12`,r:`4`}),I(`path`,{d:`M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41`})],-1),I(`div`,{class:ye([`absolute w-5 h-5 theme-toggle-thumb opacity-50 rounded-full shadow-md transform transition`,r.value?`translate-x-7`:`translate-x-0`])},null,2),t[1]||=I(`svg`,{class:`ml-auto w-4 h-4 theme-toggle-icon mr-0.5`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`},[I(`path`,{d:`M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z`})],-1)]))}}),tl={class:`sticky top-0 z-100`},nl={class:`flex items-center`},rl={class:`hidden md:flex space-x-4 relative`},il=[`onClick`],al={key:2,class:`absolute mt-1 w-45 submenu rounded-md flex flex-col`},ol={key:0,class:`absolute top-16 left-0 bg-main flex flex-col p-4 space-y-2 md:hidden mobile-menu rounded-md`},sl=[`onClick`],cl={key:2,class:`flex flex-col pl-4`},ll={class:`flex items-center gap-3`},ul=j({__name:`NavigationBarComponent`,setup(e){let t=fs(),n=ds(),r=[{name:`Accueil`,href:`/`},{name:`Vidéos`,href:`/videos`,submenu:[{name:`Vidéos de défis`,href:`/videos/defis`},{name:`Vidéos diverses`,href:`/videos/divers`}]},{name:`Planning`,href:`/planning`},{name:`Statistiques`,href:`/stats`},{name:`Ressources`,href:`/resources`,submenu:[{name:`Donjons & Dragons`,href:`/resources/d&d`},{name:`Lectures`,href:`/resources/lectures`},{name:`Outils et matériel`,href:`/resources/tools`}]}],i=Qt(null),a=Qt(null),o=Qt(!1);Sr(()=>{document.addEventListener(`click`,s)}),Tr(()=>{document.removeEventListener(`click`,s)}),n.afterEach(()=>{i.value=null});let s=e=>{a.value&&!a.value.contains(e.target)&&(i.value=null)},c=(e,n)=>t.path===e?!0:n?n.some(e=>t.path===e.href):!1,l=e=>{i.value=i.value===e?null:e};return(e,t)=>(P(),F(`div`,tl,[I(`nav`,{ref_key:`menuRef`,ref:a,class:`bg-main px-8 h-20 flex items-center justify-between`},[I(`div`,nl,[I(`button`,{class:`md:hidden mr-4`,onClick:t[0]||=e=>o.value=!o.value},`☰`),L(A(Gc),{to:`/`,class:`flex items-center mr-15 shrink-0`},{default:In(()=>[...t[3]||=[I(`img`,{src:`/site-web/assets/niveauSuperieurLogo-B64ZhEiZ.png`,alt:`Logo`,class:`h-10 md:h-12 w-auto rounded-4xl p-0.5 opacity-80 hover:opacity-100`},null,-1)]]),_:1}),I(`div`,rl,[(P(),F(N,null,M(r,e=>I(`div`,{key:e.name,class:`relative`},[e.submenu?(P(),F(`button`,{key:1,onClick:t=>l(e.name),class:ye([`px-4 py-2 rounded-md font-bold nav-item flex items-center cursor-pointer`,c(e.href,e.submenu)?`nav-item-active`:``])},D(e.name),11,il)):(P(),oa(A(Gc),{key:0,to:e.href,class:ye([`px-4 py-2 rounded-md font-bold nav-item flex items-center`,c(e.href)?`nav-item-active`:``])},{default:In(()=>[ma(D(e.name),1)]),_:2},1032,[`to`,`class`])),i.value===e.name?(P(),F(`div`,al,[(P(!0),F(N,null,M(e.submenu,e=>(P(),oa(A(Gc),{key:e.name,to:e.href,class:`px-4 py-2 submenu-item rounded-md`},{default:In(()=>[ma(D(e.name),1)]),_:2},1032,[`to`]))),128))])):ga(``,!0)])),64))]),o.value?(P(),F(`div`,ol,[(P(),F(N,null,M(r,e=>I(`div`,{key:e.name},[e.submenu?(P(),F(`button`,{key:1,onClick:t=>l(e.name),class:ye([`px-4 py-2 rounded-md font-bold nav-item-mobile text-left block`,c(e.href,e.submenu)?`nav-item-active`:``])},D(e.name),11,sl)):(P(),oa(A(Gc),{key:0,to:e.href,class:`px-4 py-2 rounded-md font-bold nav-item-mobile text-left block`,onClick:t[1]||=e=>o.value=!1},{default:In(()=>[ma(D(e.name),1)]),_:2},1032,[`to`])),i.value===e.name?(P(),F(`div`,cl,[(P(!0),F(N,null,M(e.submenu,e=>(P(),oa(A(Gc),{key:e.name,to:e.href,class:`px-4 py-2 submenu-item`,onClick:t[2]||=e=>o.value=!1},{default:In(()=>[ma(D(e.name),1)]),_:2},1032,[`to`]))),128))])):ga(``,!0)])),64))])):ga(``,!0)]),I(`div`,ll,[L(el)])],512),t[4]||=I(`div`,{class:`h-px separator mx-16`},null,-1)]))}}),dl={class:`bg-main text-main min-h-screen`},fl={class:`m-4 md:m-12`},pl=j({__name:`App`,setup(e){return(e,t)=>{let n=Mr(`RouterView`);return P(),F(`div`,dl,[L(ul),I(`main`,fl,[L(n)]),L(Yo)])}}}),ml=`/site-web/assets/achievement100-DKeoZtUc.png`,hl={class:`rounded-md p-4 w-full`},gl={class:`text-subheading text-center block mb-3`},_l={class:`relative w-full flex items-center`},vl={class:`absolute -left-3 w-8 h-16 flex items-center justify-center`},yl={class:`w-full h-full overflow-hidden rounded-md`},bl={key:0,src:ml,class:`w-full h-full object-contain dark:block`},xl={class:`progress-bar-bg w-full h-4 rounded-full`},Sl=j({__name:`ProgressBarComponent`,props:{label:{},progress:{}},setup(e){return(t,n)=>(P(),F(`div`,hl,[I(`span`,gl,D(e.label),1),I(`div`,_l,[I(`div`,vl,[I(`div`,yl,[e.progress===100?(P(),F(`img`,bl)):ga(``,!0)])]),I(`div`,xl,[I(`div`,{class:`progress-bar-content h-4 rounded-full`,style:me({width:e.progress+`%`})},null,4)])])]))}}),Cl={class:`flex-1 aspect-video`},wl=[`src`],Tl={class:`flex-1 flex flex-col gap-4 md:gap-6`},El={class:`text-heading`},Dl={class:`whitespace-pre-line`},Ol={key:0,class:`space-y-1`},kl={class:`text-subheading`},Al={class:`list-disc list-inside`},jl=[`href`],Ml={key:1},Nl={key:1,class:`space-y-1`},Pl={class:`text-subheading`},Fl={class:`list-disc list-inside`},Il=[`href`],Ll={key:2,class:`space-y-1`},Rl={class:`list-disc list-inside`},zl=j({__name:`VideoComponent`,props:{video:{},reverse:{type:Boolean}},setup(e){return(t,n)=>(P(),F(`div`,{class:ye([`flex flex-col md:gap-6 gap-4 rounded-xl p-4 md:p-6`,e.reverse?`lg:flex-row-reverse card-reverse`:`lg:flex-row card`])},[I(`div`,Cl,[I(`iframe`,{class:`h-full w-full rounded-md`,src:`https://www.youtube.com/embed/${e.video.youtubeId}`,title:`YouTube video`,allowfullscreen:``},null,8,wl)]),I(`div`,Tl,[I(`h2`,El,D(e.video.title),1),I(`p`,Dl,D(e.video.description),1),e.video.costs?(P(),F(`div`,Ol,[I(`h3`,kl,D(e.video.costs.label),1),I(`ul`,Al,[(P(!0),F(N,null,M(e.video.costs.items,e=>(P(),F(`li`,{key:e.label},[e.url?(P(),F(`a`,{key:0,href:e.url,target:`_blank`,class:`link hover:underline`},D(e.label),9,jl)):(P(),F(`a`,Ml,D(e.label),1))]))),128))])])):ga(``,!0),e.video.links?(P(),F(`div`,Nl,[I(`h3`,Pl,D(e.video.links.label),1),I(`ul`,Fl,[(P(!0),F(N,null,M(e.video.links.items,e=>(P(),F(`li`,{key:e.label},[I(`a`,{href:e.url,target:`_blank`,class:`link hover:underline`},D(e.label),9,Il)]))),128))])])):ga(``,!0),e.video.misc?.length?(P(),F(`div`,Ll,[n[0]||=I(`h3`,{class:`text-subheading`},`Divers`,-1),I(`ul`,Rl,[(P(!0),F(N,null,M(e.video.misc,e=>(P(),F(`li`,{key:e},D(e),1))),128))])])):ga(``,!0)])],2))}}),Bl=[{title:`Le défi sportif qui repousse vos limites : l'Ironman`,youtubeId:`SpiiRwjfyak`,description:`1 an et demi de préparation dans un seul but : franchir la ligne d'arrivée. Entre nous deux : 3.8km de natation, 180km de vélo et 42km de course à pied.
Et avant ça, des centaines d'occasions d'abandonner...

L'Ironman ne récompense que ceux capables de pousser leur corps et leur mental dans leurs tout derniers retranchements.`,costs:{label:`Coûts - 4948€`,items:[{label:`Natation - 506.4€`},{label:`Vélo - 2591.1€`},{label:`Course à pied - 70€`},{label:`Multisports - 415€`},{label:`Programmes - 146.3€`},{label:`Courses - 878.5€`},{label:`Consommables - 340.5€`}]}},{title:`50 Aventures D&D en 50 jours !`,youtubeId:`HCJNi3H4Gaw`,description:`Le monde entier est sur le point de basculer. Des dirigeants corrompus et malfaisants s'associent pour commettre les pires horreurs imaginables.
Mais assez de politique internationale, aujourd'hui c'est Donjons & Dragons !
Le monde entier est sur le point de basculer. Des dirigeants corrompus et malfaisants s'associent pour commettre les pires horreurs imaginables... mais un groupe d'aventuriers d'élite est là pour mettre fin à leurs méfaits !

50 jours pour créer 50 aventures pour D&D, c'est possible ?`,costs:{label:`Coûts - 20€`,items:[{label:`Notion - Version gratuite`,url:`https://www.notion.com/fr/product`},{label:`Générateurs d'images (Principalement Gemini) - Version gratuite`,url:`https://gemini.google.com/app`},{label:`Création des cartes - Dungeondraft - 20€`,url:`https://dungeondraft.net/`}]},misc:[`Ajout d'un site web fait avec Notion`]},{title:`Géocaching - Les 300 trésors de Rennes`,youtubeId:`B8GBceW5Mr8`,description:`Dans cette vidéo, je vous raconte une chouette histoire, je m'enfile 174 boîtes de médicaments d'affilée, j'adopte une araignée et je visite un niveau des backrooms !`,costs:{label:`Coûts - 79.40€`,items:[{label:`Géocaching - Abonnement annuel - 40€`,url:`https://www.geocaching.com/play`},{label:`Tampon personnalisé NS - 14.40€`,url:`https://www.tamponnemoi.com/tampon-encreur-rond/tampon-rond-carte-de-fidelite-trodat-printy-4612-diametre-12mm`},{label:`Support téléphonique pour vélo - 15€`,url:`https://www.decathlon.fr/p/support-smartphone-velo-metal/_/R-p-325682`},{label:`Location kayak 1 heure - 10€`,url:`https://www.embarcadere-rennes.fr/base-nautique-rennes/`}]},misc:[`Ajout des frais du défi`,`Nouveau générique`]},{title:`Course à pied - Terminer un marathon`,youtubeId:`J670frW7pIc`,description:`L'épreuve mythique de la course à pied, le marathon…
Seulement 0.17 % de la population mondiale l'a déjà terminé.
En 3 mois, est-ce qu'un bon entrainement permet d'en achever un et de rejoindre ce club ultra select ? On va bien voir !`,costs:{label:`Coûts - 257.57€`,items:[{label:`RunMotion Coach - Version gratuite`,url:`https://run-motion.com/`},{label:`Inscription Marathon de la liberté - 66€`,url:`https://www.marathondelaliberte.fr/`},{label:`Options envoi de dossard à domicile + don 10€ - 18€`,url:`https://www.marathondelaliberte.fr/`},{label:`Trépied Manfrotto 290 XTra - 173.57€`,url:`https://www.boulanger.com/ref/1061747`}]},links:{label:`Liens`,items:[{label:`Tableau d'entrainement`,url:`https://docs.google.com/spreadsheets/d/1Aa6aw-oPYE390Kdy2t9EQIEiICsiJiDD_yLONovBRXk/edit?gid=0#gid=0`}]},misc:[`Achat d’un trépied (ring light pas stable)`]},{title:`Lecture - 5h/jour pendant 52 jours`,youtubeId:`BxVsPqYNEuE`,description:`Le temps de lecture hebdomadaire français est de 4h47min. 52 semaines de lecture (1 an) condensées en 52 jours, ça passe ou ça casse ? On va bien voir !`,costs:{label:`Coûts - 377€`,items:[{label:`Bibliothèque BILLY - 70€`,url:`https://www.ikea.com/fr/fr/p/billy-bibliotheque-brun-motif-noyer-50508652/`},{label:`Eclairage TVÄRDRAG x2 - 34€`,url:`https://www.ikea.com/fr/fr/p/tvaerdrag-eclairage-vitrine-noir-intensite-lumineuse-reglable-60516821/`},{label:`Transformateur TRÅDFRI - 25€`,url:`https://www.ikea.com/fr/fr/p/tradfri-transformateur-electrique-connecte-connecte-gris-60342656/`},{label:`Câble d'alimentation FÖRNIMMA - 5€`,url:`https://www.ikea.com/fr/fr/p/foernimma-cable-dalimentation-50446881/`},{label:`Ruban à LED - 10€`,url:`https://www.amazon.fr/HOVVIDA-T%C3%A9l%C3%A9commande-Synchronisation-Minuterie-Festival/dp/B0CQQ6R3G4?c=ts&dib=eyJ2IjoiMSJ9.7IvCTgIcejHAPAo0dMNXCHNYo8NP32hDRvhcEFE8LL-MTXXHWrQxG4M4_myIfmo2YiYwgoDy3UlJIPAu8RvbfmaPqt4rZfUCKl3M1DKsNmcD6a0VKSeqJUXZ4VsTo1UKck0DvopIdvJUaxpKaEoggyytQrpUvlr_vwQ1nwDIeyZ_wQj8MlGyleP4qD4b_m7d_R4IlDT2_nDSVGJnm3ow-ojEYfyk14i-4kBFY_xUs52XjMqU58-DPdkubkWVGHFXn2ZadXedHIi48CC-eqikfLPcpq7-EJuCqUk82Lfp37w.dFE3euA-fVVKKFhdqbJDE0Ls2YpWFo6VDsueLB9Dw4U&dib_tag=se&keywords=Rubans%2B%C3%A0%2BLED&qid=1758266194&s=lighting&sr=1-4&ts_id=3772304031&th=1`},{label:`Eclairage NEEWER NL 660 - 233€`,url:`https://fr.neewer.com/products/nl660-led-panel-lights-66600536`}]},links:{label:`Liens`,items:[{label:`Tableau des lectures`,url:`https://docs.google.com/spreadsheets/d/1ufzcb6y3RaeumndCOjP4-zOPf55eK0fzX-DjIKyl_0Y/edit?gid=0#gid=0`}]},misc:[`Livres en cadeaux, aucun achat`,`Ajout du décor`,`Nouvel éclairage (ring light trop pourri)`]},{title:`Callisthénie - Les 9 fondamentaux de The Movement Athlete`,youtubeId:`HTwvVf88lr4`,description:`Aujourd'hui on passe au niveau supérieur avec une première vidéo sportive sur une application de callisthénie, The Movement Athlete.
L'application propose un ensemble de techniques de différents niveaux, avec une liste d’exercices pour y parvenir progressivement.
Objectif : parvenir à maitriser les 9 exercices dits Fondamentaux.`,costs:{label:`Coûts - 50€`,items:[{label:`The Movement Athlete - Abonnement 3 mois - 50€`,url:`https://themovementathlete.com/`}]},links:{label:`Liens`,items:[{label:`Tableau des performances & mensurations`,url:`https://docs.google.com/spreadsheets/d/1T3QkULlceMcJ5hc9ky2y0ZMOJl9sISA83T7cQv2o280/edit?gid=0#gid=0`}]}},{title:`Présentation de la chaîne`,youtubeId:`mjIW23eJ4dc`,description:`Je vous présente le concept de la chaîne.
L'objectif, c'est de réaliser des défis en tout genre (sport, musique, lecture, jeu vidéo, langue, …) et de voir les résultats au fil du temps et de la progression.
Et si vous pouvez participer, c'est encore mieux !`,costs:{label:`Coûts - 1093.90€`,items:[{label:`Caméra : Téléphone Samsung S23 Ultra ~850€`,url:`https://boutiquepro.orange.fr/telephone-mobile-samsung-galaxy-s23-ultra-5g-noir-256go.html?utm_medium=bu_sms_lienweb&utm_source=bu_sms_siteshowroom_mobile&utm_campaign=2023_02_lancement_samsung&utm_content=tm&utm_term=mobile_samsung_s23ultra_boutiquepro`},{label:`Trépied + éclairage : Ring Light Wi light RL 10 - 39.90€`,url:`https://www.boulanger.com/ref/9000690440`},{label:`Micro : Rode Wireless Go 2 - 204€`,url:`https://www.boulanger.com/ref/1187303`},{label:`Montage : DaVinci Resolve - Version gratuite`,url:`https://www.blackmagicdesign.com/fr/products/davinciresolve`}]}}],Vl={class:`space-y-4`},Hl={class:`px-4 md:px-0 space-y-4`},Ul={class:`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:gap-6`},Wl={class:`px-4 md:px-0 space-y-4`},Gl=j({__name:`HomeView`,setup(e){let t=[{label:`Défi`,progress:100},{label:`Script`,progress:100},{label:`Tournage`,progress:100},{label:`Montage`,progress:100}],n=Bl[0];return(e,r)=>(P(),F(`div`,Vl,[r[2]||=ha(`<section class="w-full px-4 md:px-6 py-6 md:py-10 flex flex-col md:flex-row items-center gap-8 md:gap-20"><img src="/site-web/assets/homeImage-eCv9doiP.png" alt="Profil" class="w-2/3 md:w-1/3 max-w-sm md:max-w-xl"><div class="w-full space-y-2"><h1 class="text-main-heading">Présentation</h1><p> Le 04 novembre 2024, j&#39;ai créé la chaîne YouTube &#39;Niveau Supérieur&#39; avec pour 3 objectifs en tête : </p><ul><li>1. Casser la routine en cherchant des défis difficiles à réaliser</li><li> 2. Prouver qu&#39;un mec ordinaire peut aussi faire des choses extraordinaires avec de la discipline </li><li> 3. Montrer que si un mec ordinaire peut le faire, alors n&#39;importe qui en est capable </li></ul><p> L&#39;objectif, c&#39;est de tout montrer : comment réaliser chaque défi, les coûts que cela peut avoir, les résultats obtenus, les succès et les échecs, en y ajoutant une touche de culture générale et d&#39;humour pour que ça soit plus divertissant. </p><p> Maintenant que la chaîne est lancée, je me rends compte qu&#39;il y a pleins de choses que je voudrais partager et qui ne peuvent pas l&#39;être avec une simple vidéo : les programmes que j&#39;ai testé durant les défis, le planning pour suivre la progression des défis, les tableaux Excel en tout genre, la matériel que j&#39;utilise pour réaliser les vidéos, les liens vers les différents réseaux sociaux. </p><p>Tout ça et bien plus encore, vous pourrez le retrouver ici !</p></div></section>`,1),I(`section`,Hl,[r[0]||=I(`h1`,{class:`text-main-heading`},`Avancement du prochain défi`,-1),I(`div`,Ul,[(P(),F(N,null,M(t,e=>L(Sl,{key:e.label,label:e.label,progress:e.progress},null,8,[`label`,`progress`])),64))])]),I(`section`,Wl,[r[1]||=I(`h1`,{class:`text-main-heading`},`Dernier défi réalisé`,-1),L(zl,{video:A(n)},null,8,[`video`])])]))}}),V={first:{label:`Première séance`,color:`amber600`},last:{label:`Dernière séance`,color:`amber600`},competition:{label:`Compétition`,color:`red600`},stage:{label:`Étape validée`,color:`blue600`},test:{label:`Test`,color:`orange600`},sport:{label:`Sport`,color:`violet600`},running:{label:`Course à pied`,color:`yellow600`},calisthenics:{label:`Callisthénie`,color:`lime600`},reading:{label:`Lecture`,color:`fuchsia600`},geocaching:{label:`Géocaching`,color:`green600`},creating:{label:`Création`,color:`indigo600`},virtualCycling:{label:`Cyclisme virtuel`,color:`rose600`},cycling:{label:`Cyclisme`,color:`cyan600`},swimming:{label:`Natation`,color:`sky600`},cardio:{label:`Cardio`,color:`emerald600`},other:{label:`Autre`,color:`teal600`}},Kl=[{name:`The Movement Athlete (TMA) - Ab (100%👑) 🎉`,date:`2024-12-27`,duration:27,tags:[V.sport,V.calisthenics,V.stage,V.last],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (4')
Skillwork :
- Hollow Tucks Both Legs Extended 3*20
Strength :
- V-Snaps 3*(8-11-14)
Muscle :
- V-Snaps Hollow Body Legs Straddle 3*(12-15-18)
Cooldown (2')`},{name:`TMA - Ab (96%)`,date:`2024-12-24`,duration:12,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (2')
Skillwork :
- Hollow Tucks Both Legs Extended 3*20
Strength :
- V-Sit Hold 1*7"
Cooldown (1')`},{name:`TMA - Ab (92%)`,date:`2024-12-23`,duration:26,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (3')
Skillwork :
- Hollow Tucks Both Legs Extended 3*20
Strength :
- V-Snaps Hollow Body Legs Straddle 3*(8-11-14)
Muscle :
- Straight Leg Raises 2*(30-40" AMRAP)
Cooldown (2')`},{name:`TMA - Ab (88%)`,date:`2024-12-20`,duration:20,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (3')
Skillwork :
- Hollow Body Crunch 3*12
Strength :
- V-Snaps Hollow Body Legs Bent 3*(8-11-14)
Muscle :
- Leg Raises with Bent Knees 2*(30-40" AMRAP)
Cooldown (2')`},{name:`TMA - Ab (84%), Pull-up (100%👑)`,date:`2024-12-19`,duration:44,tags:[V.sport,V.calisthenics,V.stage],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (6')
Skillwork :
- Hollow Body Crunch 3*12
- Top Scapula Contractions 2*5
Strength :
- Straight Leg Raises 3*(8-11-14)
- Pull-ups 3*(4-7-10)
Muscle :
- Leg Raises with Bent Knees 2*(30-40" AMRAP)
- Assisted Pullups band 2*(8-11)
Endurance :
- Bent Arm Hold 3*(10-20-30")
Cooldown (3')`},{name:`TMA - Pull-up (95%), Ab (80%)`,date:`2024-12-18`,duration:32,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (4')
Skillwork :
- Top Scapula Contractions 2*5
- Hollow Body Crunches 3*12
Strength :
- Bent Arm Hold 3*(7-10-13)
- Leg Raises with Bent Knees 3*(10-13-16)
Muscle :
- Negative Pull-ups 2*(30-40" AMRAP)
Cooldown (2')`},{name:`TMA - Ab (76%), Pull-up (91%)`,date:`2024-12-17`,duration:41,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (5')
Skillwork :
- Scissors 3*30
- Top Scapula Contractions 2*5
Strength :
- Hollow Hold Arms Up 3*(42-52-62")
- Slow Negative Chin-ups 3*(3-6-9)
Muscle :
- Hollow Lifts And Hold Arms Down 3*(10-13-16)
Cooldown (4')`},{name:`TMA - Pull-up (87%), Ab (72%)`,date:`2024-12-16`,duration:45,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (6')
Skillwork :
- Middle Scapula Contractions 2*5
- Scissors 3*30
Strength :
- Negative Pull-ups 3*(4-7-10)
- Hollow Rocks Arms Up 3*(8-11-14)
Muscle :
- Hollow Lifts And Hold Arms Down 3*(10-13-16)
Endurance :
- Hollow Hold Arms Down 3*(60-70-80")
Cooldown (4')`},{name:`TMA - Ab (68%), Pull-up (82%)`,date:`2024-12-13`,duration:52,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (7')
Skillwork :
- Scissors 3*30
- Middle Scapula Contractions 2*5
Strength :
- Hollow Lifts And Hold Arms Overhead 3*(7-10-13)
- Negative Chin-ups 3*(8-11-14)
Muscle :
- Hollow Tucks Both Legs Extend 3*(20-23-26)
- Leg Assisted Pull-ups 2*(30-40" AMRAP)
Endurance :
- Hollow Hold Arms Down 3*(60-70-80")
Cooldown (4')`},{name:`TMA - Pull-up (78%), Ab (64%)`,date:`2024-12-12`,duration:46,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (6')
Skillwork :
- Middle Scapula Contractions 2*5
- Deadbug 3*15
Strength :
- Assisted Negative Pull-ups Band 3*(6-9-12)
- Hollow Rocks Arms Down 3*(8-11-14)
Muscle :
- Leg Assisted Pull-ups 2*(30-40" AMRAP)
- Hollow Tucks Both Legs Extended 3*(20-23-26)
Cooldown (4')`},{name:`TMA - Ab (60%), Pull-up (73%)`,date:`2024-12-11`,duration:55,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (8')
Skillwork :
- Deadbug 3*15
- Shoulder Dislocates with a Band 2*5
Strength :
- Hollow Hold Arms Down 3*(42-52-62")
- One Leg Assisted Pullups 3*(8-11-14)
Muscle :
- Hollow Tucks One Leg Extend Hands Down 3*(20-23-26)
- One Leg Assisted Chinups 2*(30-40" AMRAP)
Endurance :
- Pullup Hold 3*(20-30-40")
Cooldown (4')`},{name:`TMA - Pull-up (69%), Ab (56%)`,date:`2024-12-10`,duration:55,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (6')
Skillwork :
- Shoulder Dislocates with a band 2*5
- Deadbug 3*15
Strength :
- One Leg Assisted Chinups 3*(8-11-14)
- Hollow Lifts and Hold Arms Down 3*(7-10-13)
Muscle :
- Hollow Tucks One Leg Extend grab one leg 3*(20-23-25)
Endurance :
- Chin Over the Bar Hold 2*(20-30")
- Tuck Hollow Hold 3*(60-70-80")
Cooldown (4')`},{name:`TMA - Ab (52%), Pull-up (65%)`,date:`2024-12-09`,duration:39,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (4')
Skillwork :
- Hollow Body Crunch 3*12
- Shoulder Dislocates with a band 2*5
Strength :
- Hollow Tucks Both Legs Extended 3*(14-17-20)
- Leg Assisted Pull-ups 3*(6-9-12)
Endurance :
- Tuck Hollow Hold 3*(60-70-80")
Cooldown (3')`},{name:`TMA - Push-up (100%👑), Dips (100%👑), Pull-up (60%)`,date:`2024-12-06`,duration:50,tags:[V.sport,V.calisthenics,V.stage],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (7')
Skillwork :
- Paused Jumping Incline Pushup 3*3
Strength :
- Normal Push-ups 3*(8-11-14)
- Dips 3*(8-11-14)
- Leg Assisted Chin-ups 3*(8-11-14)
Muscle :
- Diamond Half Push-ups 2*(12-15)
- Half Dips 3*(12-15-18)
Endurance :
- Pushup Hold 2cm off the floor 3*(20-30-40")
- Static Hold Half Way Dips 3*(15-25-35")
Cooldown (4')`},{name:`TMA - Ab (48%), Side (100%👑), Pull-up (56%), Dips (92%)`,date:`2024-12-05`,duration:68,tags:[V.sport,V.calisthenics,V.stage],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (8')
Skillwork :
- Hollow Body Crunch 3*12
Strength :
- Hollow Tucks One Leg Extend Hands Down 3*(14-17-20)
- Side V-Ups 3*(7-10-13)
- Pullup Hold 3*(21-31-41")
- Bottom Dip Press 3*(8-11-14)
Muscle :
- Jumping Pull-ups 2*(30-40" AMRAP)
- Half Dips 3*(12-15-18)
Endurance :
- Side Hold 3*(15-25-35")
- Static Hold Half Way Dips 3*(15-25-35")
Cooldown (5')`},{name:`TMA - Push-up (89%), Dips (84%), Pull-up (55%)`,date:`2024-12-04`,duration:55,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (7')
Skillwork :
- Paused Incline Pushup 3*3
Strength :
- Diamond Half Push-ups 3*(8-11-14)
- Bottom Dip Hold 3*(7-17-27")
- Pullup Hold 3*(21-31-41")
Muscle :
- Wide Half Push-ups 2*(12-22" AMRAP)
- Half Dips 3*(12-15-18)
- Jumping Pull-ups 2*(30-40" AMRAP)
Endurance :
- Knee Diamond Low Push-up Hold 3*(30-40-50")
- Static Hold Half Way Dips 3*(15-25-35")
Cooldown (4')`},{name:`TMA - Side (92%), Ab (44%), Pull-up (52%)`,date:`2024-12-03`,duration:56,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (7')
Skillwork :
- Hollow Body Crunch 3*12
Strength :
- Side Tuck-ups 3*(8-11-14)
- Hollow Tucks One Leg Extend grab one leg 3*(14-17-20)
- Leg Assited Pullup Hold 3*(21-24-27)
Muscle :
- V-Sit Crunches 3*(30-40-50" AMRAP)
- Lower Body Lifts on elbows 3*(30-40-50")
Cooldown (4')`},{name:`TMA - Dips (77%), Push-up (77%), Pull-up (47%)`,date:`2024-12-02`,duration:56,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (7')
Skillwork :
- Paused Jumping Incline Pushup 3*3
- Active Hang 2*10
Strength :
- Half Dips 3*(8-11-14)
- Wide Half Push-ups 3*(8-11-14)
- Chin Over The Bar Hold 3*(14-24-34")
Muscle :
- One Leg Supported Dips 3*(8-11-14)
- Half Push-ups 2*(10-20" AMRAP)
- Jumping Pull-ups 2*(30-40" AMRAP)
Endurance :
- Static Hold Half Way Dips 3*(15-25-35")
- Knee Diamond Half Pushup Hold 3*(30-40-50")
Cooldown (4')`},{name:`TMA - Handstand (100%👑), Ab (40%), Pull-up (43%)`,date:`2024-11-29`,duration:64,tags:[V.sport,V.calisthenics,V.stage],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (9')
Skillwork :
- Box Kicks 2*5
- Body Twistings 3*30
- Active Hang 2*10
Strength :
- Wall Handstand Hold wall facing 2*(21-31")
- Tuck Hollow Hold 3*(42-52-62")
- Leg Assisted Chin-ups Over Bar 3*(21-31-41")
Muscle :
- L Hold Handstand Shrugs 2*(20-23)
- Body Raises With Arms Behind Neck 2*(30-40" AMRAP)
- Jumping Pull-ups 2*(30-40" AMRAP)
Endurance :
- 3/4 Handstand 2*(30-40")
Cooldown (6')`},{name:`TMA - Side (84%), Push-up (66%), Dips (69%)`,date:`2024-11-28`,duration:60,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (7')
Skillwork :
- Paused Jumping Incline Pushup 3*3
Strength :
- Side Crunch 2*(10-13)
- Half Push-ups 3*(7-10-13)
- Static Hold Half Way Dips 3*(10-20-30")
Muscle :
- Incline Push-ups 3*(30-33-35)
- One Leg Supported Dips 3*(8-11-14)
Endurance :
- Knee Wide Low Push-up Hold 3*(30-40-50")
- Shrugging Dip Top Hold 3*(12-15-18)
Cooldown (5')`},{name:`TMA - Pull-up (39%), Ab (36%), Handstand (87%)`,date:`2024-11-27`,duration:65,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (9')
Skillwork :
- Truck Back Rocks 3*15
- Box Kicks one leg 2*5
Strength :
- Jumping Pull-ups 3*(8-11-14)
- Lower Body Lifts on elbows 3*(21-24-27)
- 3/4 Handstand 2*(35-45")
Muscle :
- Close Arm Pulls 2*(12-22" AMRAP)
- Body Raises With Arms in Front 2*(30-40" AMRAP)
- L Hold Handstand Shrugs 2*(20-23)
Endurance :
- Dead Hang 3*(30-40-50")
- Pike Shape Hold 2*(30-40")
Cooldown (5')`},{name:`TMA - Dips (61%), Push-up (55%)`,date:`2024-11-26`,duration:57,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (8')
Skillwork :
- Serratus Pushup 3*5
- Push-up Shrugs 2*10
Strength :
- Slow Negative Dips 3*(6-9-12)
- Incline Push-ups 3*(21-24-27)
Muscle :
- Legs Supported Dips 3*(8-11-14)
- Knee Diamond Push-ups 3*(20-21-20)
Endurance :
- Shrugging Dip Top Hold 3*(12-15-18)
- Knee Wide Half Pushup Hold 3*(30-40-50")
Cooldown (6')`},{name:`TMA - Ab (32%), Side (77%), Handstand (84%)`,date:`2024-11-25`,duration:56,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (8')
Skillwork :
- Alternating Star Crunches 3*10
- Box Kicks one leg 2*5
Strength :
- Body Raises With Arms Behing Neck 3*(14-17-20)
- V-Sit Crunches 2*(10-13)
- 3/4 Handstand 2*(31-41")
Muscle :
- Body Raises With Arms in Front 2*(30-40" AMRAP)
- L Cross Crunch 3*(30-40-50" AMRAP)
- L Hold Handstand Shrugs 2*(20-23)
Endurance :
- Pike Shape Hold 2*(30-40")
Cooldown (4')`},{name:`TMA - Pull-up (37%), Back (100%👑), Handstand (83%)`,date:`2024-11-22`,duration:69,tags:[V.sport,V.calisthenics,V.stage],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (7')
Skillwork :
- Hip Thrust one leg 2*5
- Box Kicks one leg 2*5
Strength :
- Jumping Pull-ups 3*(8-11-14)
- Arch Hold 3*(7-10-13)
- 3/4 Handstand 2*(31-41")
Muscle :
- Close Arm Pulls 2*(12-22" AMRAP)
- Band Deadlifts 3*(10-13-16)
- L Hold Handstand Shrugs 2*(20-23)
Endurance :
- Dead Hang 3*(30-40-50")
- Pike Shape Hold 2*(30-40")
Cooldown (4')`},{name:`TMA - Ab (28%), Push-up (44%), Side (69%)`,date:`2024-11-21`,duration:62,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (8')
Skillwork :
- Hollow Body Crunch 3*12
- Push-up Shrugs 2*10
Strength :
- Body Raises With Arms In Front 3*(14-17-20)
- Lying Knee Raises with a twist 2*(10-13)
Muscle :
- Reverse Crunch 3*(12-15-18)
- Knee Wide Push-ups 2*(20-30" AMRAP)
Endurance :
- Knee Low Push-up Hold 3*(30-40-50")
Cooldown (5')`},{name:`TMA - Dips (53%), Side (61%)`,date:`2024-11-20`,duration:49,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (6')
Skillwork :
- Serratus Pushup 3*5
Strength :
- Walking Dips 3*(8-11-14)
- L Cross Crunch 2*(10-13)
Muscle :
- Legs Supported Dips 3*(8-11-14)
- Side Oblique Floor Crunch 3*(30-40-50" AMRAP)
Endurance :
- Shrugging Dip Top Hold 3*(12-15-18)
Cooldown (4')`},{name:`TMA - Handstand (75%), Back (87%), Pull-up (34%)`,date:`2024-11-19`,duration:66,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (9')
Skillwork :
- Box Kicks one leg 2*5
- Hip Thrust one leg 2*5
- Scapula Contractions 2*5
Strength :
- L Hold Handstand Shrugs 2*(14-17)
- Arch Ups 3*(7-10-13)
- Dead Hang 3*(21-31-41")
Muscle :
- Laying Shrugs 2*(20-23)
- Band Deadlifts 3*(10-13-16)
- Wide Arm Pulls 3*(30-40-50" AMRAP)
Endurance :
- Half Lever Hold 2*(10-20")
Cooldown (5')`},{name:`TMA - Push-up (33%), Ab (24%), Pull-up (30%)`,date:`2024-11-18`,duration:63,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (9')
Skillwork :
- Hollow Body Crunch 3*12
- Scapula Contractions 2*5
Strength :
- Knee Wide Push-ups 3*(14-17-20)
- Reverse Crunch 3*(8-11-14)
- Close Arm Pulls 3*(8-11-14)
Muscle :
- Knee Push-ups 3*(30-30-30)
- Body Raises With Arm Assistance 2*(30-40" AMRAP)
Endurance :
- Knee Half Pushup Hold 3*(30-40-50")
Cooldown (5')`},{name:`TMA - Pull-up (26%), Side (53%), Dips (46%), Back (75%)`,date:`2024-11-15`,duration:70,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (8')
Skillwork :
- Weighted Side Bends 2*5
- Serratus Pushup 3*5
- Hip Thrust one leg 2*5
Strength :
- Wide Arm Pulls 3*(8-11-14)
- Side Oblique Floor Crunch 2*(10-13)
- Shrugging Dips 3*(8-11-14)
- Swimmers 1*8
Muscle :
- Legs Supported Dips 3*(8-11-14)
- Band Deadlifts 3*(10-13-16)
Endurance :
- Bottom Dip Up Legs Supported 3*(12-15-18)
Cooldown (5')`},{name:`TMA - Handstand (62%), Ab (20%), Back (62%)`,date:`2024-11-14`,duration:74,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (8')
Skillwork :
- Box Kicks One Leg 2*5
- Slow Frog Sit Ups 2*5
- Hip Thrust One Leg 2*5
Strength :
- L Hold Handstand 2*(31-41")
- Tuck Back Rocks 3*(10-13-16)
- Upper Body Lifts Arms By Ear 3*(7-10-13)
Muscle :
- Laying Shrugs 2*(20-23)
- Knee And Body Raises With Arm 2*(30-40" AMRAP)
- Band Deadlifts 3*(10-13-16)
Endurance :
- Half Lever Hold 2*(10-20")
- Straight Leg Lower Body Hold 3*(10-13-16)
Cooldown (5')`},{name:`TMA - Push-up (22%), Dips (38%), Side (46%), Pull-up (21%)`,date:`2024-11-13`,duration:67,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (8')
Strength :
- Knee Push-ups 3*(29-30-30)
- One Leg Supported Dips 3*(6-9-12)
- Side Rocks 2*(8-11)
- Close Arm Descents 3*(6-9-12)
Muscle :
- Wall Push-ups 2*(30-40" AMRAP)
- Legs Supported Dips 3*(8-11-14)
Endurance :
- Wall Low Push-up Hold 3*(30-40-50")
- Bottom Dip Up Legs Supported 3*(12-15-18)
Cooldown (5')`},{name:`TMA - Squat (100%👑), Back (50%)`,date:`2024-11-12`,duration:60,tags:[V.sport,V.calisthenics,V.stage],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (8')
Skillwork :
- Wall Squat Slow Descent 3*12
- Hip Thrust one leg 2*5
Strength :
- Full Squats 3*(14-17-20)
- Elbow Upper Body Lifts 3*(8-11-14)
Muscle :
- Wall Squats 2*(5-15" AMRAP)
- Band Deadlifts 3*(10-13-16)
Endurance :
- Chair Squat Hold against wall 3*(30-40-50")
- Yoga Bridge 3*(30-40-50")
Cooldown (4')`},{name:`TMA - Pull-up (17%), Side (38%), Ab (16%)`,date:`2024-11-11`,duration:68,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (8')
Skillwork :
- Scapula Circles Box 2*5
- Weighted Side Bends 2*5
- Slow Frog Sit Ups 2*5
Strength :
- Wide Arm Descents 3*(6-9-12)
- Side Hold 2*(10-20")
- Body Raises With Arm Assistance 3*(14-17-20)
Muscle :
- Side Lifts 3*(30-40-50" AMRAP)
- Knee Raises On Elbows 2*(30-40" AMRAP)
Endurance :
- Low Bar Hang 3*(30-40-50")
Cooldown (5')`},{name:`TMA - Squat (80%), Handstand (50%)`,date:`2024-11-08`,duration:64,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (8')
Skillwork :
- Wall Squats 3*5
- Half Lever 3*12
Strength :
- Bottom Assisted Squat 3*(7-10-13)
- L Shape Hold On Knees 2*(31-41")
Muscle :
- Half Squats 3*(10-13-16)
- Downward Dog Shrugs 2*(20-23)
Endurance :
- Assisted Squat Hold 3*(30-40-50")
- Downward Dog Hold 2*(45-55")
Cooldown (5')`},{name:`TMA - Push-up (21%), Dips (30%), Ab (12%)`,date:`2024-11-07`,duration:64,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (9')
Skillwork :
- Slow Frog Sit Ups 2*5
Strength :
- Knee Push-ups 3*(23-25-22)
- Legs Supported Dips 3*(6-9-12)
- Knee And Body Raises with Arm 3*(21-24-27)
Muscle :
- Wall Push-ups 2*(30-40" AMRAP)
- Lying Knee Raises 2*(30-40" AMRAP)
Endurance :
- Wall Low Push-up Hold 3*(30-40-50")
- Bottom Dip Up Legs Supported 3*(12-15-18)
Cooldown (5')`},{name:`TMA - Squat (60%), Back (37%)`,date:`2024-11-06`,duration:58,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (7')
Skillwork :
- Monster Walk 3*10
- Hip Thrust one leg 2*5
Strength :
- Half Squats 3*(21-24-27)
- Straight Leg Lower Body Lifts 3*(7-10-13)
Muscle :
- Box Squats 3*(30-33-36)
- Band Deadlifts 3*(10-13-16)
Endurance :
- Yoga Bridge 3*(30-40-50")
Cooldown (5')`},{name:`TMA - Bodyline (100%👑), Dips (23%), Side (30%), Pull-up (13%)`,date:`2024-11-05`,duration:68,tags:[V.sport,V.calisthenics,V.stage],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (8')
Skillwork :
- Plank Side Steps 3*12
- Scapula Retraction ans Depression 2*5
- Weighted Side Bends 2*5
- Scapula Circles Box 2*5
Strength :
- Arms Plank Hold 3*(42-52-62")
- Elevated Legs Bench 3*(8-11-14)
- Side Lifts And Hold 3*(7-17-27")
- Close Arm Half Pulls 3*(10-13-14)
Endurance :
- Running Man 1*15
- Top Dip Hold 3*(30-40-50")
Cooldown (5')`},{name:`TMA - Handstand (37%); Ab (8%), Pull-up (11%)`,date:`2024-11-04`,duration:64,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (9')
Skillwork :
- Half Lever 3*12
- Bird Dog 3*10
- Scapula Circles Box 2*5
Strength :
- Downward Dog Shrugs 2*(14-17)
- Knee Raises On Elbows 3*(21-24-27)
- Close Arm Half Pulls 3*(10-10-9)
Muscle :
- Laying Handstand 2*(30-40")
Endurance :
- Downward Dog Hold 2*(45-55")
Cooldown (5')`},{name:`TMA - Squat (40%), Push-up (19%), Side (23%)`,date:`2024-11-01`,duration:65,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (9')
Skillwork :
- Lateral Band Work 3*10
Strength :
- Box Squats 3*(21-24-27)
- Knee Push-ups 3*(21-24-25)
- Side Lifts 3*(8-11-14)
Muscle :
- Wall Push-ups 2*(30-40" AMRAP)
Endurance :
- Assisted Squat Hold 3*(30-40-50")
- Wall Low Push-up Hold 3*(30-40-50")
Cooldown (5')`},{name:`TMA - Back (25%), Pull-up (8%), Dips (15%), Bodyline (75%)`,date:`2024-10-31`,duration:61,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (9')
Skillwork :
- Yoga Bridge Lifts 2*5
- Scapula Retraction and Depression 2*5
Strength :
- Hands Down Upper Body Lifts 3*(8-11-14)
- Wide Arm Half Pulls 3*(10-12-11)
- Straight Legs Bench Dips 3*(14-17-20)
- Elbows Plank 2*(31-41")
Muscle :
- Band Deadlifts 3*(10-13-16)
Endurance :
- Top Dip Hold 3*(30-40-50")
- Running Man 1*15
Cooldown (5')`},{name:`TMA - Side (15%), Ab (4%), Handstand (25%), Bodyline (50%)`,date:`2024-10-30`,duration:71,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (8')
Skillwork :
- Bird Dog 3*10
- Mini Lever 2*5
Strength :
- Side Upper Body Lifts 3*(8-11-14)
- Lying Knee Raises 3*(21-24-27)
- Downward Dog Hold 2*(31-41")
- Elbows Plank On Knees Hold 3*(42-52-62")
Muscle :
- Laying Handstand 2*(30-40")
Endurance :
- Arms Plank Hold 2*(45-55")
- Pseudo Plank Hold 1*60"
Cooldown (6')`},{name:`TMA - Push-up (11%), Squat (20%), Dips (7%), Pull-up (7%)`,date:`2024-10-29`,duration:63,tags:[V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (8')
Skillwork :
- Sit Back Training (against wall) 3*12
Scapula Retraction and Depression 2*5
Strength :
- Wall Push-ups 3*(21-24-27)
- Assisted Squats 3*(14-17-20)
- Bent Knee Bench Dips 3*(8-11-14)
- Wide Arm Half Pulls 3*(10-11-11)
Endurance :
- Wall Half Push-up Hold 3*(30-40-50")
- Top Dip Hold 3*(30-40-50")
Cooldown (5')`},{name:`The Movement Athlete (TMA) - Side (7%), Back (12%), Bodyline (25%), Handstand (12%), Pull-up (4%)`,date:`2024-10-28`,duration:70,tags:[V.first,V.sport,V.calisthenics],programs:[`calisthenicsTMAEasyProgram`],description:`Warm-up (7')
Skillwork :
- Yoga Bridge Lifts 2*5
- Mini Lever 2*5
Strength :
- Side Lower Body Lifts 3*(10-13-16)
- Bent Knee Lower Body Lifts 3*(7-10-13)
- Pseudo Plank Hold 3*(42-52-62")
- Wall Stand 2*(31-41")
- Low Bar Hang 3*(21-31-41")
Muscle :
- Band Deadlifts 3*(10-13-16)
Endurance :
- Arms Plank Hold 2*(45-55")
Cooldown (4')`}],ql=[{name:`Backyard Ultra - Renforcement musculaire`,date:`2026-12-05`,duration:35,tags:[V.sport,V.cardio],programs:[`backyardUltraProgram`],description:`Répéter 3 fois, 2min de repos entre les circuits, 15" entre les exos :
- 30" Squats
- 15" Pistol squat avec chaise jambe droite
- 15" Pistol squat avec chaise jambe gauche
- 30" Levée de bassin
- 15" Fentes avant pied droit devant
- 15" Fentes latérale à droite
- 15" Fentes avant pied gauche devant
- 15" Fentes latérale à gauche
- 30" Superman
- 30" Levée de bassin 1 jambe droite
- 30" Levée de bassin 1 jambe gauche
- 1' Crunchs
- 30" Squats avec montée sur pointes de pied
- 15" Élévations mollet jambe droite
- 15" Élévations mollet jambe gauche
- 30" Superman
- 1' Gainage`},{name:`Backyard Ultra - Renforcement musculaire`,date:`2026-11-18`,duration:42,tags:[V.sport,V.cardio],programs:[`backyardUltraProgram`],description:`Répéter 3 fois, 2min de repos entre les circuits, 15" entre les exos :
- 1' Squats
- 30" Abdos latéraux
- 30" Fentes avant pied droit devant
- 30" Fentes avant pied gauche devant
- 30" Pistol squat avec chaise jambe droite
- 30" Pistol squat avec chaise jambe gauche
- 45" Gainage latéral droite
- 45" Gainage latéral gauche
- 30" Élévations mollet jambe droite
- 30" Élévations mollet jambe gauche
- 20" Levée de bassin 1 jambe droite maintien
- 20" Levée de bassin 1 jambe gauche maintien
- 30" Levée de bassin 1 jambe droite
- 30" Levée de bassin 1 jambe gauche
- 30" Proprioception yeux fermés jambe droite
- 30" Proprioception yeux fermés jambe gauche`},{name:`Backyard Ultra - Renforcement musculaire`,date:`2026-11-11`,duration:33,tags:[V.sport,V.cardio],programs:[`backyardUltraProgram`],description:`Répéter 2 fois, 3min de repos entre les circuits, 15" entre les exos :
- 1' Squats
- 45" Superman statique
- 45" Pistol squat avec chaise jambe droite
- 30" Pompes prise large
- 45" Pistol squat avec chaise jambe gauche
- 30" Dips
- 30" Élévations mollet jambe droite
- 30" Pompes prise serrée
- 30" Élévations mollet jambe gauche
- 1' Gainage
- 30" Fentes avant pied droit devant
- 45" Abdos latéraux
- 30" Fentes avant pied gauche devant
- 45" Superman
- 30" Levée de bassin 1 jambe droite
- 30" Levée de bassin 1 jambe gauche
- 1' Arm Leg Raises
- 30" Demi Fente avant jambe droite
- 30" Demi Fente avant jambe gauche`},{name:`Backyard Ultra - Renforcement musculaire`,date:`2026-11-04`,duration:41,tags:[V.sport,V.cardio],programs:[`backyardUltraProgram`],description:`Répéter 4 fois, 1min de repos entre les circuits :
- 30" Chaise
- 30" Demi squat jambe droite
- 30" Chaise
- 30" Demi squat jambe gauche
- 30" Gainage
- 30" Pompes prise large
- 30" Demi fente jambe droite
- 30" Demi fente jambe gauche
- 1' Gainage dorsal
- 45" Proprioception yeux fermés jambe droite
- 45" Proprioception yeux fermés jambe gauche
- 1' Crunchs`},{name:`Triathlon - Réveil matin`,date:`2026-10-06`,duration:10,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, 20" de récupération entre chaque exercice :
- 30" Climbers
- 1' Chaise
- 1' Planche
- 50" Squats
- 30" Pompes
- 40" Levées de bassin
- 30" Russian Twists
- 40" Fentes avant
- 1' Gainage latéral avec rotation (30"G/30"D)`},{name:`Triathlon - Circuit training`,date:`2026-10-03`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 3 fois, 10" de récup entre chaque exo, 1 minute entre chaque boucle :
- 30 Jumpingjacks
- 30 Squats
- 30 Dips
- 20 Climbers
- 20 Superman
- 20 Russian twists
- 20 Fentes avant (10G/10D)
- 10 Pompes
- 10 Burpees`},{name:`Triathlon - Réveil matin`,date:`2026-09-29`,duration:15,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, 10" de récup entre chaque exo :
- 30 Jumpingjacks
- 40 Montées de genoux
- 10 Pompes
- 20 Squats sumo
- 20 Squats
- 20 Fentes avant (10G/10D)
- 10 Pompes
- 20 Boxe punch
- 20 Tirage triceps (élastique à 35kg de tension)
- 20 Curl biceps (barre à 20kg)
- 10 Pompes
- 20 Battements de jambes ciseaux
- 20 Climbers
- 20 Russian twist`},{name:`Triathlon - Circuit training`,date:`2026-09-24`,duration:20,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, 10" récup entre chaque exo :
- 3x20 Montées de genoux
- 3x20 Jumpingjacks
- 2x15 squats
- 2x10 Levées de bassin 1 jambe (1 série G/1 série D)
- 2x20 Montées sur box
- 2x10 Montées sur box avec poids (10kg)
- 2x10 Bulgarian squats (10kg)
- 1 minute Gainage 1 jambe (30"G/30"D)
- 20 Squats lestés (10kg)
Étirements jusqu'à la fin des 20 minutes`},{name:`Triathlon - Circuit training`,date:`2026-09-22`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 2 fois, 10" de récup entre les exos, 1 minute entre chaque boucle :
- 20 Jumpingjacks
- 40 Gainage latéral avec rotation (20G/20D)
- 15 Dips
- 20 Fentes avant
- 40 Mouvements de bras papillon (chambre à air comme élastique)
- 20 Pompes spiderman
- 20 Arm leg raises
- 40 Battements de jambes ciseaux
- 1 minute de gainage 1 jambe (30"G/30"D)
- 40 Mouvements de crawl (20G/20D, chambre à air comme élastique)
- 10 Burpees
- 20 Curl biceps à la barre (barre à 20kg)
- 20 Superman`},{name:`Triathlon - Circuit training`,date:`2026-09-20`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 2 fois, 15" entre chaque exo, 20" tous les 3 exos :
- 30 Climbers
- 5 Burpees
- 30 Fentes avant
- 1min Gainage 1 jambe (30"G/30"D)
- 5 Burpees
- 30 Squats
- 20 Pompes
- 5 Burpees
- 1 min Chaise
- 40 Gainage latéral avec rotation (20G/20D)
- 5 Burpees
- 40 Pistol squats (20G/20D)`},{name:`Triathlon - Circuit training`,date:`2026-09-15`,duration:40,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois sans pause entre les exos :
- 20 Jumpingjacks
- 20 Superman
- 20 Montées de genoux
- 10 Inchworms
- 2x30 Squats (15" entre chaque série)
- 20 Fentes avant (10G/10D)
- 3x15 Soulevés de terre (haltères à 10kg chacune)
- 20 Pompes
- 2x1min Planche (15" entre chaque série)
- 40 Levées de bassin
- 20 Pistol squats (10G/10D)
- 2x1min Chaise (15" entre chaque série)
- 40 Levées de bassin 1 jambe (20G/20D)
- 50 Arm leg raise
- 2x1min Planche latérale (1min G/1min D)
- 40 Climbers
- 10 Burpees
- Finir les 40 minutes allouées avec du vélo tranquille`},{name:`Triathlon - Circuit training`,date:`2026-09-11`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 2 fois, sans pause entre les exos, 1 minute entre les boucles :
- 20 Climbers
- 40 Levées de bassin 1 jambe (20G/20D)
- 20 Pompes
- 20 Squats
- 40 Butterfly à l'élastique
- 20 Superman
- 20 Extension triceps à l'élastique
- 20 Arm-leg raises
- 40 Gainage latéral avec rotation (20G/20D)
- 40 Crawl à l'élastique
- 1' Planche
- 20 Curl biceps (barre à 20kg)
- 20 Russian twists`},{name:`Triathlon - Circuit training`,date:`2026-09-08`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, sans pause entre les exercices :
- 60 Genoux-coude
- 50 Levées de bassin
- 40 Squats
- 1' Gainage 1 jambe (30"G/30"D)
- 60 Curl biceps (barre à 20kg)
- 50 Russian twists
- 40 Dips
- 30 Sauts sur box
- 60 Montées de genoux
- 50 Superman
- 80 Gainage latéral avec rotation (40G/40D)
- 30 Pompes
- 60 Jumping jacks
- 50 Arm-leg raise
- 40 Touché talon
- 30 Tractions`},{name:`Triathlon - Réveil matin`,date:`2026-09-04`,duration:10,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, 20" de récupération entre chaque exercice :
- 30" Climbers
- 1' Chaise
- 1' Planche
- 50" Squats
- 30" Pompes
- 40" Levées de bassin
- 30" Russian Twists
- 40" Fentes avant
- 1' Gainage latéral avec rotation (30"G/30"D)`},{name:`Triathlon - Réveil matin`,date:`2026-09-01`,duration:10,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, 20" de récupération entre chaque exercice :
- 30" Climbers
- 1' Chaise
- 1' Planche
- 50" Squats
- 30" Pompes
- 40" Levées de bassin
- 30" Russian Twists
- 40" Fentes avant
- 1' Gainage latéral avec rotation (30"G/30"D)`},{name:`Triathlon - Réveil matin`,date:`2026-08-26`,duration:10,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, 20" de récupération entre chaque exercice :
- 30" Climbers
- 1' Chaise
- 1' Planche
- 50" Squats
- 30" Pompes
- 40" Levées de bassin
- 30" Russian Twists
- 40" Fentes avant
- 1' Gainage latéral avec rotation (30"G/30"D)`},{name:`Triathlon - Circuit training`,date:`2026-08-26`,duration:20,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, 15 secondes entre les exos :
- 3x20 Montées de genoux
- 3x20 Jumpingjacks
- 2x15 squats
- 2x10 Levées de bassin 1 jambe (1 série G/1 série D)
- 2x20 Montées sur box
- 2x10 Montées sur box avec poids (10kg)
- 2x10 Bulgarian squats (10kg)
- 1 minute Gainage 1 jambe (30"G/30"D)
- 20 Squats lestés (10kg)
Étirements jusqu'à la fin des 20 minutes`},{name:`Triathlon - Réveil matin`,date:`2026-08-22`,duration:10,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, 20" de récupération entre chaque exercice :
- 30" Climbers
- 1' Chaise
- 1' Planche
- 50" Squats
- 30" Pompes
- 40" Levées de bassin
- 30" Russian Twists
- 40" Fentes avant
- 1' Gainage latéral avec rotation (30"G/30"D)`},{name:`Triathlon - Circuit training`,date:`2026-08-17`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 3 fois, 10" de récup entre chaque exo, 1' entre chaque boucle :
- 20 Jumpingjacks
- 20 Pompes
- 30 Squats
- 40 Battements de jambes ciseaux
- 20 Jumpingjacks
- 40 Climbers
- 30 Fentes avant
- 1' gainage 1 jambe (30"G/30"D)
- 20 Jumpingjacks
- 20 Arm leg raises
- 1 min chaise
- 40 Gainage latéral avec rotation (20G/20D)`},{name:`Triathlon - Circuit training`,date:`2026-08-14`,duration:10,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, 20" de récupération entre chaque exercice :
- 30" Climbers
- 1' Chaise
- 1' Planche
- 50" Squats
- 30" Pompes
- 40" Levées de bassin
- 30" Russian Twists
- 40" Fentes avant
- 1' Gainage latéral avec rotation (30"G/30"D)`},{name:`Triathlon - Circuit training`,date:`2026-08-14`,duration:20,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, sans pause entre les exos.
Pour les circuits à l'élastique, j'utilise 2 chambres à air pour la résistance, donc aucune idée de la force de résistance.
Circuit technique donc bien se concentrer sur l'exécution du mouvement et pas sur la rapidité :
- 30 Climbers
- 20 Butterfly à l'élastique
- 20 Curl biceps à la barre (barre à 20kg)
- 1 minute gainage 1 jambe (30"G/30"D)
- 60 Mouvements de crawl avec élastique (30G/30D)
- 40 Rotation épaule avec élastique (20G/20D)
- 20 Butterfly inversé à l'élastique
- 20 Chest press à l'élastique
- 40 Gainage latéral avec rotation (20G/20D)
- 20 Mouvements papillon avec élastique
- 20 Tirage vertical triceps à l'élastique (début du mouvement, avec les bras qui s'élèvent au-dessus des épaules)
- 10 Superman
- 40 Mouvements papillon avec élastique (fin du mouvement, bras qui reviennent vers l'arrière)`},{name:`Triathlon - Circuit training`,date:`2026-08-07`,duration:12,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, 40" d'effort, 20" de récup :
- Jumpingjacks
- Pompes spiderman
- Gainage latéral avec rotation à droite
- Fentes avant
- Burpees
- Gainage latéral avec rotation à gauche
- Superman
- Climbers
- Levées de bassin surélevé 1 jambe jambe droite
- Arm leg plank
- Battements de jambes ciseaux
- Levées de bassin surélevé 1 jambe jambe gauche`},{name:`Triathlon - Réveil matin`,date:`2026-08-03`,duration:15,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, 15" entre chaque exo :
- 30 Jumpingjacks
- 40 Montées de genoux
- 10 Pompes
- 20 Squats sumo
- 20 Squats
- 20 Fentes avant
- 10 Pompes
- 20 Boxe punches
- 20 Tirage triceps à l'élastique (résistance 35kg)
- 20 Curl biceps à la barre (barre à 20kg)
- 10 Pompes
- 20 Battements de jambes ciseaux
- 20 Climbers
- 20 Russian twists`},{name:`Triathlon - Circuit training`,date:`2026-07-30`,duration:20,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Et on enchaîne avec un deuxième circuit training, j'ai pris du retard dans la semaine pas le choix, mais ça pique 🥵

Circuit à faire 1 fois, 15 secondes entre les exos :
- 3x20 Montées de genoux
- 3x20 Jumpingjacks
- 2x15 squats
- 2x10 Levées de bassin 1 jambe (1 série G/1 série D)
- 2x20 Montées sur box
- 2x10 Montées sur box avec poids (10kg)
- 2x10 Bulgarian squats (10kg)
- 1 minute Gainage 1 jambe (30"G/30"D)
- 20 Squats lestés (10kg)
Étirements jusqu'à la fin des 20 minutes`},{name:`Triathlon - Circuit training`,date:`2026-07-30`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Pour les mouvements de nage, je n'ai qu'un seul élastique, et il sert pour le tirage vertical. Pour pas perdre de temps à switcher l'élastique, j'ai pris 2 vieilles chambres à air de vélo, donc pour la résistance je sais pas ce que ça vaut 😂

Circuit à faire 2 fois, 15 secondes entre les exos, 1 minute entre chaque boucle :
- 40 Jumpingjacks
- 40 Squats sumo
- 40 Battements de jambes ciseaux
- 20 Curl biceps à la barre (20kg)
- 40 Mouvements de nage papillon avec les bras
- 40 Jumpingjacks
- 40 Squats
- 40 Climbers
- 20 Tirage vertical triceps (élastique à 35kg)
- 40 Mouvements de nage crawl (20G/20D)
- 40 Jumpingjacks
- 40 Fentes avant
- 40 Russian twists
- 20 Curl biceps à la barre (20kg)`},{name:`Triathlon - Circuit training`,date:`2026-07-22`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 2 fois, 15 secondes de récup entre les exos, 1 minute entre chaque boucle :
- 40 Montées de genoux
- 20 Arm leg raises
- 10 Sauts de grenouille
- 10 Burpees
- 40 Climbers
- 40 Squats sumo
- 15 Dips
- 40 Gainage latéral avec rotation (20G/20D)
- 40 Squats
- 20 Pompes spiderman
- 40 Russian twist
- 40 Fentes avant (20G/20D)`},{name:`Triathlon - Circuit training`,date:`2026-07-16`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`- 40 Montées de genoux
- 15 Dips
- 20 Superman
- 30 sec Gainage latéral (15"G/15"D)
- 10 Sauts de grenouille
- 20 Pompes
- 1 min Planche
- 20 Burpees
- 40 Fentes avant (20G/20D)
- Finir le temps restant des 30 minutes sur vélo tranquille`},{name:`Triathlon - Réveil matin`,date:`2026-07-13`,duration:15,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, sans pause entre les exos :
- 30 Jumpingjacks
- 40 Montées de genoux
- 10 Pompes
- 20 Squats sumo
- 20 Squats
- 20 Fentes avant (10G/10D)
- 10 Pompes
- 20 Coups de poing
- 20 Extension triceps à l'élastique (35kg)
- 20 Curl biceps à la barre (20kg)
- 10 Pompes
- 20 Battements de jambes ciseaux
- 20 Climbers
- 20 Russian twists`},{name:`Triathlon - Circuit training`,date:`2026-07-09`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 2 fois, 15" entre chaque exo, 1 minute entre chaque boucle :
- 40 Montées de genoux
- 20 Arm leg raises (10G/10D)
- 10 Sauts de grenouille
- 10 Burpees
- 40 Climbers
- 40 Squats sumo
- 15 Dips
- 40 Gainage latéral avec rotation (20G/20D)
- 40 Squats
- 20 Pompes spiderman
- 40 Russian twists
- 40 Fentes avant (20G/20D)`},{name:`Triathlon - Circuit training`,date:`2026-07-08`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 3 fois, 15" entre chaque exo, 1 minute entre chaque boucle :
- 40 Montées de genoux
- 40 Squats
- 20 Pas du patineur (10G/10D)
- 1 minute Gainage latéral (30"G/30"D)
- 40 Squats sumo
- 40 Jumpingjacks
- 1 minute Planche
- 40 Levées de bassin
- 20 Pompes
- 1 minute Chaise
- 40 Russian twists
- 20 Arm leg raises (10G/10D)`},{name:`Triathlon - Circuit training`,date:`2026-07-02`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Faire 3 boucles, 15 secondes de repos entre chaque exo, 1 minute entre chaque boucle :
- 40 Jumpingjacks
- 20 Pas du patineur (10G/10D)
- 40 Montées de genoux
- 10 Sauts de grenouille
- 20 Pompes
- 30 Squats
- 40 Montées de genoux
- 20 Planches avec rotation (10G/10D)
- 20 Planches avec ouverture de jambe (10G/10D)
- 10 Burpees
- 20 Crunchs
- 30 Fentes avant`},{name:`Triathlon - Réveil matin`,date:`2026-06-17`,duration:10,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`20 secondes de récup entre les exos :
- Climbers 30 sec
- Chaise 1 min
- planche 1 min
- Squats 50 sec
- Pompes 30 sec
- Levées de bassin (bridge) 40 sec
- Russian Twist 30 sec
- Fentes avant (lunges) 40 sec
- Planche costale (à droite puis à gauche) 1 min`},{name:`Triathlon - Circuit training`,date:`2026-06-16`,duration:20,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, 10 secondes de repos entre chaque exercice, 20 secondes tous les 3 exos :
- 40 Climbers
- 40 Fentes avant (20G/20D)
- 40 Montées de genoux
- 1min de gainage 1 jambe (30"G/30"D)
- 30 Squats
- 30 Jumpingjacks
- 20 Pompes
- 1 minute Chaise
- 20 Burpees
- 20 Gainage latéral avec pivot (10G/10D)
- 20 Pistol squats (10G/10D)
- 10 Sauts de grenouille`},{name:`Triathlon - Circuit training`,date:`2026-06-11`,duration:33,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Le circuit est bien costaud ! Les 10 Squats à rester en bas pendant 10 secondes à chaque fois c'est interminable, les cuisses en feu à plus pouvoir marcher !

15 minutes de vélo pour s'échauffer, puis enchaîner le circuit 2 fois, sans pause entre les exos, 30" de pause entre chaque boucle :
- 10 Squats avec 10" statique en bas puis extension
- 50 Climbers
- 2x10 Fentes sautées
- 1 min Gainage 1 jambe (30"G/30"D)
- 2x40" Chaise, puis 5 extensions
- 20 Pompes`},{name:`Triathlon - Circuit training`,date:`2026-06-09`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, sans pause entre les exos :
- 15 min vélo tranquille
- 30 Squats
- 15 Pompes
- 10 Descente box avec extension
- 30 Fentes avant
- 2x40 Levées de bassin 1 jambe surélevée
- 10 Sauts de grenouille
- 30 Calf raises
- 20 Kettlebell Swing 2 bras (10kg)
- 10 Sauts sur box
- 2x15 Montées sur box avec poids (20kg)
- 40 Climbers
- 10 Burpees`},{name:`Triathlon - Circuit training`,date:`2026-06-05`,duration:20,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois, 15" de récup entre les séries, sans récup entre les exos :
- 3x 20 Montées de genoux + 20 Jumpingjacks
- 2x15 Squats
- 2x10 Levées de bassins 1 jambe (5G/5D)
- 2x20 Montées sur box
- 2x10 Montées sur box avec poids (haltères à 10kg chacune)
- 2x10 Fentes bulgares avec poids (haltères à 10kg chacune)
- 1min Gainage 1 jambe (30"G/30"D)
- 20 Squats avec poids (haltères à 10kg chacune)
- Etirements 5 minutes`},{name:`Triathlon - Circuit training`,date:`2026-06-02`,duration:42,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 1 fois sans pause entre les exos :
- 20 Jumpingjacks
- 20 Superman
- 20 Montées de genoux
- 10 Inchworms
- 2x30 Squats (15" entre chaque série)
- 20 Fentes avant (10G/10D)
- 3x15 Soulevés de terre (haltères à 10kg chacune)
- 20 Pompes
- 2x1min Planche (15" entre chaque série)
- 40 Levées de bassin
- 20 Pistol squats (10G/10D)
- 2x1min Chaise (15" entre chaque série)
- 40 Levées de bassin 1 jambe (20G/20D)
- 50 Arm leg raise
- 2x1min Planche latérale (1min G/1min D)
- 40 Climbers
- 10 Burpees
- Finir les 40 minutes allouées avec du vélo tranquille`},{name:`Triathlon - Circuit training`,date:`2026-05-29`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 2 fois sans récup entre les exos, 1 min de récup entre chaque boucle :
- 30 Climbers
- 30 Levées de bassin 1 jambe (15G/15D)
- 20 Triceps Pull Down (élastique à 35kg)
- 1 min Chaise
- 30 extensions triceps debout buste penché (6kg/haltère)
- 15 Dips
- 15 Superman
- 20 Rotation épaule (10G/10D, élastique 35kg)
- 30 Arm-leg raise
- 1 min Planche
- 20 Curl biceps (10G/10D, 10kg/haltère)
- 20 Pullover (20kg)
- 40 Gainage latéral avec rotation (20G/20D)
- 20 Russian twist
- 15 Pompes`},{name:`Triathlon - Circuit training`,date:`2026-05-27`,duration:28,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit de 16 exos à enchaîner sans pause :
- 60 Genoux-coude
- 50 Levées de bassins
- 40 Squats
- 1 min Gainage 1 jambe (30"G/30"D)
- 60 Curl biceps (5kg/haltère)
- 50 Russian twist
- 40 Dips
- 30 Sauts sur box
- 60 Montées de genoux
- 50 Superman
- 80 Gainage latéral avec rotation (40G/40D)
- 30 Pompes
- 60 Jumpingjacks
- 50 Arm-leg raise
- 40 Touché talon
- 30 Tractions`},{name:`Triathlon - Circuit training`,date:`2026-05-20`,duration:20,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`10" de récup entre chaque exo, 20" tous les 3 exos :
- 40 Climbers
- 40 Fentes avant
- 40 Montées de genoux
- 1 min Gainage 1 jambe (30"G/30"D)
- 30 Squats
- 30 Jumpingjacks
- 20 Pompes
- 1 min Chaise
- 20 Burpees
- 20 Planche latérale avec rotation (10G/10D)
- 20 Pistol squats (10G/10D)
- 10 Sauts de grenouille`},{name:`Triathlon - Circuit training`,date:`2026-05-19`,duration:24,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 3 fois, 1 min de récup entre chaque boucle :
- 30 Jumpingjacks
- 30 Squats
- 30 Dips
- 20 Climbers
- 20 Superman
- 20 Russian twist
- 20 Fentes avant (10G+10D)
- 10 Pompes
- 10 Burpees`},{name:`Triathlon - Circuit training`,date:`2026-05-12`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Faire le circuit sans pause entre les exos (sauf ceux précisés) :
- 20 Russian twist
- 20 Climbers
- 30 Dips
- 20 Superman
- 40 Levées de bassin
- 50 Arm-leg raises
- 2x1 min Planche R15"
- 3x15 Soulevé de terre à 30kg R15"
- 10 Inchworms
- 2x1 min Planche latérale (1 min G/1 min D) R15"
- 40 Levées de bassin 1 jambe (20G/20D)
- 20 Pompes
- 5 min Vélo elliptique
- 5 min étirements`},{name:`Triathlon - Circuit training`,date:`2026-05-11`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Faire 2 boucles, 15" de récup entre les exos, 1' entre chaque boucle :
- 1 min Corde à sauter
- 20 Arm-leg raises
- 10 Sauts de grenouille
- 10 Burpees
- 40 Climbers
- 40 Squats sumo
- 15 Dips
- 40 Planche latérale avec rotation (20G/20D)
- 40 Squats
- 20 Pompes spiderman
- 40 Russian twist
- 40 Fentes avant`},{name:`Triathlon - Circuit training`,date:`2026-05-07`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`16 exos à enchaîner sans pause :
- 60 Genoux-coudes
- 50 Levées de bassin
- 40 Squats
- 1min gainage 1 jambe (30" G/30" D)
- 60 Curl biceps barre à 12kg
- 50 Russian Twists
- 40 Dips
- 30 Sauts sur box
- 60 Montées de genoux
- 50 Superman
- 80 Gainage latéral avec rotation (40G/40D)
- 30 Pompes
- 60 Jumpingjacks
- 50 Arm-leg raises
- 40 Touché talons
- 30 Tractions`},{name:`Triathlon - Circuit training`,date:`2026-05-07`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 2 fois, 15" entre les exos, 1' entre chaque boucle :
- 1min de corde à sauter
- 40 Squats
- 20 Pas du patineur (10G/10D)
- 1min Gainage latéral (30" G/30" D)
- 40 Squats Sumo
- 40 Jumpingjacks
- 1min Planche
- 40 Levées de bassin
- 20 Pompes
- 1min Chaise
- 40 Russian Twists
- 20 Arm-leg raise`},{name:`Triathlon - Circuit training`,date:`2026-05-03`,duration:40,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`- 15 minutes sur le vélo elliptique des parents
- 20 Jumpingjacks
- 20 Superman
- 20 Montées de genoux
- 10 Inchworms
- 2x30 Squats (R15")
- 20 Fentes avant
- 3x15 Soulevé de terre à 30kg (R15")
- 20 Pompes
- 2x1' Planche (R15")
- 40 Levées de bassin
- 20 Pistol Squats (10 gauche/10 droite)
- 2x1' Chaise (R15")
- 40 Levées de bassin 1 jambe (20 gauche/20droite)
- 50 Arm leg raise
- 2x1' Planche latérale (1' gauche/1' droite)
- 40 Climbers
- 10 Burpees`},{name:`Triathlon - Circuit training`,date:`2026-04-28`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit à faire 3 fois, 15 sec entre les exos, 1min entre chaque boucle :
- 40 Jumpingjacks
- 20 Pas du patineur (10 gauche/10 droite)
- 40 Montées de genoux
- 10 Sauts de grenouille
- 20 Pompes
- 30 Squats
- 1 minute de corde à sauter
- 20 Planche avec rotation (10 gauche/10 droite)
- 20 Planche avec 1 jambe qui s'écarte(10 gauche/10 droite)
- 10 Burpees
- 20 Crunchs
- 30 Fentes avant`},{name:`Triathlon - Réveil matin`,date:`2026-04-21`,duration:10,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Récup 20 secondes entre les exos

Climbers 30 sec
Chaise 1 min
Planche 1 min
Squats 50 sec
Pompes 30 sec
Levées de bassin (bridge) 40 sec
Russian Twist 30 sec
Fentes avant (lunges) 40 sec
Planche costale (à droite puis à gauche) 1 min`},{name:`Triathlon - Circuit training`,date:`2026-04-16`,duration:20,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`10 secondes de repos entre chaque exercice
20 secondes de repos tous les 3 exos

- 40 Climbers
- 40 Fentes avant
- 40 Montées de genoux
- 30 secondes gainage jambe gauche levée, 30 secondes gainage jambe droite levée
- 30 Squats
- 30 Jumping jacks
- 20 Pompes
- 1 minute Chaise
- 20 Burpees
- 10 Planches latérales avec rotation à gauche + 10 à droite
- 10 Squats 1 jambe à gauche + 10 à droite
- 10 Sauts de grenouille`},{name:`Triathlon - Circuit training`,date:`2026-04-13`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Enchainer les exercices pendant 30 minutes
15 secondes de récupération entre chaque exercice, 1 minute entre chaque bloc de 12 exercices

- Jumping jack
- Squats
- Montées de genoux
- Planche
- Jumping jack
- Pompes
- Montées de genoux
- Battements de jambes ciseaux
- Jumping jack
- Climbers
- Montées de genoux
- Fentes avant`},{name:`Triathlon - Réveil matin`,date:`2026-04-10`,duration:10,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Récup 20 secondes entre les exos

Climbers 30 sec
Chaise 1 min
Planche 1 min
Squats 50 sec
Pompes 30 sec
Levées de bassin (bridge) 40 sec
Russian Twist 30 sec
Fentes avant (lunges) 40 sec
Planche costale (à droite puis à gauche) 1 min`},{name:`Triathlon - Circuit training`,date:`2026-04-07`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`10 secondes de repos entre chaque exercice
Enchaîner les exercices pendant 30 minutes

- 20 Jumping jacks
- 20 Pompes
- 30 Squats
- 40 Battements de jambes "ciseaux"
- 20 Jumping jacks
- 40 Climbers
- 30 Fentes avant
- 30 sec gainage sur jambe gauche + 30 sec gainage sur jambe droite
- 20 Jumping jacks
- 20 Arm leg raises
- 1 minute Chaise
- 20 Side plank rotation à gauche + 20 à droite`},{name:`Triathlon - Réveil matin`,date:`2026-04-05`,duration:10,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Récup 20 secondes entre les exos

Climbers 30 sec
Chaise 1 min
Planche 1 min
Squats 50 sec
Pompes 30 sec
Levées de bassin (bridge) 40 sec
Russian Twist 30 sec
Fentes avant (lunges) 40 sec
Planche costale (à droite puis à gauche) 1 min`},{name:`Triathlon - Circuit training`,date:`2026-03-31`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Echauffement 15-20 minutes sur Zwift
- 30 Squats
- 15 Pompes
- 10 Sauts sur box
- 30 Lunges
- 20 Levées de bassin à 1 jambe (jambes surélevées)
- 10 Frog jumps
- 30 Calf raise
- 20 Kettlebell swing à 2 bras
- 10 Sauts sur box
- 2x15 Montées sur box à 20kg
- 40 Climbers
- 10 Burpees`},{name:`Triathlon - Circuit training`,date:`2026-03-27`,duration:22,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Faire le circuit 3 fois, 1 minute de récupération entre chaque boucle, pas de pause entre les exos

- 30 Jumpingjack
- 30 Squats
- 30 Dips
- 20 Climbers
- 20 Superman
- 20 Russian twist
- 10 Fentes avant
- 10 Pompes
- 10 Burpees`},{name:`Triathlon - Cardio training`,date:`2026-03-24`,duration:15,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`- 30 Jumping Jack
- 40 Montées de genoux
- 10 Pompes
- 20 Squats sumo
- 20 Squats
- 20 Fentes avant
- 10 Pompes
- 20 Boxe punch
- 20 Triceps Pull Down
- 20 Curl Biceps (à 16kg)
- 10 Pompes
- 20 Battements de jambes ciseaux
- 20 Climbers
- 20 Russian twist`},{name:`Triathlon - Réveil matin`,date:`2026-03-20`,duration:10,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Récup 20 secondes entre les exos

Climbers 30 sec
Chaise 1 min
Planche 1 min
Squats 50 sec
Pompes 30 sec
Levées de bassin (bridge) 40 sec
Russian Twist 30 sec
Fentes avant (lunges) 40 sec
Planche costale (à droite puis à gauche) 1 min`},{name:`Triathlon - Renforcement`,date:`2026-03-17`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Circuit de 16 exercices à enchainer sans pause

- 60 Genoux-coude
- 50 Levées de bassin
- 40 Squats
- 30 secondes de gainage jambe gauche levée + 30 secondes jambes droite levée
- 60 Curl barre (à 16kg)
- 50 Russian twist
- 40 Dips
- 30 sauts sur boîte
- 60 Montées de genoux
- 50 Superman
- 40 Gainage latéral avec rotation à gauche + 40 à droite
- 30 Pompes
- 60 Jumping jack
- 50 Arm-leg raise
- 40 Touchés talon
- 30 Tractions`},{name:`Triathlon - Réveil matin`,date:`2026-03-11`,duration:10,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Récup 20 secondes entre les exos

Climbers 30 sec
Chaise 1 min
Planche 1 min
Squats 50 sec
Pompes 30 sec
Levées de bassin (bridge) 40 sec
Russian Twist 30 sec
Fentes avant (lunges) 40 sec
Planche costale (à droite puis à gauche) 1 min`},{name:`Triathlon - Réveil matin`,date:`2026-03-10`,duration:10,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Récup 20 secondes entre les exos

Climbers 30 sec
Chaise 1 min
Planche 1 min
Squats 50 sec
Pompes 30 sec
Levées de bassin (bridge) 40 sec
Russian Twist 30 sec
Fentes avant (lunges) 40 sec
Planche costale (à droite puis à gauche) 1 min`},{name:`Triathlon - Réveil matin`,date:`2026-03-03`,duration:10,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Récup 20 secondes entre chaque exercice

Climbers 30 sec
Chaise 1 min
planche 1 min
Squats 50 sec
Pompes 30 sec
Levées de bassin (bridge) 40 sec
Russian Twist 30 sec
Fentes avant (lunges) 40 sec
Planche costale (à droite puis à gauche) 1 min`},{name:`Triathlon - Réveil matin`,date:`2026-02-17`,duration:9,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`40sec / 20sec récup
#1: climbers
#2: chaise
#3: planche
#4: Squats
#5: Pompes( sur les genoux si trop difficile)
#6: Levée de bassin
#7: Russian twist
#8: fentes avant
#9: 20sec planche coté droit+20sec planche coté gauche`},{name:`Triathlon - Réveil matin`,date:`2026-02-13`,duration:15,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`40sec / 20sec récup
#1: Jumpingjack
#2: fentes avant
#3: montées de genoux
#4: planche 20sec coté droit 20sec coté gauche
#5: Squats
#6: Russian twist
#7: Pompes( sur les genoux si trop difficile)
#8: chaise
#9: Superman
#10: planche
#11:Squats 20sec jambe droite 20sec jambe gauche
#12: levé de bassin
#13: climbers
#14: Sumo squats
#15: Burpees`},{name:`Triathlon - Circuit training - 2x10 min de 30/30`,date:`2026-02-04`,duration:20,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`30sec / 30sec récup
#1: Jumpingjack
#2: Squats
#3: Dips
#4: climbers
#5: Superman
#6: Russian twist
#7: fentes avant
#8: Planche
#9: Pompes( sur les genoux si trop difficile)
#10: Burpees!!!`},{name:`Triathlon - Circuit training`,date:`2026-01-29`,duration:50,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Echauffement 5min ( jumping jack, montées de genoux,...)

Faire 5 fois, 20sec entre les exos
#1 : 10 burpees
#2 : 50 climbers
#3 : 40 fentes avant
#4 : 1 min de planche
#5 : 1min de chaise suivi de 5 extensions (sauts vers le haut)
#6 : 20 pompes

Etirements 5 min`},{name:`Triathlon - Circuit training - 6x30/30`,date:`2026-01-23`,duration:6,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Répéter 6 fois
Hard
30 sec @ 8-10 RPE
#1 : Jumping jacks
#2: Mountain climbers
#3: Squat
#4: Pompes
#5: Fentes avant
#6: Planche
Easy
30 sec @ 5-7 RPE`},{name:`Triathlon - Réveil matin`,date:`2026-01-16`,duration:15,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`40sec / 20sec récup
#1: climbers
#2: fentes avant
#3: montées de genoux
#4: planche 20sec coté droit 20sec coté gauche
#5: Squats
#6: Jumpingjack
#7: Pompes( sur les genoux si trop difficile)
#8: chaise
#9: Burpees
#10: planche
#11:Squats 20sec jambe droite 20sec jambe gauche
#12: Saut de grenouille`},{name:`Triathlon - Réveil matin`,date:`2026-01-09`,duration:15,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`40sec / 20sec récup
#1: Jumpingjack
#2: fentes avant
#3: montées de genoux
#4: planche 20sec coté droit 20sec coté gauche
#5: Squats
#6: Russian twist
#7: Pompes( sur les genoux si trop difficile)
#8: chaise
#9: Superman
#10: planche
#11:Squats 20sec jambe droite 20sec jambe gauche
#12: levé de bassin
#13: climbers
#14: Sumo squats
#15: Burpees`},{name:`Triathlon - Circuit training`,date:`2026-01-02`,duration:50,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Echauffement 5min ( jumping jack, montées de genoux,...)
Faire 5 fois, 1min de récup entre les block et 20sec entre les exos
#1: 10 burpees
#2: 50 climbers
#3: 40 fentes avant
#4: 1 min de planche
#5 : 1min de chaise suivi de 5 extensions(sauts vers le haut)
#6: 20 pompes

Streching 5 min`},{name:`Triathlon - Réveil matin`,date:`2025-12-27`,duration:9,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`40sec / 20sec récup
#1: climbers
#2: chaise
#3: planche
#4: Squats
#5: Pompes( sur les genoux si trop difficile)
#6: Levée de bassin
#7: Russian twist
#8: fentes avant
#9: 20sec planche coté droit+20sec planche coté gauche`},{name:`Triathlon - Circuit training - 3x12x40/20sec`,date:`2025-12-17`,duration:48,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Faire 3 tours avec 40" d'effort et 20" de récup entre chaque exo :
#1: Jumping jacks
#2: Mountain climbers
#3: Squat
#4: Pompes
#5: Fentes avant
#6: Planche
#7:Chaises
#8: Russian twist
#9: Burpees
#10: levées de bassin (" bridge")
#11: Dips
#12: Planche à droite et à gauche`},{name:`Triathlon - Circuit 2x15min de 30/30`,date:`2025-12-11`,duration:30,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Faire 2 tours de 30sec d'effort / 30sec récup :
#1: Jumpingjack
#2: fentes avant
#3: montées de genoux
#4: planche 20sec coté droit 20sec coté gauche
#5: Squats
#6: Russian twist
#7: Pompes( sur les genoux si trop difficile)
#8: chaise
#9: Superman
#10: planche
#11:Squats 20sec jambe droite 20sec jambe gauche
#12: levé de bassin
#13: climbers
#14: Sumo squats
#15: Burpees`},{name:`Triathlon - Cardio training`,date:`2025-12-05`,duration:50,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`En faire le plus possible (en max 4min) avec 1min de récup
#1: Jumping jack (Total : 270)
#2: Montées de genoux (Total : 246)
#3: Squats (Total : 121)
#4: Pompes (Total : 72)
#5: fentes avant avec poids (Total avec 2 disques de 10kg : 78 (39/jambe))
#6 levées de bassin sur une jambe, puis l'autre (Total : 60 (30/jambe))
#7: Climber (Total : 144)
#8: Chaise (Total : 90"-R15"-75"-R15"-45")
#9: planche (Total : 60"-R30"-60"-R30"-45"-R15")
#10: Burpees (Total : 33)`},{name:`Triathlon - Réveil matin`,date:`2025-11-28`,duration:9,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`40sec / 20sec récup
#1: climbers
#2: chaise
#3: planche
#4: Squats
#5: Pompes( sur les genoux si trop difficile)
#6: Levée de bassin
#7: Russian twist
#8: fentes avant
#9: 20sec planche coté droit+20sec planche coté gauche`},{name:`Triathlon - Circuit training - 2x12x40/20sec`,date:`2025-11-21`,duration:36,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`#1: Jumping jacks
#2: Mountain climbers
#3: Squat
#4: Pompes
#5: Fentes avant
#6: Planche
#7:Chaises
#8: Russian twist
#9: Burpees
#10: levées de bassin (" bridge")
#11: Dips
#12: Planche à droite et à gauche

Répéter 12 fois
Hard
40 sec @ 8-10 RPE
Easy
20 sec @ 5-7 RPE

Recovery
2 min @ 6-7 RPE

Répéter 12 fois
Hard
40 sec @ 8-10 RPE
Easy
20 sec @ 5-7 RPE

Cool Down - Streching
10 min @ 3-5 RPE`},{name:`Triathlon - Circuit training - 2x10x1min/30sec`,date:`2025-11-14`,duration:41,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Répéter 10 fois
Hard
1 min @ 8-10 RPE
#1: Jumping jacks #2: Mountain climbers #3: Squat #4: Pompes #5: Fentes avant #6: Planche #7:Chaises #8: Russian twist #9: Burpees
Easy
30 sec @ 5-7 RPE

Recovery
1 min @ 6-7 RPE

Répéter 10 fois
Hard
1 min @ 8-10 RPE
#1: Jumping jacks #2: Mountain climbers #3: Squat #4: Pompes #5: Fentes avant #6: Planche #7:Chaises #8: Russian twist #9: Burpees
Easy
30 sec @ 5-7 RPE

Streching
10 min @ 3-5 RPE`},{name:`Triathlon - Réveil matin`,date:`2025-11-07`,duration:12,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`40sec / 20sec récup
#1: climbers
#2: fentes avant
#3: montées de genoux
#4: planche 20sec coté droit 20sec coté gauche
#5: Squats
#6: Jumpingjack
#7: Pompes( sur les genoux si trop difficile)
#8: chaise
#9: Burpees
#10: planche
#11:Squats 20sec jambe droite 20sec jambe gauche
#12: Saut de grenouille`},{name:`Triathlon - Réveil matin`,date:`2025-10-31`,duration:9,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`40sec / 20sec récup
#1: climbers
#2: chaise
#3: planche
#4: Squats
#5: Pompes( sur les genoux si trop difficile)
#6: Levée de bassin
#7: Russian twist
#8: fentes avant
#9: 20sec planche coté droit+20sec planche coté gauche`},{name:`Triathlon - Circuit training - 2x6x40/20`,date:`2025-10-24`,duration:12,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`Répéter 6 fois
Hard
40 sec @ 8-10 RPE
#1 : Jumping jacks
#2: Mountain climbers
#3: Squat
#4: Pompes
#5: Fentes avant
#6: Planche
Easy
20 sec @ 5-7 RPE

Répéter 6 fois
Hard
40 sec @ 8-10 RPE
#1 : Jumping jacks
#2: Mountain climbers
#3: Squat
#4: Pompes
#5: Fentes avant
#6: Planche
Easy
20 sec @ 5-7 RPE`},{name:`Triathlon - Réveil matin`,date:`2025-10-17`,duration:10,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`40sec / 20sec récup
#1: Jumpingjack
#2: Squats
#3: Dips
#4: climbers
#5: Superman
#6: Russian twist
#7: fentes avant
#8: Planche
#9: Pompes( sur les genoux si trop difficile)
#10: Burpees!!!`},{name:`Triathlon - Réveil matin`,date:`2025-10-12`,duration:9,tags:[V.sport,V.cardio],programs:[`triathlonIronmanProgram`],description:`40sec / 20sec récup
#1: climbers
#2: chaise
#3: planche
#4: Squats
#5: Pompes( sur les genoux si trop difficile)
#6: Levée de bassin
#7: Russian twist
#8: fentes avant
#9: 20sec planche coté droit+20sec planche coté gauche`}],Jl=[{name:`Les 8 assassins de l'équinoxe + Lithopédion + Le geyser des mariés`,date:`2025-11-01`,duration:600,tags:[V.creating,V.first],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Le geyser des mariés + La loi du plus fort + Le roi bleu + Faux sangblants`,date:`2025-11-02`,duration:660,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Le cor de l'Apocalypse`,date:`2025-11-03`,duration:120,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Le jardin d'Eden + Le démon de la lune`,date:`2025-11-04`,duration:210,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`L'œil de l'escroc`,date:`2025-11-05`,duration:195,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Le sang des âmes sœurs + La mémoire de l'eau`,date:`2025-11-06`,duration:210,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Qui sème le vent…`,date:`2025-11-07`,duration:120,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Spore des profondeurs + Les crocs du désert + Le berger du troupeau`,date:`2025-11-08`,duration:525,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Le royaume enseveli + Le dieu de la forêt + Pixies en danger !`,date:`2025-11-09`,duration:390,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`La voie de l'ombre + Envaser`,date:`2025-11-10`,duration:300,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Tout feu, tout flamme + Prison cristalline + La ruine du serpent osseux + tous les jets de dés + ajout de monstres`,date:`2025-11-11`,duration:420,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Le solstice des héros`,date:`2025-11-12`,duration:120,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`La mort n'est qu'un autre chemin`,date:`2025-11-13`,duration:135,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Forteresse de glace + Gardiens du désert + Un anneau pour les gouverner tous + ajout de monstres`,date:`2025-11-14`,duration:345,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`David et Goliath + Maître des airs + Mort et désolation`,date:`2025-11-15`,duration:435,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Mort et désolation + Prédateur et prédateur alpha + La cité des brumes + Hôtel infini`,date:`2025-11-16`,duration:465,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Qui sifflent sur vos têtes + Roulotte de cirque`,date:`2025-11-17`,duration:225,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Trésor maudit`,date:`2025-11-18`,duration:180,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Trésor maudit + Rats du désert`,date:`2025-11-19`,duration:150,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`L'île verdoyante`,date:`2025-11-20`,duration:165,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Village lycanthrope`,date:`2025-11-21`,duration:180,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Spectacle de marionnettes + Gardien de la souffrance`,date:`2025-11-22`,duration:585,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Relique dans la cité souterraine + Stratégie martiale + Ère glaciaire`,date:`2025-11-23`,duration:645,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Tremblement de terre révélateur + Dans l'ombre du volcan`,date:`2025-11-24`,duration:225,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons`},{name:`Collision avec le Labyrinthe sans fin`,date:`2025-11-25`,duration:135,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Rédaction des brouillons.
 Fin des brouillons !`},{name:`Ajout de monstres au bestiaire`,date:`2025-11-26`,duration:240,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Listing de tous les monstres à créer`},{name:`Ajout de monstres au bestiaire`,date:`2025-11-27`,duration:90,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Remplissage des cartes de monstres`},{name:`Ajout de monstres au bestiaire`,date:`2025-11-28`,duration:270,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Remplissage des cartes de monstres`},{name:`Ajout de monstres au bestiaire`,date:`2025-11-29`,duration:435,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Remplissage des cartes de monstres`},{name:`Ajout de monstres au bestiaire`,date:`2025-11-30`,duration:495,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Remplissage des cartes de monstres`},{name:`Ajout de monstres au bestiaire`,date:`2025-12-01`,duration:180,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Remplissage des cartes de monstres`},{name:`Ajout de monstres au bestiaire`,date:`2025-12-02`,duration:315,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Remplissage des cartes de monstres`},{name:`Ajout de monstres au bestiaire`,date:`2025-12-03`,duration:120,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Remplissage des cartes de monstres`},{name:`Ajout de monstres au bestiaire`,date:`2025-12-04`,duration:105,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Listing et remplissage de tous les monstres terminé.
Au total, c'est 289 monstres qui ont été créés 🥵`},{name:`Ajout des PNJ`,date:`2025-12-05`,duration:90,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Listing de tous les PNJ à créer`},{name:`Ajout des PNJ`,date:`2025-12-06`,duration:375,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Listing de tous les PNJ à créer + génération d'images des PNJ`},{name:`Ajout des PNJ`,date:`2025-12-07`,duration:405,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Génération d'images des PNJ`},{name:`Ajout des PNJ`,date:`2025-12-08`,duration:180,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Génération d'images des PNJ`},{name:`Ajout des PNJ`,date:`2025-12-09`,duration:165,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Génération d'images des PNJ`},{name:`Ajout des PNJ`,date:`2025-12-10`,duration:150,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Génération d'images des PNJ`},{name:`Ajout des PNJ`,date:`2025-12-11`,duration:90,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Génération d'images des PNJ`},{name:`Ajout de lieux`,date:`2025-12-12`,duration:120,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Génération d'images des lieux`},{name:`Ajout de lieux`,date:`2025-12-13`,duration:150,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Génération d'images des lieux`},{name:`Ajout de lieux`,date:`2025-12-14`,duration:165,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Génération d'images des lieux`},{name:`Ajout de lieux`,date:`2025-12-15`,duration:105,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Génération d'images des lieux`},{name:`Ajout de lieux`,date:`2025-12-16`,duration:105,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Génération d'images des lieux`},{name:`Ajout de lieux`,date:`2025-12-17`,duration:120,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Génération d'images des lieux`},{name:`Ajout de lieux`,date:`2025-12-18`,duration:135,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Génération d'images des lieux`},{name:`Ajout de lieux`,date:`2025-12-19`,duration:120,tags:[V.creating],programs:[`dndAdventuresProgram`],description:`Génération d'images des lieux`},{name:`Ajout de lieux`,date:`2025-12-20`,duration:255,tags:[V.creating,V.last],programs:[`dndAdventuresProgram`],description:`Génération d'images des lieux`}],Yl=[{name:`Backyard Ultra - Zwift - Calendrier de l'avent 4`,date:`2026-12-13`,duration:18,distance:7.3,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`backyardUltraProgram`],description:`🗺️Grand Central Circuit in New York

Sortie libre pour faire circuler le sang dans les jambes après la course, et faire avancer le calendrier qui prend du retard avec 1 semaine sans activité de vélo !`},{name:`Backyard Ultra - Zwift - Encore de l'endurance`,date:`2026-12-04`,duration:120,distance:55.71,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`backyardUltraProgram`],description:`🗺️Climb Portal: Old La Honda at 100% Elevation in Watopia
🗺️Waisted 8 in Watopia

Dernière sortie vélo de la semaine, toujours en EF, sur une montée bien plus raide que la précédente !

Séance
2h @ 153-207W`},{name:`Backyard Ultra - Zwift - Calendrier de l'avent 1, 2, 3 et 100 Ride On`,date:`2026-12-03`,duration:121,distance:65.79,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`backyardUltraProgram`],description:`🗺️Tempus Fugit in Watopia
🗺️Classique in London
🗺️Fine and Sandy in Makuri Islands

Chaque jour, Zwift dévoile un corcuit à faire avec un cadeau à la fin. Clairement je ne vais pas faire du vélo tous les jours, mais rattraper dès que possible.
Pour le 3ème circuit, celui du jour, c'est dingue le monde qu'il y a, plus de 3000 personnes juste sur ce monde (plus de 11000 sur Watopia, le plus populaire)
Et les 3000 personnes sont pour la plupart sur le même circuit que moi.
En 20 minutes, nouveau badge, "Recevez 20 Ride On en une sortie" (les likes). Je me rappelle qu'il y a un badge secret pour recevoir 100 Ride On en une sortie, je me dis que c'est le moment ou jamais.
Et pendant le 4ème tour, le badge 100 Ride On tombe. Cool, un des seuls badge qui ne dépend pas de moi vient de tomber, ça de moins à faire !

Séance
2h @ 153-207W`},{name:`Backyard Ultra - Zwift - Montée de la semaine + Déroulé après la montée`,date:`2026-12-01`,duration:151,distance:77.9,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`backyardUltraProgram`],description:`🗺️Climb Portal: Montée du Chinaillon at 100% Elevation in Watopia
🗺️California Roll in Watopia

Je n'ai plus de circuits d'une durée de 2h, ils sont tous validés, alors changement de format, j'enchaîne plusieurs circuits plus courts.
Une partie montée, et une partie sur un parcours restant à terminer
Entre les 2 aucune interruption, je continue à pédaler pendant que je switch de circuit, c'est simplement Zwift qui ne permet pas de faire 1 sortie sur 2 circuits différents

Séance
2h30 @ 153-207W`},{name:`Backyard Ultra - Zwift - Endurance avec une belle montée`,date:`2026-11-25`,duration:130,distance:60.82,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`backyardUltraProgram`],description:`🗺️Watt Goes Up Must Come Down in Watopia

Un des derniers circuits ajoutés, avec une belle montée en milieu de parcours qui pique !

Séance
2h @ 153-207W`},{name:`Backyard Ultra - Zwift - Sortie endurance en avance`,date:`2026-11-24`,duration:150,distance:76.5,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`backyardUltraProgram`],description:`🗺️Four Foalsmen in Watopia

La séance longue de vélo se déroule plus tôt que prévue suite à un imprévu familial.
Retour sur l'Île Grande en milieu de semaine, sans le vélo donc je fais les séances prévues en avance.

Séance
2h30 @ 153-207W`},{name:`Backyard Ultra - Zwift - Endurance avec pause imprévue`,date:`2026-11-20`,duration:120,distance:61.5,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`backyardUltraProgram`],description:`🗺️One Ride to Rule Them All in Watopia

Sortie libre comme prévue mais à 2km de la fin du circuit (et à 30 min de la fin de la sortie), la sonnette.
Toujours sympa de recevoir les proprios qui passent à l'improviste quand on est trempé de sueur 😅

Séance
2h @ 153-207W`},{name:`Backyard Ultra - Zwift - Sortie endurance en mode libre`,date:`2026-11-19`,duration:130,distance:65.87,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`backyardUltraProgram`],description:`🗺️Pacific Pursuit in Watopia

Première fois que je fais une sortie aussi longue sans avoir de séance de programmée.
Donc je dois passer les vitesses en fonction du relief, ça change des séances programmées qui ajustent automatiquement la difficulté !

Séance
2h @ 153-207W`},{name:`Zwift - Parce que les séries c'est stylé`,date:`2026-11-15`,duration:7,distance:4.19,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`backyardUltraProgram`],description:`Juste une sortie minimale pour ne pas perdre la série de plus de 50 semaines d'affilée 😉

🗺️Caldera Coaster in Watopia`},{name:`Backyard Ultra - Zwift - Séance endurance`,date:`2026-11-05`,duration:129,distance:26.67,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`backyardUltraProgram`],description:`🗺️ Cime de la Bonette in Video

Première séance vélo du programme.
Les séances ne sont pas détaillées comme celles de course à pied, c'est uniquement des séances endurance ou des séances puissance, sans plus d'info, donc j'adapterais selon la forme et l'envie

Nouvel ajout incroyable dans Zwift, un tout nouveau type de circuit, les circuits en prise de vue réelle, avec des caméras 4K.
Le concept est cool, mais il y a encore quelques ajustements à faire :
- la vidéo est au ralenti quand on est plus lent que la prise de vue réelle, donc les véhicules croisés, les gens, tout est au ralenti
- à l'inverse, quand on est plus rapide, tout est en accéléré, ça donne un effet cartoon comique un peu ridicule
- quelques bugs visuels, comme un cycliste dont le bas du corps n'apparait pas à travers un grillage (pas problématique mais bizarre)
- voir les véhicules et les gens pendant la prise de vue ça casse la bulle quand on est dans sa séance, ça serait bien de les retirer (suppression assistée par IA ?)
- et surtout, il y a déjà d'autres applis qui se positionnent sur la prise de vue réelle, Zwift perd un peu son identité avec ce nouveau concept
- il y a aussi un coach IA qui a été ajouté, à voir ce que ça vaut, je n'ai pas encore testé
- et LE point douloureux : 10€ de plus par mois, à 30€ par mois c'est du foutage de gueule le prix !`},{name:`Triathlon - Zwift - Test FTP`,date:`2026-10-27`,duration:33,distance:16.05,tags:[V.sport,V.virtualCycling,V.test],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Flat Route in Watopia

Dernière séance de vélo du défi triathlon, avec un test FTP pour voir si 1 an d'efforts ont payé.
Test FTP du 28/07/2025 : 196W
Test actuel : 276W

Grosse progression en vélo, mais pas du tout aussi visible que pour la natation.
La vraie progression a été de passer du stade où le vélo sur hometrainer c'est horrible au stade où c'est vraiment cool`},{name:`Zwift - Sortie libre`,date:`2026-10-25`,duration:9,distance:4.07,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Twilight Crit in Makuri Islands

Nouvelle séance très courte juste pour dérouler les jambes`},{name:`Zwift - Reprise tranquille`,date:`2026-10-15`,duration:30,distance:14.94,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Neon Flats in Makuri Islands

Reprise du vélo à intensité basse pour aider les jambes à se remettre.
Pour éviter de m'emballer, je fais le circuit en mangeant, impossible d'aller trop vite comme ça
Les sensations sont bonnes, je vais pouvoir reprendre le vélo tranquillement`},{name:`Triathlon - BAYMAN - Vélo`,date:`2026-10-10`,duration:362,distance:180,tags:[V.sport,V.cycling,V.competition],programs:[`triathlonIronmanProgram`],description:`2ème étape, la plus longue, le vélo
Pendant la transition, je me rends compte que tout le monde s'équipe d'un coupe-vent, que je n'ai pas pris (en même temps les autres triathlons étaient en pleine canicule 😅)
Résultat, j'ai eu froid une grosse (très grosse) partie du vélo, entre le début avec la trifonction encore trempée de la natation, et les averses régulières pendant l'épreuve
Après 90km, douleurs persistances aux fesses en position relevée, et aux épaules en position aéro, aucune bonne solution quoi...
Après 100km, je commençais à être vraiment dans le dur, c'était long, j'avais mal, froid et la moindre montée semblait interminable
Et un début de crampe à 5km de la fin du vélo qui fait bien flipper 😰
A l'arrivée, j'étais tellement content de laisser le vélo que la transition était un vrai bonheur (contrairement à certains avec le regard dans le vide sous la tente, moi c'était pendant le vélo 😅)`},{name:`Triathlon - Zwift - 40min souple avec 10min allure course`,date:`2026-10-07`,duration:41,distance:18.14,tags:[V.sport,V.virtualCycling,V.last],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`On y est, dernière séance de vélo du programme !
Bilan : le vélo c'est pas si mal en vrai
Au début du défi, le plaisir était inexistant, les séances étaient faites parce que pas le choix !
Mais après 8 mois, j'ai apprécié ma 1ère séance ! C'est long 8 mois pour kiffer un truc quand même !
Et après plus d'un an, je ne prends pas du plaisir à chaque séance mais pas loin, et ça c'est cool.
Côté inconvénients :
- le vélo c'est cher (achat du vélo, abonnement Zwift, entretien)
- en extérieur c'est chiant de s'entraîner (avec les voitures, les feux, les stops, les routes pourries, etc... et la météo joue beaucoup)
- sur home trainer aucune sensation de vitesse, on transpire énormément, sur Zwift il faut penser à bloquer les messages des autres parce qu'il y a toujours certains qui s'entrepépon sur leurs séances, pire que LinkedIn)
- les séances longues sont interminables et ennuyeuses sur home trainer avec rien à faire
- le home trainer est bruyant de fou, impossible de regarder une série à côté, et le bruit pendant 5h de séances longues c'est terrible
- ça prend de la place (le vélo et le home trainer dans le salon c'est pas top pour décorer)

Le vélo a vraiment mis très longtemps à me faire kiffer, mais maintenant que c'est le cas, je pense continuer à faire des séances de temps en temps par plaisir !

🗺️ Island Hopper in Makuri Islands

Warm up
20 min @ 139-150 W

Active
10 min @ 139-171 W 85-92 rpm

Cool Down
10 min @ 139-150 W`},{name:`Triathlon - Zwift - Bike 55min en HT souple avec 10 min allure Iron`,date:`2026-10-06`,duration:61,distance:30.09,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Sand And Sequoias in Watopia

Warm up
8 min @ 128-150 W 75-90 rpm

Montée en puissance en 4 étapes
1 min @ 118-139 W
1 min @ 139-161 W
1 min @ 161-182 W
1 min @ 182-203 W

Récupération
2:55 @ 107-128 W

Active
30 min @ 139-161 W 80-90 rpm

Active allure 70.3
10 min @ 150-171 W 82-92 rpm

Cool Down
5 min @ 128-150 W 75-85 rpm`},{name:`Triathlon - Zwift - Allure course!!! sur 3h environ`,date:`2026-10-01`,duration:180,distance:42.23,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Road to Sky in Watopia

Warm up
30 min @ 120-137 W

Active allure 70.3
2 hr @ 137-154 W 82-92 rpm

Cool Down
30 min @ 120-137 W`},{name:`Triathlon - Zwift - 4x8min +10min puissance`,date:`2026-09-29`,duration:90,distance:40.47,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Legends and Lava in Watopia

Échauffement
14 min @ 107-128 W

Montée en puissance en 4 étapes
2 min @ 118-139 W
2 min @ 139-161 W
2 min @ 161-182 W
2 min @ 182-203 W

Récupération
5 min @ 107-128 W

Répéter 4 fois
Allure iron
8 min @ 161-182 W 85-92 rpm
Souple
4 min @ 128-150 W

Puissance
10 min @ 195-216 W 75-85 rpm

Cool Down
5 min @ 128-150 W`},{name:`Triathlon - Zwift - 4h ou 120km souple`,date:`2026-09-26`,duration:240,distance:93.26,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`Séance difficile, le covid est encore là. En fin de séance, j'ai du mal à reprendre mon souffle, donc je reporte la course à pied au lendemain (je devais l'enchainer juste après le vélo)

🗺️ Canopies and Coastlines in Watopia

Active
4 hr @ 171-193 W`},{name:`Triathlon - Zwift - 5x10min allure 70.3`,date:`2026-09-24`,duration:121,distance:54.82,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Montmartre Mixer in Paris

Warm up
14 min @ 101-126 W

Montée en puissance en 4 étapes
1:30 @ 118-139 W
1:30 @ 139-161 W
1:30 @ 161-182 W
1:30 @ 182-203 W

Récupération
5 min @ 107-128 W

Répéter 5 fois
Hard
Allure 70.3
10 min @ 161-193 W
Easy
5 min @ 128-150 W

Cool Down
20 min @ 128-150 W`},{name:`Triathlon - Zwift - 4x8 min sur HT`,date:`2026-09-21`,duration:80,distance:30.06,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ WhatYumeziWe'reLost? in Makuri Islands

Échauffement
12 min @ 107-128 W

Montée en puissance en 4 étapes
1:45 @ 118-139 W
1:45 @ 139-161 W
1:45 @ 161-182 W
1:45 @ 182-203 W

Récupération
5 min @ 107-128 W

Répéter 4 fois
Effort de course 70.3
8 min @ 150-171 W 85-92 rpm
Souple
4 min @ 128-150 W

Cool Down
8 min @ 107-128 W`},{name:`Triathlon - Zwift - Bike 75%`,date:`2026-09-17`,duration:275,distance:140.71,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`Pour cette grosse session, pas de nouveau circuit, mais des boucles sur le Volcano Circuit pour un défi Zwift.
Le but était d'en faire 25, mais en 4h30 ça en fera 34 !

🗺️ Volcano Circuit in Watopia

Warm up
30 min @ 128-150 W

Active
3:30:00 @ 150-171 W

Cool Down
30 min @ 128-150 W`},{name:`Triathlon - Zwift - qualité de "jambes"`,date:`2026-09-16`,duration:65,distance:31.32,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Red Zone Repeats in Makuri Islands

Warm up
12 min @ 139-163 W

Répéter 4 fois
Travail sur une jambe (2x30sec jambe droite, puis 2x30sec jambe gauche)
30 sec @ 75-96 W
récup avec 2 jambes
1 min @ 128-150 W

Récupération
5 min @ 128-150 W

Répéter 3 fois
Travail puissance au dessus de sa FTP
3 min @ 218-240 W 72-80 rpm
Easy
6 min @ 128-150 W

Vitesse de jambes
5 min @ 150-167 W 98-108 rpm

Cool Down
10 min @ 126-152 W`},{name:`Triathlon - Zwift - avec 6x5min`,date:`2026-09-15`,duration:95,distance:43.31,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Urumaze in Makuri Islands

Warm up
14 min @ 126-152 W

Montée en puissance en 4 étapes
1:30 @ 139-163 W
1:30 @ 163-188 W
1:30 @ 188-214 W
1:30 @ 214-240 W

Récupération
5 min @ 126-152 W

Répéter 6 fois
Travail Puissance
5 min @ 188-210 W 80-90 rpm
Easy
5 min @ 118-139 W 85-95 rpm

Cool Down
10 min @ 107-128 W`},{name:`Triathlon - Zwift - Circuit training`,date:`2026-09-15`,duration:13,distance:7.17,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Seaside Sprint in Watopia

Partie vélo tranquille de la séance de cardio training`},{name:`Triathlon - Zwift - 4x12min`,date:`2026-09-12`,duration:120,distance:55.78,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Figure 8 Reverse in Watopia

Warm up
25 min @ 126-152 W

Répéter 4 fois
12 min @ 171-193 W 80-90 rpm
Souple
8 min @ 126-152 W 90-95 rpm

Cool Down
15 min @ 126-152 W`},{name:`Triathlon - Zwift - 1h10 avec 20min 70.3 pace`,date:`2026-09-08`,duration:73,distance:26.85,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Roule Ma Poule in France

Warm up
25 min @ 107-128 W

Active allure 70.3
20 min @ 150-171 W

Cool Down
25 min @ 107-128 W`},{name:`Triathlon - Zwift - Long "ride" souple, *** super important`,date:`2026-09-06`,duration:304,distance:89.64,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Four Horsemen in Watopia

Warm up
30 min @ 128-150 W

Active
4 hr @ 139-171 W

Cool Down
30 min @ 128-150 W`},{name:`Triathlon - Zwift - 3h00 avec 8x8min allure course - Partie 2`,date:`2026-09-05`,duration:141,distance:55.1,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Knickerbocker in New York

Warm up
40 min @ 128-150 W 80-90 rpm

Répéter 8 fois
Effort 70.3
8 min @ 150-171 W 85-90 rpm
Easy
6 min @ 118-139 W

Cool Down
28 min @ 107-128 W`},{name:`Triathlon - Zwift - 3h00 avec 8x8min allure course - Partie 1`,date:`2026-09-05`,duration:60,distance:22.1,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`ALORS...
Même problème qu'il y a quelques mois avec l'ascension du col de je ne sais plus quoi, le PC qui crashe au moment de faire la capture vidéo du finish...
Je précise que ça n'a rien à voir avec Zwift, je viens même de découvrir que la séance est enregistrée en cas de plantage, c'est pour ça que j'ai pu l'importer (je vais peut être le faire pour la première séance qui a cra&sh aussi si je retrouve le jour où c'est arrivé)
Je précise aussi que j'ai une carte graphique AMD, que le problème vient de là, que tout est à jour, que c'est un bug que j'ai depuis plus d'un an, que c'est un sujet très connu qui n'est toujours pas corrigé, et que je regrette d'avoir quitté Nvidia du coup, qui n'a jamais eu le moindre défaut (oui je suis salé d'avoir du relancer ma séance)

Warm up
40 min @ 128-150 W 80-90 rpm

Répéter 8 fois
Effort 70.3
8 min @ 150-171 W 85-90 rpm
Easy
6 min @ 118-139 W

Cool Down
28 min @ 107-128 W`},{name:`Triathlon - Zwift - 4x3x5min puissance`,date:`2026-09-01`,duration:86,distance:40.13,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Empire Elevation in New York

Warm up
5 min @ 107-128 W

Montée en puissance en 4 étapes
1:15 @ 118-139 W
1:15 @ 139-161 W
1:15 @ 161-182 W
1:15 @ 182-203 W

Récupération
5 min @ 107-128 W

Répéter 4 fois
difficile travail puissance
5 min @ 175-193 W 85-90 rpm
Trés difficile travail puissance
5 min @ 214-231 W 80-85 rpm
facile travail vitesse de jambes
5 min @ 128-146 W 95-105 rpm

Cool Down
10 min @ 128-146 W`},{name:`Triathlon - Zwift - Souple`,date:`2026-08-30`,duration:270,distance:127.77,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Paris Toujours in Paris

Souple
4:30:00 @ 139-182 W 80-90 rpm`},{name:`Triathlon - Zwift - VO2max 2x12x30/30`,date:`2026-08-29`,duration:130,distance:49.89,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Knickerbocker Reverse in New York

Warm up
30 min @ 118-139 W

Répéter 12 fois
Hard
30 sec @ 227-240 W 95-105 rpm
Easy
30 sec @ 126-152 W

Recovery
46 min @ 128-150 W

Répéter 12 fois
Hard
30 sec @ 227-240 W 95-105 rpm
Easy
30 sec @ 126-152 W

Cool Down
30 min @ 118-139 W`},{name:`Triathlon - Zwift - Souple 4x(3+2+1)`,date:`2026-08-24`,duration:60,distance:30.61,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Green to Screen in New York

Warm up
26 min @ 139-163 W

Répéter 4 fois
Hard
3 min @ 163-188 W
Harder
2 min @ 188-214 W
Easy
1 min @ 126-152 W

Cool Down
10 min @ 139-163 W`},{name:`Triathlon - Vélo - Sortie libre`,date:`2026-08-19`,duration:60,distance:29.88,tags:[V.sport,V.cycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`Objectif : faire une sortie de 1h30 sans se prendre la tête, mais malgré le beau temps, il y a des grosses rafales de vent qui me font zigzaguer sur la route.
Je raccourcis la séance et je prends les routes moins passantes sur le retour.`},{name:`Triathlon - Vélo - Sortie libre`,date:`2026-08-16`,duration:116,distance:60.64,tags:[V.sport,V.cycling],programs:[`triathlonIronmanProgram`],description:`Remplacement de la séance de 2h tranquille sur Zwift par une sortie libre tranquille, pour profiter de l'air frais de la côte.
Sortie à la cool au feeling, sans itinéraire de prévu.
On commence tôt la séance (8h) pour ne pas être gêné ou gêner les voitures et profiter de la fraicheur.`},{name:`Triathlon - Zwift - 3 progressifs`,date:`2026-08-12`,duration:75,distance:27.72,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Rising Empire in New York

Montée en puissance en 4 étapes
6 min @ 118-139 W
6 min @ 128-150 W
6 min @ 139-161 W
6 min @ 150-171 W

Récupération
6 min @ 107-128 W

Répéter 3 fois
Hard
5 min @ 175-193 W
Harder
5 min @ 201-218 W
Easy
5 min @ 128-146 W`},{name:`Triathlon - Zwift - Souple 4x(4+2+4)`,date:`2026-08-11`,duration:70,distance:35.18,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Triple Flat Loops in Watopia

Warm up
9 min @ 107-128 W

Montée en puissance en 4 étapes
1 min @ 118-139 W
1 min @ 139-161 W
1 min @ 161-182 W
1 min @ 182-203 W

Récupération
4 min @ 107-128 W

Montée en puissance en 4 étapes
1 min @ 118-139 W
1 min @ 139-161 W
1 min @ 161-182 W
1 min @ 182-203 W

Récupération
4 min @ 107-128 W

Répéter 4 fois
Hard
4 min @ 163-188 W
Harder
2 min @ 188-214 W
Easy
4 min @ 126-152 W

Cool Down
5 min @ 118-139 W`},{name:`Triathlon - Zwift - Aérobie Facile avec 6x20min effort IronMan`,date:`2026-08-08`,duration:440,distance:127.9,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`ALORS...
Il y en a des choses à dire sur cette session.
Déjà je me suis dit que ça pourrait être bien de tenter une nocturne, la session devait durer 5h30, autant le faire quand les températures sont les plus fraiches. Le home trainer fait du bruit mais en ce moment je n'ai de voisins autant en profiter.
Et ça a dérapé.
Je pensais que les 6h30 estimées par Zwift sur le circuit étaient incorrectes (c'est très souvent le cas, je met régulièrement moins de temps que prévu pour faire un circuit). Et il s'avère qu'il y avait un piège, à savoir l'Alpe du Zwift à la toute fin du circuit (1km de D+ sur 12km à faire après 115km...)
Et j'ai terminé les 5h30 pile au pied de l'Alpe.
Plutôt que d'aller courir, je me suis dit que j'allais terminer le circuit, et j'ai ajouté 2h pour monter l'Alpe (c'est nul pour info, j'ai un record à 1h20 et je tourné à 1h30 et je suis très moyen)
Mais ça me fait finir la session après 7h20 d'effort, complètement rincé, et à 5h du matin.
Et pour la nuit à rattraper, c'est mort, le chat a faim à 9h et le fait bien comprendre 😂
Mais au moins le 2ème plus long circuit de Zwift est validé !

🗺️ The Uber Pretzel in Watopia

Warm up
30 min @ 107-128 W

Répéter 6 fois
Hard
20 min @ 137-158 W
Easy
30 min @ 107-128 W`},{name:`Triathlon - Zwift - Souple`,date:`2026-08-08`,duration:116,distance:52.85,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Road to Ruins in Watopia

Warm up
20 min @ 126-152 W

Active
1:20:00 @ 161-182 W

Cool Down
20 min @ 126-152 W`},{name:`Triathlon - Zwift - qualité de "jambes" en %FTP`,date:`2026-08-04`,duration:88,distance:40.17,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Double Espresso in Paris

Warm up
7 min @ 118-139 W

Montée en puissance en 4 étapes
2 min @ 118-139 W
2 min @ 139-161 W
2 min @ 161-182 W
2 min @ 182-203 W

Récupération
5 min @ 107-128 W

Répéter 6 fois
Travail sur une jambe
30 sec @ 75-96 W
3x(30 sec jambes droite, puis 30sec jambes gauche)
récup avec 2 jambes
1 min @ 128-150 W

Récupération
5 min @ 107-128 W

Répéter 4 fois
Travail puissance au dessus de l'effort de course
3 min @ 182-203 W 75-85 rpm
Easy
6 min @ 126-152 W 85-95 rpm

Vitesse de jambes
5 min @ 152-163 W 95-105 rpm

Cool Down
10 min @ 126-152 W`},{name:`Triathlon - Zwift - Long "ride" souple`,date:`2026-08-02`,duration:210,distance:100.68,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Heart of Montmartre in Paris

Warm up
20 min @ 107-128 W

Active
2:40:00 @ 150-182 W

Cool Down
30 min @ 107-128 W`},{name:`Triathlon - Zwift - avec 7x5min`,date:`2026-08-01`,duration:100,distance:51.33,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Bon Voyage in France

Warm up
10 min @ 118-139 W

Montée en puissance en 5 étapes
5 min @ 128-150 W
4 min @ 139-161 W
3 min @ 150-171 W
2 min @ 161-182 W
1 min @ 171-193 W

Récupération
5 min @ 107-128 W

Répéter 7 fois
Travail Puissance
5 min @ 188-205 W 80-90 rpm
Easy
3 min @ 126-152 W 85-95 rpm

Cool Down
14 min @ 101-126 W`},{name:`Triathlon - Zwift - 3x3x5min puissance`,date:`2026-07-29`,duration:70,distance:24.09,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`Première séance avec le nouveau pneu arrière, l'ancien pneu était en fin de vie. Le revêtement s'est complètement décollé, probablement à cause de la chaleur (canicule + chaleur du home trainer ç'était trop).
Le changement était un cauchemar, j'ai tellement forcé pour mettre le nouveau pneu que j'en ai percé une chambre à air. En 2026, on pense à retourner sur la Lune mais pas à créer un système de changement de pneu plus simple, faut toujours forcer à s'en péter les veines !
Mais une fois le changement fait, c'est tellement mieux ! Plus de bruit et beaucoup plus facile, le revêtement devait faire un appel d'air ou un truc comme ça, ça faisait un bordel et ça freinait en continu.

🗺️ Hell of the North in France

Warm up
5 min @ 118-139 W

Montée en puissance en 4 étapes
4 min @ 128-150 W
3 min @ 139-161 W
2 min @ 150-171 W
1 min @ 161-182 W

Récupération
5 min @ 107-128 W

Répéter 3 fois
difficile travail puissance
5 min @ 175-201 W 85-90 rpm
Trés difficile travail puissance
5 min @ 214-227 W 80-85 rpm
facile travail vitesse de jambes
5 min @ 126-152 W 95-105 rpm

Cool Down
5 min @ 101-126 W`},{name:`Triathlon - Zwift - Souple`,date:`2026-07-21`,duration:131,distance:62.32,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`C'était vraiment la séance de trop.
Pas le choix de la faire parce que dimanche je cours, et je veux pas faire de vélo la veille, mais avec le début de semaine bien costaud j'ai tenu la moitié du temps avant de passer à 85% de l'effort demandé, à 145W et pas 170W.

🗺️ Petit Boucle in France

Souple
2 hr @ 152-188 W 80-90 rpm`},{name:`Triathlon - Zwift - 1h30 environ avec 3x10min`,date:`2026-07-20`,duration:90,distance:47.01,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Three Musketeers in France

Warm up
15 min @ 139-163 W

Répéter 3 fois
Hard
10 min @ 188-214 W
Easy
10 min @ 126-139 W

Cool Down
15 min @ 139-163 W`},{name:`Triathlon - Zwift - Aérobie Facile`,date:`2026-07-19`,duration:150,distance:46.03,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Muir And The Mountain in Watopia

Warm up
30 min @ 86-107 W

Active
1:30:00 @ 128-150 W

Cool Down
30 min @ 86-107 W`},{name:`Triathlon - Zwift - 5x4min`,date:`2026-07-17`,duration:55,distance:26.88,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`C'est pas la rue Casse Pattes de La Roche Jaune avec sa pente de la mort super raide et son double virage à 90° à la fin mais le circuit est sympa malgré ça 😊

🗺️ Casse-Pattes in France

Warm up
10 min @ 139-163 W

Répéter 5 fois
Hard
4 min @ 175-201 W 80-90 rpm
Easy
4 min @ 126-152 W

Cool Down
5 min @ 113-139 W`},{name:`Triathlon - Zwift - Circuit training`,date:`2026-07-16`,duration:18,distance:9.09,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Loop de loop de loop in Paris

Circuit tranquille à la fin de la séance cardio`},{name:`Triathlon - Zwift - Aérobie Facile avec 6x15min effort IronMan`,date:`2026-07-12`,duration:310,distance:107.41,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ The Mega Pretzel in Watopia

L'un des plus long parcours de Zwift !
Mais aussi l'une des séance les plus difficile que j'ai faite jusque là ! 5h de vélo c'est interminable ! On ajoute la fatigue après la soirée de vendredi et les 34°C dans l'appart, et on a le cocktail parfait pour craquer mentalement ! J'ai failli abandonner à la 6ème série !
Au total j'ai bu 7.5L d'eau sur la séance quand même !

Warm up
30 min @ 86-128 W

Répéter 6 fois
Hard
15 min @ 161-171 W
Easy
25 min @ 107-128 W

Cool Down
30 min @ 86-107 W`},{name:`Triathlon - Zwift - souple`,date:`2026-07-11`,duration:147,distance:21.29,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Ven-Top in France

Un peu de rab sur cette séance pour terminer l'ascension du Ven-top

Warm up
20 min @ 128-150 W

Active
1:20:00 @ 150-182 W

Cool Down
20 min @ 128-150 W`},{name:`Triathlon - Zwift - 1h40 avec 4x8min`,date:`2026-07-07`,duration:100,distance:40.93,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Elevation Evaluation in Watopia

Montée en puissance en 6 étapes
6 min @ 118-139 W
5 min @ 131-152 W
4 min @ 143-165 W
3 min @ 156-178 W
2 min @ 169-190 W
1 min @ 182-203 W

Récupération
5 min @ 107-128 W

Répéter 4 fois
Hard
8 min @ 188-214 W
Easy
8 min @ 126-139 W

Cool Down
10 min @ 139-163 W`},{name:`Triathlon - Zwift - Aérobie Facile avec 4x25min effort IronMan`,date:`2026-07-05`,duration:249,distance:75.79,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Achterbahn in Innsbruck

Échauffement
20 min @ 107-128 W

Montée en puissance en 4 étapes
6 min @ 118-139 W
6 min @ 128-150 W
6 min @ 139-161 W
6 min @ 150-171 W

Récupération
6:10 @ 107-128 W

Répéter 4 fois
Hard
25 min @ 158-171 W
Easy
20 min @ 107-128 W

Cool Down
30 min @ 86-107 W`},{name:`Triathlon - Zwift - 4x10min allure half iron4x10min allure half iron`,date:`2026-07-04`,duration:156,distance:29.9,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Climb Portal: Col de la Croix de Fer at 100% Elevation in France

Séance compliquée, il faut faire la dernière étape du Tour de France mais pas moyen de choisir ce circuit en lançant la séance...
Au final, j'ai lancé une séance libre, et j'ai reproduit la séance à faire du mieux que j'ai pu. Heureusement, sur Training Peaks, c'est un intervalle qui est donné, donc j'ai cherché à rester dans l'intervalle pour chaque partie de la séance, mais c'était bien chiant de devoir être en permanence à surveiller l'info.

Montée en puissance en 6 étapes
11 min @ 139-163 W
9 min @ 154-180 W
7 min @ 169-195 W
5 min @ 184-210 W
3 min @ 199-225 W
1 min @ 214-240 W

Récupération
9 min @ 126-152 W

Répéter 4 fois
Hard
10 min @ 163-180 W
Easy
10 min @ 126-152 W

Cool Down
25 min @ 101-126 W`},{name:`Triathlon - Zwift - 1h35 avec 8x4min`,date:`2026-07-02`,duration:97,distance:46.66,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Tair Dringfa Fechan in Watopia

Montée en puissance en 5 étapes
5 min @ 139-163 W
4 min @ 152-175 W
3 min @ 163-188 W
2 min @ 175-201 W
1 min @ 188-214 W

Récupération
5 min @ 126-152 W

Répéter 8 fois
Hard
4 min @ 188-214 W
Easy
4 min @ 126-139 W

Cool Down
11 min @ 126-163 W`},{name:`Zwift - Sortie libre`,date:`2026-06-28`,duration:7,distance:3.59,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Avon Flyer in New York

Mini sortie libre juste pour ne pas perdre la série de semaines totales sans interruption.
Obligé de la faire suite à un plantage du PC sur la séance du 26, le crash à 1 minute de l'arrivée sur une Étape du Tour de France 😡`},{name:`Triathlon - Zwift - Sortie libre`,date:`2026-06-26`,duration:83,distance:27.5,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`Dernière étape du Tour de France, la plus longue.
Je voulais la faire tranquille mais en voyant tout le monde s'arracher pour atteindre le sommet, je finis par faire pareil 😅
Mais comme par hasard, gros crash du PC à 1 minute de la fin, devant l'arrivée !
Et impossible de reprendre la séance interrompue, donc l'étape n''est pas validée et je dois la refaire 😡
Le plantage ne vient pas de Zwift, mais c'est un gros problème de l'app de ne pas pouvoir reprendre une séance interrompue !
Petite preuve photo que la séance a été faite, juste avant l'écran noir !`},{name:`Triathlon - Tribreizh - Vélo`,date:`2026-06-21`,duration:167,distance:87.41,tags:[V.sport,V.cycling,V.competition],programs:[`triathlonIronmanProgram`],description:`Et c'est parti pour le vélo, 90km qui ont été vraiment difficiles.
2 boucles de 45km, avec 2 belles montées VRAIMENT longues même si pas trop raides. Prendre 150m de D+ sur 8km c'est bien chiant ^^ et derrière la descente à 65km/h sur les prolongateurs ça fait vraiment flipper, c'est pas normal d'aller aussi vite en vélo !
Certains passages du circuit étaient complètement pourris, de la route bien usée qui fait trembler le vélo et des nids de poule par endroit.
La première boucle c'était sympa, la deuxième que de la difficulté, la fatigue s'accumule et les côtés semblent interminables.
Temps officiel : 2h47'23"`},{name:`Triathlon - Zwift - Souple`,date:`2026-06-17`,duration:74,distance:28.08,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Royal Pump Room 8 in Yorkshire

Souple
1:10:00 @ 126-163 W`},{name:`Triathlon - Zwift - Souple`,date:`2026-06-16`,duration:81,distance:20.22,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`La séance c'était souple, mais évidemment quand ça grimpe tu veux te donner alors ça finit à 186W de moyenne au lieu des 128W prévus 😅

🗺️ Climb Portal: Col du Télégraphe at 100% Elevation in France

Souple
1:20:00 @ 107-128 W`},{name:`Triathlon - Zwift - Long Bike easy`,date:`2026-06-14`,duration:105,distance:25.36,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`2ème montée enchainée directement après la 1ère pour faire à peu près les 3h30 prévues initialement.
Cette fois je suis vraiment cramé, alors je le fais à allure tranquille (j'ai mis plus de temps que la 1ère alors que l'estimation donnait 30 min de moins).

🗺️ Climb Portal: Col de Sarenne at 100% Elevation in France`},{name:`Triathlon - Zwift - Long Bike easy`,date:`2026-06-14`,duration:102,distance:22.36,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`Je devais faire 3h30 très tranquille (160W) mais j'ai vu qu'il y avait l'évènement L'Étape sur Zwift, qui reprends des cols du Tour de France, alors j'ai voulu essayé.
Je voulais faire ça à l'allure de la séance prévue mais c'est parti en couilles 😅 et j'ai fini par envoyer comme un bourrin.
Très sympa comme montées, le décor est complètement différent des circuits habituels (dans un style simpliste). Là, pas de décor, et la route est colorée en fonction de l'inclinaison de la pente, ça fait un peu Assassin's creed quand on rentre dans les anomalies de parcours sur les derniers jeux.

🗺️ Climb Portal: Col du Galibier (Valloire) at 100% Elevation in France`},{name:`Triathlon - Zwift - Travail en bosses`,date:`2026-06-13`,duration:90,distance:28.96,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Radio Rendezvous in Watopia

Warm up
20 min @ 101-126 W

Montée en puissance en 4 étapes
1 min @ 139-163 W
1 min @ 163-188 W
1 min @ 188-214 W
1 min @ 214-240 W

Recovery
5 min @ 126-152 W

Montée en puissance en 4 étapes
1 min @ 139-163 W
1 min @ 163-188 W
1 min @ 188-214 W
1 min @ 214-240 W

Recovery
5 min @ 126-152 W

Répéter 4 fois
Hard
6 min @ 214-240 W
Easy
4 min @ 126-152 W

Cool Down
12 min @ 101-126 W`},{name:`Triathlon - Zwift - Circuit training`,date:`2026-06-11`,duration:15,distance:6.41,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️The Classic in Watopia

Parcours d'échauffement pour le circuit training`},{name:`Triathlon - Zwift - Tempo 2x16min en dessous de FTP`,date:`2026-06-10`,duration:80,distance:35.75,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`C'est en dessous de la FTP mais ça pique quand même avec la fatigue du triathlon !

🗺️ Stay Puft Pursuit in New York

Montée en puissance en 5 étapes
5 min @ 118-139 W
4 min @ 135-156 W
3 min @ 150-171 W
2 min @ 167-188 W
1 min @ 182-203 W

Récupération
5 min @ 107-128 W

Répéter 2 fois
Hard
16 min @ 197-210 W
Easy
8 min @ 118-139 W

Cool Down
12 min @ 128-150 W`},{name:`Triathlon - Zwift - Circuit training`,date:`2026-06-09`,duration:14,distance:7.68,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Two Bridges Loop in Watopia

Parcours d'échauffement pour le circuit training`},{name:`Triathlon - Triathlon de la Côte de Granit rose - Vélo`,date:`2026-06-07`,duration:60,distance:34.54,tags:[V.sport,V.cycling,V.competition],programs:[`triathlonIronmanProgram`],description:`Partie vélo du triathlon, raccourcie à 34km au lieu des 38 prévus initialement.
Comme je connais le terrain, j'ai pu bombarder sur certains segments, et temporiser sur les montées.
Circuit très roulant et une section de route qui vient d'être refaite, parfait 😊
Et des supers bénévoles pour les passages dangereux qui sont là pour prévenir de ralentir et encourager, merci à eux !

Temps vélo : 59'54"`},{name:`Triathlon - Zwift - 2x6 min + 6x1min`,date:`2026-06-04`,duration:80,distance:31.67,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Peaky Pavé in France

Montée en puissance en 6 étapes
6 min @ 118-139 W
5 min @ 131-152 W
4 min @ 143-165 W
3 min @ 156-178 W
2 min @ 169-190 W
1 min @ 184-205 W

Recovery
5 min @ 107-128 W

Répéter 2 fois
Hard
6min @ 188-205 W
Easy
3 min @ 107-118 W

Recovery
2 min @ 118-128 W

Répéter 6 fois
Hard
1 min @ 235-257 W
Easy
3 min @ 107-118 W

Cool Down
10 min @ 107-128 W`},{name:`Triathlon - Zwift - Circuit training`,date:`2026-06-02`,duration:15,distance:8.54,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Volcano Circuit CCW in Watopia

Partie vélo tranquille de la séance de cardio training`},{name:`Triathlon - Zwift - Tempo 2x20min`,date:`2026-06-02`,duration:96,distance:18.25,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`Souvenirs d'une séance identique pour la prépa half-Ironman, j'avais pleuré tellement c'était douloureux !
Aujourd'hui avec la cadence à 90rpm, ça passe BEAUCOUP plus facilement (et c'est pas l'entraînement qui joue comme l'intensité est fonction de la FTP).
Au final, c'était dur mais pas abominable, pile ce qu'il faut 😊

🗺️ Road to Sky in Watopia

Warm up
20 min @ 101-126 W

Répéter 2 fois
Hard
20 min @ 214-240 W
Easy
10 min @ 126-152 W

Cool Down
12 min @ 101-126 W`},{name:`Triathlon - Zwift - Easy souple +5x30sec + 10min race pace +5x30sec`,date:`2026-05-28`,duration:131,distance:61.75,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Knights of the Roundabout in France

Warm up
20 min @ 101-152 W

Répéter 5 fois
Hard
30 sec @ 214-240 W
Easy
3:30 @ 126-152 W

Active
10 min @ 175-201 W

Répéter 5 fois
Hard
30 sec @ 214-240 W
Easy
3:30 @ 126-152 W

Recovery
40 min @ 126-163 W

Cool Down
20 min @ 101-152 W`},{name:`Triathlon - Zwift - 50-40-30 min allure course séance écourtée`,date:`2026-05-27`,duration:91,distance:40.8,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`Séance écourtée durant les 40 minutes d'effort, 35°C dans la pièce et je commençais à voir flou.
C'est le pic de la canicule aujourd'hui, vivement que ça soit passé.

🗺️ Petit Boucle in France

Warm up
20 min @ 126-163 W

Active
50 min @ 175-214 W

Recovery
10 min @ 139-175 W

Active
40 min @ 182-218 W

Recovery
10 min @ 139-175 W

Active
30 min @ 182-218 W

Cool Down
20 min @ 126-163 W`},{name:`Triathlon - Zwift - Tempo 2x18min`,date:`2026-05-26`,duration:85,distance:40.79,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`Séance difficile avec la canicule, mon appart est dans les combles et je n'ai pas de clim 🥵

🗺️ The Greenway in New York

Warm up
10 min @ 101-126 W

Montée en puissance en 4 étapes
2 min @ 126-152 W
2 min @ 139-163 W
2 min @ 152-175 W
2 min @ 163-188 W

Recovery
4 min @ 126-152 W

Répéter 2 fois
Hard
18 min @ 175-201 W
Easy
9 min @ 126-152 W

Cool Down
9 min @ 101-126 W`},{name:`Triathlon - Triathlon de Brocéliande - Vélo`,date:`2026-05-24`,duration:72,distance:39.56,tags:[V.sport,V.cycling,V.competition],programs:[`triathlonIronmanProgram`],description:`2ème partie du triathlon, les 40km de vélo.
Un peu compliqué au début de gérer avec le monde, il faut savoir doubler rapidement et se replacer.
J'ai utilisé le compteur pour gérer le rythme et la cadence, mais au bout de 26km il s'est décroché et a dégagé dans le fossé 😭 j'ai finis la course à l'aveugle, au ressenti.
Le compteur a été retrouvé après la course en cherchant dans la zone, merci maman 😊

Temps vélo : 1h11'47"
Transition 2 : 2'12"`},{name:`Triathlon - Zwift - Tempo 20min`,date:`2026-05-21`,duration:70,distance:33.24,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Danger Noodle in Watopia

Warm up
8 min @ 101-126 W

Montée en puissance en 4 étapes
2 min @ 126-152 W
2 min @ 139-163 W
2 min @ 152-175 W
2 min @ 163-188 W

Recovery
4 min @ 126-152 W

Hard
20 min @ 163-188 W
Easy
15 min @ 126-152 W

Cool Down
15 min @ 101-126 W`},{name:`Triathlon - Zwift - Tempo 3x10min`,date:`2026-05-19`,duration:91,distance:30.1,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Climber's Gambit in Watopia

Warm up
20 min @ 101-126 W

Répéter 3 fois
Hard
10 min @ 175-201 W
Easy
10 min @ 126-152 W

Cool Down
10 min @ 101-126 W`},{name:`Triathlon - Zwift - 2x1h allure course`,date:`2026-05-16`,duration:210,distance:102.61,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Fuhgeddaboudit in New York

Première séance où je passe les 100km !

Warm up
30 min @ 126-163 W

Active
1 hr @ 175-214 W

Recovery
30 min @ 139-175 W

Active
1 hr @ 182-218 W

Cool Down
30 min @ 126-163 W`},{name:`Triathlon - Zwift - Facile`,date:`2026-05-14`,duration:120,distance:51.18,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ NYC KOM After Party in New York

Recovery
2 hr @ 126-152 W`},{name:`Triathlon - Zwift - Tempo 4x8min`,date:`2026-05-13`,duration:91,distance:33.48,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Glyph Heights in Watopia

Warm up
10 min @ 113-139 W

Montée en puissance en 4 étapes
2 min @ 126-163 W
2 min @ 152-175 W
2 min @ 163-188 W
2 min @ 175-201 W

Recovery
5 min @ 126-152 W

Répéter 4 fois
Hard
8 min @ 175-201 W
Easy
6 min @ 126-152 W

Cool Down
11 min @ 101-126 W`},{name:`Triathlon - Zwift - Triathlon M de test`,date:`2026-05-10`,duration:76,distance:40.48,tags:[V.sport,V.virtualCycling,V.test],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Three Little Sisters in Watopia

40km en séance libre, et j'ai amélioré ma FTP (209 -> 213).
Un peu moins de D+ que la tentative précédente (70m d'écart) mais ça reste proportionnelement beaucoup plus que ce qui est prévu pour l'Ironman.

2ème triathlon M en non officiel pour tester la progression et voir ce qui manque ou ce qui peut être amélioré (nutrition, équipement, prépa, etc...)

Les conditions du triathlon :
- Nage en eau libre en conditions réelles (j'ai juste mis des chaussons pour ne pas me défoncer les pieds sur les cailloux en sortant de l'eau)
- Vélo sur home trainer (prévu sur route mais trop de rafales de vent pour le faire sereinement)
- Course à pied sur le parcours de la Tro Enez Veur (à peu près, un changement à cause de travaux sur une section et un autre pour ajouter de la distance et atteindre les 10km pile poil)

Résultats (et écarts par rapport au précédent) :
Natation (1500m) : 31'06" (+1'15", précédent en piscine)
T1 : 9'26" (-14'01")
Cyclisme (40km) : 1h15'50" (-17'58", précédent en extérieur)
T2 : 3'23" (-17'20")
Course à pied (10km) : 44'53" (-3'52")
Total : 2h44'39" (-51'55")

Clairement mieux que la précédente tentative (sans parler des transitions ^^) et je met la régression en natation sur le compte de la différence entre les conditions de piscine et celles de l'extérieur
Très content du résultat, reste à voir s'il pourra être amélioré sur le 1er triathlon M officiel.

`},{name:`Triathlon - Zwift - 20min tempo + 5x2min`,date:`2026-05-08`,duration:135,distance:25.53,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Tour of Fire and Ice in Watopia

3ème montée de l'Alpe du Zwift, en 1h38'45"

Warm up
20 min @ 101-126 W

Montée en puissance en 6 étapes
6 min @ 116-141 W
5 min @ 128-154 W
4 min @ 141-167 W
3 min @ 154-180 W
2 min @ 167-190 W
1 min @ 182-205 W

Recovery
12 min @ 105-131 W

Active
20 min @ 175-201 W

Recovery
10 min @ 105-131 W

Répéter 5 fois
Hard
2 min @ 205-231 W
Easy
3 min @ 105-131 W

Cool Down
20 min @ 101-126 W`},{name:`Triathlon - Zwift - 8x30sec`,date:`2026-05-05`,duration:80,distance:27.09,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ 2018 Worlds Short Lap in Innsbruck

Warm up
20 min @ 128-150 W

Montée en puissance en 4 étapes
4 min @ 139-163 W
3 min @ 152-175 W
2 min @ 163-188 W
1 min @ 175-201 W

Recovery
6 min @ 126-152 W

Répéter 8 fois
Hard
30 sec @ 214-240 W
Easy
2:30 @ 126-152 W

Cool Down
20 min @ 101-152 W`},{name:`Triathlon - Zwift - 6x6 min`,date:`2026-04-30`,duration:70,distance:33.38,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Figure 8 in Watopia

Warm up
15 min @ 126-163 W

Répéter 6 fois
Hard
6 min @ 163-175 W 85-95 rpm
Easy
3 min @ 126-152 W

Cool Down
1 min @ 126-152 W`},{name:`Triathlon - Zwift - 10-8-6-4-2-1min effort de course récup demi temps d'effort`,date:`2026-04-29`,duration:112,distance:44.35,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Snowman in Watopia

Warm up
10 min @ 107-128 W

Montée en puissance en 4 étapes
4 min @ 118-139 W
3 min @ 139-161 W
2 min @ 161-182 W
1 min @ 182-203 W

Recovery
5 min @ 107-128 W

Montée en puissance en 4 étapes
4 min @ 118-139 W
3 min @ 139-161 W
2 min @ 161-182 W
1 min @ 182-203 W

Recovery
5 min @ 107-128 W

Active
10 min @ 175-201 W

Recovery
5 min @ 126-152 W

Active
8 min @ 175-201 W

Recovery
4 min @ 126-152 W

Active
6 min @ 175-201 W

Recovery
3 min @ 126-152 W

Active
4 min @ 175-201 W

Recovery
2 min @ 126-152 W

Active
2 min @ 175-201 W

Recovery
1 min @ 126-152 W

Active
1 min @ 175-201 W

Cool Down
19 min @ 101-126 W`},{name:`Triathlon - Zwift - 10x(1+1)`,date:`2026-04-28`,duration:201,distance:46.86,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Quatch Quest in Watopia

Première fois sur Alpes du Zwift, en 1h41'49" !
Je crois qu'il existe un Succès si la montée est passée en sub 1h.
Clairement ça aurait pu être plus rapide si je n'étais pas sur la séance d'entraînement, mais pas 2x plus vite !

Warm up
25 min @ 126-152 W

Montée en puissance en 4 étapes
4 min @ 139-163 W
3 min @ 152-175 W
2 min @ 163-188 W
1 min @ 175-201 W

Recovery
25 min @ 126-152 W

Répéter 10 fois
Hard
15 sec @ 214-240 W
Easy
2:45 @ 126-152 W

Recovery
25 min @ 126-152 W

Répéter 10 fois
Easy
3 min @ 126-152 W
Hard
1 min @ 175-201 W
Harder
1 min @ 201-227 W

Cool Down
25 min @ 126-152 W`},{name:`Triathlon - Zwift - Souple`,date:`2026-04-26`,duration:111,distance:39.85,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Three Step Sisters in Watopia

Warm up
20 min @ 101-126 W

Active
1:10:00 @ 152-175 W

Cool Down
20 min @ 101-126 W`},{name:`Triathlon - Zwift - Base aérobie`,date:`2026-04-24`,duration:95,distance:40.85,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Tides and Temples in Watopia

Warm up
10 min @ 126-152 W

Active
1:15:00 @ 152-175 W

Cool Down
10 min @ 126-152 W`},{name:`Triathlon - Zwift - Tempo 20min`,date:`2026-04-22`,duration:70,distance:29.77,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Cobbled Crown in Richmond

Warm up
10 min @ 118-139 W

Montée en puissance en 4 étapes
2 min @ 126-152 W
2 min @ 139-163 W
2 min @ 152-175 W
2 min @ 163-188 W

Recovery
5 min @ 126-152 W

Hard
20 min @ 163-188 W
Easy
12 min @ 126-152 W

Cool Down
15 min @ 118-139 W`},{name:`Triathlon - Zwift - 4x3x5min puissance`,date:`2026-04-18`,duration:29,distance:11.3,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Tour Of Tewit Well in Yorkshire

Changement de programme : circuit tranquille pour ne pas se cramer avant le Rennes Urban Trail de demain

Warm up
20 min @ 139-163 W

Répéter 4 fois
Hard
30 sec @ 214-240 W
Easy
2:30 @ 126-152 W

Recovery
8 min @ 126-152 W

Répéter 4 fois
difficile travail puissance
5 min @ 175-188 W 85-90 rpm
Trés difficile travail puissance
5 min @ 201-214 W 80-85 rpm
facile travail vitesse de jambes
5 min @ 126-152 W 95-105 rpm

Cool Down
15 min @ 118-139 W`},{name:`Triathlon - Zwift - long avec 2 Pyramides puissance!!!`,date:`2026-04-17`,duration:44,distance:22.18,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Volcano Circuit in Watopia

Changement de programme : Circuit tranquille après la Run'INSA pour récupérer, je n'ai pas fait la séance prévue

Warm up
25 min @ 126-152 W

Montée en puissance en 4 étapes
3 min @ 139-163 W
3 min @ 152-175 W
3 min @ 163-188 W
3 min @ 175-201 W

Recovery
8 min @ 126-152 W

Répéter 5 fois
Hard
1 min @ 201-227 W
Easy
3 min @ 126-152 W

Recovery
9 min @ 126-152 W

Montée en puissance en 4 étapes
5 min @ 139-163 W
4 min @ 163-188 W
3 min @ 188-214 W
2 min @ 214-240 W

Diminuer progressivement en 4 étapes
2 min @ 214-240 W
3 min @ 188-214 W
4 min @ 163-188 W
5 min @ 139-163 W

Recovery
25 min @ 126-152 W

Montée en puissance en 4 étapes
5 min @ 139-163 W
4 min @ 163-188 W
3 min @ 188-214 W
2 min @ 214-240 W

Diminuer progressivement en 4 étapes
2 min @ 214-240 W
3 min @ 188-214 W
4 min @ 163-188 W
5 min @ 139-163 W

Cool Down
25 min @ 126-152 W`},{name:`Triathlon - Zwift - Easy souple`,date:`2026-04-14`,duration:75,distance:32.95,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ The Muckle Yin in Scotland

Warm up
20 min @ 139-150 W

Recovery
35 min @ 150-171 W

Cool Down
20 min @ 139-150 W`},{name:`Triathlon - Zwift - Base Aéro`,date:`2026-04-12`,duration:170,distance:85.22,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Sacre Bleu in France

Warm up
10 min @ 126-152 W

Montée en puissance en 4 étapes
3 min @ 139-163 W
3 min @ 152-175 W
3 min @ 163-188 W
3 min @ 175-201 W

Recovery
8 min @ 126-152 W

Montée en puissance en 4 étapes
3 min @ 139-163 W
3 min @ 152-175 W
3 min @ 163-188 W
3 min @ 175-201 W

Recovery
10 min @ 126-152 W

Répéter 4 fois
Hard
20 sec @ 214-240 W
Easy
2:40 @ 126-152 W

Recovery
4 min @ 126-152 W

Répéter 4 fois
Hard
20 sec @ 214-240 W
Easy
2:40 @ 126-152 W

Recovery
10 min @ 126-152 W

Active
1 hr @ 152-188 W

Cool Down
20 min @ 101-126 W`},{name:`Triathlon - Zwift - Souple`,date:`2026-04-11`,duration:90,distance:36.33,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Mountain 8 in Watopia

Active
1:30:00 @ 171-201 W`},{name:`Triathlon - Zwift - 12x15sec`,date:`2026-04-09`,duration:100,distance:46.85,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Out And Back Again in Watopia

Warm up
14 min @ 118-139 W

Montée en puissance en 4 étapes
4 min @ 139-163 W
3 min @ 152-175 W
2 min @ 163-188 W
1 min @ 175-201 W

Recovery
5 min @ 107-128 W

Montée en puissance en 4 étapes
4 min @ 139-163 W
3 min @ 152-175 W
2 min @ 163-188 W
1 min @ 175-201 W

Recovery
10 min @ 126-152 W

Répéter 12 fois
Hard
15 sec @ 214-240 W
Easy
2:45 @ 126-152 W

Cool Down
15 min @ 101-152 W`},{name:`Triathlon - Zwift - Intervals`,date:`2026-04-05`,duration:166,distance:70.06,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Dust In The Wind in Watopia

Warm up
25 min @ 101-126 W 80-85 rpm

Répéter 5 fois
Hard
30 sec @ 175-201 W 85-95 rpm
Easy
30 sec @ 126-152 W

Recovery
5 min @ 126-152 W

Montée en puissance en 5 étapes
5 min @ 139-163 W
4 min @ 158-184 W
3 min @ 175-201 W
2 min @ 197-223 W
1 min @ 201-227 W

Recovery
5 min @ 126-152 W

Répéter 5 fois
Hard
1 min @ 201-227 W
Easy
5 min @ 126-152 W

Recovery
5 min @ 126-152 W

Répéter 5 fois
Hard
5 min @ 175-201 W 70-80 rpm
Harder
1 min @ 201-227 W 75-85 rpm
Easy
4 min @ 126-152 W 85-90 rpm

Cool Down
25 min @ 101-126 W`},{name:`Triathlon - Zwift - avec 6x5min`,date:`2026-04-03`,duration:116,distance:42.98,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Big Loop in Watopia

Warm up
17 min @ 107-128 W

Montée en puissance en 4 étapes
3 min @ 118-139 W
3 min @ 128-150 W
3 min @ 139-161 W
3 min @ 150-171 W

Recovery
5 min @ 107-128 W

Répéter 6 fois
Travail Puissance
5 min @ 184-201 W 80-90 rpm
Easy
5 min @ 128-150 W 85-95 rpm

Cool Down
20 min @ 107-128 W`},{name:`Triathlon - Zwift - Power - Puissance 8x30sec + 2x10min`,date:`2026-04-01`,duration:81,distance:43.52,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Coast Crusher in Watopia

Montée en puissance en 5 étapes
6 min @ 139-152 W 70-80 rpm
5 min @ 152-163 W 75-85 rpm
4 min @ 163-175 W 80-90 rpm
2 min @ 175-188 W 85-95 rpm
1 min @ 188-201 W 90-100 rpm

Recovery
4 min @ 126-152 W 75-90 rpm

Répéter 8 fois
Hard Sprint
30 sec @ 214-240 W 90-105 rpm
Easy
1:30 @ 139-163 W

Recovery
6 min @ 126-152 W

Active
10 min @ 175-201 W 80-90 rpm

Recovery
6 min @ 126-152 W

Active
10 min @ 175-201 W 85-90 rpm

Cool Down
10 min @ 101-163 W`},{name:`Triathlon - Zwift - Echauffement`,date:`2026-03-31`,duration:16,distance:7.83,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ The Fan Flats in Richmond

Echauffement pour le Circuit Training`},{name:`Triathlon - Zwift - Récup souple`,date:`2026-03-28`,duration:85,distance:41.23,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ No Sleep Till Brooklyn in New York

Warm up
20 min @ 126-152 W

Recovery
45 min @ 152-175 W

Cool Down
20 min @ 126-152 W`},{name:`Triathlon - Zwift - Easy souple`,date:`2026-03-28`,duration:80,distance:38.65,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Watts the Limit in New York

Warm up
20 min @ 107-128 W

Recovery
40 min @ 128-150 W

Cool Down
20 min @ 107-128 W`},{name:`Triathlon - Zwift - 2x15min allure course`,date:`2026-03-26`,duration:75,distance:40.38,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Sugar Cookie in Watopia

Petit problème pour mettre la séance sur Zwift.
Suite à une MAJ, la séance n'apparait pas, et après plusieurs tentatives, je laisse tomber la séance et je lance un circuit de la même durée.
Après la séance, je découvre que le problème ne vient pas de Zwift mais de Training Peaks, la séance est calibrée sur la fréquence cardiaque et pas sur la puissance en W comme les autres, et Zwift ne gère pas ce genre de séance.
Le changement se fait facilement sur TP, mais il faut le savoir pour ça 😅

Warm up
15 min @ 69-86 bpm

Répéter 2 fois
Hard
15 min @ 146-163 bpm
Easy
8 min @ 86-103 bpm

Cool Down
14 min @ 69-86 bpm`},{name:`Triathlon - Zwift - Travail de qualité de jambes`,date:`2026-03-22`,duration:118,distance:46.34,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Itza Party in Watopia

Warm up
19 min @ 101-126 W 65-90 rpm Souple progressif

Montée en puissance en 6 étapes
5 min @ 113-139 W
5 min @ 126-152 W
5 min @ 139-163 W
5 min @ 152-175 W
5 min @ 163-188 W
5 min @ 175-201 W

Recovery
10 min @ 126-152 W

Répéter 4 fois
2 min @ 75-96 W jambe droite
2 min @ 75-96 W jambe gauche

Recovery
10 min @ 126-152 W

Active
10 min @ 175-201 W 90-100 rpm

Cool Down
20 min @ 101-126 W`},{name:`Triathlon - Zwift - Easy - Souple : Tempo + 6x20sec sprint`,date:`2026-03-21`,duration:80,distance:32.26,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Itza Climb Finish in Watopia

Warm up
5 min @ 126-152 W

Montée en puissance en 4 étapes
4 min @ 139-163 W
3 min @ 152-175 W
2 min @ 163-188 W
1 min @ 175-201 W

Recovery
5 min @ 126-152 W

Répéter 6 fois
Tempo
5 min @ 163-188 W
Hard
20 sec @ 227-253 W
Easy
2:40 @ 126-152 W

Cool Down
12 min @ 101-126 W`},{name:`Triathlon - Zwift - Seuil et allure course`,date:`2026-03-19`,duration:96,distance:40.08,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Everything Bagel in New York

Warm up
15 min @ 101-126 W

Répéter 5 fois
Hard
30 sec @ 214-240 W
Easy
2:30 @ 126-152 W

Recovery
4 min @ 126-152 W

Répéter 5 fois
Hard
3 min @ 214-240 W
Easy
3 min @ 126-152 W

Recovery
4 min @ 126-152 W

Répéter 5 fois
Hard
1:30 @ 201-227 W
Easy
1:30 @ 126-152 W

Cool Down
12 min @ 101-126 W`},{name:`Triathlon - Cyclisme - 2x4x3min + 30min allure course %FTP`,date:`2026-03-15`,duration:102,distance:45.99,tags:[V.sport,V.cycling],programs:[`triathlonIronmanProgram`],description:`Warm up
14 min @ 101-126 W

Montée en puissance en 4 étapes
3 min @ 139-163 W
3 min @ 163-188 W
3 min @ 188-214 W
3 min @ 214-240 W

Recovery
6 min @ 126-152 W

Montée en puissance en 4 étapes
3 min @ 139-163 W
3 min @ 163-188 W
3 min @ 188-214 W
3 min @ 214-240 W

Recovery
6 min @ 126-152 W

Active
30 min @ 175-197 W

Cool Down
15 min @ 101-126 W`},{name:`Triathlon - Cyclisme - 6x4min 100% ftp 6 min récup %FTP`,date:`2026-03-14`,duration:76,distance:35.8,tags:[V.sport,V.cycling],programs:[`triathlonIronmanProgram`],description:`Warm up
10 min @ 107-128 W

Répéter 6 fois
Hard
4 min @ 203-218 W 90-90 rpm
Easy
6 min @ 118-139 W

Cool Down
5 min @ 107-128 W`},{name:`Triathlon - Cyclisme - Cadence Endurance 2x6x2min %FTP`,date:`2026-03-13`,duration:86,distance:38.54,tags:[V.sport,V.cycling],programs:[`triathlonIronmanProgram`],description:`1ère tentative de sortie training en extérieur.
Mais là, il y a plusieurs problèmes. Déjà, je n'ai pas de capteur de puissance, donc c'est tout au feeling 😅
Et surtout, tout est sur la montre, qui vibre au changement d'étape dans le programme, mais c'est tellement impossible de sentir les vibrations de la montre en faisant du vélo avec le bruit du vent et le souffle sur les bras, et avec les vibrations de la route en permanence !

Montée en puissance en 5 étapes
3 min @ 139-152 W
3 min @ 152-163 W
3 min @ 163-175 W
3 min @ 175-188 W
3 min @ 188-201 W

Recovery
5 min @ 107-128 W

Répéter 6 fois
Hard
2 min @ 214-240 W 95-105 rpm
Easy
1 min @ 126-152 W 75-85 rpm

Recovery
4 min @ 126-152 W

Active
10 min @ 188-214 W 95-105 rpm

Recovery
5 min @ 126-152 W

Répéter 6 fois
Hard
2 min @ 214-240 W 95-105 rpm
Easy
1 min @ 126-152 W 75-85 rpm

Cool Down
10 min @ 101-152 W`},{name:`Triathlon - Zwift - Pyramide puissance!!!`,date:`2026-03-08`,duration:71,distance:33.15,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Neon Shore Loop in Makuri Islands

Warm up
20 min @ 126-152 W

Montée en puissance en 4 étapes
5 min @ 139-163 W
4 min @ 163-188 W
3 min @ 188-214 W
2 min @ 214-240 W

Diminuer progressivement en 4 étapes
2 min @ 214-240 W
3 min @ 188-214 W
4 min @ 163-188 W
5 min @ 139-163 W

Cool Down
20 min @ 126-152 W`},{name:`Triathlon - Zwift - Souple 4x(3+2+5)`,date:`2026-03-06`,duration:66,distance:28.75,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Greater London 8 in London

Warm up
16 min @ 139-163 W

Répéter 4 fois
Hard
3 min @ 163-188 W
Harder
2 min @ 188-214 W
Easy
5 min @ 126-152 W

Cool Down
10 min @ 139-163 W`},{name:`Triathlon - Zwift - FTP Test [Standard]`,date:`2026-03-04`,duration:45,distance:22.38,tags:[V.sport,V.virtualCycling,V.test],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Ocean Lava Cliffside Loop in Watopia

Précédente FTP : 214
Nouvelle FTP : 209

Déçu d'avoir perdu quelques watts mais on va mettre ça sur la fatigue encore présente depuis l'UTCA 😅`},{name:`Zwift - Sortie libre`,date:`2026-02-23`,duration:14,distance:5.79,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Queen's Highway in Yorkshire

Mini sortie détente pour faire récupérer les jambes.
Une semaine de repos avec ce genre de sorties avant d'attaquer le nouveau programme pour l'Ironman !`},{name:`Triathlon - Cyclisme - Sortie libre`,date:`2026-02-20`,duration:108,distance:51.11,tags:[V.sport,V.cycling],programs:[`triathlonIronmanProgram`],description:`Sortie libre pour remplacer les 90km prévus initialement pour le 70.3 à la fin du programme.
1ère sortie avec le nouveau vélo de compétition, un Giant Propel Advanced 1 de 2015.
Un départ compliqué pour comprendre comment passer les vitesses, et quelques frayeurs avec les rafales de vent qui poussent très facilement le vélo, mais un vrai plaisir sur la route une fois lancé !`},{name:`Triathlon - Zwift - Souple 30min`,date:`2026-02-18`,duration:31,distance:14,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Petite Douleur in France

Montée en puissance en 4 étapes
3 min @ 139-163 W
3 min @ 163-188 W
3 min @ 188-214 W
3 min @ 214-240 W

Active
10 min @ 175-201 W

Cool Down
8 min @ 101-126 W`},{name:`Triathlon - Zwift - Tempo`,date:`2026-02-17`,duration:80,distance:36.66,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Temples and Towers in Makuri Islands

Montée en puissance en 4 étapes
5 min @ 139-152 W
5 min @ 152-163 W
5 min @ 163-175 W
5 min @ 175-188 W

Répéter 2 fois
Hard
18 min @ 188-201 W
Easy
9 min @ 126-152 W

Cool Down
6 min @ 101-126 W`},{name:`Triathlon - Zwift - Tempo 3x18min`,date:`2026-02-15`,duration:168,distance:70.07,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Shorelines and Summits in Watopia

Warm up
30 min @ 101-126 W

Montée en puissance en 4 étapes
2 min @ 126-152 W
2 min @ 139-163 W
2 min @ 152-175 W
2 min @ 163-188 W

Recovery
24 min @ 126-152 W

Répéter 3 fois
Hard
18 min @ 175-201 W
Easy
9 min @ 126-152 W

Cool Down
24 min @ 101-126 W`},{name:`Triathlon - Zwift - 2x6 min + 6x1min`,date:`2026-02-11`,duration:75,distance:10.16,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Ven-10 in France

Montée en puissance en 6 étapes
3 min @ 128 W
3 min @ 141 W
3 min @ 154 W
3 min @ 167 W
3 min @ 180 W
3 min @ 195 W

Recovery
3 min @ 118 W

Répéter 2 fois
Hard
6 min @ 197 W
Easy
3 min @ 118 W

Répéter 6 fois
Hard
1 min @ 246 W
Easy
3 min @ 118 W

Cool Down
5 min @ 118 W`},{name:`Triathlon - Zwift - Easy - Souple : Tempo + 6x20sec sprint`,date:`2026-02-08`,duration:132,distance:57.33,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Deca Dash in Watopia

Warm up
20 min @ 101-126 W

Warm up
5 min @ 126-152 W

Montée en puissance en 4 étapes
4 min @ 139-163 W
3 min @ 152-175 W
2 min @ 163-188 W
1 min @ 175-201 W

Recovery
15 min @ 126-152 W

Répéter 6 fois
5 min @ 163-188 W
Hard
20 sec @ 227-253 W
Easy
4:40 @ 126-152 W

Cool Down
22 min @ 101-126 W`},{name:`Triathlon - Zwift - 8x30sec`,date:`2026-02-06`,duration:84,distance:35.4,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Chasing the Sun in Makuri Islands

Warm up
20 min @ 101-126 W

Montée en puissance en 4 étapes
4 min @ 139-163 W
3 min @ 152-175 W
2 min @ 163-188 W
1 min @ 175-201 W

Recovery
6 min @ 126-152 W

Répéter 8 fois
Hard
30 sec @ 214-240 W
Easy
2:30 @ 126-152 W

Cool Down
20 min @ 101-152 W`},{name:`Triathlon - Zwift - Tempo 6x10min`,date:`2026-02-01`,duration:181,distance:88.97,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Navig8 in Watopia

Warm up
30 min @ 101-126 W

Répéter 6 fois
Hard
10 min @ 175-201 W
Easy
10 min @ 126-152 W

Cool Down
30 min @ 101-126 W`},{name:`Triathlon - Zwift - avec 6x5min`,date:`2026-01-28`,duration:105,distance:52.94,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ The Big Ring in Watopia

Warm up
25 min @ 126-152 W

Répéter 6 fois
5 min @ 188-214 W 80-90 rpm
Easy
5 min @ 126-152 W 85-95 rpm

Cool Down
20 min @ 101-126 W`},{name:`Triathlon - Zwift - Facile`,date:`2026-01-25`,duration:120,distance:32.45,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Lutscher in Innsbruck

Recovery
2 hr @ 126-152 W`},{name:`Triathlon - Zwift - Récup souple`,date:`2026-01-21`,duration:86,distance:33.48,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Yorkshire Double Loop in Yorkshire

Warm up
20 min @ 126-152 W

Recovery
45 min @ 152-175 W

Cool Down
20 min @ 126-152 W`},{name:`Triathlon - Zwift - Long Bike easy`,date:`2026-01-18`,duration:170,distance:70.29,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Bigger Loop in Watopia

Warm up
25 min @ 101-126 W

Active
2 hr @ 152-175 W

Cool Down
25 min @ 101-126 W`},{name:`Triathlon - Zwift - Tempo 2x16min`,date:`2026-01-14`,duration:82,distance:30.33,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Mountain Route in Watopia

Séance horrible, les 2x16min de la souffrance !

Warm up
20 min @ 101-126 W

Répéter 2 fois
Hard
16 min @ 214-240 W
Easy
8 min @ 126-152 W

Cool Down
12 min @ 101-126 W`},{name:`Triathlon - Zwift - 2x50min race pace`,date:`2026-01-11`,duration:160,distance:69.86,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Peak Performance in Watopia

Warm up
20 min @ 124-160 W

Active
50 min @ 172-210 W

Recovery
10 min @ 137-172 W

Active
50 min @ 179-214 W

Cool Down
30 min @ 124-160 W`},{name:`Triathlon - Zwift - Tempo 2x20min`,date:`2026-01-07`,duration:101,distance:37.6,tags:[V.sport,V.virtualCycling,V.stage],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Innsbruck KOM After Party in Innsbruck

Augmentation de la FTP de 210 à 214W suite à la séance. Probablement la pire séance depuis le début, 2x20min de souffrance totale, à finir en pleurs sous l'effort 🥵

Warm up
20 min @ 99-124 W

Répéter 2 fois
Hard
20 min @ 210-235 W
Easy
10 min @ 124-149 W

Cool Down
12 min @ 99-124 W`},{name:`Triathlon - Zwift - LONG !!!`,date:`2026-01-04`,duration:197,distance:72.81,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ The Pretzel in Watopia

Warm up
11 min @ 99-149 W

Montée en puissance en 4 étapes
3 min @ 137-160 W
3 min @ 149-172 W
3 min @ 160-185 W
3 min @ 172-197 W

Recovery
10 min @ 124-149 W

Répéter 4 fois
Hard
1 min @ 210-235 W
Easy
4 min @ 124-149 W

Montée en puissance en 4 étapes
3 min @ 137-160 W
3 min @ 149-172 W
3 min @ 160-185 W
3 min @ 172-197 W

Recovery
10 min @ 124-149 W

Répéter 4 fois
Hard
1 min @ 210-235 W
Easy
4 min @ 124-149 W

Recovery
1 hr @ 149-172 W

Diminuer progressivement en 4 étapes
5 min @ 149-172 W
5 min @ 137-160 W
5 min @ 124-149 W
5 min @ 111-137 W

Cool Down
10 min @ 99-124 W`},{name:`Triathlon - Zwift - Easy souple +5x30sec + 10min race pace`,date:`2026-01-01`,duration:132,distance:22.73,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ La Reine in France

Warm up
20 min @ 99-149 W

Répéter 5 fois
Hard
30 sec @ 210-235 W
Easy
3:30 @ 124-149 W

Recovery
40 min @ 124-160 W

Active
10 min @ 172-197 W

Cool Down
20 min @ 99-149 W`},{name:`Triathlon - Cyclisme - 40 km allure course`,date:`2025-12-28`,duration:92,distance:41.03,tags:[V.sport,V.cycling,V.stage],programs:[`triathlonIronmanProgram`],description:`Et les 40km de vélo qui suivent la natation, 2ème sortie en extérieur, par 3°C et avec un petit vent de face sur une partie du trajet !
Les sensations sont géniales, tellement plus agréables qu'en intérieur, même si à l'arrivée il faudra quelques minutes pour que les orteils dégèlent 😅`},{name:`Triathlon - Zwift - Tempo 20min`,date:`2025-12-23`,duration:74,distance:36.11,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Three Musketeers in France

Warm up
8 min @ 99-124 W

Montée en puissance en 4 étapes
2 min @ 124-149 W
2 min @ 137-160 W
2 min @ 149-172 W
2 min @ 160-185 W

Recovery
4 min @ 124-149 W

Répéter 1 fois
Hard
20 min @ 160-185 W
Easy
15 min @ 124-149 W

Cool Down
15 min @ 99-124 W`},{name:`Triathlon - Zwift - LONG !!! et souple`,date:`2025-12-21`,duration:166,distance:41.48,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Accelerate to Elevate in Watopia

Warm up
30 min @ 99-149 W

Montée en puissance en 4 étapes
4 min @ 137-160 W
3 min @ 149-172 W
2 min @ 160-185 W
1 min @ 172-197 W

Recovery
1:10:00 @ 149-172 W

Diminuer progressivement en 4 étapes
5 min @ 149-172 W
5 min @ 137-160 W
5 min @ 124-149 W
5 min @ 111-137 W

Cool Down
30 min @ 99-124 W`},{name:`Triathlon - Zwift - Tempo 4x8min`,date:`2025-12-16`,duration:91,distance:45.74,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Watts of the Wild in Watopia

Warm up
10 min @ 111-137 W

Montée en puissance en 4 étapes
2 min @ 124-160 W
2 min @ 149-172 W
2 min @ 160-185 W
2 min @ 172-197 W

Recovery
5 min @ 124-149 W

Répéter 4 fois
Hard
8 min @ 172-197 W
Easy
6 min @ 124-149 W

Cool Down
11 min @ 99-124 W`},{name:`Triathlon - Zwift - 2x1h race pace`,date:`2025-12-13`,duration:180,distance:77.5,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ The PRL Half in London

Warm up
20 min @ 124-160 W

Active
1 hr @ 172-210 W

Recovery
20 min @ 137-172 W

Active
1 hr @ 179-214 W

Cool Down
20 min @ 124-160 W`},{name:`Triathlon - Zwift - 20min tempo + 5x2min`,date:`2025-12-10`,duration:106,distance:34.95,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Mayan Mash in Watopia

Warm up
20 min @ 99-124 W

Montée en puissance en 6 étapes
3 min @ 113-139 W
3 min @ 126-151 W
3 min @ 139-164 W
3 min @ 151-176 W
3 min @ 164-187 W
3 min @ 179-202 W

Recovery
5 min @ 103-128 W

Active
20 min @ 172-197 W

Recovery
5 min @ 103-128 W

Répéter 5 fois
Hard
2 min @ 202-227 W
Easy
3 min @ 103-128 W

Cool Down
10 min @ 99-124 W`},{name:`Triathlon - Zwift - 10x(1+1)`,date:`2025-12-07`,duration:180,distance:82.34,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Tire-Bouchon in France

Warm up
20 min @ 99-124 W

Montée en puissance en 4 étapes
4 min @ 137-160 W
3 min @ 149-172 W
2 min @ 160-185 W
1 min @ 172-197 W

Recovery
25 min @ 124-149 W

Répéter 10 fois
Hard
15 sec @ 210-235 W
Easy
2:45 @ 124-149 W

Recovery
25 min @ 124-149 W

Répéter 10 fois
souple
3 min @ 124-149 W
Hard
1 min @ 172-197 W
Harder
1 min @ 197-223 W

Cool Down
20 min @ 99-149 W`},{name:`Triathlon - Zwift - 10-8-6-4-2-1min effort de course récup demi temps d'effort`,date:`2025-12-02`,duration:85,distance:40.75,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ London Calling in London

Warm up
20 min @ 99-124 W

Active
10 min @ 172-197 W

Recovery
5 min @ 124-149 W

Active
8 min @ 172-197 W

Recovery
4 min @ 124-149 W

Active
6 min @ 172-197 W

Recovery
3 min @ 124-149 W

Active
4 min @ 172-197 W

Recovery
2 min @ 124-149 W

Active
2 min @ 172-197 W

Recovery
1 min @ 124-149 W

Active
1 min @ 172-197 W

Cool Down
19 min @ 99-124 W`},{name:`Triathlon - Zwift - Easy souple`,date:`2025-11-30`,duration:100,distance:45.03,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Tropic Rush in Makuri Islands

Warm up
20 min @ 99-149 W

Recovery
1 hr @ 124-160 W

Cool Down
20 min @ 99-149 W`},{name:`Triathlon - Zwift - Tempo 20min`,date:`2025-11-26`,duration:70,distance:26.45,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Greatest London Loop in London

Warm up
10 min @ 99-124 W

Montée en puissance en 4 étapes
2 min @ 124-149 W
2 min @ 137-160 W
2 min @ 149-172 W
2 min @ 160-185 W

Recovery
5 min @ 124-149 W

Répéter 1 fois
Hard
20 min @ 160-185 W
Easy
12 min @ 124-149 W

Cool Down
15 min @ 99-124 W`},{name:`Triathlon - Zwift - long avec 2 Pyramides puissance!!!`,date:`2025-11-23`,duration:184,distance:81.62,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Zwift Games 2024 Epic in Watopia

Warm up
25 min @ 124-149 W

Montée en puissance en 4 étapes
3 min @ 137-160 W
3 min @ 149-172 W
3 min @ 160-185 W
3 min @ 172-197 W

Recovery
8 min @ 124-149 W

Répéter 5 fois
Hard
1 min @ 197-223 W
Easy
3 min @ 124-149 W

Recovery
9 min @ 124-149 W

Montée en puissance en 4 étapes
5 min @ 137-160 W
4 min @ 160-185 W
3 min @ 185-210 W
2 min @ 210-235 W
Diminuer progressivement en 4 étapes
2 min @ 210-235 W
3 min @ 185-210 W
4 min @ 160-185 W
5 min @ 137-160 W

Recovery
25 min @ 124-149 W

Montée en puissance en 4 étapes
5 min @ 137-160 W
4 min @ 160-185 W
3 min @ 185-210 W
2 min @ 210-235 W
Diminuer progressivement en 4 étapes
2 min @ 210-235 W
3 min @ 185-210 W
4 min @ 160-185 W
5 min @ 137-160 W

Cool Down
25 min @ 124-149 W`},{name:`Triathlon - Zwift - 4x3x5min puissance`,date:`2025-11-19`,duration:106,distance:43.89,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Triple Loops in London

Warm up
15 min @ 137-160 W

Répéter 4 fois
Hard
30 sec @ 210-235 W
Easy
2:30 @ 124-149 W

Recovery
3 min @ 124-149 W

Répéter 4 fois
difficile travail puissance
5 min @ 172-185 W 85-90 rpm
Très difficile travail puissance
5 min @ 197-210 W 80-85 rpm
facile travail vitesse de jambes
5 min @ 124-149 W 95-105 rpm

Cool Down
15 min @ 99-124 W`},{name:`Triathlon - Zwift - Base Aéro`,date:`2025-11-16`,duration:155,distance:57.14,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ ZG25 Queen in Watopia

Warm up
20 min @ 124-149 W

Montée en puissance en 4 étapes
3 min @ 137-160 W
3 min @ 149-172 W
3 min @ 160-185 W
3 min @ 172-197 W

Recovery
16 min @ 124-149 W

Répéter 4 fois
Hard
20 sec @ 210-235 W
Easy
2:40 @ 124-149 W

Recovery
3 min @ 124-149 W

Répéter 4 fois
Hard
20 sec @ 210-235 W
Easy
2:40 @ 124-149 W

Active
1 hr @ 149-185 W

Cool Down
20 min @ 99-124 W`},{name:`Triathlon - Zwift - 12x15sec`,date:`2025-11-12`,duration:97,distance:46.12,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Double Parked in New York

Warm up
20 min @ 99-124 W

Montée en puissance en 4 étapes
4 min @ 137-160 W
3 min @ 149-172 W
2 min @ 160-185 W
1 min @ 172-197 W

Recovery
10 min @ 124-149 W

Répéter 12 fois
Hard
15 sec @ 210-235 W
Easy
2:45 @ 124-149 W

Cool Down
20 min @ 99-149 W`},{name:`Triathlon - Zwift - Intervals`,date:`2025-11-09`,duration:175,distance:78.92,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Makuri Pretzel in Makuri Islands

Warm up
25 min @ 99-124 W 80-85 rpm

Répéter 6 fois
Hard
30 sec @ 172-197 W 85-95 rpm
Easy
30 sec @ 124-149 W

Recovery
5 min @ 124-149 W

Montée en puissance en 6 étapes
5 min @ 137-160 W
4 min @ 149-172 W
3 min @ 160-185 W
2 min @ 172-197 W
1 min @ 185-210 W
1 min @ 197-223 W

Recovery
5 min @ 124-149 W

Répéter 6 fois
Hard
1 min @ 197-223 W
Easy
5 min @ 124-149 W

Recovery
5 min @ 124-149 W

Répéter 6 fois
Hard
5 min @ 172-197 W 70-80 rpm
Harder
1 min @ 197-223 W 75-85 rpm
Easy
2 min @ 124-149 W 85-90 rpm

Cool Down
25 min @ 99-124 W`},{name:`Triathlon - Zwift - Puissance 8x30sec + 2x10min`,date:`2025-11-05`,duration:76,distance:39.61,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Spinfinity Ultra in New York

Montée en puissance en 5 étapes
3 min @ 137-149 W 70-80 rpm
3 min @ 149-160 W 75-85 rpm
3 min @ 160-172 W 80-90 rpm
3 min @ 172-185 W 85-95 rpm
3 min @ 185-197 W 90-100 rpm

Recovery
5 min @ 124-149 W 75-90 rpm

Répéter 8 fois
Hard Sprint
30 sec @ 210-235 W 90-105 rpm
Easy
1:30 @ 137-160 W

5 min @ 124-149 W

Active
10 min @ 172-197 W 80-90 rpm

Recovery
5 min @ 124-149 W

Active
10 min @ 172-197 W 85-90 rpm

Cool Down
10 min @ 99-160 W`},{name:`Triathlon - Zwift - Long "ride" souple`,date:`2025-11-01`,duration:120,distance:57.64,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Eastern Eight in Watopia
Sortie tranquille en EF

Warm up
20 min @ 99-124 W

Active
1:20:00 @ 149-172 W

Cool Down
20 min @ 99-124 W`},{name:`Triathlon - Zwift - 2x15min allure course en souffrance totale`,date:`2025-10-29`,duration:76,distance:33.66,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Country to Coastal in Makuri Islands

Plus de jambes après le mermaiding, et 15 minutes à 225W, le mental a lâché sur le 2ème !

Warm up
15 min @ 99-124 W

Répéter 2 fois
Hard
15 min @ 210-235 W
Easy
8 min @ 124-149 W

Cool Down
14 min @ 99-124 W`},{name:`Triathlon - Zwift - Travail de qualité de jambes`,date:`2025-10-26`,duration:159,distance:56.43,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Three Sisters in Watopia

Warm up
20 min @ 99-124 W
Souple progressif

Montée en puissance en 6 étapes
5 min @ 111-137 W
5 min @ 124-149 W
5 min @ 137-160 W
5 min @ 149-172 W
5 min @ 160-185 W
5 min @ 172-197 W

Recovery
10 min @ 124-149 W

Répéter 4 fois
Hard
2 min @ 185-210 W
Sprint!!!!
30 sec @ 223-248 W
Easy
3 min @ 124-149 W

Recovery
10 min @ 124-149 W

Répéter 4 fois
jambe droite
2 min @ 160-185 W
jambe gauche
2 min @ 160-185 W

Recovery
10 min @ 124-149 W

Active
20 min @ 172-197 W

Cool Down
20 min @ 99-124 W`},{name:`Triathlon - Zwift - Seuil et allure course`,date:`2025-10-22`,duration:104,distance:23.15,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Lutscher CCW in Innsbruck

Warm up
15 min @ 99-124 W

Répéter 5 fois
Hard
30 sec @ 210-235 W
Easy
2:30 @ 124-149 W

Recovery
4 min @ 124-149 W

Répéter 5 fois
Hard
3 min @ 210-235 W
Easy
3 min @ 124-149 W

Recovery
4 min @ 124-149 W

Répéter 5 fois
Hard
1:30 @ 197-223 W
Easy
1:30 @ 124-149 W

Cool Down
12 min @ 99-124 W`},{name:`Triathlon - Zwift - The London Pretzel in London`,date:`2025-10-19`,duration:137,distance:58.99,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ The London Pretzel in London

Warm up
20 min @ 99-124 W

Montée en puissance en 4 étapes
3 min @ 149-172 W
3 min @ 160-185 W
3 min @ 172-197 W
3 min @ 185-210 W

Recovery
10 min @ 124-149 W

Montée en puissance en 4 étapes
3 min @ 149-172 W
3 min @ 160-185 W
3 min @ 172-197 W
3 min @ 185-210 W

Recovery
10 min @ 124-149 W

Montée en puissance en 4 étapes
3 min @ 149-172 W
3 min @ 160-185 W
3 min @ 172-197 W
3 min @ 185-210 W

Recovery
10 min @ 124-149 W

Active
30 min @ 172-197 W

Cool Down
20 min @ 99-124 W `},{name:`Triathlon - Zwift - Makuri 40 in Makuri Islands`,date:`2025-10-15`,duration:84,distance:40.39,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Makuri 40 in Makuri Islands

Montée en puissance en 5 étapes
3 min @ 137-149 W
3 min @ 149-160 W
3 min @ 160-172 W
3 min @ 172-185 W
3 min @ 185-197 W

Répéter 6 fois
Hard
2 min @ 210-235 W
Easy
1 min @ 124-149 W

Recovery
5 min @ 124-149 W

Active
10 min @ 185-210 W

Recovery
5 min @ 124-149 W

Répéter 6 fois
Hard
2 min @ 210-235 W
Easy
1 min @ 124-149 W

Cool Down
10 min @ 99-149 W`},{name:`Triathlon - Cyclisme - Sortie longue`,date:`2025-10-10`,duration:104,distance:48.35,tags:[V.sport,V.cycling],programs:[`triathlonIronmanProgram`],description:`Warm up
20 min @ 124-149 W

Recovery
1:20:00 @ 149-172 W

Cool Down
20 min @ 124-149 W`},{name:`Triathlon - Zwift - Libby Hill After Party in Richmond`,date:`2025-10-08`,duration:70,distance:33.99,tags:[V.sport,V.virtualCycling],programs:[`zwiftPlatineProgram`,`triathlonIronmanProgram`],description:`🗺️ Libby Hill After Party in Richmond

Warm up
20 min @ 124-149 W

Recovery
30 min @ 149-172 W

Cool Down
20 min @ 124-149 W`},{name:`Zwift - FTP Test [Standard] 👑`,date:`2025-09-23`,duration:48,distance:19.62,tags:[V.virtualCycling,V.test],programs:[`zwiftPlatineProgram`],description:`🗺️ Downtown Eruption in Watopia

Test FTP pour voir l'évolution avant/après du programme.
Résultat : 210W`},{name:`Zwift - The Long Ride - 6x20min Tempo`,date:`2025-09-20`,duration:196,distance:85.88,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Big Foot Hills in Watopia

Dernière séance du programme Gran Fondo, avec une belle distance de 85.88km pour le final, mais des doutes sur la possibilité d'aller jusqu'à 200km.`},{name:`Zwift - Final Sharpen`,date:`2025-09-18`,duration:30,distance:13.75,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ London Flat in London`},{name:`Zwift - Gran Fondo - Taper Steady`,date:`2025-09-17`,duration:50,distance:23.61,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Volcano Climb in Watopia`},{name:`Zwift - Gran Fondo - Taper Time`,date:`2025-09-15`,duration:54,distance:25.5,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Wandering Flats in Makuri Islands`},{name:`Zwift - Gran Fondo - Endurance Free Ride`,date:`2025-09-12`,duration:61,distance:22.9,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ BRAEk-fast Crits and Grits in Scotland`},{name:`Zwift - Gran Fondo - 5*3min Progressive MAP (Max Aerobic)`,date:`2025-09-10`,duration:54,distance:24.7,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Douce France in France`},{name:`Zwift - Gran Fondo - Steady & Surges`,date:`2025-09-09`,duration:57,distance:21,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ London Uprising in London`},{name:`Zwift - Gran Fondo - Endurance Free Ride`,date:`2025-09-07`,duration:58,distance:24.3,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Greatest London Flat in London`},{name:`Zwift - Gran Fondo - The Long Ride - Intervals & Progressive SST`,date:`2025-09-05`,duration:197,distance:45,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Power to the Tower in Watopia`},{name:`Zwift - Gran Fondo - Terrain Ride`,date:`2025-09-04`,duration:52,distance:21.4,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ LaGuardia After Party in New York`},{name:`Zwift - Gran Fondo - Progressive Ramps`,date:`2025-09-02`,duration:52,distance:24.9,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Turf N Surk in Makuri Islands`},{name:`Zwift - Gran Fondo - The Long Ride - 2*30min Tempo with Surges`,date:`2025-08-30`,duration:154,distance:49.7,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Surrey Hills in London`},{name:`Zwift - Gran Fondo - Endurance Free Ride`,date:`2025-08-28`,duration:60,distance:21.5,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Greater London Loop in London`},{name:`Zwift - Gran Fondo - Tempo Over-Under`,date:`2025-08-27`,duration:50,distance:24.7,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Coast to Coast in Watopia`},{name:`Zwift - Gran Fondo - 10*1min MAP (Max Aerobic)`,date:`2025-08-26`,duration:51,distance:14.3,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Kappa Quest Reverse in Makuri Islands`},{name:`Zwift - Gran Fondo - Endurance Free Ride`,date:`2025-08-24`,duration:54,distance:16.2,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ The Highline in New York`},{name:`Zwift - Gran Fondo - The Long Ride - SST Long`,date:`2025-08-22`,duration:145,distance:67.7,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Spiral into the Volcano in Watopia`},{name:`Zwift - Gran Fondo - Tempo Accelerations`,date:`2025-08-20`,duration:53,distance:22.3,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Queen's Highway After Party in Yorkshire`},{name:`Zwift - Gran Fondo - Tempo to Sprints`,date:`2025-08-19`,duration:52,distance:20.8,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ London 8 in Londres`},{name:`Zwift - Gran Fondo - Endurance Free Ride`,date:`2025-08-17`,duration:51,distance:17.8,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ 2015 Worlds Course in Richmond`},{name:`Zwift - Gran Fondo - Low-cadence Intervals`,date:`2025-08-16`,duration:52,distance:20.3,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Mighty Metropolitan in New York`},{name:`Zwift - Gran Fondo - The Long Ride - Extended Tempo`,date:`2025-08-15`,duration:135,distance:55.5,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Shisa Shakedown in Makuri Islands`},{name:`Zwift - Gran Fondo - Step-down Intervals`,date:`2025-08-14`,duration:50,distance:25.2,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Neokyo All-Nighter in Makuri Islands`},{name:`Séance libre - Zwift`,date:`2025-08-13`,duration:10,distance:4.14,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Mech Isle Loop in Makuri Islands`},{name:`Zwift - Gran Fondo - The Long Ride - Spiked Base Progression VO2`,date:`2025-08-12`,duration:115,distance:48,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Richmond Loop Around in Richmond`},{name:`Séance libre - Zwift`,date:`2025-08-11`,duration:11,distance:5.68,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Volcano Circuit in Watopia`},{name:`Zwift - Gran Fondo - The Long Ride - Spiked Base Progression VO2`,date:`2025-08-10`,duration:51,distance:22.5,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`Échec de la sortie (épuisement)😡`},{name:`Séance libre - Zwift`,date:`2025-08-09`,duration:12,distance:6.34,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Classique in Londres`},{name:`Séance libre - Zwift`,date:`2025-08-08`,duration:13,distance:6.26,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Duchy Estate in Yorkshire`},{name:`Séance libre - Zwift`,date:`2025-08-07`,duration:42,distance:17.2,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Mountain Mash in Watopia`},{name:`Zwift - Gran Fondo - Endurance Free Ride`,date:`2025-08-06`,duration:51,distance:16.3,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Lady Liberty in New York`},{name:`Zwift - Gran Fondo - Make a Break for it`,date:`2025-08-05`,duration:50,distance:22.7,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Castle to Castle in Makuri Islands`},{name:`Zwift - Gran Fondo - Long Tempo Intervals`,date:`2025-08-04`,duration:50,distance:22.9,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Suki's Playground in Makuri Islands`},{name:`Zwift - Gran Fondo - The Long Ride - Spiked Base`,date:`2025-08-01`,duration:95,distance:39,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Gentil 8 in France`},{name:`Zwift - Gran Fondo - Endurance Free Ride`,date:`2025-07-31`,duration:47,distance:19.9,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Hell of the North in France`},{name:`Zwift - Gran Fondo - Introductory Intervals`,date:`2025-07-30`,duration:55,distance:7.5,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Ven-Top in France`},{name:`Zwift - Gran Fondo - Welcome Workout`,date:`2025-07-29`,duration:50,distance:20.1,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`🗺️ Lutece Express in Paris`},{name:`Zwift - Gran Fondo - Test FTP`,date:`2025-07-28`,duration:30,distance:11.2,tags:[V.virtualCycling,V.test],programs:[`zwiftPlatineProgram`],description:`🗺️ Ocean Lava Cliffside Loop in Watopia

Lancement du Gran Fondo, le programme Zwift qui permet en 8 semaines de se préparer à des sorties longues (100-200km)
Test FTP initial réalisé.
Résultat : 196W`},{name:`Séance libre - Vélo virtuel`,date:`2025-07-28`,duration:25,distance:9.3,tags:[V.virtualCycling],programs:[`zwiftPlatineProgram`],description:`Lancement de la séance découverte de Zwift : Your First Workout`},{name:`Séance libre - Vélo virtuel`,date:`2025-07-26`,duration:24,distance:13.2,tags:[V.virtualCycling,V.first],programs:[`zwiftPlatineProgram`],description:`Découverte de Zwift avec une sortie libre sur Watopia`}],Xl=[{name:`Tous formats - Les dernières`,date:`2025-08-09`,duration:547,distance:57.22,tags:[V.geocaching,V.last],programs:[`geocachingRennesProgram`],description:`Dernier jour pour récupérer les caches restantes.
Au final, une bonne dizaine de caches m'auront échappées, pour certaines parce que je n'ai rien trouvé, pour d'autres parce qu'elles ont probablement disparues.
Sur la carte, ça fait un joli vide lorsque je cherche les caches dans le coin, il ne reste presque plus rien dans l'intra-rocade ! `},{name:`Tous formats - Nord de la ville`,date:`2025-07-13`,duration:376,distance:36.89,tags:[V.geocaching],programs:[`geocachingRennesProgram`],description:`Pas mal de caches à trouver sur la zone nord, à l'ouest du parc des Gayeulles.
Fin de la traque de nuit`},{name:`Tous formats - Sud de la ville`,date:`2025-07-12`,duration:582,distance:44.88,tags:[V.geocaching],programs:[`geocachingRennesProgram`],description:`Gros passage sur une zone mise de côté car moins garnie en caches.
Super sortie qui donne l'occasion de valider une mystery originale : Code de la route`},{name:`Tous formats - Mystery en masse`,date:`2025-07-11`,duration:198,distance:13.52,tags:[V.geocaching],programs:[`geocachingRennesProgram`],description:`Peu de caches découvertes, mais que des superbes mystery.
Dont la plus complexe de toutes : Minitel`},{name:`Tous formats`,date:`2025-07-10`,duration:63,distance:4.6,tags:[V.geocaching],programs:[`geocachingRennesProgram`],description:`Juste une mini-sortie pour jaunir 1 ou 2 caches à proximité`},{name:`Tous formats - Centre ville`,date:`2025-07-06`,duration:427,distance:37.65,tags:[V.geocaching],programs:[`geocachingRennesProgram`],description:`Petit nettoyage du coeur de la ville.
On jaunit quelques mystères, et également la seule virtual de la zone.`},{name:`Reprise + Multi + Mystery`,date:`2025-07-05`,duration:422,distance:38.87,tags:[V.geocaching],programs:[`geocachingRennesProgram`],description:`Reprise après quelques mois, les mystères sont résolues, mais il faut encore aller les chercher aux coordonnées résolues.
Maintenant que les tradis sont presque toutes découvertes, je balaie les caches restantes par zone géographique, tous formats confondus`},{name:`Traditionnelles`,date:`2025-03-27`,duration:121,distance:18.92,tags:[V.geocaching],programs:[`geocachingRennesProgram`],description:`Récupération des caches traditionnelles, situées au point précis de leur position sur la carte`},{name:`Traditionnelles`,date:`2025-03-22`,duration:371,distance:37.49,tags:[V.geocaching],programs:[`geocachingRennesProgram`],description:`Récupération des caches traditionnelles, situées au point précis de leur position sur la carte`},{name:`Traditionnelles`,date:`2025-03-21`,duration:187,distance:21.41,tags:[V.geocaching],programs:[`geocachingRennesProgram`],description:`Récupération des caches traditionnelles, situées au point précis de leur position sur la carte`},{name:`Traditionnelles`,date:`2025-03-19`,duration:181,distance:22.87,tags:[V.geocaching],programs:[`geocachingRennesProgram`],description:`Récupération des caches traditionnelles, situées au point précis de leur position sur la carte`},{name:`Traditionnelles`,date:`2025-03-18`,duration:169,distance:15.99,tags:[V.geocaching],programs:[`geocachingRennesProgram`],description:`Récupération des caches traditionnelles, situées au point précis de leur position sur la carte`},{name:`Traditionnelles`,date:`2025-03-17`,duration:161,distance:25.57,tags:[V.geocaching],programs:[`geocachingRennesProgram`],description:`Récupération des caches traditionnelles, situées au point précis de leur position sur la carte`},{name:`Traditionnelles`,date:`2025-03-13`,duration:165,distance:19.15,tags:[V.geocaching],programs:[`geocachingRennesProgram`],description:`Récupération des caches traditionnelles, situées au point précis de leur position sur la carte`},{name:`Traditionnelles`,date:`2025-03-12`,duration:150,distance:16.75,tags:[V.geocaching],programs:[`geocachingRennesProgram`],description:`Récupération des caches traditionnelles, situées au point précis de leur position sur la carte`},{name:`Traditionnelles`,date:`2025-03-11`,duration:135,distance:13.25,tags:[V.geocaching],programs:[`geocachingRennesProgram`],description:`Récupération des caches traditionnelles, situées au point précis de leur position sur la carte`},{name:`Traditionnelles`,date:`2025-03-10`,duration:150,distance:13.86,tags:[V.geocaching,V.first],programs:[`geocachingRennesProgram`],description:`Récupération des caches traditionnelles, situées au point précis de leur position sur la carte`}],Zl=[{name:`Backyard Ultra - Tortue sur vélo elliptique`,date:`2026-11-29`,duration:120,tags:[V.sport,V.other],programs:[`backyardUltraProgram`],description:`Il manque 1 séance de vélo, que je remplace par du vélo elliptique (le vélo est resté à Cesson).
Mais comme chaque fois, c'est un cauchemar d'utiliser cette machine, la synchro bras jambes est tout sauf naturelle, après 10 minutes je ruisselle.

Séance
2h @ 153-207W (en théorie de l'EF, mais sur vélo elliptique vu mon niveau de maitrise c'était loin d'en être)`},{name:`Triathlon - Vélo elliptique - Sortie libre`,date:`2026-08-22`,duration:105,tags:[V.sport,V.other],programs:[`triathlonIronmanProgram`],description:`Même conditions que la veille (pluie, vent), je relance une session de vélo elliptique tranquille`},{name:`Triathlon - Vélo elliptique - Sortie libre`,date:`2026-08-21`,duration:246,tags:[V.sport,V.other],programs:[`triathlonIronmanProgram`],description:`Le retour de la pluie !
Avec la pluie et le vent, je remplace la sortie vélo par du vélo elliptique (je n'ai pas pris le home trainer).
Résultat : c'est super dur ! Il m'a fallu presque une demi heure pour synchroniser les bras et les jambes, et après j'étais mort !`},{name:`Séance d'initiation Kinball`,date:`2026-07-01`,duration:93,tags:[V.sport,V.other],programs:[`triathlonIronmanProgram`],description:`La séance devait être 20 minutes de cardio, transformée en 1h30 de Kinball en initiation.
Sport peu connu mais vraiment très sympa à pratiquer, découvert grâce à certains collègues qui pratiquent.`}],Ql=[{name:`Lux`,date:`2025-01-01`,duration:287,tags:[V.first,V.reading],programs:[`readingNovelProgram`],description:`Lux
Auteur : Maxime CHATTAM
Temps de lecture : 4 h 47 min`},{name:`Lux + La morsure des roses`,date:`2025-01-02`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Lux
Auteur : Maxime CHATTAM
Temps de lecture : 4 h 10 min

La morsure des roses
Auteur : Christophe GUILLEMAIN
Temps de lecture : 37 min`},{name:`La morsure des roses + L'affaire Crystal Singer`,date:`2025-01-03`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`La morsure des roses
Auteur : Christophe GUILLEMAIN
Temps de lecture : 4 h 17 min

L'affaire Crystal Singer
Auteur : Ethan CHATAGNIER
Temps de lecture : 30 min`},{name:`L'affaire Crystal Singer`,date:`2025-01-04`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`L'affaire Crystal Singer
Auteur : Ethan CHATAGNIER
Temps de lecture : 4 h 47 min`},{name:`L'affaire Crystal Singer + Le grand Quand`,date:`2025-01-05`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`L'affaire Crystal Singer
Auteur : Ethan CHATAGNIER
Temps de lecture : 29 min

Le grand Quand
Auteur : Alan MOORE
Temps de lecture : 4h 18 min`},{name:`Le grand Quand + The great library of tomorrow - Le livre de la sagesse`,date:`2025-01-06`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Le grand Quand
Auteur : Alan MOORE
Temps de lecture : 4h 11 min

The great library of tomorrow - Le livre de la sagesse
Auteur : Rosalia AGUILAR SOLACE
Temps de lecture : 36 min`},{name:`The great library of tomorrow - Le livre de la sagesse`,date:`2025-01-07`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`The great library of tomorrow - Le livre de la sagesse
Auteur : Rosalia AGUILAR SOLACE
Temps de lecture : 4 h 47 min`},{name:`The great library of tomorrow - Le livre de la sagesse + Prime Time`,date:`2025-01-08`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`The great library of tomorrow - Le livre de la sagesse
Auteur : Rosalia AGUILAR SOLACE
Temps de lecture : 2 h 46 min

Prime Time
Auteur : Maxime CHATTAM
Temps de lecture : 2 h 01 min`},{name:`Prime Time`,date:`2025-01-09`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Prime Time
Auteur : Maxime CHATTAM
Temps de lecture : 4 h 47 min`},{name:`Prime Time + L'ange de la nuit - La voie des ombres`,date:`2025-01-10`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Prime Time
Auteur : Maxime CHATTAM
Temps de lecture : 3 h 03 min

L'ange de la nuit - La voie des ombres
Auteur : Brent WEEKS
Temps de lecture : 1 h 44 min`},{name:`L'ange de la nuit - La voie des ombres`,date:`2025-01-11`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`L'ange de la nuit - La voie des ombres
Auteur : Brent WEEKS
Temps de lecture : 4 h 47 min`},{name:`L'ange de la nuit - La voie des ombres`,date:`2025-01-12`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`L'ange de la nuit - La voie des ombres
Auteur : Brent WEEKS
Temps de lecture : 4 h 47 min`},{name:`L'ange de la nuit - La voie des ombres + Une ombre dans la braise`,date:`2025-01-13`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`L'ange de la nuit - La voie des ombres
Auteur : Brent WEEKS
Temps de lecture : 1 h 41 min

Une ombre dans la braise
Auteur : Jennifer L. ARMENTROUT
Temps de lecture : 3 h 06 min`},{name:`Une ombre dans la braise`,date:`2025-01-14`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Une ombre dans la braise
Auteur : Jennifer L. ARMENTROUT
Temps de lecture : 4 h 47 min`},{name:`Une ombre dans la braise`,date:`2025-01-15`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Une ombre dans la braise
Auteur : Jennifer L. ARMENTROUT
Temps de lecture : 4 h 47 min`},{name:`Une ombre dans la braise + Le ministère du futur`,date:`2025-01-16`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Une ombre dans la braise
Auteur : Jennifer L. ARMENTROUT
Temps de lecture : 2 h 42 min

Le ministère du futur
Auteur : Kim STANLEY ROBINSON
Temps de lecture : 2 h 05 min`},{name:`Le ministère du futur`,date:`2025-01-17`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Le ministère du futur
Auteur : Kim STANLEY ROBINSON
Temps de lecture : 2 h 05 min`},{name:`Le ministère du futur`,date:`2025-01-18`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Le ministère du futur
Auteur : Kim STANLEY ROBINSON
Temps de lecture : 2 h 05 min`},{name:`Le ministère du futur + Le Sorceleur - 1 Le dernier voeu`,date:`2025-01-19`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Le ministère du futur
Auteur : Kim STANLEY ROBINSON
Temps de lecture : 52 min

Le Sorceleur - 1 Le dernier voeu
Auteur : Andrzej SAPKOWSKI
Temps de lecture : 3 h 55 min`},{name:`Le Sorceleur - 1 Le dernier voeu + Le vieil homme et la guerre`,date:`2025-01-20`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Le Sorceleur - 1 Le dernier voeu
Auteur : Andrzej SAPKOWSKI
Temps de lecture : 3 h 14 min

Le vieil homme et la guerre
Auteur : John SCALZI
Temps de lecture : 1 h 33 min`},{name:`Le vieil homme et la guerre + Dune`,date:`2025-01-21`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Le vieil homme et la guerre
Auteur : John SCALZI
Temps de lecture : 4 h 39 min

Dune
Auteur : Frank HERBERT
Temps de lecture : 08 min`},{name:`Dune`,date:`2025-01-22`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Dune
Auteur : Frank HERBERT
Temps de lecture : 4 h 47 min`},{name:`Dune`,date:`2025-01-23`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Dune
Auteur : Frank HERBERT
Temps de lecture : 4 h 47 min`},{name:`Dune`,date:`2025-01-24`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Dune
Auteur : Frank HERBERT
Temps de lecture : 4 h 47 min`},{name:`Dune + L'assassin royal 1`,date:`2025-01-25`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Dune
Auteur : Frank HERBERT
Temps de lecture : 1 h 43 min

L'assassin royal 1
Auteur : Robin HOBB
Temps de lecture : 3 h 04 min`},{name:`L'assassin royal 1`,date:`2025-01-26`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`L'assassin royal 1
Auteur : Robin HOBB
Temps de lecture : 4 h 47 min`},{name:`L'assassin royal 1`,date:`2025-01-27`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`L'assassin royal 1
Auteur : Robin HOBB
Temps de lecture : 4 h 47 min`},{name:`L'assassin royal 1 + Abzalon`,date:`2025-01-28`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`L'assassin royal 1
Auteur : Robin HOBB
Temps de lecture : 15 min

Abzalon
Auteur : Pierre BORDAGE
Temps de lecture : 4 h 32 min`},{name:`Abzalon`,date:`2025-01-29`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Abzalon
Auteur : Pierre BORDAGE
Temps de lecture : 4 h 47 min`},{name:`Abzalon + Point zéro`,date:`2025-01-30`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Abzalon
Auteur : Pierre BORDAGE
Temps de lecture : 1 h 17 min

Point zéro
Auteur : Antoine TRACQUI
Temps de lecture : 3 h 30 min`},{name:`Point zéro`,date:`2025-01-31`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Point zéro
Auteur : Antoine TRACQUI
Temps de lecture : 4 h 47 min`},{name:`Point zéro`,date:`2025-02-01`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Point zéro
Auteur : Antoine TRACQUI
Temps de lecture : 4 h 47 min`},{name:`Point zéro`,date:`2025-02-02`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Point zéro
Auteur : Antoine TRACQUI
Temps de lecture : 4 h 47 min`},{name:`Point zéro + Fondation, Le cycle de Fondation 1`,date:`2025-02-03`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Point zéro
Auteur : Antoine TRACQUI
Temps de lecture : 2 h 24 min

Fondation, Le cycle de Fondation 1
Auteur : Isaac ASIMOV
Temps de lecture : 2 h 23 min`},{name:`Fondation, Le cycle de Fondation 1 + Babel`,date:`2025-02-04`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Fondation, Le cycle de Fondation 1
Auteur : Isaac ASIMOV
Temps de lecture : 3 h 46 min

Babel
Auteur : Rebecca F. KUANG
Temps de lecture : 1 h 01 min`},{name:`Babel`,date:`2025-02-05`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Babel
Auteur : Rebecca F. KUANG
Temps de lecture : 4 h 47 min`},{name:`Babel`,date:`2025-02-06`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Babel
Auteur : Rebecca F. KUANG
Temps de lecture : 4 h 47 min`},{name:`Babel`,date:`2025-02-07`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Babel
Auteur : Rebecca F. KUANG
Temps de lecture : 4 h 47 min`},{name:`Babel + L'oeuvre du serpent`,date:`2025-02-08`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Babel
Auteur : Rebecca F. KUANG
Temps de lecture : 54 min

L'oeuvre du serpent
Auteur : Norman JANGOT
Temps de lecture : 3 h 53 min`},{name:`L'oeuvre du serpent`,date:`2025-02-09`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`L'oeuvre du serpent
Auteur : Norman JANGOT
Temps de lecture : 4 h 47 min`},{name:`L'oeuvre du serpent + Silo`,date:`2025-02-10`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`L'oeuvre du serpent
Auteur : Norman JANGOT
Temps de lecture : 1 h 05 min

Silo
Auteur : Hugh HOWEY
Temps de lecture : 3 h 42 min`},{name:`Silo`,date:`2025-02-11`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Silo
Auteur : Hugh HOWEY
Temps de lecture : 4 h 47 min`},{name:`Silo`,date:`2025-02-12`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Silo
Auteur : Hugh HOWEY
Temps de lecture : 4 h 47 min`},{name:`Silo + Les furtifs`,date:`2025-02-13`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Silo
Auteur : Hugh HOWEY
Temps de lecture : 39 min

Les furtifs
Auteur : Alain DAMASIO
Temps de lecture : 4 h 08 min`},{name:`Les furtifs`,date:`2025-02-14`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Les furtifs
Auteur : Alain DAMASIO
Temps de lecture : 4 h 47 min`},{name:`Les furtifs`,date:`2025-02-15`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Les furtifs
Auteur : Alain DAMASIO
Temps de lecture : 4 h 47 min`},{name:`Les furtifs`,date:`2025-02-16`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Les furtifs
Auteur : Alain DAMASIO
Temps de lecture : 4 h 47 min`},{name:`Les furtifs + Les dix mille portes de January`,date:`2025-02-17`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Les furtifs
Auteur : Alain DAMASIO
Temps de lecture : 4 h 13 min

Les dix mille portes de January
Auteur : Alix E. HARROW
Temps de lecture : 34 min`},{name:`Les dix mille portes de January`,date:`2025-02-18`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Les dix mille portes de January
Auteur : Alix E. HARROW
Temps de lecture : 4 h 47 min`},{name:`Les dix mille portes de January`,date:`2025-02-19`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Les dix mille portes de January
Auteur : Alix E. HARROW
Temps de lecture : 4 h 47 min`},{name:`Les dix mille portes de January + Alcatraz contre les infâmes bibliothécaires`,date:`2025-02-20`,duration:287,tags:[V.reading],programs:[`readingNovelProgram`],description:`Les dix mille portes de January
Auteur : Alix E. HARROW
Temps de lecture : 03 min

Alcatraz contre les infâmes bibliothécaires
Auteur : Brandon SANDERSON
Temps de lecture : 4 h 44 min`},{name:`Alcatraz contre les infâmes bibliothécaires + Les meurtres de Molly Southbourne`,date:`2025-02-21`,duration:291,tags:[V.reading,V.last],programs:[`readingNovelProgram`],description:`Alcatraz contre les infâmes bibliothécaires
Auteur : Brandon SANDERSON
Temps de lecture : 3 h 23 min

Les meurtres de Molly Southbourne
Auteur : Tade THOMPSON
Temps de lecture : 1 h 28 min`}],$l=[{name:`Backyard Ultra - Corrida de Perros Guirec`,date:`2026-12-12`,duration:38,distance:9.74,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Course plaisir et pour tenter un PR sur 10km (aucune idée de ce que c'est d'ailleurs, le dernier 10km c'était la Tro Enez Veur et sûrement pas la meilleure perf)
Jusqu'à quelques minutes avant le départ c'était la tristesse du désespoir la météo, entre pluie et vent, et tout s'est arrêté pour la course !
Première fois sur une nocturne, super expérience, à refaire !
Et merci au bro Pierre Adam d'avoir fait le lièvre pour le sub 40 !

Temps : 38:23
Distance à la montre : 9.7km
Classement : 89/835
Classement catégorie (SEM) : 35/??? (non précisé)`},{name:`Backyard Ultra - Retour des sorties EF avec des gens !`,date:`2026-12-09`,duration:67,distance:11.46,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Après presque 1 mois de sorties solo le mercredi, enfin le retour des sortie avec une partie de la dream team (l'autre partie est toujours en voie de guérison).

Séance
1h @ 05:10-05:30 min/km`},{name:`Backyard Ultra - Courte sortie d'affûtage`,date:`2026-12-07`,duration:37,distance:7.2,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Petite séance d'affûtage pour la Corrida de Perros Guirec ce samedi.

Échauffement
20 min @ 05:10-05:30 min/km

Répéter 2 fois
1 min 40 @ 4:05 min/km
1 min 30 récup allure libre

Retour au calme
5 min @05:10-05:30 min/km`},{name:`Backyard Ultra - La boucle de Rennes Nord`,date:`2026-12-05`,duration:151,distance:28.75,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Sortie longue de la semaine.
J'étais parti pour le tour classique (golf, étangs, Thorigné) et puis après réflexion, pourquoi pas faire le tour de la partie Nord de Rennes en longeant la Vilaine ? En 2h30 il y a le temps de se balader !

Séance
2h30 @ 05:10-05:30 min/km`},{name:`Backyard Ultra - Séance rituelle seul (encore)`,date:`2026-12-03`,duration:70,distance:13.43,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Bon cette fois je peux pas leur en vouloir, c'est moi qui n'était pas là hier pour la sortie habituelle, je rattrape ça tranquillement ce midi

Séance
1h10 @ 05:10-05:30 min/km`},{name:`Backyard Ultra - Seuil digestif de nuit`,date:`2026-12-02`,duration:93,distance:18.77,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Première séance complètement de nuit à la frontale.
Le midi c'était le repas de Noël avec l'équipe, donc séance digestive pour rattraper et transpirer le gras du midi !

Échauffement
30 min @ 05:10-05:30 min/km

Répéter 4 fois
6 min @ 4:15 min/km
4 min récup allure libre

Récupération
4 min récup allure libre

Répéter 4 fois
1 min @ 3:21 min/km
1 min récup allure libre

Retour au calme
10 min @05:10-05:30 min/km`},{name:`Backyard Ultra - J'aime le golf`,date:`2026-11-30`,duration:60,distance:12.54,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`C'est faux, dans ma tête Golf = Vieux & Riche, mais le tour du terrain reste cool quand même, alors on double la mise, 2 tours parce que pourquoi pas.
Et un jour je ferais 9 tours, un par trou !

Séance
1h @ 04:40-05:00 min/km`},{name:`Backyard Ultra - Pile poil 2 tours`,date:`2026-11-28`,duration:62,distance:12.84,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`En endurance active 2 tours ça passe tout juste (bon ok il manque un tour autour de Saint-Sauveur).
Sortie juste entre 2 averses, coup de bol !

Séance
1h @ 04:40-05:00 min/km`},{name:`Backyard Ultra - La pluie ça mouille !`,date:`2026-11-27`,duration:141,distance:25.86,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`La totalité de la séance sous la pluie...
Même avec le kway c'est pas la joie. Les chemins sont trempés et glissants, et arrivé vers midi grosse fringale et je n'avais rien sur moi, dur dur de finir !

Séance
2h20 @ 05:10-05:30 min/km`},{name:`Backyard Ultra - Fractionné audacieux sur terrain technique`,date:`2026-11-26`,duration:55,distance:11.21,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Sans la pluie, le terrain est déjà technique (racines, rochers, zigzags), mais avec le terrain trempé, ça devient compliqué de rester dans les temps, entre les flaques et les passages glissants !

Échauffement
20 min @ 05:10-05:30 min/km

Répéter 5 fois
4 min @ 4:05 min/km
2 min récup allure libre

Retour au calme
5 min @ 05:10-05:30 min/km`},{name:`Backyard Ultra - Sortie rituelle en EF`,date:`2026-11-23`,duration:62,distance:11.85,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Sortie tranquille en EF sur le circuit habituel, entre les golfeurs motivés par le temps clément de la journée.

Séance
1h @ 05:10-05:30 min/km`},{name:`Backyard Ultra - Sortie longue sans douleurs !`,date:`2026-11-21`,duration:123,distance:22.88,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Enfin une sortie sans douleurs suspectes dans les jambes, seulement les muscles qui tirent un peu avec la fatigue.

Séance
2h @ 05:10-05:30 min/km`},{name:`Backyard Ultra - Course seul, triste, abandonné`,date:`2026-11-18`,duration:60,distance:11.19,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Sortie rituelle avec la dream t... ah non les 2 m'ont lâché. Douleur suspecte pour l'un, maladie pour l'autre.
Je m'en vais donc seul, mais les chemins ne sont pas les mêmes, l'herbe semble terne, l'air est lourd, les oiseaux ne chantent pas...

Séance
1h @ 05:10-05:30 min/km`},{name:`Backyard Ultra - Entre les gouttes`,date:`2026-11-17`,duration:78,distance:15.89,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Sortie le midi pile entre la pluie du matin et celle de l'après-midi.

Échauffement
25 min @ 05:10-05:30 min/km

Répéter 4 fois
6 min @ 4:15 min/km
3 min récup allure libre

Récupération
3 min récup allure libre

Répéter 4 fois
30 sec @ 3:21 min/km
30 sec récup allure libre

Retour au calme
10 min @05:10-05:30 min/km`},{name:`Backyard Ultra - Ce genre de coureur m'énerve !`,date:`2026-11-16`,duration:66,distance:13.58,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Parmi les coureurs il y a tout un tas d'abrutis, mais il y a un profil que je méprise profondément, c'est ceux qui courent et parlent fort pendant qu'ils sont en réunion de travail.
Si tu peux pas décrocher 1h pour aller faire ton sport pose toi des questions sur ta vie (l'un des principaux regret dans la vie des gens est d'avoir privilégié le travail au détriment du temps personnel ou de celui passé avec les proches).
Et parler fort pour montrer aux gens que tu croises que tu travailles et que tu fais ton sport c'est un peu pathétique aussi.

Séance
1h @ 04:40-05:00 min/km

Répéter 6 fois
15 sec accélérations au max
45 sec récup allure libre`},{name:`Backyard Ultra - La séance de trop & changement de plan`,date:`2026-11-15`,duration:63,distance:11.66,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Grosse douleur qui commence à m'inquiéter. La douleur dans le tibia est toujours là, et sur l'autre jambe c'est l'avant de la cheville qui commence à tirer. C'est tellement gênant que je dois modifier ma foulée pour pouvoir continuer, ce qui n'est pas une très bonne idée.
Pour éviter les blessures, je vais adapter le programme le temps que ça passe :
- 6 à 4 séances de course à pied hebdomadaire
- 2 à 3 séances de vélo pour compenser
Je perd une séance, mais ça sera mieux pour la récup.

Séance
1h @ 05:10-05:30 min/km`},{name:`Backyard Ultra - Séance EF plus longue que prévu`,date:`2026-11-13`,duration:89,distance:16.16,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`J'avais envie de changer du tour de l'île, je suis parti vadrouiller du côté de Trébeurden, mais la sortie d'une heure s'est transformée en sortie d'1h30.
Au départ, grosse difficulté avec toujours une douleur dans le tibia, qui passera après 45 minutes.

Séance
1h30 @ 05:15-05:35 min/km`},{name:`Backyard Ultra - Coureur motivé cherche côtes à l'Île Grande`,date:`2026-11-12`,duration:52,distance:9.51,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Le problème d'une île avec un point culminant impraticable pour la course à pied, c'est qu'il faut trouver des côtes ailleurs. Pour des 20 sec, la rue qui y mène suffira tout juste.

Échauffement
35 min @ 05:15-05:35 min/km

Répéter 8 fois
20 sec en montée
1 min récup en descente

Retour au calme
5 min @05:15-05:35 min/km`},{name:`Backyard Ultra - EF matinale`,date:`2026-11-11`,duration:60,distance:10.98,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Séance
1hr @ 05:15-05:35 min/km`},{name:`Backyard Ultra - Fractionné court mais douloureux`,date:`2026-11-10`,duration:48,distance:9.5,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`La douleur au tibia revient, les jambes tirent mais c'est pas musculaire. Ça passera après l'échauffement et les premières accélérations.

Échauffement
30 min @ 05:15-05:35 min/km

Répéter 10 fois
40 sec @03:22 min/km
40 sec récup allure libre

Retour au calme
5 min @05:15-05:35 min/km`},{name:`Backyard Ultra - EF tranquille avant la nuit`,date:`2026-11-09`,duration:67,distance:12.58,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`C'est le retour des séances de nuit. Les accélérations à la fin avec la nuit qui tombe c'était compliqué...

Séance
1hr @ 05:15-05:35 min/km

Répéter 6 fois
15 sec accélérations au max
45 sec récup allure libre`},{name:`Backyard Ultra - Endurance active douloureuse`,date:`2026-11-06`,duration:60,distance:12.4,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Le rythme de la reprise est un peu violent, la séance passe sans difficulté niveau endurance mais un début de douleur dans le tibia droit, à surveiller
Je calme le rythme et je m'arrête là pour la semaine

Séance
1h @04:40-05:00 min/km`},{name:`Backyard Ultra - Le retour du travail de côtes`,date:`2026-11-05`,duration:61,distance:11.54,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`J'avais oublié le travail de côtes avec Runmotion...
Comme je n'ai aucune idée du D+ qu'il y aura sur la Backyard le jour J (le tracé n'est pas encore dispo, c'est une première édition), j'ai préféré faire du D+ qui ne servira pas que de ne pas en faire et de le regretter

Échauffement
40 min @ 05:15-05:35 min/km

Répéter 8 fois
20 sec en montée au max
1 min récup allure libre en descente

Retour au calme
10 min @05:15-05:35 min/km`},{name:`Backyard Ultra - Circuit rituel en EF`,date:`2026-11-04`,duration:67,distance:11.61,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Circuit habituel en trinôme avec la particularité d'avoir les premières températures qui piquent vraiment, vivement l'été (non) !

Séance
1h @ 05:15-05:35 min/km`},{name:`Backyard Ultra - Reprise à la dure`,date:`2026-11-03`,duration:62,distance:12.94,tags:[V.sport,V.running],programs:[`backyardUltraProgram`],description:`Première séance de fractionné, ça pique, ce genre de séance ça faisait plaisir de ne plus en avoir pendant quelques semaines 🥵

Échauffement
20 min @ 05:10-05:30 min/km

Répéter 4 fois
6 min @04:15 min/km
3 min récup allure libre

Retour au calme
5 min @05:10-05:30 min/km`},{name:`Backyard Ultra - Le début de la fin`,date:`2026-11-02`,duration:60,distance:12.23,tags:[V.sport,V.running,V.first],programs:[`backyardUltraProgram`],description:`1ère séance du nouveau défi à venir : finir une Backyard Ultra... ou pas, mais parvenir à passer les 100km cumulés ça serait déjà super !

Au programme chaque semaine :
- 6 séances de course à pied
- 2 séances de vélo
- 1 séance de renforcement musculaire
En se laissant 2 semaines pour démarrer tranquillement

Séance du jour :
Endurance active
60 min @ 04:40-05:00 min/km`},{name:`Triathlon - Course à pied - Test VMA`,date:`2026-10-31`,duration:38,distance:7.4,tags:[V.sport,V.running,V.test],programs:[`triathlonIronmanProgram`,`backyardUltraProgram`],description:`Dernière séance du programme triathlon, le test VMA classique, le demi-cooper (6 minutes au max), que j'ai poursuivi jusqu'au 2000m pour pouvoir également comparer au test 200m précédent
Test VMA du 28/09/25 : 15.5 (1550m)
Test 2000m du 07/03/26 : 7'13"

Test VMA actuel : 17.8 (1780m)
Test 2000m : 6'57"

La course à pied c'est ma base historique, mais c'est cool de voir qu'on peut toujours progresser !`},{name:`Sortie libre - Course à pied`,date:`2026-10-28`,duration:72,distance:12.28,tags:[V.sport,V.running],programs:[],description:`Nouvelle course plaisir pour récupérer du triathlon, en galère en équipe dans la cote de granit gris de Thorigné`},{name:`Sortie libre - Course à pied à la cool`,date:`2026-10-23`,duration:72,distance:12.26,tags:[V.sport,V.running],programs:[],description:`Nouvelle sortie tranquille pour relancer tranquillement les jambes, toujours avec l'équipe !`},{name:`Sortie libre - Reprise course à pied`,date:`2026-10-21`,duration:77,distance:12.63,tags:[V.sport,V.running],programs:[],description:`Reprise de la course à pied sur le circuit rituel avec les 2 coéquipiers habituels.
Les jambes suivent mais restent encore bien lourdes`},{name:`Triathlon - BAYMAN - Course à pied`,date:`2026-10-10`,duration:233,distance:41.29,tags:[V.sport,V.running,V.competition,V.last],programs:[`triathlonIronmanProgram`],description:`Dernière étape, le marathon !
Après la joie de quitter le vélo, la première des 4 boucles est passée toute seule, avec une montée jusqu'à l'abbaye sans marcher (c'était pas beaucoup mieux mais mentalement j'étais frais)
Les 3 autres boucles ont été faites à peu près à la même allure.
Vers les 25km, petit coup de barre avec une perte de rythme temporaire pendant quelques minutes, et puis c'était reparti !
Dur mentalement de devoir passer 3 fois devant l'arrivée sans pouvoir la franchir !
Et quel bonheur après l'avoir enfin franchie, cette ligne finale visée depuis plus d'un an !

Merci aux supporters pour les encouragements et les belles affiches, c'est un boost plus que bienvenu sur toute la course ❤️

Temps natation : 01:09:44
T1 : 05:06
Vélo : 06:02:37
T2 : 06:21
Course à pied : 03:55:43
Temps final : 11h19:31

Classement : 74/330
Classement par genre (H) : 71/298
Classement par catégorie (30-34H) : 16/44`},{name:`Triathlon - Course à pied - Run 20min`,date:`2026-10-07`,duration:21,distance:4.84,tags:[V.sport,V.running,V.last],programs:[`triathlonIronmanProgram`],description:`Et c'est terminé, dernière séance de course à pied et dernière séance du programme.
Prochaine étape : le Bayman !

La course à pied aura vraiment été la valeur sûre tout au long du défi : du plaisir à toutes les séances ou presque.
Pour les inconvénients, rien de mon côté, mais la météo peut jouer pas mal sur la motivation de certains

Active
20 min @ 04:26-04:52 min/km
20mn allure 70.3`},{name:`Triathlon - Course à pied - 4x2mn/2mn`,date:`2026-10-07`,duration:41,distance:7.21,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Séance fractionnée avec les deux habitués, car cette semaine pas de circuit rituel.
Evidemment qu'est ce qui se passe quand on met trois guignols ensemble sur un fractionné ? Le dernier fractionné ça part en sprint !

Warm up
16 min @ 05:21-06:01 min/km

Répéter 4 fois
Allure Iron
2 min @ 04:49-05:21 min/km
Easy
2 min @ 05:21-06:01 min/km

Cool Down
8 min @ 05:21-06:01 min/km`},{name:`Triathlon - Course à pied - 7km allure course jute après le vélo puis 5 à 7km souple`,date:`2026-10-01`,duration:71,distance:14.08,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Active
7.00 km @ 04:49-05:21 min/km

Recovery
7.00 km @ 05:21-06:01 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-09-30`,duration:38,distance:7.11,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Circuit toujours à 3 mais plus court que prévu, formation professionnelle qui ne laisse qu'une heure pour courir et manger.
Pour compenser, on augmente le rythme`},{name:`Triathlon - Course à pied - avec 10km allure Iron juste après le vélo`,date:`2026-09-27`,duration:79,distance:15.45,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Séance reportée de la veille.
Fin de semaine et pas de natation, le covid a bien frappé, je ne veux pas aller contaminer les gens à la piscine et je me sens fatigué, tant pis on annule

Active
10.0 km @ 04:49-05:21 min/km

Recovery
5.00 km @ 05:08-05:55 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-09-23`,duration:73,distance:11.42,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Circuit rituel à 3 encore une fois !
Rythme difficile, début de covid qui pointe le bout de son nez 🥵

Active
15.0 km @ 05:00-05:35 min/km`},{name:`Triathlon - Course à pied - 5km allure iron`,date:`2026-09-21`,duration:22,distance:5.18,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`C'est précisé allure Iron mais ça n'est pas DU TOUT l'allure Iron !

Active
5.00 km @ 04:20-04:35 min/km`},{name:`Triathlon - Course à pied - 5x2000m allure 10km`,date:`2026-09-18`,duration:98,distance:20.1,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Grosse séance qui tabasse bien, à 4 min du km ça commence à piquer le lendemain des 4h30 de vélo !

Warm up
2.50 km @ 05:30-06:25 min/km

Répéter 5 fois
Hard
2.00 km @ 03:51-04:11 min/km
Easy
1.00 km @ 05:30-06:25 min/km

Cool Down
1.50 km @ 05:30-06:25 min/km`},{name:`Triathlon - Course à pied - 8km avec 6 km allure Full`,date:`2026-09-17`,duration:41,distance:8.31,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`On enchaine dans la foulée du vélo pour 8 petits kilomètres qui passeront bien

Active
6.00 km @ 04:49-05:21 min/km

Cool Down
2.00 km @ 05:21-06:01 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-09-16`,duration:65,distance:10.31,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Circuit rituel avec la dream team, le classique Augustin habitué des séances rituelles, et l'inattendu Lilian qui permet de faire le trio gagnant !
Circuit plus court qu'à l'accoutumée mais grosse compétition dimanche de prévue qui va compenser

Active
18.0 km @ 05:00-05:35 min/km`},{name:`Triathlon - Course à pied - 3x3000m allure 70.3`,date:`2026-09-10`,duration:79,distance:15.19,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
2.00 km @ 05:30-06:25 min/km

Répéter 3 fois
Hard
3.00 km @ 04:49-05:21 min/km
Easy
1.00 km @ 05:30-06:25 min/km

Cool Down
1.00 km @ 05:30-06:25 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-09-09`,duration:81,distance:13.79,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Course à pied à la cool avec Augustin pour cette semaine récup tranquille.

Active
18.0 km @ 05:00-05:35 min/km`},{name:`Triathlon - Course à pied - Objectif 28km *** super important`,date:`2026-09-06`,duration:140,distance:25.91,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Séance difficile, 30°C dehors après 5h sur le vélo, un départ à midi sans autre nourriture que les gels et des compotes...
Globalement ça s'est bien passé jusqu'au moment où j'ai ralenti en pensant qu'un noeud s'était fait sur le camelback, mais il était juste vide.
Après ça, c'était abominable, je n'avais plus d'eau et j'étais à 21km sur les 28. J'ai donc raccourci la séance et je suis rentré au plus vite pour ne pas crever de soif (j'avais des vertiges en arrivant)
Au final 26km sur les 28, pas trop loin du compte

Active
2:45:00 @ 04:49-05:21 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-09-04`,duration:87,distance:16.76,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Course habituelle avec Augustin Lvndr sur une bonne partie du circuit à mon allure, et une séparation avant le deuxième tour du golf.
J'ai tout donné pour le rattraper ensuite mais ça n'a pas suffit, il est bien trop rapide pour moi !

Active
18.0 km @ 05:00-05:35 min/km`},{name:`Triathlon - Course à pied - 10km avec 6 km allure 70.3`,date:`2026-09-02`,duration:52,distance:10.9,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
2.00 km @ 05:30-06:25 min/km

Active
6.00 km @ 04:29-04:49 min/km

Cool Down
2.00 km @ 05:30-06:25 min/km`},{name:`Triathlon - Course à pied - enchainement juste après le vélo`,date:`2026-08-30`,duration:60,distance:12.93,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Le vélo s'est très bien passé, j'étais en super forme pour faire le footing !
Mais ça faisait un moment que je n'avais pas couru le long de la Vilaine, et à 11h30 c'était le bordel, il y avait toute la population de Rennes à courir là !

Active
1 hr @ 04:35-05:04 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-08-28`,duration:70,distance:11.51,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Circuit habituel en compagnie de Augustin mais avec les discussions passionnantes on ne s'est pas rendu compte qu'on se trainait.
Proposition pour la prochaine sortie : aucune parole prononcée (râles d'agonie autorisés).

Rituel de chaque semaine même parcours d'environ 15 à 18km à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.`},{name:`Triathlon - Course à pied - 6x1000m allure 5km`,date:`2026-08-26`,duration:85,distance:17,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
3.00 km @ 05:30-06:25 min/km

Répéter 6 fois
Hard
1.00 km @ 03:42-04:01 min/km
Easy
1.00 km @ 05:30-06:13 min/km

Cool Down
2.00 km @ 05:40-06:25 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-08-21`,duration:93,distance:18.54,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Le circuit rituel n'est pas respecté, mais avec les touristes qui font le tour c'est le bordel.
Je vais me balader du côté de Saint Uzec pour être tranquille.

Active
18.0 km @ 05:00-05:35 min/km`},{name:`Triathlon - Course à pied - Long et Souple`,date:`2026-08-18`,duration:121,distance:24.16,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
20 min @ 04:42-05:25 min/km

Active
1:20:00 @ 04:22-05:04 min/km

Cool Down
20 min @ 05:04-05:55 min/km`},{name:`Triathlon - Course à pied - juste apres le vélo 10 min allure course`,date:`2026-08-16`,duration:9,distance:2,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Et juste après le vélo c'est parti pour 10 petites minutes à allure course en théorie, en pratique un peu plus vite pour suivre la famille en vélo qui se rend à la plage.
Et ça enchaine sur quelques longueurs en natation et un retour en courant également, mais pas d'enregistrement pour ça.

Active
2.00 km @ 04:45-05:25 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-08-13`,duration:85,distance:10.78,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Horrible idée cette course le midi avec Augustin, c'est la canicule (encore) et il fait 35°C.
Après 8 bornes à lutter, on finit par marcher pour ne pas finir en PLS au bord de la route.

Rituel de chaque semaine même parcours d'environ 15 à 18 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
16.0 km @ 05:00-05:35 min/km`},{name:`Triathlon - Course à pied - 4x1000m allure course`,date:`2026-08-11`,duration:49,distance:9.1,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
1.00 km @ 05:30-06:25 min/km

Répéter 4 fois
Hard
1.00 km @ 04:49-05:21 min/km
Easy
1.00 km @ 05:40-06:25 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-08-07`,duration:97,distance:15.48,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Enfin un vrai circuit long avec Augustin, qui s'est très bien passé grâce au débat qui fait se focus sur autre chose que la course (1 homme VS 100 enfants, combat à mort à mains nues, qui gagne ? N'hésitez pas à proposer votre version en commentaire ^^)

Rituel de chaque semaine même parcours d'environ 15 à 18KM à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
16.0 km @ 05:00-05:35 min/km`},{name:`Triathlon - Course à pied - 3x3000m`,date:`2026-08-05`,duration:96,distance:20.16,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Très difficile ces 3000m à ce rythme !

Warm up
3.00 km @ 05:04-05:55 min/km

Répéter 3 fois
Hard
3.00 km @ 03:38-04:06 min/km
Easy
1.00 km @ 05:08-05:55 min/km

Cool Down
5.00 km @ 05:08-06:25 min/km`},{name:`Triathlon - Course à pied - 4x1500 à 4 allures`,date:`2026-08-02`,duration:44,distance:9.01,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
3.00 km @ 04:56-05:30 min/km

Hard
1.50 km @ 04:22-04:56 min/km
Harder
1.50 km @ 03:19-03:38 min/km
Easy
1.50 km @ 04:56-05:40 min/km

Cool Down
1.50 km @ 05:30-06:25 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-07-31`,duration:74,distance:12,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Petit changement de circuit pour aller faire découvrir Thorigné à Augustin, et sa superbe côte grise qu'il a adorée (un nouveau passage la semaine prochaine par là peut être ^^)

Rituel de chaque semaine même parcours d'environ 15 à 18 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
16.0 km @ 05:00-05:35 min/km`},{name:`Triathlon - Course à pied - 2x8x1min VMA`,date:`2026-07-30`,duration:80,distance:15.93,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`La première série est difficile, la seconde la machine est lancée et ça se passe mieux !

Warm up
20 min @ 05:04-05:50 min/km
souple focus sur être le plus économe possible

Répéter 8 fois
VMA
1 min @ 03:19-03:34 min/km
Easy
30 sec @ 06:01-07:08 min/km

Recovery
16 min @ 05:30-06:25 min/km

Répéter 8 fois
VMA
1 min @ 03:19-03:34 min/km
Easy
30 sec @ 06:01-07:08 min/km

Cool Down
20 min @ 06:01-07:08 min/km
souple focus sur être le plus économe possible`},{name:`Triathlon - Course à pied - 20km de la Côte de granit rose`,date:`2026-07-26`,duration:90,distance:19.8,tags:[V.sport,V.running,V.competition],programs:[`triathlonIronmanProgram`],description:`Compétition de course à pied dans le coin, les 20km de la Côte de granit rose.
Objectifs : faire la course avec Arthur et finir en sub 1h30'
Les 2 objectifs sont accomplis, on finit exactement en même temps et juste sous la barre des 1h30'

Classement :
- Général : 361/2394
- Genre : 342/1507
- Catégorie (SH) : 152/563

Temps :
- Réel : 01:29:47
- Officiel : 01:32:33

Allure moyenne : 4:29 min/km (13.37km/h)`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-07-21`,duration:69,distance:11.51,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Circuit rituel classique avec Augustin. Pas de contraintes particulières ce jour là, mais le circuit est plus court que prévu, la fatigue du test de la veille tabasse les cuisses, et dimanche c'est jour de compet faut s'économiser un peu (les km manquants seront rattrapés le jour de la course.

Active
16.0 km @ 05:00-05:35 min/km`},{name:`Triathlon - Course à pied - Piste avec test 2000m + 8x200 la seance importante!!!`,date:`2026-07-20`,duration:59,distance:11.31,tags:[V.sport,V.running,V.test],programs:[`triathlonIronmanProgram`],description:`Test 2000m pour voir l'évolution. Le dernier date du 7 mars.
7 mars : 7'13"
Aujourd'hui : 6'55"
Très content du résultat et de voir que ça progresse !

Warm up
3.00 km @ 05:17-06:11 min/km

Test de 2000m
2.00 km @ 03:14-03:24 min/km

Recovery
0.80 km @ 05:39-06:11 min/km

Répéter 8 fois
vitesse du test
0.20 km @ 03:24-03:35 min/km
marché
0.10 km @ 05:39-06:48 min/km

Cool Down
3.00 km @ 05:17-06:11 min/km`},{name:`Triathlon - Course à pied - 2x6x45sec, R:3min15sec`,date:`2026-07-18`,duration:75,distance:14.85,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Le dernier passage sur ce circuit date un peu, j'avais peur de subir la chaleur mais c'est couvert sur une grosse partie et le rythme est tranquille

Warm up
10 min @ 05:44-06:42 min/km

Répéter 6 fois
Hard
45 sec @ 03:47-04:16 min/km
Easy
3:15 @ 05:39-06:48 min/km

Recovery
7 min @ 05:39-06:48 min/km

Répéter 6 fois
Hard
45 sec @ 03:47-04:16 min/km
Easy
3:15 @ 05:39-06:48 min/km

Cool Down
10 min @ 05:44-06:42 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-07-17`,duration:82,distance:15.87,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Première run avec les nouvelles chaussures de course, j'ai profité des soldes pour en changer.
Comme je ne l'ai jamais fait, je vais renseigner les chaussures utilisées pour le reste de la prépa pour avoir une idée du volume que ça fait (j'ai une seule paire de route que je garderais jusqu'à la fin de la prépa sauf problème)

Rituel de chaque semaine même parcours d'environ 14 à 17 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
15.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - Run enchainement 10km avec 5x1000m allure Iron`,date:`2026-07-12`,duration:51,distance:8.33,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`J'ai raccourci la séance, j'étais au bout du bout du bout de ma vie 🥵
Trop chaud, trop soif, trop fatigué, j'ai fait 3 accélérations et puis je suis rentré, la gourde était déjà vide et je voyais des étoiles 🥵

Warm up
1.50 km @ 06:11-06:42 min/km

Répéter 5 fois
Hard
1.00 km @ 05:09-05:26 min/km
Easy
1.00 km @ 06:11-06:42 min/km

Cool Down
1.50 km @ 06:11-06:42 min/km`},{name:`Triathlon - Course à pied - 8x2min+8x1min`,date:`2026-07-10`,duration:89,distance:16.58,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
15 min @ 05:44-06:42 min/km

Répéter 8 fois
Hard
2 min @ 04:16-04:40 min/km
Easy
2 min @ 05:39-06:48 min/km

Recovery
4 min @ 05:39-06:48 min/km

Répéter 8 fois
Hard
1 min @ 04:01-04:22 min/km
Easy
2 min @ 05:39-06:48 min/km

Cool Down
15 min @ 05:44-06:42 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-07-08`,duration:75,distance:10.96,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Footing tranquille après petite soirée hier soir, avec Augustin en souffrance tout le long, donc on raccourcit le parcours (dur dur l'alcool 😂)

Rituel de chaque semaine même parcours d'environ 14 à 17 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
14.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - Run enchainementà 60% avec 3x6min à 75% (RA) 3min`,date:`2026-07-05`,duration:57,distance:9.88,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Super difficile après 4h10 de vélo de partir pour courir à midi en pleine chaleur !
J'étais au bout de ma vie à la fin de la séance !

Warm up
18 min @ 06:11-07:18 min/km

Répéter 3 fois
Hard
6 min @ 04:44-05:21 min/km
Easy
3 min @ 06:42-08:02 min/km

Cool Down
15 min @ 05:54-06:55 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-07-03`,duration:71,distance:11.43,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Séance plus courte que prévue, la séance de Kinball de mercredi est encore bien présente dans les abducteurs !

Rituel de chaque semaine même parcours d'environ 14 à 17 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
15.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - 4, 3, 2, 1KM!!! en allure`,date:`2026-06-30`,duration:81,distance:16.05,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
4.00 km @ 05:17-06:11 min/km

Recovery
1.00 km @ 05:39-06:48 min/km

Active
3.00 km @ 04:16-04:34 min/km

Recovery
1.00 km @ 05:39-06:48 min/km

Active
2.00 km @ 04:01-04:16 min/km

Recovery
1.00 km @ 05:39-06:48 min/km

Active
1.00 km @ 03:47-04:01 min/km

Recovery
1.00 km @ 05:39-06:48 min/km

Cool Down
2.00 km @ 06:48-08:33 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-06-24`,duration:76,distance:14.15,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Rituel de chaque semaine même parcours d'environ 14 à 17 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
14.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Tribreizh - Course à pied`,date:`2026-06-21`,duration:99,distance:19.9,tags:[V.sport,V.running,V.competition],programs:[`triathlonIronmanProgram`],description:`Pour finir ce half-Ironman, 3 boucles de 7km autour du lac de Drennec qui a servi pour la natation.
Mais en arrivant après le vélo, mon cerveau ne voulait pas me voir repartir.
QUE de la souffrance pendant les 21km, à 2 doigts d'abandonner sur la première boucle, et après en pilote automatique sur les 2 suivantes.
Il faisait tellement chaud, et avec les 3h d'efforts avant, c'était abominable.
Heureusement que les bénévoles avaient mis à disposition des bacs d'eau pour se tremper, tout le monde faisait ça pour affronter la chaleur 😂
En plus j'avais prévu le camelback avec de la bouffe et de l'eau, et je n'ai rien pu manger de solide (juste la gourde avec le mélange ISO 3+/électrolytes) mais à tous les ravitos, c'était coca et flotte.

Vraiment très dur comme épreuve, rien à voir avec un M, c'est complètement différent la gestion de l'effort, et la canicule avec plus de 30°C n'a pas aidé.
Mais ravi de l'avoir fait, même si je n'imagine pas pouvoir faire le double un jour...

Temps total : 5h07'18"
Natation : 35'00"
T1 : 2'35"
Vélo : 2h47'23"
T2 : 1'45"
CAP : 1h40'35"

Classement final : 43/239
Catégorie (S3) : 5/19
Sexe : 41/205`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-06-19`,duration:67,distance:11.5,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Circuit un peu plus court cette fois-ci, pour préserver les jambes de Augustin qui a des séquelles du kinball et pour pas me cramer avant le triathlon du week-end

Active
14.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - 6x30/30 + 3x(4-3-2min)`,date:`2026-06-15`,duration:53,distance:10.82,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Montée en puissance en 4 étapes
4 min @ 06:11-06:48 min/km
3 min @ 05:39-06:11 min/km
2 min @ 05:17-05:39 min/km
1 min @ 04:54-05:17 min/km

Répéter 6 fois
Hard
30 sec @ 03:35-04:01 min/km
Easy
30 sec @ 05:39-06:48 min/km

Répéter 3 fois
Hard
4 min @ 04:16-04:34 min/km
Harder
3 min @ 04:01-04:16 min/km
Easy
2 min @ 05:39-06:48 min/km

Cool Down
10 min @ 06:48-08:33 min/km`},{name:`Triathlon - Course à pied - INTERVALS`,date:`2026-06-12`,duration:72,distance:14.71,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Dommage que je n'ai pas pris mon téléphone, il y a un chat roux qui rodait autour du lac où je faisais mes boucles et qui était super câlin (il venait entre les jambes des passants !)

Warm up
2.40 km @ 04:44-06:42 min/km

Active
0.80 km @ 04:06-04:34 min/km

Recovery
0.40 km @ 05:44-06:42 min/km

Répéter 4 fois
Hard
1.60 km @ 03:52-04:16 min/km
Easy
0.40 km @ 05:44-06:42 min/km

Cool Down
2.40 km @ 05:44-06:42 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-06-10`,duration:66,distance:11.75,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Dernière séance avec Augustin le mercredi, qui va découvrir le Kinball sur la même journée.
On poursuit les séances ensemble, mais on fera ça le vendredi. L'important c'est de le faire !
Un peu plus court cette fois-ci pour raisons pro.

Rituel de chaque semaine même parcours d'environ 14 à 17 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
14.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - 2x6km allure marathon`,date:`2026-06-09`,duration:93,distance:19.1,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
2.00 km @ 05:44-06:42 min/km

Active
6.00 km @ 04:34-04:54 min/km

Recovery
3.00 km @ 05:44-06:42 min/km

Active
6.00 km @ 04:34-04:54 min/km

Cool Down
2.00 km @ 05:44-06:42 min/km`},{name:`Triathlon - Triathlon de la Côte de Granit rose - Course à pied`,date:`2026-06-07`,duration:44,distance:9.9,tags:[V.sport,V.running,V.competition],programs:[`triathlonIronmanProgram`],description:`Dernière partie du triathlon, la course à pied, avec une belle montée dès le début mais les spectateurs donnent la motivation pour que ça passe !
Ensuite, que du circuit roulant, et Renote est vraiment top pour courir sans la foule habituelle qui circule dans tous les sens !

Temps course à pied (à la montre et pas officiel car la T2 et la CAP sont additionnées) : 43'48"

Temps total : 2h14'46"
Natation : 27'12"
T1 : 2'31
Vélo : 59'54"
T2 : 1'22"
CAP : 43'48"

Classement :
Général : 89/351
Catégorie : 16/44
Sexe : 85/281`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-06-03`,duration:80,distance:14.11,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Circuit rituel avec Augustin qui a adoré le passage technique dans les bois 😂

Rituel de chaque semaine même parcours d'environ 14 à 17 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
14.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - Allure 10km!!!`,date:`2026-06-01`,duration:82,distance:15.34,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
20 min @ 05:44-06:42 min/km

Répéter 6 fois
Hard
20 sec @ 03:24-04:01 min/km
Easy
1 min @ 05:39-06:48 min/km

Recovery
10 min @ 05:39-06:48 min/km

Répéter 6 fois
Hard
1:30 @ 03:52-04:16 min/km allure 10km
Easy
1:30 @ 05:39-06:48 min/km

Recovery
2 min @ 05:39-06:48 min/km

Répéter 6 fois
Hard
1 min @ 03:52-04:16 min/km allure 10km
Easy
1 min @ 05:39-06:48 min/km

Cool Down
10 min @ 05:44-06:42 min/km`},{name:`Triathlon - Course à pied - 4x(2min15+15sec)`,date:`2026-05-28`,duration:62,distance:10.85,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Répéter 4 fois
easy souple
10 min @ 05:44-06:42 min/km
tempo
2:15 @ 04:16-04:54 min/km allure course
Hard - vite
15 sec @ 03:35-04:16 min/km

Cool Down
10 min @ 05:44-06:42 min/km`},{name:`Triathlon - Course à pied - Progressif et 2x4km allure 10km`,date:`2026-05-26`,duration:92,distance:18.18,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Séance très difficile, la fatigue du triathlon est encore présente et courir sous la canicule à midi est stupide et n'arrange rien 🥵

Montée en puissance en 5 étapes
1.00 km @ 04:40-05:26 min/km
1.00 km @ 04:16-04:54 min/km
1.00 km @ 03:59-04:31 min/km
1.00 km @ 03:41-04:06 min/km
1.00 km @ 03:28-03:50 min/km

Recovery
1.00 km @ 05:44-06:42 min/km

Active
4.00 km @ 04:06-04:28 min/km allure 10km

Recovery
1.00 km @ 05:44-06:42 min/km

Active
4.00 km @ 03:56-04:16 min/km Allure 10km

Cool Down
3.00 km @ 05:44-06:42 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-05-25`,duration:72,distance:13.06,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Rituel de chaque semaine même parcours d'environ 13 à 16 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
13.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Triathlon de Brocéliande - Course à pied`,date:`2026-05-24`,duration:49,distance:10.53,tags:[V.sport,V.running,V.competition],programs:[`triathlonIronmanProgram`],description:`3ème et dernière partie du triathlon.
Heureusement que toute la partie course à pied était à l'ombre et qu'ils avaient rajouté un ravito en voyant la météo.
Début difficile, mais après quelques kilomètres j'avais pris le rythme.

Temps CAP : 48'29"
Temps total : 2h34'00"
Classement général : 51/251
Classement catégorie : 16/33
Classement catégorie : 51/216`},{name:`Triathlon - Course à pied - 12x1min, R:3min`,date:`2026-05-22`,duration:68,distance:12.98,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Test d'une séance au cardio, mais pas top niveau ressenti, c'est le début d'une période de canicule et ça se ressent

Warm up
10 min @ 103-120 bpm

Répéter 12 fois
Hard
1 min @ 138-151 bpm
Easy
3 min @ 103-120 bpm

Cool Down
10 min @ 103-120 bpm`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-05-20`,duration:77,distance:13.62,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Rituel de chaque semaine même parcours d'environ 13 à 16 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
13.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - Long easy-souple 70%max avec 2x4x1min`,date:`2026-05-16`,duration:100,distance:19.46,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
14 min @ 05:44-06:42 min/km

Répéter 4 fois
Hard
1 min @ 03:35-04:01 min/km
Easy
30 sec @ 05:39-06:48 min/km

Recovery
1 hr @ 04:54-06:48 min/km

Répéter 4 fois
Hard
1 min @ 03:35-04:01 min/km
Easy
30 sec @ 05:39-06:48 min/km

Cool Down
14 min @ 05:44-06:42 min/km`},{name:`Triathlon - Course à pied - 2x10x150/150m (30/30sec)`,date:`2026-05-12`,duration:75,distance:14.13,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
3.00 km @ 05:44-06:42 min/km

Répéter 10 fois
Hard
0.15 km @ 03:35-04:01 min/km
Easy
0.15 km @ 05:44-06:42 min/km

Recovery
2.00 km @ 05:44-06:42 min/km

Répéter 10 fois
Hard
0.15 km @ 03:35-04:01 min/km
Easy
0.15 km @ 05:44-06:42 min/km

Cool Down
3.00 km @ 05:44-06:42 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-05-11`,duration:74,distance:13.72,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Rituel de chaque semaine même parcours d'environ 13 à 16 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
13.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - Triathlon M de test`,date:`2026-05-10`,duration:45,distance:10.16,tags:[V.sport,V.running,V.test],programs:[`triathlonIronmanProgram`],description:`Un poil lent au début le temps de trouver mon rythme et après c'était top.

2ème triathlon M en non officiel pour tester la progression et voir ce qui manque ou ce qui peut être amélioré (nutrition, équipement, prépa, etc...)

Les conditions du triathlon :
- Nage en eau libre en conditions réelles (j'ai juste mis des chaussons pour ne pas me défoncer les pieds sur les cailloux en sortant de l'eau)
- Vélo sur home trainer (prévu sur route mais trop de rafales de vent pour le faire sereinement)
- Course à pied sur le parcours de la Tro Enez Veur (à peu près, un changement à cause de travaux sur une section et un autre pour ajouter de la distance et atteindre les 10km pile poil)

Résultats (et écarts par rapport au précédent) :
Natation (1500m) : 31'06" (+1'15", précédent en piscine)
T1 : 9'26" (-14'01")
Cyclisme (40km) : 1h15'50" (-17'58", précédent en extérieur)
T2 : 3'23" (-17'20")
Course à pied (10km) : 44'53" (-3'52")
Total : 2h44'39" (-51'55")

Clairement mieux que la précédente tentative (sans parler des transitions ^^) et je met la régression en natation sur le compte de la différence entre les conditions de piscine et celles de l'extérieur
Très content du résultat, reste à voir s'il pourra être amélioré sur le 1er triathlon M officiel.`},{name:`Triathlon - Course à pied - Circuit rituel 3`,date:`2026-05-06`,duration:68,distance:11.51,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Test d'un nouveau circuit rituel passant par les Gayeulles parce que c'est quand même bien sympa de courir là-bas et qu'avec la pluie d'hier tous les chemins de Cesson vont être trempés.
Toujours en compagnie d'Augustin parce qu'à deux c'est plus sympa !

Le circuit a été plus court que prévu mais on a fait le tour du parc, il faudra trouver une boucle à refaire pour valider la distance des 13km

Active
13.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - 12x400`,date:`2026-05-05`,duration:63,distance:12.83,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Séance de fractionné sous une pluie battante tout du long, pas top pour le confort mais au moins j'ai pas eu trop chaud !
Les 400 devaient se faire en moins de 1'15" mais avec la séance d'hier et les conditions météo c'était compliqué, je tournais plutôt à 1'25" mais j'ai tout donné

Warm up
2.80 km @ 04:54-05:39 min/km

Répéter 12 fois
Hard
0.40 km @ 03:24-03:35 min/km
Easy
0.20 km @ 06:48-07:35 min/km

Cool Down
2.80 km @ 05:17-06:11 min/km`},{name:`Triathlon - Course à pied - Long easy-souple`,date:`2026-05-04`,duration:99,distance:17.65,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`On attaque la semaine avec la séance qui aurait dû être réalisée samedi mais qui n'a pas été faite par manque de temps.

Warm up
20 min @ 05:44-06:42 min/km

Recovery
1:05:00 @ 05:21-06:11 min/km

Cool Down
10 min @ 06:42-08:02 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-04-29`,duration:81,distance:13.49,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`On est allés se perdre dans les chemins de campagne pendant un moment avant de rattraper un circuit connu

Active
13.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - 8x600 récup 400`,date:`2026-04-27`,duration:69,distance:14.13,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
3.00 km @ 05:17-06:11 min/km
Souple

Répéter 8 fois
Hard
0.60 km @ 03:52-04:06 min/km
Easy
0.40 km @ 05:39-06:48 min/km

Cool Down
3.00 km @ 05:17-06:11 min/km`},{name:`Triathlon - Course à pied - Easy Souple`,date:`2026-04-26`,duration:31,distance:5.97,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Recovery
30 min @ 05:17-05:54 min/km`},{name:`Triathlon - Course à pied - Fartlek 10x30sec 100%`,date:`2026-04-24`,duration:51,distance:10.18,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
10 min @ 05:17-05:54 min/km

Répéter 10 fois
Hard
30 sec @ 03:24-03:47 min/km
Easy
2:30 @ 05:17-05:54 min/km

Cool Down
10 min @ 05:17-05:54 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-04-22`,duration:80,distance:13.06,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Rituel de chaque semaine même parcours d'environ 13 à 16 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
13.0 km @ 119-132 bpm`},{name:`Triathlon - Course à pied - Rennes Urban Trail 🏃`,date:`2026-04-19`,duration:125,distance:24.49,tags:[V.sport,V.running,V.competition],programs:[`triathlonIronmanProgram`],description:`Changement de programme : c'est parti pour le 24km du Rennes Urban Trail et ses 2500 marches !
Un temps splendide (trop chaud !), un parcours incroyable, de la musique et des encouragements tout du long, que du bonheur !
Merci les potos pour les encouragements 🥰!
Gros sprint sur la fin avec un concurrent, on s'est chauffé tous les deux !

Total : 2:15:56 sur le 24km (5'39"/km)
Classement :
- Général : 708/4067
- Catégorie (SE) : 303/1335
- Sexe : 660/3058

La séance prévue initialement :

Warm up
3.00 km @ 05:21-06:11 min/km

Répéter 4 fois
Hard
2.00 km @ 04:16-04:54 min/km
Easy
1.00 km @ 05:21-06:11 min/km

Cool Down
2.00 km @ 05:21-06:42 min/km`},{name:`Triathlon - Course à pied - Run'INSA 🏃`,date:`2026-04-16`,duration:26,distance:6.98,tags:[V.sport,V.running,V.competition],programs:[`triathlonIronmanProgram`],description:`La Run'INSA, c'est :
- des équipes de 2 à 6 personnes (5 pour nous)
- une boucle de 1.2km
- un relais de 20h à 22h

Au total, j'ai réalisé 6 boucles de 1.2km (sauf la 1ère de 800m pour le départ de tous les participants et éviter les goulots d'étranglement) :
- Boucle 1 : 2'53" (3'36/km)
- Boucle 2 : 4'11" (3'29/km)
- Boucle 3 : 4'22" (3'38/km)
- Boucle 4 : 4'23" (3'39/km)
- Boucle 5 : 4'23" (3'39/km)
- Boucle 6 : 4'22" (3'38/km)`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-04-13`,duration:68,distance:13.08,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Rituel de chaque semaine même parcours d'environ 13 à 16 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
13.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - Easy Souple`,date:`2026-04-12`,duration:40,distance:7.6,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Recovery
40 min @ 05:01-05:44 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-04-10`,duration:76,distance:14.42,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Le circuit est passé de 12-15km à 13-16km, j'ai ajouté une boucle supplémentaire au nord pour ajuster.

Rituel de chaque semaine même parcours d'environ 13 à 16 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
13.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - Long easy-souple`,date:`2026-04-08`,duration:87,distance:12.14,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Circuit rituel avec la team de la Run'INSA 🏃

Warm up
20 min @ 05:44-06:42 min/km

Recovery
50 min @ 05:01-05:44 min/km

Cool Down
20 min @ 05:44-06:42 min/km`},{name:`Triathlon - Course à pied - Long easy-souple`,date:`2026-04-03`,duration:83,distance:13.96,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
20 min @ 05:44-06:42 min/km

Recovery
25 min @ 05:01-05:44 min/km

Cool Down
20 min @ 05:44-06:42 min/km`},{name:`Triathlon - Course à pied - Allure 10km!!!`,date:`2026-04-02`,duration:80,distance:16.19,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
20 min @ 06:48-08:33 min/km

Répéter 6 fois
Hard
20 sec @ 03:24-04:01 min/km
Easy
1 min @ 05:39-06:48 min/km

Recovery
5 min @ 05:39-06:48 min/km

Répéter 6 fois
Hard
1:30 @ 03:47-04:16 min/km allure 10km
Easy
1:30 @ 05:39-06:48 min/km

Recovery
7 min @ 05:39-06:48 min/km

Répéter 6 fois
Hard
1 min @ 03:47-04:16 min/km allure 10km
Easy
1 min @ 05:39-06:48 min/km

Cool Down
10 min @ 06:48-08:33 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-04-01`,duration:75,distance:12.42,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Rituel de chaque semaine même parcours d'environ 13 à 16 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
13.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - souple après le vélo`,date:`2026-03-28`,duration:15,distance:2.83,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
5 min @ 05:39-06:48 min/km

Recovery
10 min @ 04:54-05:39 min/km`},{name:`Triathlon - Course à pied - Easy Souple`,date:`2026-03-27`,duration:26,distance:4.63,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Recovery
25 min @ 05:09-05:54 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-03-25`,duration:67,distance:12.42,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Rituel de chaque semaine même parcours d'environ 12 à 15 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
12.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - Travail en côtes 8x2min`,date:`2026-03-22`,duration:83,distance:16.68,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
15 min @ 06:48-08:33 min/km

Répéter 8 fois
Hard
30 sec @ 03:35-04:01 min/km
Easy
30 sec @ 05:39-06:48 min/km

Recovery
5 min @ 05:39-06:48 min/km

Répéter 8 fois
Travail en côtes
2 min @ 03:35-04:01 min/km
redescendre cool
3 min @ 05:39-06:48 min/km

Cool Down
15 min @ 06:48-08:33 min/km
souple`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-03-20`,duration:66,distance:12.54,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Rituel de chaque semaine même parcours d'environ 12 à 15 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Active
12.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - Boost : Anaerobic Endurance 10x30/30 + 2x(45sec/1min30sec/3min)`,date:`2026-03-18`,duration:64,distance:13.02,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Montée en puissance en 4 étapes
3 min @ 06:11-06:48 min/km
3 min @ 05:39-06:11 min/km
3 min @ 05:17-05:39 min/km
3 min @ 04:54-05:17 min/km

Répéter 10 fois
Hard
30 sec @ 03:47-04:16 min/km
Easy
30 sec @ 05:39-06:48 min/km

Recovery
5 min @ 05:39-06:48 min/km

Diminuer progressivement en 6 étapes
45 sec @ 03:35-04:01 min/km
45 sec @ 04:54-05:39 min/km
1:30 @ 03:35-04:01 min/km
1:30 @ 04:54-05:39 min/km
3 min @ 03:35-04:01 min/km
3 min @ 04:54-05:39 min/km

Recovery
5 min @ 05:39-06:48 min/km

Diminuer progressivement en 6 étapes
45 sec @ 03:35-04:01 min/km
45 sec @ 04:54-05:39 min/km
1:30 @ 03:35-04:01 min/km
1:30 @ 04:54-05:39 min/km
3 min @ 03:35-04:01 min/km
3 min @ 04:54-05:39 min/km

Cool Down
10 min @ 06:48-08:33 min/km`},{name:`Triathlon - Course à pied - 6x20sec+ 2x(6-4-2-4min)`,date:`2026-03-16`,duration:78,distance:15.52,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
5 min @ 06:11-06:42 min/km

Montée en puissance en 4 étapes
3 min @ 05:44-06:11 min/km
3 min @ 05:21-05:44 min/km
3 min @ 05:01-05:21 min/km
3 min @ 04:34-04:54 min/km

Recovery
5 min @ 05:44-06:11 min/km

Répéter 6 fois
Hard
20 sec @ 03:30-04:01 min/km
Easy
40 sec @ 05:39-06:48 min/km

Recovery
5 min @ 05:44-06:11 min/km

Diminuer progressivement en 4 étapes
6 min @ 05:01-05:44 min/km
4 min @ 04:28-05:01 min/km
2 min @ 04:01-04:28 min/km
4 min @ 05:44-06:11 min/km

Diminuer progressivement en 4 étapes
6 min @ 05:01-05:44 min/km
4 min @ 04:28-05:01 min/km
2 min @ 04:01-04:28 min/km
4 min @ 05:44-06:11 min/km

Cool Down
10 min @ 06:11-06:42 min/km`},{name:`Triathlon - Course à pied - Circuit rituel 2`,date:`2026-03-12`,duration:65,distance:12.01,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Rituel de chaque semaine même parcours d'environ 12 à 15 à 60%-70%
Bien regarder son cardio, pour pouvoir le comparer par la suite.

Circuit effectué à l'Île Grande, le deuxième lieu où je court de temps en temps

Active
12.0 km @ 05:13-05:49 min/km`},{name:`Triathlon - Course à pied - 4x200 + 2x800 + 2x1600`,date:`2026-03-11`,duration:64,distance:13,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
2.00 km @ 05:39-06:48 min/km

Répéter 4 fois
Hard
0.20 km @ 03:24-03:35 min/km
Easy
0.20 km @ 05:39-06:48 min/km

Répéter 2 fois
Hard
0.80 km @ 03:35-03:47 min/km
Easy
0.40 km @ 05:39-06:48 min/km

Répéter 2 fois
Hard
1.60 km @ 03:47-04:16 min/km
Easy
0.80 km @ 05:39-06:48 min/km

Cool Down
2.00 km @ 05:39-06:48 min/km`},{name:`Triathlon - Course à pied - souple après le vélo`,date:`2026-03-08`,duration:21,distance:3.94,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
5 min @ 86-103 bpm

Recovery
15 min @ 103-120 bpm`},{name:`Triathlon - Course à pied - Test 2000m + 8x200 (en allure)`,date:`2026-03-07`,duration:59,distance:11.47,tags:[V.sport,V.running,V.test],programs:[`triathlonIronmanProgram`],description:`Résultat du test : 7'13"
Content du résultat mais ça aurait pu être mieux, les douleurs de l'UTCA sont passées mais encore un peu de fatigue qui a jouée sur la fin des 2km.

Warm up
3.00 km @ 05:36-06:54 min/km

Test de 2000m
2.00 km @ 03:27-04:09 min/km

Recovery
1.20 km @ 06:19-06:54 min/km

Répéter 8 fois
vitesse du test
0.20 km @ 03:56-04:09 min/km
souple
0.20 km @ 06:19-07:36 min/km

Cool Down
2.00 km @ 05:54-06:54 min/km`},{name:`Triathlon - Course à pied - Circuit rituel`,date:`2026-03-02`,duration:68,distance:12.44,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Reprise de l'entraînement avec le nouveau programme spécial Ironman !
Toutes les semaines, le même parcours d'environ 12 à 15km à un rythme tranquille (Z2)
L'objectif est de pouvoir analyser l'évolution du cardio au fur et à mesure de l'entraînement.
Séance très difficile, les douleurs musculaires de l'UTCA sont arrivées très vites, j'ai dû marcher sur quelques dizaines de mètres tellement les muscles étaient douloureux, il aura fallu 6-7km pour que ça passe`},{name:`Triathlon - Course à pied - UTCA 🎉`,date:`2026-02-22`,duration:186,distance:30.78,tags:[V.sport,V.running,V.competition,V.stage],programs:[`triathlonIronmanProgram`],description:`Pour fêter la fin du programme 70.3, c'est parti pour les 32km de l'Ultra Tour des Côtes d'Armor !
Super sortie trail, sous la pluie, le vent, et avec des chemins gorgés d'eau après 2 mois de pluie ininterrompue !
Super résultat avec 3h06'45" et une moyenne de 5'50"/km.
Petite remarque : 494m de D+ annoncés, la montre indique 971m à l'arrivée ! Aucune idée de qui a raison, mais au ressenti dans les jambes c'était 971 🥵

Merci l'équipe pour les encouragements !

Classement général : 68/307
Par catégorie : 33 SE
Par sexe : 63 H`},{name:`Triathlon - Course à pied - avec 10 min effort de course+ 5x20sec`,date:`2026-02-18`,duration:27,distance:4.89,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
5 min @ 07:36-09:32 min/km

Active
10 min @ 05:06-05:54 min/km

Répéter 5 fois
Hard
20 sec @ 04:00-04:29 min/km
Easy
40 sec @ 06:19-07:36 min/km

Cool Down
5 min @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - Tempo Run`,date:`2026-02-16`,duration:41,distance:8.42,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Montée en puissance en 4 étapes
4 min @ 05:54-06:54 min/km
3 min @ 05:06-05:54 min/km
2 min @ 04:29-05:06 min/km
1 min @ 04:00-04:29 min/km

Active
20 min @ 04:46-05:28 min/km
race effort

Recovery
10 min @ 06:19-07:36 min/km`},{name:`Triathlon - Course à pied - 3x8 min plus vite que l'allure course`,date:`2026-02-14`,duration:58,distance:11.87,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
15 min @ 07:36-09:32 min/km

Répéter 3 fois
Hard
8 min @ 04:00-04:29 min/km
Easy
4 min @ 06:19-07:36 min/km

Cool Down
6 min @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - 4x(2min15+15sec)`,date:`2026-02-12`,duration:59,distance:11.82,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Répéter 4 fois
10 min @ 06:19-07:36 min/km
2:15 @ 04:46-05:28 min/km
Hard - vite
15 sec @ 04:00-04:46 min/km

Cool Down
10 min @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - Tempo`,date:`2026-02-08`,duration:82,distance:16.32,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
10 min @ 07:36-09:32 min/km

Active
1 hr @ 04:46-05:28 min/km
Race effort - allure course

Cool Down
10 min @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - 12x400`,date:`2026-02-05`,duration:64,distance:12.9,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
2.80 km @ 05:28-06:19 min/km

Répéter 12 fois
Hard
0.40 km @ 03:48-04:00 min/km
400 en moins de 1'15"
Easy
0.20 km @ 07:36-08:28 min/km

Cool Down
2.80 km @ 05:54-06:54 min/km`},{name:`Triathlon - Course à pied - Souple`,date:`2026-01-31`,duration:89,distance:16.5,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Recovery
1:25:00 @ 05:28-07:36 min/km`},{name:`Triathlon - Course à pied - Boost : Anaerobic Endurance 10x30/30 + 3x(45sec/1min30sec/3min)`,date:`2026-01-27`,duration:85,distance:16.35,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Montée en puissance en 4 étapes
3 min @ 06:54-07:36 min/km
3 min @ 06:19-06:54 min/km
3 min @ 05:54-06:19 min/km
3 min @ 05:28-05:54 min/km

Recovery
5 min @ 06:19-07:36 min/km

Répéter 10 fois
Hard
30 sec @ 04:14-04:46 min/km
Easy
30 sec @ 06:19-07:36 min/km

Recovery
5 min @ 06:19-07:36 min/km

Diminuer progressivement en 6 étapes
45 sec @ 04:00-04:29 min/km
45 sec @ 05:28-06:19 min/km
1:30 @ 04:00-04:29 min/km
1:30 @ 05:28-06:19 min/km
3 min @ 04:00-04:29 min/km
3 min @ 05:28-06:19 min/km

Recovery
5 min @ 06:19-07:36 min/km

Diminuer progressivement en 6 étapes
45 sec @ 04:00-04:29 min/km
45 sec @ 05:28-06:19 min/km
1:30 @ 04:00-04:29 min/km
1:30 @ 05:28-06:19 min/km
3 min @ 04:00-04:29 min/km
3 min @ 05:28-06:19 min/km

Recovery
5 min @ 06:19-07:36 min/km

Diminuer progressivement en 6 étapes
45 sec @ 04:00-04:29 min/km
45 sec @ 05:28-06:19 min/km
1:30 @ 04:00-04:29 min/km
1:30 @ 05:28-06:19 min/km
3 min @ 04:00-04:29 min/km
3 min @ 05:28-06:19 min/km

Cool Down
10 min @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - Easy Souple`,date:`2026-01-24`,duration:45,distance:7.7,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Recovery
40 min @ 05:54-06:54 min/km`},{name:`Triathlon - Course à pied - 6x30/30 + 3x(4-3-2min)`,date:`2026-01-22`,duration:54,distance:11.16,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Montée en puissance en 4 étapes
4 min @ 06:54-07:36 min/km
3 min @ 06:19-06:54 min/km
2 min @ 05:54-06:19 min/km
1 min @ 05:28-05:54 min/km

Répéter 6 fois
Hard
30 sec @ 04:00-04:29 min/km
Easy
30 sec @ 06:19-07:36 min/km

Répéter 3 fois
Hard
4 min @ 04:46-05:06 min/km
Harder
3 min @ 04:29-04:46 min/km
Easy
2 min @ 06:19-07:36 min/km

Cool Down
10 min @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - 2x6km`,date:`2026-01-17`,duration:72,distance:15.32,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Super séance matinale, un vrai plaisir tout le long de la séance 😊

Warm up
1.00 km @ 05:09 min/km

Active
6.00 km @ 04:43 min/km

Recovery
1.00 km @ 05:09 min/km

Active
6.00 km @ 04:40 min/km

Cool Down
1.00 km @ 05:09 min/km`},{name:`Triathlon - Course à pied - INTERVALS`,date:`2026-01-15`,duration:69,distance:14.07,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
2.40 km @ 05:06-06:19 min/km

Active
0.80 km @ 04:29-05:06 min/km

Recovery
0.40 km @ 07:21-09:09 min/km

Répéter 4 fois
Hard
1.60 km @ 04:14-04:46 min/km
Easy
0.40 km @ 06:19-07:36 min/km

Cool Down
2.40 km @ 05:54-07:36 min/km`},{name:`Triathlon - Course à pied - Allure 10km!!!`,date:`2026-01-10`,duration:71,distance:14.2,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
20 min @ 07:36-09:32 min/km

Répéter 6 fois
Hard
20 sec @ 03:48-04:29 min/km
Easy
1 min @ 06:19-07:36 min/km

Répéter 6 fois
Hard
1:30 @ 04:14-04:46 min/km
allure 10km
Easy
1:30 @ 06:19-07:36 min/km

Recovery
2 min @ 06:19-07:36 min/km

Répéter 6 fois
Hard
1 min @ 04:14-04:46 min/km
allure 10km
Easy
1 min @ 06:19-07:36 min/km

Cool Down
10 min @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - 6x1km`,date:`2026-01-08`,duration:74,distance:15.07,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
2.00 km @ 06:19-07:36 min/km

Répéter 6 fois
Hard
1.00 km @ 03:54-04:16 min/km
Easy
1.00 km @ 05:16-05:59 min/km

Cool Down
1.00 km @ 06:19-07:36 min/km`},{name:`Triathlon - Course à pied - souple après le vélo`,date:`2026-01-04`,duration:15,distance:2.33,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
5 min @ 06:19-07:36 min/km

Recovery
10 min @ 05:28-06:19 min/km`},{name:`Triathlon - Course à pied - 15x45sec, R:3min15sec`,date:`2026-01-03`,duration:80,distance:13.96,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
10 min @ 06:19-09:32 min/km

Répéter 15 fois
Hard
45 sec @ 04:14-04:46 min/km
Easy
3:15 @ 06:19-07:36 min/km

Cool Down
10 min @ 06:19-09:32 min/km`},{name:`Triathlon - Course à pied - 2x4km`,date:`2025-12-31`,duration:74,distance:14.17,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Montée en puissance en 3 étapes
1.00 km @ 05:36 min/km
1.00 km @ 04:43 min/km
1.00 km @ 04:02 min/km

Recovery
1.00 km @ 07:36 min/km

Active
4.00 km @ 04:46 min/km

Recovery
1.00 km @ 07:36 min/km

Active
4.00 km @ 04:34 min/km

Cool Down
1.00 km @ 06:19 min/km`},{name:`Triathlon - Course à pied - 10km allure course`,date:`2025-12-28`,duration:48,distance:10.02,tags:[V.sport,V.running,V.stage],programs:[`triathlonIronmanProgram`],description:`Et on finit le triathlon avec les 10km de la Tro Enez Veur.

Résultats :
1er triathlon Olympique (M)

Natation : 29'51" (1500m)
T1 : 23'27"
Cyclisme : 1h33'48" (41.03km)
T2 : 20'43"
Course à pied : 48'45"
Total : 3h36'34"

Les T1 et T2 sont catastrophiques, mais tout s'explique.
Le T1, le temps de sortir de la piscine, de se changer, de sortir les vélos restés dans le jumpy, de lancer le GPS, et de s'attendre les uns les autres pour démarrer en même temps.
Le T2, le temps de se changer et de s'attendre les uns les autres pour démarrer en même temps.
L'objectif était de découvrir les sensations d'un triathlon sans pression, c'est réussi, super expérience !`},{name:`Triathlon - Course à pied - 12x400`,date:`2025-12-26`,duration:68,distance:14.01,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
3.60 km @ 05:28-06:19 min/km

Répéter 12 fois
Hard
0.40 km @ 03:48-04:00 min/km
Easy
0.20 km @ 07:36-08:28 min/km

Cool Down
3.20 km @ 05:54-06:54 min/km`},{name:`Triathlon - Course à pied - Easy Souple`,date:`2025-12-21`,duration:41,distance:8.01,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Recovery
40 min @ 05:54-06:54 min/km`},{name:`Triathlon - Course à pied - 12x1min, R:3min`,date:`2025-12-15`,duration:83,distance:15.43,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
15 min @ 06:19-09:32 min/km

Répéter 12 fois
Hard
1:30 @ 04:29-05:06 min/km
Easy
3 min @ 06:19-07:36 min/km

Cool Down
15 min @ 06:19-09:32 min/km`},{name:`Triathlon - Course à pied - Long easy-souple 70%max`,date:`2025-12-12`,duration:99,distance:18.29,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
20 min @ 06:19-09:32 min/km

Recovery
1:05:00 @ 05:28-07:36 min/km

Cool Down
10 min @ 06:19-09:32 min/km`},{name:`Triathlon - Course à pied - 2x10x150/150m (30/30sec)`,date:`2025-12-08`,duration:73,distance:14.28,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
3.00 km @ 07:36-09:32 min/km

Répéter 10 fois
Hard
0.15 km @ 04:00-04:29 min/km
Easy
0.15 km @ 06:19-07:36 min/km

Recovery
2.00 km @ 06:19-07:36 min/km

Répéter 10 fois
Hard
0.15 km @ 04:00-04:29 min/km
Easy
0.15 km @ 06:19-07:36 min/km

Cool Down
3.00 km @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - Easy Souple + 8x1min`,date:`2025-12-06`,duration:81,distance:14.46,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
20 min @ 07:36-09:32 min/km

Répéter 8 fois
Hard
1 min @ 04:00-04:29 min/km
Easy
3 min @ 06:19-07:36 min/km

Recovery
28 min @ 05:54-06:54 min/km`},{name:`Triathlon - Course à pied - 6x600`,date:`2025-12-04`,duration:58,distance:11.4,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
3.00 km @ 05:54-06:54 min/km Souple

Répéter 6 fois
Hard
0.60 km @ 04:00-04:14 min/km
à environ 90% de votre VMA
Easy
0.30 km @ 06:19-07:36 min/km

Cool Down
3.00 km @ 05:54-06:54 min/km`},{name:`Triathlon - Course à pied - Fartlek 10x30sec 100%`,date:`2025-11-29`,duration:51,distance:9.41,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
10 min @ 06:19-07:36 min/km

Répéter 10 fois
Hard
30 sec @ 03:48-04:14 min/km
Easy
2:30 @ 06:19-07:36 min/km

Cool Down
10 min @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - Tempo`,date:`2025-11-27`,duration:50,distance:9.22,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
10 min @ 07:36-09:32 min/km

Active
30 min @ 04:46-05:28 min/km

Cool Down
10 min @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - 5x100 sprint + 10x300m en cote`,date:`2025-11-22`,duration:67,distance:12.21,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
2.20 km @ 05:28-06:19 min/km
souple focus sur être le plus économe possible

Répéter 5 fois
Hard
0.10 km @ 04:00-04:29 min/km
Easy
0.10 km @ 06:19-07:36 min/km

Recovery
1.00 km @ 06:19-07:36 min/km

Répéter 10 fois
Juste en dessous de sa VMA
0.30 km @ 03:54-04:00 min/km
en cote
Easy
0.30 km @ 06:54-07:36 min/km
en descente

Cool Down
2.00 km @ 06:19-07:36 min/km
souple focus sur être le plus économe possible`},{name:`Triathlon - Course à pied - Long avec 4x2000m allure semi`,date:`2025-11-20`,duration:90,distance:17,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Première vraie séance hivernale : 4°C, pluie, vent, de nuit.
Tant que la motivation est là, ça passe facile 🙂

Warm up
3.00 km @ 07:36-09:32 min/km

Répéter 4 fois
Hard
2.00 km @ 04:46-05:28 min/km
Easy
1.00 km @ 06:19-07:36 min/km

Cool Down
2.00 km @ 06:19-07:36 min/km`},{name:`Triathlon - Course à pied - Remplacement des étirements`,date:`2025-11-19`,duration:15,distance:2.6,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Contraintes professionnelles, donc pas d'étirements, mais un petit footing à 1h du matin après avoir loupé le bus 🥵`},{name:`Triathlon - Course à pied - Allure 10km!!!`,date:`2025-11-15`,duration:80,distance:15.09,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
20 min @ 07:36-09:32 min/km

Répéter 6 fois
Hard
20 sec @ 03:48-04:29 min/km
Easy
1 min @ 06:19-07:36 min/km

Recovery
5 min @ 06:19-07:36 min/km

Répéter 6 fois
Hard
1:30 @ 04:14-04:46 min/km
allure 10km
Easy
1:30 @ 06:19-07:36 min/km

Recovery
7 min @ 06:19-07:36 min/km

Répéter 6 fois
Hard
1 min @ 04:14-04:46 min/km
allure 10km
Easy
1 min @ 06:19-07:36 min/km

Cool Down
10 min @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - Long easy-souple 70%max`,date:`2025-11-13`,duration:85,distance:15.16,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
20 min @ 06:19-09:32 min/km

Recovery
45 min @ 05:28-07:36 min/km

Cool Down
20 min @ 06:19-09:32 min/km`},{name:`Triathlon - Course à pied - Long easy-souple 70%max`,date:`2025-11-08`,duration:85,distance:15.18,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Petite confusion avec l'entrainement de la semaine prochaine (ils ont le même nom) du coup ça donne 10 minutes de rab. On va dire que c'était une reco du parcours 😉

Warm up
25 min @ 06:19-09:32 min/km

Recovery
25 min @ 05:28-07:36 min/km

Cool Down
25 min @ 06:19-09:32 min/km`},{name:`Triathlon - Course à pied - 3, 2, 1KM!!!`,date:`2025-11-06`,duration:70,distance:13.45,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
2.00 km @ 05:54-06:54 min/km

Active
3.00 km @ 04:46-05:06 min/km

Recovery
1.00 km @ 06:19-07:36 min/km

Active
2.00 km @ 04:29-04:46 min/km

Recovery
1.00 km @ 06:19-07:36 min/km

Active
1.00 km @ 04:14-04:29 min/km

Recovery
1.00 km @ 06:19-07:36 min/km

Cool Down
2.00 km @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - 1ère sortie après le vélo`,date:`2025-11-01`,duration:16,distance:3.03,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Découverte des sensations de partir courir après avoir pédalé.
Tellement désagréable la sensation de devoir mettre le t-shirt pour courir en étant trempé de sueur après le vélo 🥵

Warm up
5 min @ 06:19-07:36 min/km

Recovery
10 min @ 05:28-06:19 min/km`},{name:`Triathlon - Course à pied - Souple et long`,date:`2025-10-30`,duration:70,distance:13.1,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Petite sortie tranquille en EF

Recovery
1:10:00 @ 05:06-06:19 min/km
Bien garder le cardio bas`},{name:`Triathlon - Course à pied - Travail en côtes 8x2min`,date:`2025-10-25`,duration:83,distance:14.18,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
15 min @ 07:36-09:32 min/km

Répéter 8 fois
Hard
30 sec @ 04:00-04:29 min/km
Easy
30 sec @ 06:19-07:36 min/km

Recovery
5 min @ 06:19-07:36 min/km

Répéter 8 fois
Travail en côtes
2 min @ 04:00-04:29 min/km
redescendre cool
3 min @ 06:19-07:36 min/km

Cool Down
15 min @ 07:36-09:32 min/km
souple`},{name:`Triathlon - Course à pied - 4x20sec+8x2min+8x1min`,date:`2025-10-23`,duration:98,distance:17.45,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
15 min @ 07:36-09:32 min/km

Répéter 4 fois
Hard
20 sec @ 04:00-04:29 min/km
Easy
40 sec @ 06:19-07:36 min/km

Recovery
5 min @ 06:19-07:36 min/km

Répéter 8 fois
Hard
2 min @ 04:29-05:06 min/km
Easy
2 min @ 06:19-07:36 min/km

Recovery
1 min @ 06:19-07:36 min/km

Répéter 8 fois
Hard
1 min @ 04:00-04:29 min/km
Easy
2 min @ 06:19-07:36 min/km

Cool Down
15 min @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - 6*(20"/40") + 2*(6'-4'-2'-4')`,date:`2025-10-18`,duration:70,distance:12.56,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
5 min @ 06:54-09:32 min/km

Montée en puissance en 4 étapes
3 min @ 06:19-06:54 min/km
3 min @ 05:54-06:19 min/km
3 min @ 05:28-05:54 min/km
3 min @ 05:06-05:28 min/km

Répéter 6 fois
Hard
20 sec @ 03:54-04:29 min/km
Easy
40 sec @ 06:19-07:36 min/km

Recovery
5 min @ 06:19-07:36 min/km

Diminuer progressivement en 4 étapes
6 min @ 05:28-06:19 min/km
4 min @ 04:46-05:28 min/km
2 min @ 04:14-04:46 min/km
4 min @ 06:19-07:36 min/km

Diminuer progressivement en 4 étapes
6 min @ 05:28-06:19 min/km
4 min @ 04:46-05:28 min/km
2 min @ 04:14-04:46 min/km
4 min @ 06:19-07:36 min/km

Cool Down
10 min @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - 6*(20"/40") + 10*(1'30"/1')`,date:`2025-10-16`,duration:68,distance:12.75,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
10 min @ 06:19-07:36 min/km

Montée en puissance en 4 étapes
3 min @ 05:54-06:54 min/km
3 min @ 05:28-06:19 min/km
3 min @ 05:06-05:54 min/km
3 min @ 04:46-05:28 min/km

Répéter 6 fois
Hard
20 sec @ 03:48-04:00 min/km
Easy
40 sec @ 06:19-07:36 min/km

Recovery
5 min @ 06:19-07:36 min/km

Répéter 10 fois
Hard
1:30 @ 04:00-04:46 min/km
Easy
1 min @ 06:19-07:36 min/km

Cool Down
10 min @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - 3*(6'/3')`,date:`2025-10-12`,duration:61,distance:10.04,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Warm up
16 min @ 07:36-09:32 min/km

Répéter 3 fois
6 min @ 04:29-05:06 min/km
3 min @ 06:19-07:36 min/km

Cool Down
17 min @ 07:36-09:32 min/km`},{name:`Triathlon - Course à pied - EF45'`,date:`2025-10-09`,duration:45,distance:7.14,tags:[V.sport,V.running],programs:[`triathlonIronmanProgram`],description:`Active
45 min @ 05:54-07:36 min/km`},{name:`Tro Enez Veur 2025 🎉`,date:`2025-10-05`,duration:45,distance:9.75,tags:[V.sport,V.running,V.competition],programs:[`runningMarathonProgram`],description:`La mythique Tro Enez Veur est de retour après 6 ans d'absence.
Temps officiel : 45'01" au 10km
Classement : 111/474`},{name:`Séance libre - Course à pied`,date:`2025-06-28`,duration:42,distance:8.23,tags:[V.sport,V.running,V.last],programs:[`runningMarathonProgram`],description:`Sortie libre pour récupérer du marathon`},{name:`Séance libre - Course à pied`,date:`2025-06-26`,duration:55,distance:11.24,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`Sortie libre pour récupérer du marathon`},{name:`Séance libre - Course à pied`,date:`2025-06-25`,duration:53,distance:10.64,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`Sortie libre pour récupérer du marathon`},{name:`Séance libre - Course à pied`,date:`2025-06-24`,duration:54,distance:10.63,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`Sortie libre pour récupérer du marathon`},{name:`Marathon de la Liberté🎉`,date:`2025-06-15`,duration:215,distance:42.47,tags:[V.sport,V.running,V.competition],programs:[`runningMarathonProgram`],description:`Marathon de la Liberté à Caen
Temps final : 3h34'44"
Classement : 645/4150
Classement catégorie SEM : 240/1057`},{name:`RunMotion - EF45'`,date:`2025-06-10`,duration:45,distance:8.09,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF45'`},{name:`RunMotion - EF50'`,date:`2025-06-08`,duration:51,distance:9.34,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF50'`},{name:`RunMotion - AS42 2*(4km/3')`,date:`2025-06-06`,duration:69,distance:14.08,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF20'
AS42 2*4km R3'
RC5'`},{name:`RunMotion - EF50'`,date:`2025-06-05`,duration:51,distance:10.85,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF50'`},{name:`RunMotion - VMA 6*(40"/40")`,date:`2025-06-02`,duration:60,distance:12.21,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF30'
VMA 6*40" R40"
RC5'`},{name:`RunMotion - EF1h10'`,date:`2025-05-26`,duration:69,distance:14.2,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF1h10'`},{name:`RunMotion - EA60'`,date:`2025-05-25`,duration:61,distance:12.61,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EA60'`},{name:`RunMotion - EF2h40'`,date:`2025-05-23`,duration:162,distance:28.39,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF2h40'`},{name:`RunMotion - Côtes 8*(20"/1')`,date:`2025-05-22`,duration:46,distance:9.74,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF30'
Côtes 8*20" R1'
RC5'`},{name:`RunMotion - EF60'`,date:`2025-05-20`,duration:60,distance:12.23,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF60'`},{name:`RunMotion - Seuil 3*(8'/4')`,date:`2025-05-19`,duration:62,distance:12.95,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF20'
Seuil 3*8' R4'
RC5'`},{name:`RunMotion - EF50'`,date:`2025-05-18`,duration:50,distance:9.77,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF50'`},{name:`RunMotion - EF2h20'`,date:`2025-05-16`,duration:140,distance:28.41,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF2h20'`},{name:`RunMotion - EF50' + 4*(15"/45")`,date:`2025-05-15`,duration:54,distance:10.9,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF50'
4*15" R45"`},{name:`RunMotion - EF60'`,date:`2025-05-13`,duration:60,distance:12.18,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF60'`},{name:`RunMotion - EF60'`,date:`2025-05-12`,duration:60,distance:12.01,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF60'`},{name:`RunMotion - EA60'`,date:`2025-05-11`,duration:80,distance:12,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EA60'`},{name:`RunMotion - AS42 15km`,date:`2025-05-09`,duration:141,distance:26.28,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF40'
AS42 15km
RC5'`},{name:`RunMotion - EF1h10'`,date:`2025-05-08`,duration:71,distance:13.86,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF1h10'`},{name:`RunMotion - EF50'`,date:`2025-05-06`,duration:50,distance:10.06,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF50'`},{name:`RunMotion - Seuil 5*(3'/90")`,date:`2025-05-05`,duration:50,distance:9.73,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF20'
Seuil 5*3' R90"
RC5'`},{name:`RunMotion - EF55'`,date:`2025-05-03`,duration:65,distance:10.68,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF55'`},{name:`RunMotion - EF2h30'`,date:`2025-05-01`,duration:150,distance:29.38,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF2h30'`},{name:`RunMotion - Côtes 6*(20"/1')`,date:`2025-04-30`,duration:46,distance:8.93,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF30'
Côtes 6*20" R1'
RC5'`},{name:`RunMotion - EF50'`,date:`2025-04-29`,duration:53,distance:10.2,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF50'`},{name:`RunMotion - Seuil 4*(6'/3')`,date:`2025-04-28`,duration:65,distance:13.5,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF20'
Seuil 4*6' R3'
RC5'`},{name:`RunMotion - EF60'`,date:`2025-04-27`,duration:63,distance:11.55,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF60'`},{name:`RunMotion - AS42 4*(15'/5')`,date:`2025-04-25`,duration:127,distance:24.64,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF40'
AS42 4*15' R5'
RC5'`},{name:`RunMotion - Côtes 6*(20"/1')`,date:`2025-04-24`,duration:63,distance:12.12,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF50'
Côtes 6*20" R1'
RC5'`},{name:`RunMotion - EF60'`,date:`2025-04-22`,duration:60,distance:11.58,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF60'`},{name:`RunMotion - VMA 8*(50"/50")`,date:`2025-04-21`,duration:50,distance:9.49,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF30'
VMA 8*50" R50"
RC5'`},{name:`RunMotion - EF60'`,date:`2025-04-20`,duration:61,distance:11.62,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF60'`},{name:`RunMotion - EF2h'`,date:`2025-04-18`,duration:120,distance:25,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF2h`},{name:`RunMotion - EF60'`,date:`2025-04-17`,duration:60,distance:12.07,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF60'`},{name:`RunMotion - EF50'`,date:`2025-04-15`,duration:51,distance:9.35,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF50'`},{name:`RunMotion - Seuil 4*(5'/2')`,date:`2025-04-14`,duration:54,distance:11,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF20'
Seuil 4*5' R2'
RC5'`},{name:`RunMotion - EF60'`,date:`2025-04-13`,duration:61,distance:11.24,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF60'`},{name:`RunMotion - EA2h'`,date:`2025-04-11`,duration:120,distance:22,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EA2h`},{name:`Run'INSA`,date:`2025-04-10`,duration:25,distance:5.85,tags:[V.sport,V.running,V.competition],programs:[`runningMarathonProgram`],description:`La Run'INSA, c'est :
- Une boucle de 1.1km
- Des équipes de 2 à 6 personnes
- Une course en relais de 20h à 22h

Au total, j'ai réalisé 4 boucles :
- Boucle 1 : 4'10" (3'46"/km)
- Boucle 2 : 4'09" (3'47"/km)
- Boucle 3 : 4'10" (3'46"/km)
- Boucle 4 : 4'08" (3'41"/km)`},{name:`RunMotion - EF60'`,date:`2025-04-08`,duration:60,distance:11.87,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF60'`},{name:`RunMotion - Seuil 2*(8'/4')`,date:`2025-04-07`,duration:58,distance:11.42,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF25'
Seuil 2*8' R4'
RC5'`},{name:`RunMotion - EA60'`,date:`2025-04-06`,duration:60,distance:11.41,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EA60'`},{name:`RunMotion - AS42 2*(6km/6')`,date:`2025-04-04`,duration:108,distance:20.58,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF30'
AS42 2*6km R6'
RC5'`},{name:`RunMotion - EF60'`,date:`2025-04-01`,duration:61,distance:12.25,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF60'`},{name:`RunMotion - Seuil 3*(5'/3')`,date:`2025-03-31`,duration:52,distance:10.29,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF20'
Seuil 3*5' R3'
RC5'`},{name:`RunMotion - EA60'`,date:`2025-03-30`,duration:60,distance:11.75,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EA60'`},{name:`RunMotion - EF1h30'`,date:`2025-03-28`,duration:90,distance:16.02,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF1h30'`},{name:`RunMotion - Côtes 5*(20"/1')`,date:`2025-03-27`,duration:53,distance:10.25,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF40'
Côtes 5*20" R1'
RC5'`},{name:`RunMotion - EF60'`,date:`2025-03-25`,duration:60,distance:12.05,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF60'`},{name:`RunMotion - AS10 4*(3'/2')`,date:`2025-03-24`,duration:53,distance:10.2,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF25'
AS10 4*3' R2'
RC5'`},{name:`RunMotion - EF50'
`,date:`2025-03-23`,duration:51,distance:8.91,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF50'`},{name:`RunMotion - EF1h10'`,date:`2025-03-21`,duration:73,distance:14.02,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF1h10'`},{name:`RunMotion - EF50'`,date:`2025-03-20`,duration:52,distance:9.4,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF50'`},{name:`RunMotion - EA50'`,date:`2025-03-18`,duration:51,distance:9.9,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EA50'`},{name:`RunMotion - VMA 10*(30"/30")`,date:`2025-03-17`,duration:43,distance:8.23,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF25'
VMA 10*30" R30"
RC5'`},{name:`Séance libre - Natation 60'`,date:`2025-03-16`,duration:61,distance:1.6,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`200m nage libre
200m crawl
100m brasse
150m crawl
50m brasse
200m crawl
50m brasse
50m dos
400m crawl
200m nage libre`},{name:`RunMotion - EF1h20'`,date:`2025-03-14`,duration:80,distance:14.58,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF1h20'`},{name:`RunMotion - Côtes 8*(20"/1')`,date:`2025-03-13`,duration:47,distance:8.66,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF30'
Côtes 8*20" R1'
RC5'`},{name:`RunMotion - EF60'`,date:`2025-03-11`,duration:61,distance:10.86,tags:[V.sport,V.running],programs:[`runningMarathonProgram`],description:`EF60'`},{name:`RunMotion - 3*(6'/2')`,date:`2025-03-10`,duration:52,distance:9.89,tags:[V.sport,V.running,V.first],programs:[`runningMarathonProgram`],description:`EF20'
3*6' R2'
RC5'`},{name:`Marathon - Test Cooper`,date:`2025-02-22`,duration:50,distance:9.92,tags:[V.sport,V.running,V.test],programs:[`runningMarathonProgram`],description:`Echauffement prépa Cooper + test Cooper (12' distance max)
Objectif : vérifier le niveau de course à pied avant d'attaquer la préparation marathon.
Résultat : 2750m`}],eu=[{name:`Triathlon - Natation - Test final`,date:`2026-10-24`,duration:23,distance:1.2,tags:[V.sport,V.swimming,V.test],programs:[`triathlonIronmanProgram`],description:`Dernière séance de natation pour clore l'arc triathlon, avec un test 1000m pour voir l'évolution.

Test précédent du 07/10/25 : 22'58"
Test actuel : 18'29"

Une vraie progression durant l'année, la plus signifiante des 3 sports.`},{name:`Triathlon - BAYMAN - Natation`,date:`2026-10-10`,duration:68,distance:3.8,tags:[V.sport,V.swimming,V.competition,V.last],programs:[`triathlonIronmanProgram`],description:`Enfin le jour J !
Départ de la natation à 7h45, de nuit et sans avoir le droit de se tremper avant
Heureusement, l'eau est à 15°C, plutôt bonne pour la saison.
2 boucles de 1900m à faire, donc 4 belles lignes droites, pas compliqué au niveau du balisage.
Les sensations sont au top, le rythme est pris rapidement, aucun problème sur cette partie sauf le soleil qui se lève sur la dernière longueur et qui brûle la rétine`},{name:`Triathlon - Natation - Mise au point`,date:`2026-10-05`,duration:42,distance:2.2,tags:[V.sport,V.swimming,V.last],programs:[`triathlonIronmanProgram`],description:`Toute dernière séance de natation du programme. Enfin !
Il restera une séance à faire de test 1000m pour comparer les débuts à maintenant, mais dans quelques semaines après avoir récupéré de la compet.
Ce que j'en retiens : la natation c'est vraiment un sport génial, on récupère mieux qu'en course à pied car il n'y a aucun choc, on finit juste les séances fatigué (et déjà propre 😊)
La sensation de nage est vraiment agréable, et on peut vraiment se mettre dans sa bulle pour la séance parfois.
MAIS tout ça est contrebalancé par des contraintes vraiment pénibles :
- il faut se rendre sur place
- ça demande un abonnement à la piscine
- les séances peuvent passer de géniales à médiocres juste parce que 2-3 guignols ne se mettent pas sur les bonnes lignes
- avec 4-5 personnes sur la même ligne c'est le bordel
- les horaires d'ouverture peuvent être vraiment chiants (peu de dispo ou changements réguliers)
- la nage en eau libre en lac vu la qualité des eaux c'est pas top
- la nage en eau libre en mer ça dépend de la marée, de la météo et ça provoque des brûlures avec les frottements (sans parler de la terreur de nager sans voir le fond à imaginer les monstres marins aux aguets)
- l'adaptabilité pour d'autres défis est nulle (les compets de vitesse sont sans intérêt parce qu'il faut être meilleur que les autres, aucun intérêt quand on veut se battre soi-même, et les compet de nage en eau libre c'est trop cool, mais après ? Il n'y a pas trop d'autres formats existants)

Malgré tout les défauts, les qualités en font vraiment un sport génial à découvrir

Warm up
400 m @ 02:36-02:59 sec/100m
8x(25m rattrapé+ 25m Crawl) continu

Active
600 m @ 02:19-02:36 sec/100m
avec variation d'allure 50m Souple + 50m allure Course

Active
800 m @ 02:12-02:27 sec/100m
4x200m récup 20sec allure course mais les 10 premiers coups de bras très vite.

Cool Down
400 m @ 02:36-02:59 sec/100m
Souple amplitude`},{name:`Triathlon - Natation - 3300 avec 5x400`,date:`2026-10-03`,duration:63,distance:3.3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 02:59-03:28 sec/100m
4x (25 crawl souple - 25 doigt surface - 25 crawl souple - 25 brasse)

Répéter 5 fois
Hard
400 m @ 01:54-02:19 sec/100m
50m vite puis 300 allure course puis 50 vite, récup 25sec
Easy
100 m @ 02:59-03:28 sec/100m

Active
200 m @ 02:12-02:27 sec/100m
4x (25 crawl- 25 sighting)

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - 10x200+6x100`,date:`2026-10-02`,duration:69,distance:3.4,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Reprise des entrainements classiques de natation, après 1 semaine de pause covid et une semaine sans entrainement pour préparer l'Aquamuros.
Et ça pique, pas la séance (enfin si, aussi !) mais la reprise des cours de natation, donc on repasse de 4 à 2 lignes de nage, et début d'année oblige, les nouveaux nageurs motivés sont là aussi, donc c'est le bordel à 7-8 par ligne

Warm up
600 m @ 02:59-03:47 sec/100m
- 200 (2x (50 crawl rattrapé- 50 crawl normal))
- 200 (2x (50 jambes crawl - 50 crawl))
- 200 (2x (50 dos- 50 brasse))

Active 10x200
2000 m @ 02:10-02:25 sec/100m
10x200 allure iron récup 15 sec

Recovery
200 m @ 02:56-03:32 sec/100m
souple

Active 6x100
600 m @ 01:58-02:10 sec/100m
6x100 vite récup 15 sec

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - Aquamuros !`,date:`2026-09-20`,duration:185,distance:8.4,tags:[V.sport,V.swimming,V.competition],programs:[`triathlonIronmanProgram`],description:`Pour cette dernière semaine d'effort avant l'affûtage, j'ai remplacé les 3 séances de natation par une seule séance : l'Aquamuros.
Une compétition de nage en eau libre de 10km le long des remparts de Saint-Malo.
Bien que je ne soit pas entrainé pour ce genre de compétition, c'est à peu près le volume hebdomadaire de natation du programme.
Au programme de la compétition : 2 boucles de 5km, qui sont remplacées à la dernière minute par 4 boucles de 2.5km (ça me va, je n'avais pas pensé au ravito à prendre en nageant, alors revenir à terre tous les 2.5km ça permet de prendre un ravito à chaque passage à terre)
L'eau est à 19.3°C, mais surprise du jour, la météo n'est pas clémente, le temps est nuageux mais il y a une houle qui a transformé le parcours en épreuve de chaque instant. Sur les 2.5km, il y a 500m de calme autour du passage à terre, mais arrivé au large, les vagues sont vraiment pénibles, c'est galère pour trouver un rythme, pour voir les bouées, pour garder le cap, pour ne pas boire la tasse, en bref c'est chiant.
Les organisateurs prennent la décision de raccourcir l'épreuve aux vues des conditions difficiles, et c'est 3 boucles sur les 4 qui seront réalisées pour tous les concurrent.
Comme la montre n'était pas autorisée, je l'ai habilement dissimulée dans le maillot 🤫mais du coup je ne sais pas ce qui s'est passé mais le tracé a foiré (épaisseur maillot/combi qui a fait foiré le GPS ?)
La distance est plus ou moins la bonne, les 3 boucles font 7.5km et avec les dérives dues aux vagues j'ai sûrement fait du rab.
Au final, une super première expérience de nage en compétition malgré des conditions de nages difficiles. A retenter sur un 10km en lac peut être pour voir.

Résultat :
- Général : 62/82 (11 abandons)
- Catégorie (Maitre 1/2) : 37/62 (bug ? je compte 37/52 sur la liste globale)
- Temps : 2h55'28"`},{name:`Triathlon - Natation - 2000 non stop!!! ou plus en open water si possible`,date:`2026-09-12`,duration:39,distance:2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Active
2000 m @ 02:10-02:22 sec/100m`},{name:`Triathlon - Natation - 5x500 Rechercher la glisse`,date:`2026-09-12`,duration:48,distance:2.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
500 m @ 02:56-03:32 sec/100m
10x(25m rattrapé devant- 25m crawl ) 15 sec de récup

Active
1500 m @ 02:16-02:29 sec/100m
3x500 focus sur la glisse faire le moins de mouvements possible tout en gardant une bonne vitesse, récup 45sec ( 1er en plaquettes, le 2eme en pullbuoy+plaquettes, le 3eme avec palmes)

Cool Down
500 m @ 02:56-03:32 sec/100m`},{name:`Triathlon - Natation - 600+4x200+6x100`,date:`2026-09-05`,duration:88,distance:4.4,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Répéter 6 fois
Warm up
50.0 m @ 02:36-02:59 sec/100m
Recup
50.0 m @ 02:59-03:28 sec/100m
brasse

Educatif
200 m @ 03:12-03:47 sec/100m
4x(25m crawl-25m educ pouce le long du corps)

Active
600m plaquette +pull (300m vite/ 300m souple)
600 m @ 01:58-02:05 sec/100m

récup
100 m @ 02:27-02:47 sec/100m

Répéter 4 fois
Simulation de départ
200 m @ 01:52-02:00 sec/100m
Allure IM
200 m @ 02:08-02:16 sec/100m
Facile
50.0 m @ 02:27-02:47 sec/100m

Répéter 6 fois
Hard
100 m @ 01:44-01:54 sec/100m vite
récup
50.0 m @ 02:27-02:47 sec/100m

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - Souple facile`,date:`2026-09-03`,duration:47,distance:2.4,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
300 m @ 69-86 bpm
souple

Active
400 m @ 120-138 bpm
8x50 (25 educ poings fermés - 25 crawl)

Active
1200 m @ 120-138 bpm
4x300m palmes Glisse-amplitudes

Active
300 m @ 120-138 bpm
6x50 (25 educ pouce le long du corps 25 crawl)

Cool Down
200 m @ 69-86 bpm
souple`},{name:`Triathlon - Natation - Effort de course sur 5x300`,date:`2026-08-31`,duration:56,distance:2.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`C'est la fin des vacances scolaires, et ça se voit.
Tous ceux qui ont abusé sur la bouffe/boisson/farniente se motivent à reprendre le sport, c'est donc le retour des lignes à 4/5/6 personnes.
Heureusement, il ne reste qu'un mois et demi dans ces conditions avant l'épreuve finale

Warm up
400 m @ 02:59-03:28 sec/100m
4x100 (75 crawl +25 doigt surface)

Répéter 2 fois
Hard
50.0 m @ 01:44-01:48 sec/100m Crawl Vite
Easy
50.0 m @ 02:47-02:59 sec/100m

Répéter 5 fois
Hard
300 m @ 02:08-02:19 sec/100m
#1 - Plaquettes
#2 - Pullbuoy
#3 - Pullbuoy + plaquettes
#4 - Sans matériel
#5 - Pullbuoy
Easy
100 m @ 02:59-03:28 sec/100m

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - Simulation de longue Distance`,date:`2026-08-29`,duration:80,distance:4.1,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
200 m @ 03:04-03:28 sec/100m

Active
1800 m @ 02:13-02:32 sec/100m

Récupération
100 m @ 03:04-03:28 sec/100m

Active
1800 m @ 02:13-02:32 sec/100m

Cool Down
200 m @ 03:04-03:28 sec/100m`},{name:`Triathlon - Natation - 3x300+3x100+6x50`,date:`2026-08-28`,duration:53,distance:2.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
300 m @ 02:59-04:10 sec/100m
3x100 (25 battements de jambes, 25 crawl, 25 toucher épaules, 25 crawl) 20 sec récup

Active
900 m @ 02:13-02:29 sec/100m
3x300 effort de course avec 30 sec de récup
#1 en plaquettes et pullbuoy
#2 en plaquettes
#3 crawl

Récupération
100 m @ 02:27-02:47 sec/100m

Active
600 m @ 02:08-02:22 sec/100m
6x100 juste au dessus de votre vitesse de course, avec 20 sec de récup
#1-2 en plaquettes et pullbuoy
#3-4 en plaquettes
#3 crawl

Récupération
100 m @ 02:27-02:47 sec/100m

Active
300 m @ 01:58-02:08 sec/100m
6x 50 max, avec 20 sec de récup

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - 2x5x200`,date:`2026-08-25`,duration:46,distance:2.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
300 m @ 02:59-03:28 sec/100m
- 100 crawl
- 200 respiration devant (sighting)

1000 m @ 02:13-02:29 sec/100m
5x200 pull+plaquettes récup 25sec allure 70.3

1000 m @ 02:10-02:25 sec/100m
5x200 palmes récup 25sec focus technique

Cool Down sauf crawl.
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - 4x400`,date:`2026-08-23`,duration:44,distance:2.2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Echauffement sans matériel
400 m @ 02:36-02:59 sec/100m
4x(75crawl+25 brasse)

Pullbuoy, recup 1min
400 m @ 01:49-01:59 sec/100m

Plaquettes, recup 1min
400 m @ 01:49-01:59 sec/100m

Palmes, recup 1min
400 m @ 01:49-01:59 sec/100m

Crawl complet sans matériel, recup 1min
400 m @ 01:49-01:59 sec/100m
Prise de temps

Cool Down
200 m @ 02:36-02:59 sec/100m`},{name:`Triathlon - Natation - 8x200 + 6x50`,date:`2026-08-20`,duration:78,distance:3.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Crawl souple focus technique
600 m @ 02:59-03:28 sec/100m

Active
2400 m @ 02:13-02:32 sec/100m
12x200 recup 20 sec
allure course

Active
500 m @ 01:49-01:59 sec/100m
10x50m 25 fond 25 souple récup 10sec

Cool Down
300 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - Amplitude-Appuis`,date:`2026-08-18`,duration:67,distance:3.2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 02:44-02:56 sec/100m
8x50 25 crawl 25 brasse

Active
400 m @ 02:22-02:32 sec/100m
- 4x50 25 Educ poings fermés, 25 crawl souple Récup:10sec
- 200 crawl amplitude

Active
400 m @ 02:12-02:27 sec/100m
- 4x50 25 Educ doigts surface, 25 crawl souple Récup:10sec
- 200 crawl amplitude

Active
600 m @ 02:12-02:27 sec/100m
- 4x50 25 Educ grand chien, 25 crawl souple Récup:10sec
- 400 crawl amplitude

Active
600 m @ 02:05-02:19 sec/100m
- 4x50 25 Waterpolo, 25 crawl souple Récup:10sec
- 400 crawl amplitude

Active
600 m @ 02:19-02:36 sec/100m
- 4x50 25 petit chien, 25 crawl souple Récup:10sec
- 400 crawl amplitude

Cool Down
200 m @ 02:36-02:56 sec/100m
souple récup`},{name:`Triathlon - Natation - Séance libre`,date:`2026-08-15`,duration:147,distance:6.7,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Plutôt que de faire les 3 séances tranquilles prévues pour la semaine (pour un total de 6000m), je tente le tour complet de l'Île Grande.
Avec un coefficient de 101 et une pleine mer à 9h, c'est le moment idéal.
La première partie, une fois passée la pointe ouest, c'est compliqué, c'est le passage au large et avec des creux de 1m environ, pas top pour nager. Sans parler du fait que c'est terrifiant de ne pas voir le fond en nageant 😰
Arrivé à la pointe de la LPO, je me rends compte que je fonce vers les rochers qui affleurent et avec les vagues c'est suicidaire de passer par là, c'est pour ça que ça repique vers le nord soudainement pour contourner le danger.
Ensuite c'est un peu plus calme, les vagues ne sont plus de côté mais légèrement de dos jusqu'à la base nautique. Et passé la base, c'est le calme plat jusqu'au bout.
J'avais une bouée avec de l'eau et des gels pour tenir l'effort, et un kayak qui me suivait pour la sécu (même si on s'est perdus de vue au large avec la houle 😅)
Au total 6700m tranquille, qui se sont très bien passés, parfois avec le courant qui porte et parfois dans le nez, mais pas de difficulté majeure et pas d'épuisement durant la sortie (un gros coup de fatigue dans l'après-midi quand même)`},{name:`Triathlon - Natation - 2000 non stop!!!`,date:`2026-08-08`,duration:56,distance:2.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 02:32-03:28 sec/100m
25 crawl - 25 rattrapé devant - 25 crawl - 25 waterpolo

Active
2000 m @ 02:10-02:22 sec/100m

Cool Down
400 m @ 02:32-03:28 sec/100m
souple`},{name:`Triathlon - Natation - Mixte`,date:`2026-08-05`,duration:59,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
300 m @ 02:36-02:59 sec/100m
3x(crawl /touché épaule / crawl / brasse)

Travail respiration
300 m @ 02:36-02:59 sec/100m
respiration 3/5/7/9 /...max et recommencer

Active
400 m @ 01:49-01:59 sec/100m
4 x 100: Crawl vite, récup 20sec

Active
400 m @ 01:49-01:59 sec/100m
8x 50 : 1-3-5-7 en jambes avec pull devant comme une planche + 2-4-6-8 en bras pull-buoy., récup 20sec

Active
400 m @ 01:49-01:59 sec/100m
400m palmes - objectif : allonger la glisse

Active
1000 m @ 01:49-01:59 sec/100m
5 x 200 Crawl plaquettes allure récup 20sec

Cool Down
200 m @ 02:36-02:59 sec/100m`},{name:`Triathlon - Natation - 4x100+3x100+2x100 vite`,date:`2026-08-03`,duration:63,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
800 m @ 02:59-03:28 sec/100m
- 200 souple
- 3x100 (25 bras droit 25 crawl 25 bras gauche 25 crawl)
- 6x50 (25 pouce le long du corps 25 crawl )

Active
400 m @ 02:32-02:44 sec/100m
- 400 palmes

Active
400 m @ 02:22-02:32 sec/100m
- 4x100 vite récup 15sec

Active
300 m @ 02:32-02:44 sec/100m
- 300 pullbuoy faire le moins de mouvements possible, rechercher la glisse

Active
300 m @ 02:13-02:22 sec/100m
-3 x100 vite récup 15sec

Active
300 m @ 02:32-02:44 sec/100m
- 300 pullbuoy faire le moins de mouvements possible, rechercher la glisse

Active
300 m @ 02:05-02:13 sec/100m
- 3x100 vite récup 15sec

Cool Down
200 m @ 02:59-03:28 sec/100m
souple en brasse`},{name:`Triathlon - Natation - 4x500 + 8x(50+150)`,date:`2026-08-01`,duration:87,distance:4.2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Echauffement
400 m @ 02:36-02:56 sec/100m
4x(75 crawl+25 brasse)

Pullbuoy, recup 1min
500 m @ 02:05-02:32 sec/100m

Plaquettes, recup 1min
500 m @ 02:05-02:32 sec/100m

Palmes, recup 1min
500 m @ 02:05-02:32 sec/100m

Crawl complet sans matériel, recup 1min
500 m @ 02:05-02:32 sec/100m

Répéter 8 fois
Hard
50.0 m @ 01:46-01:52 sec/100m
Easy
150 m @ 02:56-03:32 sec/100m

Cool Down
200 m @ 02:36-02:56 sec/100m`},{name:`Triathlon - Natation - 20x100!!!`,date:`2026-07-31`,duration:73,distance:3.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 02:59-03:28 sec/100m
2x200 ( 50 crawl souple - 100 rattrapé -50crawl vite)

Warm up
400 m @ 02:59-05:12 sec/100m
4x100 (50 battements jambes pull devant bras tendus +50 amplitude pull entre les jambes)

Active 20x100 effort Iron
2000 m @ 02:12-02:27 sec/100m
20x100 récup 15 sec
#1-5 en pull buoy
#6-10 en pull+ plaquettes
#11-15 en palmes
#16-20 en crawl

Recovery
100 m @ 02:56-03:32 sec/100m

Active
400 m @ 01:49-01:59 sec/100m
8x50 récup 30sec vitesse max

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - Mixte avec test de 400 en amplitude`,date:`2026-07-28`,duration:74,distance:3.6,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
300 m @ 02:59-03:28 sec/100m
2x150 (crawl/dos/brasse par 50m)

Warm up
100 m @ 03:47-04:38 sec/100m

Répéter 4 fois
Hard
400 m @ 01:58-02:13 sec/100m
1. Pull - 2. Pull + plaquettes - 3. Palmes - 4. Palmes + plaquettes
Easy
100 m @ 01:52-02:05 sec/100m

Recovery
100 m @ 02:56-03:32 sec/100m

Active
400 m @ 02:13-02:32 sec/100m
prise chrono

Recovery
100 m @ 02:56-03:32 sec/100m

Active
400 m @ 02:13-02:32 sec/100m
8x50 (25 pullbuoy, puis 25 jambes pull comme une planche)

Cool Down
200 m @ 03:32-04:26 sec/100m`},{name:`Triathlon - Natation - Séance libre`,date:`2026-07-25`,duration:107,distance:5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Les 3 prochaines semaines (dont celle-ci) sont focus natation, mais je n'étais vraiment pas en forme jeudi vendredi.
Plutôt que de faire 2 séances natation le même jour, je tente une séance longue, un 5000m en longeant la côte, parce que c'est mieux en cas de problème d'avoir le bord pas trop loin et aussi parce que quand je nage sans voir le fond c'est chiant et un peu flippant aussi 😰
Un vrai bonheur cette séance, rythme tranquille, beau temps, pas trop de vagues, juste la séance parfaite quoi 😊`},{name:`Triathlon - Natation - Effort de course sur 4x300`,date:`2026-07-22`,duration:65,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 02:59-03:28 sec/100m
4x100 (75 crawl +25 touché épaules)

Warm up
200 m @ 02:47-03:12 sec/100m
4x(25 battements de jambes + 25 crawl)

Répéter 4 fois
Hard
300 m @ 01:49-01:59 sec/100m Allure course
#1 plaquettes, #2 pull, #3 pull+plaquette, #4 sans materiel
Easy
100 m @ 02:27-02:47 sec/100m

Répéter 6 fois
Hard
50.0 m @ 01:46-01:49 sec/100m Crawl Vite
Easy
50.0 m @ 02:27-02:47 sec/100m

Cool Down
200 m @ 02:36-02:56 sec/100m`},{name:`Triathlon - Natation - 10x50 + 4x200`,date:`2026-07-18`,duration:51,distance:2.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 03:32-04:26 sec/100m
4x100m (#1 crawl/#2 brasse/#3 dos/#4 crawl) récup 15 sec

Active
500 m @ 02:13-02:32 sec/100m
10x50 crawl +plaquettes récup 15 sec

Recovery
100 m @ 02:56-03:32 sec/100m

Active
800 m @ 02:13-02:32 sec/100m
4x200 amplitude, récup 20 sec

Recovery
100 m @ 02:56-03:32 sec/100m

Active
400 m @ 02:13-02:32 sec/100m
400 pull+ plaquettes, effort course

Cool Down
200 m @ 03:32-04:26 sec/100m`},{name:`Triathlon - Natation - Amplitude 3x600`,date:`2026-07-14`,duration:59,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
600 m @ 02:59-03:28 sec/100m
6x100m (25 brasse-75crawl)

Active
600 m @ 02:13-02:32 sec/100m
Palmes amplitude

Active
600 m @ 02:05-02:22 sec/100m
Pullbuoy amplitude

Active
600 m @ 01:58-02:13 sec/100m
Plaquettes amplitude

Cool Down
600 m @ 02:59-03:28 sec/100m
Crawl focus technique`},{name:`Triathlon - Natation - 10x400!!!!`,date:`2026-07-11`,duration:77,distance:4,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 02:32-02:56 sec/100m
400(50 crawl- 50 éduc) continu

Active
3200 m @ 01:46-02:13 sec/100m
8x400m récup 25sec
#1-2 : en crawl #3-4 : en pull #5-6 : en pull+plaquettes #7-8 : en palmes

Cool Down
400 m @ 02:32-02:56 sec/100m
amplitude`},{name:`Triathlon - Natation - 4x300 et 2x400`,date:`2026-07-09`,duration:67,distance:3.3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
800 m @ 02:59-03:28 sec/100m
8x (75 crawl+ 25 doigts surface) récup 10 sec

Active
1200 m @ 02:13-02:32 sec/100m
4x300 , 2 en pull, 2 en plaquettes, récup 20sec

Recovery
100 m @ 02:56-03:32 sec/100m

Active
200 m @ 04:10-05:12 sec/100m
battements jambes avec palmes

Active
800 m @ 02:13-02:32 sec/100m
2x400 le premier en palmes le second palmes +plaquettes, récup 30sec

Cool Down
200 m @ 02:59-03:47 sec/100m
dos`},{name:`Triathlon - Natation - de plus en plus vite!!!!`,date:`2026-07-06`,duration:76,distance:3.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 02:59-03:28 sec/100m

Active
800 m @ 02:13-02:32 sec/100m
en crawl amplitude (prise de chrono)

Active
800 m @ 02:05-02:22 sec/100m
2x400 pull récup 25 sec

Active
800 m @ 01:58-02:13 sec/100m
4x200 pull+plaquettes récup 20sec

Active
800 m @ 01:52-02:05 sec/100m
8x100 palmes plaquettes récup 15 sec

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - Force!!!`,date:`2026-07-04`,duration:79,distance:3.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 02:59-03:28 sec/100m
4x100 crawl
#1 2x(25 poings fermés 25 crawl)
#2 2x(25 rattrapé devant 25 crawl)
#3 dégressif (partir à fond et finir souple)
#4 souple

Active
800 m @ 02:05-02:44 sec/100m
4x200 (50 allure course, 150 souple) récup 15 sec

Active
400 m @ 02:22-02:32 sec/100m
400 pull et plaquettes respiration 5 mouvements

Active
600 m @ 02:05-02:44 sec/100m
3x200 avec Pull (100 allure course, 100 souple) récup 15 sec

Active
400 m @ 02:22-02:32 sec/100m
400 pull et plaquettes respiration 5, 7 mouvements

Active
400 m @ 02:05-02:44 sec/100m
2x200 avec Pull et plaquettes (150 allure course, 50 souple) récup 15 sec

Active
400 m @ 02:22-02:32 sec/100m
400 pull et plaquettes respiration 5, 7, 9 mouvements

Active
200 Vitesse max
200 m @ 01:58-02:22 sec/100m

Cool Down
200 m @ 02:59-03:28 sec/100m brasse, dos`},{name:`Triathlon - Natation - Respi!!!!`,date:`2026-07-03`,duration:66,distance:3.2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
800 m @ 02:59-03:28 sec/100m
4x200 : 100crawl+50dos+50brasse, récup 15 sec

Active
800 m @ 02:13-02:32 sec/100m
2x400 crawl respi 3, 5, 7, 9,...3, 5, 7, 9,... mouvements, récup 20sec

Recovery
100 m @ 02:56-03:32 sec/100m

Active
800 m @ 02:13-02:32 sec/100m
4x200 pull+plaquettes respi 2 ou 4 mouvements, récup 15 sec
#1-3 respi à droite #2-4 respi à gauche

Recovery
100 m @ 02:56-03:32 sec/100m

Active
400 m @ 02:13-02:32 sec/100m
4x(25 crawl -25 doigts surface- 25 crawl- 25 sighting récup 15 sec

Cool Down
200 m @ 02:59-03:28 sec/100m Brasse`},{name:`Triathlon - Natation - 10x100 + 8x100 + 6x100`,date:`2026-06-29`,duration:60,distance:3.4,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
800 m @ 02:59-03:28 sec/100m
8x100m: (25 poings fermés+25 crawl+25 touché épaule+25 crawl) récup 15sec

Active
1000 m @ 02:13-02:32 sec/100m
10x100m palmes récup 15sec

Active
800 m @ 02:13-02:32 sec/100m
8x100m pullbuoy récup 15sec

Active
600 m @ 02:13-02:32 sec/100m
6x100m plaquettes récup 15sec

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Tribreizh - Natation`,date:`2026-06-21`,duration:35,distance:1.9,tags:[V.sport,V.swimming,V.competition],programs:[`triathlonIronmanProgram`],description:`Premier triathlon L, Half-Ironman ou 70.3 selon les préférences.
Partie natation de 1900m vraiment très bien, dans une eau à 22.7°C, un vrai plaisir.
Pas de grosse différence niveau difficulté avec les 1500m d'un M, mais c'est quand même plus simple de trouver son rythme de croisière dans une eau à 22 plutôt qu'à 15°C 😊
Temps officiel : 35'00"`},{name:`Triathlon - Natation - Nage libre`,date:`2026-06-20`,duration:59,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Séance compliquée, obligé de faire demi-tour sur le trajet pour aller à Bréquigny parce que j'ai oublié ma montre à charger pour demain, une fois sur place parking blindé parce qu'un évènement sportif a lieu sur le terrain à côté de la piscine, et dans la piscine le bassin intérieur de réservé par une association pour les jeunes. Et la piscine extérieure est noire de monde.
Mais grave stylée la piscine extérieure aussi, déjà c'est 50m aussi et en plus tout est en métal, ça chauffe bien avec le soleil comme ça (c'est chauffé aussi en plus mais à moindre coût comme ça).
Vraiment Bréquigny c'est la meilleure piscine de Rennes !

Séance de 2900m prévue, mais la veille du triathlon je préfère faire un 3000m pullbuoy détente.`},{name:`Triathlon - Natation - 3800 souple Focus sur sa technique`,date:`2026-06-15`,duration:78,distance:3.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`8x50m 2 nages récup 15 sec
400 m @ 02:36-02:59 sec/100m

4x(25m crawl-25m pouce le long du corps)
200 m @ 02:27-02:47 sec/100m

Répéter 2 fois
600m plaquette +pull (300m vite/ 300m souple)
300 m @ 01:49-01:59 sec/100m
300 m @ 02:27-02:47 sec/100m

Répéter 3 fois
3x400 ( 200m vite / 200m souple)
200 m @ 01:49-01:59 sec/100m
200 m @ 02:27-02:47 sec/100m

Répéter 6 fois
6x(100m à fond / 100m souple poings fermés) 15sec rest
100 m @ 01:49-01:59 sec/100m
100 m @ 02:27-02:47 sec/100m

Cool Down
200 m @ 02:36-02:56 sec/100m`},{name:`Triathlon - Natation - 2x4x200 (+100m chrono sur vitesse lente)`,date:`2026-06-13`,duration:53,distance:2.6,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
500 m @ 02:59-03:28 sec/100m
- 100 crawl
- 200 respiration devant (sighting)
- 200 : 4x(25 poings fermés 25 crawl)

4x200 pull+plaquettes récup 25sec allure 70.3
800 m @ 02:13-02:25 sec/100m

Recovery
200 m @ 02:56-03:32 sec/100m

Amplitude
4x200 palmes récup 25sec focus technique
800 m @ 02:13-02:25 sec/100m

Cool Down
100 m @ 02:59-03:28 sec/100m

Cool Down sauf crawl.
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - Turbo !!! en allure`,date:`2026-06-12`,duration:56,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Petites erreurs sur les étapes, je devais valider tous les 50m pour passer à l'étape suivantes mais soit j'ai oublié soit c'était trop chiant (avec les plaquettes surtout)

Warm up
300 m @ 02:59-03:28 sec/100m
3x100m récup 15 sec #1 souple amplitude #2 moyen #3 vite

Warm up
200 m @ 02:59-03:28 sec/100m
4x50 , 25 poings fermés 25 souple, départ à 1 m du bord ( sur le T), récup 15 sec

Montée en puissance en 6 étapes
300m progressif
50.0 m @ 02:27-02:47 sec/100m
50.0 m @ 02:17-02:34 sec/100m
50.0 m @ 02:09-02:24 sec/100m
50.0 m @ 02:01-02:14 sec/100m
50.0 m @ 01:55-02:06 sec/100m
50.0 m @ 01:49-01:59 sec/100m

Active
200 m @ 02:05-02:22 sec/100m
150 m @ 02:27-03:12 sec/100m
50.0 m @ 01:58-02:13 sec/100m max

Montée en puissance en 6 étapes
300m avec pullbuoy progressif
50.0 m @ 02:27-02:47 sec/100m
50.0 m @ 02:17-02:34 sec/100m
50.0 m @ 02:09-02:24 sec/100m
50.0 m @ 02:01-02:14 sec/100m
50.0 m @ 01:55-02:06 sec/100m
50.0 m @ 01:49-01:59 sec/100m

Active
200 m @ 02:05-02:22 sec/100m
150 m @ 02:27-03:12 sec/100m
50.0 m @ 01:58-02:13 sec/100m vite

Montée en puissance en 6 étapes
300m avec Pull et plaquettes progressif
50.0 m @ 02:27-02:47 sec/100m
50.0 m @ 02:17-02:34 sec/100m
50.0 m @ 02:09-02:24 sec/100m
50.0 m @ 02:01-02:14 sec/100m
50.0 m @ 01:55-02:06 sec/100m
50.0 m @ 01:49-01:59 sec/100m

Active
200 m @ 02:05-02:22 sec/100m
150 m @ 02:27-03:12 sec/100m
50.0 m @ 01:58-02:13 sec/100m

Cool Down
200 m @ 02:59-03:28 sec/100m Souple`},{name:`Triathlon - Natation - 2x(200+2x100+4x50)`,date:`2026-06-11`,duration:55,distance:3.2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Je me dis que pour une fois je vais aller à la piscine le soir pour changer, mais seul le bassin ludique est ouvert. Heureusement, il y a une ligne d'eau de réservée dedans pour les nageurs.
Soit j'ai fais la meilleure séance de ma vie, soit la ligne d'eau fait moins de 25m (c'est la deuxième option, elle doit faire 20m, je n'avais pas le même nombre de mouvements de bras par longueur)

Warm up
600 m @ 02:59-03:28 sec/100m
- 200 souple crawl
- 200 palmes progressif (finir vite)
- 4x50 (25 toucher épaule 25 crawl)

Corps de séance
1200 m @ 02:13-02:44 sec/100m
- 200 crawl max
- 200 crawl souple
- 2 x 100 crawl max
- 200 crawl souple
- 4 x 50 crawl max
- 200 crawl souple

Corps de séance avec matériel
1200 m @ 02:13-02:44 sec/100m
- 200 crawl max palmes
- 200 crawl souple palmes
- 2 x 100 crawl max plaquettes
- 200 crawl souple plaquettes
- 4 x 50 crawl max palmes + plaquettes
- 200 crawl souple palmes + plaquettes

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Triathlon de la Côte de Granit rose - Natation`,date:`2026-06-07`,duration:28,distance:1.68,tags:[V.sport,V.swimming,V.competition],programs:[`triathlonIronmanProgram`],description:`2ème triathlon M, cette fois-ci à domicile !
Pour la natation, la différence c'est que cette fois-ci c'est en mer, donc vagues, courant, eau salée et surtout 10°C de moins 🥶
Difficile de trouver le rythme au début, il aura fallu près de 500m pour bien se caler et se faire plaisir ensuite.
Il faut jongler entre les vagues (pas trop violentes ça va) et les bouées d'amarrage mais une bonne expérience !

Temps natation : 27'12"`},{name:`Triathlon - Natation - 2x5x200`,date:`2026-06-06`,duration:67,distance:3.4,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
500 m @ 02:59-03:28 sec/100m
- 100 crawl
- 200 respiration devant (sighting) tous les 3 cycles de respi
- 200 : 4x(25 doigts surface 25 crawl)

5x200 pull+plaquettes récup 25sec allure 70.3
1000 m @ 02:13-02:29 sec/100m

Recovery
400 m @ 02:56-03:32 sec/100m Amplitude

5x200 palmes récup 25sec focus technique
1000 m @ 02:13-02:29 sec/100m

Cool Down
500 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - 10x200 + 8x50`,date:`2026-06-01`,duration:67,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Crawl souple focus technique
400 m @ 02:59-03:28 sec/100m

10x200 recup 20sec
2000 m @ 02:13-02:29 sec/100m

Recovery
100m @ 02:56-03:32 sec/100m

8x50m 25 fond 25 souple récup 10sec
400 m @ 01:58-02:10 sec/100m

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - Progressif`,date:`2026-05-31`,duration:64,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
600 m @ 02:59-03:28 sec/100m
6x100
- 50 crawl
- 25 waterpolo
- 25 doigts surface, R:15sec

Montée en puissance en 4 étapes
Crawl
100 m @ 02:36-02:59 sec/100m
100 m @ 02:19-02:36 sec/100m
100 m @ 02:05-02:19 sec/100m
100 m @ 01:54-02:05 sec/100m

Montée en puissance en 4 étapes
Plaquettes
100 m @ 02:36-02:59 sec/100m
100 m @ 02:19-02:36 sec/100m
100 m @ 02:05-02:19 sec/100m
100 m @ 01:54-02:05 sec/100m

Montée en puissance en 4 étapes
Palmes + plaquettes
100 m @ 02:36-02:59 sec/100m
100 m @ 02:19-02:36 sec/100m
100 m @ 02:05-02:19 sec/100m
100 m @ 01:54-02:05 sec/100m

Montée en puissance en 4 étapes
Pullbuoy
100 m @ 02:36-02:59 sec/100m
100 m @ 02:19-02:36 sec/100m
100 m @ 02:05-02:19 sec/100m
100 m @ 01:54-02:05 sec/100m

Montée en puissance en 4 étapes
Crawl
100 m @ 02:36-02:59 sec/100m
100 m @ 02:19-02:36 sec/100m
100 m @ 02:05-02:19 sec/100m
100 m @ 01:54-02:05 sec/100m

Cool Down
400 m @ 02:59-03:28 sec/100m
8x50
25 dos
25 brasse`},{name:`Triathlon - Natation - 2x(200+2x100+4x50)`,date:`2026-05-30`,duration:83,distance:3.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Passage à la piscine de Bréquigny et ses couloirs de 50m, le bonheur.
Vraiment cette piscine est trop bien, dommage qu'elle soit si loin

Warm up
900 m @ 02:59-03:28 sec/100m
- 300 souple crawl
- 300 palmes progressif (finir vite)
- 6x50 (25 touché épaule/25 crawl)

Corps de séance
1200 m @ 02:13-02:44 sec/100m
- 200 crawl max
- 200 crawl souple
- 2 x 100 crawl max
- 200 crawl souple
- 4 x 50 crawl max
- 200 crawl souple

Corps de séance avec matériel
1200 m @ 02:13-02:44 sec/100m
- 200 crawl max palmes
- 200 crawl souple palmes
- 2 x 100 crawl max plaquettes
- 200 crawl souple plaquettes
- 4 x 50 crawl max palmes + plaquettes
- 200 crawl souple palmes + plaquettes

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - Séance libre écourtée`,date:`2026-05-25`,duration:43,distance:1.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 1800/3200

En arrivant dans la piscine, j'ai hésité à repartir.
Je n'ai jamais vu autant de monde, on aurait dit les photos des plages au Japon noires de monde. Je ne comprends pas comment ça peut être autorisé légalement, si quelqu'un a un problème le maître-nageur ne peut pas intervenir il ne peut même pas circuler !
Le problème, c'est que l'espace nageur était limité à 2 lignes, et qu'elles étaient blindées aussi.
J'ai abandonné l'idée de faire la séance prévue pour faire une séance chill, mais il y avait tellement de monde et tellement de gens qui ne respectaient pas les règles sur la ligne que j'ai écourté la séance.
Put*** de canicule ! 😡`},{name:`Triathlon - Triathlon de Brocéliande - Natation`,date:`2026-05-24`,duration:29,distance:1.6,tags:[V.sport,V.swimming,V.competition],programs:[`triathlonIronmanProgram`],description:`Premier triathlon officiel, un M.
Grosse chaleur pour l'épreuve, début de la canicule.

Eau à 24.4°C, combi interdite à 24.5°C, parfait 👌
Le briefing de 10 minutes pour les consignes en plein cagnard alors que tout le monde est en combi ça pique.
Le départ tout le monde en même temps c'est assez intimidant, la première boucle c'était compliqué avec tout le monde en paquet à nager, je me suis pris des coups de partout.
L'eau est complètement trouble, je me guidais avec les pieds des gens devant moi ^^
La deuxième boucle beaucoup plus cool, les écarts se creusent et je peux nager tranquille.
La première transition c'était un peu le bordel, j'ai galéré à retirer la combi et avec le stress j'ai préféré prendre mon temps plutôt que d'oublier un truc.

Temps natation : 29'09"
Transition 1 : 2'25"`},{name:`Triathlon - Natation - 4x(300+100)`,date:`2026-05-22`,duration:69,distance:3.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 02:36-02:59 sec/100m
4x100 (75 crawl +25 poings fermés)

Répéter 4 fois
Hard
300 m @ 01:49-01:59 sec/100m Allure course : le premier en plaquettes, le second en Pull, le troisieme pull+plaquette, le quatrieme sans materiel
Easy
100 m @ 02:27-02:47 sec/100m

Répéter 2 fois
Hard
50.0 m @ 01:40-01:49 sec/100m Crawl Vite
Easy
50.0 m @ 02:27-02:47 sec/100m

Cool Down
200 m @ 02:36-02:59 sec/100m

Supplément : 900m pullbuoy tranquille pour compensrr ceux de demain qui seront perdus`},{name:`Triathlon - Natation - Easy-Souple`,date:`2026-05-18`,duration:49,distance:2.4,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
600 m @ 02:59-03:28 sec/100m
3x200 pullbuoy amplitude récup 20sec

Répéter 4 fois
Hard
300 m @ 01:52-02:05 sec/100m #1 et 3 palmes #2 et 4 sans matériel
Easy
100 m @ 02:56-03:32 sec/100m souple amplitude + pull buoy

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - Séance libre`,date:`2026-05-15`,duration:38,distance:1.6,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`3400m de prévus, mais j'ai préféré une séance libre encore une fois.
Séance faite très tôt le matin, l'eau était bien froide et descendante, donc beaucoup de courant.
Moins de distance que prévue, mais entre l'eau bien froide et le courant bien violent c'était plus fatiguant que prévu !
Et après il n'y avait plus d'eau pour une deuxième boucle`},{name:`Triathlon - Natation - Séance libre`,date:`2026-05-14`,duration:109,distance:5.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`3000m de prévus pour la séance, mais avec la séance raccourcie de la veille j'ai préféré faire une séance longue pour rattraper les 2500m manquants.
Donc un total de 5500m, 3000m de crawl et 2500m de pullbuoy.
Aucun problème, pas grand monde sur la ligne donc j'étais dans ma bulle tout du long, et la température est plus sympa qu'hier 😊`},{name:`Triathlon - Natation - Séance libre`,date:`2026-05-13`,duration:21,distance:1.05,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`3500m de prévus pour la séance, donc je voulais refaire un circuit depuis la base nautique jusqu'à la plage du Dourlin.
Mais... pas assez d'eau pour passer sous le pont (pas du tout d'eau même) et conditions dangereuses, vent et eau agitée, je ne voyais pas ma main devant moi, j'ai flippé de me prendre un cailloux, donc j'ai préféré arrêter à 1000m.`},{name:`Triathlon - Natation - Triathlon M de test`,date:`2026-05-10`,duration:31,distance:1.535,tags:[V.sport,V.swimming,V.test],programs:[`triathlonIronmanProgram`],description:`2ème triathlon M en non officiel pour tester la progression et voir ce qui manque ou ce qui peut être amélioré (nutrition, équipement, prépa, etc...)

Les conditions du triathlon :
- Nage en eau libre en conditions réelles (j'ai juste mis des chaussons pour ne pas me défoncer les pieds sur les cailloux en sortant de l'eau)
- Vélo sur home trainer (prévu sur route mais trop de rafales de vent pour le faire sereinement)
- Course à pied sur le parcours de la Tro Enez Veur (à peu près, un changement à cause de travaux sur une section et un autre pour ajouter de la distance et atteindre les 10km pile poil)

Résultats (et écarts par rapport au précédent) :
Natation (1500m) : 31'06" (+1'15", précédent en piscine)
T1 : 9'26" (-14'01")
Cyclisme (40km) : 1h15'50" (-17'58", précédent en extérieur)
T2 : 3'23" (-17'20")
Course à pied (10km) : 44'53" (-3'52")
Total : 2h44'39" (-51'55")

Clairement mieux que la précédente tentative (sans parler des transitions ^^) et je met la régression en natation sur le compte de la différence entre les conditions de piscine et celles de l'extérieur
Très content du résultat, reste à voir s'il pourra être amélioré sur le 1er triathlon M officiel.`},{name:`Triathlon - Natation - Séance libre 2400m`,date:`2026-05-09`,duration:56,distance:2.4,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`La séance de base prévoit 2400m, dont 20x100m, mais comme c'est vraiment éclaté comme séance (20x100 sérieux, c'est ultra chiant !), je remplace par une séance libre de la même distance, en plus ça permet de s'habituer à nager en eau libre et dans une eau plus fraîche.`},{name:`Triathlon - Natation - 8x200 + 8x50`,date:`2026-05-04`,duration:55,distance:2.6,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm-up
400 m @ 02:59-03:28 sec/100m souple focus technique

Active
1600 m @ 02:13-02:32 sec/100m
8x200 R:20 sec allure course

Active
400 m @ 01:58-02:13 sec/100m
8x50m 25 hard 25 souple R: 10sec

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - Amplitude-Appuis`,date:`2026-05-03`,duration:61,distance:2.7,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
500 m @ 02:36-02:59 sec/100m
10x50 25 crawl 25 brasse

Active
2000 m @ 01:49-01:59 sec/100m
- 4x50 25 Educ poings fermés, 25 crawl souple R:10sec
- 200 crawl amplitude
- 4x50 25 Educ doigts surface, 25 crawl souple R:10sec
- 200 crawl amplitude
- 4x50 25 Educ grand chien, 25 crawl souple R:10sec
- 200 crawl amplitude
- 4x50 25 Waterpolo, 25 crawl souple R:10sec
- 200 crawl amplitude
- 4x50 25 petit chien, 25 crawl souple R:10sec
- 200 crawl amplitude

Cool Down
200 m @ 02:36-02:59 sec/100m souple récup`},{name:`Triathlon - Natation eau libre`,date:`2026-05-01`,duration:89,distance:3.6,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Remplacement des 3700m de prévu par une séance en eau libre, parce que 1er mai donc piscine fermée.
Au programme, départ de la base nautique de l'Île Grande pour rejoindre la plage du Dourlin, celle du camping municipal, ce qui représente 3700m sur Maps (et 3600 au final).

Problème : la pleine mer est à 6h49... donc flemme de nager de nuit, on partira à 8h.
Ma maman m'accompagne dans l'épreuve, mais elle part du bout de la plage de Toul Gwenn.

Les premiers mètres sont fait en brasse, le temps de trouver la volonté de mettre la tête dans l'eau, et après aucun problème ! Mer calme et pas trop froide. Il faudra quand même marcher un peu au niveau du pont parce qu'il n'y avait plus assez d'eau 😅
Et en sortant, la combinaison aura provoqué une grosse brûlure dans le coup, il faudra mettre une crème anti-frictions la prochaine fois !`},{name:`Triathlon - Natation - Un classique!!!! mais tellement efficace 20x100`,date:`2026-04-27`,duration:64,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
600 m @ 02:59-03:28 sec/100m
6 x100m récup 15 sec - 3 ou 4 nages changer tout les 25m

Active 20x100
2000 m @ 01:58-02:22 sec/100m
- 20x100m vite, récup 15sec Objectif faire la meilleure moyenne possible

Cool Down
400 m @ 02:59-03:28 sec/100m
sauf crawl souple`},{name:`Triathlon - Natation - Relax Swim`,date:`2026-04-25`,duration:45,distance:2.3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
20 min @ 02:59-03:28 sec/100m

Recovery
5 min @ 02:56-03:32 sec/100m

Cool Down
20 min @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - 3x((2x100) + 200)`,date:`2026-04-23`,duration:45,distance:2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
200 m @ 103-120 bpm
- 2x(50 crawl souple, 25 Educ poings fermés, 25 crawl vite) Récup 25sec

Warm up
300 m @ 103-120 bpm
- 3x100 progressif sur le 100 ( début facile finir le 100 à fond)

Warm up
200 m @ 103-120 bpm
- 2x100 :
50 (2 coups de bras à droite, respi, 2 coups de bras à gauche, respi)
50 crawl

Active
400 m @ 120-138 bpm
- 2x100 25 vite 75 souple, Récup 20sec
- 200 Pull+plaquettes, amplitude Récup 20sec

Active
400 m @ 120-138 bpm
- 2x100 1 facile, 2 moyen, 3 vite, Récup 20sec
- 200 Pull+plaquettes, amplitude Récup 20sec

Active
400 m @ 120-138 bpm
- 2x100 meilleure moyenne possible, Récup 20sec
- 200 Pull+plaquettes, amplitude Récup 20sec

Cool Down
200 m @ 103-120 bpm
- 200 : 2 à 3 nages changer tous les 25m`},{name:`Triathlon - Natation - 3x4x100 progressif`,date:`2026-04-21`,duration:50,distance:2.2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
600 m @ 02:59-03:28 sec/100m
6x100 2nages R 10sec

Warm up
200 m @ 02:59-03:28 sec/100m
8x25 touché épaules R 5sec

Montée en puissance en 4 étapes
#1 en plaquettes
100 m @ 02:44-03:12 sec/100m
100 m @ 02:22-02:44 sec/100m
100 m @ 02:05-02:22 sec/100m
100 m @ 01:52-02:05 sec/100m

Montée en puissance en 4 étapes
#2 en pullbuoy
100 m @ 02:44-03:12 sec/100m
100 m @ 02:22-02:44 sec/100m
100 m @ 02:05-02:22 sec/100m
100 m @ 01:52-02:05 sec/100m

Montée en puissance en 4 étapes
#3 en crawl (nage complète)
100 m @ 02:44-03:12 sec/100m
100 m @ 02:22-02:44 sec/100m
100 m @ 02:05-02:22 sec/100m
100 m @ 01:52-02:05 sec/100m

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - 10x200 + 8x50`,date:`2026-04-17`,duration:55,distance:3.2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 3200m (séance libre, je voulais séparer par 1000m, mais un repos est pris entre chaque exo, je n'ai pas fait attention et j'ai fait 400m non comptabilisés 😭)

Changement de programme : Séance tranquille pour récupérer de la Run'INSA et ne pas se cramer avant le Rennes Urban Trail de dimanche

Crawl souple focus technique
200 m @ 107-128 W

10x200 recup 20 sec effort de course #1-5 en plaquettes #6-10 en crawl
2000 m @ 175-201 W

8x50m 25 fond 25 souple récup 10sec
400 m @ 201-227 W

Cool Down
200 m @ 107-128 W`},{name:`Triathlon - Natation - 5x100+4x100+3x100 vite`,date:`2026-04-15`,duration:61,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 3000m (50m bras droit non comptabilisés)

Changement de programme. La Run'INSA c'est demain, je ne veux pas me cramer, donc j'ai fait le Warm up et ensuite 2500m pullbuoy tranquille

Warm up
500 m @ 03:32-04:26 sec/100m
- 100 souple
- 2x100 comme suit (25 bras droit 25 crawl 25 bras gauche 25 crawl)
- 4x50 comme suit (25 pouce le long du corps 25 crawl )

Active
600 m @ 02:32-02:44 sec/100m
- 600 palmes

Active
500 m @ 02:22-02:32 sec/100m
- 5x100 vite récup 15sec

Active
300 m @ 02:32-02:44 sec/100m
- 300 pullbuoy faire le moins de mouvements possible, rechercher la glisse

Active
400 m @ 02:13-02:22 sec/100m
-4 x100 vite récup 15sec

Active
200 m @ 02:32-02:44 sec/100m
- 200 pullbuoy faire le moins de mouvements possible, rechercher la glisse

Active
300 m @ 02:05-02:13 sec/100m
- 3 x100 vite récup 15sec

Cool Down
200 m @ 03:32-04:26 sec/100m
souple en brasse`},{name:`Triathlon - Natation - Mixte`,date:`2026-04-14`,duration:67,distance:2.9,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2900m (séries jambes non comptabilisées)

Warm up
300 m @ 02:36-02:59 sec/100m
300m, 3x (25m crawl / 25m doigt surface / 25m crawl / 25m brasse) R10sec

Warm up
300 m @ 02:36-02:59 sec/100m
300m, 6x50 (25 crawl -25 jambes) R10sec

Travail respiration
300 m @ 02:36-02:59 sec/100m
respiration 3/5/7/9 /...max et recommencer

Active
400 m @ 01:49-01:59 sec/100m
4 x 100: Crawl vite, R 20sec

Active
400 m @ 01:49-01:59 sec/100m
8x 50 : 1-3-5-7 en jambes avec pull devant comme une planche + 2-4-6-8 en bras pull-buoy., récup 20sec

Active
400 m @ 01:49-01:59 sec/100m
400m palmes - objectif : allonger la glisse

Active
600 m @ 01:49-01:59 sec/100m
3 x 200 plaquettes allure récup 20sec

Cool Down
200 m @ 02:36-02:59 sec/100m`},{name:`Triathlon - Natation - Pas de mur!!!`,date:`2026-04-11`,duration:58,distance:2.7,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2700m

Warm up
300 m @ 03:32-04:26 sec/100m crawl sans toucher le mur

Active
200 m @ 02:13-02:32 sec/100m
8x25 vite 15 sec de récup départ au T

Recovery
100 m @ 02:56-03:32 sec/100m

Active
500 m @ 02:13-02:32 sec/100m
10x50 vite 20 sec de récup départ au T

Recovery
100 m @ 02:56-03:32 sec/100m

Active
900 m @ 02:13-02:32 sec/100m
3x300 amplitude avec sighting faire demi-tour aux T récup 20sec

Recovery
100 m @ 02:56-03:32 sec/100m

Active
300 m @ 02:13-02:32 sec/100m
Pull amplitude faire demi-tour aux T récup 20sec

Cool Down
200 m @ 03:32-04:26 sec/100m
souple`},{name:`Triathlon - Natation - Effort de course sur 4x300`,date:`2026-04-09`,duration:57,distance:2.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 02:32-02:56 sec/100m
4x100 (75 crawl +25 touché épaule)

Répéter 4 fois
Hard
300 m @ 02:05-02:22 sec/100m Allure course : #1 plaquettes #2 Pull #3 pull+plaquette #4 sans materiel
Easy
100 m @ 02:44-03:12 sec/100m

Répéter 6 fois
Hard
50.0 m @ 01:58-02:13 sec/100m Crawl Vite
Easy
50.0 m @ 02:56-03:32 sec/100m

Cool Down
200 m @ 02:56-03:32 sec/100m`},{name:`Triathlon - Natation - (6+4)x200 pullbuoy -plaquettes`,date:`2026-04-06`,duration:63,distance:3.35,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Un petit rab de plaquettes parce que je ne sais pas compter jusqu'à 6...

Warm up
400 m @ 02:59-03:28 sec/100m
4 x100 2 nages récup 15sec

Répéter 6 fois
Hard avec plaquettes
200 m @ 01:58-02:13 sec/100m
Easy
50.0 m @ 02:59-03:28 sec/100m

Répéter 4 fois
Hard avec pullbuoy
200 m @ 01:58-02:13 sec/100m
Easy
50.0 m @ 02:56-03:32 sec/100m

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - 3x(300+6x50 vite)`,date:`2026-04-05`,duration:55,distance:2.55,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
600 m @ 03:32-04:26 sec/100m
- 200 souple
- 2x100 comme suit (25 bras droit 25 crawl 25bras gauche 25 crawl)
- 4x50 comme suit (25 pouce le long du corps 25 crawl )

Active
1800 m @ 02:13-02:32 sec/100m
- 300 palmes amplitude
- 6x50 vite R 15 sec
- 300 pullbuoy amplitude
- 6x50 vite R 15 sec
- 300 crawl nage complète amplitude
- 6x50 vite R 15 sec

Cool Down
200 m @ 03:32-04:26 sec/100m
souple en brasse`},{name:`Triathlon - Natation - 2x5x200 Plaquettes - Palmes`,date:`2026-04-04`,duration:61,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
600 m @ 03:32-04:26 sec/100m
6x100m ( 50 crawl 25 educ poings fermés, 25 pouces le long du corps) récup 15 sec

Active
1000 m @ 02:13-02:32 sec/100m
5x200 avec plaquettes zone 3-4 récup 20sec

Recovery
100 m @ 02:56-03:32 sec/100m

Active
1000 m @ 02:13-02:32 sec/100m
5x200 avec palmes zone 3-4 récup 20sec

Cool Down
300 m @ 03:32-04:26 sec/100m
souple sauf crawl`},{name:`Triathlon - Natation - Des 600 !!!`,date:`2026-03-30`,duration:61,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
300 m @ 03:32-04:26 sec/100m
- 6 x 50 25 crawl 25 toucher épaules

Active
600 m @ 02:13-02:32 sec/100m
- 6 x 100 , #1,3,5 facile, #2,4,6 vite récup 15 sec

Active
600 m @ 02:13-02:32 sec/100m
3x200 Progressif récup 15sec

Active
600 m @ 02:13-02:32 sec/100m
2x300 pull+plaquettes récup 15sec

Active
600 m @ 02:13-02:32 sec/100m
1x600 pullbuoy

Active
300 m @ 02:13-02:32 sec/100m
6x50 souple recup 15 sec changer de nage par 50m`},{name:`Triathlon - Natation - Test de 400`,date:`2026-03-29`,duration:55,distance:2.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2500m

Warm up
400 m @ 03:32-04:26 sec/100m
8x50 (25crawl-25doigts surface)

Active
400 m @ 02:13-02:32 sec/100m
8x50 progressif de 1 à 4, récup 15 sec

Recovery
100 m @ 02:56-03:32 sec/100m

Active
400 m @ 02:13-02:32 sec/100m
4x100 progressif de 1 à 4, récup 20sec

Recovery
100 m @ 02:56-03:32 sec/100m

Test de 400m
400 m @ 02:13-02:32 sec/100m
prise de temps

Recovery
100 m @ 02:56-03:32 sec/100m

Active
400 m @ 02:13-02:32 sec/100m
8 x50 25très vite 25 souple, récup 10sec

Cool Down
200 m @ 03:32-04:26 sec/100m`},{name:`Triathlon - Natation - Aérobie Amplitude`,date:`2026-03-26`,duration:50,distance:2.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 03:32-04:26 sec/100m
2x200 (2nages par 50) R10sec

Warm up
300 m @ 03:32-04:26 sec/100m
6x50 (25crawl amplitude 25 toucher épaules) R10sec

Répéter 3 fois (#1 crawl #2 pullbuoy #3 palmes)
Hard
400 m @ 01:52-02:05 sec/100m
Easy
100 m @ 02:56-03:32 sec/100m

Cool Down
300 m @ 03:32-04:26 sec/100m
3x100 souple : 50 crawl-50 brasse`},{name:`Triathlon - Natation - Souple/ technique`,date:`2026-03-24`,duration:49,distance:2.4,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2400m

Warm up
400 m @ 03:32-04:26 sec/100m

Active
200 m @ 02:13-02:32 sec/100m
- 4x50 (25 educ poings fermés 25 crawl)

Recovery
100 m @ 02:56-03:32 sec/100m

Active
200 m @ 02:13-02:32 sec/100m
- 4x50 (25 educ toucher épaule 25 crawl)

Recovery
100 m @ 02:56-03:32 sec/100m

Active
200 m @ 02:13-02:32 sec/100m
- 4x50 (25 éduc 1bras 25 crawl)

Recovery
100 m @ 02:56-03:32 sec/100m

Active
200 m @ 02:13-02:32 sec/100m
- 4x50 (25 éduc pouce le long du corps 25 crawl)

Recovery
100 m @ 02:56-03:32 sec/100m

Active
600 m @ 02:13-02:32 sec/100m
- 6x100m palmes Glisse 15 sec récup

Cool Down
200 m @ 03:32-04:26 sec/100m
- 200 souple`},{name:`Triathlon - Natation - 800+4x200+8x100`,date:`2026-03-21`,duration:62,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 3000m

Warm up
400 m @ 03:32-04:26 sec/100m
4x100 (50crawl-25rattrapé-25 battements de jambes)

Active
800 m @ 02:13-02:32 sec/100m
800 palmes nonstop : Focus glisse

Active
800 m @ 02:13-02:32 sec/100m
4x200 plaquettes récup 20sec

Active
800 m @ 02:13-02:32 sec/100m
8x100 pullbuoy récup 15sec

Cool Down
200 m @ 03:32-04:26 sec/100m`},{name:`Triathlon - Natation - Meilleure moyenne !!!`,date:`2026-03-19`,duration:59,distance:2.6,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2600m

Warm up
600 m @ 03:32-04:26 sec/100m
6x(50crawl+25 doigts surface+25 battements de jambes)

Active
600 m @ 02:13-02:32 sec/100m
6x100 meilleure moyenne possible récup 30 sec

Recovery
100 m @ 02:56-03:32 sec/100m

Active
600 m @ 02:13-02:32 sec/100m
6x100 avec plaquettes meilleure moyenne possible récup 30 sec

Recovery
100 m @ 02:56-03:32 sec/100m

Active
400 m @ 02:13-02:32 sec/100m
8x50 meilleure moyenne récup 15 sec

Cool Down
200 m @ 03:32-04:26 sec/100m
sauf crawl`},{name:`Triathlon - Natation - Vitesse !!!! 16x50 et 10x25`,date:`2026-03-16`,duration:62,distance:2.7,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2700m

Warm up
800 m @ 03:32-04:26 sec/100m
8x100m multinages (changer de nage au milieu du bassin, pas au mur) 15sec récup

Active
800 m @ 01:58-02:22 sec/100m
- 16x50 vitesse constante récup 20sec

Recovery
400 m @ 02:56-03:32 sec/100m
4x100 (50 éduc poings fermés, 50 crawl )

Répéter 10 fois
Hard
25.0 m @ 01:52-02:05 sec/100m A fond!!!
Easy
25.0 m @ 02:56-03:32 sec/100m
souple en crawl, récup 20sec

Cool Down
200 m @ 03:32-04:26 sec/100m`},{name:`Triathlon - Natation - 1ère sortie eau libre`,date:`2026-03-14`,duration:27,distance:1,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 1000m

Aujourd'hui, pas les 2700m demandés (je met la séance initialement prévue si ça vous intéresse), mais la première baignade de l'année pour tester la nage en combinaison et en eau de mer.
Résultat : INCROYABLE !
Avec la combinaison, la sensation de glisse est géniale, la flottaison est optimale (même pas besoin de battre des jambes pour qu'elles flottent, c'est comme avoir un pullbuoy en permanence), et l'eau salée ça augmente encore plus la flottaison.
Le seul problème, c'est les 11°C de l'eau, en mettant la tête dans l'eau c'est très douloureux avec un mal de crâne le temps de s'habituer, mais après 1000m j'vais froid malgré tout, et la la combinaison c'est pour la flottaison et pas pour réchauffer, et ça se sent.

Warm up
400 m @ 03:32-04:26 sec/100m
souple educ aux au choix sur 50%

Active
300 m @ 02:13-02:32 sec/100m
2x150 crawl progressif sur les 150

Recovery
100 m @ 02:56-03:32 sec/100m
battements de jambes

Active
300 m @ 02:13-02:32 sec/100m
2x150 crawl+ plaquettes progressif

Recovery
100 m @ 02:56-03:32 sec/100m
battements de jambes

Active
300 m @ 02:13-02:32 sec/100m
2x150 crawl+ pull progressif

Recovery
100 m @ 02:56-03:32 sec/100m
battements de jambes

Recovery
100 m @ 02:56-03:32 sec/100m

Active
400 m @ 01:59-02:12 sec/100m
Test de 400

Recovery
100 m @ 02:56-03:32 sec/100m

Active
300 m @ 02:13-02:32 sec/100m
6x50 25 craw+25 battements de jambes récup 10 sec

Cool Down
200 m @ 03:32-04:26 sec/100m
en pull`},{name:`Triathlon - Natation - Souple et amplitude`,date:`2026-03-13`,duration:59,distance:2.7,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Le 600m en augmentant l'intervalle entre les respirations c'est tellement dur ! Avec l'habitude j'ai mon rythme de 3 mouvements et 12 respiration, le changement est difficile, surtout en fin de séance avec la fatigue.
J'ai fais quelques longueurs en montant jusqu'à 9 mouvements pour 1 respiration, mais ça s'est vite transformé en 3-5-7-3-5-7-... 😅

Warm up
800 m @ 03:32-04:26 sec/100m
- 400 crawl amplitude compter ses mouvements par longueur
- 8x50 (25 rattrapé 25 crawl)

Active
800 m @ 02:22-02:44 sec/100m
Objectif amplitude essayer de garder le plus petit nombre de coup de bras.

Active
400 m @ 02:22-02:44 sec/100m
Amplitude mais sans toucher le mur aux virages et "sighting" au milieu du bassin

Active
600 m @ 02:22-02:44 sec/100m
3x200 amplitude respiration 3, 5, 7, 9, ... mvts

Cool Down
100 m @ 03:32-04:26 sec/100m
Sauf crawl`},{name:`Triathlon - Natation - 2x800!!!`,date:`2026-03-10`,duration:58,distance:2.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2800m
100m de perdus sur les battements de jambes non comptabilisés
Petit malaise (ou crise d'angoisse 😖) pendant le 1er 800m, aucune idée de pourquoi, donc j'ai fait le 2nd avec le pullbuoy pour me calmer

Warm up
300 m @ 02:59-03:28 sec/100m
300 crawl souple rechercher la glisse

Warm up
300 m @ 02:59-03:28 sec/100m
3 x100 : récup 15 sec (25 crawl, 25 battements de jambes, 25 crawl, 25 éduc doigts surface)

Active
1600 m @ 02:13-02:32 sec/100m
- 2x800 allure presque comme sur le 1500m, récup 30sec

Active
400 m @ 02:13-02:32 sec/100m
- 8x50 départ pieds au sol (pas de poussée contre le mur), meilleure moyenne possible, récup 15sec

Cool Down
200 m @ 02:59-03:28 sec/100m`},{name:`Triathlon - Natation - Souple/glisse`,date:`2026-03-07`,duration:55,distance:2.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 02:59-03:28 sec/100m

Active
400 m @ 02:13-02:32 sec/100m
- 8x50 (25 educ poings fermés 25 crawl)

Active
800 m @ 02:13-02:32 sec/100m
- 8x100m plaquettes récup 15 sec

Active
200 m @ 02:13-02:32 sec/100m
- 4x50 (25 educ pouce le long du corps 25 crawl)

Active
500 m @ 02:13-02:32 sec/100m
- 5x100m palmes Glisse récup 15 sec

Cool Down
200 m @ 02:59-03:28 sec/100m
- 200 souple`},{name:`Triathlon - Natation - 3x((3x100) + 200)`,date:`2026-03-06`,duration:45,distance:2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2000m
Petit 500m oublié (le premier active 25 vite 75), à rattraper sur une prochaine séance

Warm up
300 m @ 03:32-04:26 sec/100m
- 3x(50 crawl souple, 25 Educ poings fermés, 25 crawl vite) Récup 25sec

Warm up
300 m @ 03:32-04:26 sec/100m
- 3x100 progressif sur le 100 ( début facile finir le 100 à fond)

Warm up
200 m @ 03:32-04:26 sec/100m
- 2x100 : 50 educ (2 coups de bras à droite, respi, 2 coups de bras à gauche, respi) - 50 crawl

Active
500 m @ 02:13-02:32 sec/100m
- 3x100 25 vite 75 souple, Récup 20sec
- 200 Pull+plaquettes, amplitude Récup 20sec

Active
500 m @ 02:13-02:32 sec/100m
- 3x100 1 facile, 2 moyen, 3 vite, Récup 20sec
- 200 Pull+plaquettes, amplitude Récup 20sec

Active
500 m @ 02:13-02:32 sec/100m
- 3x100 meilleure moyenne possible, Récup 20sec
- 200 Pull+plaquettes, amplitude Récup 20sec

Cool Down
300 m @ 03:32-04:26 sec/100m
- 300 : 2 à 3 nages changer tous les 25m`},{name:`Triathlon - Natation - Reprise "Aerobic Intervals"`,date:`2026-03-02`,duration:40,distance:2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2000m

Répéter 3 fois
Warm up
100 m @ 02:24-02:42 sec/100m
Warm up
100 m @ 02:24-02:42 sec/100m
100 avec 25m éducatif poings fermés, 25m crawl, 25m crawl retour aérien pouce le long du corps de la cuisse à l aisselle, 25m crawl

Répéter 3 fois
200 crawl récup 20sec
150 m @ 02:06-02:20 sec/100m
50.0 m @ 02:32-02:54 sec/100m

400 m @ 02:27-02:47 sec/100m rechercher la glisse

6x50 m progressif
300 m @ 01:49-02:27 sec/100m

Cool Down
100 m @ 02:36-02:59 sec/100m`},{name:`Triathlon - Natation - Nage libre`,date:`2026-02-21`,duration:70,distance:3.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Séance libre pour remplacer le 1900m prévu initialement pour le 70.3 de fin de programme.
Je rattrape les 900m manqués de lundi et je fais même un peu de rab, séance plaisir à 2 sur la ligne pendant toute la durée de la séance`},{name:`Triathlon - Natation - Fartek + Sprint`,date:`2026-02-19`,duration:37,distance:1.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 03:32-04:26 sec/100m
200 easy 200 rattrapé

Active
800 m @ 02:13-02:32 sec/100m
4x200 race pace - 30sec rest

Répéter 4 fois
Hard
50.0 m @ 01:52-02:05 sec/100m
Easy
50.0 m @ 02:56-03:32 sec/100m

Cool Down
200 m @ 03:32-04:26 sec/100m`},{name:`Triathlon - Natation - Pour être bien prêt!!!`,date:`2026-02-16`,duration:21,distance:1.1,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Séance prévue : 2000m
Avec les vacances, les horaires ont variés, en arrivant j'apprends que la piscine ferme dans 20 minutes 😭 donc on transforme la séance prévue en simple nage libre

Warm up
400 m @ 02:44-03:12 sec/100m
Focus technique

Active
800 m @ 02:13-02:32 sec/100m
8x100 recup 20sec progressif de 1 à 4

Répéter 10 fois
Hard
25.0 m @ 02:05-02:22 sec/100m
Easy
25.0 m @ 03:12-03:32 sec/100m

Cool Down
300 m @ 02:44-03:12 sec/100m`},{name:`Triathlon - Natation - Vitesse & Puissance`,date:`2026-02-14`,duration:43,distance:2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 03:32-04:26 sec/100m
8x50 2nages

Active
400 m @ 02:05-02:32 sec/100m
8x50 progressif sur les 50, R:15 sec

Recovery
100 m @ 02:56-03:32 sec/100m

Active
400 m @ 02:05-02:32 sec/100m
400 vite avec palmes et plaquettes

Recovery
100 m @ 02:56-03:32 sec/100m

Active
400 m @ 02:05-02:32 sec/100m
4x100 plaquettes très vite récup 20sec

Cool Down
200 m @ 03:32-04:26 sec/100m`},{name:`Triathlon - Natation - 3x((2x100) + 200)`,date:`2026-02-09`,duration:47,distance:2.1,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
200 m @ 03:32-04:26 sec/100m
- 2x(50 crawl souple, 25 Educ poings fermés, 25 crawl vite) Récup 25sec

Warm up
300 m @ 03:32-04:26 sec/100m
- 3x100 progressif sur le 100 ( début facile finir le 100 à fond)

Warm up
200 m @ 03:32-04:26 sec/100m
- 2x100 : 50 educ (2 coups de bras à droite, respi, 2 coups de bras à gauche, respi) - 50 crawl

Active
400 m @ 02:13-02:32 sec/100m
- 2x100 25 vite 75 souple, Récup 20sec
- 200 Pull+plaquettes, amplitude Récup 20sec

Active
400 m @ 02:13-02:32 sec/100m
- 2x100 1 facile, 2 vite, Récup 20sec
- 200 Pull+plaquettes, amplitude Récup 20sec

Active
400 m @ 02:13-02:32 sec/100m
- 2x100 meilleure moyenne possible, Récup 20sec
- 200 Pull+plaquettes, amplitude Récup 20sec

Cool Down
200 m @ 03:32-04:26 sec/100m
- 200 : 2 à 3 nages changer tous les 25m`},{name:`Triathlon - Natation - Effort de course sur 4x300`,date:`2026-02-07`,duration:58,distance:2.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 02:32-02:56 sec/100m
4x100 (75 crawl +25 poings fermés)

Répéter 4 fois
Hard
300 m @ 02:05-02:22 sec/100m
#1 : plaquettes
#2 : pullbuoy
#3 : pull + plaquettes
#4 : sans matériel
Easy
100 m @ 02:44-03:12 sec/100m

Répéter 6 fois
Hard
50.0 m @ 01:58-02:13 sec/100m
Crawl Vite
Easy
50.0 m @ 02:56-03:32 sec/100m

Cool Down
200 m @ 02:56-03:32 sec/100m`},{name:`Triathlon - Natation - 10x100 pull+ plaquettes`,date:`2026-02-02`,duration:58,distance:2.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 03:32-04:26 sec/100m
400m avec palmes amplitude

Warm up
400 m @ 03:32-04:26 sec/100m
4x100 (50 battements de jambes 50 crawl) récup 15 sec

Active
400 m @ 02:13-02:32 sec/100m
8x50 progressif sur les 50 récup 10 sec

Active
1000 m @ 02:13-02:32 sec/100m
10x100 pull + plaquettes allure course récup 15/20 sec

Active
400 m @ 02:13-02:32 sec/100m
4x100 progressif de 1 à 5 récup 15 sec ( le premier souple, le dernier à fond)

Cool Down
200 m @ 03:32-04:26 sec/100m
souple amplitude`},{name:`Triathlon - Natation - 800+4x200+8x100`,date:`2026-01-31`,duration:67,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 3000m

Warm up
400 m @ 03:32-04:26 sec/100m
4x100 (50crawl-25 rattrapé-25 battements de jambes)

Active
800 m @ 02:13-02:32 sec/100m
800 palmes nonstop : Focus glisse

Active
800 m @ 02:13-02:32 sec/100m
4x200 plaquettes récup 20sec

Active
800 m @ 02:13-02:32 sec/100m
8x100 pullbuoy récup 15sec

Cool Down
200 m @ 03:32-04:26 sec/100m`},{name:`Triathlon - Natation - 2x400+8x100+2x400`,date:`2026-01-30`,duration:77,distance:3.4,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
300 m @ 03:32-04:26 sec/100m
3x100 2nages par longueur changer au milieu du bassin

Warm up
200 m @ 03:32-04:26 sec/100m
crawl progressif mais en amplitude

Active
800 m @ 02:32-03:32 sec/100m
2x400 souple amplitude recup 20sec
#1 en pull
#2 en plaquettes

Recovery
100 m @ 02:56-03:32 sec/100m
2x(25 Educ 25 doigts surface)

Active
800 m @ 02:13-02:32 sec/100m
8x100 vite crawl récup 20sec

Recovery
100 m @ 02:56-03:32 sec/100m
2x(25 Educ 25 rattrapé)

Active
800 m @ 02:05-03:32 sec/100m
2x400 recup 20sec
#1 pullbuoy amplitude
#2 en palmes

Recovery
100 m @ 02:56-03:32 sec/100m
2x(25 Educ 25 poings fermés)

Cool Down
200 m @ 03:32-04:26 sec/100m
souple dos à 2 bras et crawl`},{name:`Triathlon - Natation - Souple/glisse`,date:`2026-01-24`,duration:55,distance:2.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 03:32-04:26 sec/100m

Active
400 m @ 02:13-02:32 sec/100m
- 8x50 (25 educ poings fermés 25 crawl)

Active
800 m @ 02:13-02:32 sec/100m
- 8x100m plaquettes récup 15 sec

Active
200 m @ 02:13-02:32 sec/100m
- 4x50 (25 educ pouce le long du corps 25 crawl)

Active
500 m @ 02:13-02:32 sec/100m
- 5x100m palmes Glisse récup 15 sec

Cool Down
200 m @ 03:32-04:26 sec/100m
- 200 souple`},{name:`Triathlon - Natation - Test de 400`,date:`2026-01-19`,duration:60,distance:2.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Warm up
400 m @ 03:32-04:26 sec/100m
8x50 (25crawl-25crawl rattrapé)

Active
400 m @ 02:13-02:32 sec/100m
8x50 progressif de 1 à 4, récup 15 sec

Recovery
100 m @ 02:56-03:32 sec/100m

Active
400 m @ 02:13-02:32 sec/100m
4x100 progressif de 1 à 4, récup 20sec

Recovery
100 m @ 02:56-03:32 sec/100m

Test de 400m
400 m @ 02:13-02:32 sec/100m
prise de temps

Recovery
100 m @ 02:56-03:32 sec/100m

Active
400 m @ 02:13-02:32 sec/100m
8 x50 25très vite 25 souple, récup 10sec

Cool Down
200 m @ 03:32-04:26 sec/100m`},{name:`Triathlon - Natation - 2x4x200 (+100m chrono sur vitesse lente)`,date:`2026-01-17`,duration:59,distance:2.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2800m (Un petit 200 palmes de plus parce que e ne sais pas compter 😅)

Séance plaisir là aussi, les sensations au top !

Warm up
500 m @ 03:32-04:26 sec/100m
- 100 crawl
- 200 respiration devant( prise d'infos)(sighting) tous les 3 cycles de respi
- 200 : 4x(25 doigts surface 25 crawl)

4x200 pull+plaquettes récup 25sec allure 70.3
800 m @ 02:13-02:32 sec/100m

Recovery
200 m @ 02:56-03:32 sec/100m
Amplitude

4x200 palmes récup 25sec focus technique
800 m @ 02:13-02:32 sec/100m

Cool Down
100 m @ 03:32-04:26 sec/100m
faire une prise de chrono sur un 100m mais vraiment à nager facile : pas à fond, pour voire si ta vitesse lente est plus rapide qu avant

Cool Down sauf crawl.
200 m @ 03:32-04:26 sec/100m`},{name:`Triathlon - Natation - 2x(200+2x100+4x50)`,date:`2026-01-12`,duration:71,distance:3.2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 3200m

Warm up
600 m @ 03:32-04:26 sec/100m
- 200 souple crawl
- 200 palmes progressif (finir vite)
- 4x50 (25 poings fermés 25 crawl)

Corps de séance
1200 m @ 02:13-02:44 sec/100m
- 200 crawl max
- 200 crawl souple
- 2 x 100 crawl max
- 200 crawl souple
- 4 x 50 crawl max
- 200 crawl souple

Corps de séance avec matériel
1200 m @ 02:13-02:44 sec/100m
- 200 crawl max palmes
- 200 crawl souple palmes
- 2 x 100 crawl max plaquettes
- 200 crawl souple plaquettes
- 4 x 50 crawl max palmes + plaquettes
- 200 crawl souple palmes + plaquettes

Cool Down
200 m @ 03:32-04:26 sec/100m
brasse`},{name:`Triathlon - Natation - 8x200 + 8x50`,date:`2026-01-10`,duration:57,distance:2.6,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2600m

Crawl souple focus technique
400 m @ 03:32-04:26 sec/100m

8x200 recup 20sec

8x50m 25 fond 25 souple récup 10sec

Cool Down
200 m @ 03:32-04:26 sec/100m`},{name:`Triathlon - Natation - 2x5x200 (+100m chrono sur vitesse lente)`,date:`2026-01-06`,duration:60,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 3000m

Warm up
500 m @ 03:32-04:26 sec/100m
- 100 crawl
- 200 respiration devant( prise d'infos)(sighting) tous les 3 cycles de respi
- 200 : 4x(25 educ 25 crawl)

5x200 pull+plaquettes récup 25sec allure 70.3

Recovery
200 m @ 02:56-03:32 sec/100m
Amplitude

5x200 palmes récup 25sec focus technique

Cool Down
100 m @ 03:32-04:26 sec/100m
faire une prise de chrono sur un 100m mais vraiment à nager facile : pas à fond, pour voire si ta vitesse lente est plus rapide qu avant

Cool Down sauf crawl.
200 m @ 03:32-04:26 sec/100m`},{name:`Triathlon - Natation - 2x(200+2x100+4x50)`,date:`2026-01-03`,duration:59,distance:3.2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 3200m

Warm up
600 m @ 03:32-04:26 sec/100m
- 200 souple crawl
- 200 palmes progressif (finir vite)
- 4x50 (25 crawl rattrapé 25 crawl)

Corps de séance
1200 m @ 02:13-02:44 sec/100m
- 200 crawl max
- 200 crawl souple
- 2 x 100 crawl max
- 200 crawl souple
- 4 x 50 crawl max
- 200 crawl souple

Corps de séance avec matériel
1200 m @ 02:13-02:44 sec/100m
- 200 crawl max palmes
- 200 crawl souple palmes
- 2 x 100 crawl max plaquettes
- 200 crawl souple plaquettes
- 4 x 50 crawl max palmes + plaquettes
- 200 crawl souple palmes + plaquettes

Cool Down
200 m @ 03:32-04:26 sec/100m
au choix pullbuoy en option`},{name:`Triathlon - Natation - Progressif`,date:`2025-12-30`,duration:66,distance:2.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2800m

Découverte du mode natation avec la nouvelle montre, donc j'ai fait n'importe quoi et le résultat ne ressemble à rien, mais le programme a été suivi.
Découverte également de la piscine de Bréquigny, celle de Cesson, de Saint-Georges et des Gayeulles sont fermées pour vidange.
La piscine est incroyable, un bassin de 50m, une ligne aller, une ligne retour, un plongeoir immense, avec 4m70 de profondeur au max, c'est complètement hors norme comparé à celle plus classique de Cesson !

Warm up
600 m @ 03:32-04:26 sec/100m
6x100 50crawl-25 warterpolo -25 drills/éducatif, R:15sec

Montée en puissance en 4 étapes
Crawl
100 m @ 02:44-03:12 sec/100m
100 m @ 02:22-02:44 sec/100m
100 m @ 02:05-02:22 sec/100m
100 m @ 01:52-02:05 sec/100m

Montée en puissance en 4 étapes
Crawl +plaquettes
100 m @ 02:44-03:12 sec/100m
100 m @ 02:22-02:44 sec/100m
100 m @ 02:05-02:22 sec/100m
100 m @ 01:52-02:05 sec/100m

Montée en puissance en 4 étapes
Pull+plaquettes
100 m @ 02:44-03:12 sec/100m
100 m @ 02:22-02:44 sec/100m
100 m @ 02:05-02:22 sec/100m
100 m @ 01:52-02:05 sec/100m

Montée en puissance en 4 étapes
Plaquettes+palmes
100 m @ 02:44-03:12 sec/100m
100 m @ 02:22-02:44 sec/100m
100 m @ 02:05-02:22 sec/100m
100 m @ 01:52-02:05 sec/100m

Montée en puissance en 4 étapes
crawl
100 m @ 02:44-03:12 sec/100m
100 m @ 02:22-02:44 sec/100m
100 m @ 02:05-02:22 sec/100m
100 m @ 01:52-02:05 sec/100m

Cool Down
200 m @ 03:32-04:26 sec/100m
NO crawl, pas de crawl`},{name:`Triathlon - Natation - 1500!! allure course`,date:`2025-12-28`,duration:32,distance:1.5,tags:[V.sport,V.swimming,V.stage],programs:[`triathlonIronmanProgram`],description:`1er triathlon, au format M
1500m de natation
40km de vélo
10km de course à pied

Triathlon découverte, natation en piscine de 25m, transitions à la cool.
Réalisé avec mon frère et sa copine, un énorme merci à eux de m'avoir accompagné sur cette épreuve ❤️`},{name:`Triathlon - Natation - Easy-Souple`,date:`2025-12-24`,duration:49,distance:2.4,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2400m

Warm up
600 m @ 03:32-04:26 sec/100m
3x200 pullbuoy amplitude récup 20sec

Répéter 4 fois
Hard
300 m @ 01:52-02:05 sec/100m
#1 et 3 palmes #2 et 4 sans matériel
Easy
100 m @ 02:56-03:32 sec/100m
souple amplitude + pull buoy : compter ses mvts

Cool Down
200 m @ 03:32-04:26 sec/100m`},{name:`Triathlon - Natation - 4x(300+100)`,date:`2025-12-20`,duration:54,distance:2.4,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2400m

Warm up
400 m @ 02:36-02:59 sec/100m
4x100 (75 crawl +25 educ)

Répéter 4 fois
Hard
300 m @ 01:49-01:59 sec/100m
Allure course : le premier en plaquettes, le second en Pull, le troisieme pull+plaquette, le quatrieme sans materiel
Easy
100 m @ 02:27-02:47 sec/100m

Répéter 2 fois
Hard
50.0 m @ 01:40-01:49 sec/100m
Crawl Vite
Easy
50.0 m @ 02:27-02:47 sec/100m

Cool Down
200 m @ 02:36-02:59 sec/100m`},{name:`Triathlon - Natation - sprint!!! 3x6x50 meilleure moyenne possible`,date:`2025-12-18`,duration:79,distance:3.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 3500m

Warm up
600 m @ 03:32-04:26 sec/100m
3x200 150m crawl souple 25 bras droit 25 bras gauche (l'autre bras reste devant tendu) récup 20sec

Active
600 m @ 02:22-02:32 sec/100m
3x200 (50m battements de jambes pull buoy devant bras tendus- 150 pull amplitude) récup 20sec

Active
300 m @ 01:58-02:32 sec/100m
6x50 meilleure moyenne possible récup 10sec

Active
600 m @ 02:22-02:32 sec/100m
3x200 pull+ plaquettes recup 15 sec

Active
300 m @ 01:58-02:32 sec/100m
6x50 meilleure moyenne possible récup 10sec

Active
600 m @ 02:22-02:32 sec/100m
3x200 palmes recup 15 sec

Active
300 m @ 01:58-02:32 sec/100m
6x50 meilleure moyenne possible récup 10sec

Cool Down
200 m @ 03:32-04:26 sec/100m
4x50 2nages souple (changer de nage au milieu du bassin)`},{name:`Triathlon - Natation - 2x5x200 (+100m chrono sur vitesse lente)`,date:`2025-12-12`,duration:79,distance:3.6,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 3600m

A la fin de la séance, une prise de chrono est à faire, mais avec l'ajustement d'il y a 2 semaines, je n'ai pas fait attention au chrono (ça n'a pas dû bouger beaucoup en 2 semaines)
A la fin de la séance, j'ai ajouté 600m en amplitude, pour rattraper les 600m manqués lors de la séance du mardi, ce qui donne une grosse séance à 3600m 🥵

Warm up
500 m @ 03:32-04:26 sec/100m
- 100 crawl - 200 respiration devant( prise d'infos)(sighting) tous les 3 cycles de respi - 200 : 4x(25 rattrapé devant - 25 crawl)

5x200 pull+plaquettes récup 25sec allure 70.3
1000 m @ 02:13-02:32 sec/100m

Recovery
200 m @ 02:56-03:32 sec/100m
Amplitude

5x200 palmes récup 25sec focus technique
1000 m @ 02:13-02:32 sec/100m
200= 4x(25 educ 25 crawl)

Cool Down
100 m @ 03:32-04:26 sec/100m
faire une prise de chrono sur un 100m mais vraiment à nager facile : pas à fond, pour voire si ta vitesse lente est plus rapide qu'avant

Cool Down sauf crawl.
200 m @ 03:32-04:26 sec/100m`},{name:`Triathlon - Natation - 8x200 + 8x50`,date:`2025-12-09`,duration:46,distance:2.2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2200m

Petit imprévu qui fait démarrer la séance trop tard, la piscine a fermé avant la fin de séance.
Les 8x50 et les 200m de cool down ne seront pas fait, je note qu'il y a 600m de plus à faire pour la prochaine séance natation, hors de question de laisser 600m de côté !

Crawl souple focus technique
600 m @ 03:32-04:26 sec/100m
12x(25 crawl -25 poings fermés)

8x200 R:20 sec
1600 m @ 02:13-02:32 sec/100m
allure course

8x50m 25 hard 25 souple R: 10sec
400 m @ 01:58-02:13 sec/100m

Cool Down
200 m @ 03:32-04:26 sec/100m`},{name:`Triathlon - Natation - 400 - 2x200 - 4x100 - 8x50`,date:`2025-12-06`,duration:78,distance:3.7,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 3700m

Warm up
200 m @ 02:05-02:22 sec/100m

Amplitude avec pull buoy
400 m @ 02:56-03:32 sec/100m

Répéter 2 fois
Hard
200 m @ 01:58-02:05 sec/100m
Easy
50.0 m @ 02:56-03:32 sec/100m

Amplitude avec pull buoy
400 m @ 02:56-03:32 sec/100m

Répéter 4 fois
Hard
100 m @ 01:52-01:58 sec/100m
Easy
50.0 m @ 02:56-03:32 sec/100m

Amplitude avec pull buoy
400 m @ 02:56-03:32 sec/100m

Répéter 8 fois
Hard
50.0 m @ 01:46-01:52 sec/100m
Easy
50.0 m @ 02:56-03:32 sec/100m

Amplitude avec pull buoy
400 m @ 02:56-03:32 sec/100m`},{name:`Triathlon - Natation - Un classique!!!! mais tellement efficace 20x100`,date:`2025-12-01`,duration:66,distance:2.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2800m

Warm up
600 m @ 03:32-04:26 sec/100m
6x100m récup 15 sec - 3 ou 4 nages changer tout les 25m

Active 20x100
2000 m @ 01:58-02:22 sec/100m
- 20x100m vite, récup 15sec Objectif faire la meilleure moyenne possible

Cool Down
200 m @ 03:32-04:26 sec/100m
crawl souple`},{name:`Triathlon - Natation - Relax Swim`,date:`2025-11-29`,duration:45,distance:1.7,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 1700m

Ce qui fait plaisir, c'est de découvrir qu'en récup on fait un meilleur temps qu'il y a 8 semaines en test !
1700m en 45 minutes, full crawl, avec un 1000m en 20'58", un joli 2'06"/100m, bien mieux que les 2'16"/100m du 07/11 ! 🎉

Warm up
20 min @ 03:50-04:49 sec/100m

Recovery
5 min @ 03:12-03:50 sec/100m

Cool Down
20 min @ 03:50-04:49 sec/100m`},{name:`Triathlon - Natation - 3x4x100 progressif`,date:`2025-11-24`,duration:50,distance:2.2,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2200m

Warm up
600 m @ 03:50-04:49 sec/100m
6x100 2nages R 10sec

Warm up
200 m @ 03:50-04:49 sec/100m
8x25 éducatifs (crawl rattrapé devant) R 5sec

Montée en puissance en 4 étapes
#1 en plaquettes
100 m @ 02:59-03:29 sec/100m
100 m @ 02:35-02:59 sec/100m
100 m @ 02:16-02:35 sec/100m
100 m @ 02:01-02:16 sec/100m

Montée en puissance en 4 étapes
#2 en pullbuoy
100 m @ 02:59-03:29 sec/100m
100 m @ 02:35-02:59 sec/100m
100 m @ 02:16-02:35 sec/100m
100 m @ 02:01-02:16 sec/100m

Montée en puissance en 4 étapes
#3 en crawl (nage complète)
100 m @ 02:59-03:29 sec/100m
100 m @ 02:35-02:59 sec/100m
100 m @ 02:16-02:35 sec/100m
100 m @ 02:01-02:16 sec/100m

Cool Down
200 m @ 03:50-04:49 sec/100m`},{name:`Triathlon - Natation - 10x200 + 8x50`,date:`2025-11-22`,duration:62,distance:2.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2800m

Crawl souple focus technique
200 m @ 03:50-04:49 sec/100m

10x200 recup 20 sec
2000 m @ 02:25-02:46 sec/100m
effort de course #1-5 en plaquettes #6-10 en crawl

8x50m 25 fond 25 souple récup 10sec
400 m @ 02:08-02:25 sec/100m

Cool Down
200 m @ 03:50-04:49 sec/100m`},{name:`Triathlon - Natation - 5x100+4x100+3x100 vite`,date:`2025-11-17`,duration:67,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 3000m

Warm up
500 m @ 03:50-04:49 sec/100m
- 100 souple - 2x100 comme suit (25 bras droit 25 crawl 25 bras gauche 25 crawl) - 4x50 comme suit (25 pouce le long du corps 25 crawl )

Active
600 m @ 02:46-02:59 sec/100m
- 600 palmes

Active
500 m @ 02:35-02:46 sec/100m
- 5x100 vite récup 15sec

Active
300 m @ 02:46-02:59 sec/100m
- 300 pullbuoy faire le moins de mouvements possible, rechercher la glisse

Active
400 m @ 02:25-02:35 sec/100m
-4 x100 vite récup 15sec

Active
200 m @ 02:46-02:59 sec/100m
- 200 pullbuoy faire le moins de mouvements possible, rechercher la glisse

Active
300 m @ 02:16-02:25 sec/100m
- 3 x100 vite récup 15sec

Cool Down
200 m @ 03:50-04:49 sec/100m
souple en brasse`},{name:`Triathlon - Natation - Pas de mur!!!`,date:`2025-11-15`,duration:73,distance:2.7,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2700m

Warm up
300 m @ 03:50-04:49 sec/100m
crawl sans toucher le mur

Active
200 m @ 02:25-02:46 sec/100m
8x25 vite 15 sec de récup départ au T

Recovery
100 m @ 03:12-03:50 sec/100m

Active
500 m @ 02:25-02:46 sec/100m
10x50 vite 20 sec de récup départ au T

Recovery
100 m @ 03:12-03:50 sec/100m

Active
900 m @ 02:25-02:46 sec/100m
3x300 amplitude avec sighting faire demi-tour aux T récup 20sec

Recovery
100 m @ 03:12-03:50 sec/100m

Active
300 m @ 02:25-02:46 sec/100m
Pull amplitude faire demi-tour aux T récup 20sec

Cool Down
200 m @ 03:50-04:49 sec/100m
souple`},{name:`Triathlon - Natation - (6+4)x200 pullbuoy -plaquettes`,date:`2025-11-10`,duration:73,distance:3.1,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 3100m

Warm up
400 m @ 03:50-04:49 sec/100m
4 x100 2 nages récup 15sec

Répéter 6 fois
Hard avec plaquettes
200 m @ 02:08-02:25 sec/100m
Easy
50.0 m @ 03:12-03:50 sec/100m

Répéter 4 fois
Hard avec pullbupy
200 m @ 02:08-02:25 sec/100m
Easy
50.0 m @ 03:12-03:50 sec/100m

Cool Down
200 m @ 03:50-04:49 sec/100m`},{name:`Triathlon - Natation - 2x5x200 Plaquettes/Palmes`,date:`2025-11-08`,duration:73,distance:3,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 3000m

Warm up
600 m @ 03:50-04:49 sec/100m
6x100m ( 50 crawl 25 educ poings fermés, 25 pouces le long du corps) récup 15 sec

Active
1000 m @ 02:25-02:46 sec/100m
5x200 avec plaquettes zone 3-4 récup 20sec

Recovery
100 m @ 03:12-03:50 sec/100m

Active
1000 m @ 02:25-02:46 sec/100m
5x200 avec plames zone 3-4 récup 20sec

Cool Down
300 m @ 03:50-04:49 sec/100m
souple sauf crawl`},{name:`Triathlon - Natation - Des 600 !!!`,date:`2025-11-03`,duration:72,distance:3,tags:[V.sport,V.swimming,V.stage],programs:[`triathlonIronmanProgram`],description:`Total : 3000m

On passe la barre symbolique des 3000m de séance !

Warm up
300 m @ 03:50-04:49 sec/100m
- 6 x 50 25 crawl 25 educ

Active
600 m @ 02:25-02:46 sec/100m
- 6 x 100 , #1,3,5 facile, #2,4,6 vite récup 15 sec

Active
600 m @ 02:25-02:46 sec/100m
3x200 Progressif récup 15sec

Active
600 m @ 02:25-02:46 sec/100m
2x300 pull+plaquettes récup 15sec

Active
600 m @ 02:25-02:46 sec/100m
1x600 pull ou palmes au choix

Active
300 m @ 02:25-02:46 sec/100m
6x50 souple recup 15 sec changer de nage par 50m`},{name:`Triathlon - Natation - Aérobie Amplitude`,date:`2025-11-02`,duration:69,distance:2.5,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2500m

Warm up
400 m @ 03:50-04:49 sec/100m
2x200 (2nages par 50) R10sec

Warm up
300 m @ 03:50-04:49 sec/100m
6x50 (25crawl amplitude 25 eéducatifs) R10sec

Répéter 3 fois
Hard
400 m @ 02:01-02:16 sec/100m
3x400 amplitude rechercher la glisse #1 crawl #2 pullbuoy #3 palmes
Easy
100 m @ 03:12-03:50 sec/100m

Cool Down
300 m @ 03:50-04:49 sec/100m
3x100 souple : 50 crawl-50 brasse ou dos`},{name:`Triathlon - Natation - Séance découverte mermaiding`,date:`2025-10-28`,duration:63,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Découverte d'une discipline aquatique très particulière : le mermaiding.
On enfile une queue de sirène avec une monopalme au bout et c'est parti !
Après un shootong photo et une partie technique pour apprendre les mouvements, on a pu essayer de faire des mouvements synchronisés, mais c'est tellement difficile d'être gracieux avec les jambes attachés !
Beaucoup de travail d'ondulation, les jambes et le dos à deux doigts de la crampe à la fin de la séance !
Mais superbe expérience, ravi de la découverte`},{name:`Triathlon - Natation - Meilleure moyenne !!!`,date:`2025-10-25`,duration:72,distance:2.6,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2600m

Warm up
600 m @ 03:50-04:49 sec/100m
6x(50crawl+25 éduc+25 battements de jambes)

Active
600 m @ 02:25-02:46 sec/100m
6x100 meilleure moyenne possible récup 30 sec

Recovery
100 m @ 03:12-03:50 sec/100m

Active
600 m @ 02:25-02:46 sec/100m
6x100 avec plaquettes meilleure moyenne possible récup 30 sec

Recovery
100 m @ 03:12-03:50 sec/100m

Active
400 m @ 02:25-02:46 sec/100m
8x50 meilleure moyenne récup 15 sec

Cool Down
200 m @ 03:50-04:49 sec/100m
sauf crawl`},{name:`Triathlon - Natation - Vitesse !!!! 16x50 et 10x25`,date:`2025-10-21`,duration:73,distance:2.7,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Total : 2700m

Warm up
800 m @ 03:50-04:49 sec/100m
8x100m multinages (changer de nage au milieu du bassin, pas au mur) 15sec récup

Active
800 m @ 02:08-02:35 sec/100m
16x50 vitesse constante récup 20sec

Recovery
400 m @ 03:12-03:50 sec/100m
4x100 (50 éduc poings fermés, 50 crawl )

Répéter 10 fois
Hard
25.0 m @ 02:01-02:16 sec/100m
A fond!!!
Easy
25.0 m @ 03:12-03:50 sec/100m
souple en crawl, récup 20sec

Cool Down
200 m @ 03:50-04:49 sec/100m`},{name:`Triathlon - Natation - 3*(300/100) + Test 400`,date:`2025-10-18`,duration:75,distance:2.6,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Séance : 2600m

Warm up
400 m @ 00:46-00:57 sec/100m
souple éduc poings fermés sur 50%

Active
300 m @ 00:29-00:33 sec/100m
2x150 crawl progressif sur les 150

Recovery
100 m @ 00:38-00:46 sec/100m
battements de jambes

Active
300 m @ 00:29-00:33 sec/100m
2x150 crawl+ plaquettes progressif

Recovery
100 m @ 00:38-00:46 sec/100m
battements de jambes

Active
300 m @ 00:29-00:33 sec/100m
2x150 crawl+ pull progressif

Recovery
100 m @ 00:38-00:46 sec/100m
battements de jambes

Active
400 m @ 00:25-00:33 sec/100m
Test de 400

Recovery
100 m @ 00:38-00:46 sec/100m

Active
300 m @ 00:29-00:33 sec/100m
6x50 25 craw+25 battements de jambes récup 10 sec

Cool Down
200 m @ 00:46-00:57 sec/100m
en pull`},{name:`Triathlon - Natation - 2*800`,date:`2025-10-13`,duration:82,distance:2.8,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Séance : 2800m

Warm up
300 m @ 03:50-04:49 sec/100m
300 crawl souple rechercher la glisse

Warm up
300 m @ 03:50-04:49 sec/100m
3 x100 : récup 15 sec (25 crawl, 25 battements de jambes, 25 crawl, 25 éduc doigts surface)

Active
1600 m @ 02:25-02:46 sec/100m
- 2x800 allure presque comme sur le 1500m, récup 30sec

Active
400 m @ 02:25-02:46 sec/100m
- 8x50 départ pieds au sol (pas de poussée contre le mur), meilleure moyenne possible, récup 15sec

Cool Down
200 m @ 03:50-04:49 sec/100m
souple en dos à 2 bras, crawl et brasse`},{name:`Triathlon - Natation - 30*50 crawl`,date:`2025-10-12`,duration:73,distance:2.7,tags:[V.sport,V.swimming],programs:[`triathlonIronmanProgram`],description:`Séance : 2700m

Warm up
800 m @ 03:50-04:49 sec/100m
2x(300 crawl + 50 brasse +50 battements de jambes) récup 20sec

Active
1500 m @ 02:25-02:46 sec/100m
30x50 crawl récup 20sec (10 en plaquettes, 10 en pull, 10 sans matériel)

Cool Down
400 m @ 03:50-04:49 sec/100m`},{name:`Triathlon - Test natation 1000m 👑`,date:`2025-10-07`,duration:30,distance:1.3,tags:[V.sport,V.swimming,V.test,V.first],programs:[`triathlonIronmanProgram`],description:`Résultat : 22'58"

Test d'évaluation pour la préparation triathlon.
Objectif : effectuer 1000m le plus rapidement possible
100m crawl
100m brasse
Test
- 200m crawl R5"
- 4x(100m crawl R5" - 100m brasse R5")
RC 100m brasse

Total 1300m
Impossible d'enchainer 1000m de crawl`}],tu={id:`calisthenicsTMAEasyProgram`,name:`Callisthénie - The Movement Athlete - Facile`,tagColor:`violet700`,highlights:[{label:`Plus longue activité`,type:`longest-duration`},{label:`Etapes clés`,type:`tag-activities`,tags:[V.stage]}]},nu={id:`readingNovelProgram`,name:`Lecture - 5h/jour`,tagColor:`yellow700`,highlights:[{label:`Plus longue activité`,type:`longest-duration`}]},ru={id:`runningMarathonProgram`,name:`Course à pied - Marathon`,tagColor:`lime700`,highlights:[{label:`Plus longue activité`,type:`longest-duration`},{label:`Plus longue distance`,type:`longest-distance`},{label:`Tests`,type:`tag-activities`,tags:[V.test]},{label:`Compétitions`,type:`tag-activities`,tags:[V.competition]}]},iu={id:`geocachingRennesProgram`,name:`Géocaching - Rennes intra-rocade`,tagColor:`sky700`,highlights:[{label:`Plus longue activité`,type:`longest-duration`},{label:`Plus longue distance`,type:`longest-distance`}]},au={id:`zwiftPlatineProgram`,name:`Zwift - Platine`,tagColor:`orange700`,highlights:[{label:`Plus longue activité`,type:`longest-duration`},{label:`Plus longue distance`,type:`longest-distance`},{label:`Tests`,type:`tag-activities`,tags:[V.test]}]},ou=[{id:`triathlonIronmanProgram`,name:`Triathlon - Ironman`,tagColor:`cyan700`,highlights:[{label:`Nombre de sessions de natation`,type:`count`,tags:[V.swimming]},{label:`Plus longue activité de natation`,type:`longest-duration`,tags:[V.swimming]},{label:`Plus longue distance en natation`,type:`longest-distance`,tags:[V.swimming]},{label:`Nombre de sessions de vélo`,type:`count`,tags:[V.virtualCycling,V.cycling]},{label:`Plus longue activité vélo`,type:`longest-duration`,tags:[V.virtualCycling,V.cycling]},{label:`Plus longue distance à vélo`,type:`longest-distance`,tags:[V.virtualCycling,V.cycling]},{label:`Nombre de sessions de course à pied`,type:`count`,tags:[V.running]},{label:`Plus longue activité course à pied`,type:`longest-duration`,tags:[V.running]},{label:`Plus longue distance en course à pied`,type:`longest-distance`,tags:[V.running]},{label:`Tests`,type:`tag-activities`,tags:[V.test]},{label:`Compétitions`,type:`tag-activities`,tags:[V.competition]}]},au,{id:`dndAdventuresProgram`,name:`Aventures D&D`,tagColor:`lime700`,highlights:[{label:`Plus longue activité`,type:`longest-duration`}]},iu,ru,nu,tu,{id:`backyardUltraProgram`,name:`Backyard Ultra`,tagColor:`yellow700`,highlights:[{label:`Plus longue activité`,type:`longest-duration`},{label:`Plus longue distance`,type:`longest-distance`},{label:`Tests`,type:`tag-activities`,tags:[V.test]},{label:`Compétitions`,type:`tag-activities`,tags:[V.competition]}]}],su=[...Kl,...Ql,...$l,...Xl,...Yl,...eu,...ql,...Jl,...Zl],cu={red400:`bg-red-400`,orange400:`bg-orange-400`,amber400:`bg-amber-400`,yellow400:`bg-yellow-400`,lime400:`bg-lime-400`,green400:`bg-green-400`,emerald400:`bg-emerald-400`,teal400:`bg-teal-400`,cyan400:`bg-cyan-400`,sky400:`bg-sky-400`,blue400:`bg-blue-400`,indigo400:`bg-indigo-400`,violet400:`bg-violet-400`,purple400:`bg-purple-400`,fuchsia400:`bg-fuchsia-400`,pink400:`bg-pink-400`,rose400:`bg-rose-400`,slate400:`bg-slate-400`,gray400:`bg-gray-400`,zinc400:`bg-zinc-400`,neutral400:`bg-neutral-400`,stone400:`bg-stone-400`,taupe400:`bg-taupe-400`,mauve400:`bg-mauve-400`,mist400:`bg-mist-400`,olive400:`bg-olive-400`,red500:`bg-red-500`,orange500:`bg-orange-500`,amber500:`bg-amber-500`,yellow500:`bg-yellow-500`,lime500:`bg-lime-500`,green500:`bg-green-500`,emerald500:`bg-emerald-500`,teal500:`bg-teal-500`,cyan500:`bg-cyan-500`,sky500:`bg-sky-500`,blue500:`bg-blue-500`,indigo500:`bg-indigo-500`,violet500:`bg-violet-500`,purple500:`bg-purple-500`,fuchsia500:`bg-fuchsia-500`,pink500:`bg-pink-500`,rose500:`bg-rose-500`,slate500:`bg-slate-500`,gray500:`bg-gray-500`,zinc500:`bg-zinc-500`,neutral500:`bg-neutral-500`,stone500:`bg-stone-500`,taupe500:`bg-taupe-500`,mauve500:`bg-mauve-500`,mist500:`bg-mist-500`,olive500:`bg-olive-500`,red600:`bg-red-600`,orange600:`bg-orange-600`,amber600:`bg-amber-600`,yellow600:`bg-yellow-600`,lime600:`bg-lime-600`,green600:`bg-green-600`,emerald600:`bg-emerald-600`,teal600:`bg-teal-600`,cyan600:`bg-cyan-600`,sky600:`bg-sky-600`,blue600:`bg-blue-600`,indigo600:`bg-indigo-600`,violet600:`bg-violet-600`,purple600:`bg-purple-600`,fuchsia600:`bg-fuchsia-600`,pink600:`bg-pink-600`,rose600:`bg-rose-600`,slate600:`bg-slate-600`,gray600:`bg-gray-600`,zinc600:`bg-zinc-600`,neutral600:`bg-neutral-600`,stone600:`bg-stone-600`,taupe600:`bg-taupe-600`,mauve600:`bg-mauve-600`,mist600:`bg-mist-600`,olive600:`bg-olive-600`,red700:`bg-red-700`,orange700:`bg-orange-700`,amber700:`bg-amber-700`,yellow700:`bg-yellow-700`,lime700:`bg-lime-700`,green700:`bg-green-700`,emerald700:`bg-emerald-700`,teal700:`bg-teal-700`,cyan700:`bg-cyan-700`,sky700:`bg-sky-700`,blue700:`bg-blue-700`,indigo700:`bg-indigo-700`,violet700:`bg-violet-700`,purple700:`bg-purple-700`,fuchsia700:`bg-fuchsia-700`,pink700:`bg-pink-700`,rose700:`bg-rose-700`,slate700:`bg-slate-700`,gray700:`bg-gray-700`,zinc700:`bg-zinc-700`,neutral700:`bg-neutral-700`,stone700:`bg-stone-700`,taupe700:`bg-taupe-700`,mauve700:`bg-mauve-700`,mist700:`bg-mist-700`,olive700:`bg-olive-700`};function lu(e,t=`-`){if(!e||typeof e==`string`&&e.trim()===``)return t;let n=typeof e==`string`?new Date(e):e;return isNaN(n.getTime())?t:new Intl.DateTimeFormat(`fr-FR`).format(n)}function uu(e){let t=Math.floor(e/1440),n=Math.floor(e%1440/60),r=e%60,i=[],a=e=>String(e).padStart(2,`0`);return t&&i.push(`${a(t)} j`),(n||t)&&i.push(`${a(n)} h`),i.push(`${a(r)} min`),i.join(` `)}function du(e){let t=[];for(let n=0;n<5;n++){let r=e-n;r>=1?t.push(`★`):r>=.5&&t.push(`½`)}return t.join(` `)}function fu(e){return e===`material`?`Matériel`:`Logiciel`}function pu(e){return e===0?`Gratuit`:e.toString().concat(`€`)}function mu(e,t=50){return e?e.length>t?e.slice(0,t)+`…`:e:``}var hu={class:`flex flex-col md:flex-row md:justify-between gap-2 mb-4`},gu={class:`flex flex-wrap gap-1`},_u={class:`text-heading mb-2`},vu={class:`flex flex-wrap gap-1 mb-2`},yu={key:0},bu={key:1},xu={class:`m-2 whitespace-pre-line`},Su={class:`flex justify-end`},Cu=j({__name:`ActivityModalComponent`,props:{activity:{}},emits:[`close`],setup(e,{emit:t}){let n=e,r=t,i=Object.fromEntries(ou.map(e=>[e.id,e])),a=Wa(()=>n.activity.programs.map(e=>i[e]).filter(e=>e!==void 0));return Sr(()=>{document.body.style.overflow=`hidden`}),Er(()=>{document.body.style.overflow=``}),(t,n)=>(P(),F(`div`,{class:`fixed inset-0 flex items-center justify-center z-200 backdrop-blur-sm bg-blur p-4`,onClick:n[2]||=e=>r(`close`)},[I(`div`,{class:`card p-4 md:p-6 rounded-xl md:max-w-2xl max-h-full overflow-y-auto`,onClick:n[1]||=Po(()=>{},[`stop`])},[I(`div`,hu,[I(`div`,gu,[(P(!0),F(N,null,M(a.value,e=>(P(),F(`span`,{key:e.id,class:ye([`px-2 rounded-sm text-light`,A(cu)[e.tagColor]])},D(e.name),3))),128))]),I(`p`,null,D(A(lu)(e.activity.date)),1)]),I(`h2`,_u,D(e.activity.name),1),I(`div`,vu,[(P(!0),F(N,null,M(e.activity.tags,e=>(P(),F(`span`,{key:e.label,class:ye([`px-2 py-0.5 rounded text-light`,A(cu)[e.color]])},D(e.label),3))),128))]),e.activity.duration?(P(),F(`p`,yu,[n[3]||=I(`strong`,null,`Durée :`,-1),ma(` `+D(A(uu)(e.activity.duration)),1)])):ga(``,!0),e.activity.distance?(P(),F(`p`,bu,[n[4]||=I(`strong`,null,`Distance :`,-1),ma(` `+D(e.activity.distance)+` km`,1)])):ga(``,!0),n[5]||=I(`div`,{class:`separator mt-2 h-px mx-16`},null,-1),I(`p`,xu,D(e.activity.description),1),I(`div`,Su,[I(`button`,{onClick:n[0]||=e=>r(`close`),class:`button px-4 py-2 rounded`},`Fermer`)])])]))}}),wu={code:`fr`,week:{dow:1,doy:4},buttonText:{prev:`Précédent`,next:`Suivant`,today:`Aujourd'hui`,year:`Année`,month:`Mois`,week:`Semaine`,day:`Jour`,list:`Planning`},weekText:`Sem.`,weekTextLong:`Semaine`,allDayText:`Toute la journée`,moreLinkText:`en plus`,noEventsText:`Aucun évènement à afficher`},Tu,H,Eu,Du,Ou,ku,Au,ju,Mu,Nu={},Pu=[],Fu=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;function Iu(e,t){for(var n in t)e[n]=t[n];return e}function Lu(e){var t=e.parentNode;t&&t.removeChild(e)}function U(e,t,n){var r,i,a,o={};for(a in t)a==`key`?r=t[a]:a==`ref`?i=t[a]:o[a]=t[a];if(arguments.length>2&&(o.children=arguments.length>3?Tu.call(arguments,2):n),typeof e==`function`&&e.defaultProps!=null)for(a in e.defaultProps)o[a]===void 0&&(o[a]=e.defaultProps[a]);return Ru(e,o,r,i,null)}function Ru(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,__h:null,constructor:void 0,__v:i??++Eu};return i==null&&H.vnode!=null&&H.vnode(a),a}function zu(){return{current:null}}function W(e){return e.children}function Bu(e,t,n,r,i){for(var a in n)a===`children`||a===`key`||a in t||Hu(e,a,null,n[a],r);for(a in t)i&&typeof t[a]!=`function`||a===`children`||a===`key`||a===`value`||a===`checked`||n[a]===t[a]||Hu(e,a,t[a],n[a],r)}function Vu(e,t,n){t[0]===`-`?e.setProperty(t,n??``):e[t]=n==null?``:typeof n!=`number`||Fu.test(t)?n:n+`px`}function Hu(e,t,n,r,i){var a;n:if(t===`style`)if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||Vu(e.style,t,``);if(n)for(t in n)r&&n[t]===r[t]||Vu(e.style,t,n[t])}else if(t[0]===`o`&&t[1]===`n`)a=t!==(t=t.replace(/Capture$/,``)),t=t.toLowerCase()in e?t.toLowerCase().slice(2):t.slice(2),e.l||={},e.l[t+a]=n,n?r||e.addEventListener(t,a?Wu:Uu,a):e.removeEventListener(t,a?Wu:Uu,a);else if(t!==`dangerouslySetInnerHTML`){if(i)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!==`width`&&t!==`height`&&t!==`href`&&t!==`list`&&t!==`form`&&t!==`tabIndex`&&t!==`download`&&t in e)try{e[t]=n??``;break n}catch{}typeof n==`function`||(n==null||!1===n&&t.indexOf(`-`)==-1?e.removeAttribute(t):e.setAttribute(t,n))}}function Uu(e){Ou=!0;try{return this.l[e.type+!1](H.event?H.event(e):e)}finally{Ou=!1}}function Wu(e){Ou=!0;try{return this.l[e.type+!0](H.event?H.event(e):e)}finally{Ou=!1}}function Gu(e,t){this.props=e,this.context=t}function Ku(e,t){if(t==null)return e.__?Ku(e.__,e.__.__k.indexOf(e)+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type==`function`?Ku(e):null}function qu(e){var t,n;if((e=e.__)!=null&&e.__c!=null){for(e.__e=e.__c.base=null,t=0;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null){e.__e=e.__c.base=n.__e;break}return qu(e)}}function Ju(e){Ou?setTimeout(e):ju(e)}function Yu(e){(!e.__d&&(e.__d=!0)&&ku.push(e)&&!Xu.__r++||Au!==H.debounceRendering)&&((Au=H.debounceRendering)||Ju)(Xu)}function Xu(){var e,t,n,r,i,a,o,s;for(ku.sort(function(e,t){return e.__v.__b-t.__v.__b});e=ku.shift();)e.__d&&(t=ku.length,r=void 0,i=void 0,o=(a=(n=e).__v).__e,(s=n.__P)&&(r=[],(i=Iu({},a)).__v=a.__v+1,nd(s,a,i,n.__n,s.ownerSVGElement!==void 0,a.__h==null?null:[o],r,o??Ku(a),a.__h),rd(r,a),a.__e!=o&&qu(a)),ku.length>t&&ku.sort(function(e,t){return e.__v.__b-t.__v.__b}));Xu.__r=0}function Zu(e,t,n,r,i,a,o,s,c,l){var u,d,f,p,m,h,g,_=r&&r.__k||Pu,v=_.length;for(n.__k=[],u=0;u<t.length;u++)if((p=n.__k[u]=(p=t[u])==null||typeof p==`boolean`?null:typeof p==`string`||typeof p==`number`||typeof p==`bigint`?Ru(null,p,null,null,p):Array.isArray(p)?Ru(W,{children:p},null,null,null):p.__b>0?Ru(p.type,p.props,p.key,p.ref?p.ref:null,p.__v):p)!=null){if(p.__=n,p.__b=n.__b+1,(f=_[u])===null||f&&p.key==f.key&&p.type===f.type)_[u]=void 0;else for(d=0;d<v;d++){if((f=_[d])&&p.key==f.key&&p.type===f.type){_[d]=void 0;break}f=null}nd(e,p,f||=Nu,i,a,o,s,c,l),m=p.__e,(d=p.ref)&&f.ref!=d&&(g||=[],f.ref&&g.push(f.ref,null,p),g.push(d,p.__c||m,p)),m==null?c&&f.__e==c&&c.parentNode!=e&&(c=Ku(f)):(h??=m,typeof p.type==`function`&&p.__k===f.__k?p.__d=c=Qu(p,c,e):c=ed(e,p,f,_,m,c),typeof n.type==`function`&&(n.__d=c))}for(n.__e=h,u=v;u--;)_[u]!=null&&(typeof n.type==`function`&&_[u].__e!=null&&_[u].__e==n.__d&&(n.__d=td(r).nextSibling),od(_[u],_[u]));if(g)for(u=0;u<g.length;u++)ad(g[u],g[++u],g[++u])}function Qu(e,t,n){for(var r,i=e.__k,a=0;i&&a<i.length;a++)(r=i[a])&&(r.__=e,t=typeof r.type==`function`?Qu(r,t,n):ed(n,r,r,i,r.__e,t));return t}function $u(e,t){return t||=[],e==null||typeof e==`boolean`||(Array.isArray(e)?e.some(function(e){$u(e,t)}):t.push(e)),t}function ed(e,t,n,r,i,a){var o,s,c;if(t.__d!==void 0)o=t.__d,t.__d=void 0;else if(n==null||i!=a||i.parentNode==null)n:if(a==null||a.parentNode!==e)e.appendChild(i),o=null;else{for(s=a,c=0;(s=s.nextSibling)&&c<r.length;c+=1)if(s==i)break n;e.insertBefore(i,a),o=a}return o===void 0?i.nextSibling:o}function td(e){var t,n,r;if(e.type==null||typeof e.type==`string`)return e.__e;if(e.__k){for(t=e.__k.length-1;t>=0;t--)if((n=e.__k[t])&&(r=td(n)))return r}return null}function nd(e,t,n,r,i,a,o,s,c){var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w=t.type;if(t.constructor!==void 0)return null;n.__h!=null&&(c=n.__h,s=t.__e=n.__e,t.__h=null,a=[s]),(l=H.__b)&&l(t);try{n:if(typeof w==`function`){if(g=t.props,_=(l=w.contextType)&&r[l.__c],v=l?_?_.props.value:l.__:r,n.__c?h=(u=t.__c=n.__c).__=u.__E:(`prototype`in w&&w.prototype.render?t.__c=u=new w(g,v):(t.__c=u=new Gu(g,v),u.constructor=w,u.render=sd),_&&_.sub(u),u.props=g,u.state||={},u.context=v,u.__n=r,d=u.__d=!0,u.__h=[],u._sb=[]),u.__s??=u.state,w.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=Iu({},u.__s)),Iu(u.__s,w.getDerivedStateFromProps(g,u.__s))),f=u.props,p=u.state,u.__v=t,d)w.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(w.getDerivedStateFromProps==null&&g!==f&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(g,v),!u.__e&&u.shouldComponentUpdate!=null&&!1===u.shouldComponentUpdate(g,u.__s,v)||t.__v===n.__v){for(t.__v!==n.__v&&(u.props=g,u.state=u.__s,u.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.forEach(function(e){e&&(e.__=t)}),y=0;y<u._sb.length;y++)u.__h.push(u._sb[y]);u._sb=[],u.__h.length&&o.push(u);break n}u.componentWillUpdate!=null&&u.componentWillUpdate(g,u.__s,v),u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(f,p,m)})}if(u.context=v,u.props=g,u.__P=e,b=H.__r,x=0,`prototype`in w&&w.prototype.render){for(u.state=u.__s,u.__d=!1,b&&b(t),l=u.render(u.props,u.state,u.context),S=0;S<u._sb.length;S++)u.__h.push(u._sb[S]);u._sb=[]}else do u.__d=!1,b&&b(t),l=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++x<25);u.state=u.__s,u.getChildContext!=null&&(r=Iu(Iu({},r),u.getChildContext())),d||u.getSnapshotBeforeUpdate==null||(m=u.getSnapshotBeforeUpdate(f,p)),C=l!=null&&l.type===W&&l.key==null?l.props.children:l,Zu(e,Array.isArray(C)?C:[C],t,n,r,i,a,o,s,c),u.base=t.__e,t.__h=null,u.__h.length&&o.push(u),h&&(u.__E=u.__=null),u.__e=!1}else a==null&&t.__v===n.__v?(t.__k=n.__k,t.__e=n.__e):t.__e=id(n.__e,t,n,r,i,a,o,c);(l=H.diffed)&&l(t)}catch(e){t.__v=null,(c||a!=null)&&(t.__e=s,t.__h=!!c,a[a.indexOf(s)]=null),H.__e(e,t,n)}}function rd(e,t){H.__c&&H.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){H.__e(e,t.__v)}})}function id(e,t,n,r,i,a,o,s){var c,l,u,d=n.props,f=t.props,p=t.type,m=0;if(p===`svg`&&(i=!0),a!=null){for(;m<a.length;m++)if((c=a[m])&&`setAttribute`in c==!!p&&(p?c.localName===p:c.nodeType===3)){e=c,a[m]=null;break}}if(e==null){if(p===null)return document.createTextNode(f);e=i?document.createElementNS(`http://www.w3.org/2000/svg`,p):document.createElement(p,f.is&&f),a=null,s=!1}if(p===null)d===f||s&&e.data===f||(e.data=f);else{if(a&&=Tu.call(e.childNodes),l=(d=n.props||Nu).dangerouslySetInnerHTML,u=f.dangerouslySetInnerHTML,!s){if(a!=null)for(d={},m=0;m<e.attributes.length;m++)d[e.attributes[m].name]=e.attributes[m].value;(u||l)&&(u&&(l&&u.__html==l.__html||u.__html===e.innerHTML)||(e.innerHTML=u&&u.__html||``))}if(Bu(e,f,d,i,s),u)t.__k=[];else if(m=t.props.children,Zu(e,Array.isArray(m)?m:[m],t,n,r,i&&p!==`foreignObject`,a,o,a?a[0]:n.__k&&Ku(n,0),s),a!=null)for(m=a.length;m--;)a[m]!=null&&Lu(a[m]);s||(`value`in f&&(m=f.value)!==void 0&&(m!==e.value||p===`progress`&&!m||p===`option`&&m!==d.value)&&Hu(e,`value`,m,d.value,!1),`checked`in f&&(m=f.checked)!==void 0&&m!==e.checked&&Hu(e,`checked`,m,d.checked,!1))}return e}function ad(e,t,n){try{typeof e==`function`?e(t):e.current=t}catch(e){H.__e(e,n)}}function od(e,t,n){var r,i;if(H.unmount&&H.unmount(e),(r=e.ref)&&(r.current&&r.current!==e.__e||ad(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(e){H.__e(e,t)}r.base=r.__P=null,e.__c=void 0}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&od(r[i],t,n||typeof e.type!=`function`);n||e.__e==null||Lu(e.__e),e.__=e.__e=e.__d=void 0}function sd(e,t,n){return this.constructor(e,n)}function cd(e,t,n){var r,i,a;H.__&&H.__(e,t),i=(r=typeof n==`function`)?null:n&&n.__k||t.__k,a=[],nd(t,e=(!r&&n||t).__k=U(W,null,[e]),i||Nu,Nu,t.ownerSVGElement!==void 0,!r&&n?[n]:i?null:t.firstChild?Tu.call(t.childNodes):null,a,!r&&n?n:i?i.__e:t.firstChild,r),rd(a,e)}function ld(e,t){var n={__c:t=`__cC`+ Mu++,__:e,Consumer:function(e,t){return e.children(t)},Provider:function(e){var n,r;return this.getChildContext||(n=[],(r={})[t]=this,this.getChildContext=function(){return r},this.shouldComponentUpdate=function(e){this.props.value!==e.value&&n.some(function(e){e.__e=!0,Yu(e)})},this.sub=function(e){n.push(e);var t=e.componentWillUnmount;e.componentWillUnmount=function(){n.splice(n.indexOf(e),1),t&&t.call(e)}}),e.children}};return n.Provider.__=n.Consumer.contextType=n}Tu=Pu.slice,H={__e:function(e,t,n,r){for(var i,a,o;t=t.__;)if((i=t.__c)&&!i.__)try{if((a=i.constructor)&&a.getDerivedStateFromError!=null&&(i.setState(a.getDerivedStateFromError(e)),o=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,r||{}),o=i.__d),o)return i.__E=i}catch(t){e=t}throw e}},Eu=0,Du=function(e){return e!=null&&e.constructor===void 0},Ou=!1,Gu.prototype.setState=function(e,t){var n=this.__s!=null&&this.__s!==this.state?this.__s:this.__s=Iu({},this.state);typeof e==`function`&&(e=e(Iu({},n),this.props)),e&&Iu(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Yu(this))},Gu.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Yu(this))},Gu.prototype.render=W,ku=[],ju=typeof Promise==`function`?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Xu.__r=0,Mu=0;var ud,dd,fd,pd=[],md=[],hd=H.__b,gd=H.__r,_d=H.diffed,vd=H.__c,yd=H.unmount;function bd(){for(var e;e=pd.shift();)if(e.__P&&e.__H)try{e.__H.__h.forEach(Cd),e.__H.__h.forEach(wd),e.__H.__h=[]}catch(t){e.__H.__h=[],H.__e(t,e.__v)}}H.__b=function(e){ud=null,hd&&hd(e)},H.__r=function(e){gd&&gd(e);var t=(ud=e.__c).__H;t&&(dd===ud?(t.__h=[],ud.__h=[],t.__.forEach(function(e){e.__N&&(e.__=e.__N),e.__V=md,e.__N=e.i=void 0})):(t.__h.forEach(Cd),t.__h.forEach(wd),t.__h=[])),dd=ud},H.diffed=function(e){_d&&_d(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(pd.push(t)!==1&&fd===H.requestAnimationFrame||((fd=H.requestAnimationFrame)||Sd)(bd)),t.__H.__.forEach(function(e){e.i&&(e.__H=e.i),e.__V!==md&&(e.__=e.__V),e.i=void 0,e.__V=md})),dd=ud=null},H.__c=function(e,t){t.some(function(e){try{e.__h.forEach(Cd),e.__h=e.__h.filter(function(e){return!e.__||wd(e)})}catch(n){t.some(function(e){e.__h&&=[]}),t=[],H.__e(n,e.__v)}}),vd&&vd(e,t)},H.unmount=function(e){yd&&yd(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.forEach(function(e){try{Cd(e)}catch(e){t=e}}),n.__H=void 0,t&&H.__e(t,n.__v))};var xd=typeof requestAnimationFrame==`function`;function Sd(e){var t,n=function(){clearTimeout(r),xd&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,100);xd&&(t=requestAnimationFrame(n))}function Cd(e){var t=ud,n=e.__c;typeof n==`function`&&(e.__c=void 0,n()),ud=t}function wd(e){var t=ud;e.__c=e.__(),ud=t}function Td(e,t){for(var n in t)e[n]=t[n];return e}function Ed(e,t){for(var n in e)if(n!==`__source`&&!(n in t))return!0;for(var r in t)if(r!==`__source`&&e[r]!==t[r])return!0;return!1}function Dd(e){this.props=e}(Dd.prototype=new Gu).isPureReactComponent=!0,Dd.prototype.shouldComponentUpdate=function(e,t){return Ed(this.props,e)||Ed(this.state,t)};var Od=H.__b;H.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),Od&&Od(e)},typeof Symbol<`u`&&Symbol.for;var kd=H.__e;H.__e=function(e,t,n,r){if(e.then){for(var i,a=t;a=a.__;)if((i=a.__c)&&i.__c)return t.__e??(t.__e=n.__e,t.__k=n.__k),i.__c(e,t)}kd(e,t,n,r)};var Ad=H.unmount;function jd(e,t,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(e){typeof e.__c==`function`&&e.__c()}),e.__c.__H=null),(e=Td({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=t),e.__c=null),e.__k=e.__k&&e.__k.map(function(e){return jd(e,t,n)})),e}function Md(e,t,n){return e&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(e){return Md(e,t,n)}),e.__c&&e.__c.__P===t&&(e.__e&&n.insertBefore(e.__e,e.__d),e.__c.__e=!0,e.__c.__P=n)),e}function Nd(){this.__u=0,this.t=null,this.__b=null}function Pd(e){var t=e.__.__c;return t&&t.__a&&t.__a(e)}function Fd(){this.u=null,this.o=null}H.unmount=function(e){var t=e.__c;t&&t.__R&&t.__R(),t&&!0===e.__h&&(e.type=null),Ad&&Ad(e)},(Nd.prototype=new Gu).__c=function(e,t){var n=t.__c,r=this;r.t??=[],r.t.push(n);var i=Pd(r.__v),a=!1,o=function(){a||(a=!0,n.__R=null,i?i(s):s())};n.__R=o;var s=function(){if(!--r.__u){if(r.state.__a){var e=r.state.__a;r.__v.__k[0]=Md(e,e.__c.__P,e.__c.__O)}var t;for(r.setState({__a:r.__b=null});t=r.t.pop();)t.forceUpdate()}},c=!0===t.__h;r.__u++||c||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(o,o)},Nd.prototype.componentWillUnmount=function(){this.t=[]},Nd.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var n=document.createElement(`div`),r=this.__v.__k[0].__c;this.__v.__k[0]=jd(this.__b,n,r.__O=r.__P)}this.__b=null}var i=t.__a&&U(W,null,e.fallback);return i&&(i.__h=null),[U(W,null,t.__a?null:e.children),i]};var Id=function(e,t,n){if(++n[1]===n[0]&&e.o.delete(t),e.props.revealOrder&&(e.props.revealOrder[0]!==`t`||!e.o.size))for(n=e.u;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.u=n=n[2]}};function Ld(e){return this.getChildContext=function(){return e.context},e.children}function Rd(e){var t=this,n=e.i;t.componentWillUnmount=function(){cd(null,t.l),t.l=null,t.i=null},t.i&&t.i!==n&&t.componentWillUnmount(),e.__v?(t.l||=(t.i=n,{nodeType:1,parentNode:n,childNodes:[],appendChild:function(e){this.childNodes.push(e),t.i.appendChild(e)},insertBefore:function(e,n){this.childNodes.push(e),t.i.appendChild(e)},removeChild:function(e){this.childNodes.splice(this.childNodes.indexOf(e)>>>1,1),t.i.removeChild(e)}}),cd(U(Ld,{context:t.context},e.__v),t.l)):t.l&&t.componentWillUnmount()}function zd(e,t){var n=U(Rd,{__v:e,i:t});return n.containerInfo=t,n}(Fd.prototype=new Gu).__a=function(e){var t=this,n=Pd(t.__v),r=t.o.get(e);return r[0]++,function(i){var a=function(){t.props.revealOrder?(r.push(i),Id(t,e,r)):i()};n?n(a):a()}},Fd.prototype.render=function(e){this.u=null,this.o=new Map;var t=$u(e.children);e.revealOrder&&e.revealOrder[0]===`b`&&t.reverse();for(var n=t.length;n--;)this.o.set(t[n],this.u=[1,0,this.u]);return e.children},Fd.prototype.componentDidUpdate=Fd.prototype.componentDidMount=function(){var e=this;this.o.forEach(function(t,n){Id(e,n,t)})};var Bd=typeof Symbol<`u`&&Symbol.for&&Symbol.for(`react.element`)||60103,Vd=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Hd=typeof document<`u`,Ud=function(e){return(typeof Symbol<`u`&&typeof Symbol()==`symbol`?/fil|che|rad/i:/fil|che|ra/i).test(e)};Gu.prototype.isReactComponent={},[`componentWillMount`,`componentWillReceiveProps`,`componentWillUpdate`].forEach(function(e){Object.defineProperty(Gu.prototype,e,{configurable:!0,get:function(){return this[`UNSAFE_`+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var Wd=H.event;function Gd(){}function Kd(){return this.cancelBubble}function qd(){return this.defaultPrevented}H.event=function(e){return Wd&&(e=Wd(e)),e.persist=Gd,e.isPropagationStopped=Kd,e.isDefaultPrevented=qd,e.nativeEvent=e};var Jd={configurable:!0,get:function(){return this.class}},Yd=H.vnode;H.vnode=function(e){var t=e.type,n=e.props,r=n;if(typeof t==`string`){var i=t.indexOf(`-`)===-1;for(var a in r={},n){var o=n[a];Hd&&a===`children`&&t===`noscript`||a===`value`&&`defaultValue`in n&&o==null||(a===`defaultValue`&&`value`in n&&n.value==null?a=`value`:a===`download`&&!0===o?o=``:/ondoubleclick/i.test(a)?a=`ondblclick`:/^onchange(textarea|input)/i.test(a+t)&&!Ud(n.type)?a=`oninput`:/^onfocus$/i.test(a)?a=`onfocusin`:/^onblur$/i.test(a)?a=`onfocusout`:/^on(Ani|Tra|Tou|BeforeInp|Compo)/.test(a)?a=a.toLowerCase():i&&Vd.test(a)?a=a.replace(/[A-Z0-9]/g,`-$&`).toLowerCase():o===null&&(o=void 0),/^oninput$/i.test(a)&&(a=a.toLowerCase(),r[a]&&(a=`oninputCapture`)),r[a]=o)}t==`select`&&r.multiple&&Array.isArray(r.value)&&(r.value=$u(n.children).forEach(function(e){e.props.selected=r.value.indexOf(e.props.value)!=-1})),t==`select`&&r.defaultValue!=null&&(r.value=$u(n.children).forEach(function(e){e.props.selected=r.multiple?r.defaultValue.indexOf(e.props.value)!=-1:r.defaultValue==e.props.value})),e.props=r,n.class!=n.className&&(Jd.enumerable=`className`in n,n.className!=null&&(r.class=n.className),Object.defineProperty(r,`className`,Jd))}e.$$typeof=Bd,Yd&&Yd(e)};var Xd=H.__r;H.__r=function(e){Xd&&Xd(e),e.__c};var Zd=[],Qd=new Map;function $d(e){Zd.push(e),Qd.forEach(t=>{rf(t,e)})}function ef(e){e.isConnected&&e.getRootNode&&tf(e.getRootNode())}function tf(e){let t=Qd.get(e);if(!t||!t.isConnected){if(t=e.querySelector(`style[data-fullcalendar]`),!t){t=document.createElement(`style`),t.setAttribute(`data-fullcalendar`,``);let n=of();n&&(t.nonce=n);let r=e===document?document.head:e,i=e===document?r.querySelector(`script,link[rel=stylesheet],link[as=style],style`):r.firstChild;r.insertBefore(t,i)}Qd.set(e,t),nf(t)}}function nf(e){for(let t of Zd)rf(e,t)}function rf(e,t){let{sheet:n}=e,r=n.cssRules.length;t.split(`}`).forEach((e,t)=>{e=e.trim(),e&&n.insertRule(e+`}`,r+t)})}var af;function of(){return af===void 0&&(af=sf()),af}function sf(){let e=document.querySelector(`meta[name="csp-nonce"]`);if(e&&e.hasAttribute(`content`))return e.getAttribute(`content`);let t=document.querySelector(`script[nonce]`);return t&&t.nonce||``}typeof document<`u`&&tf(document),$d(`:root{--fc-small-font-size:.85em;--fc-page-bg-color:#fff;--fc-neutral-bg-color:hsla(0,0%,82%,.3);--fc-neutral-text-color:grey;--fc-border-color:#ddd;--fc-button-text-color:#fff;--fc-button-bg-color:#2c3e50;--fc-button-border-color:#2c3e50;--fc-button-hover-bg-color:#1e2b37;--fc-button-hover-border-color:#1a252f;--fc-button-active-bg-color:#1a252f;--fc-button-active-border-color:#151e27;--fc-event-bg-color:#3788d8;--fc-event-border-color:#3788d8;--fc-event-text-color:#fff;--fc-event-selected-overlay-color:rgba(0,0,0,.25);--fc-more-link-bg-color:#d0d0d0;--fc-more-link-text-color:inherit;--fc-event-resizer-thickness:8px;--fc-event-resizer-dot-total-width:8px;--fc-event-resizer-dot-border-width:1px;--fc-non-business-color:hsla(0,0%,84%,.3);--fc-bg-event-color:#8fdf82;--fc-bg-event-opacity:0.3;--fc-highlight-color:rgba(188,232,241,.3);--fc-today-bg-color:rgba(255,220,40,.15);--fc-now-indicator-color:red}.fc-not-allowed,.fc-not-allowed .fc-event{cursor:not-allowed}.fc{display:flex;flex-direction:column;font-size:1em}.fc,.fc *,.fc :after,.fc :before{box-sizing:border-box}.fc table{border-collapse:collapse;border-spacing:0;font-size:1em}.fc th{text-align:center}.fc td,.fc th{padding:0;vertical-align:top}.fc a[data-navlink]{cursor:pointer}.fc a[data-navlink]:hover{text-decoration:underline}.fc-direction-ltr{direction:ltr;text-align:left}.fc-direction-rtl{direction:rtl;text-align:right}.fc-theme-standard td,.fc-theme-standard th{border:1px solid var(--fc-border-color)}.fc-liquid-hack td,.fc-liquid-hack th{position:relative}@font-face{font-family:fcicons;font-style:normal;font-weight:400;src:url("data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBfAAAAC8AAAAYGNtYXAXVtKNAAABHAAAAFRnYXNwAAAAEAAAAXAAAAAIZ2x5ZgYydxIAAAF4AAAFNGhlYWQUJ7cIAAAGrAAAADZoaGVhB20DzAAABuQAAAAkaG10eCIABhQAAAcIAAAALGxvY2ED4AU6AAAHNAAAABhtYXhwAA8AjAAAB0wAAAAgbmFtZXsr690AAAdsAAABhnBvc3QAAwAAAAAI9AAAACAAAwPAAZAABQAAApkCzAAAAI8CmQLMAAAB6wAzAQkAAAAAAAAAAAAAAAAAAAABEAAAAAAAAAAAAAAAAAAAAABAAADpBgPA/8AAQAPAAEAAAAABAAAAAAAAAAAAAAAgAAAAAAADAAAAAwAAABwAAQADAAAAHAADAAEAAAAcAAQAOAAAAAoACAACAAIAAQAg6Qb//f//AAAAAAAg6QD//f//AAH/4xcEAAMAAQAAAAAAAAAAAAAAAQAB//8ADwABAAAAAAAAAAAAAgAANzkBAAAAAAEAAAAAAAAAAAACAAA3OQEAAAAAAQAAAAAAAAAAAAIAADc5AQAAAAABAWIAjQKeAskAEwAAJSc3NjQnJiIHAQYUFwEWMjc2NCcCnuLiDQ0MJAz/AA0NAQAMJAwNDcni4gwjDQwM/wANIwz/AA0NDCMNAAAAAQFiAI0CngLJABMAACUBNjQnASYiBwYUHwEHBhQXFjI3AZ4BAA0N/wAMJAwNDeLiDQ0MJAyNAQAMIw0BAAwMDSMM4uINIwwNDQAAAAIA4gC3Ax4CngATACcAACUnNzY0JyYiDwEGFB8BFjI3NjQnISc3NjQnJiIPAQYUHwEWMjc2NCcB87e3DQ0MIw3VDQ3VDSMMDQ0BK7e3DQ0MJAzVDQ3VDCQMDQ3zuLcMJAwNDdUNIwzWDAwNIwy4twwkDA0N1Q0jDNYMDA0jDAAAAgDiALcDHgKeABMAJwAAJTc2NC8BJiIHBhQfAQcGFBcWMjchNzY0LwEmIgcGFB8BBwYUFxYyNwJJ1Q0N1Q0jDA0Nt7cNDQwjDf7V1Q0N1QwkDA0Nt7cNDQwkDLfWDCMN1Q0NDCQMt7gMIw0MDNYMIw3VDQ0MJAy3uAwjDQwMAAADAFUAAAOrA1UAMwBoAHcAABMiBgcOAQcOAQcOARURFBYXHgEXHgEXHgEzITI2Nz4BNz4BNz4BNRE0JicuAScuAScuASMFITIWFx4BFx4BFx4BFREUBgcOAQcOAQcOASMhIiYnLgEnLgEnLgE1ETQ2Nz4BNz4BNz4BMxMhMjY1NCYjISIGFRQWM9UNGAwLFQkJDgUFBQUFBQ4JCRULDBgNAlYNGAwLFQkJDgUFBQUFBQ4JCRULDBgN/aoCVgQIBAQHAwMFAQIBAQIBBQMDBwQECAT9qgQIBAQHAwMFAQIBAQIBBQMDBwQECASAAVYRGRkR/qoRGRkRA1UFBAUOCQkVDAsZDf2rDRkLDBUJCA4FBQUFBQUOCQgVDAsZDQJVDRkLDBUJCQ4FBAVVAgECBQMCBwQECAX9qwQJAwQHAwMFAQICAgIBBQMDBwQDCQQCVQUIBAQHAgMFAgEC/oAZEhEZGRESGQAAAAADAFUAAAOrA1UAMwBoAIkAABMiBgcOAQcOAQcOARURFBYXHgEXHgEXHgEzITI2Nz4BNz4BNz4BNRE0JicuAScuAScuASMFITIWFx4BFx4BFx4BFREUBgcOAQcOAQcOASMhIiYnLgEnLgEnLgE1ETQ2Nz4BNz4BNz4BMxMzFRQWMzI2PQEzMjY1NCYrATU0JiMiBh0BIyIGFRQWM9UNGAwLFQkJDgUFBQUFBQ4JCRULDBgNAlYNGAwLFQkJDgUFBQUFBQ4JCRULDBgN/aoCVgQIBAQHAwMFAQIBAQIBBQMDBwQECAT9qgQIBAQHAwMFAQIBAQIBBQMDBwQECASAgBkSEhmAERkZEYAZEhIZgBEZGREDVQUEBQ4JCRUMCxkN/asNGQsMFQkIDgUFBQUFBQ4JCBUMCxkNAlUNGQsMFQkJDgUEBVUCAQIFAwIHBAQIBf2rBAkDBAcDAwUBAgICAgEFAwMHBAMJBAJVBQgEBAcCAwUCAQL+gIASGRkSgBkSERmAEhkZEoAZERIZAAABAOIAjQMeAskAIAAAExcHBhQXFjI/ARcWMjc2NC8BNzY0JyYiDwEnJiIHBhQX4uLiDQ0MJAzi4gwkDA0N4uINDQwkDOLiDCQMDQ0CjeLiDSMMDQ3h4Q0NDCMN4uIMIw0MDOLiDAwNIwwAAAABAAAAAQAAa5n0y18PPPUACwQAAAAAANivOVsAAAAA2K85WwAAAAADqwNVAAAACAACAAAAAAAAAAEAAAPA/8AAAAQAAAAAAAOrAAEAAAAAAAAAAAAAAAAAAAALBAAAAAAAAAAAAAAAAgAAAAQAAWIEAAFiBAAA4gQAAOIEAABVBAAAVQQAAOIAAAAAAAoAFAAeAEQAagCqAOoBngJkApoAAQAAAAsAigADAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAA4ArgABAAAAAAABAAcAAAABAAAAAAACAAcAYAABAAAAAAADAAcANgABAAAAAAAEAAcAdQABAAAAAAAFAAsAFQABAAAAAAAGAAcASwABAAAAAAAKABoAigADAAEECQABAA4ABwADAAEECQACAA4AZwADAAEECQADAA4APQADAAEECQAEAA4AfAADAAEECQAFABYAIAADAAEECQAGAA4AUgADAAEECQAKADQApGZjaWNvbnMAZgBjAGkAYwBvAG4Ac1ZlcnNpb24gMS4wAFYAZQByAHMAaQBvAG4AIAAxAC4AMGZjaWNvbnMAZgBjAGkAYwBvAG4Ac2ZjaWNvbnMAZgBjAGkAYwBvAG4Ac1JlZ3VsYXIAUgBlAGcAdQBsAGEAcmZjaWNvbnMAZgBjAGkAYwBvAG4Ac0ZvbnQgZ2VuZXJhdGVkIGJ5IEljb01vb24uAEYAbwBuAHQAIABnAGUAbgBlAHIAYQB0AGUAZAAgAGIAeQAgAEkAYwBvAE0AbwBvAG4ALgAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=") format("truetype")}.fc-icon{speak:none;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;display:inline-block;font-family:fcicons!important;font-style:normal;font-variant:normal;font-weight:400;height:1em;line-height:1;text-align:center;text-transform:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:1em}.fc-icon-chevron-left:before{content:"\\e900"}.fc-icon-chevron-right:before{content:"\\e901"}.fc-icon-chevrons-left:before{content:"\\e902"}.fc-icon-chevrons-right:before{content:"\\e903"}.fc-icon-minus-square:before{content:"\\e904"}.fc-icon-plus-square:before{content:"\\e905"}.fc-icon-x:before{content:"\\e906"}.fc .fc-button{border-radius:0;font-family:inherit;font-size:inherit;line-height:inherit;margin:0;overflow:visible;text-transform:none}.fc .fc-button:focus{outline:1px dotted;outline:5px auto -webkit-focus-ring-color}.fc .fc-button{-webkit-appearance:button}.fc .fc-button:not(:disabled){cursor:pointer}.fc .fc-button{background-color:transparent;border:1px solid transparent;border-radius:.25em;display:inline-block;font-size:1em;font-weight:400;line-height:1.5;padding:.4em .65em;text-align:center;-webkit-user-select:none;-moz-user-select:none;user-select:none;vertical-align:middle}.fc .fc-button:hover{text-decoration:none}.fc .fc-button:focus{box-shadow:0 0 0 .2rem rgba(44,62,80,.25);outline:0}.fc .fc-button:disabled{opacity:.65}.fc .fc-button-primary{background-color:var(--fc-button-bg-color);border-color:var(--fc-button-border-color);color:var(--fc-button-text-color)}.fc .fc-button-primary:hover{background-color:var(--fc-button-hover-bg-color);border-color:var(--fc-button-hover-border-color);color:var(--fc-button-text-color)}.fc .fc-button-primary:disabled{background-color:var(--fc-button-bg-color);border-color:var(--fc-button-border-color);color:var(--fc-button-text-color)}.fc .fc-button-primary:focus{box-shadow:0 0 0 .2rem rgba(76,91,106,.5)}.fc .fc-button-primary:not(:disabled).fc-button-active,.fc .fc-button-primary:not(:disabled):active{background-color:var(--fc-button-active-bg-color);border-color:var(--fc-button-active-border-color);color:var(--fc-button-text-color)}.fc .fc-button-primary:not(:disabled).fc-button-active:focus,.fc .fc-button-primary:not(:disabled):active:focus{box-shadow:0 0 0 .2rem rgba(76,91,106,.5)}.fc .fc-button .fc-icon{font-size:1.5em;vertical-align:middle}.fc .fc-button-group{display:inline-flex;position:relative;vertical-align:middle}.fc .fc-button-group>.fc-button{flex:1 1 auto;position:relative}.fc .fc-button-group>.fc-button.fc-button-active,.fc .fc-button-group>.fc-button:active,.fc .fc-button-group>.fc-button:focus,.fc .fc-button-group>.fc-button:hover{z-index:1}.fc-direction-ltr .fc-button-group>.fc-button:not(:first-child){border-bottom-left-radius:0;border-top-left-radius:0;margin-left:-1px}.fc-direction-ltr .fc-button-group>.fc-button:not(:last-child){border-bottom-right-radius:0;border-top-right-radius:0}.fc-direction-rtl .fc-button-group>.fc-button:not(:first-child){border-bottom-right-radius:0;border-top-right-radius:0;margin-right:-1px}.fc-direction-rtl .fc-button-group>.fc-button:not(:last-child){border-bottom-left-radius:0;border-top-left-radius:0}.fc .fc-toolbar{align-items:center;display:flex;justify-content:space-between}.fc .fc-toolbar.fc-header-toolbar{margin-bottom:1.5em}.fc .fc-toolbar.fc-footer-toolbar{margin-top:1.5em}.fc .fc-toolbar-title{font-size:1.75em;margin:0}.fc-direction-ltr .fc-toolbar>*>:not(:first-child){margin-left:.75em}.fc-direction-rtl .fc-toolbar>*>:not(:first-child){margin-right:.75em}.fc-direction-rtl .fc-toolbar-ltr{flex-direction:row-reverse}.fc .fc-scroller{-webkit-overflow-scrolling:touch;position:relative}.fc .fc-scroller-liquid{height:100%}.fc .fc-scroller-liquid-absolute{bottom:0;left:0;position:absolute;right:0;top:0}.fc .fc-scroller-harness{direction:ltr;overflow:hidden;position:relative}.fc .fc-scroller-harness-liquid{height:100%}.fc-direction-rtl .fc-scroller-harness>.fc-scroller{direction:rtl}.fc-theme-standard .fc-scrollgrid{border:1px solid var(--fc-border-color)}.fc .fc-scrollgrid,.fc .fc-scrollgrid table{table-layout:fixed;width:100%}.fc .fc-scrollgrid table{border-left-style:hidden;border-right-style:hidden;border-top-style:hidden}.fc .fc-scrollgrid{border-bottom-width:0;border-collapse:separate;border-right-width:0}.fc .fc-scrollgrid-liquid{height:100%}.fc .fc-scrollgrid-section,.fc .fc-scrollgrid-section table,.fc .fc-scrollgrid-section>td{height:1px}.fc .fc-scrollgrid-section-liquid>td{height:100%}.fc .fc-scrollgrid-section>*{border-left-width:0;border-top-width:0}.fc .fc-scrollgrid-section-footer>*,.fc .fc-scrollgrid-section-header>*{border-bottom-width:0}.fc .fc-scrollgrid-section-body table,.fc .fc-scrollgrid-section-footer table{border-bottom-style:hidden}.fc .fc-scrollgrid-section-sticky>*{background:var(--fc-page-bg-color);position:sticky;z-index:3}.fc .fc-scrollgrid-section-header.fc-scrollgrid-section-sticky>*{top:0}.fc .fc-scrollgrid-section-footer.fc-scrollgrid-section-sticky>*{bottom:0}.fc .fc-scrollgrid-sticky-shim{height:1px;margin-bottom:-1px}.fc-sticky{position:sticky}.fc .fc-view-harness{flex-grow:1;position:relative}.fc .fc-view-harness-active>.fc-view{bottom:0;left:0;position:absolute;right:0;top:0}.fc .fc-col-header-cell-cushion{display:inline-block;padding:2px 4px}.fc .fc-bg-event,.fc .fc-highlight,.fc .fc-non-business{bottom:0;left:0;position:absolute;right:0;top:0}.fc .fc-non-business{background:var(--fc-non-business-color)}.fc .fc-bg-event{background:var(--fc-bg-event-color);opacity:var(--fc-bg-event-opacity)}.fc .fc-bg-event .fc-event-title{font-size:var(--fc-small-font-size);font-style:italic;margin:.5em}.fc .fc-highlight{background:var(--fc-highlight-color)}.fc .fc-cell-shaded,.fc .fc-day-disabled{background:var(--fc-neutral-bg-color)}a.fc-event,a.fc-event:hover{text-decoration:none}.fc-event.fc-event-draggable,.fc-event[href]{cursor:pointer}.fc-event .fc-event-main{position:relative;z-index:2}.fc-event-dragging:not(.fc-event-selected){opacity:.75}.fc-event-dragging.fc-event-selected{box-shadow:0 2px 7px rgba(0,0,0,.3)}.fc-event .fc-event-resizer{display:none;position:absolute;z-index:4}.fc-event-selected .fc-event-resizer,.fc-event:hover .fc-event-resizer{display:block}.fc-event-selected .fc-event-resizer{background:var(--fc-page-bg-color);border-color:inherit;border-radius:calc(var(--fc-event-resizer-dot-total-width)/2);border-style:solid;border-width:var(--fc-event-resizer-dot-border-width);height:var(--fc-event-resizer-dot-total-width);width:var(--fc-event-resizer-dot-total-width)}.fc-event-selected .fc-event-resizer:before{bottom:-20px;content:"";left:-20px;position:absolute;right:-20px;top:-20px}.fc-event-selected,.fc-event:focus{box-shadow:0 2px 5px rgba(0,0,0,.2)}.fc-event-selected:before,.fc-event:focus:before{bottom:0;content:"";left:0;position:absolute;right:0;top:0;z-index:3}.fc-event-selected:after,.fc-event:focus:after{background:var(--fc-event-selected-overlay-color);bottom:-1px;content:"";left:-1px;position:absolute;right:-1px;top:-1px;z-index:1}.fc-h-event{background-color:var(--fc-event-bg-color);border:1px solid var(--fc-event-border-color);display:block}.fc-h-event .fc-event-main{color:var(--fc-event-text-color)}.fc-h-event .fc-event-main-frame{display:flex}.fc-h-event .fc-event-time{max-width:100%;overflow:hidden}.fc-h-event .fc-event-title-container{flex-grow:1;flex-shrink:1;min-width:0}.fc-h-event .fc-event-title{display:inline-block;left:0;max-width:100%;overflow:hidden;right:0;vertical-align:top}.fc-h-event.fc-event-selected:before{bottom:-10px;top:-10px}.fc-direction-ltr .fc-daygrid-block-event:not(.fc-event-start),.fc-direction-rtl .fc-daygrid-block-event:not(.fc-event-end){border-bottom-left-radius:0;border-left-width:0;border-top-left-radius:0}.fc-direction-ltr .fc-daygrid-block-event:not(.fc-event-end),.fc-direction-rtl .fc-daygrid-block-event:not(.fc-event-start){border-bottom-right-radius:0;border-right-width:0;border-top-right-radius:0}.fc-h-event:not(.fc-event-selected) .fc-event-resizer{bottom:0;top:0;width:var(--fc-event-resizer-thickness)}.fc-direction-ltr .fc-h-event:not(.fc-event-selected) .fc-event-resizer-start,.fc-direction-rtl .fc-h-event:not(.fc-event-selected) .fc-event-resizer-end{cursor:w-resize;left:calc(var(--fc-event-resizer-thickness)*-.5)}.fc-direction-ltr .fc-h-event:not(.fc-event-selected) .fc-event-resizer-end,.fc-direction-rtl .fc-h-event:not(.fc-event-selected) .fc-event-resizer-start{cursor:e-resize;right:calc(var(--fc-event-resizer-thickness)*-.5)}.fc-h-event.fc-event-selected .fc-event-resizer{margin-top:calc(var(--fc-event-resizer-dot-total-width)*-.5);top:50%}.fc-direction-ltr .fc-h-event.fc-event-selected .fc-event-resizer-start,.fc-direction-rtl .fc-h-event.fc-event-selected .fc-event-resizer-end{left:calc(var(--fc-event-resizer-dot-total-width)*-.5)}.fc-direction-ltr .fc-h-event.fc-event-selected .fc-event-resizer-end,.fc-direction-rtl .fc-h-event.fc-event-selected .fc-event-resizer-start{right:calc(var(--fc-event-resizer-dot-total-width)*-.5)}.fc .fc-popover{box-shadow:0 2px 6px rgba(0,0,0,.15);position:absolute;z-index:9999}.fc .fc-popover-header{align-items:center;display:flex;flex-direction:row;justify-content:space-between;padding:3px 4px}.fc .fc-popover-title{margin:0 2px}.fc .fc-popover-close{cursor:pointer;font-size:1.1em;opacity:.65}.fc-theme-standard .fc-popover{background:var(--fc-page-bg-color);border:1px solid var(--fc-border-color)}.fc-theme-standard .fc-popover-header{background:var(--fc-neutral-bg-color)}`);var cf=class{constructor(e){this.drainedOption=e,this.isRunning=!1,this.isDirty=!1,this.pauseDepths={},this.timeoutId=0}request(e){this.isDirty=!0,this.isPaused()||(this.clearTimeout(),e==null?this.tryDrain():this.timeoutId=setTimeout(this.tryDrain.bind(this),e))}pause(e=``){let{pauseDepths:t}=this;t[e]=(t[e]||0)+1,this.clearTimeout()}resume(e=``,t){let{pauseDepths:n}=this;e in n&&(t?delete n[e]:(--n[e],n[e]<=0&&delete n[e]),this.tryDrain())}isPaused(){return Object.keys(this.pauseDepths).length}tryDrain(){if(!this.isRunning&&!this.isPaused()){for(this.isRunning=!0;this.isDirty;)this.isDirty=!1,this.drained();this.isRunning=!1}}clear(){this.clearTimeout(),this.isDirty=!1,this.pauseDepths={}}clearTimeout(){this.timeoutId&&=(clearTimeout(this.timeoutId),0)}drained(){this.drainedOption&&this.drainedOption()}};function lf(e){e.parentNode&&e.parentNode.removeChild(e)}function uf(e,t){if(e.closest)return e.closest(t);if(!document.documentElement.contains(e))return null;do{if(df(e,t))return e;e=e.parentElement||e.parentNode}while(e!==null&&e.nodeType===1);return null}function df(e,t){return(e.matches||e.matchesSelector||e.msMatchesSelector).call(e,t)}function ff(e,t){let n=e instanceof HTMLElement?[e]:e,r=[];for(let e=0;e<n.length;e+=1){let i=n[e].querySelectorAll(t);for(let e=0;e<i.length;e+=1)r.push(i[e])}return r}var pf=/(top|left|right|bottom|width|height)$/i;function mf(e,t){for(let n in t)hf(e,n,t[n])}function hf(e,t,n){n==null?e.style[t]=``:typeof n==`number`&&pf.test(t)?e.style[t]=`${n}px`:e.style[t]=n}function gf(e){return e.composedPath?.call(e)[0]??e.target}var _f=0;function vf(){return _f+=1,`fc-dom-`+_f}function yf(e,t){return n=>{let r=uf(n.target,e);r&&t.call(r,n,r)}}function bf(e,t,n,r){let i=yf(n,r);return e.addEventListener(t,i),()=>{e.removeEventListener(t,i)}}function xf(e,t,n,r){let i;return bf(e,`mouseover`,t,(e,t)=>{if(t!==i){i=t,n(e,t);let a=e=>{i=null,r(e,t),t.removeEventListener(`mouseleave`,a)};t.addEventListener(`mouseleave`,a)}})}function Sf(e){return Object.assign({onClick:e},Cf(e))}function Cf(e){return{tabIndex:0,onKeyDown(t){(t.key===`Enter`||t.key===` `)&&(e(t),t.preventDefault())}}}var wf=0;function Tf(){return wf+=1,String(wf)}function Ef(e){let t=[],n=[],r,i;for(typeof e==`string`?n=e.split(/\s*,\s*/):typeof e==`function`?n=[e]:Array.isArray(e)&&(n=e),r=0;r<n.length;r+=1)i=n[r],typeof i==`string`?t.push(i.charAt(0)===`-`?{field:i.substring(1),order:-1}:{field:i,order:1}):typeof i==`function`&&t.push({func:i});return t}function Df(e,t,n){let r,i;for(r=0;r<n.length;r+=1)if(i=Of(e,t,n[r]),i)return i;return 0}function Of(e,t,n){return n.func?n.func(e,t):kf(e[n.field],t[n.field])*(n.order||1)}function kf(e,t){return!e&&!t?0:t==null?-1:e==null?1:typeof e==`string`||typeof t==`string`?String(e).localeCompare(String(t)):e-t}function Af(e,t){let n=String(e);return`000`.substr(0,t-n.length)+n}function jf(e,t,n){return typeof e==`function`?e(...t):typeof e==`string`?t.reduce((e,t,n)=>e.replace(`$`+n,t||``),e):n}function Mf(e){return e%1==0}function Nf(e){let t=e.querySelector(`.fc-scrollgrid-shrink-frame`),n=e.querySelector(`.fc-scrollgrid-shrink-cushion`);if(!t)throw Error(`needs fc-scrollgrid-shrink-frame className`);if(!n)throw Error(`needs fc-scrollgrid-shrink-cushion className`);return e.getBoundingClientRect().width-t.getBoundingClientRect().width+n.getBoundingClientRect().width}var Pf=/^(-?)(?:(\d+)\.)?(\d+):(\d\d)(?::(\d\d)(?:\.(\d\d\d))?)?/;function G(e,t){return typeof e==`string`?Ff(e):typeof e==`object`&&e?If(e):typeof e==`number`?If({[t||`milliseconds`]:e}):null}function Ff(e){let t=Pf.exec(e);if(t){let e=t[1]?-1:1;return{years:0,months:0,days:e*(t[2]?parseInt(t[2],10):0),milliseconds:e*((t[3]?parseInt(t[3],10):0)*60*60*1e3+(t[4]?parseInt(t[4],10):0)*60*1e3+(t[5]?parseInt(t[5],10):0)*1e3+(t[6]?parseInt(t[6],10):0))}}return null}function If(e){let t={years:e.years||e.year||0,months:e.months||e.month||0,days:e.days||e.day||0,milliseconds:(e.hours||e.hour||0)*60*60*1e3+(e.minutes||e.minute||0)*60*1e3+(e.seconds||e.second||0)*1e3+(e.milliseconds||e.millisecond||e.ms||0)},n=e.weeks||e.week;return n&&(t.days+=n*7,t.specifiedWeeks=!0),t}function Lf(e,t){return e.years===t.years&&e.months===t.months&&e.days===t.days&&e.milliseconds===t.milliseconds}function Rf(e,t){return{years:e.years-t.years,months:e.months-t.months,days:e.days-t.days,milliseconds:e.milliseconds-t.milliseconds}}function zf(e){return Vf(e)/365}function Bf(e){return Vf(e)/30}function Vf(e){return Hf(e)/864e5}function Hf(e){return e.years*(365*864e5)+e.months*(30*864e5)+e.days*864e5+e.milliseconds}function Uf(e){let t=e.milliseconds;if(t){if(t%1e3!=0)return{unit:`millisecond`,value:t};if(t%(1e3*60)!=0)return{unit:`second`,value:t/1e3};if(t%(1e3*60*60)!=0)return{unit:`minute`,value:t/(1e3*60)};if(t)return{unit:`hour`,value:t/(1e3*60*60)}}return e.days?e.specifiedWeeks&&e.days%7==0?{unit:`week`,value:e.days/7}:{unit:`day`,value:e.days}:e.months?{unit:`month`,value:e.months}:e.years?{unit:`year`,value:e.years}:{unit:`millisecond`,value:0}}function Wf(e,t,n){if(e===t)return!0;let r=e.length,i;if(r!==t.length)return!1;for(i=0;i<r;i+=1)if(!(n?n(e[i],t[i]):e[i]===t[i]))return!1;return!0}var Gf=[`sun`,`mon`,`tue`,`wed`,`thu`,`fri`,`sat`];function Kf(e,t){let n=up(e);return n[2]+=t*7,dp(n)}function K(e,t){let n=up(e);return n[2]+=t,dp(n)}function qf(e,t){let n=up(e);return n[6]+=t,dp(n)}function Jf(e,t){return Yf(e,t)/7}function Yf(e,t){return(t.valueOf()-e.valueOf())/(1e3*60*60*24)}function Xf(e,t){return(t.valueOf()-e.valueOf())/(1e3*60*60)}function Zf(e,t){return(t.valueOf()-e.valueOf())/(1e3*60)}function Qf(e,t){return(t.valueOf()-e.valueOf())/1e3}function $f(e,t){let n=q(e),r=q(t);return{years:0,months:0,days:Math.round(Yf(n,r)),milliseconds:t.valueOf()-r.valueOf()-(e.valueOf()-n.valueOf())}}function ep(e,t){let n=tp(e,t);return n!==null&&n%7==0?n/7:null}function tp(e,t){return pp(e)===pp(t)?Math.round(Yf(e,t)):null}function q(e){return dp([e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate()])}function np(e){return dp([e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate(),e.getUTCHours()])}function rp(e){return dp([e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate(),e.getUTCHours(),e.getUTCMinutes()])}function ip(e){return dp([e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate(),e.getUTCHours(),e.getUTCMinutes(),e.getUTCSeconds()])}function ap(e,t,n){let r=e.getUTCFullYear(),i=op(e,r,t,n);if(i<1)return op(e,r-1,t,n);let a=op(e,r+1,t,n);return a>=1?Math.min(i,a):i}function op(e,t,n,r){let i=dp([t,0,1+sp(t,n,r)]),a=q(e),o=Math.round(Yf(i,a));return Math.floor(o/7)+1}function sp(e,t,n){let r=7+t-n;return-((7+dp([e,0,r]).getUTCDay()-t)%7)+r-1}function cp(e){return[e.getFullYear(),e.getMonth(),e.getDate(),e.getHours(),e.getMinutes(),e.getSeconds(),e.getMilliseconds()]}function lp(e){return new Date(e[0],e[1]||0,e[2]==null?1:e[2],e[3]||0,e[4]||0,e[5]||0)}function up(e){return[e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate(),e.getUTCHours(),e.getUTCMinutes(),e.getUTCSeconds(),e.getUTCMilliseconds()]}function dp(e){return e.length===1&&(e=e.concat([0])),new Date(Date.UTC(...e))}function fp(e){return!isNaN(e.valueOf())}function pp(e){return e.getUTCHours()*1e3*60*60+e.getUTCMinutes()*1e3*60+e.getUTCSeconds()*1e3+e.getUTCMilliseconds()}function mp(e,t,n=!1){let r=e.toISOString();return r=r.replace(`.000`,``),n&&(r=r.replace(`T00:00:00Z`,``)),r.length>10&&(t==null?r=r.replace(`Z`,``):t!==0&&(r=r.replace(`Z`,_p(t,!0)))),r}function hp(e){return e.toISOString().replace(/T.*$/,``)}function gp(e){return e.toISOString().match(/^\d{4}-\d{2}/)[0]}function _p(e,t=!1){let n=e<0?`-`:`+`,r=Math.abs(e),i=Math.floor(r/60),a=Math.round(r%60);return t?`${n+Af(i,2)}:${Af(a,2)}`:`GMT${n}${i}${a?`:${Af(a,2)}`:``}`}function J(e,t,n){let r,i;return function(...a){if(!r)i=e.apply(this,a);else if(!Wf(r,a)){n&&n(i);let r=e.apply(this,a);(!t||!t(r,i))&&(i=r)}return r=a,i}}function vp(e,t,n){let r,i;return a=>{if(!r)i=e.call(this,a);else if(!nm(r,a)){n&&n(i);let r=e.call(this,a);(!t||!t(r,i))&&(i=r)}return r=a,i}}var yp={week:3,separator:9,omitZeroMinute:9,meridiem:9,omitCommas:9},bp={timeZoneName:7,era:6,year:5,month:4,day:2,weekday:2,hour:1,minute:1,second:1},xp=/\s*([ap])\.?m\.?/i,Sp=/,/g,Cp=/\s+/g,wp=/\u200e/g,Tp=/UTC|GMT/,Ep=class{constructor(e){let t={},n={},r=9;for(let i in e)i in yp?(n[i]=e[i],yp[i]<9&&(r=Math.min(yp[i],r))):(t[i]=e[i],i in bp&&(r=Math.min(bp[i],r)));this.standardDateProps=t,this.extendedSettings=n,this.smallestUnitNum=r,this.buildFormattingFunc=J(Dp)}format(e,t){return this.buildFormattingFunc(this.standardDateProps,this.extendedSettings,t)(e)}formatRange(e,t,n,r){let{standardDateProps:i,extendedSettings:a}=this,o=Np(e.marker,t.marker,n.calendarSystem);if(!o)return this.format(e,n);let s=o;s>1&&(i.year===`numeric`||i.year===`2-digit`)&&(i.month===`numeric`||i.month===`2-digit`)&&(i.day===`numeric`||i.day===`2-digit`)&&(s=1);let c=this.format(e,n),l=this.format(t,n);if(c===l)return c;let u=Dp(Pp(i,s),a,n),d=u(e),f=u(t),p=Fp(c,d,l,f),m=a.separator||r||n.defaultSeparator||``;return p?p.before+d+m+f+p.after:c+m+l}getSmallestUnit(){switch(this.smallestUnitNum){case 7:case 6:case 5:return`year`;case 4:return`month`;case 3:return`week`;case 2:return`day`;default:return`time`}}};function Dp(e,t,n){let r=Object.keys(e).length;return r===1&&e.timeZoneName===`short`?e=>_p(e.timeZoneOffset):r===0&&t.week?e=>Mp(n.computeWeekNumber(e.marker),n.weekText,n.weekTextLong,n.locale,t.week):Op(e,t,n)}function Op(e,t,n){e=Object.assign({},e),t=Object.assign({},t),kp(e,t),e.timeZone=`UTC`;let r=new Intl.DateTimeFormat(n.locale.codes,e),i;if(t.omitZeroMinute){let t=Object.assign({},e);delete t.minute,i=new Intl.DateTimeFormat(n.locale.codes,t)}return a=>{let{marker:o}=a,s;return s=i&&!o.getUTCMinutes()?i:r,Ap(s.format(o),a,e,t,n)}}function kp(e,t){e.timeZoneName&&(e.hour||=`2-digit`,e.minute||=`2-digit`),e.timeZoneName===`long`&&(e.timeZoneName=`short`),t.omitZeroMinute&&(e.second||e.millisecond)&&delete t.omitZeroMinute}function Ap(e,t,n,r,i){return e=e.replace(wp,``),n.timeZoneName===`short`&&(e=jp(e,i.timeZone===`UTC`||t.timeZoneOffset==null?`UTC`:_p(t.timeZoneOffset))),r.omitCommas&&(e=e.replace(Sp,``).trim()),r.omitZeroMinute&&(e=e.replace(`:00`,``)),r.meridiem===!1?e=e.replace(xp,``).trim():r.meridiem===`narrow`?e=e.replace(xp,(e,t)=>t.toLocaleLowerCase()):r.meridiem===`short`?e=e.replace(xp,(e,t)=>`${t.toLocaleLowerCase()}m`):r.meridiem===`lowercase`&&(e=e.replace(xp,e=>e.toLocaleLowerCase())),e=e.replace(Cp,` `),e=e.trim(),e}function jp(e,t){let n=!1;return e=e.replace(Tp,()=>(n=!0,t)),n||(e+=` ${t}`),e}function Mp(e,t,n,r,i){let a=[];return i===`long`?a.push(n):(i===`short`||i===`narrow`)&&a.push(t),(i===`long`||i===`short`)&&a.push(` `),a.push(r.simpleNumberFormat.format(e)),r.options.direction===`rtl`&&a.reverse(),a.join(``)}function Np(e,t,n){return n.getMarkerYear(e)===n.getMarkerYear(t)?n.getMarkerMonth(e)===n.getMarkerMonth(t)?n.getMarkerDay(e)===n.getMarkerDay(t)?pp(e)===pp(t)?0:1:2:4:5}function Pp(e,t){let n={};for(let r in e)(!(r in bp)||bp[r]<=t)&&(n[r]=e[r]);return n}function Fp(e,t,n,r){let i=0;for(;i<e.length;){let a=e.indexOf(t,i);if(a===-1)break;let o=e.substr(0,a);i=a+t.length;let s=e.substr(i),c=0;for(;c<n.length;){let e=n.indexOf(r,c);if(e===-1)break;let t=n.substr(0,e);c=e+r.length;let i=n.substr(c);if(o===t&&s===i)return{before:o,after:s}}}return null}function Ip(e,t){let n=t.markerToArray(e.marker);return{marker:e.marker,timeZoneOffset:e.timeZoneOffset,array:n,year:n[0],month:n[1],day:n[2],hour:n[3],minute:n[4],second:n[5],millisecond:n[6]}}function Lp(e,t,n,r){let i=Ip(e,n.calendarSystem);return{date:i,start:i,end:t?Ip(t,n.calendarSystem):null,timeZone:n.timeZone,localeCodes:n.locale.codes,defaultSeparator:r||n.defaultSeparator}}var Rp=class{constructor(e){this.cmdStr=e}format(e,t,n){return t.cmdFormatter(this.cmdStr,Lp(e,null,t,n))}formatRange(e,t,n,r){return n.cmdFormatter(this.cmdStr,Lp(e,t,n,r))}},zp=class{constructor(e){this.func=e}format(e,t,n){return this.func(Lp(e,null,t,n))}formatRange(e,t,n,r){return this.func(Lp(e,t,n,r))}};function Y(e){return typeof e==`object`&&e?new Ep(e):typeof e==`string`?new Rp(e):typeof e==`function`?new zp(e):null}var Bp={navLinkDayClick:X,navLinkWeekClick:X,duration:G,bootstrapFontAwesome:X,buttonIcons:X,customButtons:X,defaultAllDayEventDuration:G,defaultTimedEventDuration:G,nextDayThreshold:G,scrollTime:G,scrollTimeReset:Boolean,slotMinTime:G,slotMaxTime:G,dayPopoverFormat:Y,slotDuration:G,snapDuration:G,headerToolbar:X,footerToolbar:X,defaultRangeSeparator:String,titleRangeSeparator:String,forceEventDuration:Boolean,dayHeaders:Boolean,dayHeaderFormat:Y,dayHeaderClassNames:X,dayHeaderContent:X,dayHeaderDidMount:X,dayHeaderWillUnmount:X,dayCellClassNames:X,dayCellContent:X,dayCellDidMount:X,dayCellWillUnmount:X,initialView:String,aspectRatio:Number,weekends:Boolean,weekNumberCalculation:X,weekNumbers:Boolean,weekNumberClassNames:X,weekNumberContent:X,weekNumberDidMount:X,weekNumberWillUnmount:X,editable:Boolean,viewClassNames:X,viewDidMount:X,viewWillUnmount:X,nowIndicator:Boolean,nowIndicatorSnap:X,nowIndicatorClassNames:X,nowIndicatorContent:X,nowIndicatorDidMount:X,nowIndicatorWillUnmount:X,showNonCurrentDates:Boolean,lazyFetching:Boolean,startParam:String,endParam:String,timeZoneParam:String,timeZone:String,locales:X,locale:X,themeSystem:String,dragRevertDuration:Number,dragScroll:Boolean,allDayMaintainDuration:Boolean,unselectAuto:Boolean,dropAccept:X,eventOrder:Ef,eventOrderStrict:Boolean,handleWindowResize:Boolean,windowResizeDelay:Number,longPressDelay:Number,eventDragMinDistance:Number,expandRows:Boolean,height:X,contentHeight:X,direction:String,weekNumberFormat:Y,eventResizableFromStart:Boolean,displayEventTime:Boolean,displayEventEnd:Boolean,weekText:String,weekTextLong:String,progressiveEventRendering:Boolean,businessHours:X,initialDate:X,now:X,eventDataTransform:X,stickyHeaderDates:X,stickyFooterScrollbar:X,viewHeight:X,defaultAllDay:Boolean,eventSourceFailure:X,eventSourceSuccess:X,eventDisplay:String,eventStartEditable:Boolean,eventDurationEditable:Boolean,eventOverlap:X,eventConstraint:X,eventAllow:X,eventBackgroundColor:String,eventBorderColor:String,eventTextColor:String,eventColor:String,eventClassNames:X,eventContent:X,eventDidMount:X,eventWillUnmount:X,selectConstraint:X,selectOverlap:X,selectAllow:X,droppable:Boolean,unselectCancel:String,slotLabelFormat:X,slotLaneClassNames:X,slotLaneContent:X,slotLaneDidMount:X,slotLaneWillUnmount:X,slotLabelClassNames:X,slotLabelContent:X,slotLabelDidMount:X,slotLabelWillUnmount:X,dayMaxEvents:X,dayMaxEventRows:X,dayMinWidth:Number,slotLabelInterval:G,allDayText:String,allDayClassNames:X,allDayContent:X,allDayDidMount:X,allDayWillUnmount:X,slotMinWidth:Number,navLinks:Boolean,eventTimeFormat:Y,rerenderDelay:Number,moreLinkText:X,moreLinkHint:X,selectMinDistance:Number,selectable:Boolean,selectLongPressDelay:Number,eventLongPressDelay:Number,selectMirror:Boolean,eventMaxStack:Number,eventMinHeight:Number,eventMinWidth:Number,eventShortHeight:Number,slotEventOverlap:Boolean,plugins:X,firstDay:Number,dayCount:Number,dateAlignment:String,dateIncrement:G,hiddenDays:X,fixedWeekCount:Boolean,validRange:X,visibleRange:X,titleFormat:X,eventInteractive:Boolean,noEventsText:String,viewHint:X,navLinkHint:X,closeHint:String,timeHint:String,eventHint:String,moreLinkClick:X,moreLinkClassNames:X,moreLinkContent:X,moreLinkDidMount:X,moreLinkWillUnmount:X,monthStartFormat:Y,handleCustomRendering:X,customRenderingMetaMap:X,customRenderingReplaces:Boolean},Vp={eventDisplay:`auto`,defaultRangeSeparator:` - `,titleRangeSeparator:` – `,defaultTimedEventDuration:`01:00:00`,defaultAllDayEventDuration:{day:1},forceEventDuration:!1,nextDayThreshold:`00:00:00`,dayHeaders:!0,initialView:``,aspectRatio:1.35,headerToolbar:{start:`title`,center:``,end:`today prev,next`},weekends:!0,weekNumbers:!1,weekNumberCalculation:`local`,editable:!1,nowIndicator:!1,scrollTime:`06:00:00`,scrollTimeReset:!0,slotMinTime:`00:00:00`,slotMaxTime:`24:00:00`,showNonCurrentDates:!0,lazyFetching:!0,startParam:`start`,endParam:`end`,timeZoneParam:`timeZone`,timeZone:`local`,locales:[],locale:``,themeSystem:`standard`,dragRevertDuration:500,dragScroll:!0,allDayMaintainDuration:!1,unselectAuto:!0,dropAccept:`*`,eventOrder:`start,-duration,allDay,title`,dayPopoverFormat:{month:`long`,day:`numeric`,year:`numeric`},handleWindowResize:!0,windowResizeDelay:100,longPressDelay:1e3,eventDragMinDistance:5,expandRows:!1,navLinks:!1,selectable:!1,eventMinHeight:15,eventMinWidth:30,eventShortHeight:30,monthStartFormat:{month:`long`,day:`numeric`},nowIndicatorSnap:`auto`},Hp={datesSet:X,eventsSet:X,eventAdd:X,eventChange:X,eventRemove:X,windowResize:X,eventClick:X,eventMouseEnter:X,eventMouseLeave:X,select:X,unselect:X,loading:X,_unmount:X,_beforeprint:X,_afterprint:X,_noEventDrop:X,_noEventResize:X,_resize:X,_scrollRequest:X},Up={buttonText:X,buttonHints:X,views:X,plugins:X,initialEvents:X,events:X,eventSources:X},Wp={headerToolbar:Gp,footerToolbar:Gp,buttonText:Gp,buttonHints:Gp,buttonIcons:Gp,dateIncrement:Gp,plugins:Kp,events:Kp,eventSources:Kp,resources:Kp};function Gp(e,t){return typeof e==`object`&&typeof t==`object`&&e&&t?nm(e,t):e===t}function Kp(e,t){return Array.isArray(e)&&Array.isArray(t)?Wf(e,t):e===t}var qp={type:String,component:X,buttonText:String,buttonTextKey:String,dateProfileGeneratorClass:X,usesMinMaxTime:Boolean,classNames:X,content:X,didMount:X,willUnmount:X};function Jp(e){return Zp(e,Wp)}function Yp(e,t){let n={},r={};for(let r in t)r in e&&(n[r]=t[r](e[r]));for(let n in e)n in t||(r[n]=e[n]);return{refined:n,extra:r}}function X(e){return e}var{hasOwnProperty:Xp}=Object.prototype;function Zp(e,t){let n={};if(t){for(let r in t)if(t[r]===Gp){let t=[];for(let i=e.length-1;i>=0;--i){let a=e[i][r];if(typeof a==`object`&&a)t.unshift(a);else if(a!==void 0){n[r]=a;break}}t.length&&(n[r]=Zp(t))}}for(let t=e.length-1;t>=0;--t){let r=e[t];for(let e in r)e in n||(n[e]=r[e])}return n}function Qp(e,t){let n={};for(let r in e)t(e[r],r)&&(n[r]=e[r]);return n}function $p(e,t){let n={};for(let r in e)n[r]=t(e[r],r);return n}function em(e){let t={};for(let n of e)t[n]=!0;return t}function tm(e){let t=[];for(let n in e)t.push(e[n]);return t}function nm(e,t){if(e===t)return!0;for(let n in e)if(Xp.call(e,n)&&!(n in t))return!1;for(let n in t)if(Xp.call(t,n)&&e[n]!==t[n])return!1;return!0}var rm=/^on[A-Z]/;function im(e,t){let n=am(e,t);for(let e of n)if(!rm.test(e))return!1;return!0}function am(e,t){let n=[];for(let r in e)Xp.call(e,r)&&(r in t||n.push(r));for(let r in t)Xp.call(t,r)&&e[r]!==t[r]&&n.push(r);return n}function om(e,t,n={}){if(e===t)return!0;for(let r in t)if(!(r in e&&sm(e[r],t[r],n[r])))return!1;for(let n in e)if(!(n in t))return!1;return!0}function sm(e,t,n){return e===t||n===!0?!0:n?n(e,t):!1}function cm(e,t=0,n,r=1){let i=[];n??=Object.keys(e).length;for(let a=t;a<n;a+=r){let t=e[a];t!==void 0&&i.push(t)}return i}var lm={};function um(e,t){lm[e]=t}function dm(e){return new lm[e]}um(`gregory`,class{getMarkerYear(e){return e.getUTCFullYear()}getMarkerMonth(e){return e.getUTCMonth()}getMarkerDay(e){return e.getUTCDate()}arrayToMarker(e){return dp(e)}markerToArray(e){return up(e)}});var fm=/^\s*(\d{4})(-?(\d{2})(-?(\d{2})([T ](\d{2}):?(\d{2})(:?(\d{2})(\.(\d+))?)?(Z|(([-+])(\d{2})(:?(\d{2}))?))?)?)?)?$/;function pm(e){let t=fm.exec(e);if(t){let e=new Date(Date.UTC(Number(t[1]),t[3]?Number(t[3])-1:0,Number(t[5]||1),Number(t[7]||0),Number(t[8]||0),Number(t[10]||0),t[12]?Number(`0.${t[12]}`)*1e3:0));if(fp(e)){let n=null;return t[13]&&(n=(t[15]===`-`?-1:1)*(Number(t[16]||0)*60+Number(t[18]||0))),{marker:e,isTimeUnspecified:!t[6],timeZoneOffset:n}}}return null}var mm=class{constructor(e){let t=this.timeZone=e.timeZone,n=t!==`local`&&t!==`UTC`;e.namedTimeZoneImpl&&n&&(this.namedTimeZoneImpl=new e.namedTimeZoneImpl(t)),this.canComputeOffset=!!(!n||this.namedTimeZoneImpl),this.calendarSystem=dm(e.calendarSystem),this.locale=e.locale,this.weekDow=e.locale.week.dow,this.weekDoy=e.locale.week.doy,e.weekNumberCalculation===`ISO`&&(this.weekDow=1,this.weekDoy=4),typeof e.firstDay==`number`&&(this.weekDow=e.firstDay),typeof e.weekNumberCalculation==`function`&&(this.weekNumberFunc=e.weekNumberCalculation),this.weekText=e.weekText==null?e.locale.options.weekText:e.weekText,this.weekTextLong=(e.weekTextLong==null?e.locale.options.weekTextLong:e.weekTextLong)||this.weekText,this.cmdFormatter=e.cmdFormatter,this.defaultSeparator=e.defaultSeparator}createMarker(e){let t=this.createMarkerMeta(e);return t===null?null:t.marker}createNowMarker(){return this.canComputeOffset?this.timestampToMarker(new Date().valueOf()):dp(cp(new Date))}createMarkerMeta(e){if(typeof e==`string`)return this.parse(e);let t=null;return typeof e==`number`?t=this.timestampToMarker(e):e instanceof Date?(e=e.valueOf(),isNaN(e)||(t=this.timestampToMarker(e))):Array.isArray(e)&&(t=dp(e)),t===null||!fp(t)?null:{marker:t,isTimeUnspecified:!1,forcedTzo:null}}parse(e){let t=pm(e);if(t===null)return null;let{marker:n}=t,r=null;return t.timeZoneOffset!==null&&(this.canComputeOffset?n=this.timestampToMarker(n.valueOf()-t.timeZoneOffset*60*1e3):r=t.timeZoneOffset),{marker:n,isTimeUnspecified:t.isTimeUnspecified,forcedTzo:r}}getYear(e){return this.calendarSystem.getMarkerYear(e)}getMonth(e){return this.calendarSystem.getMarkerMonth(e)}getDay(e){return this.calendarSystem.getMarkerDay(e)}add(e,t){let n=this.calendarSystem.markerToArray(e);return n[0]+=t.years,n[1]+=t.months,n[2]+=t.days,n[6]+=t.milliseconds,this.calendarSystem.arrayToMarker(n)}subtract(e,t){let n=this.calendarSystem.markerToArray(e);return n[0]-=t.years,n[1]-=t.months,n[2]-=t.days,n[6]-=t.milliseconds,this.calendarSystem.arrayToMarker(n)}addYears(e,t){let n=this.calendarSystem.markerToArray(e);return n[0]+=t,this.calendarSystem.arrayToMarker(n)}addMonths(e,t){let n=this.calendarSystem.markerToArray(e);return n[1]+=t,this.calendarSystem.arrayToMarker(n)}diffWholeYears(e,t){let{calendarSystem:n}=this;return pp(e)===pp(t)&&n.getMarkerDay(e)===n.getMarkerDay(t)&&n.getMarkerMonth(e)===n.getMarkerMonth(t)?n.getMarkerYear(t)-n.getMarkerYear(e):null}diffWholeMonths(e,t){let{calendarSystem:n}=this;return pp(e)===pp(t)&&n.getMarkerDay(e)===n.getMarkerDay(t)?n.getMarkerMonth(t)-n.getMarkerMonth(e)+(n.getMarkerYear(t)-n.getMarkerYear(e))*12:null}greatestWholeUnit(e,t){let n=this.diffWholeYears(e,t);return n===null?(n=this.diffWholeMonths(e,t),n===null?(n=ep(e,t),n===null?(n=tp(e,t),n===null?(n=Xf(e,t),Mf(n)?{unit:`hour`,value:n}:(n=Zf(e,t),Mf(n)?{unit:`minute`,value:n}:(n=Qf(e,t),Mf(n)?{unit:`second`,value:n}:{unit:`millisecond`,value:t.valueOf()-e.valueOf()}))):{unit:`day`,value:n}):{unit:`week`,value:n}):{unit:`month`,value:n}):{unit:`year`,value:n}}countDurationsBetween(e,t,n){let r;return n.years&&(r=this.diffWholeYears(e,t),r!==null)?r/zf(n):n.months&&(r=this.diffWholeMonths(e,t),r!==null)?r/Bf(n):n.days&&(r=tp(e,t),r!==null)?r/Vf(n):(t.valueOf()-e.valueOf())/Hf(n)}startOf(e,t){return t===`year`?this.startOfYear(e):t===`month`?this.startOfMonth(e):t===`week`?this.startOfWeek(e):t===`day`?q(e):t===`hour`?np(e):t===`minute`?rp(e):t===`second`?ip(e):null}startOfYear(e){return this.calendarSystem.arrayToMarker([this.calendarSystem.getMarkerYear(e)])}startOfMonth(e){return this.calendarSystem.arrayToMarker([this.calendarSystem.getMarkerYear(e),this.calendarSystem.getMarkerMonth(e)])}startOfWeek(e){return this.calendarSystem.arrayToMarker([this.calendarSystem.getMarkerYear(e),this.calendarSystem.getMarkerMonth(e),e.getUTCDate()-(e.getUTCDay()-this.weekDow+7)%7])}computeWeekNumber(e){return this.weekNumberFunc?this.weekNumberFunc(this.toDate(e)):ap(e,this.weekDow,this.weekDoy)}format(e,t,n={}){return t.format({marker:e,timeZoneOffset:n.forcedTzo==null?this.offsetForMarker(e):n.forcedTzo},this)}formatRange(e,t,n,r={}){return r.isEndExclusive&&(t=qf(t,-1)),n.formatRange({marker:e,timeZoneOffset:r.forcedStartTzo==null?this.offsetForMarker(e):r.forcedStartTzo},{marker:t,timeZoneOffset:r.forcedEndTzo==null?this.offsetForMarker(t):r.forcedEndTzo},this,r.defaultSeparator)}formatIso(e,t={}){let n=null;return t.omitTimeZoneOffset||(n=t.forcedTzo==null?this.offsetForMarker(e):t.forcedTzo),mp(e,n,t.omitTime)}timestampToMarker(e){return this.timeZone===`local`?dp(cp(new Date(e))):this.timeZone===`UTC`||!this.namedTimeZoneImpl?new Date(e):dp(this.namedTimeZoneImpl.timestampToArray(e))}offsetForMarker(e){return this.timeZone===`local`?-lp(up(e)).getTimezoneOffset():this.timeZone===`UTC`?0:this.namedTimeZoneImpl?this.namedTimeZoneImpl.offsetForArray(up(e)):null}toDate(e,t){return this.timeZone===`local`?lp(up(e)):this.timeZone===`UTC`?new Date(e.valueOf()):this.namedTimeZoneImpl?new Date(e.valueOf()-this.namedTimeZoneImpl.offsetForArray(up(e))*1e3*60):new Date(e.valueOf()-(t||0))}},hm=class{constructor(e){this.iconOverrideOption&&this.setIconOverride(e[this.iconOverrideOption])}setIconOverride(e){let t,n;if(typeof e==`object`&&e){for(n in t=Object.assign({},this.iconClasses),e)t[n]=this.applyIconOverridePrefix(e[n]);this.iconClasses=t}else e===!1&&(this.iconClasses={})}applyIconOverridePrefix(e){let t=this.iconOverridePrefix;return t&&e.indexOf(t)!==0&&(e=t+e),e}getClass(e){return this.classes[e]||``}getIconClass(e,t){let n;return n=t&&this.rtlIconClasses&&this.rtlIconClasses[e]||this.iconClasses[e],n?`${this.baseIconClass} ${n}`:``}getCustomButtonIconClass(e){let t;return this.iconOverrideCustomButtonOption&&(t=e[this.iconOverrideCustomButtonOption],t)?`${this.baseIconClass} ${this.applyIconOverridePrefix(t)}`:``}};hm.prototype.classes={},hm.prototype.iconClasses={},hm.prototype.baseIconClass=``,hm.prototype.iconOverridePrefix=``;function gm(e){e();let t=H.debounceRendering,n=[];function r(e){n.push(e)}for(H.debounceRendering=r,cd(U(_m,{}),document.createElement(`div`));n.length;)n.shift()();H.debounceRendering=t}var _m=class extends Gu{render(){return U(`div`,{})}componentDidMount(){this.setState({})}};function vm(e){let t=ld(e),n=t.Provider;return t.Provider=function(){let e=!this.getChildContext,t=n.apply(this,arguments);if(e){let e=[];this.shouldComponentUpdate=t=>{this.props.value!==t.value&&e.forEach(e=>{e.context=t.value,e.forceUpdate()})},this.sub=t=>{e.push(t);let n=t.componentWillUnmount;t.componentWillUnmount=()=>{e.splice(e.indexOf(t),1),n&&n.call(t)}}}return t},t}var ym=class{constructor(e,t,n,r){this.execFunc=e,this.emitter=t,this.scrollTime=n,this.scrollTimeReset=r,this.handleScrollRequest=e=>{this.queuedRequest=Object.assign({},this.queuedRequest||{},e),this.drain()},t.on(`_scrollRequest`,this.handleScrollRequest),this.fireInitialScroll()}detach(){this.emitter.off(`_scrollRequest`,this.handleScrollRequest)}update(e){e&&this.scrollTimeReset?this.fireInitialScroll():this.drain()}fireInitialScroll(){this.handleScrollRequest({time:this.scrollTime})}drain(){this.queuedRequest&&this.execFunc(this.queuedRequest)&&(this.queuedRequest=null)}},bm=vm({});function xm(e,t,n,r,i,a,o,s,c,l,u,d,f,p){return{dateEnv:i,nowManager:a,options:n,pluginHooks:s,emitter:u,dispatch:c,getCurrentData:l,calendarApi:d,viewSpec:e,viewApi:t,dateProfileGenerator:r,theme:o,isRtl:n.direction===`rtl`,addResizeHandler(e){u.on(`_resize`,e)},removeResizeHandler(e){u.off(`_resize`,e)},createScrollResponder(e){return new ym(e,u,G(n.scrollTime),n.scrollTimeReset)},registerInteractiveComponent:f,unregisterInteractiveComponent:p}}var Sm=class extends Gu{shouldComponentUpdate(e,t){return!om(this.props,e,this.propEquality)||!om(this.state,t,this.stateEquality)}safeSetState(e){om(this.state,Object.assign(Object.assign({},this.state),e),this.stateEquality)||this.setState(e)}};Sm.addPropsEquality=Cm,Sm.addStateEquality=wm,Sm.contextType=bm,Sm.prototype.propEquality={},Sm.prototype.stateEquality={};var Z=class extends Sm{};Z.contextType=bm;function Cm(e){let t=Object.create(this.prototype.propEquality);Object.assign(t,e),this.prototype.propEquality=t}function wm(e){let t=Object.create(this.prototype.stateEquality);Object.assign(t,e),this.prototype.stateEquality=t}function Tm(e,t){typeof e==`function`?e(t):e&&(e.current=t)}var Em=class extends Z{constructor(){super(...arguments),this.id=Tf(),this.queuedDomNodes=[],this.currentDomNodes=[],this.handleEl=e=>{let{options:t}=this.context,{generatorName:n}=this.props;(!t.customRenderingReplaces||!Dm(n,t))&&this.updateElRef(e)},this.updateElRef=e=>{this.props.elRef&&Tm(this.props.elRef,e)}}render(){let{props:e,context:t}=this,{options:n}=t,{customGenerator:r,defaultGenerator:i,renderProps:a}=e,o=Om(e,[],this.handleEl),s=!1,c,l=[],u;if(r!=null){let e=typeof r==`function`?r(a,U):r;if(e===!0)s=!0;else{let t=e&&typeof e==`object`;t&&`html`in e?o.dangerouslySetInnerHTML={__html:e.html}:t&&`domNodes`in e?l=Array.prototype.slice.call(e.domNodes):(t?Du(e):typeof e!=`function`)?c=e:u=e}}else s=!Dm(e.generatorName,n);return s&&i&&(c=i(a)),this.queuedDomNodes=l,this.currentGeneratorMeta=u,U(e.elTag,o,c)}componentDidMount(){this.applyQueueudDomNodes(),this.triggerCustomRendering(!0)}componentDidUpdate(){this.applyQueueudDomNodes(),this.triggerCustomRendering(!0)}componentWillUnmount(){this.triggerCustomRendering(!1)}triggerCustomRendering(e){let{props:t,context:n}=this,{handleCustomRendering:r,customRenderingMetaMap:i}=n.options;if(r){let n=this.currentGeneratorMeta??i?.[t.generatorName];n&&r(Object.assign(Object.assign({id:this.id,isActive:e,containerEl:this.base,reportNewContainerEl:this.updateElRef,generatorMeta:n},t),{elClasses:(t.elClasses||[]).filter(km)}))}}applyQueueudDomNodes(){let{queuedDomNodes:e,currentDomNodes:t}=this,n=this.base;if(!Wf(e,t)){t.forEach(lf);for(let t of e)n.appendChild(t);this.currentDomNodes=e}}};Em.addPropsEquality({elClasses:Wf,elStyle:nm,elAttrs:im,renderProps:nm});function Dm(e,t){return!!(t.handleCustomRendering&&e&&t.customRenderingMetaMap?.[e])}function Om(e,t,n){let r=Object.assign(Object.assign({},e.elAttrs),{ref:n});return(e.elClasses||t)&&(r.className=(e.elClasses||[]).concat(t||[]).concat(r.className||[]).filter(Boolean).join(` `)),e.elStyle&&(r.style=e.elStyle),r}function km(e){return!!e}var Am=vm(0),jm=class extends Gu{constructor(){super(...arguments),this.InnerContent=Mm.bind(void 0,this),this.handleEl=e=>{this.el=e,this.props.elRef&&(Tm(this.props.elRef,e),e&&this.didMountMisfire&&this.componentDidMount())}}render(){let{props:e}=this,t=Nm(e.classNameGenerator,e.renderProps);if(e.children){let n=Om(e,t,this.handleEl),r=e.children(this.InnerContent,e.renderProps,n);return e.elTag?U(e.elTag,n,r):r}else return U(Em,Object.assign(Object.assign({},e),{elRef:this.handleEl,elTag:e.elTag||`div`,elClasses:(e.elClasses||[]).concat(t),renderId:this.context}))}componentDidMount(){var e,t;this.el?(t=(e=this.props).didMount)==null||t.call(e,Object.assign(Object.assign({},this.props.renderProps),{el:this.el})):this.didMountMisfire=!0}componentWillUnmount(){var e,t;(t=(e=this.props).willUnmount)==null||t.call(e,Object.assign(Object.assign({},this.props.renderProps),{el:this.el}))}};jm.contextType=Am;function Mm(e,t){let n=e.props;return U(Em,Object.assign({renderProps:n.renderProps,generatorName:n.generatorName,customGenerator:n.customGenerator,defaultGenerator:n.defaultGenerator,renderId:e.context},t))}function Nm(e,t){let n=typeof e==`function`?e(t):e||[];return typeof n==`string`?[n]:n}var Pm=class extends Z{render(){let{props:e,context:t}=this,{options:n}=t,r={view:t.viewApi};return U(jm,{elRef:e.elRef,elTag:e.elTag||`div`,elAttrs:e.elAttrs,elClasses:[...Fm(e.viewSpec),...e.elClasses||[]],elStyle:e.elStyle,renderProps:r,classNameGenerator:n.viewClassNames,generatorName:void 0,didMount:n.viewDidMount,willUnmount:n.viewWillUnmount},()=>e.children)}};function Fm(e){return[`fc-${e.type}-view`,`fc-view`]}function Im(e,t){let n=null,r=null;return e.start&&(n=t.createMarker(e.start)),e.end&&(r=t.createMarker(e.end)),!n&&!r||n&&r&&r<n?null:{start:n,end:r}}function Lm(e,t){let n=[],{start:r}=t,i,a;for(e.sort(Rm),i=0;i<e.length;i+=1)a=e[i],a.start>r&&n.push({start:r,end:a.start}),a.end>r&&(r=a.end);return r<t.end&&n.push({start:r,end:t.end}),n}function Rm(e,t){return e.start.valueOf()-t.start.valueOf()}function zm(e,t){let{start:n,end:r}=e,i=null;return t.start!==null&&(n=n===null?t.start:new Date(Math.max(n.valueOf(),t.start.valueOf()))),t.end!=null&&(r=r===null?t.end:new Date(Math.min(r.valueOf(),t.end.valueOf()))),(n===null||r===null||n<r)&&(i={start:n,end:r}),i}function Bm(e,t){return(e.end===null||t.start===null||e.end>t.start)&&(e.start===null||t.end===null||e.start<t.end)}function Vm(e,t){return(e.start===null||t>=e.start)&&(e.end===null||t<e.end)}function Hm(e,t){return t.start!=null&&e<t.start?t.start:t.end!=null&&e>=t.end?new Date(t.end.valueOf()-1):e}function Um(e){let t=Math.floor(Yf(e.start,e.end))||1,n=q(e.start);return{start:n,end:K(n,t)}}function Wm(e,t=G(0)){let n=null,r=null;if(e.end){r=q(e.end);let n=e.end.valueOf()-r.valueOf();n&&n>=Hf(t)&&(r=K(r,1))}return e.start&&(n=q(e.start),r&&r<=n&&(r=K(n,1))),{start:n,end:r}}function Gm(e){let t=Wm(e);return Yf(t.start,t.end)>1}function Km(e,t,n,r){return r===`year`?G(n.diffWholeYears(e,t),`year`):r===`month`?G(n.diffWholeMonths(e,t),`month`):$f(e,t)}var qm=class{constructor(e){this.props=e,this.initHiddenDays()}buildPrev(e,t,n){let{dateEnv:r}=this.props,i=r.subtract(r.startOf(t,e.currentRangeUnit),e.dateIncrement);return this.build(i,-1,n)}buildNext(e,t,n){let{dateEnv:r}=this.props,i=r.add(r.startOf(t,e.currentRangeUnit),e.dateIncrement);return this.build(i,1,n)}build(e,t,n=!0){let{props:r}=this,i,a,o,s,c,l;return i=this.buildValidRange(),i=this.trimHiddenDays(i),n&&(e=Hm(e,i)),a=this.buildCurrentRangeInfo(e,t),o=/^(year|month|week|day)$/.test(a.unit),s=this.buildRenderRange(this.trimHiddenDays(a.range),a.unit,o),s=this.trimHiddenDays(s),c=s,r.showNonCurrentDates||(c=zm(c,a.range)),c=this.adjustActiveRange(c),c=zm(c,i),l=Bm(a.range,i),Vm(s,e)||(e=s.start),{currentDate:e,validRange:i,currentRange:a.range,currentRangeUnit:a.unit,isRangeAllDay:o,activeRange:c,renderRange:s,slotMinTime:r.slotMinTime,slotMaxTime:r.slotMaxTime,isValid:l,dateIncrement:this.buildDateIncrement(a.duration)}}buildValidRange(){let e=this.props.validRangeInput,t=typeof e==`function`?e.call(this.props.calendarApi,this.props.dateEnv.toDate(this.props.nowManager.getDateMarker())):e;return this.refineRange(t)||{start:null,end:null}}buildCurrentRangeInfo(e,t){let{props:n}=this,r=null,i=null,a=null,o;return n.duration?(r=n.duration,i=n.durationUnit,a=this.buildRangeFromDuration(e,t,r,i)):(o=this.props.dayCount)?(i=`day`,a=this.buildRangeFromDayCount(e,t,o)):(a=this.buildCustomVisibleRange(e))?i=n.dateEnv.greatestWholeUnit(a.start,a.end).unit:(r=this.getFallbackDuration(),i=Uf(r).unit,a=this.buildRangeFromDuration(e,t,r,i)),{duration:r,unit:i,range:a}}getFallbackDuration(){return G({day:1})}adjustActiveRange(e){let{dateEnv:t,usesMinMaxTime:n,slotMinTime:r,slotMaxTime:i}=this.props,{start:a,end:o}=e;return n&&(Vf(r)<0&&(a=q(a),a=t.add(a,r)),Vf(i)>1&&(o=q(o),o=K(o,-1),o=t.add(o,i))),{start:a,end:o}}buildRangeFromDuration(e,t,n,r){let{dateEnv:i,dateAlignment:a}=this.props,o,s,c;if(!a){let{dateIncrement:e}=this.props;a=e&&Hf(e)<Hf(n)?Uf(e).unit:r}Vf(n)<=1&&this.isHiddenDay(o)&&(o=this.skipHiddenDays(o,t),o=q(o));function l(){o=i.startOf(e,a),s=i.add(o,n),c={start:o,end:s}}return l(),this.trimHiddenDays(c)||(e=this.skipHiddenDays(e,t),l()),c}buildRangeFromDayCount(e,t,n){let{dateEnv:r,dateAlignment:i}=this.props,a=0,o=e,s;i&&(o=r.startOf(o,i)),o=q(o),o=this.skipHiddenDays(o,t),s=o;do s=K(s,1),this.isHiddenDay(s)||(a+=1);while(a<n);return{start:o,end:s}}buildCustomVisibleRange(e){let{props:t}=this,n=t.visibleRangeInput,r=typeof n==`function`?n.call(t.calendarApi,t.dateEnv.toDate(e)):n,i=this.refineRange(r);return i&&(i.start==null||i.end==null)?null:i}buildRenderRange(e,t,n){return e}buildDateIncrement(e){let{dateIncrement:t}=this.props,n;return t||((n=this.props.dateAlignment)?G(1,n):e||G({days:1}))}refineRange(e){if(e){let t=Im(e,this.props.dateEnv);return t&&=Wm(t),t}return null}initHiddenDays(){let e=this.props.hiddenDays||[],t=[],n=0,r;for(this.props.weekends===!1&&e.push(0,6),r=0;r<7;r+=1)(t[r]=e.indexOf(r)!==-1)||(n+=1);if(!n)throw Error(`invalid hiddenDays`);this.isHiddenDayHash=t}trimHiddenDays(e){let{start:t,end:n}=e;return t&&=this.skipHiddenDays(t),n&&=this.skipHiddenDays(n,-1,!0),t==null||n==null||t<n?{start:t,end:n}:null}isHiddenDay(e){return e instanceof Date&&(e=e.getUTCDay()),this.isHiddenDayHash[e]}skipHiddenDays(e,t=1,n=!1){for(;this.isHiddenDayHash[(e.getUTCDay()+(n?t:0)+7)%7];)e=K(e,t);return e}};function Jm(e,t,n,r){return{instanceId:Tf(),defId:e,range:t,forcedStartTzo:n??null,forcedEndTzo:r??null}}function Ym(e,t,n,r){for(let i=0;i<r.length;i+=1){let a=r[i].parse(e,n);if(a){let{allDay:n}=e;return n??(n=t,n??(n=a.allDayGuess,n??=!1)),{allDay:n,duration:a.duration,typeData:a.typeData,typeId:i}}}return null}function Xm(e,t,n){let{dateEnv:r,pluginHooks:i,options:a}=n,{defs:o,instances:s}=e;s=Qp(s,e=>!o[e.defId].recurringDef);for(let e in o){let n=o[e];if(n.recurringDef){let{duration:o}=n.recurringDef;o||=n.allDay?a.defaultAllDayEventDuration:a.defaultTimedEventDuration;let c=Zm(n,o,t,r,i.recurringTypes);for(let t of c){let n=Jm(e,{start:t,end:r.add(t,o)});s[n.instanceId]=n}}}return{defs:o,instances:s}}function Zm(e,t,n,r,i){let a=i[e.recurringDef.typeId].expand(e.recurringDef.typeData,{start:r.subtract(n.start,t),end:n.end},r);return e.allDay&&(a=a.map(q)),a}var Qm={id:String,groupId:String,title:String,url:String,interactive:Boolean},$m={start:X,end:X,date:X,allDay:Boolean},eh=Object.assign(Object.assign(Object.assign({},Qm),$m),{extendedProps:X});function th(e,t,n,r,i=rh(n),a,o){let{refined:s,extra:c}=nh(e,n,i),l=oh(t,n),u=Ym(s,l,n.dateEnv,n.pluginHooks.recurringTypes);if(u){let e=ih(s,c,t?t.sourceId:``,u.allDay,!!u.duration,n,a);return e.recurringDef={typeId:u.typeId,typeData:u.typeData,duration:u.duration},{def:e,instance:null}}let d=ah(s,l,n,r);if(d){let e=ih(s,c,t?t.sourceId:``,d.allDay,d.hasEnd,n,a),r=Jm(e.defId,d.range,d.forcedStartTzo,d.forcedEndTzo);return o&&e.publicId&&o[e.publicId]&&(r.instanceId=o[e.publicId]),{def:e,instance:r}}return null}function nh(e,t,n=rh(t)){return Yp(e,n)}function rh(e){return Object.assign(Object.assign(Object.assign({},_h),eh),e.pluginHooks.eventRefiners)}function ih(e,t,n,r,i,a,o){let s={title:e.title||``,groupId:e.groupId||``,publicId:e.id||``,url:e.url||``,recurringDef:null,defId:(o&&e.id?o[e.id]:``)||Tf(),sourceId:n,allDay:r,hasEnd:i,interactive:e.interactive,ui:yh(e,a),extendedProps:Object.assign(Object.assign({},e.extendedProps||{}),t)};for(let t of a.pluginHooks.eventDefMemberAdders)Object.assign(s,t(e));return Object.freeze(s.ui.classNames),Object.freeze(s.extendedProps),s}function ah(e,t,n,r){let{allDay:i}=e,a,o=null,s=!1,c,l=null,u=e.start==null?e.date:e.start;if(a=n.dateEnv.createMarkerMeta(u),a)o=a.marker;else if(!r)return null;return e.end!=null&&(c=n.dateEnv.createMarkerMeta(e.end)),i??=t??((!a||a.isTimeUnspecified)&&(!c||c.isTimeUnspecified)),i&&o&&(o=q(o)),c&&(l=c.marker,i&&(l=q(l)),o&&l<=o&&(l=null)),l?s=!0:r||(s=n.options.forceEventDuration||!1,l=n.dateEnv.add(o,i?n.options.defaultAllDayEventDuration:n.options.defaultTimedEventDuration)),{allDay:i,hasEnd:s,range:{start:o,end:l},forcedStartTzo:a?a.forcedTzo:null,forcedEndTzo:c?c.forcedTzo:null}}function oh(e,t){let n=null;return e&&(n=e.defaultAllDay),n??=t.options.defaultAllDay,n}function sh(e,t,n,r,i,a){let o=dh(),s=rh(n);for(let c of e){let e=th(c,t,n,r,s,i,a);e&&ch(e,o)}return o}function ch(e,t=dh()){return t.defs[e.def.defId]=e.def,e.instance&&(t.instances[e.instance.instanceId]=e.instance),t}function lh(e,t){let n=e.instances[t];if(n){let t=e.defs[n.defId],r=ph(e,e=>uh(t,e));return r.defs[t.defId]=t,r.instances[n.instanceId]=n,r}return dh()}function uh(e,t){return!!(e.groupId&&e.groupId===t.groupId)}function dh(){return{defs:{},instances:{}}}function fh(e,t){return{defs:Object.assign(Object.assign({},e.defs),t.defs),instances:Object.assign(Object.assign({},e.instances),t.instances)}}function ph(e,t){let n=Qp(e.defs,t);return{defs:n,instances:Qp(e.instances,e=>n[e.defId])}}function mh(e,t){let{defs:n,instances:r}=e,i={},a={};for(let e in n)t.defs[e]||(i[e]=n[e]);for(let e in r)!t.instances[e]&&i[r[e].defId]&&(a[e]=r[e]);return{defs:i,instances:a}}function hh(e,t){return Array.isArray(e)?sh(e,null,t,!0):typeof e==`object`&&e?sh([e],null,t,!0):e==null?null:String(e)}function gh(e){return Array.isArray(e)?e:typeof e==`string`?e.split(/\s+/):[]}var _h={display:String,editable:Boolean,startEditable:Boolean,durationEditable:Boolean,constraint:X,overlap:X,allow:X,className:gh,classNames:gh,color:String,backgroundColor:String,borderColor:String,textColor:String},vh={display:null,startEditable:null,durationEditable:null,constraints:[],overlap:null,allows:[],backgroundColor:``,borderColor:``,textColor:``,classNames:[]};function yh(e,t){let n=hh(e.constraint,t);return{display:e.display||null,startEditable:e.startEditable==null?e.editable:e.startEditable,durationEditable:e.durationEditable==null?e.editable:e.durationEditable,constraints:n==null?[]:[n],overlap:e.overlap==null?null:e.overlap,allows:e.allow==null?[]:[e.allow],backgroundColor:e.backgroundColor||e.color||``,borderColor:e.borderColor||e.color||``,textColor:e.textColor||``,classNames:(e.className||[]).concat(e.classNames||[])}}function bh(e){return e.reduce(xh,vh)}function xh(e,t){return{display:t.display==null?e.display:t.display,startEditable:t.startEditable==null?e.startEditable:t.startEditable,durationEditable:t.durationEditable==null?e.durationEditable:t.durationEditable,constraints:e.constraints.concat(t.constraints),overlap:typeof t.overlap==`boolean`?t.overlap:e.overlap,allows:e.allows.concat(t.allows),backgroundColor:t.backgroundColor||e.backgroundColor,borderColor:t.borderColor||e.borderColor,textColor:t.textColor||e.textColor,classNames:e.classNames.concat(t.classNames)}}var Sh={id:String,defaultAllDay:Boolean,url:String,format:String,events:X,eventDataTransform:X,success:X,failure:X};function Ch(e,t,n=wh(t)){let r;if(typeof e==`string`?r={url:e}:typeof e==`function`||Array.isArray(e)?r={events:e}:typeof e==`object`&&e&&(r=e),r){let{refined:i,extra:a}=Yp(r,n),o=Th(i,t);if(o)return{_raw:e,isFetching:!1,latestFetchId:``,fetchRange:null,defaultAllDay:i.defaultAllDay,eventDataTransform:i.eventDataTransform,success:i.success,failure:i.failure,publicId:i.id||``,sourceId:Tf(),sourceDefId:o.sourceDefId,meta:o.meta,ui:yh(i,t),extendedProps:a}}return null}function wh(e){return Object.assign(Object.assign(Object.assign({},_h),Sh),e.pluginHooks.eventSourceRefiners)}function Th(e,t){let n=t.pluginHooks.eventSourceDefs;for(let t=n.length-1;t>=0;--t){let r=n[t].parseMeta(e);if(r)return{sourceDefId:t,meta:r}}return null}function Eh(e,t,n,r,i){switch(t.type){case`RECEIVE_EVENTS`:return Dh(e,n[t.sourceId],t.fetchId,t.fetchRange,t.rawEvents,i);case`RESET_RAW_EVENTS`:return Oh(e,n[t.sourceId],t.rawEvents,r.activeRange,i);case`ADD_EVENTS`:return jh(e,t.eventStore,r?r.activeRange:null,i);case`RESET_EVENTS`:return t.eventStore;case`MERGE_EVENTS`:return fh(e,t.eventStore);case`PREV`:case`NEXT`:case`CHANGE_DATE`:case`CHANGE_VIEW_TYPE`:return r?Xm(e,r.activeRange,i):e;case`REMOVE_EVENTS`:return mh(e,t.eventStore);case`REMOVE_EVENT_SOURCE`:return Nh(e,t.sourceId);case`REMOVE_ALL_EVENT_SOURCES`:return ph(e,e=>!e.sourceId);case`REMOVE_ALL_EVENTS`:return dh();default:return e}}function Dh(e,t,n,r,i,a){if(t&&n===t.latestFetchId){let n=sh(kh(i,t,a),t,a);return r&&(n=Xm(n,r,a)),fh(Nh(e,t.sourceId),n)}return e}function Oh(e,t,n,r,i){let{defIdMap:a,instanceIdMap:o}=Ph(e);return Xm(sh(kh(n,t,i),t,i,!1,a,o),r,i)}function kh(e,t,n){let r=n.options.eventDataTransform,i=t?t.eventDataTransform:null;return i&&(e=Ah(e,i)),r&&(e=Ah(e,r)),e}function Ah(e,t){let n;if(!t)n=e;else{n=[];for(let r of e){let e=t(r);e?n.push(e):e??n.push(r)}}return n}function jh(e,t,n,r){return n&&(t=Xm(t,n,r)),fh(e,t)}function Mh(e,t,n){let{defs:r}=e;return{defs:r,instances:$p(e.instances,e=>r[e.defId].allDay?e:Object.assign(Object.assign({},e),{range:{start:n.createMarker(t.toDate(e.range.start,e.forcedStartTzo)),end:n.createMarker(t.toDate(e.range.end,e.forcedEndTzo))},forcedStartTzo:n.canComputeOffset?null:e.forcedStartTzo,forcedEndTzo:n.canComputeOffset?null:e.forcedEndTzo}))}}function Nh(e,t){return ph(e,e=>e.sourceId!==t)}function Ph(e){let{defs:t,instances:n}=e,r={},i={};for(let e in t){let{publicId:n}=t[e];n&&(r[n]=e)}for(let e in n){let{publicId:r}=t[n[e].defId];r&&(i[r]=e)}return{defIdMap:r,instanceIdMap:i}}var Fh=class{constructor(){this.handlers={},this.thisContext=null}setThisContext(e){this.thisContext=e}setOptions(e){this.options=e}on(e,t){Ih(this.handlers,e,t)}off(e,t){Lh(this.handlers,e,t)}trigger(e,...t){let n=this.handlers[e]||[],r=this.options&&this.options[e],i=[].concat(r||[],n);for(let e of i)e.apply(this.thisContext,t)}hasHandlers(e){return!!(this.handlers[e]&&this.handlers[e].length||this.options&&this.options[e])}};function Ih(e,t,n){(e[t]||(e[t]=[])).push(n)}function Lh(e,t,n){n?e[t]&&(e[t]=e[t].filter(e=>e!==n)):delete e[t]}var Rh={startTime:`09:00`,endTime:`17:00`,daysOfWeek:[1,2,3,4,5],display:`inverse-background`,classNames:`fc-non-business`,groupId:`_businessHours`};function zh(e,t){return sh(Bh(e),null,t)}function Bh(e){let t;return t=e===!0?[{}]:Array.isArray(e)?e.filter(e=>e.daysOfWeek):typeof e==`object`&&e?[e]:[],t=t.map(e=>Object.assign(Object.assign({},Rh),e)),t}function Vh(e,t,n){n.emitter.trigger(`select`,Object.assign(Object.assign({},Uh(e,n)),{jsEvent:t?t.origEvent:null,view:n.viewApi||n.calendarApi.view}))}function Hh(e,t){t.emitter.trigger(`unselect`,{jsEvent:e?e.origEvent:null,view:t.viewApi||t.calendarApi.view})}function Uh(e,t){let n={};for(let r of t.pluginHooks.dateSpanTransforms)Object.assign(n,r(e,t));return Object.assign(n,gg(e,t.dateEnv)),n}function Wh(e,t,n){let{dateEnv:r,options:i}=n,a=t;return e?(a=q(a),a=r.add(a,i.defaultAllDayEventDuration)):a=r.add(a,i.defaultTimedEventDuration),a}function Gh(e,t,n,r){let i=tg(e.defs,t),a=dh();for(let t in e.defs){let o=e.defs[t];a.defs[t]=Kh(o,i[t],n,r)}for(let t in e.instances){let o=e.instances[t],s=a.defs[o.defId];a.instances[t]=qh(o,s,i[o.defId],n,r)}return a}function Kh(e,t,n,r){let i=n.standardProps||{};i.hasEnd==null&&t.durationEditable&&(n.startDelta||n.endDelta)&&(i.hasEnd=!0);let a=Object.assign(Object.assign(Object.assign({},e),i),{ui:Object.assign(Object.assign({},e.ui),i.ui)});n.extendedProps&&(a.extendedProps=Object.assign(Object.assign({},a.extendedProps),n.extendedProps));for(let e of r.pluginHooks.eventDefMutationAppliers)e(a,n,r);return!a.hasEnd&&r.options.forceEventDuration&&(a.hasEnd=!0),a}function qh(e,t,n,r,i){let{dateEnv:a}=i,o=r.standardProps&&r.standardProps.allDay===!0,s=r.standardProps&&r.standardProps.hasEnd===!1,c=Object.assign({},e);return o&&(c.range=Um(c.range)),r.datesDelta&&n.startEditable&&(c.range={start:a.add(c.range.start,r.datesDelta),end:a.add(c.range.end,r.datesDelta)}),r.startDelta&&n.durationEditable&&(c.range={start:a.add(c.range.start,r.startDelta),end:c.range.end}),r.endDelta&&n.durationEditable&&(c.range={start:c.range.start,end:a.add(c.range.end,r.endDelta)}),s&&(c.range={start:c.range.start,end:Wh(t.allDay,c.range.start,i)}),t.allDay&&(c.range={start:q(c.range.start),end:q(c.range.end)}),c.range.end<c.range.start&&(c.range.end=Wh(t.allDay,c.range.start,i)),c}var Jh=class{constructor(e,t){this.context=e,this.internalEventSource=t}remove(){this.context.dispatch({type:`REMOVE_EVENT_SOURCE`,sourceId:this.internalEventSource.sourceId})}refetch(){this.context.dispatch({type:`FETCH_EVENT_SOURCES`,sourceIds:[this.internalEventSource.sourceId],isRefetch:!0})}get id(){return this.internalEventSource.publicId}get url(){return this.internalEventSource.meta.url}get format(){return this.internalEventSource.meta.format}},Yh=class e{constructor(e,t,n){this._context=e,this._def=t,this._instance=n||null}setProp(e,t){if(e in $m)console.warn(`Could not set date-related prop 'name'. Use one of the date-related methods instead.`);else if(e===`id`)t=Qm[e](t),this.mutate({standardProps:{publicId:t}});else if(e in Qm)t=Qm[e](t),this.mutate({standardProps:{[e]:t}});else if(e in _h){let n=_h[e](t);n=e===`color`?{backgroundColor:t,borderColor:t}:e===`editable`?{startEditable:t,durationEditable:t}:{[e]:t},this.mutate({standardProps:{ui:n}})}else console.warn(`Could not set prop '${e}'. Use setExtendedProp instead.`)}setExtendedProp(e,t){this.mutate({extendedProps:{[e]:t}})}setStart(e,t={}){let{dateEnv:n}=this._context,r=n.createMarker(e);if(r&&this._instance){let e=this._instance.range,i=Km(e.start,r,n,t.granularity);t.maintainDuration?this.mutate({datesDelta:i}):this.mutate({startDelta:i})}}setEnd(e,t={}){let{dateEnv:n}=this._context,r;if(!(e!=null&&(r=n.createMarker(e),!r))&&this._instance)if(r){let e=Km(this._instance.range.end,r,n,t.granularity);this.mutate({endDelta:e})}else this.mutate({standardProps:{hasEnd:!1}})}setDates(e,t,n={}){let{dateEnv:r}=this._context,i={allDay:n.allDay},a=r.createMarker(e),o;if(a&&!(t!=null&&(o=r.createMarker(t),!o))&&this._instance){let e=this._instance.range;n.allDay===!0&&(e=Um(e));let t=Km(e.start,a,r,n.granularity);if(o){let a=Km(e.end,o,r,n.granularity);Lf(t,a)?this.mutate({datesDelta:t,standardProps:i}):this.mutate({startDelta:t,endDelta:a,standardProps:i})}else i.hasEnd=!1,this.mutate({datesDelta:t,standardProps:i})}}moveStart(e){let t=G(e);t&&this.mutate({startDelta:t})}moveEnd(e){let t=G(e);t&&this.mutate({endDelta:t})}moveDates(e){let t=G(e);t&&this.mutate({datesDelta:t})}setAllDay(e,t={}){let n={allDay:e},{maintainDuration:r}=t;r??=this._context.options.allDayMaintainDuration,this._def.allDay!==e&&(n.hasEnd=r),this.mutate({standardProps:n})}formatRange(e){let{dateEnv:t}=this._context,n=this._instance,r=Y(e);return this._def.hasEnd?t.formatRange(n.range.start,n.range.end,r,{forcedStartTzo:n.forcedStartTzo,forcedEndTzo:n.forcedEndTzo}):t.format(n.range.start,r,{forcedTzo:n.forcedStartTzo})}mutate(t){let n=this._instance;if(n){let r=this._def,i=this._context,{eventStore:a}=i.getCurrentData(),o=lh(a,n.instanceId);o=Gh(o,{"":{display:``,startEditable:!0,durationEditable:!0,constraints:[],overlap:null,allows:[],backgroundColor:``,borderColor:``,textColor:``,classNames:[]}},t,i);let s=new e(i,r,n);this._def=o.defs[r.defId],this._instance=o.instances[n.instanceId],i.dispatch({type:`MERGE_EVENTS`,eventStore:o}),i.emitter.trigger(`eventChange`,{oldEvent:s,event:this,relatedEvents:Zh(o,i,n),revert(){i.dispatch({type:`RESET_EVENTS`,eventStore:a})}})}}remove(){let e=this._context,t=Xh(this);e.dispatch({type:`REMOVE_EVENTS`,eventStore:t}),e.emitter.trigger(`eventRemove`,{event:this,relatedEvents:[],revert(){e.dispatch({type:`MERGE_EVENTS`,eventStore:t})}})}get source(){let{sourceId:e}=this._def;return e?new Jh(this._context,this._context.getCurrentData().eventSources[e]):null}get start(){return this._instance?this._context.dateEnv.toDate(this._instance.range.start):null}get end(){return this._instance&&this._def.hasEnd?this._context.dateEnv.toDate(this._instance.range.end):null}get startStr(){let e=this._instance;return e?this._context.dateEnv.formatIso(e.range.start,{omitTime:this._def.allDay,forcedTzo:e.forcedStartTzo}):``}get endStr(){let e=this._instance;return e&&this._def.hasEnd?this._context.dateEnv.formatIso(e.range.end,{omitTime:this._def.allDay,forcedTzo:e.forcedEndTzo}):``}get id(){return this._def.publicId}get groupId(){return this._def.groupId}get allDay(){return this._def.allDay}get title(){return this._def.title}get url(){return this._def.url}get display(){return this._def.ui.display||`auto`}get startEditable(){return this._def.ui.startEditable}get durationEditable(){return this._def.ui.durationEditable}get constraint(){return this._def.ui.constraints[0]||null}get overlap(){return this._def.ui.overlap}get allow(){return this._def.ui.allows[0]||null}get backgroundColor(){return this._def.ui.backgroundColor}get borderColor(){return this._def.ui.borderColor}get textColor(){return this._def.ui.textColor}get classNames(){return this._def.ui.classNames}get extendedProps(){return this._def.extendedProps}toPlainObject(e={}){let t=this._def,{ui:n}=t,{startStr:r,endStr:i}=this,a={allDay:t.allDay};return t.title&&(a.title=t.title),r&&(a.start=r),i&&(a.end=i),t.publicId&&(a.id=t.publicId),t.groupId&&(a.groupId=t.groupId),t.url&&(a.url=t.url),n.display&&n.display!==`auto`&&(a.display=n.display),e.collapseColor&&n.backgroundColor&&n.backgroundColor===n.borderColor?a.color=n.backgroundColor:(n.backgroundColor&&(a.backgroundColor=n.backgroundColor),n.borderColor&&(a.borderColor=n.borderColor)),n.textColor&&(a.textColor=n.textColor),n.classNames.length&&(a.classNames=n.classNames),Object.keys(t.extendedProps).length&&(e.collapseExtendedProps?Object.assign(a,t.extendedProps):a.extendedProps=t.extendedProps),a}toJSON(){return this.toPlainObject()}};function Xh(e){let t=e._def,n=e._instance;return{defs:{[t.defId]:t},instances:n?{[n.instanceId]:n}:{}}}function Zh(e,t,n){let{defs:r,instances:i}=e,a=[],o=n?n.instanceId:``;for(let e in i){let n=i[e],s=r[n.defId];n.instanceId!==o&&a.push(new Yh(t,s,n))}return a}function Qh(e,t,n,r){let i={},a={},o={},s=[],c=[],l=tg(e.defs,t);for(let t in e.defs){let n=e.defs[t];l[n.defId].display===`inverse-background`&&(n.groupId?(i[n.groupId]=[],o[n.groupId]||(o[n.groupId]=n)):a[t]=[])}for(let t in e.instances){let o=e.instances[t],u=e.defs[o.defId],d=l[u.defId],f=o.range,p=!u.allDay&&r?Wm(f,r):f,m=zm(p,n);m&&(d.display===`inverse-background`?u.groupId?i[u.groupId].push(m):a[o.defId].push(m):d.display!==`none`&&(d.display===`background`?s:c).push({def:u,ui:d,instance:o,range:m,isStart:p.start&&p.start.valueOf()===m.start.valueOf(),isEnd:p.end&&p.end.valueOf()===m.end.valueOf()}))}for(let e in i){let t=i[e],r=Lm(t,n);for(let t of r){let n=o[e],r=l[n.defId];s.push({def:n,ui:r,instance:null,range:t,isStart:!1,isEnd:!1})}}for(let t in a){let r=a[t],i=Lm(r,n);for(let n of i)s.push({def:e.defs[t],ui:l[t],instance:null,range:n,isStart:!1,isEnd:!1})}return{bg:s,fg:c}}function $h(e,t){e.fcSeg=t}function eg(e){return e.fcSeg||e.parentNode.fcSeg||null}function tg(e,t){return $p(e,e=>ng(e,t))}function ng(e,t){let n=[];return t[``]&&n.push(t[``]),t[e.defId]&&n.push(t[e.defId]),n.push(e.ui),bh(n)}function rg(e,t){let n=e.map(ig);return n.sort((e,n)=>Df(e,n,t)),n.map(e=>e._seg)}function ig(e){let{eventRange:t}=e,n=t.def,r=t.instance?t.instance.range:t.range,i=r.start?r.start.valueOf():0,a=r.end?r.end.valueOf():0;return Object.assign(Object.assign(Object.assign({},n.extendedProps),n),{id:n.publicId,start:i,end:a,duration:a-i,allDay:Number(n.allDay),_seg:e})}function ag(e,t){let{pluginHooks:n}=t,r=n.isDraggableTransformers,{def:i,ui:a}=e.eventRange,o=a.startEditable;for(let e of r)o=e(o,i,a,t);return o}function og(e,t){return e.isStart&&e.eventRange.ui.durationEditable&&t.options.eventResizableFromStart}function sg(e,t){return e.isEnd&&e.eventRange.ui.durationEditable}function cg(e,t,n,r,i,a,o){let{dateEnv:s,options:c}=n,{displayEventTime:l,displayEventEnd:u}=c,d=e.eventRange.def,f=e.eventRange.instance;l??=r!==!1,u??=i!==!1;let p=f.range.start,m=f.range.end,h=a||e.start||e.eventRange.range.start,g=o||e.end||e.eventRange.range.end,_=q(p).valueOf()===q(h).valueOf(),v=q(qf(m,-1)).valueOf()===q(qf(g,-1)).valueOf();return l&&!d.allDay&&(_||v)?(h=_?p:h,g=v?m:g,u&&d.hasEnd?s.formatRange(h,g,t,{forcedStartTzo:a?null:f.forcedStartTzo,forcedEndTzo:o?null:f.forcedEndTzo}):s.format(h,t,{forcedTzo:a?null:f.forcedStartTzo})):``}function lg(e,t,n){let r=e.eventRange.range;return{isPast:r.end<=(n||t.start),isFuture:r.start>=(n||t.end),isToday:t&&Vm(t,r.start)}}function ug(e){let t=[`fc-event`];return e.isMirror&&t.push(`fc-event-mirror`),e.isDraggable&&t.push(`fc-event-draggable`),(e.isStartResizable||e.isEndResizable)&&t.push(`fc-event-resizable`),e.isDragging&&t.push(`fc-event-dragging`),e.isResizing&&t.push(`fc-event-resizing`),e.isSelected&&t.push(`fc-event-selected`),e.isStart&&t.push(`fc-event-start`),e.isEnd&&t.push(`fc-event-end`),e.isPast&&t.push(`fc-event-past`),e.isToday&&t.push(`fc-event-today`),e.isFuture&&t.push(`fc-event-future`),t}function dg(e){return e.instance?e.instance.instanceId:`${e.def.defId}:${e.range.start.toISOString()}`}function fg(e,t){let{def:n,instance:r}=e.eventRange,{url:i}=n;if(i)return{href:i};let{emitter:a,options:o}=t,{eventInteractive:s}=o;return s??(s=n.interactive,s??=!!a.hasHandlers(`eventClick`)),s?Cf(e=>{a.trigger(`eventClick`,{el:e.target,event:new Yh(t,n,r),jsEvent:e,view:t.viewApi})}):{}}var pg={start:X,end:X,allDay:Boolean};function mg(e,t,n){let r=hg(e,t),{range:i}=r;if(!i.start)return null;if(!i.end){if(n==null)return null;i.end=t.add(i.start,n)}return r}function hg(e,t){let{refined:n,extra:r}=Yp(e,pg),i=n.start?t.createMarkerMeta(n.start):null,a=n.end?t.createMarkerMeta(n.end):null,{allDay:o}=n;return o??=i&&i.isTimeUnspecified&&(!a||a.isTimeUnspecified),Object.assign({range:{start:i?i.marker:null,end:a?a.marker:null},allDay:o},r)}function gg(e,t){return Object.assign(Object.assign({},vg(e.range,t,e.allDay)),{allDay:e.allDay})}function _g(e,t,n){return Object.assign(Object.assign({},vg(e,t,n)),{timeZone:t.timeZone})}function vg(e,t,n){return{start:t.toDate(e.start),end:t.toDate(e.end),startStr:t.formatIso(e.start,{omitTime:n}),endStr:t.formatIso(e.end,{omitTime:n})}}function yg(e,t,n){let r=nh({editable:!1},n),i=ih(r.refined,r.extra,``,e.allDay,!0,n);return{def:i,ui:ng(i,t),instance:Jm(i.defId,e.range),range:e.range,isStart:!0,isEnd:!0}}function bg(e,t,n){let r=!1,i=function(e){r||(r=!0,t(e))},a=function(e){r||(r=!0,n(e))},o=e(i,a);o&&typeof o.then==`function`&&o.then(i,a)}var xg=class extends Error{constructor(e,t){super(e),this.response=t}};function Sg(e,t,n){e=e.toUpperCase();let r={method:e};return e===`GET`?t+=(t.indexOf(`?`)===-1?`?`:`&`)+new URLSearchParams(n):(r.body=new URLSearchParams(n),r.headers={"Content-Type":`application/x-www-form-urlencoded`}),fetch(t,r).then(e=>{if(e.ok)return e.json().then(t=>[t,e],()=>{throw new xg(`Failure parsing JSON`,e)});throw new xg(`Request failed`,e)})}var Cg;function wg(){return Cg??=Tg(),Cg}function Tg(){if(typeof document>`u`)return!0;let e=document.createElement(`div`);e.style.position=`absolute`,e.style.top=`0px`,e.style.left=`0px`,e.innerHTML=`<table><tr><td><div></div></td></tr></table>`,e.querySelector(`table`).style.height=`100px`,e.querySelector(`div`).style.height=`100%`,document.body.appendChild(e);let t=e.querySelector(`div`).offsetHeight>0;return document.body.removeChild(e),t}var Eg=class extends Z{constructor(){super(...arguments),this.state={forPrint:!1},this.handleBeforePrint=()=>{gm(()=>{this.setState({forPrint:!0})})},this.handleAfterPrint=()=>{gm(()=>{this.setState({forPrint:!1})})}}render(){let{props:e}=this,{options:t}=e,{forPrint:n}=this.state,r=n||t.height===`auto`||t.contentHeight===`auto`,i=!r&&t.height!=null?t.height:``,a=[`fc`,n?`fc-media-print`:`fc-media-screen`,`fc-direction-${t.direction}`,e.theme.getClass(`root`)];return wg()||a.push(`fc-liquid-hack`),e.children(a,i,r,n)}componentDidMount(){let{emitter:e}=this.props;e.on(`_beforeprint`,this.handleBeforePrint),e.on(`_afterprint`,this.handleAfterPrint)}componentWillUnmount(){let{emitter:e}=this.props;e.off(`_beforeprint`,this.handleBeforePrint),e.off(`_afterprint`,this.handleAfterPrint)}},Dg=class{constructor(e){this.component=e.component,this.isHitComboAllowed=e.isHitComboAllowed||null}destroy(){}};function Og(e,t){return{component:e,el:t.el,useEventCenter:t.useEventCenter==null?!0:t.useEventCenter,isHitComboAllowed:t.isHitComboAllowed||null}}var kg={},Ag=class extends Gu{constructor(e,t){super(e,t),this.handleRefresh=()=>{let e=this.computeTiming();e.state.nowDate.valueOf()!==this.state.nowDate.valueOf()&&this.setState(e.state),this.clearTimeout(),this.setTimeout(e.waitMs)},this.handleVisibilityChange=()=>{document.hidden||this.handleRefresh()},this.state=this.computeTiming().state}render(){let{props:e,state:t}=this;return e.children(t.nowDate,t.todayRange)}componentDidMount(){this.setTimeout(),this.context.nowManager.addResetListener(this.handleRefresh),document.addEventListener(`visibilitychange`,this.handleVisibilityChange)}componentDidUpdate(e){e.unit!==this.props.unit&&(this.clearTimeout(),this.setTimeout())}componentWillUnmount(){this.clearTimeout(),this.context.nowManager.removeResetListener(this.handleRefresh),document.removeEventListener(`visibilitychange`,this.handleVisibilityChange)}computeTiming(){let{props:e,context:t}=this,n=t.nowManager.getDateMarker(),{nowIndicatorSnap:r}=t.options;r===`auto`&&(r=/year|month|week|day/.test(e.unit)||(e.unitValue||1)===1);let i,a;return r?(i=t.dateEnv.startOf(n,e.unit),a=t.dateEnv.add(i,G(1,e.unit)).valueOf()-n.valueOf()):(i=n,a=1e3*60),a=Math.min(1e3*60*60*24,a),{state:{nowDate:i,todayRange:jg(i)},waitMs:a}}setTimeout(e=this.computeTiming().waitMs){this.timeoutId=setTimeout(()=>{let e=this.computeTiming();this.setState(e.state,()=>{this.setTimeout(e.waitMs)})},e)}clearTimeout(){this.timeoutId&&clearTimeout(this.timeoutId)}};Ag.contextType=bm;function jg(e){let t=q(e);return{start:t,end:K(t,1)}}var Mg=class{getCurrentData(){return this.currentDataManager.getCurrentData()}dispatch(e){this.currentDataManager.dispatch(e)}get view(){return this.getCurrentData().viewApi}batchRendering(e){e()}updateSize(){this.trigger(`_resize`,!0)}setOption(e,t){this.dispatch({type:`SET_OPTION`,optionName:e,rawOptionValue:t})}getOption(e){return this.currentDataManager.currentCalendarOptionsInput[e]}getAvailableLocaleCodes(){return Object.keys(this.getCurrentData().availableRawLocales)}on(e,t){let{currentDataManager:n}=this;n.currentCalendarOptionsRefiners[e]?n.emitter.on(e,t):console.warn(`Unknown listener name '${e}'`)}off(e,t){this.currentDataManager.emitter.off(e,t)}trigger(e,...t){this.currentDataManager.emitter.trigger(e,...t)}changeView(e,t){this.batchRendering(()=>{if(this.unselect(),t)if(t.start&&t.end)this.dispatch({type:`CHANGE_VIEW_TYPE`,viewType:e}),this.dispatch({type:`SET_OPTION`,optionName:`visibleRange`,rawOptionValue:t});else{let{dateEnv:n}=this.getCurrentData();this.dispatch({type:`CHANGE_VIEW_TYPE`,viewType:e,dateMarker:n.createMarker(t)})}else this.dispatch({type:`CHANGE_VIEW_TYPE`,viewType:e})})}zoomTo(e,t){let n=this.getCurrentData(),r;t||=`day`,r=n.viewSpecs[t]||this.getUnitViewSpec(t),this.unselect(),r?this.dispatch({type:`CHANGE_VIEW_TYPE`,viewType:r.type,dateMarker:e}):this.dispatch({type:`CHANGE_DATE`,dateMarker:e})}getUnitViewSpec(e){let{viewSpecs:t,toolbarConfig:n}=this.getCurrentData(),r=[].concat(n.header?n.header.viewsWithButtons:[],n.footer?n.footer.viewsWithButtons:[]),i,a;for(let e in t)r.push(e);for(i=0;i<r.length;i+=1)if(a=t[r[i]],a&&a.singleUnit===e)return a;return null}prev(){this.unselect(),this.dispatch({type:`PREV`})}next(){this.unselect(),this.dispatch({type:`NEXT`})}prevYear(){let e=this.getCurrentData();this.unselect(),this.dispatch({type:`CHANGE_DATE`,dateMarker:e.dateEnv.addYears(e.currentDate,-1)})}nextYear(){let e=this.getCurrentData();this.unselect(),this.dispatch({type:`CHANGE_DATE`,dateMarker:e.dateEnv.addYears(e.currentDate,1)})}today(){let e=this.getCurrentData();this.unselect(),this.dispatch({type:`CHANGE_DATE`,dateMarker:e.nowManager.getDateMarker()})}gotoDate(e){let t=this.getCurrentData();this.unselect(),this.dispatch({type:`CHANGE_DATE`,dateMarker:t.dateEnv.createMarker(e)})}incrementDate(e){let t=this.getCurrentData(),n=G(e);n&&(this.unselect(),this.dispatch({type:`CHANGE_DATE`,dateMarker:t.dateEnv.add(t.currentDate,n)}))}getDate(){let e=this.getCurrentData();return e.dateEnv.toDate(e.currentDate)}formatDate(e,t){let{dateEnv:n}=this.getCurrentData();return n.format(n.createMarker(e),Y(t))}formatRange(e,t,n){let{dateEnv:r}=this.getCurrentData();return r.formatRange(r.createMarker(e),r.createMarker(t),Y(n),n)}formatIso(e,t){let{dateEnv:n}=this.getCurrentData();return n.formatIso(n.createMarker(e),{omitTime:t})}select(e,t){let n;n=t==null?e.start==null?{start:e,end:null}:e:{start:e,end:t};let r=this.getCurrentData(),i=mg(n,r.dateEnv,G({days:1}));i&&(this.dispatch({type:`SELECT_DATES`,selection:i}),Vh(i,null,r))}unselect(e){let t=this.getCurrentData();t.dateSelection&&(this.dispatch({type:`UNSELECT_DATES`}),Hh(e,t))}addEvent(e,t){if(e instanceof Yh){let t=e._def,n=e._instance;return this.getCurrentData().eventStore.defs[t.defId]||(this.dispatch({type:`ADD_EVENTS`,eventStore:ch({def:t,instance:n})}),this.triggerEventAdd(e)),e}let n=this.getCurrentData(),r;if(t instanceof Jh)r=t.internalEventSource;else if(typeof t==`boolean`)t&&([r]=tm(n.eventSources));else if(t!=null){let e=this.getEventSourceById(t);if(!e)return console.warn(`Could not find an event source with ID "${t}"`),null;r=e.internalEventSource}let i=th(e,r,n,!1);if(i){let e=new Yh(n,i.def,i.def.recurringDef?null:i.instance);return this.dispatch({type:`ADD_EVENTS`,eventStore:ch(i)}),this.triggerEventAdd(e),e}return null}triggerEventAdd(e){let{emitter:t}=this.getCurrentData();t.trigger(`eventAdd`,{event:e,relatedEvents:[],revert:()=>{this.dispatch({type:`REMOVE_EVENTS`,eventStore:Xh(e)})}})}getEventById(e){let t=this.getCurrentData(),{defs:n,instances:r}=t.eventStore;e=String(e);for(let i in n){let a=n[i];if(a.publicId===e){if(a.recurringDef)return new Yh(t,a,null);for(let e in r){let n=r[e];if(n.defId===a.defId)return new Yh(t,a,n)}}}return null}getEvents(){let e=this.getCurrentData();return Zh(e.eventStore,e)}removeAllEvents(){this.dispatch({type:`REMOVE_ALL_EVENTS`})}getEventSources(){let e=this.getCurrentData(),t=e.eventSources,n=[];for(let r in t)n.push(new Jh(e,t[r]));return n}getEventSourceById(e){let t=this.getCurrentData(),n=t.eventSources;e=String(e);for(let r in n)if(n[r].publicId===e)return new Jh(t,n[r]);return null}addEventSource(e){let t=this.getCurrentData();if(e instanceof Jh)return t.eventSources[e.internalEventSource.sourceId]||this.dispatch({type:`ADD_EVENT_SOURCES`,sources:[e.internalEventSource]}),e;let n=Ch(e,t);return n?(this.dispatch({type:`ADD_EVENT_SOURCES`,sources:[n]}),new Jh(t,n)):null}removeAllEventSources(){this.dispatch({type:`REMOVE_ALL_EVENT_SOURCES`})}refetchEvents(){this.dispatch({type:`FETCH_EVENT_SOURCES`,isRefetch:!0})}scrollToTime(e){let t=G(e);t&&this.trigger(`_scrollRequest`,{time:t})}};function Ng(e,t){let n={left:Math.max(e.left,t.left),right:Math.min(e.right,t.right),top:Math.max(e.top,t.top),bottom:Math.min(e.bottom,t.bottom)};return n.left<n.right&&n.top<n.bottom?n:!1}function Pg(e,t,n,r){return{dow:e.getUTCDay(),isDisabled:!!(r&&(!r.activeRange||!Vm(r.activeRange,e))),isOther:!!(r&&!Vm(r.currentRange,e)),isToday:!!(t&&Vm(t,e)),isPast:!!(n?e<n:t&&e<t.start),isFuture:!!(n?e>n:t&&e>=t.end)}}function Fg(e,t){let n=[`fc-day`,`fc-day-${Gf[e.dow]}`];return e.isDisabled?n.push(`fc-day-disabled`):(e.isToday&&(n.push(`fc-day-today`),n.push(t.getClass(`today`))),e.isPast&&n.push(`fc-day-past`),e.isFuture&&n.push(`fc-day-future`),e.isOther&&n.push(`fc-day-other`)),n}var Ig=Y({year:`numeric`,month:`long`,day:`numeric`}),Lg=Y({week:`long`});function Rg(e,t,n=`day`,r=!0){let{dateEnv:i,options:a,calendarApi:o}=e,s=i.format(t,n===`week`?Lg:Ig);if(a.navLinks){let e=i.toDate(t),c=e=>{let r=n===`day`?a.navLinkDayClick:n===`week`?a.navLinkWeekClick:null;typeof r==`function`?r.call(o,i.toDate(t),e):(typeof r==`string`&&(n=r),o.zoomTo(t,n))};return Object.assign({title:jf(a.navLinkHint,[s,e],s),"data-navlink":``},r?Sf(c):{onClick:c})}return{"aria-label":s}}var zg;function Bg(){return zg||=Vg(),zg}function Vg(){let e=document.createElement(`div`);e.style.overflow=`scroll`,e.style.position=`absolute`,e.style.top=`-9999px`,e.style.left=`-9999px`,document.body.appendChild(e);let t=Hg(e);return document.body.removeChild(e),t}function Hg(e){return{x:e.offsetHeight-e.clientHeight,y:e.offsetWidth-e.clientWidth}}function Ug(e){let t=Wg(e),n=e.getBoundingClientRect();for(let e of t){let t=Ng(n,e.getBoundingClientRect());if(t)n=t;else return null}return n}function Wg(e){let t=[];for(;e instanceof HTMLElement;){let n=window.getComputedStyle(e);if(n.position===`fixed`)break;/(auto|scroll)/.test(n.overflow+n.overflowY+n.overflowX)&&t.push(e),e=e.parentNode}return t}var Gg=class{constructor(e,t,n,r){this.els=t;let i=this.originClientRect=e.getBoundingClientRect();n&&this.buildElHorizontals(i.left),r&&this.buildElVerticals(i.top)}buildElHorizontals(e){let t=[],n=[];for(let r of this.els){let i=r.getBoundingClientRect();t.push(i.left-e),n.push(i.right-e)}this.lefts=t,this.rights=n}buildElVerticals(e){let t=[],n=[];for(let r of this.els){let i=r.getBoundingClientRect();t.push(i.top-e),n.push(i.bottom-e)}this.tops=t,this.bottoms=n}leftToIndex(e){let{lefts:t,rights:n}=this,r=t.length,i;for(i=0;i<r;i+=1)if(e>=t[i]&&e<n[i])return i}topToIndex(e){let{tops:t,bottoms:n}=this,r=t.length,i;for(i=0;i<r;i+=1)if(e>=t[i]&&e<n[i])return i}getWidth(e){return this.rights[e]-this.lefts[e]}getHeight(e){return this.bottoms[e]-this.tops[e]}similarTo(e){return Kg(this.tops||[],e.tops||[])&&Kg(this.bottoms||[],e.bottoms||[])&&Kg(this.lefts||[],e.lefts||[])&&Kg(this.rights||[],e.rights||[])}};function Kg(e,t){let n=e.length;if(n!==t.length)return!1;for(let r=0;r<n;r++)if(Math.round(e[r])!==Math.round(t[r]))return!1;return!0}var qg=class extends Z{constructor(){super(...arguments),this.uid=Tf()}prepareHits(){}queryHit(e,t,n,r){return null}isValidSegDownEl(e){return!this.props.eventDrag&&!this.props.eventResize&&!uf(e,`.fc-event-mirror`)}isValidDateDownEl(e){return!uf(e,`.fc-event:not(.fc-bg-event)`)&&!uf(e,`.fc-more-link`)&&!uf(e,`a[data-navlink]`)&&!uf(e,`.fc-popover`)}},Jg=class{constructor(e=e=>e.thickness||1){this.getEntryThickness=e,this.strictOrder=!1,this.allowReslicing=!1,this.maxCoord=-1,this.maxStackCnt=-1,this.levelCoords=[],this.entriesByLevel=[],this.stackCnts={}}addSegs(e){let t=[];for(let n of e)this.insertEntry(n,t);return t}insertEntry(e,t){let n=this.findInsertion(e);this.isInsertionValid(n,e)?this.insertEntryAt(e,n):this.handleInvalidInsertion(n,e,t)}isInsertionValid(e,t){return(this.maxCoord===-1||e.levelCoord+this.getEntryThickness(t)<=this.maxCoord)&&(this.maxStackCnt===-1||e.stackCnt<this.maxStackCnt)}handleInvalidInsertion(e,t,n){if(this.allowReslicing&&e.touchingEntry){let r=Object.assign(Object.assign({},t),{span:Zg(t.span,e.touchingEntry.span)});n.push(r),this.splitEntry(t,e.touchingEntry,n)}else n.push(t)}splitEntry(e,t,n){let r=e.span,i=t.span;r.start<i.start&&this.insertEntry({index:e.index,thickness:e.thickness,span:{start:r.start,end:i.start}},n),r.end>i.end&&this.insertEntry({index:e.index,thickness:e.thickness,span:{start:i.end,end:r.end}},n)}insertEntryAt(e,t){let{entriesByLevel:n,levelCoords:r}=this;t.lateral===-1?(Qg(r,t.level,t.levelCoord),Qg(n,t.level,[e])):Qg(n[t.level],t.lateral,e),this.stackCnts[Xg(e)]=t.stackCnt}findInsertion(e){let{levelCoords:t,entriesByLevel:n,strictOrder:r,stackCnts:i}=this,a=t.length,o=0,s=-1,c=-1,l=null,u=0;for(let d=0;d<a;d+=1){let a=t[d];if(!r&&a>=o+this.getEntryThickness(e))break;let f=n[d],p,m=$g(f,e.span.start,Yg),h=m[0]+m[1];for(;(p=f[h])&&p.span.start<e.span.end;){let e=a+this.getEntryThickness(p);e>o&&(o=e,l=p,s=d,c=h),e===o&&(u=Math.max(u,i[Xg(p)]+1)),h+=1}}let d=0;if(l)for(d=s+1;d<a&&t[d]<o;)d+=1;let f=-1;return d<a&&t[d]===o&&(f=$g(n[d],e.span.end,Yg)[0]),{touchingLevel:s,touchingLateral:c,touchingEntry:l,stackCnt:u,levelCoord:o,level:d,lateral:f}}toRects(){let{entriesByLevel:e,levelCoords:t}=this,n=e.length,r=[];for(let i=0;i<n;i+=1){let n=e[i],a=t[i];for(let e of n)r.push(Object.assign(Object.assign({},e),{thickness:this.getEntryThickness(e),levelCoord:a}))}return r}};function Yg(e){return e.span.end}function Xg(e){return e.index+`:`+e.span.start}function Zg(e,t){let n=Math.max(e.start,t.start),r=Math.min(e.end,t.end);return n<r?{start:n,end:r}:null}function Qg(e,t,n){e.splice(t,0,n)}function $g(e,t,n){let r=0,i=e.length;if(!i||t<n(e[r]))return[0,0];if(t>n(e[i-1]))return[i,0];for(;r<i;){let a=Math.floor(r+(i-r)/2),o=n(e[a]);if(t<o)i=a;else if(t>o)r=a+1;else return[a,1]}return[r,0]}function e_(e,t){return Y(!e||t>10?{weekday:`short`}:t>1?{weekday:`short`,month:`numeric`,day:`numeric`,omitCommas:!0}:{weekday:`long`})}var t_=`fc-col-header-cell`;function n_(e){return e.text}var r_=class extends Z{render(){let{dateEnv:e,options:t,theme:n,viewApi:r}=this.context,{props:i}=this,{date:a,dateProfile:o}=i,s=Pg(a,i.todayRange,null,o),c=[t_].concat(Fg(s,n)),l=e.format(a,i.dayHeaderFormat),u=!s.isDisabled&&i.colCnt>1?Rg(this.context,a):{},d=e.toDate(a);e.namedTimeZoneImpl&&(d=qf(d,36e5));let f=Object.assign(Object.assign(Object.assign({date:d,view:r},i.extraRenderProps),{text:l}),s);return U(jm,{elTag:`th`,elClasses:c,elAttrs:Object.assign({role:`columnheader`,colSpan:i.colSpan,"data-date":s.isDisabled?void 0:hp(a)},i.extraDataAttrs),renderProps:f,generatorName:`dayHeaderContent`,customGenerator:t.dayHeaderContent,defaultGenerator:n_,classNameGenerator:t.dayHeaderClassNames,didMount:t.dayHeaderDidMount,willUnmount:t.dayHeaderWillUnmount},e=>U(`div`,{className:`fc-scrollgrid-sync-inner`},!s.isDisabled&&U(e,{elTag:`a`,elAttrs:u,elClasses:[`fc-col-header-cell-cushion`,i.isSticky&&`fc-sticky`]})))}},i_=Y({weekday:`long`}),a_=class extends Z{render(){let{props:e}=this,{dateEnv:t,theme:n,viewApi:r,options:i}=this.context,a=K(new Date(2592e5),e.dow),o={dow:e.dow,isDisabled:!1,isFuture:!1,isPast:!1,isToday:!1,isOther:!1},s=t.format(a,e.dayHeaderFormat),c=Object.assign(Object.assign(Object.assign(Object.assign({date:a},o),{view:r}),e.extraRenderProps),{text:s});return U(jm,{elTag:`th`,elClasses:[t_,...Fg(o,n),...e.extraClassNames||[]],elAttrs:Object.assign({role:`columnheader`,colSpan:e.colSpan},e.extraDataAttrs),renderProps:c,generatorName:`dayHeaderContent`,customGenerator:i.dayHeaderContent,defaultGenerator:n_,classNameGenerator:i.dayHeaderClassNames,didMount:i.dayHeaderDidMount,willUnmount:i.dayHeaderWillUnmount},n=>U(`div`,{className:`fc-scrollgrid-sync-inner`},U(n,{elTag:`a`,elClasses:[`fc-col-header-cell-cushion`,e.isSticky&&`fc-sticky`],elAttrs:{"aria-label":t.format(a,i_)}})))}},o_=class extends Z{constructor(){super(...arguments),this.createDayHeaderFormatter=J(s_)}render(){let{context:e}=this,{dates:t,dateProfile:n,datesRepDistinctDays:r,renderIntro:i}=this.props,a=this.createDayHeaderFormatter(e.options.dayHeaderFormat,r,t.length);return U(Ag,{unit:`day`},(e,o)=>U(`tr`,{role:`row`},i&&i(`day`),t.map(e=>r?U(r_,{key:e.toISOString(),date:e,dateProfile:n,todayRange:o,colCnt:t.length,dayHeaderFormat:a}):U(a_,{key:e.getUTCDay(),dow:e.getUTCDay(),dayHeaderFormat:a}))))}};function s_(e,t,n){return e||e_(t,n)}var c_=class{constructor(e,t){let n=e.start,{end:r}=e,i=[],a=[],o=-1;for(;n<r;)t.isHiddenDay(n)?i.push(o+.5):(o+=1,i.push(o),a.push(n)),n=K(n,1);this.dates=a,this.indices=i,this.cnt=a.length}sliceRange(e){let t=this.getDateDayIndex(e.start),n=this.getDateDayIndex(K(e.end,-1)),r=Math.max(0,t),i=Math.min(this.cnt-1,n);return r=Math.ceil(r),i=Math.floor(i),r<=i?{firstIndex:r,lastIndex:i,isStart:t===r,isEnd:n===i}:null}getDateDayIndex(e){let{indices:t}=this,n=Math.floor(Yf(this.dates[0],e));return n<0?t[0]-1:n>=t.length?t[t.length-1]+1:t[n]}},l_=class{constructor(e,t){let{dates:n}=e,r,i,a;if(t){for(i=n[0].getUTCDay(),r=1;r<n.length&&n[r].getUTCDay()!==i;r+=1);a=Math.ceil(n.length/r)}else a=1,r=n.length;this.rowCnt=a,this.colCnt=r,this.daySeries=e,this.cells=this.buildCells(),this.headerDates=this.buildHeaderDates()}buildCells(){let e=[];for(let t=0;t<this.rowCnt;t+=1){let n=[];for(let e=0;e<this.colCnt;e+=1)n.push(this.buildCell(t,e));e.push(n)}return e}buildCell(e,t){let n=this.daySeries.dates[e*this.colCnt+t];return{key:n.toISOString(),date:n}}buildHeaderDates(){let e=[];for(let t=0;t<this.colCnt;t+=1)e.push(this.cells[0][t].date);return e}sliceRange(e){let{colCnt:t}=this,n=this.daySeries.sliceRange(e),r=[];if(n){let{firstIndex:e,lastIndex:i}=n,a=e;for(;a<=i;){let o=Math.floor(a/t),s=Math.min((o+1)*t,i+1);r.push({row:o,firstCol:a%t,lastCol:(s-1)%t,isStart:n.isStart&&a===e,isEnd:n.isEnd&&s-1===i}),a=s}}return r}},u_=class{constructor(){this.sliceBusinessHours=J(this._sliceBusinessHours),this.sliceDateSelection=J(this._sliceDateSpan),this.sliceEventStore=J(this._sliceEventStore),this.sliceEventDrag=J(this._sliceInteraction),this.sliceEventResize=J(this._sliceInteraction),this.forceDayIfListItem=!1}sliceProps(e,t,n,r,...i){let{eventUiBases:a}=e,o=this.sliceEventStore(e.eventStore,a,t,n,...i);return{dateSelectionSegs:this.sliceDateSelection(e.dateSelection,t,n,a,r,...i),businessHourSegs:this.sliceBusinessHours(e.businessHours,t,n,r,...i),fgEventSegs:o.fg,bgEventSegs:o.bg,eventDrag:this.sliceEventDrag(e.eventDrag,a,t,n,...i),eventResize:this.sliceEventResize(e.eventResize,a,t,n,...i),eventSelection:e.eventSelection}}sliceNowDate(e,t,n,r,...i){return this._sliceDateSpan({range:{start:e,end:qf(e,1)},allDay:!1},t,n,{},r,...i)}_sliceBusinessHours(e,t,n,r,...i){return e?this._sliceEventStore(Xm(e,d_(t,!!n),r),{},t,n,...i).bg:[]}_sliceEventStore(e,t,n,r,...i){if(e){let a=Qh(e,t,d_(n,!!r),r);return{bg:this.sliceEventRanges(a.bg,i),fg:this.sliceEventRanges(a.fg,i)}}return{bg:[],fg:[]}}_sliceInteraction(e,t,n,r,...i){if(!e)return null;let a=Qh(e.mutatedEvents,t,d_(n,!!r),r);return{segs:this.sliceEventRanges(a.fg,i),affectedInstances:e.affectedEvents.instances,isEvent:e.isEvent}}_sliceDateSpan(e,t,n,r,i,...a){if(!e)return[];let o=d_(t,!!n),s=zm(e.range,o);if(s){e=Object.assign(Object.assign({},e),{range:s});let t=yg(e,r,i),n=this.sliceRange(e.range,...a);for(let e of n)e.eventRange=t;return n}return[]}sliceEventRanges(e,t){let n=[];for(let r of e)n.push(...this.sliceEventRange(r,t));return n}sliceEventRange(e,t){let n=e.range;this.forceDayIfListItem&&e.ui.display===`list-item`&&(n={start:n.start,end:K(n.start,1)});let r=this.sliceRange(n,...t);for(let t of r)t.eventRange=e,t.isStart=e.isStart&&t.isStart,t.isEnd=e.isEnd&&t.isEnd;return r}};function d_(e,t){let n=e.activeRange;return t?n:{start:qf(n.start,e.slotMinTime.milliseconds),end:qf(n.end,e.slotMaxTime.milliseconds-864e5)}}var f_=/^(visible|hidden)$/,p_=class extends Z{constructor(){super(...arguments),this.handleEl=e=>{this.el=e,Tm(this.props.elRef,e)}}render(){let{props:e}=this,{liquid:t,liquidIsAbsolute:n}=e,r=t&&n,i=[`fc-scroller`];return t&&(n?i.push(`fc-scroller-liquid-absolute`):i.push(`fc-scroller-liquid`)),U(`div`,{ref:this.handleEl,className:i.join(` `),style:{overflowX:e.overflowX,overflowY:e.overflowY,left:r&&-(e.overcomeLeft||0)||``,right:r&&-(e.overcomeRight||0)||``,bottom:r&&-(e.overcomeBottom||0)||``,marginLeft:!r&&-(e.overcomeLeft||0)||``,marginRight:!r&&-(e.overcomeRight||0)||``,marginBottom:!r&&-(e.overcomeBottom||0)||``,maxHeight:e.maxHeight||``}},e.children)}needsXScrolling(){if(f_.test(this.props.overflowX))return!1;let{el:e}=this,t=this.el.getBoundingClientRect().width-this.getYScrollbarWidth(),{children:n}=e;for(let e=0;e<n.length;e+=1)if(n[e].getBoundingClientRect().width>t)return!0;return!1}needsYScrolling(){if(f_.test(this.props.overflowY))return!1;let{el:e}=this,t=this.el.getBoundingClientRect().height-this.getXScrollbarWidth(),{children:n}=e;for(let e=0;e<n.length;e+=1)if(n[e].getBoundingClientRect().height>t)return!0;return!1}getXScrollbarWidth(){return f_.test(this.props.overflowX)?0:this.el.offsetHeight-this.el.clientHeight}getYScrollbarWidth(){return f_.test(this.props.overflowY)?0:this.el.offsetWidth-this.el.clientWidth}},m_=class{constructor(e){this.masterCallback=e,this.currentMap={},this.depths={},this.callbackMap={},this.handleValue=(e,t)=>{let{depths:n,currentMap:r}=this,i=!1,a=!1;e===null?(--n[t],n[t]||(delete r[t],delete this.callbackMap[t],i=!0)):(i=t in r,r[t]=e,n[t]=(n[t]||0)+1,a=!0),this.masterCallback&&(i&&this.masterCallback(null,String(t)),a&&this.masterCallback(e,String(t)))}}createRef(e){let t=this.callbackMap[e];return t||=this.callbackMap[e]=t=>{this.handleValue(t,String(e))},t}collect(e,t,n){return cm(this.currentMap,e,t,n)}getAll(){return tm(this.currentMap)}};function h_(e){let t=ff(e,`.fc-scrollgrid-shrink`),n=0;for(let e of t)n=Math.max(n,Nf(e));return Math.ceil(n)}function g_(e,t){return e.liquid&&t.liquid}function __(e,t){return t.maxHeight!=null||g_(e,t)}function v_(e,t,n,r){let{expandRows:i}=n;return typeof t.content==`function`?t.content(n):U(`table`,{role:`presentation`,className:[t.tableClassName,e.syncRowHeights?`fc-scrollgrid-sync-table`:``].join(` `),style:{minWidth:n.tableMinWidth,width:n.clientWidth,height:i?n.clientHeight:``}},n.tableColGroupNode,U(r?`thead`:`tbody`,{role:`presentation`},typeof t.rowContent==`function`?t.rowContent(n):t.rowContent))}function y_(e,t){return Wf(e,t,nm)}function b_(e,t){let n=[];for(let r of e){let e=r.span||1;for(let i=0;i<e;i+=1)n.push(U(`col`,{style:{width:r.width===`shrink`?x_(t):r.width||``,minWidth:r.minWidth||``}}))}return U(`colgroup`,{},...n)}function x_(e){return e??4}function S_(e){for(let t of e)if(t.width===`shrink`)return!0;return!1}function C_(e,t){let n=[`fc-scrollgrid`,t.theme.getClass(`table`)];return e&&n.push(`fc-scrollgrid-liquid`),n}function w_(e,t){let n=[`fc-scrollgrid-section`,`fc-scrollgrid-section-${e.type}`,e.className];return t&&e.liquid&&e.maxHeight==null&&n.push(`fc-scrollgrid-section-liquid`),e.isSticky&&n.push(`fc-scrollgrid-section-sticky`),n}function T_(e){return U(`div`,{className:`fc-scrollgrid-sticky-shim`,style:{width:e.clientWidth,minWidth:e.tableMinWidth}})}function E_(e){let{stickyHeaderDates:t}=e;return(t==null||t===`auto`)&&(t=e.height===`auto`||e.viewHeight===`auto`),t}function D_(e){let{stickyFooterScrollbar:t}=e;return(t==null||t===`auto`)&&(t=e.height===`auto`||e.viewHeight===`auto`),t}var O_=class extends Z{constructor(){super(...arguments),this.processCols=J(e=>e,y_),this.renderMicroColGroup=J(b_),this.scrollerRefs=new m_,this.scrollerElRefs=new m_(this._handleScrollerEl.bind(this)),this.state={shrinkWidth:null,forceYScrollbars:!1,scrollerClientWidths:{},scrollerClientHeights:{}},this.handleSizing=()=>{this.safeSetState(Object.assign({shrinkWidth:this.computeShrinkWidth()},this.computeScrollerDims()))}}render(){let{props:e,state:t,context:n}=this,r=e.sections||[],i=this.processCols(e.cols),a=this.renderMicroColGroup(i,t.shrinkWidth),o=C_(e.liquid,n);e.collapsibleWidth&&o.push(`fc-scrollgrid-collapsible`);let s=r.length,c=0,l,u=[],d=[],f=[];for(;c<s&&(l=r[c]).type===`header`;)u.push(this.renderSection(l,a,!0)),c+=1;for(;c<s&&(l=r[c]).type===`body`;)d.push(this.renderSection(l,a,!1)),c+=1;for(;c<s&&(l=r[c]).type===`footer`;)f.push(this.renderSection(l,a,!0)),c+=1;let p=!wg(),m={role:`rowgroup`};return U(`table`,{role:`grid`,className:o.join(` `),style:{height:e.height}},!!(!p&&u.length)&&U(`thead`,m,...u),!!(!p&&d.length)&&U(`tbody`,m,...d),!!(!p&&f.length)&&U(`tfoot`,m,...f),p&&U(`tbody`,m,...u,...d,...f))}renderSection(e,t,n){return`outerContent`in e?U(W,{key:e.key},e.outerContent):U(`tr`,{key:e.key,role:`presentation`,className:w_(e,this.props.liquid).join(` `)},this.renderChunkTd(e,t,e.chunk,n))}renderChunkTd(e,t,n,r){if(`outerContent`in n)return n.outerContent;let{props:i}=this,{forceYScrollbars:a,scrollerClientWidths:o,scrollerClientHeights:s}=this.state,c=__(i,e),l=g_(i,e),u=i.liquid?a?`scroll`:c?`auto`:`hidden`:`visible`,d=e.key,f=v_(e,n,{tableColGroupNode:t,tableMinWidth:``,clientWidth:!i.collapsibleWidth&&o[d]!==void 0?o[d]:null,clientHeight:s[d]===void 0?null:s[d],expandRows:e.expandRows,syncRowHeights:!1,rowSyncHeights:[],reportRowHeightChange:()=>{}},r);return U(r?`th`:`td`,{ref:n.elRef,role:`presentation`},U(`div`,{className:`fc-scroller-harness${l?` fc-scroller-harness-liquid`:``}`},U(p_,{ref:this.scrollerRefs.createRef(d),elRef:this.scrollerElRefs.createRef(d),overflowY:u,overflowX:i.liquid?`hidden`:`visible`,maxHeight:e.maxHeight,liquid:l,liquidIsAbsolute:!0},f)))}_handleScrollerEl(e,t){let n=k_(this.props.sections,t);n&&Tm(n.chunk.scrollerElRef,e)}componentDidMount(){this.handleSizing(),this.context.addResizeHandler(this.handleSizing)}componentDidUpdate(){this.handleSizing()}componentWillUnmount(){this.context.removeResizeHandler(this.handleSizing)}computeShrinkWidth(){return S_(this.props.cols)?h_(this.scrollerElRefs.getAll()):0}computeScrollerDims(){let e=Bg(),{scrollerRefs:t,scrollerElRefs:n}=this,r=!1,i={},a={};for(let e in t.currentMap){let n=t.currentMap[e];if(n&&n.needsYScrolling()){r=!0;break}}for(let t of this.props.sections){let o=t.key,s=n.currentMap[o];if(s){let t=s.parentNode;i[o]=Math.floor(t.getBoundingClientRect().width-(r?e.y:0)),a[o]=Math.floor(t.getBoundingClientRect().height)}}return{forceYScrollbars:r,scrollerClientWidths:i,scrollerClientHeights:a}}};O_.addStateEquality({scrollerClientWidths:nm,scrollerClientHeights:nm});function k_(e,t){for(let n of e)if(n.key===t)return n;return null}var A_=class extends Z{constructor(){super(...arguments),this.buildPublicEvent=J((e,t,n)=>new Yh(e,t,n)),this.handleEl=e=>{this.el=e,Tm(this.props.elRef,e),e&&$h(e,this.props.seg)}}render(){let{props:e,context:t}=this,{options:n}=t,{seg:r}=e,{eventRange:i}=r,{ui:a}=i,o={event:this.buildPublicEvent(t,i.def,i.instance),view:t.viewApi,timeText:e.timeText,textColor:a.textColor,backgroundColor:a.backgroundColor,borderColor:a.borderColor,isDraggable:!e.disableDragging&&ag(r,t),isStartResizable:!e.disableResizing&&og(r,t),isEndResizable:!e.disableResizing&&sg(r),isMirror:!!(e.isDragging||e.isResizing||e.isDateSelecting),isStart:!!r.isStart,isEnd:!!r.isEnd,isPast:!!e.isPast,isFuture:!!e.isFuture,isToday:!!e.isToday,isSelected:!!e.isSelected,isDragging:!!e.isDragging,isResizing:!!e.isResizing};return U(jm,{elRef:this.handleEl,elTag:e.elTag,elAttrs:e.elAttrs,elClasses:[...ug(o),...r.eventRange.ui.classNames,...e.elClasses||[]],elStyle:e.elStyle,renderProps:o,generatorName:`eventContent`,customGenerator:n.eventContent,defaultGenerator:e.defaultGenerator,classNameGenerator:n.eventClassNames,didMount:n.eventDidMount,willUnmount:n.eventWillUnmount},e.children)}componentDidUpdate(e){this.el&&this.props.seg!==e.seg&&$h(this.el,this.props.seg)}},j_=class extends Z{render(){let{props:e,context:t}=this,{options:n}=t,{seg:r}=e,{ui:i}=r.eventRange,a=cg(r,n.eventTimeFormat||e.defaultTimeFormat,t,e.defaultDisplayEventTime,e.defaultDisplayEventEnd);return U(A_,Object.assign({},e,{elTag:`a`,elStyle:{borderColor:i.borderColor,backgroundColor:i.backgroundColor},elAttrs:fg(r,t),defaultGenerator:M_,timeText:a}),(e,t)=>U(W,null,U(e,{elTag:`div`,elClasses:[`fc-event-main`],elStyle:{color:t.textColor}}),!!t.isStartResizable&&U(`div`,{className:`fc-event-resizer fc-event-resizer-start`}),!!t.isEndResizable&&U(`div`,{className:`fc-event-resizer fc-event-resizer-end`})))}};j_.addPropsEquality({seg:nm});function M_(e){return U(`div`,{className:`fc-event-main-frame`},e.timeText&&U(`div`,{className:`fc-event-time`},e.timeText),U(`div`,{className:`fc-event-title-container`},U(`div`,{className:`fc-event-title fc-sticky`},e.event.title||U(W,null,`\xA0`))))}var N_=Y({day:`numeric`}),P_=class extends Z{constructor(){super(...arguments),this.refineRenderProps=vp(I_)}render(){let{props:e,context:t}=this,{options:n}=t,r=this.refineRenderProps({date:e.date,dateProfile:e.dateProfile,todayRange:e.todayRange,isMonthStart:e.isMonthStart||!1,showDayNumber:e.showDayNumber,extraRenderProps:e.extraRenderProps,viewApi:t.viewApi,dateEnv:t.dateEnv,monthStartFormat:n.monthStartFormat});return U(jm,{elRef:e.elRef,elTag:e.elTag,elAttrs:Object.assign(Object.assign({},e.elAttrs),r.isDisabled?{}:{"data-date":hp(e.date)}),elClasses:[...Fg(r,t.theme),...e.elClasses||[]],elStyle:e.elStyle,renderProps:r,generatorName:`dayCellContent`,customGenerator:n.dayCellContent,defaultGenerator:e.defaultGenerator,classNameGenerator:r.isDisabled?void 0:n.dayCellClassNames,didMount:n.dayCellDidMount,willUnmount:n.dayCellWillUnmount},e.children)}};function F_(e){return!!(e.dayCellContent||Dm(`dayCellContent`,e))}function I_(e){let{date:t,dateEnv:n,dateProfile:r,isMonthStart:i}=e,a=Pg(t,e.todayRange,null,r),o=e.showDayNumber?n.format(t,i?e.monthStartFormat:N_):``;return Object.assign(Object.assign(Object.assign({date:n.toDate(t),view:e.viewApi},a),{isMonthStart:i,dayNumberText:o}),e.extraRenderProps)}var L_=class extends Z{render(){let{props:e}=this,{seg:t}=e;return U(A_,{elTag:`div`,elClasses:[`fc-bg-event`],elStyle:{backgroundColor:t.eventRange.ui.backgroundColor},defaultGenerator:R_,seg:t,timeText:``,isDragging:!1,isResizing:!1,isDateSelecting:!1,isSelected:!1,isPast:e.isPast,isFuture:e.isFuture,isToday:e.isToday,disableDragging:!0,disableResizing:!0})}};function R_(e){let{title:t}=e.event;return t&&U(`div`,{className:`fc-event-title`},e.event.title)}function z_(e){return U(`div`,{className:`fc-${e}`})}var B_=e=>U(bm.Consumer,null,t=>{let{dateEnv:n,options:r}=t,{date:i}=e,a=r.weekNumberFormat||e.defaultFormat,o={num:n.computeWeekNumber(i),text:n.format(i,a),date:i};return U(jm,{elRef:e.elRef,elTag:e.elTag,elAttrs:e.elAttrs,elClasses:e.elClasses,elStyle:e.elStyle,renderProps:o,generatorName:`weekNumberContent`,customGenerator:r.weekNumberContent,defaultGenerator:V_,classNameGenerator:r.weekNumberClassNames,didMount:r.weekNumberDidMount,willUnmount:r.weekNumberWillUnmount},e.children)});function V_(e){return e.text}var H_=10,U_=class extends Z{constructor(){super(...arguments),this.state={titleId:vf()},this.handleRootEl=e=>{this.rootEl=e,this.props.elRef&&Tm(this.props.elRef,e)},this.handleDocumentMouseDown=e=>{let t=gf(e);this.rootEl.contains(t)||this.handleCloseClick()},this.handleDocumentKeyDown=e=>{e.key===`Escape`&&this.handleCloseClick()},this.handleCloseClick=()=>{let{onClose:e}=this.props;e&&e()}}render(){let{theme:e,options:t}=this.context,{props:n,state:r}=this,i=[`fc-popover`,e.getClass(`popover`)].concat(n.extraClassNames||[]);return zd(U(`div`,Object.assign({},n.extraAttrs,{id:n.id,className:i.join(` `),"aria-labelledby":r.titleId,ref:this.handleRootEl}),U(`div`,{className:`fc-popover-header `+e.getClass(`popoverHeader`)},U(`span`,{className:`fc-popover-title`,id:r.titleId},n.title),U(`span`,{className:`fc-popover-close `+e.getIconClass(`close`),title:t.closeHint,onClick:this.handleCloseClick})),U(`div`,{className:`fc-popover-body `+e.getClass(`popoverContent`)},n.children)),n.parentEl)}componentDidMount(){document.addEventListener(`mousedown`,this.handleDocumentMouseDown),document.addEventListener(`keydown`,this.handleDocumentKeyDown),this.updateSize()}componentWillUnmount(){document.removeEventListener(`mousedown`,this.handleDocumentMouseDown),document.removeEventListener(`keydown`,this.handleDocumentKeyDown)}updateSize(){let{isRtl:e}=this.context,{alignmentEl:t,alignGridTop:n}=this.props,{rootEl:r}=this,i=Ug(t);if(i){let a=r.getBoundingClientRect(),o=n?uf(t,`.fc-scrollgrid`).getBoundingClientRect().top:i.top,s=e?i.right-a.width:i.left;o=Math.max(o,H_),s=Math.min(s,document.documentElement.clientWidth-H_-a.width),s=Math.max(s,H_);let c=r.offsetParent.getBoundingClientRect();mf(r,{top:o-c.top,left:s-c.left})}}},W_=class extends qg{constructor(){super(...arguments),this.handleRootEl=e=>{this.rootEl=e,e?this.context.registerInteractiveComponent(this,{el:e,useEventCenter:!1}):this.context.unregisterInteractiveComponent(this)}}render(){let{options:e,dateEnv:t}=this.context,{props:n}=this,{startDate:r,todayRange:i,dateProfile:a}=n,o=t.format(r,e.dayPopoverFormat);return U(P_,{elRef:this.handleRootEl,date:r,dateProfile:a,todayRange:i},(t,r,i)=>U(U_,{elRef:i.ref,id:n.id,title:o,extraClassNames:[`fc-more-popover`].concat(i.className||[]),extraAttrs:i,parentEl:n.parentEl,alignmentEl:n.alignmentEl,alignGridTop:n.alignGridTop,onClose:n.onClose},F_(e)&&U(t,{elTag:`div`,elClasses:[`fc-more-popover-misc`]}),n.children))}queryHit(e,t,n,r){let{rootEl:i,props:a}=this;return e>=0&&e<n&&t>=0&&t<r?{dateProfile:a.dateProfile,dateSpan:Object.assign({allDay:!a.forceTimed,range:{start:a.startDate,end:a.endDate}},a.extraDateSpan),dayEl:i,rect:{left:0,top:0,right:n,bottom:r},layer:1}:null}},G_=class extends Z{constructor(){super(...arguments),this.state={isPopoverOpen:!1,popoverId:vf()},this.handleLinkEl=e=>{this.linkEl=e,this.props.elRef&&Tm(this.props.elRef,e)},this.handleClick=e=>{let{props:t,context:n}=this,{moreLinkClick:r}=n.options,i=q_(t).start;function a(e){let{def:t,instance:r,range:i}=e.eventRange;return{event:new Yh(n,t,r),start:n.dateEnv.toDate(i.start),end:n.dateEnv.toDate(i.end),isStart:e.isStart,isEnd:e.isEnd}}typeof r==`function`&&(r=r({date:i,allDay:!!t.allDayDate,allSegs:t.allSegs.map(a),hiddenSegs:t.hiddenSegs.map(a),jsEvent:e,view:n.viewApi})),!r||r===`popover`?this.setState({isPopoverOpen:!0}):typeof r==`string`&&n.calendarApi.zoomTo(i,r)},this.handlePopoverClose=()=>{this.setState({isPopoverOpen:!1})}}render(){let{props:e,state:t}=this;return U(bm.Consumer,null,n=>{let{viewApi:r,options:i,calendarApi:a}=n,{moreLinkText:o}=i,{moreCnt:s}=e,c=q_(e),l=typeof o==`function`?o.call(a,s):`+${s} ${o}`,u=jf(i.moreLinkHint,[s],l),d={num:s,shortText:`+${s}`,text:l,view:r};return U(W,null,!!e.moreCnt&&U(jm,{elTag:e.elTag||`a`,elRef:this.handleLinkEl,elClasses:[...e.elClasses||[],`fc-more-link`],elStyle:e.elStyle,elAttrs:Object.assign(Object.assign(Object.assign({},e.elAttrs),Sf(this.handleClick)),{title:u,"aria-expanded":t.isPopoverOpen,"aria-controls":t.isPopoverOpen?t.popoverId:``}),renderProps:d,generatorName:`moreLinkContent`,customGenerator:i.moreLinkContent,defaultGenerator:e.defaultGenerator||K_,classNameGenerator:i.moreLinkClassNames,didMount:i.moreLinkDidMount,willUnmount:i.moreLinkWillUnmount},e.children),t.isPopoverOpen&&U(W_,{id:t.popoverId,startDate:c.start,endDate:c.end,dateProfile:e.dateProfile,todayRange:e.todayRange,extraDateSpan:e.extraDateSpan,parentEl:this.parentEl,alignmentEl:e.alignmentElRef?e.alignmentElRef.current:this.linkEl,alignGridTop:e.alignGridTop,forceTimed:e.forceTimed,onClose:this.handlePopoverClose},e.popoverContent()))})}componentDidMount(){this.updateParentEl()}componentDidUpdate(){this.updateParentEl()}updateParentEl(){this.linkEl&&(this.parentEl=uf(this.linkEl,`.fc-view-harness`))}};function K_(e){return e.text}function q_(e){if(e.allDayDate)return{start:e.allDayDate,end:K(e.allDayDate,1)};let{hiddenSegs:t}=e;return{start:J_(t),end:X_(t)}}function J_(e){return e.reduce(Y_).eventRange.range.start}function Y_(e,t){return e.eventRange.range.start<t.eventRange.range.start?e:t}function X_(e){return e.reduce(Z_).eventRange.range.end}function Z_(e,t){return e.eventRange.range.end>t.eventRange.range.end?e:t}var Q_=class{constructor(){this.handlers=[]}set(e){this.currentValue=e;for(let t of this.handlers)t(e)}subscribe(e){this.handlers.push(e),this.currentValue!==void 0&&e(this.currentValue)}},$_=class extends Q_{constructor(){super(...arguments),this.map=new Map}handle(e){let{map:t}=this,n=!1;e.isActive?(t.set(e.id,e),n=!0):t.has(e.id)&&(t.delete(e.id),n=!0),n&&this.set(t)}},ev=[],tv={code:`en`,week:{dow:0,doy:4},direction:`ltr`,buttonText:{prev:`prev`,next:`next`,prevYear:`prev year`,nextYear:`next year`,year:`year`,today:`today`,month:`month`,week:`week`,day:`day`,list:`list`},weekText:`W`,weekTextLong:`Week`,closeHint:`Close`,timeHint:`Time`,eventHint:`Event`,allDayText:`all-day`,moreLinkText:`more`,noEventsText:`No events to display`},nv=Object.assign(Object.assign({},tv),{buttonHints:{prev:`Previous $0`,next:`Next $0`,today(e,t){return t===`day`?`Today`:`This ${e}`}},viewHint:`$0 view`,navLinkHint:`Go to $0`,moreLinkHint(e){return`Show ${e} more event${e===1?``:`s`}`}});function rv(e){let t=e.length>0?e[0].code:`en`,n=ev.concat(e),r={en:nv};for(let e of n)r[e.code]=e;return{map:r,defaultCode:t}}function iv(e,t){return typeof e==`object`&&!Array.isArray(e)?sv(e.code,[e.code],e):av(e,t)}function av(e,t){let n=[].concat(e||[]);return sv(e,n,ov(n,t)||nv)}function ov(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].toLocaleLowerCase().split(`-`);for(let e=r.length;e>0;--e){let n=r.slice(0,e).join(`-`);if(t[n])return t[n]}}return null}function sv(e,t,n){let r=Zp([tv,n],[`buttonText`]);delete r.code;let{week:i}=r;return delete r.week,{codeArg:e,codes:t,week:i,simpleNumberFormat:new Intl.NumberFormat(e),options:r}}function cv(e){return{id:Tf(),name:e.name,premiumReleaseDate:e.premiumReleaseDate?new Date(e.premiumReleaseDate):void 0,deps:e.deps||[],reducers:e.reducers||[],isLoadingFuncs:e.isLoadingFuncs||[],contextInit:[].concat(e.contextInit||[]),eventRefiners:e.eventRefiners||{},eventDefMemberAdders:e.eventDefMemberAdders||[],eventSourceRefiners:e.eventSourceRefiners||{},isDraggableTransformers:e.isDraggableTransformers||[],eventDragMutationMassagers:e.eventDragMutationMassagers||[],eventDefMutationAppliers:e.eventDefMutationAppliers||[],dateSelectionTransformers:e.dateSelectionTransformers||[],datePointTransforms:e.datePointTransforms||[],dateSpanTransforms:e.dateSpanTransforms||[],views:e.views||{},viewPropsTransformers:e.viewPropsTransformers||[],isPropsValid:e.isPropsValid||null,externalDefTransforms:e.externalDefTransforms||[],viewContainerAppends:e.viewContainerAppends||[],eventDropTransformers:e.eventDropTransformers||[],componentInteractions:e.componentInteractions||[],calendarInteractions:e.calendarInteractions||[],themeClasses:e.themeClasses||{},eventSourceDefs:e.eventSourceDefs||[],cmdFormatter:e.cmdFormatter,recurringTypes:e.recurringTypes||[],namedTimeZonedImpl:e.namedTimeZonedImpl,initialView:e.initialView||``,elementDraggingImpl:e.elementDraggingImpl,optionChangeHandlers:e.optionChangeHandlers||{},scrollGridImpl:e.scrollGridImpl||null,listenerRefiners:e.listenerRefiners||{},optionRefiners:e.optionRefiners||{},propSetHandlers:e.propSetHandlers||{}}}function lv(e,t){let n={},r={premiumReleaseDate:void 0,reducers:[],isLoadingFuncs:[],contextInit:[],eventRefiners:{},eventDefMemberAdders:[],eventSourceRefiners:{},isDraggableTransformers:[],eventDragMutationMassagers:[],eventDefMutationAppliers:[],dateSelectionTransformers:[],datePointTransforms:[],dateSpanTransforms:[],views:{},viewPropsTransformers:[],isPropsValid:null,externalDefTransforms:[],viewContainerAppends:[],eventDropTransformers:[],componentInteractions:[],calendarInteractions:[],themeClasses:{},eventSourceDefs:[],cmdFormatter:null,recurringTypes:[],namedTimeZonedImpl:null,initialView:``,elementDraggingImpl:null,optionChangeHandlers:{},scrollGridImpl:null,listenerRefiners:{},optionRefiners:{},propSetHandlers:{}};function i(e){for(let t of e){let e=t.name,a=n[e];a===void 0?(n[e]=t.id,i(t.deps),r=dv(r,t)):a!==t.id&&console.warn(`Duplicate plugin '${e}'`)}}return e&&i(e),i(t),r}function uv(){let e=[],t=[],n;return(r,i)=>((!n||!Wf(r,e)||!Wf(i,t))&&(n=lv(r,i)),e=r,t=i,n)}function dv(e,t){return{premiumReleaseDate:fv(e.premiumReleaseDate,t.premiumReleaseDate),reducers:e.reducers.concat(t.reducers),isLoadingFuncs:e.isLoadingFuncs.concat(t.isLoadingFuncs),contextInit:e.contextInit.concat(t.contextInit),eventRefiners:Object.assign(Object.assign({},e.eventRefiners),t.eventRefiners),eventDefMemberAdders:e.eventDefMemberAdders.concat(t.eventDefMemberAdders),eventSourceRefiners:Object.assign(Object.assign({},e.eventSourceRefiners),t.eventSourceRefiners),isDraggableTransformers:e.isDraggableTransformers.concat(t.isDraggableTransformers),eventDragMutationMassagers:e.eventDragMutationMassagers.concat(t.eventDragMutationMassagers),eventDefMutationAppliers:e.eventDefMutationAppliers.concat(t.eventDefMutationAppliers),dateSelectionTransformers:e.dateSelectionTransformers.concat(t.dateSelectionTransformers),datePointTransforms:e.datePointTransforms.concat(t.datePointTransforms),dateSpanTransforms:e.dateSpanTransforms.concat(t.dateSpanTransforms),views:Object.assign(Object.assign({},e.views),t.views),viewPropsTransformers:e.viewPropsTransformers.concat(t.viewPropsTransformers),isPropsValid:t.isPropsValid||e.isPropsValid,externalDefTransforms:e.externalDefTransforms.concat(t.externalDefTransforms),viewContainerAppends:e.viewContainerAppends.concat(t.viewContainerAppends),eventDropTransformers:e.eventDropTransformers.concat(t.eventDropTransformers),calendarInteractions:e.calendarInteractions.concat(t.calendarInteractions),componentInteractions:e.componentInteractions.concat(t.componentInteractions),themeClasses:Object.assign(Object.assign({},e.themeClasses),t.themeClasses),eventSourceDefs:e.eventSourceDefs.concat(t.eventSourceDefs),cmdFormatter:t.cmdFormatter||e.cmdFormatter,recurringTypes:e.recurringTypes.concat(t.recurringTypes),namedTimeZonedImpl:t.namedTimeZonedImpl||e.namedTimeZonedImpl,initialView:e.initialView||t.initialView,elementDraggingImpl:e.elementDraggingImpl||t.elementDraggingImpl,optionChangeHandlers:Object.assign(Object.assign({},e.optionChangeHandlers),t.optionChangeHandlers),scrollGridImpl:t.scrollGridImpl||e.scrollGridImpl,listenerRefiners:Object.assign(Object.assign({},e.listenerRefiners),t.listenerRefiners),optionRefiners:Object.assign(Object.assign({},e.optionRefiners),t.optionRefiners),propSetHandlers:Object.assign(Object.assign({},e.propSetHandlers),t.propSetHandlers)}}function fv(e,t){return e===void 0?t:t===void 0?e:new Date(Math.max(e.valueOf(),t.valueOf()))}var pv=class extends hm{};pv.prototype.classes={root:`fc-theme-standard`,tableCellShaded:`fc-cell-shaded`,buttonGroup:`fc-button-group`,button:`fc-button fc-button-primary`,buttonActive:`fc-button-active`},pv.prototype.baseIconClass=`fc-icon`,pv.prototype.iconClasses={close:`fc-icon-x`,prev:`fc-icon-chevron-left`,next:`fc-icon-chevron-right`,prevYear:`fc-icon-chevrons-left`,nextYear:`fc-icon-chevrons-right`},pv.prototype.rtlIconClasses={prev:`fc-icon-chevron-right`,next:`fc-icon-chevron-left`,prevYear:`fc-icon-chevrons-right`,nextYear:`fc-icon-chevrons-left`},pv.prototype.iconOverrideOption=`buttonIcons`,pv.prototype.iconOverrideCustomButtonOption=`icon`,pv.prototype.iconOverridePrefix=`fc-icon-`;function mv(e,t){let n={},r;for(r in e)hv(r,n,e,t);for(r in t)hv(r,n,e,t);return n}function hv(e,t,n,r){if(t[e])return t[e];let i=gv(e,t,n,r);return i&&(t[e]=i),i}function gv(e,t,n,r){let i=n[e],a=r[e],o=e=>i&&i[e]!==null?i[e]:a&&a[e]!==null?a[e]:null,s=o(`component`),c=o(`superType`),l=null;if(c){if(c===e)throw Error(`Can't have a custom view type that references itself`);l=hv(c,t,n,r)}return!s&&l&&(s=l.component),s?{type:e,component:s,defaults:Object.assign(Object.assign({},l?l.defaults:{}),i?i.rawOptions:{}),overrides:Object.assign(Object.assign({},l?l.overrides:{}),a?a.rawOptions:{})}:null}function _v(e){return $p(e,vv)}function vv(e){let t=typeof e==`function`?{component:e}:e,{component:n}=t;return t.content?n=yv(t):n&&!(n.prototype instanceof Z)&&(n=yv(Object.assign(Object.assign({},t),{content:n}))),{superType:t.type,component:n,rawOptions:t}}function yv(e){return t=>U(bm.Consumer,null,n=>U(jm,{elTag:`div`,elClasses:Fm(n.viewSpec),renderProps:Object.assign(Object.assign({},t),{nextDayThreshold:n.options.nextDayThreshold}),generatorName:void 0,customGenerator:e.content,classNameGenerator:e.classNames,didMount:e.didMount,willUnmount:e.willUnmount}))}function bv(e,t,n,r){let i=_v(e),a=_v(t.views);return $p(mv(i,a),e=>xv(e,a,t,n,r))}function xv(e,t,n,r,i){let a=e.overrides.duration||e.defaults.duration||r.duration||n.duration,o=null,s=``,c=``,l={};if(a&&(o=Cv(a),o)){let e=Uf(o);s=e.unit,e.value===1&&(c=s,l=t[s]?t[s].rawOptions:{})}let u=t=>{let n=t.buttonText||{},r=e.defaults.buttonTextKey;return r!=null&&n[r]!=null?n[r]:n[e.type]==null?n[c]==null?null:n[c]:n[e.type]},d=t=>{let n=t.buttonHints||{},r=e.defaults.buttonTextKey;return r!=null&&n[r]!=null?n[r]:n[e.type]==null?n[c]==null?null:n[c]:n[e.type]};return{type:e.type,component:e.component,duration:o,durationUnit:s,singleUnit:c,optionDefaults:e.defaults,optionOverrides:Object.assign(Object.assign({},l),e.overrides),buttonTextOverride:u(r)||u(n)||e.overrides.buttonText,buttonTextDefault:u(i)||e.defaults.buttonText||u(Vp)||e.type,buttonTitleOverride:d(r)||d(n)||e.overrides.buttonHint,buttonTitleDefault:d(i)||e.defaults.buttonHint||d(Vp)}}var Sv={};function Cv(e){let t=JSON.stringify(e),n=Sv[t];return n===void 0&&(n=G(e),Sv[t]=n),n}function wv(e,t){switch(t.type){case`CHANGE_VIEW_TYPE`:e=t.viewType}return e}function Tv(e,t){switch(t.type){case`CHANGE_DATE`:return t.dateMarker;default:return e}}function Ev(e,t,n){let r=e.initialDate;return r==null?n.getDateMarker():t.createMarker(r)}function Dv(e,t){switch(t.type){case`SET_OPTION`:return Object.assign(Object.assign({},e),{[t.optionName]:t.rawOptionValue});default:return e}}function Ov(e,t,n,r){let i;switch(t.type){case`CHANGE_VIEW_TYPE`:return r.build(t.dateMarker||n);case`CHANGE_DATE`:return r.build(t.dateMarker);case`PREV`:if(i=r.buildPrev(e,n),i.isValid)return i;break;case`NEXT`:if(i=r.buildNext(e,n),i.isValid)return i;break}return e}function kv(e,t,n){let r=t?t.activeRange:null;return Nv({},Vv(e,n),r,n)}function Av(e,t,n,r){let i=n?n.activeRange:null;switch(t.type){case`ADD_EVENT_SOURCES`:return Nv(e,t.sources,i,r);case`REMOVE_EVENT_SOURCE`:return Pv(e,t.sourceId);case`PREV`:case`NEXT`:case`CHANGE_DATE`:case`CHANGE_VIEW_TYPE`:return n?Fv(e,i,r):e;case`FETCH_EVENT_SOURCES`:return Lv(e,t.sourceIds?em(t.sourceIds):Bv(e,r),i,t.isRefetch||!1,r);case`RECEIVE_EVENTS`:case`RECEIVE_EVENT_ERROR`:return zv(e,t.sourceId,t.fetchId,t.fetchRange);case`REMOVE_ALL_EVENT_SOURCES`:return{};default:return e}}function jv(e,t,n){let r=t?t.activeRange:null;return Lv(e,Bv(e,n),r,!0,n)}function Mv(e){for(let t in e)if(e[t].isFetching)return!0;return!1}function Nv(e,t,n,r){let i={};for(let e of t)i[e.sourceId]=e;return n&&(i=Fv(i,n,r)),Object.assign(Object.assign({},e),i)}function Pv(e,t){return Qp(e,e=>e.sourceId!==t)}function Fv(e,t,n){return Lv(e,Qp(e,e=>Iv(e,t,n)),t,!1,n)}function Iv(e,t,n){return Hv(e,n)?!n.options.lazyFetching||!e.fetchRange||e.isFetching||t.start<e.fetchRange.start||t.end>e.fetchRange.end:!e.latestFetchId}function Lv(e,t,n,r,i){let a={};for(let o in e){let s=e[o];t[o]?a[o]=Rv(s,n,r,i):a[o]=s}return a}function Rv(e,t,n,r){let{options:i,calendarApi:a}=r,o=r.pluginHooks.eventSourceDefs[e.sourceDefId],s=Tf();return o.fetch({eventSource:e,range:t,isRefetch:n,context:r},n=>{let{rawEvents:o}=n;i.eventSourceSuccess&&(o=i.eventSourceSuccess.call(a,o,n.response)||o),e.success&&(o=e.success.call(a,o,n.response)||o),r.dispatch({type:`RECEIVE_EVENTS`,sourceId:e.sourceId,fetchId:s,fetchRange:t,rawEvents:o})},n=>{let o=!1;i.eventSourceFailure&&(i.eventSourceFailure.call(a,n),o=!0),e.failure&&(e.failure(n),o=!0),o||console.warn(n.message,n),r.dispatch({type:`RECEIVE_EVENT_ERROR`,sourceId:e.sourceId,fetchId:s,fetchRange:t,error:n})}),Object.assign(Object.assign({},e),{isFetching:!0,latestFetchId:s})}function zv(e,t,n,r){let i=e[t];return i&&n===i.latestFetchId?Object.assign(Object.assign({},e),{[t]:Object.assign(Object.assign({},i),{isFetching:!1,fetchRange:r})}):e}function Bv(e,t){return Qp(e,e=>Hv(e,t))}function Vv(e,t){let n=wh(t),r=[].concat(e.eventSources||[]),i=[];e.initialEvents&&r.unshift(e.initialEvents),e.events&&r.unshift(e.events);for(let e of r){let r=Ch(e,t,n);r&&i.push(r)}return i}function Hv(e,t){return!t.pluginHooks.eventSourceDefs[e.sourceDefId].ignoreRange}function Uv(e,t){switch(t.type){case`UNSELECT_DATES`:return null;case`SELECT_DATES`:return t.selection;default:return e}}function Wv(e,t){switch(t.type){case`UNSELECT_EVENT`:return``;case`SELECT_EVENT`:return t.eventInstanceId;default:return e}}function Gv(e,t){let n;switch(t.type){case`UNSET_EVENT_DRAG`:return null;case`SET_EVENT_DRAG`:return n=t.state,{affectedEvents:n.affectedEvents,mutatedEvents:n.mutatedEvents,isEvent:n.isEvent};default:return e}}function Kv(e,t){let n;switch(t.type){case`UNSET_EVENT_RESIZE`:return null;case`SET_EVENT_RESIZE`:return n=t.state,{affectedEvents:n.affectedEvents,mutatedEvents:n.mutatedEvents,isEvent:n.isEvent};default:return e}}function qv(e,t,n,r,i){return{header:e.headerToolbar?Jv(e.headerToolbar,e,t,n,r,i):null,footer:e.footerToolbar?Jv(e.footerToolbar,e,t,n,r,i):null}}function Jv(e,t,n,r,i,a){let o={},s=[],c=!1;for(let l in e){let u=e[l],d=Yv(u,t,n,r,i,a);o[l]=d.widgets,s.push(...d.viewsWithButtons),c||=d.hasTitle}return{sectionWidgets:o,viewsWithButtons:s,hasTitle:c}}function Yv(e,t,n,r,i,a){let o=t.direction===`rtl`,s=t.customButtons||{},c=n.buttonText||{},l=t.buttonText||{},u=n.buttonHints||{},d=t.buttonHints||{},f=e?e.split(` `):[],p=[],m=!1;return{widgets:f.map(e=>e.split(`,`).map(e=>{if(e===`title`)return m=!0,{buttonName:e};let n,f,h,g,_,v;if(n=s[e])h=e=>{n.click&&n.click.call(e.target,e,e.target)},(g=r.getCustomButtonIconClass(n))||(g=r.getIconClass(e,o))||(_=n.text),v=n.hint||n.text;else if(f=i[e]){p.push(e),h=()=>{a.changeView(e)},(_=f.buttonTextOverride)||(g=r.getIconClass(e,o))||(_=f.buttonTextDefault);let n=f.buttonTextOverride||f.buttonTextDefault;v=jf(f.buttonTitleOverride||f.buttonTitleDefault||t.viewHint,[n,e],n)}else if(a[e])if(h=()=>{a[e]()},(_=c[e])||(g=r.getIconClass(e,o))||(_=l[e]),e===`prevYear`||e===`nextYear`){let t=e===`prevYear`?`prev`:`next`;v=jf(u[t]||d[t],[l.year||`year`,`year`],l[e])}else v=t=>jf(u[e]||d[e],[l[t]||t,t],l[e]);return{buttonName:e,buttonClick:h,buttonIcon:g,buttonText:_,buttonHint:v}})),viewsWithButtons:p,hasTitle:m}}var Xv=class{constructor(e,t,n){this.type=e,this.getCurrentData=t,this.dateEnv=n}get calendar(){return this.getCurrentData().calendarApi}get title(){return this.getCurrentData().viewTitle}get activeStart(){return this.dateEnv.toDate(this.getCurrentData().dateProfile.activeRange.start)}get activeEnd(){return this.dateEnv.toDate(this.getCurrentData().dateProfile.activeRange.end)}get currentStart(){return this.dateEnv.toDate(this.getCurrentData().dateProfile.currentRange.start)}get currentEnd(){return this.dateEnv.toDate(this.getCurrentData().dateProfile.currentRange.end)}getOption(e){return this.getCurrentData().options[e]}},Zv=cv({name:`array-event-source`,eventSourceDefs:[{ignoreRange:!0,parseMeta(e){return Array.isArray(e.events)?e.events:null},fetch(e,t){t({rawEvents:e.eventSource.meta})}}]}),Qv=cv({name:`func-event-source`,eventSourceDefs:[{parseMeta(e){return typeof e.events==`function`?e.events:null},fetch(e,t,n){let{dateEnv:r}=e.context,i=e.eventSource.meta;bg(i.bind(null,_g(e.range,r)),e=>t({rawEvents:e}),n)}}]}),$v=cv({name:`json-event-source`,eventSourceRefiners:{method:String,extraParams:X,startParam:String,endParam:String,timeZoneParam:String},eventSourceDefs:[{parseMeta(e){return e.url&&(e.format===`json`||!e.format)?{url:e.url,format:`json`,method:(e.method||`GET`).toUpperCase(),extraParams:e.extraParams,startParam:e.startParam,endParam:e.endParam,timeZoneParam:e.timeZoneParam}:null},fetch(e,t,n){let{meta:r}=e.eventSource,i=ey(r,e.range,e.context);Sg(r.method,r.url,i).then(([e,n])=>{t({rawEvents:e,response:n})},n)}}]});function ey(e,t,n){let{dateEnv:r,options:i}=n,a,o,s,c,l={};return a=e.startParam,a??=i.startParam,o=e.endParam,o??=i.endParam,s=e.timeZoneParam,s??=i.timeZoneParam,c=typeof e.extraParams==`function`?e.extraParams():e.extraParams||{},Object.assign(l,c),l[a]=r.formatIso(t.start),l[o]=r.formatIso(t.end),r.timeZone!==`local`&&(l[s]=r.timeZone),l}var ty=cv({name:`simple-recurring-event`,recurringTypes:[{parse(e,t){if(e.daysOfWeek||e.startTime||e.endTime||e.startRecur||e.endRecur){let n={daysOfWeek:e.daysOfWeek||null,startTime:e.startTime||null,endTime:e.endTime||null,startRecur:e.startRecur?t.createMarker(e.startRecur):null,endRecur:e.endRecur?t.createMarker(e.endRecur):null,dateEnv:t},r;return e.duration&&(r=e.duration),!r&&e.startTime&&e.endTime&&(r=Rf(e.endTime,e.startTime)),{allDayGuess:!e.startTime&&!e.endTime,duration:r,typeData:n}}return null},expand(e,t,n){let r=zm(t,{start:e.startRecur,end:e.endRecur});return r?ny(e.daysOfWeek,e.startTime,e.dateEnv,n,r):[]}}],eventRefiners:{daysOfWeek:X,startTime:G,endTime:G,duration:G,startRecur:X,endRecur:X}});function ny(e,t,n,r,i){let a=e?em(e):null,o=q(i.start),s=i.end,c=[];for(t&&(t.milliseconds<0?s=K(s,1):t.milliseconds>=1e3*60*60*24&&(o=K(o,-1)));o<s;){let e;(!a||a[o.getUTCDay()])&&(e=t?r.add(o,t):o,c.push(r.createMarker(n.toDate(e)))),o=K(o,1)}return c}var ry=cv({name:`change-handler`,optionChangeHandlers:{events(e,t){iy([e],t)},eventSources:iy}});function iy(e,t){let n=tm(t.getCurrentData().eventSources);if(n.length===1&&e.length===1&&Array.isArray(n[0]._raw)&&Array.isArray(e[0])){t.dispatch({type:`RESET_RAW_EVENTS`,sourceId:n[0].sourceId,rawEvents:e[0]});return}let r=[];for(let t of e){let e=!1;for(let r=0;r<n.length;r+=1)if(n[r]._raw===t){n.splice(r,1),e=!0;break}e||r.push(t)}for(let e of n)t.dispatch({type:`REMOVE_EVENT_SOURCE`,sourceId:e.sourceId});for(let e of r)t.calendarApi.addEventSource(e)}function ay(e,t){t.emitter.trigger(`datesSet`,Object.assign(Object.assign({},_g(e.activeRange,t.dateEnv)),{view:t.viewApi}))}function oy(e,t){let{emitter:n}=t;n.hasHandlers(`eventsSet`)&&n.trigger(`eventsSet`,Zh(e,t))}var sy=[Zv,Qv,$v,ty,ry,cv({name:`misc`,isLoadingFuncs:[e=>Mv(e.eventSources)],propSetHandlers:{dateProfile:ay,eventStore:oy}})],cy=class{constructor(e,t){this.runTaskOption=e,this.drainedOption=t,this.queue=[],this.delayedRunner=new cf(this.drain.bind(this))}request(e,t){this.queue.push(e),this.delayedRunner.request(t)}pause(e){this.delayedRunner.pause(e)}resume(e,t){this.delayedRunner.resume(e,t)}drain(){let{queue:e}=this;for(;e.length;){let t=[],n;for(;n=e.shift();)this.runTask(n),t.push(n);this.drained(t)}}runTask(e){this.runTaskOption&&this.runTaskOption(e)}drained(e){this.drainedOption&&this.drainedOption(e)}};function ly(e,t,n){let r;return r=/^(year|month)$/.test(e.currentRangeUnit)?e.currentRange:e.activeRange,n.formatRange(r.start,r.end,Y(t.titleFormat||uy(e)),{isEndExclusive:e.isRangeAllDay,defaultSeparator:t.titleRangeSeparator})}function uy(e){let{currentRangeUnit:t}=e;if(t===`year`)return{year:`numeric`};if(t===`month`)return{year:`numeric`,month:`long`};let n=tp(e.currentRange.start,e.currentRange.end);return n!==null&&n>1?{year:`numeric`,month:`short`,day:`numeric`}:{year:`numeric`,month:`long`,day:`numeric`}}var dy=class{constructor(){this.resetListeners=new Set}handleInput(e,t){let n=this.dateEnv;if(e!==n&&(typeof t==`function`?this.nowFn=t:n||(this.nowAnchorDate=e.toDate(t?e.createMarker(t):e.createNowMarker()),this.nowAnchorQueried=Date.now()),this.dateEnv=e,n))for(let e of this.resetListeners.values())e()}getDateMarker(){return this.nowAnchorDate?this.dateEnv.timestampToMarker(this.nowAnchorDate.valueOf()+(Date.now()-this.nowAnchorQueried)):this.dateEnv.createMarker(this.nowFn())}addResetListener(e){this.resetListeners.add(e)}removeResetListener(e){this.resetListeners.delete(e)}},fy=class{constructor(e){this.computeCurrentViewData=J(this._computeCurrentViewData),this.organizeRawLocales=J(rv),this.buildLocale=J(iv),this.buildPluginHooks=uv(),this.buildDateEnv=J(py),this.buildTheme=J(my),this.parseToolbars=J(qv),this.buildViewSpecs=J(bv),this.buildDateProfileGenerator=vp(hy),this.buildViewApi=J(gy),this.buildViewUiProps=vp(yy),this.buildEventUiBySource=J(_y,nm),this.buildEventUiBases=J(vy),this.parseContextBusinessHours=vp(xy),this.buildTitle=J(ly),this.nowManager=new dy,this.emitter=new Fh,this.actionRunner=new cy(this._handleAction.bind(this),this.updateData.bind(this)),this.currentCalendarOptionsInput={},this.currentCalendarOptionsRefined={},this.currentViewOptionsInput={},this.currentViewOptionsRefined={},this.currentCalendarOptionsRefiners={},this.optionsForRefining=[],this.optionsForHandling=[],this.getCurrentData=()=>this.data,this.dispatch=e=>{this.actionRunner.request(e)},this.props=e,this.actionRunner.pause(),this.nowManager=new dy;let t={},n=this.computeOptionsData(e.optionOverrides,t,e.calendarApi),r=n.calendarOptions.initialView||n.pluginHooks.initialView,i=this.computeCurrentViewData(r,n,e.optionOverrides,t);e.calendarApi.currentDataManager=this,this.emitter.setThisContext(e.calendarApi),this.emitter.setOptions(i.options);let a={nowManager:this.nowManager,dateEnv:n.dateEnv,options:n.calendarOptions,pluginHooks:n.pluginHooks,calendarApi:e.calendarApi,dispatch:this.dispatch,emitter:this.emitter,getCurrentData:this.getCurrentData},o=Ev(n.calendarOptions,n.dateEnv,this.nowManager),s=i.dateProfileGenerator.build(o);Vm(s.activeRange,o)||(o=s.currentRange.start);for(let e of n.pluginHooks.contextInit)e(a);let c=kv(n.calendarOptions,s,a),l={dynamicOptionOverrides:t,currentViewType:r,currentDate:o,dateProfile:s,businessHours:this.parseContextBusinessHours(a),eventSources:c,eventUiBases:{},eventStore:dh(),renderableEventStore:dh(),dateSelection:null,eventSelection:``,eventDrag:null,eventResize:null,selectionConfig:this.buildViewUiProps(a).selectionConfig},u=Object.assign(Object.assign({},a),l);for(let e of n.pluginHooks.reducers)Object.assign(l,e(null,null,u));by(l,a)&&this.emitter.trigger(`loading`,!0),this.state=l,this.updateData(),this.actionRunner.resume()}resetOptions(e,t){let{props:n}=this;t===void 0?n.optionOverrides=e:(n.optionOverrides=Object.assign(Object.assign({},n.optionOverrides||{}),e),this.optionsForRefining.push(...t)),(t===void 0||t.length)&&this.actionRunner.request({type:`NOTHING`})}_handleAction(e){let{props:t,state:n,emitter:r}=this,i=Dv(n.dynamicOptionOverrides,e),a=this.computeOptionsData(t.optionOverrides,i,t.calendarApi),o=wv(n.currentViewType,e),s=this.computeCurrentViewData(o,a,t.optionOverrides,i);t.calendarApi.currentDataManager=this,r.setThisContext(t.calendarApi),r.setOptions(s.options);let c={nowManager:this.nowManager,dateEnv:a.dateEnv,options:a.calendarOptions,pluginHooks:a.pluginHooks,calendarApi:t.calendarApi,dispatch:this.dispatch,emitter:r,getCurrentData:this.getCurrentData},{currentDate:l,dateProfile:u}=n;this.data&&this.data.dateProfileGenerator!==s.dateProfileGenerator&&(u=s.dateProfileGenerator.build(l)),l=Tv(l,e),u=Ov(u,e,l,s.dateProfileGenerator),(e.type===`PREV`||e.type===`NEXT`||!Vm(u.currentRange,l))&&(l=u.currentRange.start);let d=Av(n.eventSources,e,u,c),f=Eh(n.eventStore,e,d,u,c),p=Mv(d)&&!s.options.progressiveEventRendering&&n.renderableEventStore||f,{eventUiSingleBase:m,selectionConfig:h}=this.buildViewUiProps(c),g=this.buildEventUiBySource(d),_=this.buildEventUiBases(p.defs,m,g),v={dynamicOptionOverrides:i,currentViewType:o,currentDate:l,dateProfile:u,eventSources:d,eventStore:f,renderableEventStore:p,selectionConfig:h,eventUiBases:_,businessHours:this.parseContextBusinessHours(c),dateSelection:Uv(n.dateSelection,e),eventSelection:Wv(n.eventSelection,e),eventDrag:Gv(n.eventDrag,e),eventResize:Kv(n.eventResize,e)},y=Object.assign(Object.assign({},c),v);for(let t of a.pluginHooks.reducers)Object.assign(v,t(n,e,y));let b=by(n,c),x=by(v,c);!b&&x?r.trigger(`loading`,!0):b&&!x&&r.trigger(`loading`,!1),this.state=v,t.onAction&&t.onAction(e)}updateData(){let{props:e,state:t}=this,n=this.data,r=this.computeOptionsData(e.optionOverrides,t.dynamicOptionOverrides,e.calendarApi),i=this.computeCurrentViewData(t.currentViewType,r,e.optionOverrides,t.dynamicOptionOverrides),a=this.data=Object.assign(Object.assign(Object.assign({nowManager:this.nowManager,viewTitle:this.buildTitle(t.dateProfile,i.options,r.dateEnv),calendarApi:e.calendarApi,dispatch:this.dispatch,emitter:this.emitter,getCurrentData:this.getCurrentData},r),i),t),o=r.pluginHooks.optionChangeHandlers,s=n&&n.calendarOptions,c=r.calendarOptions;if(s&&s!==c){s.timeZone!==c.timeZone&&(t.eventSources=a.eventSources=jv(a.eventSources,t.dateProfile,a),t.eventStore=a.eventStore=Mh(a.eventStore,n.dateEnv,a.dateEnv),t.renderableEventStore=a.renderableEventStore=Mh(a.renderableEventStore,n.dateEnv,a.dateEnv));for(let e in o)(this.optionsForHandling.indexOf(e)!==-1||s[e]!==c[e])&&o[e](c[e],a)}this.optionsForHandling=[],e.onData&&e.onData(a)}computeOptionsData(e,t,n){if(!this.optionsForRefining.length&&e===this.stableOptionOverrides&&t===this.stableDynamicOptionOverrides)return this.stableCalendarOptionsData;let{refinedOptions:r,pluginHooks:i,localeDefaults:a,availableLocaleData:o,extra:s}=this.processRawCalendarOptions(e,t);Sy(s);let c=this.buildDateEnv(r.timeZone,r.locale,r.weekNumberCalculation,r.firstDay,r.weekText,i,o,r.defaultRangeSeparator),l=this.buildViewSpecs(i.views,this.stableOptionOverrides,this.stableDynamicOptionOverrides,a),u=this.buildTheme(r,i),d=this.parseToolbars(r,this.stableOptionOverrides,u,l,n);return this.stableCalendarOptionsData={calendarOptions:r,pluginHooks:i,dateEnv:c,viewSpecs:l,theme:u,toolbarConfig:d,localeDefaults:a,availableRawLocales:o.map}}processRawCalendarOptions(e,t){let{locales:n,locale:r}=Jp([Vp,e,t]),i=this.organizeRawLocales(n),a=i.map,o=this.buildLocale(r||i.defaultCode,a).options,s=this.buildPluginHooks(e.plugins||[],sy),c=this.currentCalendarOptionsRefiners=Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},Bp),Hp),Up),s.listenerRefiners),s.optionRefiners),l={},u=Jp([Vp,o,e,t]),d={},f=this.currentCalendarOptionsInput,p=this.currentCalendarOptionsRefined,m=!1;for(let e in u)this.optionsForRefining.indexOf(e)===-1&&(u[e]===f[e]||Wp[e]&&e in f&&Wp[e](f[e],u[e]))?d[e]=p[e]:c[e]?(d[e]=c[e](u[e]),m=!0):l[e]=f[e];return m&&(this.currentCalendarOptionsInput=u,this.currentCalendarOptionsRefined=d,this.stableOptionOverrides=e,this.stableDynamicOptionOverrides=t),this.optionsForHandling.push(...this.optionsForRefining),this.optionsForRefining=[],{rawOptions:this.currentCalendarOptionsInput,refinedOptions:this.currentCalendarOptionsRefined,pluginHooks:s,availableLocaleData:i,localeDefaults:o,extra:l}}_computeCurrentViewData(e,t,n,r){let i=t.viewSpecs[e];if(!i)throw Error(`viewType "${e}" is not available. Please make sure you've loaded all neccessary plugins`);let{refinedOptions:a,extra:o}=this.processRawViewOptions(i,t.pluginHooks,t.localeDefaults,n,r);return Sy(o),this.nowManager.handleInput(t.dateEnv,a.now),{viewSpec:i,options:a,dateProfileGenerator:this.buildDateProfileGenerator({dateProfileGeneratorClass:i.optionDefaults.dateProfileGeneratorClass,nowManager:this.nowManager,duration:i.duration,durationUnit:i.durationUnit,usesMinMaxTime:i.optionDefaults.usesMinMaxTime,dateEnv:t.dateEnv,calendarApi:this.props.calendarApi,slotMinTime:a.slotMinTime,slotMaxTime:a.slotMaxTime,showNonCurrentDates:a.showNonCurrentDates,dayCount:a.dayCount,dateAlignment:a.dateAlignment,dateIncrement:a.dateIncrement,hiddenDays:a.hiddenDays,weekends:a.weekends,validRangeInput:a.validRange,visibleRangeInput:a.visibleRange,fixedWeekCount:a.fixedWeekCount}),viewApi:this.buildViewApi(e,this.getCurrentData,t.dateEnv)}}processRawViewOptions(e,t,n,r,i){let a=Jp([Vp,e.optionDefaults,n,r,e.optionOverrides,i]),o=Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},Bp),Hp),Up),qp),t.listenerRefiners),t.optionRefiners),s={},c=this.currentViewOptionsInput,l=this.currentViewOptionsRefined,u=!1,d={};for(let e in a)a[e]===c[e]||Wp[e]&&Wp[e](a[e],c[e])?s[e]=l[e]:(a[e]===this.currentCalendarOptionsInput[e]||Wp[e]&&Wp[e](a[e],this.currentCalendarOptionsInput[e])?e in this.currentCalendarOptionsRefined&&(s[e]=this.currentCalendarOptionsRefined[e]):o[e]?s[e]=o[e](a[e]):d[e]=a[e],u=!0);return u&&(this.currentViewOptionsInput=a,this.currentViewOptionsRefined=s),{rawOptions:this.currentViewOptionsInput,refinedOptions:this.currentViewOptionsRefined,extra:d}}};function py(e,t,n,r,i,a,o,s){let c=iv(t||o.defaultCode,o.map);return new mm({calendarSystem:`gregory`,timeZone:e,namedTimeZoneImpl:a.namedTimeZonedImpl,locale:c,weekNumberCalculation:n,firstDay:r,weekText:i,cmdFormatter:a.cmdFormatter,defaultSeparator:s})}function my(e,t){return new(t.themeClasses[e.themeSystem]||pv)(e)}function hy(e){return new(e.dateProfileGeneratorClass||qm)(e)}function gy(e,t,n){return new Xv(e,t,n)}function _y(e){return $p(e,e=>e.ui)}function vy(e,t,n){let r={"":t};for(let t in e){let i=e[t];i.sourceId&&n[i.sourceId]&&(r[t]=n[i.sourceId])}return r}function yy(e){let{options:t}=e;return{eventUiSingleBase:yh({display:t.eventDisplay,editable:t.editable,startEditable:t.eventStartEditable,durationEditable:t.eventDurationEditable,constraint:t.eventConstraint,overlap:typeof t.eventOverlap==`boolean`?t.eventOverlap:void 0,allow:t.eventAllow,backgroundColor:t.eventBackgroundColor,borderColor:t.eventBorderColor,textColor:t.eventTextColor,color:t.eventColor},e),selectionConfig:yh({constraint:t.selectConstraint,overlap:typeof t.selectOverlap==`boolean`?t.selectOverlap:void 0,allow:t.selectAllow},e)}}function by(e,t){for(let n of t.pluginHooks.isLoadingFuncs)if(n(e))return!0;return!1}function xy(e){return zh(e.options.businessHours,e)}function Sy(e,t){for(let n in e)console.warn(`Unknown option '${n}'`+(t?` for view '${t}'`:``))}var Cy=class extends Z{render(){return U(`div`,{className:`fc-toolbar-chunk`},...this.props.widgetGroups.map(e=>this.renderWidgetGroup(e)))}renderWidgetGroup(e){let{props:t}=this,{theme:n}=this.context,r=[],i=!0;for(let a of e){let{buttonName:e,buttonClick:o,buttonText:s,buttonIcon:c,buttonHint:l}=a;if(e===`title`)i=!1,r.push(U(`h2`,{className:`fc-toolbar-title`,id:t.titleId},t.title));else{let i=e===t.activeButton,a=!t.isTodayEnabled&&e===`today`||!t.isPrevEnabled&&e===`prev`||!t.isNextEnabled&&e===`next`,u=[`fc-${e}-button`,n.getClass(`button`)];i&&u.push(n.getClass(`buttonActive`)),r.push(U(`button`,{type:`button`,title:typeof l==`function`?l(t.navUnit):l,disabled:a,"aria-pressed":i,className:u.join(` `),onClick:o},s||(c?U(`span`,{className:c,role:`img`}):``)))}}return r.length>1?U(`div`,{className:i&&n.getClass(`buttonGroup`)||``},...r):r[0]}},wy=class extends Z{render(){let{model:e,extraClassName:t}=this.props,n=!1,r,i,a=e.sectionWidgets,o=a.center;return a.left?(n=!0,r=a.left):r=a.start,a.right?(n=!0,i=a.right):i=a.end,U(`div`,{className:[t||``,`fc-toolbar`,n?`fc-toolbar-ltr`:``].join(` `)},this.renderSection(`start`,r||[]),this.renderSection(`center`,o||[]),this.renderSection(`end`,i||[]))}renderSection(e,t){let{props:n}=this;return U(Cy,{key:e,widgetGroups:t,title:n.title,navUnit:n.navUnit,activeButton:n.activeButton,isTodayEnabled:n.isTodayEnabled,isPrevEnabled:n.isPrevEnabled,isNextEnabled:n.isNextEnabled,titleId:n.titleId})}},Ty=class extends Z{constructor(){super(...arguments),this.state={availableWidth:null},this.handleEl=e=>{this.el=e,Tm(this.props.elRef,e),this.updateAvailableWidth()},this.handleResize=()=>{this.updateAvailableWidth()}}render(){let{props:e,state:t}=this,{aspectRatio:n}=e,r=[`fc-view-harness`,n||e.liquid||e.height?`fc-view-harness-active`:`fc-view-harness-passive`],i=``,a=``;return n?t.availableWidth===null?a=`${1/n*100}%`:i=t.availableWidth/n:i=e.height||``,U(`div`,{"aria-labelledby":e.labeledById,ref:this.handleEl,className:r.join(` `),style:{height:i,paddingBottom:a}},e.children)}componentDidMount(){this.context.addResizeHandler(this.handleResize)}componentWillUnmount(){this.context.removeResizeHandler(this.handleResize)}updateAvailableWidth(){this.el&&this.props.aspectRatio&&this.setState({availableWidth:this.el.offsetWidth})}},Ey=class extends Dg{constructor(e){super(e),this.handleSegClick=(e,t)=>{let{component:n}=this,{context:r}=n,i=eg(t);if(i&&n.isValidSegDownEl(e.target)){let a=uf(e.target,`.fc-event-forced-url`),o=a?a.querySelector(`a[href]`).href:``;r.emitter.trigger(`eventClick`,{el:t,event:new Yh(n.context,i.eventRange.def,i.eventRange.instance),jsEvent:e,view:r.viewApi}),o&&!e.defaultPrevented&&(window.location.href=o)}},this.destroy=bf(e.el,`click`,`.fc-event`,this.handleSegClick)}},Dy=class extends Dg{constructor(e){super(e),this.handleEventElRemove=e=>{e===this.currentSegEl&&this.handleSegLeave(null,this.currentSegEl)},this.handleSegEnter=(e,t)=>{eg(t)&&(this.currentSegEl=t,this.triggerEvent(`eventMouseEnter`,e,t))},this.handleSegLeave=(e,t)=>{this.currentSegEl&&(this.currentSegEl=null,this.triggerEvent(`eventMouseLeave`,e,t))},this.removeHoverListeners=xf(e.el,`.fc-event`,this.handleSegEnter,this.handleSegLeave)}destroy(){this.removeHoverListeners()}triggerEvent(e,t,n){let{component:r}=this,{context:i}=r,a=eg(n);(!t||r.isValidSegDownEl(t.target))&&i.emitter.trigger(e,{el:n,event:new Yh(i,a.eventRange.def,a.eventRange.instance),jsEvent:t,view:i.viewApi})}},Oy=class extends Sm{constructor(){super(...arguments),this.buildViewContext=J(xm),this.buildViewPropTransformers=J(Ay),this.buildToolbarProps=J(ky),this.headerRef=zu(),this.footerRef=zu(),this.interactionsStore={},this.state={viewLabelId:vf()},this.registerInteractiveComponent=(e,t)=>{let n=Og(e,t),r=[Ey,Dy].concat(this.props.pluginHooks.componentInteractions).map(e=>new e(n));this.interactionsStore[e.uid]=r,kg[e.uid]=n},this.unregisterInteractiveComponent=e=>{let t=this.interactionsStore[e.uid];if(t){for(let e of t)e.destroy();delete this.interactionsStore[e.uid]}delete kg[e.uid]},this.resizeRunner=new cf(()=>{this.props.emitter.trigger(`_resize`,!0),this.props.emitter.trigger(`windowResize`,{view:this.props.viewApi})}),this.handleWindowResize=e=>{let{options:t}=this.props;t.handleWindowResize&&e.target===window&&this.resizeRunner.request(t.windowResizeDelay)}}render(){let{props:e}=this,{toolbarConfig:t,options:n}=e,r=!1,i=``,a;e.isHeightAuto||e.forPrint?i=``:n.height==null?n.contentHeight==null?a=Math.max(n.aspectRatio,.5):i=n.contentHeight:r=!0;let o=this.buildViewContext(e.viewSpec,e.viewApi,e.options,e.dateProfileGenerator,e.dateEnv,e.nowManager,e.theme,e.pluginHooks,e.dispatch,e.getCurrentData,e.emitter,e.calendarApi,this.registerInteractiveComponent,this.unregisterInteractiveComponent),s=t.header&&t.header.hasTitle?this.state.viewLabelId:void 0;return U(bm.Provider,{value:o},U(Ag,{unit:`day`},n=>{let o=this.buildToolbarProps(e.viewSpec,e.dateProfile,e.dateProfileGenerator,e.currentDate,n,e.viewTitle);return U(W,null,t.header&&U(wy,Object.assign({ref:this.headerRef,extraClassName:`fc-header-toolbar`,model:t.header,titleId:s},o)),U(Ty,{liquid:r,height:i,aspectRatio:a,labeledById:s},this.renderView(e),this.buildAppendContent()),t.footer&&U(wy,Object.assign({ref:this.footerRef,extraClassName:`fc-footer-toolbar`,model:t.footer,titleId:``},o)))}))}componentDidMount(){let{props:e}=this;this.calendarInteractions=e.pluginHooks.calendarInteractions.map(t=>new t(e)),window.addEventListener(`resize`,this.handleWindowResize);let{propSetHandlers:t}=e.pluginHooks;for(let n in t)t[n](e[n],e)}componentDidUpdate(e){let{props:t}=this,{propSetHandlers:n}=t.pluginHooks;for(let r in n)t[r]!==e[r]&&n[r](t[r],t)}componentWillUnmount(){window.removeEventListener(`resize`,this.handleWindowResize),this.resizeRunner.clear();for(let e of this.calendarInteractions)e.destroy();this.props.emitter.trigger(`_unmount`)}buildAppendContent(){let{props:e}=this;return U(W,{},...e.pluginHooks.viewContainerAppends.map(t=>t(e)))}renderView(e){let{pluginHooks:t}=e,{viewSpec:n}=e,r={dateProfile:e.dateProfile,businessHours:e.businessHours,eventStore:e.renderableEventStore,eventUiBases:e.eventUiBases,dateSelection:e.dateSelection,eventSelection:e.eventSelection,eventDrag:e.eventDrag,eventResize:e.eventResize,isHeightAuto:e.isHeightAuto,forPrint:e.forPrint},i=this.buildViewPropTransformers(t.viewPropsTransformers);for(let t of i)Object.assign(r,t.transform(r,e));let a=n.component;return U(a,Object.assign({},r))}};function ky(e,t,n,r,i,a){let o=n.build(i,void 0,!1),s=n.buildPrev(t,r,!1),c=n.buildNext(t,r,!1);return{title:a,activeButton:e.type,navUnit:e.singleUnit,isTodayEnabled:o.isValid&&!Vm(t.currentRange,i),isPrevEnabled:s.isValid,isNextEnabled:c.isValid}}function Ay(e){return e.map(e=>new e)}var jy=class extends Mg{constructor(e,t={}){super(),this.isRendering=!1,this.isRendered=!1,this.currentClassNames=[],this.customContentRenderId=0,this.handleAction=e=>{switch(e.type){case`SET_EVENT_DRAG`:case`SET_EVENT_RESIZE`:this.renderRunner.tryDrain()}},this.handleData=e=>{this.currentData=e,this.renderRunner.request(e.calendarOptions.rerenderDelay)},this.handleRenderRequest=()=>{if(this.isRendering){this.isRendered=!0;let{currentData:e}=this;gm(()=>{cd(U(Eg,{options:e.calendarOptions,theme:e.theme,emitter:e.emitter},(t,n,r,i)=>(this.setClassNames(t),this.setHeight(n),U(Am.Provider,{value:this.customContentRenderId},U(Oy,Object.assign({isHeightAuto:r,forPrint:i},e))))),this.el)})}else this.isRendered&&(this.isRendered=!1,cd(null,this.el),this.setClassNames([]),this.setHeight(``))},ef(e),this.el=e,this.renderRunner=new cf(this.handleRenderRequest),new fy({optionOverrides:t,calendarApi:this,onAction:this.handleAction,onData:this.handleData})}render(){let e=this.isRendering;e?this.customContentRenderId+=1:this.isRendering=!0,this.renderRunner.request(),e&&this.updateSize()}destroy(){this.isRendering&&(this.isRendering=!1,this.renderRunner.request())}updateSize(){gm(()=>{super.updateSize()})}batchRendering(e){this.renderRunner.pause(`batchRendering`),e(),this.renderRunner.resume(`batchRendering`)}pauseRendering(){this.renderRunner.pause(`pauseRendering`)}resumeRendering(){this.renderRunner.resume(`pauseRendering`,!0)}resetOptions(e,t){this.currentDataManager.resetOptions(e,t)}setClassNames(e){if(!Wf(e,this.currentClassNames)){let{classList:t}=this.el;for(let e of this.currentClassNames)t.remove(e);for(let n of e)t.add(n);this.currentClassNames=e}}setHeight(e){hf(this.el,`height`,e)}},My=class extends qg{constructor(){super(...arguments),this.headerElRef=zu()}renderSimpleLayout(e,t){let{props:n,context:r}=this,i=[],a=E_(r.options);return e&&i.push({type:`header`,key:`header`,isSticky:a,chunk:{elRef:this.headerElRef,tableClassName:`fc-col-header`,rowContent:e}}),i.push({type:`body`,key:`body`,liquid:!0,chunk:{content:t}}),U(Pm,{elClasses:[`fc-daygrid`],viewSpec:r.viewSpec},U(O_,{liquid:!n.isHeightAuto&&!n.forPrint,collapsibleWidth:n.forPrint,cols:[],sections:i}))}renderHScrollLayout(e,t,n,r){let i=this.context.pluginHooks.scrollGridImpl;if(!i)throw Error(`No ScrollGrid implementation`);let{props:a,context:o}=this,s=!a.forPrint&&E_(o.options),c=!a.forPrint&&D_(o.options),l=[];return e&&l.push({type:`header`,key:`header`,isSticky:s,chunks:[{key:`main`,elRef:this.headerElRef,tableClassName:`fc-col-header`,rowContent:e}]}),l.push({type:`body`,key:`body`,liquid:!0,chunks:[{key:`main`,content:t}]}),c&&l.push({type:`footer`,key:`footer`,isSticky:!0,chunks:[{key:`main`,content:T_}]}),U(Pm,{elClasses:[`fc-daygrid`],viewSpec:o.viewSpec},U(i,{liquid:!a.isHeightAuto&&!a.forPrint,forPrint:a.forPrint,collapsibleWidth:a.forPrint,colGroups:[{cols:[{span:n,minWidth:r}]}],sections:l}))}};function Ny(e,t){let n=[];for(let e=0;e<t;e+=1)n[e]=[];for(let t of e)n[t.row].push(t);return n}function Py(e,t){let n=[];for(let e=0;e<t;e+=1)n[e]=[];for(let t of e)n[t.firstCol].push(t);return n}function Fy(e,t){let n=[];if(e){for(let r=0;r<t;r+=1)n[r]={affectedInstances:e.affectedInstances,isEvent:e.isEvent,segs:[]};for(let t of e.segs)n[t.row].segs.push(t)}else for(let e=0;e<t;e+=1)n[e]=null;return n}var Iy=Y({hour:`numeric`,minute:`2-digit`,omitZeroMinute:!0,meridiem:`narrow`});function Ly(e){let{display:t}=e.eventRange.ui;return t===`list-item`||t===`auto`&&!e.eventRange.def.allDay&&e.firstCol===e.lastCol&&e.isStart&&e.isEnd}var Ry=class extends Z{render(){let{props:e}=this;return U(j_,Object.assign({},e,{elClasses:[`fc-daygrid-event`,`fc-daygrid-block-event`,`fc-h-event`],defaultTimeFormat:Iy,defaultDisplayEventEnd:e.defaultDisplayEventEnd,disableResizing:!e.seg.eventRange.def.allDay}))}},zy=class extends Z{render(){let{props:e,context:t}=this,{options:n}=t,{seg:r}=e,i=cg(r,n.eventTimeFormat||Iy,t,!0,e.defaultDisplayEventEnd);return U(A_,Object.assign({},e,{elTag:`a`,elClasses:[`fc-daygrid-event`,`fc-daygrid-dot-event`],elAttrs:fg(e.seg,t),defaultGenerator:By,timeText:i,isResizing:!1,isDateSelecting:!1}))}};function By(e){return U(W,null,U(`div`,{className:`fc-daygrid-event-dot`,style:{borderColor:e.borderColor||e.backgroundColor}}),e.timeText&&U(`div`,{className:`fc-event-time`},e.timeText),U(`div`,{className:`fc-event-title`},e.event.title||U(W,null,`\xA0`)))}var Vy=class extends Z{constructor(){super(...arguments),this.compileSegs=J(Hy)}render(){let{props:e}=this,{allSegs:t,invisibleSegs:n}=this.compileSegs(e.singlePlacements);return U(G_,{elClasses:[`fc-daygrid-more-link`],dateProfile:e.dateProfile,todayRange:e.todayRange,allDayDate:e.allDayDate,moreCnt:e.moreCnt,allSegs:t,hiddenSegs:n,alignmentElRef:e.alignmentElRef,alignGridTop:e.alignGridTop,extraDateSpan:e.extraDateSpan,popoverContent:()=>{let n=(e.eventDrag?e.eventDrag.affectedInstances:null)||(e.eventResize?e.eventResize.affectedInstances:null)||{};return U(W,null,t.map(t=>{let r=t.eventRange.instance.instanceId;return U(`div`,{className:`fc-daygrid-event-harness`,key:r,style:{visibility:n[r]?`hidden`:``}},Ly(t)?U(zy,Object.assign({seg:t,isDragging:!1,isSelected:r===e.eventSelection,defaultDisplayEventEnd:!1},lg(t,e.todayRange))):U(Ry,Object.assign({seg:t,isDragging:!1,isResizing:!1,isDateSelecting:!1,isSelected:r===e.eventSelection,defaultDisplayEventEnd:!1},lg(t,e.todayRange))))}))}})}};function Hy(e){let t=[],n=[];for(let r of e)t.push(r.seg),r.isVisible||n.push(r.seg);return{allSegs:t,invisibleSegs:n}}var Uy=Y({week:`narrow`}),Wy=class extends qg{constructor(){super(...arguments),this.rootElRef=zu(),this.state={dayNumberId:vf()},this.handleRootEl=e=>{Tm(this.rootElRef,e),Tm(this.props.elRef,e)}}render(){let{context:e,props:t,state:n,rootElRef:r}=this,{options:i,dateEnv:a}=e,{date:o,dateProfile:s}=t,c=t.showDayNumber&&Ky(o,s.currentRange,a);return U(P_,{elTag:`td`,elRef:this.handleRootEl,elClasses:[`fc-daygrid-day`,...t.extraClassNames||[]],elAttrs:Object.assign(Object.assign(Object.assign({},t.extraDataAttrs),t.showDayNumber?{"aria-labelledby":n.dayNumberId}:{}),{role:`gridcell`}),defaultGenerator:Gy,date:o,dateProfile:s,todayRange:t.todayRange,showDayNumber:t.showDayNumber,isMonthStart:c,extraRenderProps:t.extraRenderProps},(a,s)=>U(`div`,{ref:t.innerElRef,className:`fc-daygrid-day-frame fc-scrollgrid-sync-inner`,style:{minHeight:t.minHeight}},t.showWeekNumber&&U(B_,{elTag:`a`,elClasses:[`fc-daygrid-week-number`],elAttrs:Rg(e,o,`week`),date:o,defaultFormat:Uy}),!s.isDisabled&&(t.showDayNumber||F_(i)||t.forceDayTop)?U(`div`,{className:`fc-daygrid-day-top`},U(a,{elTag:`a`,elClasses:[`fc-daygrid-day-number`,c&&`fc-daygrid-month-start`],elAttrs:Object.assign(Object.assign({},Rg(e,o)),{id:n.dayNumberId})})):t.showDayNumber?U(`div`,{className:`fc-daygrid-day-top`,style:{visibility:`hidden`}},U(`a`,{className:`fc-daygrid-day-number`},`\xA0`)):void 0,U(`div`,{className:`fc-daygrid-day-events`,ref:t.fgContentElRef},t.fgContent,U(`div`,{className:`fc-daygrid-day-bottom`,style:{marginTop:t.moreMarginTop}},U(Vy,{allDayDate:o,singlePlacements:t.singlePlacements,moreCnt:t.moreCnt,alignmentElRef:r,alignGridTop:!t.showDayNumber,extraDateSpan:t.extraDateSpan,dateProfile:t.dateProfile,eventSelection:t.eventSelection,eventDrag:t.eventDrag,eventResize:t.eventResize,todayRange:t.todayRange}))),U(`div`,{className:`fc-daygrid-day-bg`},t.bgContent)))}};function Gy(e){return e.dayNumberText||U(W,null,`\xA0`)}function Ky(e,t,n){let{start:r,end:i}=t,a=qf(i,-1),o=n.getYear(r),s=n.getMonth(r),c=n.getYear(a),l=n.getMonth(a);return!(o===c&&s===l)&&(e.valueOf()===r.valueOf()||n.getDay(e)===1&&e.valueOf()<i.valueOf())}function qy(e){return e.eventRange.instance.instanceId+`:`+e.firstCol}function Jy(e){return qy(e)+`:`+e.lastCol}function Yy(e,t,n,r,i,a,o){let s=new $y(t=>i[e[t.index].eventRange.instance.instanceId+`:`+t.span.start+`:`+(t.span.end-1)]||1);s.allowReslicing=!0,s.strictOrder=r,t===!0||n===!0?(s.maxCoord=a,s.hiddenConsumes=!0):typeof t==`number`?s.maxStackCnt=t:typeof n==`number`&&(s.maxStackCnt=n,s.hiddenConsumes=!0);let c=[],l=[];for(let t=0;t<e.length;t+=1){let n=e[t];i[Jy(n)]==null?l.push(n):c.push({index:t,span:{start:n.firstCol,end:n.lastCol+1}})}let u=s.addSegs(c),{singleColPlacements:d,multiColPlacements:f,leftoverMargins:p}=Xy(s.toRects(),e,o),m=[],h=[];for(let e of l){f[e.firstCol].push({seg:e,isVisible:!1,isAbsolute:!0,absoluteTop:0,marginTop:0});for(let t=e.firstCol;t<=e.lastCol;t+=1)d[t].push({seg:Qy(e,t,t+1,o),isVisible:!1,isAbsolute:!1,absoluteTop:0,marginTop:0})}for(let e=0;e<o.length;e+=1)m.push(0);for(let t of u){let n=e[t.index],r=t.span;f[r.start].push({seg:Qy(n,r.start,r.end,o),isVisible:!1,isAbsolute:!0,absoluteTop:0,marginTop:0});for(let e=r.start;e<r.end;e+=1)m[e]+=1,d[e].push({seg:Qy(n,e,e+1,o),isVisible:!1,isAbsolute:!1,absoluteTop:0,marginTop:0})}for(let e=0;e<o.length;e+=1)h.push(p[e]);return{singleColPlacements:d,multiColPlacements:f,moreCnts:m,moreMarginTops:h}}function Xy(e,t,n){let r=Zy(e,n.length),i=[],a=[],o=[];for(let e=0;e<n.length;e+=1){let s=r[e],c=[],l=0,u=0;for(let r of s){let i=t[r.index];c.push({seg:Qy(i,e,e+1,n),isVisible:!0,isAbsolute:!1,absoluteTop:r.levelCoord,marginTop:r.levelCoord-l}),l=r.levelCoord+r.thickness}let d=[];l=0,u=0;for(let r of s){let i=t[r.index],a=r.span.end-r.span.start>1,o=r.span.start===e;u+=r.levelCoord-l,l=r.levelCoord+r.thickness,a?(u+=r.thickness,o&&d.push({seg:Qy(i,r.span.start,r.span.end,n),isVisible:!0,isAbsolute:!0,absoluteTop:r.levelCoord,marginTop:0})):o&&(d.push({seg:Qy(i,r.span.start,r.span.end,n),isVisible:!0,isAbsolute:!1,absoluteTop:r.levelCoord,marginTop:u}),u=0)}i.push(c),a.push(d),o.push(u)}return{singleColPlacements:i,multiColPlacements:a,leftoverMargins:o}}function Zy(e,t){let n=[];for(let e=0;e<t;e+=1)n.push([]);for(let t of e)for(let e=t.span.start;e<t.span.end;e+=1)n[e].push(t);return n}function Qy(e,t,n,r){if(e.firstCol===t&&e.lastCol===n-1)return e;let i=e.eventRange,a=i.range,o=zm(a,{start:r[t].date,end:K(r[n-1].date,1)});return Object.assign(Object.assign({},e),{firstCol:t,lastCol:n-1,eventRange:{def:i.def,ui:Object.assign(Object.assign({},i.ui),{durationEditable:!1}),instance:i.instance,range:o},isStart:e.isStart&&o.start.valueOf()===a.start.valueOf(),isEnd:e.isEnd&&o.end.valueOf()===a.end.valueOf()})}var $y=class extends Jg{constructor(){super(...arguments),this.hiddenConsumes=!1,this.forceHidden={}}addSegs(e){let t=super.addSegs(e),{entriesByLevel:n}=this,r=e=>!this.forceHidden[Xg(e)];for(let e=0;e<n.length;e+=1)n[e]=n[e].filter(r);return t}handleInvalidInsertion(e,t,n){let{entriesByLevel:r,forceHidden:i}=this,{touchingEntry:a,touchingLevel:o,touchingLateral:s}=e;if(this.hiddenConsumes&&a){let e=Xg(a);if(!i[e])if(this.allowReslicing){let e=Object.assign(Object.assign({},a),{span:Zg(a.span,t.span)}),c=Xg(e);i[c]=!0,r[o][s]=e,n.push(e),this.splitEntry(a,t,n)}else i[e]=!0,n.push(a)}super.handleInvalidInsertion(e,t,n)}},eb=class extends qg{constructor(){super(...arguments),this.cellElRefs=new m_,this.frameElRefs=new m_,this.fgElRefs=new m_,this.segHarnessRefs=new m_,this.rootElRef=zu(),this.state={framePositions:null,maxContentHeight:null,segHeights:{}},this.handleResize=e=>{e&&this.updateSizing(!0)}}render(){let{props:e,state:t,context:n}=this,{options:r}=n,i=e.cells.length,a=Py(e.businessHourSegs,i),o=Py(e.bgEventSegs,i),s=Py(this.getHighlightSegs(),i),c=Py(this.getMirrorSegs(),i),{singleColPlacements:l,multiColPlacements:u,moreCnts:d,moreMarginTops:f}=Yy(rg(e.fgEventSegs,r.eventOrder),e.dayMaxEvents,e.dayMaxEventRows,r.eventOrderStrict,t.segHeights,t.maxContentHeight,e.cells),p=e.eventDrag&&e.eventDrag.affectedInstances||e.eventResize&&e.eventResize.affectedInstances||{};return U(`tr`,{ref:this.rootElRef,role:`row`},e.renderIntro&&e.renderIntro(),e.cells.map((t,n)=>{let r=this.renderFgSegs(n,e.forPrint?l[n]:u[n],e.todayRange,p),i=this.renderFgSegs(n,tb(c[n],u),e.todayRange,{},!!e.eventDrag,!!e.eventResize,!1);return U(Wy,{key:t.key,elRef:this.cellElRefs.createRef(t.key),innerElRef:this.frameElRefs.createRef(t.key),dateProfile:e.dateProfile,date:t.date,showDayNumber:e.showDayNumbers,showWeekNumber:e.showWeekNumbers&&n===0,forceDayTop:e.showWeekNumbers,todayRange:e.todayRange,eventSelection:e.eventSelection,eventDrag:e.eventDrag,eventResize:e.eventResize,extraRenderProps:t.extraRenderProps,extraDataAttrs:t.extraDataAttrs,extraClassNames:t.extraClassNames,extraDateSpan:t.extraDateSpan,moreCnt:d[n],moreMarginTop:f[n],singlePlacements:l[n],fgContentElRef:this.fgElRefs.createRef(t.key),fgContent:U(W,null,U(W,null,r),U(W,null,i)),bgContent:U(W,null,this.renderFillSegs(s[n],`highlight`),this.renderFillSegs(a[n],`non-business`),this.renderFillSegs(o[n],`bg-event`)),minHeight:e.cellMinHeight})}))}componentDidMount(){this.updateSizing(!0),this.context.addResizeHandler(this.handleResize)}componentDidUpdate(e,t){let n=this.props;this.updateSizing(!nm(e,n))}componentWillUnmount(){this.context.removeResizeHandler(this.handleResize)}getHighlightSegs(){let{props:e}=this;return e.eventDrag&&e.eventDrag.segs.length?e.eventDrag.segs:e.eventResize&&e.eventResize.segs.length?e.eventResize.segs:e.dateSelectionSegs}getMirrorSegs(){let{props:e}=this;return e.eventResize&&e.eventResize.segs.length?e.eventResize.segs:[]}renderFgSegs(e,t,n,r,i,a,o){let{context:s}=this,{eventSelection:c}=this.props,{framePositions:l}=this.state,u=this.props.cells.length===1,d=i||a||o,f=[];if(l)for(let e of t){let{seg:t}=e,{instanceId:p}=t.eventRange.instance,m=e.isVisible&&!r[p],h=e.isAbsolute,g=``,_=``;h&&(s.isRtl?(_=0,g=l.lefts[t.lastCol]-l.lefts[t.firstCol]):(g=0,_=l.rights[t.firstCol]-l.rights[t.lastCol])),f.push(U(`div`,{className:`fc-daygrid-event-harness`+(h?` fc-daygrid-event-harness-abs`:``),key:qy(t),ref:d?null:this.segHarnessRefs.createRef(Jy(t)),style:{visibility:m?``:`hidden`,marginTop:h?``:e.marginTop,top:h?e.absoluteTop:``,left:g,right:_}},Ly(t)?U(zy,Object.assign({seg:t,isDragging:i,isSelected:p===c,defaultDisplayEventEnd:u},lg(t,n))):U(Ry,Object.assign({seg:t,isDragging:i,isResizing:a,isDateSelecting:o,isSelected:p===c,defaultDisplayEventEnd:u},lg(t,n)))))}return f}renderFillSegs(e,t){let{isRtl:n}=this.context,{todayRange:r}=this.props,{framePositions:i}=this.state,a=[];if(i)for(let o of e){let e=n?{right:0,left:i.lefts[o.lastCol]-i.lefts[o.firstCol]}:{left:0,right:i.rights[o.firstCol]-i.rights[o.lastCol]};a.push(U(`div`,{key:dg(o.eventRange),className:`fc-daygrid-bg-harness`,style:e},t===`bg-event`?U(L_,Object.assign({seg:o},lg(o,r))):z_(t)))}return U(W,{},...a)}updateSizing(e){let{props:t,state:n,frameElRefs:r}=this;if(!t.forPrint&&t.clientWidth!==null){if(e){let e=t.cells.map(e=>r.currentMap[e.key]);if(e.length){let t=this.rootElRef.current,r=new Gg(t,e,!0,!1);(!n.framePositions||!n.framePositions.similarTo(r))&&this.setState({framePositions:new Gg(t,e,!0,!1)})}}let i=this.state.segHeights,a=this.querySegHeights(),o=t.dayMaxEvents===!0||t.dayMaxEventRows===!0;this.safeSetState({segHeights:Object.assign(Object.assign({},i),a),maxContentHeight:o?this.computeMaxContentHeight():null})}}querySegHeights(){let e=this.segHarnessRefs.currentMap,t={};for(let n in e){let r=Math.round(e[n].getBoundingClientRect().height);t[n]=Math.max(t[n]||0,r)}return t}computeMaxContentHeight(){let e=this.props.cells[0].key,t=this.cellElRefs.currentMap[e],n=this.fgElRefs.currentMap[e];return t.getBoundingClientRect().bottom-n.getBoundingClientRect().top}getCellEls(){let e=this.cellElRefs.currentMap;return this.props.cells.map(t=>e[t.key])}};eb.addStateEquality({segHeights:nm});function tb(e,t){if(!e.length)return[];let n=nb(t);return e.map(e=>({seg:e,isVisible:!0,isAbsolute:!0,absoluteTop:n[e.eventRange.instance.instanceId],marginTop:0}))}function nb(e){let t={};for(let n of e)for(let e of n)t[e.seg.eventRange.instance.instanceId]=e.absoluteTop;return t}var rb=class extends qg{constructor(){super(...arguments),this.splitBusinessHourSegs=J(Ny),this.splitBgEventSegs=J(ib),this.splitFgEventSegs=J(Ny),this.splitDateSelectionSegs=J(Ny),this.splitEventDrag=J(Fy),this.splitEventResize=J(Fy),this.rowRefs=new m_}render(){let{props:e,context:t}=this,n=e.cells.length,r=this.splitBusinessHourSegs(e.businessHourSegs,n),i=this.splitBgEventSegs(e.bgEventSegs,n),a=this.splitFgEventSegs(e.fgEventSegs,n),o=this.splitDateSelectionSegs(e.dateSelectionSegs,n),s=this.splitEventDrag(e.eventDrag,n),c=this.splitEventResize(e.eventResize,n),l=n>=7&&e.clientWidth?e.clientWidth/t.options.aspectRatio/6:null;return U(Ag,{unit:`day`},(t,u)=>U(W,null,e.cells.map((t,d)=>U(eb,{ref:this.rowRefs.createRef(d),key:t.length?t[0].date.toISOString():d,showDayNumbers:n>1,showWeekNumbers:e.showWeekNumbers,todayRange:u,dateProfile:e.dateProfile,cells:t,renderIntro:e.renderRowIntro,businessHourSegs:r[d],eventSelection:e.eventSelection,bgEventSegs:i[d],fgEventSegs:a[d],dateSelectionSegs:o[d],eventDrag:s[d],eventResize:c[d],dayMaxEvents:e.dayMaxEvents,dayMaxEventRows:e.dayMaxEventRows,clientWidth:e.clientWidth,clientHeight:e.clientHeight,cellMinHeight:l,forPrint:e.forPrint}))))}componentDidMount(){this.registerInteractiveComponent()}componentDidUpdate(){this.registerInteractiveComponent()}registerInteractiveComponent(){if(!this.rootEl){let e=this.rowRefs.currentMap[0].getCellEls()[0],t=e?e.closest(`.fc-daygrid-body`):null;t&&(this.rootEl=t,this.context.registerInteractiveComponent(this,{el:t,isHitComboAllowed:this.props.isHitComboAllowed}))}}componentWillUnmount(){this.rootEl&&=(this.context.unregisterInteractiveComponent(this),null)}prepareHits(){this.rowPositions=new Gg(this.rootEl,this.rowRefs.collect().map(e=>e.getCellEls()[0]),!1,!0),this.colPositions=new Gg(this.rootEl,this.rowRefs.currentMap[0].getCellEls(),!0,!1)}queryHit(e,t){let{colPositions:n,rowPositions:r}=this,i=n.leftToIndex(e),a=r.topToIndex(t);if(a!=null&&i!=null){let e=this.props.cells[a][i];return{dateProfile:this.props.dateProfile,dateSpan:Object.assign({range:this.getCellRange(a,i),allDay:!0},e.extraDateSpan),dayEl:this.getCellEl(a,i),rect:{left:n.lefts[i],right:n.rights[i],top:r.tops[a],bottom:r.bottoms[a]},layer:0}}return null}getCellEl(e,t){return this.rowRefs.currentMap[e].getCellEls()[t]}getCellRange(e,t){let n=this.props.cells[e][t].date;return{start:n,end:K(n,1)}}};function ib(e,t){return Ny(e.filter(ab),t)}function ab(e){return e.eventRange.def.allDay}var ob=class extends qg{constructor(){super(...arguments),this.elRef=zu(),this.needsScrollReset=!1}render(){let{props:e}=this,{dayMaxEventRows:t,dayMaxEvents:n,expandRows:r}=e,i=n===!0||t===!0;i&&!r&&(i=!1,t=null,n=null);let a=[`fc-daygrid-body`,i?`fc-daygrid-body-balanced`:`fc-daygrid-body-unbalanced`,r?``:`fc-daygrid-body-natural`];return U(`div`,{ref:this.elRef,className:a.join(` `),style:{width:e.clientWidth,minWidth:e.tableMinWidth}},U(`table`,{role:`presentation`,className:`fc-scrollgrid-sync-table`,style:{width:e.clientWidth,minWidth:e.tableMinWidth,height:r?e.clientHeight:``}},e.colGroupNode,U(`tbody`,{role:`presentation`},U(rb,{dateProfile:e.dateProfile,cells:e.cells,renderRowIntro:e.renderRowIntro,showWeekNumbers:e.showWeekNumbers,clientWidth:e.clientWidth,clientHeight:e.clientHeight,businessHourSegs:e.businessHourSegs,bgEventSegs:e.bgEventSegs,fgEventSegs:e.fgEventSegs,dateSelectionSegs:e.dateSelectionSegs,eventSelection:e.eventSelection,eventDrag:e.eventDrag,eventResize:e.eventResize,dayMaxEvents:n,dayMaxEventRows:t,forPrint:e.forPrint,isHitComboAllowed:e.isHitComboAllowed}))))}componentDidMount(){this.requestScrollReset()}componentDidUpdate(e){e.dateProfile===this.props.dateProfile?this.flushScrollReset():this.requestScrollReset()}requestScrollReset(){this.needsScrollReset=!0,this.flushScrollReset()}flushScrollReset(){if(this.needsScrollReset&&this.props.clientWidth){let e=sb(this.elRef.current,this.props.dateProfile);if(e){let t=e.closest(`.fc-daygrid-body`),n=t.closest(`.fc-scroller`),r=e.getBoundingClientRect().top-t.getBoundingClientRect().top;n.scrollTop=r?r+1:0}this.needsScrollReset=!1}}};function sb(e,t){let n;return t.currentRangeUnit.match(/year|month/)&&(n=e.querySelector(`[data-date="${gp(t.currentDate)}-01"]`)),n||=e.querySelector(`[data-date="${hp(t.currentDate)}"]`),n}var cb=class extends u_{constructor(){super(...arguments),this.forceDayIfListItem=!0}sliceRange(e,t){return t.sliceRange(e)}},lb=class extends qg{constructor(){super(...arguments),this.slicer=new cb,this.tableRef=zu()}render(){let{props:e,context:t}=this;return U(ob,Object.assign({ref:this.tableRef},this.slicer.sliceProps(e,e.dateProfile,e.nextDayThreshold,t,e.dayTableModel),{dateProfile:e.dateProfile,cells:e.dayTableModel.cells,colGroupNode:e.colGroupNode,tableMinWidth:e.tableMinWidth,renderRowIntro:e.renderRowIntro,dayMaxEvents:e.dayMaxEvents,dayMaxEventRows:e.dayMaxEventRows,showWeekNumbers:e.showWeekNumbers,expandRows:e.expandRows,headerAlignElRef:e.headerAlignElRef,clientWidth:e.clientWidth,clientHeight:e.clientHeight,forPrint:e.forPrint}))}},ub=class extends My{constructor(){super(...arguments),this.buildDayTableModel=J(db),this.headerRef=zu(),this.tableRef=zu()}render(){let{options:e,dateProfileGenerator:t}=this.context,{props:n}=this,r=this.buildDayTableModel(n.dateProfile,t),i=e.dayHeaders&&U(o_,{ref:this.headerRef,dateProfile:n.dateProfile,dates:r.headerDates,datesRepDistinctDays:r.rowCnt===1}),a=t=>U(lb,{ref:this.tableRef,dateProfile:n.dateProfile,dayTableModel:r,businessHours:n.businessHours,dateSelection:n.dateSelection,eventStore:n.eventStore,eventUiBases:n.eventUiBases,eventSelection:n.eventSelection,eventDrag:n.eventDrag,eventResize:n.eventResize,nextDayThreshold:e.nextDayThreshold,colGroupNode:t.tableColGroupNode,tableMinWidth:t.tableMinWidth,dayMaxEvents:e.dayMaxEvents,dayMaxEventRows:e.dayMaxEventRows,showWeekNumbers:e.weekNumbers,expandRows:!n.isHeightAuto,headerAlignElRef:this.headerElRef,clientWidth:t.clientWidth,clientHeight:t.clientHeight,forPrint:n.forPrint});return e.dayMinWidth?this.renderHScrollLayout(i,a,r.colCnt,e.dayMinWidth):this.renderSimpleLayout(i,a)}};function db(e,t){return new l_(new c_(e.renderRange,t),/year|month|week/.test(e.currentRangeUnit))}var fb=class extends qm{buildRenderRange(e,t,n){let r=super.buildRenderRange(e,t,n),{props:i}=this;return pb({currentRange:r,snapToWeek:/^(year|month)$/.test(t),fixedWeekCount:i.fixedWeekCount,dateEnv:i.dateEnv})}};function pb(e){let{dateEnv:t,currentRange:n}=e,{start:r,end:i}=n,a;if(e.snapToWeek&&(r=t.startOfWeek(r),a=t.startOfWeek(i),a.valueOf()!==i.valueOf()&&(i=Kf(a,1))),e.fixedWeekCount){let e=t.startOfWeek(t.startOfMonth(K(n.end,-1))),r=Math.ceil(Jf(e,i));i=Kf(i,6-r)}return{start:r,end:i}}$d(`:root{--fc-daygrid-event-dot-width:8px}.fc-daygrid-day-events:after,.fc-daygrid-day-events:before,.fc-daygrid-day-frame:after,.fc-daygrid-day-frame:before,.fc-daygrid-event-harness:after,.fc-daygrid-event-harness:before{clear:both;content:"";display:table}.fc .fc-daygrid-body{position:relative;z-index:1}.fc .fc-daygrid-day.fc-day-today{background-color:var(--fc-today-bg-color)}.fc .fc-daygrid-day-frame{min-height:100%;position:relative}.fc .fc-daygrid-day-top{display:flex;flex-direction:row-reverse}.fc .fc-day-other .fc-daygrid-day-top{opacity:.3}.fc .fc-daygrid-day-number{padding:4px;position:relative;z-index:4}.fc .fc-daygrid-month-start{font-size:1.1em;font-weight:700}.fc .fc-daygrid-day-events{margin-top:1px}.fc .fc-daygrid-body-balanced .fc-daygrid-day-events{left:0;position:absolute;right:0}.fc .fc-daygrid-body-unbalanced .fc-daygrid-day-events{min-height:2em;position:relative}.fc .fc-daygrid-body-natural .fc-daygrid-day-events{margin-bottom:1em}.fc .fc-daygrid-event-harness{position:relative}.fc .fc-daygrid-event-harness-abs{left:0;position:absolute;right:0;top:0}.fc .fc-daygrid-bg-harness{bottom:0;position:absolute;top:0}.fc .fc-daygrid-day-bg .fc-non-business{z-index:1}.fc .fc-daygrid-day-bg .fc-bg-event{z-index:2}.fc .fc-daygrid-day-bg .fc-highlight{z-index:3}.fc .fc-daygrid-event{margin-top:1px;z-index:6}.fc .fc-daygrid-event.fc-event-mirror{z-index:7}.fc .fc-daygrid-day-bottom{font-size:.85em;margin:0 2px}.fc .fc-daygrid-day-bottom:after,.fc .fc-daygrid-day-bottom:before{clear:both;content:"";display:table}.fc .fc-daygrid-more-link{border-radius:3px;cursor:pointer;line-height:1;margin-top:1px;max-width:100%;overflow:hidden;padding:2px;position:relative;white-space:nowrap;z-index:4}.fc .fc-daygrid-more-link:hover{background-color:rgba(0,0,0,.1)}.fc .fc-daygrid-week-number{background-color:var(--fc-neutral-bg-color);color:var(--fc-neutral-text-color);min-width:1.5em;padding:2px;position:absolute;text-align:center;top:0;z-index:5}.fc .fc-more-popover .fc-popover-body{min-width:220px;padding:10px}.fc-direction-ltr .fc-daygrid-event.fc-event-start,.fc-direction-rtl .fc-daygrid-event.fc-event-end{margin-left:2px}.fc-direction-ltr .fc-daygrid-event.fc-event-end,.fc-direction-rtl .fc-daygrid-event.fc-event-start{margin-right:2px}.fc-direction-ltr .fc-daygrid-more-link{float:left}.fc-direction-ltr .fc-daygrid-week-number{border-radius:0 0 3px 0;left:0}.fc-direction-rtl .fc-daygrid-more-link{float:right}.fc-direction-rtl .fc-daygrid-week-number{border-radius:0 0 0 3px;right:0}.fc-liquid-hack .fc-daygrid-day-frame{position:static}.fc-daygrid-event{border-radius:3px;font-size:var(--fc-small-font-size);position:relative;white-space:nowrap}.fc-daygrid-block-event .fc-event-time{font-weight:700}.fc-daygrid-block-event .fc-event-time,.fc-daygrid-block-event .fc-event-title{padding:1px}.fc-daygrid-dot-event{align-items:center;display:flex;padding:2px 0}.fc-daygrid-dot-event .fc-event-title{flex-grow:1;flex-shrink:1;font-weight:700;min-width:0;overflow:hidden}.fc-daygrid-dot-event.fc-event-mirror,.fc-daygrid-dot-event:hover{background:rgba(0,0,0,.1)}.fc-daygrid-dot-event.fc-event-selected:before{bottom:-10px;top:-10px}.fc-daygrid-event-dot{border:calc(var(--fc-daygrid-event-dot-width)/2) solid var(--fc-event-border-color);border-radius:calc(var(--fc-daygrid-event-dot-width)/2);box-sizing:content-box;height:0;margin:0 4px;width:0}.fc-direction-ltr .fc-daygrid-event .fc-event-time{margin-right:3px}.fc-direction-rtl .fc-daygrid-event .fc-event-time{margin-left:3px}`);var mb=cv({name:`@fullcalendar/daygrid`,initialView:`dayGridMonth`,views:{dayGrid:{component:ub,dateProfileGeneratorClass:fb},dayGridDay:{type:`dayGrid`,duration:{days:1}},dayGridWeek:{type:`dayGrid`,duration:{weeks:1}},dayGridMonth:{type:`dayGrid`,duration:{months:1},fixedWeekCount:!0},dayGridYear:{type:`dayGrid`,duration:{years:1}}}}),hb=class extends Z{constructor(){super(...arguments),this.state={textId:vf()}}render(){let{theme:e,dateEnv:t,options:n,viewApi:r}=this.context,{cellId:i,dayDate:a,todayRange:o}=this.props,{textId:s}=this.state,c=Pg(a,o),l=n.listDayFormat?t.format(a,n.listDayFormat):``,u=n.listDaySideFormat?t.format(a,n.listDaySideFormat):``,d=Object.assign({date:t.toDate(a),view:r,textId:s,text:l,sideText:u,navLinkAttrs:Rg(this.context,a),sideNavLinkAttrs:Rg(this.context,a,`day`,!1)},c);return U(jm,{elTag:`tr`,elClasses:[`fc-list-day`,...Fg(c,e)],elAttrs:{"data-date":hp(a)},renderProps:d,generatorName:`dayHeaderContent`,customGenerator:n.dayHeaderContent,defaultGenerator:gb,classNameGenerator:n.dayHeaderClassNames,didMount:n.dayHeaderDidMount,willUnmount:n.dayHeaderWillUnmount},t=>U(`th`,{scope:`colgroup`,colSpan:3,id:i,"aria-labelledby":s},U(t,{elTag:`div`,elClasses:[`fc-list-day-cushion`,e.getClass(`tableCellShaded`)]})))}};function gb(e){return U(W,null,e.text&&U(`a`,Object.assign({id:e.textId,className:`fc-list-day-text`},e.navLinkAttrs),e.text),e.sideText&&U(`a`,Object.assign({"aria-hidden":!0,className:`fc-list-day-side-text`},e.sideNavLinkAttrs),e.sideText))}var _b=Y({hour:`numeric`,minute:`2-digit`,meridiem:`short`}),vb=class extends Z{render(){let{props:e,context:t}=this,{options:n}=t,{seg:r,timeHeaderId:i,eventHeaderId:a,dateHeaderId:o}=e,s=n.eventTimeFormat||_b;return U(A_,Object.assign({},e,{elTag:`tr`,elClasses:[`fc-list-event`,r.eventRange.def.url&&`fc-event-forced-url`],defaultGenerator:()=>yb(r,t),seg:r,timeText:``,disableDragging:!0,disableResizing:!0}),(e,n)=>U(W,null,bb(r,s,t,i,o),U(`td`,{"aria-hidden":!0,className:`fc-list-event-graphic`},U(`span`,{className:`fc-list-event-dot`,style:{borderColor:n.borderColor||n.backgroundColor}})),U(e,{elTag:`td`,elClasses:[`fc-list-event-title`],elAttrs:{headers:`${a} ${o}`}})))}};function yb(e,t){let n=fg(e,t);return U(`a`,Object.assign({},n),e.eventRange.def.title)}function bb(e,t,n,r,i){let{options:a}=n;if(a.displayEventTime!==!1){let o=e.eventRange.def,s=e.eventRange.instance,c=!1,l;if(o.allDay?c=!0:Gm(e.eventRange.range)?e.isStart?l=cg(e,t,n,null,null,s.range.start,e.end):e.isEnd?l=cg(e,t,n,null,null,e.start,s.range.end):c=!0:l=cg(e,t,n),c){let e={text:n.options.allDayText,view:n.viewApi};return U(jm,{elTag:`td`,elClasses:[`fc-list-event-time`],elAttrs:{headers:`${r} ${i}`},renderProps:e,generatorName:`allDayContent`,customGenerator:a.allDayContent,defaultGenerator:xb,classNameGenerator:a.allDayClassNames,didMount:a.allDayDidMount,willUnmount:a.allDayWillUnmount})}return U(`td`,{className:`fc-list-event-time`},l)}return null}function xb(e){return e.text}var Sb=class extends qg{constructor(){super(...arguments),this.computeDateVars=J(wb),this.eventStoreToSegs=J(this._eventStoreToSegs),this.state={timeHeaderId:vf(),eventHeaderId:vf(),dateHeaderIdRoot:vf()},this.setRootEl=e=>{e?this.context.registerInteractiveComponent(this,{el:e}):this.context.unregisterInteractiveComponent(this)}}render(){let{props:e,context:t}=this,{dayDates:n,dayRanges:r}=this.computeDateVars(e.dateProfile),i=this.eventStoreToSegs(e.eventStore,e.eventUiBases,r);return U(Pm,{elRef:this.setRootEl,elClasses:[`fc-list`,t.theme.getClass(`table`),t.options.stickyHeaderDates===!1?``:`fc-list-sticky`],viewSpec:t.viewSpec},U(p_,{liquid:!e.isHeightAuto,overflowX:e.isHeightAuto?`visible`:`hidden`,overflowY:e.isHeightAuto?`visible`:`auto`},i.length>0?this.renderSegList(i,n):this.renderEmptyMessage()))}renderEmptyMessage(){let{options:e,viewApi:t}=this.context;return U(jm,{elTag:`div`,elClasses:[`fc-list-empty`],renderProps:{text:e.noEventsText,view:t},generatorName:`noEventsContent`,customGenerator:e.noEventsContent,defaultGenerator:Cb,classNameGenerator:e.noEventsClassNames,didMount:e.noEventsDidMount,willUnmount:e.noEventsWillUnmount},e=>U(e,{elTag:`div`,elClasses:[`fc-list-empty-cushion`]}))}renderSegList(e,t){let{theme:n,options:r}=this.context,{timeHeaderId:i,eventHeaderId:a,dateHeaderIdRoot:o}=this.state,s=Tb(e);return U(Ag,{unit:`day`},(e,c)=>{let l=[];for(let n=0;n<s.length;n+=1){let u=s[n];if(u){let s=hp(t[n]),d=o+`-`+s;l.push(U(hb,{key:s,cellId:d,dayDate:t[n],todayRange:c})),u=rg(u,r.eventOrder);for(let t of u)l.push(U(vb,Object.assign({key:s+`:`+t.eventRange.instance.instanceId,seg:t,isDragging:!1,isResizing:!1,isDateSelecting:!1,isSelected:!1,timeHeaderId:i,eventHeaderId:a,dateHeaderId:d},lg(t,c,e))))}}return U(`table`,{className:`fc-list-table `+n.getClass(`table`)},U(`thead`,null,U(`tr`,null,U(`th`,{scope:`col`,id:i},r.timeHint),U(`th`,{scope:`col`,"aria-hidden":!0}),U(`th`,{scope:`col`,id:a},r.eventHint))),U(`tbody`,null,l))})}_eventStoreToSegs(e,t,n){return this.eventRangesToSegs(Qh(e,t,this.props.dateProfile.activeRange,this.context.options.nextDayThreshold).fg,n)}eventRangesToSegs(e,t){let n=[];for(let r of e)n.push(...this.eventRangeToSegs(r,t));return n}eventRangeToSegs(e,t){let{dateEnv:n}=this.context,{nextDayThreshold:r}=this.context.options,i=e.range,a=e.def.allDay,o,s,c,l=[];for(o=0;o<t.length;o+=1)if(s=zm(i,t[o]),s&&(c={component:this,eventRange:e,start:s.start,end:s.end,isStart:e.isStart&&s.start.valueOf()===i.start.valueOf(),isEnd:e.isEnd&&s.end.valueOf()===i.end.valueOf(),dayIndex:o},l.push(c),!c.isEnd&&!a&&o+1<t.length&&i.end<n.add(t[o+1].start,r))){c.end=i.end,c.isEnd=!0;break}return l}};function Cb(e){return e.text}function wb(e){let t=q(e.renderRange.start),n=e.renderRange.end,r=[],i=[];for(;t<n;)r.push(t),i.push({start:t,end:K(t,1)}),t=K(t,1);return{dayDates:r,dayRanges:i}}function Tb(e){let t=[],n,r;for(n=0;n<e.length;n+=1)r=e[n],(t[r.dayIndex]||(t[r.dayIndex]=[])).push(r);return t}$d(`:root{--fc-list-event-dot-width:10px;--fc-list-event-hover-bg-color:#f5f5f5}.fc-theme-standard .fc-list{border:1px solid var(--fc-border-color)}.fc .fc-list-empty{align-items:center;background-color:var(--fc-neutral-bg-color);display:flex;height:100%;justify-content:center}.fc .fc-list-empty-cushion{margin:5em 0}.fc .fc-list-table{border-style:hidden;width:100%}.fc .fc-list-table tr>*{border-left:0;border-right:0}.fc .fc-list-sticky .fc-list-day>*{background:var(--fc-page-bg-color);position:sticky;top:0}.fc .fc-list-table thead{left:-10000px;position:absolute}.fc .fc-list-table tbody>tr:first-child th{border-top:0}.fc .fc-list-table th{padding:0}.fc .fc-list-day-cushion,.fc .fc-list-table td{padding:8px 14px}.fc .fc-list-day-cushion:after{clear:both;content:"";display:table}.fc-theme-standard .fc-list-day-cushion{background-color:var(--fc-neutral-bg-color)}.fc-direction-ltr .fc-list-day-text,.fc-direction-rtl .fc-list-day-side-text{float:left}.fc-direction-ltr .fc-list-day-side-text,.fc-direction-rtl .fc-list-day-text{float:right}.fc-direction-ltr .fc-list-table .fc-list-event-graphic{padding-right:0}.fc-direction-rtl .fc-list-table .fc-list-event-graphic{padding-left:0}.fc .fc-list-event.fc-event-forced-url{cursor:pointer}.fc .fc-list-event:hover td{background-color:var(--fc-list-event-hover-bg-color)}.fc .fc-list-event-graphic,.fc .fc-list-event-time{white-space:nowrap;width:1px}.fc .fc-list-event-dot{border:calc(var(--fc-list-event-dot-width)/2) solid var(--fc-event-border-color);border-radius:calc(var(--fc-list-event-dot-width)/2);box-sizing:content-box;display:inline-block;height:0;width:0}.fc .fc-list-event-title a{color:inherit;text-decoration:none}.fc .fc-list-event.fc-event-forced-url:hover a{text-decoration:underline}`);var Eb={listDayFormat:Db,listDaySideFormat:Db,noEventsClassNames:X,noEventsContent:X,noEventsDidMount:X,noEventsWillUnmount:X};function Db(e){return e===!1?null:Y(e)}var Ob=cv({name:`@fullcalendar/list`,optionRefiners:Eb,views:{list:{component:Sb,buttonTextKey:`list`,listDayFormat:{month:`long`,day:`numeric`,year:`numeric`}},listDay:{type:`list`,duration:{days:1},listDayFormat:{weekday:`long`}},listWeek:{type:`list`,duration:{weeks:1},listDayFormat:{weekday:`long`},listDaySideFormat:{month:`long`,day:`numeric`,year:`numeric`}},listMonth:{type:`list`,duration:{month:1},listDaySideFormat:{weekday:`long`}},listYear:{type:`list`,duration:{year:1},listDaySideFormat:{weekday:`long`}}}}),kb={headerToolbar:!0,footerToolbar:!0,events:!0,eventSources:!0,resources:!0},Ab=j({props:{options:Object},data(){return{renderId:0,customRenderingMap:new Map}},methods:{getApi(){return Mb(this).calendar},buildOptions(e){return{...e,customRenderingMetaMap:Pb(this.$slots),handleCustomRendering:Mb(this).handleCustomRendering}}},render(){let e=[];for(let t of this.customRenderingMap.values())e.push(Ga(jb,{key:t.id,customRendering:t}));return Ga(`div`,{attrs:{"data-fc-render-id":this.renderId}},Ga(N,e))},mounted(){let e=new $_;Mb(this).handleCustomRendering=e.handle.bind(e);let t=this.buildOptions(this.options),n=new jy(this.$el,t);Mb(this).calendar=n,n.render(),e.subscribe(e=>{this.customRenderingMap=e,this.renderId++,Mb(this).needCustomRenderingResize=!0})},beforeUpdate(){this.getApi().resumeRendering()},updated(){Mb(this).needCustomRenderingResize&&(Mb(this).needCustomRenderingResize=!1,this.getApi().updateSize())},beforeUnmount(){this.getApi().destroy()},watch:Nb()}),jb=j({props:{customRendering:Object},render(){let e=this.customRendering,t=typeof e.generatorMeta==`function`?e.generatorMeta(e.renderProps):e.generatorMeta;return Ga(rr,{to:e.containerEl},t)}});function Mb(e){return e}function Nb(){let e={options:{deep:!0,handler(e){let t=this.getApi();t.pauseRendering();let n=this.buildOptions(e);t.resetOptions(n),this.renderId++}}};for(let t in kb)e[`options.${t}`]={deep:!0,handler(e){if(e!==void 0){let n=this.getApi();n.pauseRendering(),n.resetOptions({[t]:e},[t]),this.renderId++}}};return e}function Pb(e){let t={};for(let n in e)t[Fb(n)]=e[n];return t}function Fb(e){return e.split(`-`).map((e,t)=>t?Ib(e):e).join(``)}function Ib(e){return e.charAt(0).toUpperCase()+e.slice(1)}var Lb=Ab,Rb=j({__name:`PlanningCalendarComponent`,emits:[`activity-click`],setup(e,{emit:t}){let n=t,r=Object.fromEntries(ou.map(e=>[e.id,e])),i=Qt(null),a=Qt(!1),o=Qt(`dayGridMonth`),s=Wa(()=>su.map(e=>({title:e.name,start:e.date,extendedProps:{activity:e}}))),c=Wa(()=>({plugins:[mb,Ob],initialView:`dayGridMonth`,locales:[wu],firstDay:1,aspectRatio:a.value?1:2.5,headerToolbar:a.value?{left:`title`,right:`prev,next`}:{left:`title`,right:`prev today next`},showNonCurrentDates:!1,events:s.value,displayEventTime:!1,listDaySideFormat:!1,eventContent(e){let t=e.event.extendedProps.activity.tags??[],n=(e.event.extendedProps.activity.programs?.map(e=>r[e])??[]).map(e=>`<span class="px-1 mr-1 rounded-md ${cu[e.tagColor]}">
            ${e.name}
          </span>`).join(``),i=t.map(e=>`<span class="px-1 rounded-md mr-1 text-xs ${cu[e.color]}">
            ${e.label}
          </span>`).join(``);return a.value?{html:`
        <div class="m-1 text-xs">
          <div class="font-bold">
            ${e.event.title}
          </div>
        </div>
      `}:{html:`
        <div class="m-1 whitespace-normal">
          <div class="flex">
            ${n}
          </div>
          <div class="font-bold">
            ${e.event.title}
          </div>
         <div class="flex">
          ${i}
          </div>
        </div>
      `}},eventDidMount(e){let t=e.event.extendedProps.activity.duration,n=e.event.extendedProps.activity.distance,r=e.event.extendedProps.activity.description,i=[t?`Durée : ${uu(t)}`:``,n?`Distance : ${n} km`:``,r?`\n${r}`:``].filter(Boolean).join(`
`);i&&(e.el.title=i)},eventClick(e){n(`activity-click`,e.event.extendedProps.activity)}}));Sr(()=>{let e=window.matchMedia(`(max-width: 1024px)`);a.value=e.matches,o.value=a.value?`listMonth`:`dayGridMonth`;let t=i.value?.getApi();t&&t.changeView(o.value),e.addEventListener(`change`,e=>{a.value=e.matches,l(e.matches?`listMonth`:`dayGridMonth`)})});function l(e){let t=i.value?.getApi();t&&(o.value=e,t.changeView(e))}return(e,t)=>(P(),oa(A(Lb),{ref_key:`calendarRef`,ref:i,options:c.value},null,8,[`options`]))}}),zb=j({__name:`PlanningView`,setup(e){let t=Qt(null);return(e,n)=>(P(),F(N,null,[L(Rb,{onActivityClick:n[0]||=e=>t.value=e}),t.value?(P(),oa(Cu,{key:0,activity:t.value,onClose:n[1]||=e=>t.value=null},null,8,[`activity`])):ga(``,!0)],64))}}),Bb={class:`flex justify-center`},Vb=[`src`,`alt`],Hb={class:`mt-2 md:mt-3 flex-1 flex items-center justify-center text-center`},Ub={class:`text-subheading line-clamp-2`},Wb=j({__name:`BookCardComponent`,props:{book:{}},emits:[`click`],setup(e,{emit:t}){let n=t;return(t,r)=>(P(),F(`div`,{class:`card-hover rounded-xl p-2 md:p-3 cursor-pointer md:hover:scale-105 transition flex flex-col h-full`,onClick:r[0]||=t=>n(`click`,e.book)},[I(`div`,Bb,[I(`img`,{src:e.book.cover,alt:e.book.title,class:`w-full aspect-2/3 object-cover rounded-md`},null,8,Vb)]),I(`div`,Hb,[I(`h3`,Ub,D(e.book.title),1)])]))}}),Gb={class:`flex gap-1 text-yellow-400 text-subheading`},Kb={key:0},qb={key:1},Jb={key:2,class:`text-gray-400`},Yb=j({__name:`StarRatingComponent`,props:{rating:{}},setup(e){let t=e=>{let t=[];for(let n=0;n<5;n++){let r=e-n;r>=1?t.push(`full`):r>=.5?t.push(`half`):t.push(`empty`)}return t};return(n,r)=>(P(),F(`div`,Gb,[(P(!0),F(N,null,M(t(e.rating),(e,t)=>(P(),F(`span`,{key:t},[e===`full`?(P(),F(`span`,Kb,`★`)):e===`half`?(P(),F(`span`,qb,` ½`)):(P(),F(`span`,Jb,`☆`))]))),128))]))}}),Xb={class:`flex flex-col items-center text-center mb-4`},Zb=[`src`,`alt`],Qb={class:`text-heading`},$b={class:`flex items-center gap-2`},ex={class:`whitespace-pre-line`},tx={class:`flex justify-end`},nx=j({__name:`BookModalComponent`,props:{book:{}},emits:[`close`],setup(e,{emit:t}){let n=t;return Sr(()=>{document.body.style.overflow=`hidden`}),Er(()=>{document.body.style.overflow=``}),(t,r)=>(P(),F(`div`,{class:`fixed inset-0 flex items-center justify-center z-200 backdrop-blur-sm bg-blur p-4`,onClick:r[2]||=e=>n(`close`)},[I(`div`,{class:`card p-4 md:p-6 rounded-xl md:max-w-2xl max-h-full overflow-y-auto space-y-2`,onClick:r[1]||=Po(()=>{},[`stop`])},[I(`div`,Xb,[I(`img`,{src:e.book.cover,alt:e.book.title,class:`w-32 md:w-60 h-auto rounded-sm`},null,8,Zb),I(`h2`,Qb,D(e.book.title),1)]),I(`p`,null,[r[3]||=I(`strong`,null,`Auteur :`,-1),ma(` `+D(e.book.author),1)]),I(`p`,null,[r[4]||=I(`strong`,null,`Pages :`,-1),ma(` `+D(e.book.pageCount),1)]),I(`p`,null,[r[5]||=I(`strong`,null,`Temps de lecture :`,-1),ma(` `+D(A(uu)(e.book.readingTime)),1)]),I(`div`,$b,[r[6]||=I(`strong`,null,`Note :`,-1),L(Yb,{rating:e.book.rating},null,8,[`rating`])]),r[7]||=I(`div`,{class:`h-px separator`},null,-1),I(`p`,ex,D(e.book.summary),1),I(`div`,tx,[I(`button`,{onClick:r[0]||=e=>n(`close`),class:`button px-4 py-2 rounded`},`Fermer`)])])]))}}),rx={class:`flex w-fit items-center h-9 rounded overflow-hidden switch`},ix=[`onClick`],ax=j({__name:`SwitchComponent`,props:{modelValue:{},options:{}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=t,r=e=>{n(`update:modelValue`,e)};return(t,n)=>(P(),F(`div`,rx,[(P(!0),F(N,null,M(e.options,t=>(P(),F(`button`,{key:t.value,class:ye([`px-4 py-2`,[e.modelValue===t.value?`switch-option-active`:`switch-option`]]),onClick:e=>r(t.value)},D(t.label),11,ix))),128))]))}}),ox={class:`w-full overflow-x-auto`},sx={class:`w-full min-w-150 border-collapse`},cx=[`onClick`],lx={key:0},ux={key:1,class:`opacity-30`},dx=[`onClick`],fx=j({__name:`TableComponent`,props:{columns:{},data:{},sortField:{},sortDirection:{}},emits:[`sort`,`row-click`],setup(e,{emit:t}){let n=t,r=(e,t)=>{t&&n(`sort`,e)};return(t,i)=>(P(),F(`div`,ox,[I(`table`,sx,[I(`thead`,null,[I(`tr`,null,[(P(!0),F(N,null,M(e.columns,t=>(P(),F(`th`,{key:String(t.field),class:`py-2 md:py-3 px-2 md:px-3 cursor-pointer select-none border card whitespace-nowrap`,onClick:e=>r(t.field,t.sortable)},[ma(D(t.label)+` `,1),e.sortField===t.field?(P(),F(`span`,lx,D(e.sortDirection===`asc`?`▲`:`▼`),1)):t.sortable?(P(),F(`span`,ux,`⇅`)):ga(``,!0)],8,cx))),128))])]),I(`tbody`,null,[(P(!0),F(N,null,M(e.data,r=>(P(),F(`tr`,{key:JSON.stringify(r),class:`hover-primary`,onClick:e=>n(`row-click`,r)},[(P(!0),F(N,null,M(e.columns,e=>(P(),F(`td`,{key:String(e.field),class:`py-2 px-2 md:px-3 card-reverse whitespace-nowrap`},[Ir(t.$slots,String(e.field),{value:r[e.field],row:r},()=>[ma(D(e.format?e.format(r[e.field],r):r[e.field]),1)])]))),128))],8,dx))),128))])])]))}});function px(e){let t=Qt(null),n=Qt(null),r=e=>{if(t.value!==e){t.value=e,n.value=`asc`;return}if(n.value===`asc`){n.value=`desc`;return}t.value=null,n.value=null},i=e=>{if(e==null||e===``)return 1/0;if(typeof e==`number`)return e;if(typeof e==`string`){let t=new Date(e);return isNaN(t.getTime())?e.toLowerCase():t.getTime()}return String(e)};return{sortField:t,sortDirection:n,setSort:r,sortedData:Wa(()=>!t.value||!n.value?e:[...e].sort((e,r)=>{let a=i(e[t.value]),o=i(r[t.value]);return a<o?n.value===`asc`?-1:1:a>o?n.value===`asc`?1:-1:0}))}}var mx=Object.assign({"/src/assets/images/books-cover/abzalon.jpg":`/site-web/assets/abzalon-DhmnlarZ.jpg`,"/src/assets/images/books-cover/affaire_crystal_singer.jpg":`/site-web/assets/affaire_crystal_singer-DmQHgITx.jpg`,"/src/assets/images/books-cover/alcatraz.jpg":`/site-web/assets/alcatraz-DcxPfyN7.jpg`,"/src/assets/images/books-cover/ange_de_la_nuit.jpg":`/site-web/assets/ange_de_la_nuit-D9tRSZWr.jpg`,"/src/assets/images/books-cover/assassin_royal.jpg":`/site-web/assets/assassin_royal-B_3D0KdR.jpg`,"/src/assets/images/books-cover/babel.jpg":`/site-web/assets/babel-B4DX7_NS.jpg`,"/src/assets/images/books-cover/dix_mille_portes_de_january.jpg":`/site-web/assets/dix_mille_portes_de_january-DtdlvK4w.jpg`,"/src/assets/images/books-cover/dune.jpg":`/site-web/assets/dune-DH3kj-_J.jpg`,"/src/assets/images/books-cover/fondation.jpg":`/site-web/assets/fondation-B-C92htw.jpg`,"/src/assets/images/books-cover/grand_quand.jpg":`/site-web/assets/grand_quand-D9iNdQrX.jpg`,"/src/assets/images/books-cover/le_sorceleur_1.jpg":`/site-web/assets/le_sorceleur_1-C05UWPYs.jpg`,"/src/assets/images/books-cover/le_vieil_homme_et_la_guerre.jpg":`/site-web/assets/le_vieil_homme_et_la_guerre-DXEfgbuM.jpg`,"/src/assets/images/books-cover/les_furtifs.jpg":`/site-web/assets/les_furtifs-CFkPS0-h.jpg`,"/src/assets/images/books-cover/les_meurtres_de_molly_southbourne.jpg":`/site-web/assets/les_meurtres_de_molly_southbourne-D2YQN9Mq.jpg`,"/src/assets/images/books-cover/lux.jpg":`/site-web/assets/lux-D4XEVmBu.jpg`,"/src/assets/images/books-cover/ministere_du_futur.jpg":`/site-web/assets/ministere_du_futur-BsTYTijT.jpg`,"/src/assets/images/books-cover/morsure_des_roses.jpg":`/site-web/assets/morsure_des_roses-CS2wDd6P.jpg`,"/src/assets/images/books-cover/oeil_du_serpent.jpg":`/site-web/assets/oeil_du_serpent-B358r9ER.jpg`,"/src/assets/images/books-cover/point_zero.jpg":`/site-web/assets/point_zero-C33-FpFN.jpg`,"/src/assets/images/books-cover/prime_time.jpg":`/site-web/assets/prime_time-f3--y6BP.jpg`,"/src/assets/images/books-cover/silo.jpg":`/site-web/assets/silo-BrvJRLui.jpg`,"/src/assets/images/books-cover/the_great_library_of_tomorrow.jpg":`/site-web/assets/the_great_library_of_tomorrow-BTK24eLw.jpg`,"/src/assets/images/books-cover/une_ombre_dans_la_braise.jpg":`/site-web/assets/une_ombre_dans_la_braise-CMdnsNZA.jpg`});function Q(e){return mx[`/src/assets/images/books-cover/${e}.jpg`]??mx[`/src/assets/images/books-cover/default.png`]}var hx=[{title:`Lux`,author:`Maxime CHATTAM`,pageCount:496,readingTime:537,rating:4,cover:Q(`lux`),summary:`Les scientifiques comme les religieux ne peuvent expliquer ce qu'elle est ni d'où elle vient.
Elle va transformer pour toujours le quotidien du monde entier, en particulier l'existence d'une mère et de sa fille.
Tout en posant la question qui nous obsède tous...
Nos vies ont-elles un sens ?`},{title:`La morsure des roses`,author:`Christophe GUILLEMAIN`,pageCount:276,readingTime:294,rating:2.5,cover:Q(`morsure_des_roses`),summary:`Caelynn, la plus jeune fille du dieu Ur-Orio, a passé son enfance sur le mont Eremion avec ses quatre sœurs, isolée du reste de la civilisation. Lorsque ses deux aînées assassinent brutalement leur précepteur, Caelynn s'enfuit avec Riveline, la plus vulnérable des cinq. Ensemble, elles tentent de trouver leur place dans ce nouveau monde, mais leurs aspirations divergent et leurs chemins se séparent. Des années plus tard, apprenant que sa sœur, devenue reine, est sur le point d'accoucher, Caelynn décide de la rejoindre pour la mettre en garde face à la menace de leurs aînées immortelles, prêtes à tout pour empêcher l'enfant de naître.
Alors que les préparatifs des célébrations à la gloire de l'héritier battent leur plein, Caelynn doit définir son rôle dans la tragédie à venir, entre intrigues, complots et sombres vengeances. Car dans l'ombre gigantesque de leur divin père, il ne reste aux cinq filles illégitimes d'Ur-Orio, enfin réunies, qu'une seule voie possible : s'affranchir du passé… ou périr.`},{title:`L'affaire Crystal Singer`,author:`Ethan CHATAGNIER`,pageCount:266,readingTime:346,rating:4,cover:Q(`affaire_crystal_singer`),summary:`C'est en 1896 que l'Humanité observe les premières inscriptions extraterrestres gravées sur la surface de Mars : un problème mathématique enfantin à laquelle la Terre ne tarde pas à répondre. Dès lors s'engage un dialogue à coups d'immenses équations, de plus en plus ardues. Mais les échanges prennent fin dans les années 30 quand une équation sur la relativité met en défaut même Albert Einstein.
Trente ans plus tard, un groupe d'étudiants en mathématiques du MIT se rend dans le désert de l'Arizona. Une jeune femme brillante, Crystal Singer, propose une solution. Et aussitôt la communication avec Mars reprend, sous la forme d'une équation encore plus complexe que la précédente. Les cinq étudiants deviennent célèbres et Crystal disparaît, laissant derrière elle son petit-ami Rick, inconsolable. Et beaucoup de questions.
Quand Rick part enfin à la recherche de Crystal, il ignore à quel point sa vie va en être bouleversée.`},{title:`Le Grand Quand`,author:`Alan MOORE`,pageCount:366,readingTime:509,rating:3,cover:Q(`grand_quand`),summary:`Londres, 1949. Jeune homme désargenté et aspirant écrivain, Dennis Knuckleyard vit et travaille dans une librairie d'occasion. Un jour, sa patronne l'envoie chercher des livres rares chez un étrange bibliophile... où il découvre que l'un de ces ouvrages ne peut exister : il s'agit d'un texte imaginaire figurant dans un roman, lui, bien réel.
Il provient de l'autre Londres, le Grand Quand, une version de la ville située au-delà du Temps où tous les aspects de son histoire, depuis ses origines jusqu'à sa disparition, se manifestent. Là, les époques se mélangent, rêves et réalités se fondent, et des notions telles que le Crime et la Poésie s'incarnent en des êtres terrifiants et merveilleux. Et si Dennis ne rapporte pas le livre, c'est la mort qui l'attend.
Ainsi débute son périple dans les bas-fonds occultes de la ville, où il rencontre une tribu excentrique de sorciers et de gangsters, ainsi que Grace Shilling, une prostituée qui accepte de l'aider ; le prince Monolulu, un pronostiqueur hippique se prétendant prince abyssinien ; ou encore Jack Spot, un truand impitoyable régnant sur la pègre. Mais dans le Grand Quand, Dennis se retrouve au coeur d'une série d'événements explosifs, qui risquent de changer à jamais les deux Londres...`},{title:`The great library of tomorrow - Le livre de la sagesse`,author:`Rosalia AGUILAR SOLACE`,pageCount:465,readingTime:489,rating:4,cover:Q(`the_great_library_of_tomorrow`),summary:`Cela fait des siècles qu'Hélia sert dans la Grande Bibliothèque de Tomorrow. C'est un lieu étrange et fascinant, dans lequel des portails magiques donnent accès aux nombreux royaumes de Paperworld. Hélia est une des rares élues qui incarnent et protègent l'humanité au sein de l'établissement. Tout bascule lorsqu'elle est attaquée avec son partenaire Xavier par l'Homme Cendre, lors d'un de leurs voyages. Dans une tentative désespérée, il se sacrifie pour lui laisser le temps d'avertir les autres sages de la menace... Car l'Homme Cendre semble bien décidé à s'en prendre à la Bibliothèque. Mais à son retour, le Livre de la Sagesse qui d'habitude guide Hélia est devenu silencieux...
Y'a-t-il encore un espoir pour éviter le pire ?`},{title:`Prime Time`,author:`Maxime CHATTAM`,pageCount:538,readingTime:591,rating:4.5,cover:Q(`prime_time`),summary:`Pendant que des millions de téléspectateurs regardent le journal télévisé de 20 h sur la première chaîne nationale, un homme masqué, à la voix déformée, prend en otage le présentateur vedette.
Si le direct est coupé, il le tue. Alors que le GIGN, le procureur, les politiciens et la direction de la chaîne s'agitent en régie, un jeu de manipulation démarre entre le négociateur et le preneur d'otage. `},{title:`L'ange de la nuit - La voie des ombres`,author:`Brent WEEKS`,pageCount:496,readingTime:779,rating:5,cover:Q(`ange_de_la_nuit`),summary:`Le tueur parfait n'a pas d'amis, il n'a que des cibles.
Pour Durzo Blint, l'assassinat est un art et il est l'artiste le plus accompli de la cité, grâce à des talents secrets hérités de la nuit des temps.
Pour Azoth, survivre est une lutte de tous les instants. Le petit rat de la guilde a appris à juger les gens d'un seul coup d'œil et à prendre des risques,comme proposer à Durzo Blint de devenir son apprenti.
Mais pour être accepté, il doit commencer par abandonner son ancienne vie, changer d'identité, aborder un monde d'intrigues politiques, d'effroyables dangers et de magies étranges, et sacrifier ce qui lui est le plus précieux...`},{title:`Une ombre dans la braise`,author:`Jennifer L. ARMENTROUT`,pageCount:790,readingTime:922,rating:2,cover:Q(`une_ombre_dans_la_braise`),summary:`Seraphena Mierel n'a jamais été maîtresse de son destin. Afin d'honorer un pacte passé par son aïeul pour sauver le royaume, elle doit abandonner sa vie pour devenir la Consort de Nyktos, l'Originel de la Mort. Mais sa véritable destinée est le secret le mieux gardé de Lasania : depuis son plus jeune âge, elle s'entraîne pour devenir l'assassin parfait, l'arme suprême qui pourra éliminer l'Originel de la Mort. Si elle échoue, elle condamne son royaume à la destruction.
Tout était parfaitement planifié... jusqu'à Nyktos. Jusqu'à ce qu'il éveille en elle une passion qu'elle ne s'était jamais permis de ressentir pour personne, et encore moins pour lui.
Mais Sera ne doit pas oublier qui elle est : Élue, Consort, meurtrière. Sa vie et son cœur ne lui ont jamais appartenu...`},{title:`Le ministère du futur`,author:`Kim STANLEY ROBINSON`,pageCount:539,readingTime:751,rating:5,cover:Q(`ministere_du_futur`),summary:`Établi en 2025, l'objectif de la nouvelle organisation était simple : plaider pour les générations à venir du monde et protéger toutes les créatures vivantes, présentes et futures. Il fut vite surnommé « le Ministère du Futur ».`},{title:`Le Sorceleur 1 - Le dernier vœu`,author:`Andrzej SAPKOWSKI`,pageCount:304,readingTime:429,rating:4,cover:Q(`le_sorceleur_1`),summary:`Geralt de Riv est un homme inquiétant, un mutant devenu le parfait assassin grâce à la magie et à un long entraînement. En ces temps obscurs, ogres, goules et vampires pullulent, et les magiciens sont des manipulateurs experts. Contre ces menaces, il faut un tueur à gages à la hauteur, et Geralt est plus qu'un guerrier ou un mage. C'est un sorceleur.
Au cours de ses aventures, il rencontrera une magicienne capricieuse aux charmes vénéneux, un troubadour paillard au grand coeur... et, au terme de sa quête, peut-être réalisera-t-il son dernier voeu : retrouver son humanité perdue.`},{title:`Le vieil homme et la guerre`,author:`John SCALZI`,pageCount:372,readingTime:372,rating:4.5,cover:Q(`le_vieil_homme_et_la_guerre`),summary:`“J'ai fait deux choses le jour de mon soixante-quinzième anniversaire. Je suis allé sur la tombe de ma femme et je me suis engagé.”
À soixante-quinze ans, l'âge minimum requis, John Perry n'est pas le seul à intégrer les Forces de défense coloniale, le seul ticket pour les étoiles, mais sans retour. Plus rien ne le retient sur Terre. Combien d'années de vie peut-il encore espérer ?
En revanche, s'engager, c'est défendre la Terre, protéger l'expansion de l'humanité dans les étoiles, retrouver une seconde jeunesse et, à l'issue du service, obtenir le statut de colon sur une planète nouvelle. Sur Terre, nul ne sait ce qu'il advient de ces recrues à part qu'on leur promet une guerre sans merci contre la myriade d'espèces intelligentes qui se partagent un “espace vital” interstellaire beaucoup trop étroit. John Perry devient donc soldat. Avec son nouveau statut commencent les révélations, inimaginables.`},{title:`Dune`,author:`Frank HERBERT`,pageCount:818,readingTime:972,rating:4.5,cover:Q(`dune`),summary:`Sur Dune, la planète des sables, germe l'épice qui donne longévité et prescience. À cause de l'épice, tout l'empire galactique du Padishah Shaddam IV tourne autour de Dune, âprement convoitée pour les nobles maisons du Landsraad et la Guilde des Navigateurs.
Leto Atreides, Duc et Cousin de l'Empereur, a reçu Dune en fief. Pour peu de temps. En 10191, il meurt assassiné. Mais son fils Paul, avec sa mère, trouve asile dans les repaires du peuple Fremen, indompté, invaincu, la lie de Dune pour certains, le sel de la terre pour d'autres. Paul grandit dans le désert et forge l'arme de sa vengeance.
Mais ne va-t-il pas dépasser son but, lancer les légions Fremen en une effroyable croisade ? Il a, dit-on, le pouvoir de connaître l'avenir. Aura-t-il celui de l'éviter ?`},{title:`L'assassin royal 1`,author:`Robin HOBB`,pageCount:502,readingTime:773,rating:4.5,cover:Q(`assassin_royal`),summary:`Au château de Castelcerf le roi Subtil Loinvoyant règne sur les Six Duchés ; il est aidé dans sa lourde tâche par son fils Chevalerie qui, comme son père et tous les nobles du royaume, porte le nom de la qualité que ses parents espéraient le voir développer. Ainsi le frère du Roi-servant s'appelle-t-il Vérité et leur demi-frère, né d'un second lit, Royal. Suite à une aventure restée inconnue de tous, Chevalerie donne à la lignée un nouveau descendant : un bâtard, dont la simple existence va bouleverser le fragile équilibre qu'avait établi le roi pour contrôler ses turbulents fils. Ce héros malgré lui, nommé Fitz, voit son avenir s'assombrir au fil du temps. Alors que les autres enfants ont déjà leur place à la cour et dans ses intrigues, lui devra la mériter et servir la couronne en devenant ce que personne ne voulait être : l'Assassin royal. Au service de son roi, il apprendra les poisons, le meurtre et la trahison...`},{title:`Abzalon`,author:`Pierre BORDAGE`,pageCount:488,readingTime:636,rating:5,cover:Q(`abzalon`),summary:`Les jours d'une très lointaine planète, Ester, sont comptés. Seul espoir pour les estériens  découvrir un autre monde habitable quelque part dans le cosmos.
Un voyage de plusieurs dizaines d'années à bord d'un gigantesque vaisseau spatial : L'Estérion.
À bord, passagers malgré eux : 5 000 deks, anciens prisonniers du plus terrible des bagnes, et 5 000 Kroptes, les derniers survivants d'un peuple pacifique et religieux du sud d'Ester, aujourd'hui décimé. Au centre du vaisseau, censés réguler les humeurs des passagers et les empêcher de se rencontrer : des moines de l'Église monclale, dont certains semblent décidés à ce qu'aucun des passagers n'arrive jamais à bon port.
Mais c'est sans compter sur la présence inopinée à bord d'une forme de vie mystérieuse, que l'on croyait disparue depuis longtemps... `},{title:`Point zéro`,author:`Antoine TRACQUI`,pageCount:1138,readingTime:1215,rating:5,cover:Q(`point_zero`),summary:`1938. Italie. Dans les rues de Palerme, un jeune fuyard tente d'échapper à la police secrète de Mussolini. A sa main, une mallette dont le contenu semble exciter bien des convoitises... 1944. Etats-Unis. Sur une route poussiéreuse du Middle West, trois hommes d'exception jettent les bases d'un projet qui pourrait bien changer l'issue de la guerre. De nos jours. Caleb McKay, un ex-SAS reconverti dans les missions de sauvetage à risque maximal, est recruté par un milliardaire excentrique pour rejoindre un lieu bien précis du littoral Antarctique où, quelques jours auparavant, un satellite espion a fait une incroyable découverte.
Très loin de là, au fin fond de la Russie, un vieil homme interrompt prématurément sa partie de chasse pour se mettre lui aussi en route... Des tréfonds du sous-sol africain aux pentes de l'Etna en passant par les côtes désolées du continent austral s'enclenche une course contre la mort à la recherche d'un des secrets les mieux gardés de l'Histoire.`},{title:`Fondation - Le cycle de Fondation 1`,author:`Isaac ASIMOV`,pageCount:390,readingTime:369,rating:4,cover:Q(`fondation`),summary:`En ce début de treizième millénaire, l'Empire n'a jamais été aussi puissant, aussi étendu à travers toute la Galaxie. C'est dans sa capitale, Trantor, que l'éminent savant Hari Seldon invente la psychohistoire, une science nouvelle permettant de prédire l'avenir. Grâce à elle, Seldon prévoit l'effondrement de l'Empire d'ici cinq siècles, suivi d'une ère de ténèbres de trente mille ans. Réduire cette période à mille ans est peut-être possible, à condition de mener à terme son projet : la Fondation, chargée de rassembler toutes les connaissances humaines. Une entreprise visionnaire qui rencontre de nombreux et puissants détracteurs…`},{title:`Babel`,author:`Rebecca F. KUANG`,pageCount:746,readingTime:976,rating:5,cover:Q(`babel`),summary:`Traduttore, traditore : un acte de traduction est toujours un acte de trahison
1828. Un jeune orphelin chinois est recueilli à Canton par un professeur et conduit à Londres. Rebaptisé Robin Swift, le jeune garçon consacre ses journées à l'étude des langues dans l'optique d'intégrer le prestigieux Institut royal de traduction de l'Université d'Oxford, plus connu sous le nom de Babel. Berceau de l'argentogravure, les étudiants y exploitent le sens perdu des mots à l'aide de barres d'argent enchantées.
Dès ses premiers jours à Oxford, Robin prend conscience que ces travaux confèrent à l'Empire britannique une puissance inégalée et servent sa soif de colonisation, au détriment des classes défavorisées de la société et de ses territoires. Servir Babel revient donc à trahir sa patrie d'origine. Peut-il espérer changer Babel de l'intérieur ? Ou devra-t-il sacrifier ses rêves pour faire tomber cette institution ?`},{title:`L'œuvre du serpent`,author:`Norman JANGOT`,pageCount:487,readingTime:585,rating:3.5,cover:Q(`oeil_du_serpent`),summary:`Paris est en ruine à la suite d'une catastrophe planétaire. Alors que la reconstruction est au coeur de toutes les préoccupations, des individus développent une étrange faculté, provoquée par l'onde de choc : celle d'interpréter les coïncidences du quotidien et de déchiffrer les signes. Certains de ces êtres hors normes, baptisés les Pythons, sont recrutés par la police pour traquer les criminels avec une efficacité redoutable. Mais lorsque l'un de ces Pythons décide de prendre ses pairs à leur propre piège, c'est toute la société, déjà sur le fil, qui vacille. À moins qu'un ancien Serpent au flair légendaire, Nathaniel Loppe, disparu des radars après un terrible accident, ne reprenne du service pour pister ce serial killer à travers le dédale d'une capitale éventrée. Lui à qui aucune enquête n'a jamais résisté va être confronté à une vérité à laquelle nul n'est préparé.`},{title:`Silo`,author:`Hugh HOWEY`,pageCount:732,readingTime:835,rating:5,cover:Q(`silo`),summary:`Dans un futur post-apocalyptique indéterminé, quelques milliers de survivants ont établi une société dans un silo souterrain de 144 étages. Les règles de vie sont strictes. Pour avoir le droit de faire un enfant, les couples doivent s'inscrire à une loterie. Mais les tickets de naissance des uns ne sont redistribués qu'en fonction de la mort des autres.
Les citoyens qui enfreignent la loi sont envoyés en dehors du silo pour y trouver la mort au contact d'un air toxique. Ces condamnés doivent, avant de mourir, nettoyer à l'aide d'un chiffon de laine les capteurs qui retransmettent des images de mauvaise qualité du monde extérieur sur un grand écran, à l'intérieur du silo.
Ces images rappellent aux survivants que ce monde est assassin. Mais certains commencent à penser que les dirigeants de cette société enfouie mentent sur ce qui se passe réellement dehors et doutent des raisons qui ont conduit ce monde à la ruine.`},{title:`Les furtifs`,author:`Alain DAMASIO`,pageCount:917,readingTime:1362,rating:3,cover:Q(`les_furtifs`),summary:`Ils sont là, parmi nous, jamais où tu regardes, à circuler dans les angles morts de nos quotidiens. On les appelle les furtifs. Une légende ? Un fantasme ? Plutôt l'inverse : des êtres de chair et de sons, aux facultés inouïes de métamorphoses, qui nous ouvrent la possibilité précieuse, à nous autres humains, de renouer avec le vivant. En nous et hors de nous, sous toutes ses formes et de toutes nos forces.
Dans nos villes privatisées et sentientes, où rien ne se perd, ils restent les seuls à ne pas laisser de traces. Nous, les citoyens-clients, la bague au doigt, couvés par nos Intelligences Amies, nous tissons la soie de nos cocons numériques en travaillant à désigner un produit de très grande consommation : être soi. Dans ce capitalisme insidieux, à la misanthropie molle – féroce pour ceux qui s'en défient -, l'aliénation n'a même plus à être imposée, elle est devenue un « self-serf service ». Et tu penses y échapper ?`},{title:`Les dix mille portes de January`,author:`Alix E. HARROW`,pageCount:511,readingTime:611,rating:4,cover:Q(`dix_mille_portes_de_january`),summary:`Imaginez qu'un jour, au milieu de nulle part, vous trouviez une porte. Et que celle-ci ouvre sur un monde inconnu. Un monde parallèle, d'où viendront votre destin, votre passé et votre futur.
January Ruddy, la découvreuse de portes, est une curiosité en elle-même : orpheline, gardée comme un objet précieux dans un manoir rempli d'autres objets précieux, une vie en lambeaux, pleine de trous. Elle trouve un jour un livre fascinant, tout imprégné du parfum de l'aventure, qui relate l'étrange histoire des dix mille portes secrètes, celle du monde de l'Écrit. Une histoire semée d'embûches, mais si étroitement tressée à la sienne. Car January ne le sait pas encore, mais tout ce qui s'écrit devient vrai.`},{title:`Alcatraz contre les infâmes bibliothécaires`,author:`Brandon SANDERSON`,pageCount:522,readingTime:487,rating:1,cover:Q(`alcatraz`),summary:`Alcatraz Smedry n'est pas un garçon chanceux : orphelin au prénom improbable, il excelle dans l'art de tout casser, ce qui a le don de lasser ses familles d'accueil.
Mais sa vie bascule le jour de ses treize ans : il reçoit un mystérieux sac de sable de la part de ses défunts parents et découvre l'existence de son grand-père un peu dingue, qui l'embarque aussitôt dans une folle aventure afin de sauver le monde des infâmes Bibliothécaires !`},{title:`Les meurtres de Molly Southbourne`,author:`Tade THOMPSON`,pageCount:99,readingTime:88,rating:5,cover:Q(`les_meurtres_de_molly_southbourne`),summary:`Molly est frappée par la pire des malédictions. Aussi les règles sont-elles simples, et ses parents les lui assènent depuis son plus jeune âge. Si tu vois une fille qui te ressemble, cours et bas-toi. Ne saigne pas. Si tu saignes, une compresse, le feu, du détergent. Si tu trouves un trou, va chercher tes parents. Molly se les récite souvent. Quand elle s'ennuie, elle se surprend à les répéter sans l'avoir voulu... Et si elle ignore d'où lui vient cette terrible affliction, elle n'en connaît en revanche que trop le prix. Celui du sang.`}],gx={class:`px-4 md:px-0 space-y-4`},_x={class:`flex flex-col md:flex-row md:items-center md:justify-between`},vx={class:`text-main-heading`},yx={key:1,class:`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4`},bx=j({__name:`BooksView`,setup(e){let t=[{label:`Titre`,field:`title`,sortable:!0},{label:`Auteur`,field:`author`,sortable:!0},{label:`Pages`,field:`pageCount`,sortable:!0},{label:`Temps`,field:`readingTime`,sortable:!0,format:uu},{label:`Note`,field:`rating`,sortable:!0,format:du}],n=[{label:`Grille`,value:`grid`},{label:`Tableau`,value:`table`}],r=Qt(null),i=Qt(`grid`),{sortField:a,sortDirection:o,setSort:s,sortedData:c}=px(hx),l=e=>{r.value=e};return(e,u)=>(P(),F(`div`,gx,[I(`div`,_x,[I(`h1`,vx,`Toutes les lectures (`+D(A(hx).length)+`)`,1),L(ax,{modelValue:i.value,"onUpdate:modelValue":u[0]||=e=>i.value=e,options:n,class:`mb-4 md:mb-0`},null,8,[`modelValue`])]),i.value===`table`?(P(),oa(fx,{key:0,columns:t,data:A(c),"sort-field":A(a),"sort-direction":A(o),onSort:A(s),onRowClick:l},null,8,[`data`,`sort-field`,`sort-direction`,`onSort`])):(P(),F(`div`,yx,[(P(!0),F(N,null,M(A(c),e=>(P(),oa(Wb,{key:e.title,book:e,onClick:l},null,8,[`book`]))),128))])),r.value?(P(),oa(nx,{key:2,book:r.value,onClose:u[1]||=e=>r.value=null},null,8,[`book`])):ga(``,!0)]))}}),xx=[`href`],Sx={class:`w-full md:w-1/2`},Cx={class:`aspect-video max-h-64 w-full flex overflow-hidden`},wx=[`src`,`alt`],Tx={class:`flex-1 flex-col`},Ex={class:`text-heading mb-2`},Dx={class:`whitespace-pre-line`},Ox=j({__name:`DndAdventureComponent`,props:{dndAdventure:{},reverse:{type:Boolean}},setup(e){return(t,n)=>(P(),F(`a`,{href:e.dndAdventure.notionUrl,target:`_blank`,class:ye([`flex flex-col md:flex-row items-center gap-4 md:gap-6 rounded-xl p-4 md:p-6 transition md:hover:scale-105`,e.reverse?`md:flex-row-reverse card-reverse`:`card`])},[I(`div`,Sx,[I(`div`,Cx,[I(`img`,{class:`h-full w-full object-contain rounded-xl`,src:e.dndAdventure.image,alt:e.dndAdventure.title},null,8,wx)])]),I(`div`,Tx,[I(`h2`,Ex,D(e.dndAdventure.title),1),I(`p`,Dx,D(e.dndAdventure.description),1)])],10,xx))}}),kx=Object.assign({"/src/assets/images/dnd-adventures/anneauPourGouvernerTous.png":`/site-web/assets/anneauPourGouvernerTous-FATH6O5T.png`,"/src/assets/images/dnd-adventures/bergerTroupeau.png":`/site-web/assets/bergerTroupeau-BwxBUhv7.png`,"/src/assets/images/dnd-adventures/citeBrumes.png":`/site-web/assets/citeBrumes-9Stsvf2-.png`,"/src/assets/images/dnd-adventures/collisionLabyrintheSansFin.png":`/site-web/assets/collisionLabyrintheSansFin-U5HojaTq.png`,"/src/assets/images/dnd-adventures/corApocalypse.png":`/site-web/assets/corApocalypse-Do0CTnxW.png`,"/src/assets/images/dnd-adventures/crocsDesert.png":`/site-web/assets/crocsDesert-DQ6vBzzW.png`,"/src/assets/images/dnd-adventures/davidGoliath.png":`/site-web/assets/davidGoliath-Br5oubLG.png`,"/src/assets/images/dnd-adventures/default.png":`/site-web/assets/default-Bbr0wajE.png`,"/src/assets/images/dnd-adventures/demonLune.png":`/site-web/assets/demonLune-CZjqWrz4.png`,"/src/assets/images/dnd-adventures/dieuForet.png":`/site-web/assets/dieuForet-DvD2PrMR.png`,"/src/assets/images/dnd-adventures/envaser.png":`/site-web/assets/envaser-CfzNQ4Wz.png`,"/src/assets/images/dnd-adventures/ereGlaciaire.png":`/site-web/assets/ereGlaciaire-CrQHWMy-.png`,"/src/assets/images/dnd-adventures/fauxSangblant.png":`/site-web/assets/fauxSangblant-CZJHFoDE.png`,"/src/assets/images/dnd-adventures/forteresseGlace.png":`/site-web/assets/forteresseGlace-BNQ4xFlF.png`,"/src/assets/images/dnd-adventures/gardienSouffrance.png":`/site-web/assets/gardienSouffrance-DkYjxDzD.png`,"/src/assets/images/dnd-adventures/gardiensDesert.png":`/site-web/assets/gardiensDesert-BWnpdUYP.png`,"/src/assets/images/dnd-adventures/geyserMaries.png":`/site-web/assets/geyserMaries-BsEWdZtb.png`,"/src/assets/images/dnd-adventures/hotelInfini.png":`/site-web/assets/hotelInfini-imjkjM3S.png`,"/src/assets/images/dnd-adventures/ileVerdoyante.png":`/site-web/assets/ileVerdoyante-BIdaZd0o.png`,"/src/assets/images/dnd-adventures/jardinEden.png":`/site-web/assets/jardinEden-CAz-z6MU.png`,"/src/assets/images/dnd-adventures/lithopedion.png":`/site-web/assets/lithopedion-D3KqWV8y.png`,"/src/assets/images/dnd-adventures/loiPlusFort.png":`/site-web/assets/loiPlusFort-DQndF0l9.png`,"/src/assets/images/dnd-adventures/maitreAirs.png":`/site-web/assets/maitreAirs-Dfv8zA6s.png`,"/src/assets/images/dnd-adventures/memoireEau.png":`/site-web/assets/memoireEau-_1zPqRfI.png`,"/src/assets/images/dnd-adventures/mortAutreChemin.png":`/site-web/assets/mortAutreChemin-n3qk3e9G.png`,"/src/assets/images/dnd-adventures/mortDesolation.png":`/site-web/assets/mortDesolation-DkreeN0h.png`,"/src/assets/images/dnd-adventures/nouvelleAventure.png":`/site-web/assets/nouvelleAventure-BOQX27kY.png`,"/src/assets/images/dnd-adventures/oeilEscroc.png":`/site-web/assets/oeilEscroc-D8-ySnno.png`,"/src/assets/images/dnd-adventures/ombreVolcan.png":`/site-web/assets/ombreVolcan-TCL6pEqs.png`,"/src/assets/images/dnd-adventures/pixiesDanger.png":`/site-web/assets/pixiesDanger-d81QFv3y.png`,"/src/assets/images/dnd-adventures/predateurPredateurAlpha.png":`/site-web/assets/predateurPredateurAlpha-C02ovD-W.png`,"/src/assets/images/dnd-adventures/prisonCristalline.png":`/site-web/assets/prisonCristalline-B_Psb7uf.png`,"/src/assets/images/dnd-adventures/quiSemeVent.png":`/site-web/assets/quiSemeVent-X0E4RhbJ.png`,"/src/assets/images/dnd-adventures/quiSifflentSurVosTetes.png":`/site-web/assets/quiSifflentSurVosTetes-DO8_EJk8.png`,"/src/assets/images/dnd-adventures/ratsDesert.png":`/site-web/assets/ratsDesert-XJxuCqMJ.png`,"/src/assets/images/dnd-adventures/reliqueCiteSouterraine.png":`/site-web/assets/reliqueCiteSouterraine-DMOrsEQ-.png`,"/src/assets/images/dnd-adventures/roiBleu.png":`/site-web/assets/roiBleu-DqwKOYMC.png`,"/src/assets/images/dnd-adventures/roulotteCirque.png":`/site-web/assets/roulotteCirque-5XKXzTWR.png`,"/src/assets/images/dnd-adventures/royaumeEnseveli.png":`/site-web/assets/royaumeEnseveli-enwOMPtZ.png`,"/src/assets/images/dnd-adventures/ruineSerpentOsseux.png":`/site-web/assets/ruineSerpentOsseux-BXERWmSt.png`,"/src/assets/images/dnd-adventures/sangAmesSoeurs.png":`/site-web/assets/sangAmesSoeurs-zkzKmGix.png`,"/src/assets/images/dnd-adventures/solsticeHeros.png":`/site-web/assets/solsticeHeros-BS0HgPlR.png`,"/src/assets/images/dnd-adventures/spectacleMarionnettes.png":`/site-web/assets/spectacleMarionnettes-C1FVHEy4.png`,"/src/assets/images/dnd-adventures/sporeProfondeurs.png":`/site-web/assets/sporeProfondeurs-BOdDU-c6.png`,"/src/assets/images/dnd-adventures/strategieMartiale.png":`/site-web/assets/strategieMartiale-BhshMdWK.png`,"/src/assets/images/dnd-adventures/toutFeuToutFlamme.png":`/site-web/assets/toutFeuToutFlamme-M22O6N1R.png`,"/src/assets/images/dnd-adventures/tremblementTerreRevelateur.png":`/site-web/assets/tremblementTerreRevelateur-DhSDz7CD.png`,"/src/assets/images/dnd-adventures/tresorMaudit.png":`/site-web/assets/tresorMaudit-Do8xw32C.png`,"/src/assets/images/dnd-adventures/villageLycanthrope.png":`/site-web/assets/villageLycanthrope-iaop2OtP.png`,"/src/assets/images/dnd-adventures/voixOmbre.png":`/site-web/assets/voixOmbre-cv7SSPbi.png`});function $(e){return kx[`/src/assets/images/dnd-adventures/${e}.png`]??kx[`/src/assets/images/dnd-adventures/default.png`]}var Ax=[{title:`Lithopédion`,notionUrl:`https://nosy-seeder-540.notion.site/Lithop-dion-33d48197325e81349853f3229d45b215`,description:`Un ancien assassin est retrouvé pétrifié dans sa demeure. Sa femme a disparue, emportant avec elle leur enfant à naître. Partout dans la campagne environnante, des cas de pétrification sont recensés.
La femme disparue, transformée en Méduse, s'est réfugiée dans une ruine ancienne, afin d'exercer sa vengeance, noyant sa haine et sa douleur en changeant en pierre toutes les femmes enceintes.`,image:$(`lithopedion`)},{title:`Le Geyser des mariés`,notionUrl:`https://nosy-seeder-540.notion.site/Le-Geyser-des-mari-s-33d48197325e8153ba7cf4371096b5c0`,description:`Lors d'une cérémonie de mariage, une femme offre au geyser des mariés un symbole protecteur étrange.
En enquêtant, le groupe découvre le sombre secret de la mariée : elle dirige un groupe de bandits, et son rapprochement avec le marchand de potion n'a pour unique but que de subtiliser ses ingrédients pour faire exploser le geyser et récupérer les richesses qui y ont été déposées par des générations de mariés.`,image:$(`geyserMaries`)},{title:`La loi du plus fort`,notionUrl:`https://nosy-seeder-540.notion.site/La-loi-du-plus-fort-33d48197325e81bf811dfd3d9b53c6f6`,description:`Les cierges d'invocation représentent l'économie centrale d'une ville. Lorsque des bandits s'emparent du lieu où elle est produite, la ville est prête à tout pour les en déloger.
Mais, arrivés sur les lieux, le groupe découvre qu'un ennemi bien plus redoutable s'est emparé des lieux, piétinant les bandits : un hibours.`,image:$(`loiPlusFort`)},{title:`Le roi bleu`,notionUrl:`https://nosy-seeder-540.notion.site/Le-roi-bleu-33d48197325e81c78e4efa9f3a7e693a`,description:`Libérés de leurs geôliers, les tristement célèbres prisonniers de la prison bleue menacent les dirigeants locaux au cours d'un défilé.
Afin de supprimer la menace, l'armée est envoyée sur place, épaulée par les aventuriers.
Mais la prison se referme sur eux, les enfermant avec les pires criminels, tandis que le roi bleu s'en extirpe et mène ses troupes de revenants à l'assaut de la ville sans défense.`,image:$(`roiBleu`)},{title:`Faux sangblants`,notionUrl:`https://nosy-seeder-540.notion.site/Faux-sangblants-33d48197325e81cbb774f9b0a72b2e1b`,description:`La fontaine du marché déverse un flot de sang. Les dirigeants ne s'inquiètent guère du problème, mais un groupe local est bien décidé à le résoudre.
Seulement, rien ne prépare le groupe à ce qu'ils trouvent : le cadavre de ces mêmes dirigeants rencontrés un peu plus tôt.
Pour dévoiler la véritable nature des imposteurs, ils devront faire appel à l'un des êtres les plus pur qui existe : le rarissime couatl`,image:$(`fauxSangblant`)},{title:`Le cor de l'Apocalypse`,notionUrl:`https://nosy-seeder-540.notion.site/Le-cor-de-l-Apocalypse-33d48197325e81c1b4b6c4e7bebdda18`,description:`Plusieurs villes sont retrouvées réduites à néant, une force destructrice semblant avoir piétiné jusqu'à leurs fondations.
Les survivants parlent d'un cor résonnant peu avant l'anéantissement.
Guidé par la haine, un dresseur de créatures cherche à anéantir tous ceux participant au trafic d'animaux, cherchant vengeance pour le dragon féérique qui lui fut enlevé par des braconniers.`,image:$(`corApocalypse`)},{title:`Le jardin d'Eden`,notionUrl:`https://nosy-seeder-540.notion.site/Le-jardin-d-Eden-33d48197325e81258c30f3eafdbf7931`,description:`Une auberge tire ses boissons luxueuses d'un sylvanien vivant dans une zone extra-planaire. Lorsque les livraisons cessent, d'étranges phénomènes commencent à se produire.
Derrière le portail menant au plan, la corruption gangrène le splendide verger. Une guenaude verte, se faisant passer pour une dryade, corrompt les lieux et cherche à en éliminer le sylvanien, avec l'aide monstrueuse d'un rouilleux de Gulthias.`,image:$(`jardinEden`)},{title:`Le démon de la lune`,notionUrl:`https://nosy-seeder-540.notion.site/Le-d-mon-de-la-lune-33d48197325e8133b979c7d2a4f4536e`,description:`Un magicien souhaite expérimenter un nouvel enchantement, nécessitant une lune parfaite visible depuis une ruine située sur un pic montagneux.
Loin d'être inoccupée, la ruine est cependant sécurisée par un groupe de chasseurs de monstres attendant le maitre des lieux.
Mais l'enchantement provoque l'apparition de démons tentant de reprendre possession des lieux pour leur ignoble maître, le barlgura.`,image:$(`demonLune`)},{title:`L'œil de l'escroc`,notionUrl:`https://nosy-seeder-540.notion.site/L-il-de-l-escroc-33d48197325e81a38efadb38bae09817`,description:`Au cœur d'un phare mouvant, de nombreuses preuves compromettantes poussent les marchand locaux à se plier aux extorsions d'un groupe de bandits terrorisant la ville.
S'infiltrant au sein du phare, le groupe découvrira la véritable puissance du maître des lieux, contrôlant un spectateur et des armures animées pour impressionner ses hommes, profitant des fruits de ses pillages pour vivre dans un luxe total.`,image:$(`oeilEscroc`)},{title:`Le sang des âmes sœurs`,notionUrl:`https://nosy-seeder-540.notion.site/Le-sang-des-mes-s-urs-33d48197325e81b4957ed6382d47d489`,description:`Un couple de vampire malfaisants se terre dans une crypte.
Plusieurs groupes d'aventuriers s'y rendent, mais la menace vampirique est grande. Soumettant le groupe par le poison, ils imposent leur désir à celui-ci, n'ayant d'autre choix que d'obéir pour obtenir le remède.
Leur but : récupérer la relique d'un des vampires, cachées sous le temple de la déité les traquant.`,image:$(`sangAmesSoeurs`)},{title:`La mémoire de l'eau`,notionUrl:`https://nosy-seeder-540.notion.site/La-m-moire-de-l-eau-33d48197325e813d9746e00ec1569424`,description:`Kidnappés par des kuo-toas, des voyageurs se retrouvent en mauvaise posture. Pour les sauver, il faut parvenir jusqu'au repaire des monstres, situé profondément sous l'eau.
Dans ce réseau de grottes tentaculaires, les kuo-toas vouent un culte à une divinité malveillante, sacrifiant des malheureux en son nom. Mais la divinité, loin d'être une simple invention des monstres, se révèle leur maître à tous : un aboleth.`,image:$(`memoireEau`)},{title:`Qui sème le vent…`,notionUrl:`https://nosy-seeder-540.notion.site/Qui-s-me-le-vent-33d48197325e81aea2a0f3bd975da1e3`,description:`Malmenés par les tempêtes et un esclavagiste impitoyable, une communauté de pêcheurs souhaite se débarrasser de ces deux fléaux.
La tempête nait d'un rassemblement d'élémentaires de l'air, attirés par une relique. Emporter la relique dans un phare abandonné pourrait faire s'effondrer ce dernier sur la maison de l'esclavagiste en contrebas, tout en supprimant la source des tempêtes.`,image:$(`quiSemeVent`)},{title:`Spores des profondeurs`,notionUrl:`https://nosy-seeder-540.notion.site/Spores-des-profondeurs-33d48197325e81fba00bc398ea493aa4`,description:`L'apprenti d'un alchimiste renommé a disparu durant sa tournée de récolte d'ingrédients. En suivant ses pas, le groupe découvre qu'il a suivi un accès menant en Outreterre.
Le réseau de galeries conduit jusqu'à un cimetière abandonné, où se propage une colonie de champignons dangereux, redoutés par les paisibles myconides vivant non loin, et qui ont secourus l'apprenti in extremis.`,image:$(`sporeProfondeurs`)},{title:`Le royaume enseveli`,notionUrl:`https://nosy-seeder-540.notion.site/Le-royaume-enseveli-33d48197325e8191a607eda6d68fd277`,description:`Victime d'une malédiction, le roi se meurt. Les bas quartiers sont le lieu idéal pour trouver le coupable, rassemblant les individus douteux dirigés par l'Impératrice.
Sous les bas-quartiers, une ancienne cité abandonnée voit le retour de son premier souverain, réveillé d'un sommeil millénaire sous les traits d'une momie cherchant à reconquérir son ancien royaume.`,image:$(`royaumeEnseveli`)},{title:`Le dieu de la forêt`,notionUrl:`https://nosy-seeder-540.notion.site/Le-dieu-de-la-for-t-33d48197325e8159b798f1af5971dbec`,description:`Un monarque est assassiné par proches. Ceux-ci sont conscient de leur acte mais ne l'explique pas.
Mais le nouveau régent s'est trahi : il possède des informations qu'il ne devrait pas avoir. Et son rendez-vous avec des hobgobelins pour raser un village elfique ne laisse plus de place au doute.
Depuis le coeur de la forêt, un ignoble dragon vert orchestre tous les complots pour son propre compte.`,image:$(`dieuForet`)},{title:`Pixies en danger !`,notionUrl:`https://nosy-seeder-540.notion.site/Pixies-en-danger-33d48197325e81feb392d80e03ccfc50`,description:`Une forêt luxuriante est en proie à une sombre menace. Un village pixie a perdu le contact avec les villages voisins.
Une sinistre noirceur infiltre la forêt, couvrant les arbres et les créatures sauvages de toiles.
Mais les ettercaps qui se sont emparés de cette partie de la forêt ne sont pas la plus grande menace. Tapi dans les tréfonds d'une grotte obscure, un drider se délecte des esprits follets.`,image:$(`pixiesDanger`)},{title:`La voix de l'ombre`,notionUrl:`https://nosy-seeder-540.notion.site/La-voix-de-l-ombre-33d48197325e813caf14fc1daa88c44f`,description:`Un cirque ambulant cherche à capturer un animal parlant. L'animal, aperçu près d'une zone interdite infestée d'ankhegs, semble insaisissable.
Pour pénétrer la zone, la seule solution est de s'acoquiner avec des bandits. L'un d'eux les mène jusqu'au chef, un sanglier garou, qui les piège et les expédie directement au coeur du nid d'ankheg, avant de rejoindre son repaire, un clocher abandonné.`,image:$(`voixOmbre`)},{title:`Envaser`,notionUrl:`https://nosy-seeder-540.notion.site/Envaser-33d48197325e8167bfb2e6e26ae91640`,description:`Une tentative d'assassinat contre un mage dévoile que les comploteurs viennent d'un fort non loin. La vengeance du mage, terrible, ne laisse dans le fort qu'un survivant traumatisé, affirmant que le mage n'est pas celui qu'il prétend être.
De retour en ville, le mage révèle sa véritable nature : un oblex ancien, qui possède un parchemin pour invoquer une horreur crainte des dieux eux-mêmes, un blob d'annihilation.`,image:$(`envaser`)},{title:`Tout feu, tout flamme`,notionUrl:`https://nosy-seeder-540.notion.site/Tout-feu-tout-flamme-33d48197325e81e6b94df13631c974eb`,description:`Un village voit ses eaux bouillir. Selon la légende, un malheur est sur le point de frapper. Pour les protéger, le chef veut récupérer une épée légendaire, cachée au cœur du volcan surplombant le hameau.
Mais dans le volcan, un géant du feu a élu domicile...
Lorsque le groupe récupère enfin l'arme légendaire et revient au village, leur joie est de courte durée. Le volcan entre en éruption, vomissant une armée de salamandres belliqueuses.`,image:$(`toutFeuToutFlamme`)},{title:`Prison cristalline`,notionUrl:`https://nosy-seeder-540.notion.site/Prison-cristalline-33d48197325e8104828cf3c9477284aa`,description:`Un étudiant, avide d'étudier une chimère, demande l'aide des aventuriers pour convaincre un druide qui en détient une en captivité. D'abord réticent, le druide demande au groupe de l'assister dans une tâche avant de les autoriser à voir la bête.
Lorsqu'il les conduit jusqu'à une ancienne mine servant de prison, la surprise est de taille lorsque la bête est libre, sortie de sa prison cristalline par un xorn affamé.`,image:$(`prisonCristalline`)},{title:`La ruine du serpent osseux`,notionUrl:`https://nosy-seeder-540.notion.site/La-ruine-du-serpent-osseux-33d48197325e811d9f04fdab2b0a6083`,description:`Une ruine archéologique tout juste découverte a été envahie par des bandits menés par un groupe de sectaires.
Capturant les archéologues afin de les sacrifier pour agrandir leur macabre armée, le sectaire en chef a pour projet de ressusciter un ancien naga osseux.`,image:$(`ruineSerpentOsseux`)},{title:`Le solstice des héros`,notionUrl:`https://nosy-seeder-540.notion.site/Le-solstice-des-h-ros-33d48197325e818f9b87f2556e23552a`,description:`Le solstice des héros, une semaine de fête pour célébrer l'été, permet à quiconque de défier l'Arène, promettant une récompense fabuleuse pour les vainqueurs.
Durant une semaine, des épeuves auront lieu, chacune d'un style différent et spectaculaire, jusqu'à rejoindre l'Arène rouge, réservée aux meilleurs gladiateurs.
Mais l'arène, malgré ses dangers, révèle une surprise encore plus étonnante : la structure de l'arène elle-même est un mimique.`,image:$(`solsticeHeros`)},{title:`La mort n'est qu'un autre chemin`,notionUrl:`https://nosy-seeder-540.notion.site/La-mort-n-est-qu-un-autre-chemin-33d48197325e81b18c83e672f0fc532a`,description:`Persuadé d'avoir découvert à un nécromancien, un employeur recrute le groupe pour se faire passer pour mort, découvrir sa résidence et le neutraliser.
Lorsque ceux-ci sont déposés dans une fosse commune souterraine, les choses se compliquent. L'endroit rassemble les dépouilles d'effroyables criminels, sur lesquels une blême mène d'innomables expériences afin de s'approprier la puissance d'une liche.`,image:$(`mortAutreChemin`)},{title:`Les crocs du désert`,notionUrl:`https://nosy-seeder-540.notion.site/Les-crocs-du-d-sert-33d48197325e814c8ec1f48d57bf0997`,description:`Lorsqu'un détachement gnoll attaque une caravane, la mauvaise nouvelle tombe : ces monstres ne sont que des éclaireurs. La caravane est passée non loin d'une oasis, d'où pourraient provenir les monstres.
Mais en arrivant sur place, ce sont d'effroyables lamies qui subissent la frénésie des gnolls, qu'elles repoussent avant de s'en prendre au groupe.
Remontant plus loin la piste gnoll, le groupe découvre une faille rocheuse servant de tanière à la meute.`,image:$(`crocsDesert`)},{title:`Le berger du troupeau`,notionUrl:`https://nosy-seeder-540.notion.site/Le-berger-du-troupeau-33d48197325e81bfad39d9e32902eefb`,description:`Un érudit veut prouver l'existence d'un gardien défendant le village, face à des clercs discréditant son travail, l'accusant de semer le trouble dans la populace.
Pour prouver son existence, il faut aller à sa rencontre, dans une mystérieuse tour ne possédant aucune entrée. Le gardien existe bel et bien, un oni ancien, furieux que les clercs cherchent à nier son existence.
Le groupe devra faire un choix : vaincre l'oni vengeur ou rétablir la vérité sur son existence.`,image:$(`bergerTroupeau`)},{title:`Forteresse de glace`,notionUrl:`https://nosy-seeder-540.notion.site/Forteresse-de-glace-33d48197325e81d581b5d757805baeba`,description:`Plusieurs communautés des terres glacées dépendent des vivres d'un fournisseur. Mais lorsque ce dernier les leur apporte, les vivres sont attelées pour être livrées à d'autres tandis que les villageois meurent de faim.
Suivant les traineaux, le groupe découvre la vérité. Un camp de kobolds s'accaparent les ressources alentours, pour nourrir leur maitre, un jeune dragon blanc.
Mais le pouvoir de destruction du dragon semble être entre les mains d'un diable gelé tirant les ficelles.`,image:$(`forteresseGlace`)},{title:`Gardiens du désert`,notionUrl:`https://nosy-seeder-540.notion.site/Gardiens-du-d-sert-33d48197325e8151ae93d80f1e7f184f`,description:`Ayant perdu sa monture, un marchand ambulant se voit contraint d'en trouver une nouvelle. Heureusement, il dispose d'une carte menant à une ville en ruines, demeure d'un scorpion géant qu'il souhaiterait dompter.
Mais les lieux sont envahis de yuan-ti gardant l'entrée d'une pyramide.
Niché au cœur de la pyramide, protégé par les thri-kreens, le scorpion géant s'est lié d'amitié avec la plus improbable des créatures, un élémentaire de terre.`,image:$(`gardiensDesert`)},{title:`Un anneau pour les gouverner tous`,notionUrl:`https://nosy-seeder-540.notion.site/Un-anneau-pour-les-gouverner-tous-33d48197325e8194ab7ed4ae3bca695a`,description:`Enfouie au plus profond d'un marais, une ruine est devenue la demeure d'un puissant naga corrupteur, qui convoite le pouvoir d'un anneau de souhait.
Lorsque le groupe pense l'avoir défait, et rentre triomphalement, ce dernier revient à la vie pour fouiller une ruine jumelle dans laquelle les gobelins sous ses ordres pensent avoir déniché l'anneau.
Qui du groupe ou du naga parviendra à s'emparer du pouvoir absolu le premier ?`,image:$(`anneauPourGouvernerTous`)},{title:`David et Goliath`,notionUrl:`https://nosy-seeder-540.notion.site/David-et-Goliath-33d48197325e81a78a17e21941dea74e`,description:`La fête locale ne peut démarrer sans la livraison d'alcool attendue depuis des jours. Les abords du vignoble étant dangereux, le groupe est missionné pour s'y rendre.
Le vignoble, entretenu par des myconides, a été attaqué. D'énormes empreintes marquent le sol, et le vigneron, ancien aventurier reconverti, a disparu.
Les empreintes mènent jusqu'au camp de plusieurs géants, qui ont volé l'alcool du vignoble pour s'enivrer.`,image:$(`davidGoliath`)},{title:`Maître des airs`,notionUrl:`https://nosy-seeder-540.notion.site/Ma-tre-des-airs-33d48197325e81d8bbb5fad753ab7ed4`,description:`La mise à sac d'un village par un dirigeable interroge. Le naga gardien qui le contrôle est pacifique.
Sur le lieu de réapprovisionnement, des pirates se sont emparés du navire, emprisonnant le naga.
Infiltrés à bord, le groupe doit saborder le navire, et neutraliser le capitaine afin de l'empêcher de nuire définitivement.`,image:$(`maitreAirs`)},{title:`Mort et désolation`,notionUrl:`https://nosy-seeder-540.notion.site/Mort-et-d-solation-33d48197325e81a994c5e4a3e9f69643`,description:`Une armée gobeline menée par des hobgobelins est en marche, venant de l'est. À l'ouest, une seconde armée funeste, formée de morts innombrables.
Alors que la capitale est attaquée de toutes parts, la véritable menace se dévoile : un dragon noir vénérable mène les armées monstrueuses.
Envoyant toutes les forces dans un assaut suicidaire, le dirigeant escompte détourner l'attention du dragon afin que le groupe puisse le défaire dans son antre.`,image:$(`mortDesolation`)},{title:`Prédateur et prédateur alpha`,notionUrl:`https://nosy-seeder-540.notion.site/Pr-dateur-et-pr-dateur-alpha-33d48197325e813eafd3c3bd1c2c764b`,description:`Un villageois désemparé a vu son bétail dévoré par des bulettes.
Sur place, plusieurs buletiots sont encore présent. Remontant vers le nid, il s'avère que les bulettes ont été chassées par des ankhegs.
Le réseau de tunnels conduit jusqu'à un dôme, où un mastodonte des ombres est devenu le chef de la colonie en massacrant l'ankheg qui la dirigeait précédemment.`,image:$(`predateurPredateurAlpha`)},{title:`La Cité des Brumes`,notionUrl:`https://nosy-seeder-540.notion.site/La-Cit-des-Brumes-33d48197325e81e39b39ed7d7046757d`,description:`Un mystérieux saboteur libère les créatures dangereuses enfermées dans des cages à la Dent de l'Océan, avant de s'enfuir avec elles en direction d'une cité abandonnée plongée dans la brume. Errance, créatures volantes et énigmes sont les maîtres mots de cette aventure.`,image:$(`citeBrumes`)},{title:`Hôtel infini`,notionUrl:`https://nosy-seeder-540.notion.site/H-tel-infini-33d48197325e81cba7a6dead7a76fbb2`,description:`Un meurtre impossible a eu lieu dans un hôtel prestigieux, aux chambres extra-planaires.
Les gérants, soucieux de protéger les résidents et de retrouver le coupable, cherchent à activer le golem protecteur des lieux. Mais la clé pour l'activer est divisée en cinq fragments, dispersés dans des chambres dangereuses.
Lorsque ceux-ci sont assemblés, le golem révèle une chambre inconnue, où se terre l'assassin.`,image:$(`hotelInfini`)},{title:`Qui sifflent sur vos têtes`,notionUrl:`https://nosy-seeder-540.notion.site/Qui-sifflent-sur-vos-t-tes-33d48197325e8109be23fcb956793137`,description:`L'augmentation abusive des taxes conduit à un blocage des accès aux collecteurs. Mais tout dégénère après l'attaque d'un chariot de collecte.
Après avoir brisé la manisfestation, une réunion secrète s'organise, malheureusement interrompue par la dénonciation d'un traitre. Emprisonné, le groupe est libéré afin d'enquêter sur la corruption du conseil.
Remontant la piste, le chaos ambiant de la ville est le fruit des manipulations d'une abomination yuan-ti.`,image:$(`quiSifflentSurVosTetes`)},{title:`Roulotte de cirque`,notionUrl:`https://nosy-seeder-540.notion.site/Roulotte-de-cirque-33d48197325e81028dd0e513a30f60fd`,description:`Un charlatan venu d'un cirque de passage est accusé d'empoisonner ses clients.
Se rendant sur place, le groupe découvre une roulotte contenant des plans extra-planaires.
Bernés par leur hôte, les aventuriers se retrouvent contraint d'affronter plusieurs épreuves afin d'atteindre le chef de la roulotte.`,image:$(`roulotteCirque`)},{title:`Trésor maudit`,notionUrl:`https://nosy-seeder-540.notion.site/Tr-sor-maudit-33d48197325e81abb6d6f7e9e070a2b5`,description:`Une ville est attaquée par 2 navires pirates, qui y dérobent un artefact symbolique en plus des richesses.
En poursuivant les navires, le groupe rattrape l'un des vaisseaux mais une violente tempête l'envoie par le fond.
Echouant sur l'île servant de repaire aux pirates, les aventuriers découvrent que l'artefact est en réalité une clé convoitée par ces derniers pour accéder aux richesses d'une ruine dominant l'île toute entière.`,image:$(`tresorMaudit`)},{title:`Rats du désert`,notionUrl:`https://nosy-seeder-540.notion.site/Rats-du-d-sert-33d48197325e8135b775e0bee4bd8516`,description:`Un marchand s'est fait dérober un objet par sa propre fille, à la tête d'un groupe de bandits.
Le joyau, instable, menace d'exploser.
Pour le récupérer, il faudra traverser le désert, lieu de vie des vers pourpres. Mais un homme a créé un modèle de bateau à voile glissant sur le sable.
Arrivés au repaire des criminels, le groupe devra trouver rapidement le joyau avant qu'il ne soit trop tard.`,image:$(`ratsDesert`)},{title:`L'île verdoyante`,notionUrl:`https://nosy-seeder-540.notion.site/L-le-verdoyante-33d48197325e81f1bde6cdfcf8b0b80a`,description:`Une femme désespérée cherche à retrouver son mari disparu sur une île mystérieuse lors d'un duel. Corruption fongique et ruines antiques parsèment l'endroit, demeure d'un alchimiste fou en quête de pouvoir.`,image:$(`ileVerdoyante`)},{title:`Village lycanthrope`,notionUrl:`https://nosy-seeder-540.notion.site/Village-lycanthrope-33d48197325e81018f05e331850e5de0`,description:`Nichée dans une grotte aménagée, une communauté paisible de lycanthropes vit en parfaite otarcie.
Cependant, le calme apparent régnant dans le lieu n'est que la façade amicale d'une réalité beaucoup plus sombre.
Dans les profondeurs, les éléments problématiques sont emprisonnés et torturés. `,image:$(`villageLycanthrope`)},{title:`Spectacle de marionnettes`,notionUrl:`https://nosy-seeder-540.notion.site/Spectacle-de-marionnettes-33d48197325e81ec9f7cc197987147bf`,description:`Jaillissant d'une zone extra planaire, des zombis attaquent une ville.
De l'autre côté, un théâtre est le cadre d'un étrange jeu : un vampire force ceux qui passent le portail à jouer une pièce de théâtre, massacrant ou menaçant ceux qui s'y refusent.`,image:$(`spectacleMarionnettes`)},{title:`Gardien de la souffrance`,notionUrl:`https://nosy-seeder-540.notion.site/Gardien-de-la-souffrance-33d48197325e81d79518e7394c488612`,description:`Une communauté réputée pour ses potions puissantes est attaquée par les créatures sauvages des marais, qui semblent organisées et collaborer entre elles.
Pénétrant au cœur du marais, le groupe découvre un temple dédié à la gloire d'un seigneur des bêtesn qui rassemble autour de lui les crocodiles massacrés pour leur sang permettant de concevoir les potions.
Il laisse le choix au village : abandonner cette ignoble pratique ou périr.`,image:$(`gardienSouffrance`)},{title:`Relique dans la cité souterraine`,notionUrl:`https://nosy-seeder-540.notion.site/Relique-dans-la-cit-souterraine-33d48197325e8142ac65f97b7489e2b8`,description:`Un équipementier de renom demande de l'aide pour sauver sa cité, en état de siège. Une maison drow tombée en disgrâce auprès de Lolth cherche à s'approprier la relique du temple de la cité.
Repoussant les assauts, le groupe doit sécuriser la relique, mais les prêtres proposent de s'en servir comme appât pour piéger la cheffe de maison drow, afin de se débarrasser de sa maison une fois pour toutes.`,image:$(`reliqueCiteSouterraine`)},{title:`Stratégie martiale`,notionUrl:`https://nosy-seeder-540.notion.site/Strat-gie-martiale-33d48197325e81218a3ef855de494d6f`,description:`Un fort est pris par un détachement hobgobelin. En s'infiltrant dans ce dernier, l'audacieuse stratégie des monstres est découverte : une manticore plongeant depuis les cieux pour ouvrir les portes depuis l'intérieur, facilitant la prise du lieu par les hobgobelins.
Seulement, les hobgobelins du fort n'étaient qu'un détachement d'une division plus large en approche.
Avec l'aide de la cavalerie, le groupe est chargé d'anéantir les envahisseurs.`,image:$(`strategieMartiale`)},{title:`Ère glaciaire`,notionUrl:`https://nosy-seeder-540.notion.site/re-glaciaire-33d48197325e81f8b8d1c3d1dca979e7`,description:`En arrivant dans un village Goliath, ce dernier prépare une expédition pour retrouver un éleveur d'aurochs disparu depuis plusieurs jours.
Durant l'expédition, le groupe est attaqué par un remorhaz, près de l'endroit où vit le berger. Des traces de fuite mènent le groupe jusqu'à une ancienne cathédrale. Dans cette cathédrale, les oeufs de remorhaz et les jeunes ont attiré un géant du givre, qui se nourrit des aurochs.`,image:$(`ereGlaciaire`)},{title:`Tremblement de terre révélateur`,notionUrl:`https://nosy-seeder-540.notion.site/Tremblement-de-terre-r-v-lateur-33d48197325e8189a357d186ef690ea5`,description:`Un tremblement de terre provoque un éboulement de plusieurs maisons, révélant un ancien quartier sous le quartier actuel.
Parmi les lieux abandonnés, des créatures rodeuses ont élu domicile, et une horde de goules voraces hante l'ancien cimetière.`,image:$(`tremblementTerreRevelateur`)},{title:`Dans l'ombre du volcan`,notionUrl:`https://nosy-seeder-540.notion.site/Dans-l-ombre-du-volcan-33d48197325e81faa13ffe2b53b03f55`,description:`Une éruption volcanique met au jour une fonderie masquée auparavant par une cascade de lave.
Profitant de l'opportunité, un groupe est monté pour l'explorer et en extraire les éventuelles richesses. Mais la fonderie masque de sombres secrets.
Parmi les décombres, des azers travaillent à forger des reliques pour le compte d'un sinistre dragon d'ombre.`,image:$(`ombreVolcan`)},{title:`Collision avec le Labyrinthe sans fin`,notionUrl:`https://nosy-seeder-540.notion.site/Collision-avec-le-Labyrinthe-sans-fin-33d48197325e81c89b33c6a3b90453d6`,description:`La cité entière se brise, les murs et bâtiments se déformant pour créer un immense labyrinthe urbain, un sceau immense luisant dans le ciel.
Peu à peu, la menace se précise : minotaures par hordes entières et garostro dévastateurs au cœur d'un labyrinthe où la gravité elle-même peut basculer, le Labyrinthe sans fin est en collision avec la cité.
Les hiérophantes malveillants à l'œuvre souhaitent invoquer un seigneur démon, le redoutable Baphomet.`,image:$(`collisionLabyrintheSansFin`)},{title:`Nouvelle aventure`,notionUrl:`https://nosy-seeder-540.notion.site/Nouvelle-aventure-33d48197325e8110a714fded86777eb6`,description:`Template pour créer une nouvelle aventure.`,image:$(`nouvelleAventure`)}],jx={class:`text-main-heading mb-4`},Mx={class:`grid grid-cols-1 lg:grid-cols-2 gap-6`},Nx=j({__name:`DndView`,setup(e){return(e,t)=>(P(),F(N,null,[t[0]||=I(`div`,{class:`flex flex-col md:flex-row md:items-center mb-4 gap-4 md:gap-6`},[I(`p`,null,`Envie de créer vos propres aventures ? Récupérez le template ici :`),I(`a`,{href:`https://nosy-seeder-540.notion.site/Nouvelle-aventure-33d48197325e8110a714fded86777eb6`,target:`_blank`,class:`button px-4 py-2 rounded w-fit`},` Template `)],-1),I(`h1`,jx,`Toutes les aventures (`+D(A(Ax).length)+`)`,1),I(`div`,Mx,[(P(!0),F(N,null,M(A(Ax),(e,t)=>(P(),oa(Ox,{key:e.title,reverse:Math.floor(t/2)%2==1,"dnd-adventure":e},null,8,[`reverse`,`dnd-adventure`]))),128))])],64))}}),Px=[{name:`Téléphone Samsung S23 Ultra`,type:`material`,usage:`Caméra principale`,url:`https://boutiquepro.orange.fr/telephone-mobile-samsung-galaxy-s23-ultra-5g-noir-256go.html?utm_medium=bu_sms_lienweb&utm_source=bu_sms_siteshowroom_mobile&utm_campaign=2023_02_lancement_samsung&utm_content=tm&utm_term=mobile_samsung_s23ultra_boutiquepro`,price:850},{name:`Rode Wireless Go 2`,type:`material`,usage:`Micro principal, 1 émetteur sur l'homme et 1 récepteur connecté au téléphone`,url:`https://www.boulanger.com/ref/1187303`,price:203.99},{name:`NEEWER NL 660`,type:`material`,usage:`Eclairage principal et secondaire (principal presque de face, secondaire de 3/4)`,url:`https://fr.neewer.com/products/nl660-led-panel-lights-66600536`,price:232.99},{name:`Trépied Manfrotto 290 XTra`,type:`material`,usage:`Support caméra`,url:`https://www.boulanger.com/ref/1061747`,price:173.57},{name:`DaVinci Resolve`,type:`software`,usage:`Montage des vidéos`,url:`https://www.blackmagicdesign.com/fr/products/davinciresolve`,price:0},{name:`Notion`,type:`software`,usage:`Rédaction des scripts, hébergement du site web, tables de données diverses`,url:`https://www.notion.com/fr`,price:0},{name:`Inkscape`,type:`software`,usage:`Création des svg, les décors cartoons dans certaines vidéos`,url:`https://inkscape.org/`,price:0},{name:`Gimp`,type:`software`,usage:`Retouche d'images`,url:`https://www.gimp.org/downloads/`,price:0},{name:`Google Gemini`,type:`software`,usage:`Création d'images`,url:`https://gemini.google.com/app?hl=fr`,price:0}],Fx=[`href`],Ix={class:`hidden md:inline`},Lx=j({__name:`ToolsView`,setup(e){let t=[{label:`Nom`,field:`name`,sortable:!1},{label:`Prix`,field:`price`,sortable:!0,format:pu},{label:`Utilisation`,field:`usage`,sortable:!1},{label:`Type`,field:`type`,sortable:!0,format:fu},{label:`Lien`,field:`url`,sortable:!1}],{sortField:n,sortDirection:r,setSort:i,sortedData:a}=px(Px);return(e,o)=>(P(),F(N,null,[o[1]||=I(`div`,{class:`flex justify-between align-middle`},[I(`h1`,{class:`text-main-heading mb-4`},`Matériel et logiciels utilisés`)],-1),L(fx,{columns:t,data:A(a),"sort-field":A(n),"sort-direction":A(r),onSort:A(i)},{url:In(({value:e})=>[typeof e==`string`?(P(),F(`a`,{key:0,href:e,target:`_blank`,rel:`noopener noreferrer`,class:`link hover:underline`},[o[0]||=I(`span`,{class:`md:hidden`},`Lien`,-1),I(`span`,Ix,D(A(mu)(e,100)),1)],8,Fx)):ga(``,!0)]),_:1},8,[`data`,`sort-field`,`sort-direction`,`onSort`])],64))}}),Rx={class:`rounded-xl p-4 space-y-2 card`},zx={class:`flex flex-col sm:flex-row sm:justify-between gap-1 items-center`},Bx={class:`text-heading mb-2`},Vx={class:``},Hx={class:`flex flex-col sm:justify-end sm:flex-row`},Ux={key:0},Wx={key:1},Gx={key:2},Kx={class:`flex flex-wrap flex-col gap-2`},qx={class:`font-medium mr-1`},Jx=[`onClick`],Yx=j({__name:`StatCardComponent`,props:{stat:{}},setup(e){let t=Qt(null);function n(e){t.value=e}return(r,i)=>(P(),F(`div`,Rx,[I(`div`,zx,[I(`h2`,Bx,D(e.stat.name),1),I(`div`,Vx,D(e.stat.startDate)+` - `+D(e.stat.endDate),1)]),I(`div`,Hx,D(e.stat.totalActivities)+` activités`,1),e.stat.totalDuration?(P(),F(`div`,Ux,[i[1]||=I(`span`,{class:`font-semibold`},` Durée totale : `,-1),ma(D(A(uu)(e.stat.totalDuration)),1)])):ga(``,!0),e.stat.totalDistance?(P(),F(`div`,Wx,[i[2]||=I(`span`,{class:`font-semibold`},`Distance totale : `,-1),ma(D(e.stat.totalDistance)+` km `,1)])):ga(``,!0),e.stat.highlights?.length?(P(),F(`div`,Gx,[i[3]||=I(`div`,{class:`separator h-px mx-16`},null,-1),i[4]||=I(`h3`,{class:`text-subheading mb-2`},`Activités marquantes`,-1),I(`div`,Kx,[(P(!0),F(N,null,M(e.stat.highlights,e=>(P(),F(`div`,{key:e.label,class:`flex flex-wrap gap-1 items-center`},[I(`span`,qx,D(e.label)+` : `+D(e.value),1),(P(!0),F(N,null,M(e.activities??[],e=>(P(),F(`button`,{key:e.name+e.date,class:`px-2 py-1 rounded border hover-secondary`,onClick:t=>n(e)},D(e.name),9,Jx))),128))]))),128))])])):ga(``,!0),t.value?(P(),oa(Cu,{key:3,activity:t.value,onClose:i[0]||=e=>t.value=null},null,8,[`activity`])):ga(``,!0)]))}});function Xx(){return ou.map(e=>{let t=su.filter(t=>t.programs.includes(e.id)),n=t.find(e=>e.tags?.includes(V.first)),r=t.find(e=>e.tags?.includes(V.last)),i=t.reduce((e,t)=>e+(t.duration??0),0),a=t.reduce((e,t)=>e+(t.distance??0),0).toFixed(2),o=e.highlights?.map(e=>Zx(e,t)).filter(Boolean)??[];return{name:e.name,program:e.id,startDate:n?.date?lu(n?.date):`Non précisé`,endDate:r?.date?lu(r?.date):`En cours`,totalActivities:t.length,totalDuration:i,totalDistance:Number(a),highlights:o}})}function Zx(e,t){let n=e.tags?.length?t.filter(t=>t.tags?.some(t=>e.tags?.includes(t))):t;if(!n.length)return null;switch(e.type){case`longest-duration`:{let t=n.reduce((e,t)=>(t.duration??0)>(e?.duration??0)?t:e);return t?.duration?{label:e.label,value:`${uu(t.duration)}`,activities:[t]}:null}case`longest-distance`:{let t=n.reduce((e,t)=>(t.distance??0)>(e?.distance??0)?t:e);return t?.distance?{label:e.label,value:`${t.distance} km`,activities:[t]}:null}case`tag-activities`:{if(!e.tags?.length)return null;let t=n.filter(t=>t.tags?.some(t=>e.tags.includes(t))).sort((e,t)=>e.date.localeCompare(t.date));return t.length?{label:e.label,value:t.length,activities:t}:null}case`count`:return{label:e.label,value:n.length,activities:[]};default:return null}}var Qx={class:`space-y-6`},$x=j({__name:`StatsView`,setup(e){let t=Wa(()=>Xx());return(e,n)=>(P(),F(`div`,Qx,[(P(!0),F(N,null,M(t.value,e=>(P(),oa(Yx,{key:e.program,stat:e},null,8,[`stat`]))),128))]))}}),eS=[{title:`Les 1 an de la chaîne !`,youtubeId:`0mZP6O2cWAA`,description:`Petite vidéo pour fêter les 1 an de la chaîne et remercier ceux qui la suivent.
Merci à vous !`},{title:`Le site web Niveau Supérieur !`,youtubeId:`lCM9C7Hyyx8`,description:`Le site web Niveau Supérieur est là !
https://niveau-superieur.github.io/site-web/#/

Avancement des défis, vidéos, planning, ressources,  liens vers les plateformes, tout y est !
J'espère que ça vous plaira, et repassez régulièrement si vous voulez voir les dernières mises à jour.`}],tS=j({__name:`VideoView`,setup(e){let t=fs(),n=Wa(()=>t.params.type===`divers`?eS:Bl);return(e,t)=>(P(!0),F(N,null,M(n.value,(e,t)=>(P(),oa(zl,{key:e.youtubeId,reverse:t%2==1,video:e,class:`mt-4`},null,8,[`reverse`,`video`]))),128))}}),nS=$c({history:yc(`/site-web/`),routes:[{path:`/`,name:`home`,component:Gl},{path:`/videos`,redirect:`/videos/defis`},{path:`/videos/:type`,name:`videos`,component:tS},{path:`/planning`,name:`planning`,component:zb},{path:`/stats`,name:`statistics`,component:$x},{path:`/resources`,redirect:`/resources/d&d`},{path:`/resources/d&d`,name:`resources_d&d`,component:Nx},{path:`/resources/lectures`,name:`resources_lectures`,component:bx},{path:`/resources/tools`,name:`resources_tools`,component:Lx}]}),rS=Ro(pl);rS.use(nS),rS.mount(`#app`);