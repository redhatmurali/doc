const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/slidev/md-CuOhO8QZ.js","assets/rolldown-runtime-CGguqr29.js","assets/modules/vue-BQiR2FEN.js","assets/slidev/context-Bm-tS1bf.js","assets/slidev/dist-DRgqCl2M.js","assets/md-0i86mBmZ.js","assets/slidev/default-DWocq6ex.js","assets/_plugin-vue_export-helper-D5Moaq9g.js","assets/md-C2dsjVhb.js","assets/md-bYcYVQKU.js","assets/md-FpysF-ZB.js","assets/md-Bj_nZY8X.js","assets/slidev/CodeBlockWrapper-CQZa4iH6.js","assets/postgresql-D4Y585vs.js","assets/slidev/env-Dt7iSQsP.js","assets/dist-DQYE-D8Q.js","assets/slidev/dark-EKFOVdH4.js","assets/slidev/utils-C3xGfiSd.js","assets/preload-helper-Csg5rgi5.js","assets/postgresql-Dm3qx1Ec.css","assets/modules/unplugin-icons-Bl1MZwmg.js","assets/md-BVTBObD6.js","assets/md-FUm-GQCO.js","assets/md-CA5BIp_6.js","assets/md-Bf4JENGi.js","assets/slidev/md-C7e_KIQd.js","assets/md-BHxgjKuQ.js","assets/md-CyGdobCB.js","assets/md-Bu_1H0sz.js","assets/md-zWufdsmV.js","assets/md-TSDXMag7.js","assets/md-CKDtT9I0.js","assets/md-eiBxcYjN.js"])))=>i.map(i=>d[i]);
import{n as N}from"./rolldown-runtime-CGguqr29.js";import{C as lo,E as mf,F as hf,G as i,I as a,L as o,O as s,R as c,S as l,T as u,_ as d,d as f,et as E,h as m,it as h,j,lt as _,m as v,mt as y,ot as b,pt as ee,st as x,t as S,ut as te,v as ne,x as re,yt as ie}from"./modules/vue-BQiR2FEN.js";import{o as C,r as ae,t as oe}from"./dist-DQYE-D8Q.js";import{i as se,l as ce,t as le}from"./slidev/env-Dt7iSQsP.js";import{n as ue,t as de}from"./_plugin-vue_export-helper-D5Moaq9g.js";import{C as fe,F as pe,O,a as T,f as me,k as he,m as ge,n as _e,o as et,p,t as tt,w as nt}from"./slidev/dist-DRgqCl2M.js";import{n as rt,t as it}from"./slidev/utils-C3xGfiSd.js";import{r as at,t as D}from"./preload-helper-Csg5rgi5.js";import{S as ot,d as st,n as ct,p as lt}from"./slidev/context-Bm-tS1bf.js";function ut(e){return typeof e==`object`||`displayName`in e||`props`in e||`__vccOpts`in e}function dt(e){return e.__esModule||e[Symbol.toStringTag]===`Module`||e.default&&ut(e.default)}function ft(e,t){let n={};for(let r in t){let i=t[r];n[r]=A(i)?i.map(e):e(i)}return n}function pt(e,t){let n={};for(let r in e)n[r]=r in t?t[r]:e[r];return n}function mt(e,t){return k(Error(),{type:e,[_t]:!0},t)}function w(e,t){return e instanceof Error&&_t in e&&(t==null||!!(e.type&t))}var ht,k,gt,A,_t,en,tn,nn,rn,an,on,sn;function g(){return(g=N((()=>{ht=e=>e.startsWith(`/`),k=Object.assign,gt=()=>{},A=Array.isArray,_t=Symbol(``),en=function(e){return e[e.aborted=4]=`aborted`,e[e.cancelled=8]=`cancelled`,e[e.duplicated=16]=`duplicated`,e}({}),tn=Symbol(``),nn=Symbol(``),rn=Symbol(``),an=Symbol(``),on=Symbol(``),sn=Symbol(``)})))()}function cn(e){return e==null?``:encodeURI(``+e).replace(mr,`|`).replace(lr,`[`).replace(ur,`]`)}function ln(e){return cn(e).replace(sr,`%2B`).replace(gr,`+`).replace(nr,`%23`).replace(rr,`%26`).replace(cr,`%27`).replace(fr,"`").replace(pr,`{`).replace(hr,`}`).replace(dr,`^`)}function un(e){return ln(e).replace(ar,`%3D`)}function dn(e){if(e==null)return null;try{return decodeURIComponent(``+e)}catch{}return``+e}function fn(e,t,n=`/`){let r,i={},a=``,o=``,s=t.indexOf(`#`),c=t.indexOf(`?`);return(c=s>=0&&c>s?-1:c)>=0&&(r=t.slice(0,c),a=t.slice(c,s>0?s:t.length),i=e(a.slice(1))),s>=0&&(r??=t.slice(0,s),o=t.slice(s,t.length)),r=function(e,t){if(ht(e))return e;if(!e)return t;let n=t.split(`/`),r=e.split(`/`),i=r[r.length-1];(i===`..`||i===`.`)&&r.push(``);let a=n.length-1,o,s;for(o=0;o<r.length;o++)if((s=r[o])!==`.`){if(s===`..`)a>1&&a--;else break}return n.slice(0,a).join(`/`)+`/`+r.slice(o).join(`/`)}(r??t,n),{fullPath:r+a+o,path:r,query:i,hash:dn(o)}}function pn(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||`/`}function mn(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function hn(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!gn(e[n],t[n]))return!1;return!0}function gn(e,t){return A(e)?_n(e,t):A(t)?_n(t,e):(e&&e.valueOf())===(t&&t.valueOf())}function _n(e,t){return A(t)?e.length===t.length&&e.every((e,n)=>e===t[n]):e.length===1&&e[0]===t}function er(e){let t={};for(let n in M)Object.defineProperty(t,n,{get:()=>e.value[n],enumerable:!0});return x(t)}function tr(e){return typeof e==`string`||typeof e==`symbol`}var nr,rr,ir,ar,or,sr,cr,lr,ur,dr,fr,pr,mr,hr,gr,_r,ei,M;function ti(){return(ti=N((()=>{g(),S(),nr=/#/g,rr=/&/g,ir=/\//g,ar=/=/g,or=/\?/g,sr=/\+/g,cr=/'/g,lr=/%5B/g,ur=/%5D/g,dr=/%5E/g,fr=/%60/g,pr=/%7B/g,mr=/%7C/g,hr=/%7D/g,gr=/%20/g,_r=/\/$/,ei=e=>e.replace(_r,``),M={path:`/`,name:void 0,params:{},query:{},hash:``,fullPath:`/`,matched:[],meta:{},redirectedFrom:void 0}})))()}function ni(e){let t=s(rn),n=s(an),r=v(()=>{let n=y(e.to);return t.resolve(n)}),i=v(()=>{let{matched:e}=r.value,{length:t}=e,i=e[t-1],a=n.matched;if(!i||!a.length)return-1;let o=a.findIndex(mn.bind(null,i));if(o>-1)return o;let s=ii(e[t-2]);return t>1&&ii(i)===s&&a[a.length-1].path!==s?a.findIndex(mn.bind(null,e[t-2])):o}),a=v(()=>i.value>-1&&function(e,t){for(let n in t){let r=t[n],i=e[n];if(A(r)){if(!A(i)||i.length!==r.length||r.some((e,t)=>e.valueOf()!==i[t].valueOf()))return!1}else if(r!==i)return!1}return!0}(n.params,r.value.params)),o=v(()=>i.value>-1&&i.value===n.matched.length-1&&hn(n.params,r.value.params));return{route:r,href:v(()=>r.value.href),isActive:a,isExactActive:o,navigate:function(n={}){if(ri(n)){n.preventDefault?.();let r=t[y(e.replace)?`replace`:`push`](y(e.to)).catch(gt);return e.viewTransition&&typeof document<`u`&&`startViewTransition`in document&&document.startViewTransition(()=>r),r}return Promise.resolve()}}}function ri(e,t=e.currentTarget){return!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.defaultPrevented||e.button||li.test(t?.getAttribute?.(`target`)||``))}function ii(e){return e?e.aliasOf?e.aliasOf.path:e.path:``}function ai(e,t,n){(t.enterCallbacks&&t.enterCallbacks[n]||[]).forEach(t=>t(e))}function oi(e,t){if(!e)return null;let n=e(t);return n.length===1?n[0]:n}var si,ci,li,ui,di,fi;function pi(){return(pi=N((()=>{g(),ti(),S(),si=typeof document<`u`,ci=l({name:`RouterLink`,compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:`page`},viewTransition:Boolean},useLink:ni,setup(e,{slots:t}){let n=h(ni(e)),{options:r}=s(rn),i=v(()=>({[ui(e.activeClass,r.linkActiveClass,`router-link-active`)]:n.isActive,[ui(e.exactActiveClass,r.linkExactActiveClass,`router-link-exact-active`)]:n.isExactActive}));return()=>{var r;let a=t.default&&((r=t.default(n)).length===1?r[0]:r);return e.custom?a:u(`a`,{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:i.value},a)}}}),li=/\b_blank\b/i,ui=(e,t,n)=>e??t??n,di={name:{type:String,default:`default`},route:Object},fi=l({name:`RouterView`,inheritAttrs:!1,props:di,compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){let[r,a,o,l,d]=function(e,t){let n=s(on),r=v(()=>e.route||n.value),a=s(nn,0),o=v(()=>{let e=y(a),{matched:t}=r.value,n;for(;(n=t[e])&&!n.components;)e++;return e}),l=v(()=>r.value.matched[o.value]);c(nn,v(()=>o.value+1)),c(tn,l),c(on,r),c(an,er(r));let u=new Set;c(sn,u);let d=_(),f=M;return i(()=>[d.value,l.value,e.name],([e,n,r],[i,a,o])=>{n&&a&&a!==n&&e&&e===i&&(n.leaveGuards.size||(n.leaveGuards=a.leaveGuards),n.updateGuards.size||(n.updateGuards=a.updateGuards)),t&&e&&n&&(!a||!mn(n,a)||!i)&&t(e,n,r)},{flush:`post`}),[r,l,d,e=>{if(f!==e&&r.value===e){let t=f;f=e;for(let n of u)n(e,t)}}]}(e,ai),{app:f}=lo().appContext;return()=>{let i=r.value,s=e.name,c=a.value,d=c&&c.components[s];if(!d)return oi(n.default,{Component:d,route:i});let E=e=>{c.instances&&(c.instances[s]=o.value),j(()=>{for(;!e.el&&e.component;)e=e.component.subTree;e.el?.getRootNode()===f._container.getRootNode()&&l(i)})},m=c.props[s],h=m?m===!0?i.params:typeof m==`function`?m(i):m:null,_=u(d,k({},h,t,{onVnodeUnmounted:e=>{e.component.isUnmounted&&c.instances&&(c.instances[s]=null)},onVnodeMounted:E,onVnodeUpdated:E,ref:o}));return oi(n.default,{Component:_,route:i})||_}}})})))()}function mi(e,t){return e.replace(oa,`#`)+t}function hi(){try{sessionStorage[sa]=JSON.stringify(ca)}catch{}}function gi(e,t){let n=history.state?.position??window.navigation?.currentEntry?.index;return(n==null?-1:n-t)+e}function _i(e,t=0){history.scrollRestoration===`manual`&&(ca[gi(e,t)]={left:window.scrollX,top:window.scrollY},hi())}function ea(e,t=!1){for(let n in ca){let r=parseInt(n,10);(r===e||!t&&r>e)&&delete ca[n]}hi()}function ta(e,t){let{pathname:n,search:r,hash:i}=t,a=e.indexOf(`#`);if(a>-1){let t=i.includes(e.slice(a))?e.slice(a).length:1,n=i.slice(t);return n[0]!==`/`&&(n=`/`+n),pn(n,``)}return pn(n,e)+r+i}function na(e,t,n,r=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length}}function e(e){e=function(e){if(!e){if(si){let t=document.querySelector(`base`);e=t&&t.getAttribute(`href`)||`/`,e=e.replace(/^\w+:\/\/[^/]+/,``)}else e=`/`}return e[0]!==`/`&&e[0]!==`#`&&(e=`/`+e),ei(e)}(e);let t=function(e){let{history:t,location:n}=window,r={value:ta(e,n)},i={value:t.state};i.value||a(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0},!0);function a(r,a,o){let s=e.indexOf(`#`),c=s>-1?(n.host&&document.querySelector(`base`)?e:e.slice(s))+r:`/.`+e+r;try{t[o?`replaceState`:`pushState`](a,``,c),i.value=a}catch(e){console.error(e),n[o?`replace`:`assign`](c)}}return{location:r,state:i,push:function(e,n){let o=k({},i.value,t.state,{forward:e});a(o.current,o,!0),ea(o.position),_i(o.current),a(e,k({},na(r.value,e,null),{position:o.position+1},n),!1),r.value=e},replace:function(e,n){let o=k({},t.state,na(i.value.back,e,i.value.forward,!0),n,{position:i.value.position});a(e,o,!0),ea(o.position,!0),r.value=e}}}(e),n=function(e,t,n,r){let i=[],a=[],o=null,s=({state:a})=>{let s=ta(e,location),c=n.value,l=t.value,u=0;if(a){if(n.value=s,t.value=a,o&&o===c){o=null;return}u=l?a.position-l.position:0}else t.value=k({},l,{back:c,forward:null,position:l.position+1}),r(s);i.forEach(e=>{e(n.value,c,{delta:u,type:`pop`,direction:u?u>0?`forward`:`back`:``})})};function c(){_i(n.value)}return window.addEventListener(`popstate`,s),window.addEventListener(`pagehide`,c),{pauseListeners:function(){o=n.value},listen:function(e){i.push(e);let t=()=>{let t=i.indexOf(e);t>-1&&i.splice(t,1)};return a.push(t),t},destroy:function(){for(let e of a)e();a=[],window.removeEventListener(`popstate`,s),window.removeEventListener(`pagehide`,c)}}}(e,t.state,t.location,t.replace),r=k({location:``,base:e,go:function(e,t=!0){t||n.pauseListeners(),history.go(e)},createHref:mi.bind(null,e)},t,n);return Object.defineProperty(r,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(r,"state",{enumerable:!0,get:()=>t.state.value}),r}function ra(e){let t={};if(e===``||e===`?`)return t;let n=(e[0]===`?`?e.slice(1):e).split(`&`);for(let e=0;e<n.length;++e){let r=n[e].replace(sr,` `),i=r.indexOf(`=`),a=dn(i<0?r:r.slice(0,i)),o=i<0?null:dn(r.slice(i+1));if(a in t){let e=t[a];A(e)||(e=t[a]=[e]),e.push(o)}else t[a]=o}return t}function ia(e){let t=``;for(let n in e){let r=e[n];n=un(n),r==null?r!==void 0&&(t+=(t.length?`&`:``)+n):(A(r)?r.map(e=>e&&ln(e)):[r&&ln(r)]).forEach(e=>{e!==void 0&&(t+=(t.length?`&`:``)+n,e!=null&&(t+=`=`+e))})}return t}function aa(){let e=[];return{add:function(t){return e.push(t),()=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)}},list:()=>e.slice(),reset:function(){e=[]}}}var oa,sa,ca,la,ua;function da(){return(da=N((()=>{pi(),g(),ti(),S(),oa=/^[^#]+#/,sa=`vue-router:scroll`,ca=function(){try{return k({},JSON.parse(sessionStorage[sa]))}catch{return{}}}(),la={type:0,value:``},ua=/[a-zA-Z0-9_]/})))()}function P(e,t,n,r,i,a=e=>e()){let o=r&&(r.enterCallbacks[i]=r.enterCallbacks[i]||[]);return()=>new Promise((s,c)=>{let l=e=>{e===!1?c(mt(4,{from:n,to:t})):e instanceof Error?c(e):typeof e==`string`||e&&typeof e==`object`?c(mt(2,{from:t,to:e})):(o&&r.enterCallbacks[i]===o&&typeof e==`function`&&o.push(e),s())},u=a(()=>e.call(r?r.instances[i]:void 0,t,n,l)),d=Promise.resolve(u);e.length<3&&(d=d.then(l)),d.catch(e=>c(e))})}function fa(e,t){return e.__vapor?void 0:(e.__vccOpts||e)[t]}function pa(e,t,n,r,i=e=>e()){let a=[];for(let o of e)for(let e in o.components){let s=o.components[e];if(t===`beforeRouteEnter`||o.instances[e]){if(ut(s)){let c=fa(s,t);c&&a.push(P(c,n,r,o,e,i))}else{let c=s();a.push(()=>c.then(a=>{if(!a)throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);let s=dt(a)?a.default:a;o.mods[e]=a,o.components[e]=s;let c=fa(s,t);return c&&P(c,n,r,o,e,i)()}))}}}return a}function ma(){return(ma=N((()=>{ti(),g(),S()})))()}function ha(){return s(rn)}function ga(e){return s(an)}function _a(){return(_a=N((()=>{S(),g()})))()}function eo(e,t){let n=0;for(;n<e.length&&n<t.length;){let r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===80?-1:1:e.length>t.length?t.length===1&&t[0]===80?1:-1:0}function to(e,t){let n=0,r=e.score,i=t.score;for(;n<r.length&&n<i.length;){let e=eo(r[n],i[n]);if(e)return e;n++}if(Math.abs(i.length-r.length)===1){if(no(r))return 1;if(no(i))return-1}return i.length-r.length}function no(e){let t=e[e.length-1];return e.length>0&&t[t.length-1]<0}function ro(e,t,n){let r=function(e,t){let n=k({},fo,t),r=[],i=n.start?`^`:``,a=[],o=e.some(e=>e.some(e=>e.type===1&&/\\[1-9k]/.test(e.regexp||``)));for(let t of e){let e=t.length?[]:[90];n.strict&&!t.length&&(i+=`/`);for(let r=0;r<t.length;r++){let s=t[r],c=40+(n.sensitive?.25:0);if(s.type===0)r||(i+=`/`),i+=s.value.replace(po,`\\$&`),c+=40;else if(s.type===1){let{value:e,repeatable:n,optional:l,regexp:u}=s;a.push({name:e,repeatable:n,optional:l});let d=u||uo;if(d!==uo){c+=10;try{RegExp(`(${d})`)}catch(t){throw Error(`Invalid custom RegExp for param "${e}" (${d}): `+t.message)}}let f=n&&d!==`.+`&&d!==`.*`?`((?:${d})(?:/(?:${d}))*)`:`(${d})`,E=t[r+1],m=t[r+2];o||u||n||!m||m.type!==1||m.regexp||E.type!==0||(f=`([^/](?:(?!${E.value.replace(po,`\\$&`)})[^/])*)`),r||(f=l&&t.length<2?`(?:/${f})`:`/`+f),l&&(f+=`?`),i+=f,c+=20,l&&(c+=-8),n&&(c+=-20),d===`.*`&&(c+=-50)}e.push(c)}r.push(e)}if(n.strict&&n.end){let e=r.length-1;r[e][r[e].length-1]+=.7000000000000001}n.strict||(i+=`/?`),n.end?i+=`$`:n.strict&&!i.endsWith(`/`)&&(i+=`(?:/|$)`);let s=new RegExp(i,n.sensitive?``:`i`);return{re:s,score:r,keys:a,parse:function(e){let t=e.match(s),n={};if(!t)return null;for(let e=1;e<t.length;e++){let r=t[e]||``,i=a[e-1];n[i.name]=r&&i.repeatable?r.split(`/`):r}return n},stringify:function(t){let n=``,r=!1;for(let i of e){r&&n.endsWith(`/`)||(n+=`/`),r=!1;for(let e of i)if(e.type===0)n+=e.value;else if(e.type===1){let{value:a,repeatable:o,optional:s}=e,c=a in t?t[a]:``;if(A(c)&&!o)throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);let l=A(c)?c.join(`/`):c;if(!l){if(s)i.length<2&&(n.endsWith(`/`)?n=n.slice(0,-1):r=!0);else throw Error(`Missing required param "${a}"`)}n+=l}}return n||`/`}}}(function(e){if(!e)return[[]];if(e===`/`)return[[la]];if(!ht(e))throw Error(`Invalid path "${e}"`);function t(e){throw Error(`ERR (${n})/"${l}": ${e}`)}let n=0,r=n,i=[],a;function o(){a&&i.push(a),a=[]}let s=0,c,l=``,u=``;function d(){if(!l)return;let r=a[a.length-1];if(r?.type===1&&r.repeatable)throw SyntaxError(`Invalid path "${e}"`);if(n===0)a.push({type:0,value:l});else if(n===1||n===2||n===3){if(a.length&&(c===`*`||c===`+`))throw SyntaxError(`Invalid path "${e}"`);a.push({type:1,value:l,regexp:u,repeatable:c===`*`||c===`+`,optional:c===`*`||c===`?`})}else t(`Invalid state to consume buffer`);l=``}function f(){l+=c}for(;s<e.length;)switch(c=e[s++],n){case 0:c===`\\`?(r=n,n=4):c===`/`?(l&&d(),o()):c===`:`?(d(),n=1):f();break;case 4:f(),n=r;break;case 1:c===`(`?n=2:ua.test(c)?f():(d(),n=0,c!==`*`&&c!==`?`&&c!==`+`&&s--);break;case 2:c===`)`?u[u.length-1]==`\\`?u=u.slice(0,-1)+c:n=3:u+=c;break;case 3:d(),n=0,c!==`*`&&c!==`?`&&c!==`+`&&s--,u=``;break;default:t(`Unknown state`)}return n===2&&t(`Unfinished custom RegExp for param "${l}"`),d(),o(),i}(e.path),n),i=k(r,{record:e,parent:t,children:[],alias:[]});return t&&!i.record.aliasOf==!t.record.aliasOf&&t.children.push(i),i}function io(e,t){let n={};for(let r of t)r in e&&(n[r]=e[r]);return n}function ao(e){let t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:function(e){let t={},n=e.props||!1;if(`component`in e)t.default=n;else for(let r in e.components)t[r]=typeof n==`object`?n[r]:n;return t}(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:`components`in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function oo(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function so(e,t,n){for(let r in t)if(t[r]==null){let i=e.keys.find(e=>e.name===r);i&&!i.optional&&r in n?t[r]=n[r]:delete t[r]}}function co({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function t(e){let t=e.matcher||function(e,t){let n=[],r=new Map;function i(e,n,r){let s=!r,c=ao(e);c.aliasOf=r&&r.record;let l=pt(t,e),u=[c];if(`alias`in e){let t=typeof e.alias==`string`?[e.alias]:e.alias;for(let e of t)u.push(ao(k({},c,{components:r?r.record.components:c.components,path:e,aliasOf:r?r.record:c})))}let d,f;for(let t of u){let{path:u}=t;if(n&&!ht(u)){let e=n.record.path,r=e[e.length-1]===`/`?``:`/`;t.path=n.record.path+(u&&r+u)}if(d=ro(t,n,l),r?r.alias.push(d):((f||=d)!==d&&f.alias.push(d),s&&e.name&&!oo(d)&&a(e.name)),co(d)&&o(d),c.children){let e=c.children;for(let t=0;t<e.length;t++)i(e[t],d,r&&r.children[t])}r||=d}return f?()=>{a(f)}:gt}function a(e){if(tr(e)){let t=r.get(e);t&&(r.delete(e),n.splice(n.indexOf(t),1),t.children.forEach(a),t.alias.forEach(a))}else{let t=n.indexOf(e);t>-1&&(n.splice(t,1),e.record.name&&r.delete(e.record.name)),e.children.forEach(a),e.alias.forEach(a)}}function o(e){let t=function(e,t){let n=0,r=t.length;for(;n!==r;){let i=n+r>>1;to(e,t[i])<0?r=i:n=i+1}let i=function(e){let t=e;for(;t=t.parent;)if(co(t)&&to(e,t)===0)return t}(e);return i&&(r=t.lastIndexOf(i,r-1)),r}(e,n);n.splice(t,0,e),e.record.name&&!oo(e)&&r.set(e.record.name,e)}return t=pt(mo,t),e.forEach(e=>i(e)),{addRoute:i,resolve:function(e,t){let i,a={},o,s;if(`name`in e&&e.name){if(!(i=r.get(e.name)))throw mt(1,{location:e});s=i.record.name;let n=io(t.params,i.keys.filter(e=>!e.optional).concat(i.parent?i.parent.keys.filter(e=>e.optional):[]).map(e=>e.name));a=k({},n,e.params&&io(e.params,i.keys.map(e=>e.name))),so(i,a,n),o=i.stringify(a)}else if(e.path!=null)o=e.path,(i=n.find(e=>e.re.test(o)))&&(a=i.parse(o),s=i.record.name,i.keys.forEach(e=>{e.optional&&!a[e.name]&&delete a[e.name]}));else{if(!(i=t.name?r.get(t.name):n.find(e=>e.re.test(t.path))))throw mt(1,{location:e,currentLocation:t});s=i.record.name,a=k({},t.params,e.params),so(i,a,t.params),o=i.stringify(a)}let c=[],l=i;for(;l;)c.unshift(l.record),l=l.parent;return{name:s,path:o,params:a,matched:c,meta:c.reduce((e,t)=>k(e,t.meta),{})}},removeRoute:a,clearRoutes:function(){n.length=0,r.clear()},getRoutes:function(){return n},getRecordMatcher:function(e){return r.get(e)}}}(e.routes,e),n=e.parseQuery||ra,r=e.stringifyQuery||ia,i=e.history,a=aa(),o=aa(),s=aa(),c=_(M),l=_(0),u=M;si&&e.scrollBehavior&&`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let d=ft.bind(null,e=>``+e),f=ft.bind(null,e=>e==null?e:function(e){return function(e){return cn(e).replace(nr,`%23`).replace(or,`%3F`)}(e).replace(ir,`%2F`)}(e)),E=ft.bind(null,dn);function m(e,a){if(l.value,typeof e==`string`){a||=e.startsWith(`/`)?M:c.value;let r=fn(n,e,a.path),o=t.resolve({path:r.path},a),s=i.createHref(r.fullPath);return k(r,o,{params:E(o.params),redirectedFrom:void 0,href:s})}a=k({},a||(e.path!=null&&e.path.startsWith(`/`)&&!(`name`in e&&e.name)?M:c.value));let o;e.path==null?(o=k({},e,{params:f(e.params)}),a.params=f(a.params)):o=k({},e,{path:fn(n,e.path,a.path).path});let s=t.resolve(o,a),u=e.hash||``;s.params=d(E(s.params));let m=function(e,t){let n=t.query?e(t.query):``;return t.path+(n&&`?`)+n+(t.hash||``)}(r,k({},e,{hash:function(e){return cn(e).replace(pr,`{`).replace(hr,`}`).replace(dr,`^`)}(u),path:s.path})),h=i.createHref(m);return k({fullPath:m,hash:u,query:r===ia?function(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[n]=A(r)?r.map(e=>e==null?null:``+e):r==null?r:``+r)}return t}(e.query):e.query||{}},s,{redirectedFrom:void 0,href:h})}function h(e){return typeof e==`string`?fn(n,e,c.value.path):k({},e)}function v(e,t){if(u!==e)return mt(8,{from:t,to:e})}function b(e){return x(e)}function ee(e,t){let n=e.matched[e.matched.length-1];if(n&&n.redirect){let{redirect:r}=n,i=typeof r==`function`?r(e,t):r;return typeof i==`string`&&(i=i.includes(`?`)||i.includes(`#`)?i=h(i):{path:i},i.params={}),k({query:e.query,hash:e.hash,params:i.path==null?e.params:{}},i)}}function x(e,t){let n=u=m(e),i=c.value,a=e.state,o=e.force,s=e.replace===!0,l=ee(n,i);if(l)return x(k(h(l),{state:typeof l==`object`?k({},a,l.state):a,force:o,replace:s}),t||n);let d=n,f;return d.redirectedFrom=t,!o&&function(e,t,n){let r=t.matched.length-1,i=n.matched.length-1;return r>-1&&r===i&&mn(t.matched[r],n.matched[i])&&hn(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}(r,i,n)&&(f=mt(16,{to:d,from:i}),ue(i,i)),(f?Promise.resolve(f):ne(d,i)).catch(e=>w(e)?w(e,2)?e:le(e):ce(e,d,i)).then(e=>{if(e){if(w(e,2))return x(k({replace:s},h(e.to),{state:typeof e.to==`object`?k({},a,e.to.state):a,force:o}),t||d)}else e=ie(d,i,!0,s,a);return re(d,i,e),e})}function S(e,t){let n=v(e,t);return n?Promise.reject(n):Promise.resolve()}function te(e){let t=pe.values().next().value;return t&&typeof t.runWithContext==`function`?t.runWithContext(e):e()}function ne(e,t){let n,[r,i,s]=function(e,t){let n=[],r=[],i=[],a=Math.max(t.matched.length,e.matched.length);for(let o=0;o<a;o++){let a=t.matched[o];a&&(e.matched.find(e=>mn(e,a))?r.push(a):n.push(a));let s=e.matched[o];s&&(t.matched.find(e=>mn(e,s))||i.push(s))}return[n,r,i]}(e,t);n=pa(r.reverse(),`beforeRouteLeave`,e,t);for(let i of r)i.leaveGuards.forEach(r=>{n.push(P(r,e,t))});let c=S.bind(null,e,t);return n.push(c),T(n).then(()=>{n=[];for(let r of a.list())n.push(P(r,e,t));return n.push(c),T(n)}).then(()=>{n=pa(i,`beforeRouteUpdate`,e,t);for(let r of i)r.updateGuards.forEach(r=>{n.push(P(r,e,t))});return n.push(c),T(n)}).then(()=>{n=[];for(let r of s)if(r.beforeEnter){if(A(r.beforeEnter))for(let i of r.beforeEnter)n.push(P(i,e,t));else n.push(P(r.beforeEnter,e,t))}return n.push(c),T(n)}).then(()=>(e.matched.forEach(e=>e.enterCallbacks={}),n=pa(s,`beforeRouteEnter`,e,t,te),n.push(c),T(n))).then(()=>{n=[];for(let r of o.list())n.push(P(r,e,t));return n.push(c),T(n)}).catch(e=>w(e,8)?e:Promise.reject(e))}function re(e,t,n){s.list().forEach(r=>te(()=>r(e,t,n)))}function ie(e,t,n,r,a){let o=v(e,t);if(o)return o;let s=t===M,l=si&&(s||!n)&&function(e){let t=gi(e,0),n=ca[t];return delete ca[t],hi(),n}(e.fullPath);n&&(r||s?i.replace(e.fullPath,a):i.push(e.fullPath,a)),c.value=e,ue(e,t,l),le()}let C,ae=aa(),oe=aa(),se;function ce(e,t,n){le(e);let r=oe.list();return r.length?r.forEach(r=>r(e,t,n)):console.error(e),Promise.reject(e)}function le(e){return se||(se=!e,C||=i.listen((e,t,n)=>{if(!O.listening)return;let r=m(e),a=ee(r,O.currentRoute.value);if(a){x(k(a,{replace:!0,force:!0}),r).catch(gt);return}u=r;let o=c.value;si&&n.delta&&_i(o.fullPath,n.delta),ne(r,o).catch(e=>w(e,12)?e:w(e,2)?(x(k(h(e.to),{force:!0}),r).then(e=>{w(e,20)&&!n.delta&&n.type===`pop`&&i.go(-1,!1)}).catch(gt),Promise.reject()):(n.delta&&i.go(-n.delta,!1),ce(e,r,o))).then(e=>{(e||=ie(r,o,!1))&&(n.delta&&!w(e,8)?i.go(-n.delta,!1):n.type===`pop`&&w(e,20)&&i.go(-1,!1)),re(r,o,e)}).catch(gt)}),ae.list().forEach(([t,n])=>e?n(e):t()),ae.reset()),e}function ue(t,n,r){let{scrollBehavior:i}=e;return!si||!i?Promise.resolve():j().then(()=>i(t,n,r||null)).then(e=>t===c.value&&e&&function(e){let t;if(`el`in e){let n=e.el,r=typeof n==`string`&&n.startsWith(`#`),i=typeof n==`string`?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;t=function(e,t){let n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}(i,e)}else t=e;`scrollBehavior`in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left==null?window.scrollX:t.left,t.top==null?window.scrollY:t.top)}(e)).catch(e=>t===c.value&&ce(e,t,n))}let de=e=>i.go(e),fe,pe=new Set,O={currentRoute:c,listening:!0,addRoute:function(e,n){let r,i;tr(e)?(r=t.getRecordMatcher(e),i=n):i=e;let a=t.addRoute(i,r);return l.value++,()=>{a(),l.value++}},removeRoute:function(e){let n=t.getRecordMatcher(e);n&&(t.removeRoute(n),l.value++)},clearRoutes:function(){t.clearRoutes(),l.value++},hasRoute:function(e){return!!t.getRecordMatcher(e)},getRoutes:function(){return t.getRoutes().map(e=>e.record)},resolve:m,options:e,push:b,replace:function(e){return b(k(h(e),{replace:!0}))},go:de,back:()=>de(-1),forward:()=>de(1),beforeEach:a.add,beforeResolve:o.add,afterEach:s.add,onError:oe.add,isReady:function(){return se&&c.value!==M?Promise.resolve():new Promise((e,t)=>{ae.add([e,t])})},install(e){e.vapor||(e.component(`RouterLink`,ci),e.component(`RouterView`,fi)),e.config.globalProperties.$router=O,Object.defineProperty(e.config.globalProperties,"$route",{enumerable:!0,get:()=>y(c)}),si&&!fe&&c.value===M&&(fe=!0,b(i.location).catch(e=>{})),e.provide(rn,O),e.provide(an,er(c)),e.provide(on,c);let t=e.unmount;pe.add(e),e.unmount=function(){pe.delete(e),pe.size<1&&(u=M,C&&C(),C=null,c.value=M,fe=!1,se=!1),t()}}};function T(e){return e.reduce((e,t)=>e.then(()=>te(t)),Promise.resolve())}return O}var uo,fo,po,mo;function ho(){return(ho=N((()=>{da(),g(),ti(),S(),ma(),pi(),_a(),uo=`[^/]+?`,fo={sensitive:!1,strict:!1,start:!0,end:!0},po=/[.+*?^${}()[\]/\\|]/g,mo={strict:!1,end:!0,sensitive:!1}})))()}function go(e,t){return o(),ne(`div`,es,ie(`Failed to fetch this slide. Please check your network connection.`))}var _o,es,F;function ts(){return(ts=N((()=>{S(),ue(),_o={},es={class:`px-4 py-10 text-center text-red-700 dark:text-red-500 font-bold font-mono`},F=de(_o,[[`render`,go]])})))()}var ns,rs;function is(){return(is=N((()=>{S(),ns={class:`h-full w-full flex items-center justify-center gap-2 slidev-slide-loading`},rs=l({__name:`SlideLoading`,setup(e){let t=b(!1);return hf(()=>{setTimeout(()=>{t.value=!0},200)}),(e,n)=>(o(),ne(`div`,ns,[t.value?(o(),ne(f,{key:0},[n[0]||=m(`div`,{class:`i-svg-spinners-90-ring-with-bg text-xl`},null,-1),n[1]||=m(`div`,null,`Loading slide...`,-1)],64)):d(`v-if`,!0)]))}})})))()}var as;function os(){return(os=N((()=>{is(),as=rs})))()}var ss,I,cs;function ls(){return(ls=N((()=>{S(),ss={theme:`default`,title:`PostgreSQL Database Fundamentals`,style:`/* =====================================
   GLOBAL SLIDE APPEARANCE
===================================== */

.slidev-page {
  background: #ffffff !important;
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
  border-radius: 0 !important;
}

.slidev-layout {
  box-sizing: border-box;
  padding: 48px 64px;
  color: #26364a;
  background:
    radial-gradient(
      circle at 95% 5%,
      rgba(219, 239, 255, 0.38),
      transparent 30%
    ),
    linear-gradient(
      145deg,
      #ffffff 0%,
      #f8fbff 100%
    );
  font-family: Arial, Helvetica, sans-serif;
  font-size: 21px;
  line-height: 1.45;
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
}

/* =====================================
   HEADINGS
===================================== */

h1 {
  color: #123d68;
  font-size: 43px;
  font-weight: 700;
  line-height: 1.15;
  border-bottom: 2px solid #dceaf5;
  padding-bottom: 12px;
  margin-bottom: 26px;
}

h2 {
  color: #145b91;
  font-size: 33px;
  font-weight: 650;
  margin-bottom: 18px;
}

h3 {
  color: #2878ad;
  font-size: 25px;
  font-weight: 600;
}

strong {
  color: #0878c9;
}

/* =====================================
   LISTS
===================================== */

ul, ol {
  padding-left: 28px;
}

li {
  margin-bottom: 9px;
}

li::marker {
  color: #1685ce;
}

/* =====================================
   CODE BLOCKS
===================================== */

pre {
  background: #172b42 !important;
  color: #eaf4ff !important;
  border: 1px solid #263f59;
  border-radius: 9px;
  padding: 18px 20px;
  font-size: 16px;
  line-height: 1.5;
  box-shadow: none;
}

code {
  background: #edf5fc;
  color: #07569b;
  padding: 3px 6px;
  border-radius: 4px;
}

pre code {
  background: transparent;
  color: inherit;
  padding: 0;
}

/* =====================================
   QUOTATIONS
===================================== */

blockquote {
  border-left: 3px solid #9fc9e8;
  background: #f2f8fd;
  border-radius: 0 7px 7px 0;
  padding: 14px 20px;
  color: #34465a;
}

/* =====================================
   TABLES
===================================== */

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 17px;
}

th {
  background: #eaf4fc;
  color: #145b91;
  font-weight: 650;
}

th, td {
  border: 1px solid #e1eaf2;
  padding: 10px 13px;
  text-align: left;
}

tr:nth-child(even) td {
  background: #f8fbfe;
}

/* =====================================
   SLIDE NUMBER
===================================== */

.slidev-page::after {
  color: #7891a8;
  font-size: 13px;
}

/* =====================================
   PRESENTATION COMPONENTS
===================================== */

.lead {
  justify-content: center;
  text-align: center;
}

.lead h1 {
  border: none;
  font-size: 58px;
}

.subtitle {
  color: #64809a;
  font-size: 24px;
}

.columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  align-items: stretch;
}

.card {
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid #e3edf5;
  border-radius: 9px;
  padding: 17px 20px;
}

.card h3 {
  margin-top: 0;
}

.accent {
  color: #0878c9;
  font-weight: 700;
}

.small {
  font-size: 16px;
  color: #64809a;
}

.result {
  background: #eff7fd;
  border: 1px solid #d8e9f6;
  border-radius: 8px;
  padding: 15px;
  color: #07569b;
  text-align: center;
  font-weight: 700;
}
`},I=h(ss),cs=x({get layout(){return I.layout},get transition(){return I.transition},get class(){return I.class},get clicks(){return I.clicks},get name(){return I.name},get preload(){return I.preload},slide:{content:``,revision:`-pob35x`,frontmatterRaw:`theme: default
title: PostgreSQL Database Fundamentals

style: |
  /* =====================================
     GLOBAL SLIDE APPEARANCE
  ===================================== */

  .slidev-page {
    background: #ffffff !important;
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
    border-radius: 0 !important;
  }

  .slidev-layout {
    box-sizing: border-box;
    padding: 48px 64px;
    color: #26364a;
    background:
      radial-gradient(
        circle at 95% 5%,
        rgba(219, 239, 255, 0.38),
        transparent 30%
      ),
      linear-gradient(
        145deg,
        #ffffff 0%,
        #f8fbff 100%
      );
    font-family: Arial, Helvetica, sans-serif;
    font-size: 21px;
    line-height: 1.45;
    border: none !important;
    outline: none !important;
    box-shadow: none !important;
  }

  /* =====================================
     HEADINGS
  ===================================== */

  h1 {
    color: #123d68;
    font-size: 43px;
    font-weight: 700;
    line-height: 1.15;
    border-bottom: 2px solid #dceaf5;
    padding-bottom: 12px;
    margin-bottom: 26px;
  }

  h2 {
    color: #145b91;
    font-size: 33px;
    font-weight: 650;
    margin-bottom: 18px;
  }

  h3 {
    color: #2878ad;
    font-size: 25px;
    font-weight: 600;
  }

  strong {
    color: #0878c9;
  }

  /* =====================================
     LISTS
  ===================================== */

  ul, ol {
    padding-left: 28px;
  }

  li {
    margin-bottom: 9px;
  }

  li::marker {
    color: #1685ce;
  }

  /* =====================================
     CODE BLOCKS
  ===================================== */

  pre {
    background: #172b42 !important;
    color: #eaf4ff !important;
    border: 1px solid #263f59;
    border-radius: 9px;
    padding: 18px 20px;
    font-size: 16px;
    line-height: 1.5;
    box-shadow: none;
  }

  code {
    background: #edf5fc;
    color: #07569b;
    padding: 3px 6px;
    border-radius: 4px;
  }

  pre code {
    background: transparent;
    color: inherit;
    padding: 0;
  }

  /* =====================================
     QUOTATIONS
  ===================================== */

  blockquote {
    border-left: 3px solid #9fc9e8;
    background: #f2f8fd;
    border-radius: 0 7px 7px 0;
    padding: 14px 20px;
    color: #34465a;
  }

  /* =====================================
     TABLES
  ===================================== */

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 17px;
  }

  th {
    background: #eaf4fc;
    color: #145b91;
    font-weight: 650;
  }

  th, td {
    border: 1px solid #e1eaf2;
    padding: 10px 13px;
    text-align: left;
  }

  tr:nth-child(even) td {
    background: #f8fbfe;
  }

  /* =====================================
     SLIDE NUMBER
  ===================================== */

  .slidev-page::after {
    color: #7891a8;
    font-size: 13px;
  }

  /* =====================================
     PRESENTATION COMPONENTS
  ===================================== */

  .lead {
    justify-content: center;
    text-align: center;
  }

  .lead h1 {
    border: none;
    font-size: 58px;
  }

  .subtitle {
    color: #64809a;
    font-size: 24px;
  }

  .columns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    align-items: stretch;
  }

  .card {
    background: rgba(255, 255, 255, 0.92);
    border: 1px solid #e3edf5;
    border-radius: 9px;
    padding: 17px 20px;
  }

  .card h3 {
    margin-top: 0;
  }

  .accent {
    color: #0878c9;
    font-weight: 700;
  }

  .small {
    font-size: 16px;
    color: #64809a;
  }

  .result {
    background: #eff7fd;
    border: 1px solid #d8e9f6;
    border-radius: 8px;
    padding: 15px;
    color: #07569b;
    text-align: center;
    font-weight: 700;
  }
`,note:``,title:`PostgreSQL Database Fundamentals`,index:0,gridCol:0,gridRow:0,noteHTML:`<p>3333333333</p>
`,images:[],raw:``,frontmatter:I,filepath:``,start:0,sourceIndex:0,id:0,no:1},__clicksContext:null,__preloaded:!1})})))()}function us(){return(us=N((()=>{ls()})))()}var ds,L,fs;function ps(){return(ps=N((()=>{S(),ds={},L=h(ds),fs=x({get layout(){return L.layout},get transition(){return L.transition},get class(){return L.class},get clicks(){return L.clicks},get name(){return L.name},get preload(){return L.preload},slide:{content:``,revision:`-mhavb6`,note:``,title:`Presentation Overview`,level:1,index:1,gridCol:1,gridRow:0,noteHTML:`<p>uifdagyhasifdsoafsdfsdafsdf</p>
`,images:[],raw:``,frontmatter:L,filepath:``,start:239,sourceIndex:1,id:1,no:2},__clicksContext:null,__preloaded:!1})})))()}function ms(){return(ms=N((()=>{ps()})))()}var hs,R,gs;function _s(){return(_s=N((()=>{S(),hs={},R=h(hs),gs=x({get layout(){return R.layout},get transition(){return R.transition},get class(){return R.class},get clicks(){return R.clicks},get name(){return R.name},get preload(){return R.preload},slide:{content:``,revision:`4p5tsf`,note:``,title:`01 — Database Architecture`,level:1,index:2,gridCol:2,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:R,filepath:``,start:278,sourceIndex:2,id:2,no:3},__clicksContext:null,__preloaded:!1})})))()}function ec(){return(ec=N((()=>{_s()})))()}var tc,z,nc;function rc(){return(rc=N((()=>{S(),tc={},z=h(tc),nc=x({get layout(){return z.layout},get transition(){return z.transition},get class(){return z.class},get clicks(){return z.clicks},get name(){return z.name},get preload(){return z.preload},slide:{content:``,revision:`q1ffet`,note:``,title:`PostgreSQL Server Components`,level:1,index:3,gridCol:3,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:z,filepath:``,start:288,sourceIndex:3,id:3,no:4},__clicksContext:null,__preloaded:!1})})))()}function ic(){return(ic=N((()=>{rc()})))()}var ac,B,oc;function sc(){return(sc=N((()=>{S(),ac={},B=h(ac),oc=x({get layout(){return B.layout},get transition(){return B.transition},get class(){return B.class},get clicks(){return B.clicks},get name(){return B.name},get preload(){return B.preload},slide:{content:``,revision:`lpqq08`,note:``,title:`PostgreSQL Memory Architecture`,level:1,index:4,gridCol:4,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:B,filepath:``,start:306,sourceIndex:4,id:4,no:5},__clicksContext:null,__preloaded:!1})})))()}function cc(){return(cc=N((()=>{sc()})))()}var lc,V,uc;function dc(){return(dc=N((()=>{S(),lc={},V=h(lc),uc=x({get layout(){return V.layout},get transition(){return V.transition},get class(){return V.class},get clicks(){return V.clicks},get name(){return V.name},get preload(){return V.preload},slide:{content:``,revision:`-o5wdtc`,note:``,title:`SQL Code Example`,level:1,index:5,gridCol:5,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:V,filepath:``,start:345,sourceIndex:5,id:5,no:6},__clicksContext:null,__preloaded:!1})})))()}function fc(){return(fc=N((()=>{dc()})))()}var pc,H,mc;function hc(){return(hc=N((()=>{S(),pc={},H=h(pc),mc=x({get layout(){return H.layout},get transition(){return H.transition},get class(){return H.class},get clicks(){return H.clicks},get name(){return H.name},get preload(){return H.preload},slide:{content:``,revision:`-x2e1bp`,note:``,title:`Understanding Query Execution`,level:1,index:6,gridCol:6,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:H,filepath:``,start:372,sourceIndex:6,id:6,no:7},__clicksContext:null,__preloaded:!1})})))()}function gc(){return(gc=N((()=>{hc()})))()}var _c,U,el;function tl(){return(tl=N((()=>{S(),_c={},U=h(_c),el=x({get layout(){return U.layout},get transition(){return U.transition},get class(){return U.class},get clicks(){return U.clicks},get name(){return U.name},get preload(){return U.preload},slide:{content:``,revision:`htpvjz`,note:``,title:`PostgreSQL Memory Parameters`,level:1,index:7,gridCol:7,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:U,filepath:``,start:394,sourceIndex:7,id:7,no:8},__clicksContext:null,__preloaded:!1})})))()}function nl(){return(nl=N((()=>{tl()})))()}var rl,W,il;function al(){return(al=N((()=>{S(),rl={},W=h(rl),il=x({get layout(){return W.layout},get transition(){return W.transition},get class(){return W.class},get clicks(){return W.clicks},get name(){return W.name},get preload(){return W.preload},slide:{content:``,revision:`on4cd2`,note:``,title:`Simplified PostgreSQL Architecture`,level:1,index:8,gridCol:8,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:W,filepath:``,start:410,sourceIndex:8,id:8,no:9},__clicksContext:null,__preloaded:!1})})))()}function ol(){return(ol=N((()=>{al()})))()}var sl,G,cl;function ll(){return(ll=N((()=>{S(),sl={},G=h(sl),cl=x({get layout(){return G.layout},get transition(){return G.transition},get class(){return G.class},get clicks(){return G.clicks},get name(){return G.name},get preload(){return G.preload},slide:{content:``,revision:`qupdgj`,note:``,title:`Database Transaction Lifecycle`,level:1,index:9,gridCol:9,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:G,filepath:``,start:460,sourceIndex:9,id:9,no:10},__clicksContext:null,__preloaded:!1})})))()}function ul(){return(ul=N((()=>{ll()})))()}var dl,K,fl;function pl(){return(pl=N((()=>{S(),dl={},K=h(dl),fl=x({get layout(){return K.layout},get transition(){return K.transition},get class(){return K.class},get clicks(){return K.clicks},get name(){return K.name},get preload(){return K.preload},slide:{content:``,revision:`mx00wh`,note:``,title:`Database Performance`,level:1,index:10,gridCol:10,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:K,filepath:``,start:498,sourceIndex:10,id:10,no:11},__clicksContext:null,__preloaded:!1})})))()}function ml(){return(ml=N((()=>{pl()})))()}var hl,q,gl;function _l(){return(_l=N((()=>{S(),hl={},q=h(hl),gl=x({get layout(){return q.layout},get transition(){return q.transition},get class(){return q.class},get clicks(){return q.clicks},get name(){return q.name},get preload(){return q.preload},slide:{content:``,revision:`-a5kwnv`,note:``,title:`Important DBA Principle`,level:1,index:11,gridCol:11,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:q,filepath:``,start:556,sourceIndex:11,id:11,no:12},__clicksContext:null,__preloaded:!1})})))()}function eu(){return(eu=N((()=>{_l()})))()}var tu,J,nu;function ru(){return(ru=N((()=>{S(),tu={},J=h(tu),nu=x({get layout(){return J.layout},get transition(){return J.transition},get class(){return J.class},get clicks(){return J.clicks},get name(){return J.name},get preload(){return J.preload},slide:{content:``,revision:`-gaaqnb`,note:``,title:`PostgreSQL Core Areas`,level:1,index:12,gridCol:12,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:J,filepath:``,start:573,sourceIndex:12,id:12,no:13},__clicksContext:null,__preloaded:!1})})))()}function iu(){return(iu=N((()=>{ru()})))()}var au,Y,ou;function su(){return(su=N((()=>{S(),au={},Y=h(au),ou=x({get layout(){return Y.layout},get transition(){return Y.transition},get class(){return Y.class},get clicks(){return Y.clicks},get name(){return Y.name},get preload(){return Y.preload},slide:{content:``,revision:`-wma15k`,note:``,title:`Database Maintenance Lifecycle`,level:1,index:13,gridCol:13,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:Y,filepath:``,start:643,sourceIndex:13,id:13,no:14},__clicksContext:null,__preloaded:!1})})))()}function cu(){return(cu=N((()=>{su()})))()}var lu,X,uu;function du(){return(du=N((()=>{S(),lu={},X=h(lu),uu=x({get layout(){return X.layout},get transition(){return X.transition},get class(){return X.class},get clicks(){return X.clicks},get name(){return X.name},get preload(){return X.preload},slide:{content:``,revision:`-jl6gqf`,note:``,title:`PostgreSQL Configuration`,level:1,index:14,gridCol:14,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:X,filepath:``,start:681,sourceIndex:14,id:14,no:15},__clicksContext:null,__preloaded:!1})})))()}function fu(){return(fu=N((()=>{du()})))()}var pu,mu,hu;function gu(){return(gu=N((()=>{S(),pu={},mu=h(pu),hu=x({get layout(){return mu.layout},get transition(){return mu.transition},get class(){return mu.class},get clicks(){return mu.clicks},get name(){return mu.name},get preload(){return mu.preload},slide:{content:``,revision:`g1dti0`,note:``,title:`Visual Architecture`,level:1,index:15,gridCol:15,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:mu,filepath:``,start:705,sourceIndex:15,id:15,no:16},__clicksContext:null,__preloaded:!1})})))()}function _u(){return(_u=N((()=>{gu()})))()}var ed,td,nd;function rd(){return(rd=N((()=>{S(),ed={},td=h(ed),nd=x({get layout(){return td.layout},get transition(){return td.transition},get class(){return td.class},get clicks(){return td.clicks},get name(){return td.name},get preload(){return td.preload},slide:{content:``,revision:`-3z3y42`,note:``,title:`Summary & Conclusion`,level:1,index:16,gridCol:16,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:td,filepath:``,start:725,sourceIndex:16,id:16,no:17},__clicksContext:null,__preloaded:!1})})))()}function id(){return(id=N((()=>{rd()})))()}var ad,od,sd;function cd(){return(cd=N((()=>{S(),ad={},od=h(ad),sd=x({get layout(){return od.layout},get transition(){return od.transition},get class(){return od.class},get clicks(){return od.clicks},get name(){return od.name},get preload(){return od.preload},slide:{content:``,revision:`3b44j2`,note:``,title:`Thank You`,level:1,index:17,gridCol:17,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:od,filepath:``,start:741,sourceIndex:17,id:17,no:18},__clicksContext:null,__preloaded:!1})})))()}function ld(){return(ld=N((()=>{cd()})))()}var Z,Q,ud,dd,fd,pd,md,hd,gd,_d,ef,tf,nf,rf,af,of,sf,cf,lf,uf,df,$;function ff(){return(ff=N((()=>{S(),ts(),os(),us(),ms(),ec(),ic(),cc(),fc(),gc(),nl(),ol(),ul(),ml(),eu(),iu(),cu(),fu(),_u(),id(),ld(),at(),Z=Array(18),Q=(e,t)=>re({loader:t,delay:300,loadingComponent:as,errorComponent:F,onError:t=>console.error(`Failed to load slide `+(e+1),t)}),ud=async()=>{try{return Z[0]??=await D(()=>import(`./slidev/md-CuOhO8QZ.js`),__vite__mapDeps([0,1,2,3,4]))}catch(e){return console.error(`slide failed to load`,e),F}},dd=async()=>{try{return Z[1]??=await D(()=>import(`./md-0i86mBmZ.js`),__vite__mapDeps([5,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),F}},fd=async()=>{try{return Z[2]??=await D(()=>import(`./md-C2dsjVhb.js`),__vite__mapDeps([8,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),F}},pd=async()=>{try{return Z[3]??=await D(()=>import(`./md-bYcYVQKU.js`),__vite__mapDeps([9,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),F}},md=async()=>{try{return Z[4]??=await D(()=>import(`./md-FpysF-ZB.js`),__vite__mapDeps([10,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),F}},hd=async()=>{try{return Z[5]??=await D(()=>import(`./md-Bj_nZY8X.js`),__vite__mapDeps([11,1,2,3,4,6,7,12,13,14,15,16,17,18,19,20]))}catch(e){return console.error(`slide failed to load`,e),F}},gd=async()=>{try{return Z[6]??=await D(()=>import(`./md-BVTBObD6.js`),__vite__mapDeps([21,1,2,3,4,6,7,12,13,14,15,16,17,18,19,20]))}catch(e){return console.error(`slide failed to load`,e),F}},_d=async()=>{try{return Z[7]??=await D(()=>import(`./md-FUm-GQCO.js`),__vite__mapDeps([22,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),F}},ef=async()=>{try{return Z[8]??=await D(()=>import(`./md-CA5BIp_6.js`),__vite__mapDeps([23,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),F}},tf=async()=>{try{return Z[9]??=await D(()=>import(`./md-Bf4JENGi.js`),__vite__mapDeps([24,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),F}},nf=async()=>{try{return Z[10]??=await D(()=>import(`./slidev/md-C7e_KIQd.js`),__vite__mapDeps([25,1,13,2,14,15,4,16,17,18,3,19,6,7]))}catch(e){return console.error(`slide failed to load`,e),F}},rf=async()=>{try{return Z[11]??=await D(()=>import(`./md-BHxgjKuQ.js`),__vite__mapDeps([26,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),F}},af=async()=>{try{return Z[12]??=await D(()=>import(`./md-CyGdobCB.js`),__vite__mapDeps([27,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),F}},of=async()=>{try{return Z[13]??=await D(()=>import(`./md-Bu_1H0sz.js`),__vite__mapDeps([28,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),F}},sf=async()=>{try{return Z[14]??=await D(()=>import(`./md-zWufdsmV.js`),__vite__mapDeps([29,1,2,3,4,6,7,12,13,14,15,16,17,18,19,20]))}catch(e){return console.error(`slide failed to load`,e),F}},cf=async()=>{try{return Z[15]??=await D(()=>import(`./md-TSDXMag7.js`),__vite__mapDeps([30,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),F}},lf=async()=>{try{return Z[16]??=await D(()=>import(`./md-CKDtT9I0.js`),__vite__mapDeps([31,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),F}},uf=async()=>{try{return Z[17]??=await D(()=>import(`./md-eiBxcYjN.js`),__vite__mapDeps([32,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),F}},df=[{no:1,meta:cs,load:ud,component:Q(0,ud)},{no:2,meta:fs,load:dd,component:Q(1,dd)},{no:3,meta:gs,load:fd,component:Q(2,fd)},{no:4,meta:nc,load:pd,component:Q(3,pd)},{no:5,meta:oc,load:md,component:Q(4,md)},{no:6,meta:uc,load:hd,component:Q(5,hd)},{no:7,meta:mc,load:gd,component:Q(6,gd)},{no:8,meta:el,load:_d,component:Q(7,_d)},{no:9,meta:il,load:ef,component:Q(8,ef)},{no:10,meta:cl,load:tf,component:Q(9,tf)},{no:11,meta:fl,load:nf,component:Q(10,nf)},{no:12,meta:gl,load:rf,component:Q(11,rf)},{no:13,meta:nu,load:af,component:Q(12,af)},{no:14,meta:ou,load:of,component:Q(13,of)},{no:15,meta:uu,load:sf,component:Q(14,sf)},{no:16,meta:hu,load:cf,component:Q(15,cf)},{no:17,meta:nd,load:lf,component:Q(16,lf)},{no:18,meta:sd,load:uf,component:Q(17,uf)}],$=_(df)})))()}function pf(e){return e.some(e=>(e.meta.slide?.gridRow??0)>0)}function n(e=0,t=0){return`${e+1}.${t+1}`}function r(e){let t=new Map;for(let n of e){let e=n.meta.slide?.gridCol??0,r=t.get(e);r||(r=[],t.set(e,r)),r.push(n)}return[...t.keys()].sort((e,t)=>e-t).map(e=>t.get(e))}function gf(e,t,n,r){let i=e.find(e=>e.no===t)?.meta.slide;if(!i)return;let a=(i.gridCol??0)+n,o=n?0:(i.gridRow??0)+r;return e.find(e=>e.meta.slide?.gridCol===a&&e.meta.slide?.gridRow===o)}function _f(){return(_f=N((()=>{})))()}function ep(e,t,{mode:n=`replace`}={}){let r=ha();return v({get(){let n=r.currentRoute.value.query[e];return n==null?t??null:Array.isArray(n)?n.filter(Boolean):n},set(i){j(()=>{(r.currentRoute.value.query[e]??t?.toString())!==i.toString()&&r[y(n)]({query:{...r.currentRoute.value.query,[e]:`${i}`===t?void 0:i}})})}})}function tp(){return(tp=N((()=>{S(),ho()})))()}function np(e,t,n=!1){let r=e.meta.slide?.frontmatter.routeAlias??e.no;return n?`/export/${r}`:t?`/presenter/${r}`:`/${r}`}function rp(e){return $.value.find(t=>t.no===+e||t.meta.slide?.frontmatter.routeAlias===e)}function ip(e,t,n=!1){return(typeof e==`number`||typeof e==`string`)&&(e=rp(e)),np(e,t,n)}function ap(){return(ap=N((()=>{S(),ff(),ct()})))()}function op(e,t=!1){if(!e||(typeof e==`string`&&(e={name:e}),!e.name))return;let n=e.name.includes(`|`)?e.name:sp[e.name]||e.name;if(n.includes(`|`)){let[e,r]=n.split(`|`).map(e=>e.trim());n=t?r:e}if(n)return{...e,name:n}}var sp;function cp(){return(cp=N((()=>{le(),sp={"slide-left":`slide-left | slide-right`,"slide-right":`slide-right | slide-left`,"slide-up":`slide-up | slide-down`,"slide-down":`slide-down | slide-up`}})))()}function lp(){mm.value=!mm.value}function up(){ih.value+=1,ih.value>3&&(ih.value=1)}function dp(){rh.value=Math.min(2,rh.value+.1)}function fp(){rh.value=Math.max(.5,rh.value-.1)}var pp,mp,hp,gp,_p,em,tm,nm,rm,im,am,om,sm,cm,lm,um,dm,fm,pm,mm,hm,gm,_m,eh,th,nh,rh,ih,ah,oh,sh,ch,lh;function uh(){return(uh=N((()=>{_e(),S(),le(),pp=b(!1),mp=b(!1),hp=b(!1),gp=b(!1),_p=b(!1),em=b(!0),tm=h(new Set),nm=v(()=>tm.size>0),rm=et({xs:460,...tt}),im=fe(),am=ge(),om=v(()=>im.height.value-im.width.value/se.value>120),sm=me(he?document.body:null),cm=T(),lm=v(()=>[`INPUT`,`TEXTAREA`].includes(cm.value?.tagName||``)),um=v(()=>[`BUTTON`,`A`].includes(cm.value?.tagName||``)),dm=p(`slidev-scale`,0),fm=p(`slidev-wake-lock`,!0),pm=p(`slidev-hide-cursor-idle`,!0),p(`slidev-skip-export-pdf-tip`,!1),p(`slidev-export-capture-delay`,400,{listenToStorageChanges:!1}),mm=p(`slidev-presenter-cursor`,!0,{listenToStorageChanges:!1}),hm=p(`slidev-cursor-style`,`cursor`,{listenToStorageChanges:!1}),gm=p(`slidev-show-editor`,!1,{listenToStorageChanges:!1}),_m=p(`slidev-editor-vertical`,!1,{listenToStorageChanges:!1}),eh=p(`slidev-editor-width`,he?window.innerWidth*.4:318,{listenToStorageChanges:!1}),th=p(`slidev-editor-height`,he?window.innerHeight*.4:300,{listenToStorageChanges:!1}),nh=_(null),rh=p(`slidev-presenter-font-size`,1,{listenToStorageChanges:!1}),ih=p(`slidev-presenter-layout`,1,{listenToStorageChanges:!1}),ah={invert:!1,contrast:1,brightness:1,hueRotate:0,saturate:1,sepia:0},oh=p(`slidev-viewer-css-filter`,ah,{listenToStorageChanges:!1,mergeDefaults:!0,deep:!0}),sh=v(()=>Object.keys(ah).some(e=>oh.value[e]!==ah[e])),ch=pe(hp),lh=p(`slidev-sync-directions`,{viewerSend:!0,viewerReceive:!0,presenterSend:!0,presenterReceive:!0},{listenToStorageChanges:!1,mergeDefaults:!0})})))()}function dh(){return(dh=N((()=>{uh()})))()}function fh(e){if(e===!1||e===`false`)return null;if(e==null||e===!0||e===`true`)return`+1`;if(typeof e==`string`&&`+-`.includes(e[0]))return e;let t=+e;return Number.isNaN(t)?(console.error(`Invalid "at" prop value: ${e}`),null):t<=0?(console.warn(`[Slidev] "at" prop value must be greater than 0, but got ${e}, has been set to 1`),1):t}function ph(e,t=0,n){let r=b(!1),i=new Map,o=new Map,s={get current(){return oe(+e.value,t,s.total)},set current(n){e.value=r.value?oe(n,t,s.total):n},clicksStart:t,get relativeSizeMap(){return i},get maxMap(){return o},get isMounted(){return r.value},setup(){hf(()=>{r.value=!0,o=x(o),E(e)||(s.current=e.value)}),a(()=>{r.value=!1,i=new Map,o=new Map})},calculateSince(e,t=1){let n=fh(e);if(n==null)return null;let r,i,a;if(typeof n==`string`){let e=s.currentOffset,o=+n;r=e+o,i=e+o+t-1,a=o+t-1}else r=n,i=n+t-1,a=0;return{start:r,end:1/0,max:i,delta:a,currentOffset:v(()=>s.current-r),isCurrent:v(()=>s.current===r),isActive:v(()=>s.current>=r)}},calculateRange(e){let t=Array.isArray(e)?[fh(e[0]),fh(e[1])]:null;if(t==null)return null;let[n,r]=t,i,a,o;return typeof n==`string`?(i=s.currentOffset+ +n,o=+n):(i=n,o=0),typeof r==`string`?(a=i+ +r,o+=+r):a=r,{start:i,end:a,max:a,delta:o,currentOffset:v(()=>s.current-i),isCurrent:v(()=>s.current===i),isActive:v(()=>i<=s.current&&s.current<a)}},calculate(e){return Array.isArray(e)?s.calculateRange(e):s.calculateSince(e)},register(e,t){if(!t)return;let{delta:n,max:r}=t;i.set(e,n),o.set(e,r)},unregister(e){i.delete(e),o.delete(e)},get currentOffset(){return C(...i.values())},get total(){return n??(r.value?Math.max(0,...o.values()):0)}};return s}function mh(e,t=0){let n=e?.meta.slide?.frontmatter.clicksStart??0,r=b(Math.max(ee(t),n));return i(()=>ee(t),e=>{r.value=Math.max(e,n)}),ph(r,n,e?.meta?.clicks)}function hh(){return(hh=N((()=>{ae(),S()})))()}function gh(e,t,n=1){let r=t.meta.slide.level??n;r&&r>n&&e.length>0&&e[e.length-1].titleLevel<r?gh(e[e.length-1].children,t,n+1):e.push({no:t.no,children:[],level:n,titleLevel:r,path:ip(t.meta.slide?.frontmatter?.routeAlias??t,!1),hideInToc:!!t.meta?.slide?.frontmatter?.hideInToc,title:t.meta?.slide?.title})}function _h(e,t,n=!1,r,i){return e.map(e=>{let a={...e,active:e.no===i?.value,hasActiveParent:n};return a.children.length>0&&(a.children=_h(a.children,t,a.active||a.hasActiveParent,a,i)),r&&(a.active||a.activeParent)&&(r.activeParent=!0),a})}function eg(e,t=1){return e.filter(e=>!e.hideInToc).map(e=>({...e,children:eg(e.children,t+1)}))}function tg(){return(tg=N((()=>{S(),ap()})))()}function ng(e,t,n=b(0),r,a,o){let s=v(()=>$.value.length),c=b(0),l=b(),u=b(0),d=-1/0;function f(){let e=ce.advanceDebounce;if(a.value||!Number.isFinite(e)||e<=0)return!0;let t=performance.now();return t-d<e?!1:(d=t,!0)}let E=v(()=>ip(e.value,r.value)),m=v(()=>e.value.no),h=v(()=>e.value.meta?.layout||(m.value===1?`cover`:`default`)),j=v(()=>e.value.meta.slide.frontmatter),_=v(()=>pf($.value)),y=v(()=>e.value.meta.slide?.gridCol??0),ee=v(()=>e.value.meta.slide?.gridRow??0),x=v(()=>_.value&&!!gf($.value,m.value,-1,0)),S=v(()=>_.value&&!!gf($.value,m.value,1,0)),te=v(()=>_.value&&!!gf($.value,m.value,0,-1)),ne=v(()=>_.value&&!!gf($.value,m.value,0,1)),re=v(()=>t.value.current),ie=v(()=>t.value.clicksStart),C=v(()=>t.value.total),ae=v(()=>$.value[Math.min($.value.length,m.value+1)-1]),se=v(()=>$.value[Math.max(1,m.value-1)-1]),le=v(()=>m.value<$.value.length||re.value<C.value),ue=v(()=>m.value>1||re.value>0),de=v(()=>a.value?void 0:function(e,t,n,r){let i=e>0?n?.meta?.transition:t?.meta?.transition;if(i||=ce.transition||void 0,r){let e=typeof i==`string`?i:i?.name;if(e&&Object.hasOwn(sp,e)){let e=r===`horizontal`?`slide-left`:`slide-up`;i=typeof i==`string`?e:{...i,name:e}}}return op(i,e<0)}(c.value,e.value,se.value,l.value));i(e,(e,t)=>{if(c.value=e.no-t.no,l.value=void 0,_.value){let n=e.meta.slide,r=t.meta.slide;(n?.gridCol??0)===(r?.gridCol??0)?(n?.gridRow??0)!==(r?.gridRow??0)&&(l.value=`vertical`):l.value=`horizontal`}});let fe=function(e,t,n){let r=v(()=>e.value.filter(e=>e.meta?.slide?.title).reduce((e,t)=>(gh(e,t),e),[])),i=v(()=>_h(r.value,n.value,void 0,void 0,t));return v(()=>eg(i.value))}($,m,e);async function pe(e=!1){u.value=1,m.value<$.value.length&&await he(m.value+1,e&&!a.value?st:void 0)}async function O(e=!1){d=-1/0,u.value=-1,m.value>1&&await me(m.value-1,e&&!a.value?st:void 0)}async function T(e,t){if(!_.value)return;let n=gf($.value,m.value,e,t);n&&await me(n.no,0)}async function me(e,t=0,n=!1){d=-1/0,await he(e,t,n)}async function he(e,t=0,i=!1){gp.value=!1;let a=m.value!==e,s=t!==n.value,c=rp(e)?.meta,l=c?.slide?.frontmatter.clicksStart??0;t=oe(t,l,c?.__clicksContext?.total??999999),(i||a||s)&&await o?.push({path:ip(e,r.value,o.currentRoute.value.name===`export`),query:{...o.currentRoute.value.query,clicks:t===0?void 0:t.toString(),embedded:location.search.includes(`embedded`)?`true`:void 0}})}return{slides:$,total:s,currentPath:E,currentSlideNo:m,currentPage:m,currentSlideRoute:e,currentLayout:h,currentFrontmatter:j,currentTransition:de,clicksDirection:u,nextRoute:ae,prevRoute:se,clicksContext:t,clicks:re,clicksStart:ie,clicksTotal:C,hasNext:le,hasPrev:ue,hasGrid:_,currentGridCol:y,currentGridRow:ee,hasLeft:x,hasRight:S,hasUp:te,hasDown:ne,tocTree:fe,navDirection:c,openInEditor:async function(e){return!1},next:async function(){f()&&(u.value=1,C.value<=n.value?await pe():n.value+=1)},prev:async function(){d=-1/0,u.value=-1,n.value<=ie.value?await O(!0):--n.value},go:me,goLast:function(){return me(s.value)},goFirst:function(){return me(1)},goLeft:()=>T(-1,0),goRight:()=>T(1,0),goUp:()=>T(0,-1),goDown:()=>T(0,1),nextSlide:async function(e=!1){f()&&await pe(e)},prevSlide:O,enterPresenter:function(){o?.push({path:ip(m.value,!0),query:{...o.currentRoute.value.query}})},exitPresenter:function(){o?.push({path:ip(m.value,!1),query:{...o.currentRoute.value.query}})}}}function rg(){let e=ag(),t=mf()?O(ot,void 0):void 0;if(!t)return e;let n=te(t).nav;return{...e,...n}}var ig,ag;function og(){return(og=N((()=>{ae(),it(),_e(),S(),ho(),ff(),lt(),le(),tp(),ap(),cp(),dh(),hh(),tg(),ig=nt(()=>{let e=ha(),t=ga(),n=v(()=>(e?.currentRoute?.value?.query,new URLSearchParams(location.search))),r=v(()=>n.value.has(`print`)||t.name===`export`||t.name===`print`),i=b(n.value.get(`print`)===`clicks`),a=v(()=>n.value.has(`embedded`)),o=v(()=>t.name===`play`),s=v(()=>t.name===`presenter`),c=v(()=>t.name===`notes`),l=v(()=>!s.value&&(!ce.remote||n.value.get(`password`)===ce.remote)),u=v(()=>!!t.params.no),d=v(()=>u.value?rp(t.params.no)?.no??1:1),f=v(()=>$.value[d.value-1]),E=t?.query?.range,m=typeof E==`string`?E:n.value.get(`range`)??void 0,h=b(rt($.value.length,m)),j=ep(`clicks`,`0`),_=v(()=>ee(f.value)),y=v({get(){let e=+(j.value||0);return Number.isNaN(e)&&(e=0),e},set(e){gp.value=!1,j.value=e.toString()}});function ee(e){if(e?.meta?.__clicksContext)return e.meta.__clicksContext;let t=e.no,n=ph(v({get(){return d.value===t?Math.max(+(j.value??0),n.clicksStart):d.value>t?st:n.clicksStart},set(e){d.value===t&&(j.value=e.toString())}}),e?.meta.slide?.frontmatter.clicksStart??0,e?.meta.clicks);return e?.meta&&(e.meta.__clicksContext=n),n}return{router:e,currentRoute:v(()=>t),isPrintMode:r,isPrintWithClicks:i,isEmbedded:a,isPlaying:o,isPresenter:s,isNotesViewer:c,isPresenterAvailable:l,hasPrimarySlide:u,currentSlideNo:d,currentSlideRoute:f,clicksContext:_,queryClicksRaw:j,queryClicks:y,printRange:h,getPrimaryClicks:ee}}),ag=nt(()=>{let e=ig(),t=ha(),n=ng(e.currentSlideRoute,e.clicksContext,e.queryClicks,e.isPresenter,e.isPrintMode,t);return i([n.total,e.currentRoute],async()=>{let t=e.currentRoute.value.params.no;e.hasPrimarySlide.value&&!rp(t)&&(t&&t!==`index.html`?await n.go(n.total.value,0,!0):await n.go(1,0,!0))},{flush:`pre`,immediate:!0}),{...n,...e}})})))()}export{$,gm as A,oh as B,um as C,rh as D,ih as E,dm as F,ip as G,fm as H,lh as I,r as J,ap as K,ch as L,pp as M,hp as N,em as O,mm as P,ff as Q,lp as R,lm as S,am as T,im as U,ah as V,rp as W,pf as X,gf as Y,_f as Z,pm as _,hh as a,e as at,uh as b,cm as c,g as ct,fp as d,t as et,_p as f,sh as g,sm as h,mh as i,ha as it,mp as j,nm as k,rm as l,w as lt,eh as m,rg as n,_a as nt,dh as o,da as ot,th as p,n as q,ph as r,ga as rt,nh as s,en as st,og as t,ho as tt,hm as u,gp as v,om as w,_m as x,dp as y,up as z};