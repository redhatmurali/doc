const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/slidev/md-FhNM388L.js","assets/rolldown-runtime-CGguqr29.js","assets/modules/vue-BQiR2FEN.js","assets/slidev/context-Bm-tS1bf.js","assets/slidev/dist-DRgqCl2M.js","assets/md-Bg_w_7Mc.js","assets/slidev/default-DWocq6ex.js","assets/_plugin-vue_export-helper-D5Moaq9g.js","assets/md-B_BjQPKF.js","assets/md-0zImMoOP.js","assets/md-Djb_YvRA.js","assets/md-R1wMbXLg.js","assets/md-TeVhdF3v.js","assets/slidev/CodeBlockWrapper-CqdOEUxi.js","assets/postgresql-CAqHKn0O.js","assets/slidev/env-DaQWrOHC.js","assets/dist-DQYE-D8Q.js","assets/slidev/dark-BOfE0pkB.js","assets/slidev/utils-C3xGfiSd.js","assets/preload-helper-Csg5rgi5.js","assets/postgresql-UHeeUlBZ.css","assets/modules/unplugin-icons-Bl1MZwmg.js","assets/md-7GgKJgNi.js","assets/md-Bwf1TeWo.js","assets/md-CSYgs_5d.js","assets/md-DbFaoMdW.js","assets/slidev/md-Cnx9Vmbs.js","assets/md-CAOnhlpg.js","assets/md-CXckLUzV.js","assets/md-DSsT8pU7.js","assets/md-DmtG9ywI.js","assets/md-3B3ZL9x4.js","assets/md-CbOlzZ9H.js","assets/md-Dyohi52G.js"])))=>i.map(i=>d[i]);
import{n as j}from"./rolldown-runtime-CGguqr29.js";import{C as fo,E as np,F as rp,G as i,I as a,L as o,O as s,R as c,S as l,T as u,_ as d,d as f,et as T,h as m,it as h,j as g,lt as _,m as v,mt as y,ot as b,pt as ee,st as x,t as S,ut as te,v as ne,x as re,yt as ie}from"./modules/vue-BQiR2FEN.js";import{o as C,r as ae,t as oe}from"./dist-DQYE-D8Q.js";import{i as se,l as ce,t as le}from"./slidev/env-DaQWrOHC.js";import{n as ue,t as de}from"./_plugin-vue_export-helper-D5Moaq9g.js";import{C as fe,F as pe,O as me,a as w,f as he,k as ge,m as _e,n as et,o as tt,p,t as nt,w as rt}from"./slidev/dist-DRgqCl2M.js";import{n as it,t as at}from"./slidev/utils-C3xGfiSd.js";import{r as ot,t as E}from"./preload-helper-Csg5rgi5.js";import{S as st,d as ct,n as lt,p as ut}from"./slidev/context-Bm-tS1bf.js";function dt(e){return typeof e==`object`||`displayName`in e||`props`in e||`__vccOpts`in e}function ft(e){return e.__esModule||e[Symbol.toStringTag]===`Module`||e.default&&dt(e.default)}function pt(e,t){let n={};for(let r in t){let i=t[r];n[r]=k(i)?i.map(e):e(i)}return n}function mt(e,t){let n={};for(let r in e)n[r]=r in t?t[r]:e[r];return n}function ht(e,t){return O(Error(),{type:e,[en]:!0},t)}function D(e,t){return e instanceof Error&&en in e&&(t==null||!!(e.type&t))}var gt,O,_t,k,en,tn,nn,rn,an,on,sn,cn;function ln(){return(ln=j((()=>{gt=e=>e.startsWith(`/`),O=Object.assign,_t=()=>{},k=Array.isArray,en=Symbol(``),tn=function(e){return e[e.aborted=4]=`aborted`,e[e.cancelled=8]=`cancelled`,e[e.duplicated=16]=`duplicated`,e}({}),nn=Symbol(``),rn=Symbol(``),an=Symbol(``),on=Symbol(``),sn=Symbol(``),cn=Symbol(``)})))()}function un(e){return e==null?``:encodeURI(``+e).replace(gr,`|`).replace(dr,`[`).replace(fr,`]`)}function dn(e){return un(e).replace(lr,`%2B`).replace(ei,`+`).replace(ir,`%23`).replace(ar,`%26`).replace(ur,`%27`).replace(mr,"`").replace(hr,`{`).replace(_r,`}`).replace(pr,`^`)}function fn(e){return dn(e).replace(sr,`%3D`)}function pn(e){if(e==null)return null;try{return decodeURIComponent(``+e)}catch{}return``+e}function mn(e,t,n=`/`){let r,i={},a=``,o=``,s=t.indexOf(`#`),c=t.indexOf(`?`);return(c=s>=0&&c>s?-1:c)>=0&&(r=t.slice(0,c),a=t.slice(c,s>0?s:t.length),i=e(a.slice(1))),s>=0&&(r??=t.slice(0,s),o=t.slice(s,t.length)),r=function(e,t){if(gt(e))return e;if(!e)return t;let n=t.split(`/`),r=e.split(`/`),i=r[r.length-1];(i===`..`||i===`.`)&&r.push(``);let a=n.length-1,o,s;for(o=0;o<r.length;o++)if((s=r[o])!==`.`){if(s===`..`)a>1&&a--;else break}return n.slice(0,a).join(`/`)+`/`+r.slice(o).join(`/`)}(r??t,n),{fullPath:r+a+o,path:r,query:i,hash:pn(o)}}function hn(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||`/`}function gn(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function _n(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!er(e[n],t[n]))return!1;return!0}function er(e,t){return k(e)?tr(e,t):k(t)?tr(t,e):(e&&e.valueOf())===(t&&t.valueOf())}function tr(e,t){return k(t)?e.length===t.length&&e.every((e,n)=>e===t[n]):e.length===1&&e[0]===t}function nr(e){let t={};for(let n in A)Object.defineProperty(t,n,{get:()=>e.value[n],enumerable:!0});return x(t)}function rr(e){return typeof e==`string`||typeof e==`symbol`}var ir,ar,or,sr,cr,lr,ur,dr,fr,pr,mr,hr,gr,_r,ei,ti,ni,A;function ri(){return(ri=j((()=>{ln(),S(),ir=/#/g,ar=/&/g,or=/\//g,sr=/=/g,cr=/\?/g,lr=/\+/g,ur=/'/g,dr=/%5B/g,fr=/%5D/g,pr=/%5E/g,mr=/%60/g,hr=/%7B/g,gr=/%7C/g,_r=/%7D/g,ei=/%20/g,ti=/\/$/,ni=e=>e.replace(ti,``),A={path:`/`,name:void 0,params:{},query:{},hash:``,fullPath:`/`,matched:[],meta:{},redirectedFrom:void 0}})))()}function ii(e){let t=s(an),n=s(on),r=v(()=>{let n=y(e.to);return t.resolve(n)}),i=v(()=>{let{matched:e}=r.value,{length:t}=e,i=e[t-1],a=n.matched;if(!i||!a.length)return-1;let o=a.findIndex(gn.bind(null,i));if(o>-1)return o;let s=oi(e[t-2]);return t>1&&oi(i)===s&&a[a.length-1].path!==s?a.findIndex(gn.bind(null,e[t-2])):o}),a=v(()=>i.value>-1&&function(e,t){for(let n in t){let r=t[n],i=e[n];if(k(r)){if(!k(i)||i.length!==r.length||r.some((e,t)=>e.valueOf()!==i[t].valueOf()))return!1}else if(r!==i)return!1}return!0}(n.params,r.value.params)),o=v(()=>i.value>-1&&i.value===n.matched.length-1&&_n(n.params,r.value.params));return{route:r,href:v(()=>r.value.href),isActive:a,isExactActive:o,navigate:function(n={}){if(ai(n)){n.preventDefault?.();let r=t[y(e.replace)?`replace`:`push`](y(e.to)).catch(_t);return e.viewTransition&&typeof document<`u`&&`startViewTransition`in document&&document.startViewTransition(()=>r),r}return Promise.resolve()}}}function ai(e,t=e.currentTarget){return!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.defaultPrevented||e.button||di.test(t?.getAttribute?.(`target`)||``))}function oi(e){return e?e.aliasOf?e.aliasOf.path:e.path:``}function si(e,t,n){(t.enterCallbacks&&t.enterCallbacks[n]||[]).forEach(t=>t(e))}function ci(e,t){if(!e)return null;let n=e(t);return n.length===1?n[0]:n}var li,ui,di,fi,pi,mi;function hi(){return(hi=j((()=>{ln(),ri(),S(),li=typeof document<`u`,ui=l({name:`RouterLink`,compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:`page`},viewTransition:Boolean},useLink:ii,setup(e,{slots:t}){let n=h(ii(e)),{options:r}=s(an),i=v(()=>({[fi(e.activeClass,r.linkActiveClass,`router-link-active`)]:n.isActive,[fi(e.exactActiveClass,r.linkExactActiveClass,`router-link-exact-active`)]:n.isExactActive}));return()=>{var r;let a=t.default&&((r=t.default(n)).length===1?r[0]:r);return e.custom?a:u(`a`,{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:i.value},a)}}}),di=/\b_blank\b/i,fi=(e,t,n)=>e??t??n,pi={name:{type:String,default:`default`},route:Object},mi=l({name:`RouterView`,inheritAttrs:!1,props:pi,compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){let[r,a,o,l,d]=function(e,t){let n=s(sn),r=v(()=>e.route||n.value),a=s(rn,0),o=v(()=>{let e=y(a),{matched:t}=r.value,n;for(;(n=t[e])&&!n.components;)e++;return e}),l=v(()=>r.value.matched[o.value]);c(rn,v(()=>o.value+1)),c(nn,l),c(sn,r),c(on,nr(r));let u=new Set;c(cn,u);let d=_(),f=A;return i(()=>[d.value,l.value,e.name],([e,n,r],[i,a,o])=>{n&&a&&a!==n&&e&&e===i&&(n.leaveGuards.size||(n.leaveGuards=a.leaveGuards),n.updateGuards.size||(n.updateGuards=a.updateGuards)),t&&e&&n&&(!a||!gn(n,a)||!i)&&t(e,n,r)},{flush:`post`}),[r,l,d,e=>{if(f!==e&&r.value===e){let t=f;f=e;for(let n of u)n(e,t)}}]}(e,si),{app:f}=fo().appContext;return()=>{let i=r.value,s=e.name,c=a.value,d=c&&c.components[s];if(!d)return ci(n.default,{Component:d,route:i});let T=e=>{c.instances&&(c.instances[s]=o.value),g(()=>{for(;!e.el&&e.component;)e=e.component.subTree;e.el?.getRootNode()===f._container.getRootNode()&&l(i)})},m=c.props[s],h=m?m===!0?i.params:typeof m==`function`?m(i):m:null,_=u(d,O({},h,t,{onVnodeUnmounted:e=>{e.component.isUnmounted&&c.instances&&(c.instances[s]=null)},onVnodeMounted:T,onVnodeUpdated:T,ref:o}));return ci(n.default,{Component:_,route:i})||_}}})})))()}function gi(e,t){return e.replace(ca,`#`)+t}function _i(){try{sessionStorage[la]=JSON.stringify(ua)}catch{}}function ea(e,t){let n=history.state?.position??window.navigation?.currentEntry?.index;return(n==null?-1:n-t)+e}function ta(e,t=0){history.scrollRestoration===`manual`&&(ua[ea(e,t)]={left:window.scrollX,top:window.scrollY},_i())}function na(e,t=!1){for(let n in ua){let r=parseInt(n,10);(r===e||!t&&r>e)&&delete ua[n]}_i()}function ra(e,t){let{pathname:n,search:r,hash:i}=t,a=e.indexOf(`#`);if(a>-1){let t=i.includes(e.slice(a))?e.slice(a).length:1,n=i.slice(t);return n[0]!==`/`&&(n=`/`+n),hn(n,``)}return hn(n,e)+r+i}function ia(e,t,n,r=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length}}function e(e){e=function(e){if(!e){if(li){let t=document.querySelector(`base`);e=t&&t.getAttribute(`href`)||`/`,e=e.replace(/^\w+:\/\/[^/]+/,``)}else e=`/`}return e[0]!==`/`&&e[0]!==`#`&&(e=`/`+e),ni(e)}(e);let t=function(e){let{history:t,location:n}=window,r={value:ra(e,n)},i={value:t.state};i.value||a(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0},!0);function a(r,a,o){let s=e.indexOf(`#`),c=s>-1?(n.host&&document.querySelector(`base`)?e:e.slice(s))+r:`/.`+e+r;try{t[o?`replaceState`:`pushState`](a,``,c),i.value=a}catch(e){console.error(e),n[o?`replace`:`assign`](c)}}return{location:r,state:i,push:function(e,n){let o=O({},i.value,t.state,{forward:e});a(o.current,o,!0),na(o.position),ta(o.current),a(e,O({},ia(r.value,e,null),{position:o.position+1},n),!1),r.value=e},replace:function(e,n){let o=O({},t.state,ia(i.value.back,e,i.value.forward,!0),n,{position:i.value.position});a(e,o,!0),na(o.position,!0),r.value=e}}}(e),n=function(e,t,n,r){let i=[],a=[],o=null,s=({state:a})=>{let s=ra(e,location),c=n.value,l=t.value,u=0;if(a){if(n.value=s,t.value=a,o&&o===c){o=null;return}u=l?a.position-l.position:0}else t.value=O({},l,{back:c,forward:null,position:l.position+1}),r(s);i.forEach(e=>{e(n.value,c,{delta:u,type:`pop`,direction:u?u>0?`forward`:`back`:``})})};function c(){ta(n.value)}return window.addEventListener(`popstate`,s),window.addEventListener(`pagehide`,c),{pauseListeners:function(){o=n.value},listen:function(e){i.push(e);let t=()=>{let t=i.indexOf(e);t>-1&&i.splice(t,1)};return a.push(t),t},destroy:function(){for(let e of a)e();a=[],window.removeEventListener(`popstate`,s),window.removeEventListener(`pagehide`,c)}}}(e,t.state,t.location,t.replace),r=O({location:``,base:e,go:function(e,t=!0){t||n.pauseListeners(),history.go(e)},createHref:gi.bind(null,e)},t,n);return Object.defineProperty(r,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(r,"state",{enumerable:!0,get:()=>t.state.value}),r}function aa(e){let t={};if(e===``||e===`?`)return t;let n=(e[0]===`?`?e.slice(1):e).split(`&`);for(let e=0;e<n.length;++e){let r=n[e].replace(lr,` `),i=r.indexOf(`=`),a=pn(i<0?r:r.slice(0,i)),o=i<0?null:pn(r.slice(i+1));if(a in t){let e=t[a];k(e)||(e=t[a]=[e]),e.push(o)}else t[a]=o}return t}function oa(e){let t=``;for(let n in e){let r=e[n];n=fn(n),r==null?r!==void 0&&(t+=(t.length?`&`:``)+n):(k(r)?r.map(e=>e&&dn(e)):[r&&dn(r)]).forEach(e=>{e!==void 0&&(t+=(t.length?`&`:``)+n,e!=null&&(t+=`=`+e))})}return t}function sa(){let e=[];return{add:function(t){return e.push(t),()=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)}},list:()=>e.slice(),reset:function(){e=[]}}}var ca,la,ua,da,fa;function pa(){return(pa=j((()=>{hi(),ln(),ri(),S(),ca=/^[^#]+#/,la=`vue-router:scroll`,ua=function(){try{return O({},JSON.parse(sessionStorage[la]))}catch{return{}}}(),da={type:0,value:``},fa=/[a-zA-Z0-9_]/})))()}function M(e,t,n,r,i,a=e=>e()){let o=r&&(r.enterCallbacks[i]=r.enterCallbacks[i]||[]);return()=>new Promise((s,c)=>{let l=e=>{e===!1?c(ht(4,{from:n,to:t})):e instanceof Error?c(e):typeof e==`string`||e&&typeof e==`object`?c(ht(2,{from:t,to:e})):(o&&r.enterCallbacks[i]===o&&typeof e==`function`&&o.push(e),s())},u=a(()=>e.call(r?r.instances[i]:void 0,t,n,l)),d=Promise.resolve(u);e.length<3&&(d=d.then(l)),d.catch(e=>c(e))})}function ma(e,t){return e.__vapor?void 0:(e.__vccOpts||e)[t]}function ha(e,t,n,r,i=e=>e()){let a=[];for(let o of e)for(let e in o.components){let s=o.components[e];if(t===`beforeRouteEnter`||o.instances[e]){if(dt(s)){let c=ma(s,t);c&&a.push(M(c,n,r,o,e,i))}else{let c=s();a.push(()=>c.then(a=>{if(!a)throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);let s=ft(a)?a.default:a;o.mods[e]=a,o.components[e]=s;let c=ma(s,t);return c&&M(c,n,r,o,e,i)()}))}}}return a}function ga(){return(ga=j((()=>{ri(),ln(),S()})))()}function _a(){return s(an)}function eo(e){return s(on)}function to(){return(to=j((()=>{S(),ln()})))()}function no(e,t){let n=0;for(;n<e.length&&n<t.length;){let r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===80?-1:1:e.length>t.length?t.length===1&&t[0]===80?1:-1:0}function ro(e,t){let n=0,r=e.score,i=t.score;for(;n<r.length&&n<i.length;){let e=no(r[n],i[n]);if(e)return e;n++}if(Math.abs(i.length-r.length)===1){if(io(r))return 1;if(io(i))return-1}return i.length-r.length}function io(e){let t=e[e.length-1];return e.length>0&&t[t.length-1]<0}function ao(e,t,n){let r=function(e,t){let n=O({},mo,t),r=[],i=n.start?`^`:``,a=[],o=e.some(e=>e.some(e=>e.type===1&&/\\[1-9k]/.test(e.regexp||``)));for(let t of e){let e=t.length?[]:[90];n.strict&&!t.length&&(i+=`/`);for(let r=0;r<t.length;r++){let s=t[r],c=40+(n.sensitive?.25:0);if(s.type===0)r||(i+=`/`),i+=s.value.replace(ho,`\\$&`),c+=40;else if(s.type===1){let{value:e,repeatable:n,optional:l,regexp:u}=s;a.push({name:e,repeatable:n,optional:l});let d=u||po;if(d!==po){c+=10;try{RegExp(`(${d})`)}catch(t){throw Error(`Invalid custom RegExp for param "${e}" (${d}): `+t.message)}}let f=n&&d!==`.+`&&d!==`.*`?`((?:${d})(?:/(?:${d}))*)`:`(${d})`,T=t[r+1],m=t[r+2];o||u||n||!m||m.type!==1||m.regexp||T.type!==0||(f=`([^/](?:(?!${T.value.replace(ho,`\\$&`)})[^/])*)`),r||(f=l&&t.length<2?`(?:/${f})`:`/`+f),l&&(f+=`?`),i+=f,c+=20,l&&(c+=-8),n&&(c+=-20),d===`.*`&&(c+=-50)}e.push(c)}r.push(e)}if(n.strict&&n.end){let e=r.length-1;r[e][r[e].length-1]+=.7000000000000001}n.strict||(i+=`/?`),n.end?i+=`$`:n.strict&&!i.endsWith(`/`)&&(i+=`(?:/|$)`);let s=new RegExp(i,n.sensitive?``:`i`);return{re:s,score:r,keys:a,parse:function(e){let t=e.match(s),n={};if(!t)return null;for(let e=1;e<t.length;e++){let r=t[e]||``,i=a[e-1];n[i.name]=r&&i.repeatable?r.split(`/`):r}return n},stringify:function(t){let n=``,r=!1;for(let i of e){r&&n.endsWith(`/`)||(n+=`/`),r=!1;for(let e of i)if(e.type===0)n+=e.value;else if(e.type===1){let{value:a,repeatable:o,optional:s}=e,c=a in t?t[a]:``;if(k(c)&&!o)throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);let l=k(c)?c.join(`/`):c;if(!l){if(s)i.length<2&&(n.endsWith(`/`)?n=n.slice(0,-1):r=!0);else throw Error(`Missing required param "${a}"`)}n+=l}}return n||`/`}}}(function(e){if(!e)return[[]];if(e===`/`)return[[da]];if(!gt(e))throw Error(`Invalid path "${e}"`);function t(e){throw Error(`ERR (${n})/"${l}": ${e}`)}let n=0,r=n,i=[],a;function o(){a&&i.push(a),a=[]}let s=0,c,l=``,u=``;function d(){if(!l)return;let r=a[a.length-1];if(r?.type===1&&r.repeatable)throw SyntaxError(`Invalid path "${e}"`);if(n===0)a.push({type:0,value:l});else if(n===1||n===2||n===3){if(a.length&&(c===`*`||c===`+`))throw SyntaxError(`Invalid path "${e}"`);a.push({type:1,value:l,regexp:u,repeatable:c===`*`||c===`+`,optional:c===`*`||c===`?`})}else t(`Invalid state to consume buffer`);l=``}function f(){l+=c}for(;s<e.length;)switch(c=e[s++],n){case 0:c===`\\`?(r=n,n=4):c===`/`?(l&&d(),o()):c===`:`?(d(),n=1):f();break;case 4:f(),n=r;break;case 1:c===`(`?n=2:fa.test(c)?f():(d(),n=0,c!==`*`&&c!==`?`&&c!==`+`&&s--);break;case 2:c===`)`?u[u.length-1]==`\\`?u=u.slice(0,-1)+c:n=3:u+=c;break;case 3:d(),n=0,c!==`*`&&c!==`?`&&c!==`+`&&s--,u=``;break;default:t(`Unknown state`)}return n===2&&t(`Unfinished custom RegExp for param "${l}"`),d(),o(),i}(e.path),n),i=O(r,{record:e,parent:t,children:[],alias:[]});return t&&!i.record.aliasOf==!t.record.aliasOf&&t.children.push(i),i}function oo(e,t){let n={};for(let r of t)r in e&&(n[r]=e[r]);return n}function so(e){let t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:function(e){let t={},n=e.props||!1;if(`component`in e)t.default=n;else for(let r in e.components)t[r]=typeof n==`object`?n[r]:n;return t}(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:`components`in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function co(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function lo(e,t,n){for(let r in t)if(t[r]==null){let i=e.keys.find(e=>e.name===r);i&&!i.optional&&r in n?t[r]=n[r]:delete t[r]}}function uo({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function t(e){let t=e.matcher||function(e,t){let n=[],r=new Map;function i(e,n,r){let s=!r,c=so(e);c.aliasOf=r&&r.record;let l=mt(t,e),u=[c];if(`alias`in e){let t=typeof e.alias==`string`?[e.alias]:e.alias;for(let e of t)u.push(so(O({},c,{components:r?r.record.components:c.components,path:e,aliasOf:r?r.record:c})))}let d,f;for(let t of u){let{path:u}=t;if(n&&!gt(u)){let e=n.record.path,r=e[e.length-1]===`/`?``:`/`;t.path=n.record.path+(u&&r+u)}if(d=ao(t,n,l),r?r.alias.push(d):((f||=d)!==d&&f.alias.push(d),s&&e.name&&!co(d)&&a(e.name)),uo(d)&&o(d),c.children){let e=c.children;for(let t=0;t<e.length;t++)i(e[t],d,r&&r.children[t])}r||=d}return f?()=>{a(f)}:_t}function a(e){if(rr(e)){let t=r.get(e);t&&(r.delete(e),n.splice(n.indexOf(t),1),t.children.forEach(a),t.alias.forEach(a))}else{let t=n.indexOf(e);t>-1&&(n.splice(t,1),e.record.name&&r.delete(e.record.name)),e.children.forEach(a),e.alias.forEach(a)}}function o(e){let t=function(e,t){let n=0,r=t.length;for(;n!==r;){let i=n+r>>1;ro(e,t[i])<0?r=i:n=i+1}let i=function(e){let t=e;for(;t=t.parent;)if(uo(t)&&ro(e,t)===0)return t}(e);return i&&(r=t.lastIndexOf(i,r-1)),r}(e,n);n.splice(t,0,e),e.record.name&&!co(e)&&r.set(e.record.name,e)}return t=mt(go,t),e.forEach(e=>i(e)),{addRoute:i,resolve:function(e,t){let i,a={},o,s;if(`name`in e&&e.name){if(!(i=r.get(e.name)))throw ht(1,{location:e});s=i.record.name;let n=oo(t.params,i.keys.filter(e=>!e.optional).concat(i.parent?i.parent.keys.filter(e=>e.optional):[]).map(e=>e.name));a=O({},n,e.params&&oo(e.params,i.keys.map(e=>e.name))),lo(i,a,n),o=i.stringify(a)}else if(e.path!=null)o=e.path,(i=n.find(e=>e.re.test(o)))&&(a=i.parse(o),s=i.record.name,i.keys.forEach(e=>{e.optional&&!a[e.name]&&delete a[e.name]}));else{if(!(i=t.name?r.get(t.name):n.find(e=>e.re.test(t.path))))throw ht(1,{location:e,currentLocation:t});s=i.record.name,a=O({},t.params,e.params),lo(i,a,t.params),o=i.stringify(a)}let c=[],l=i;for(;l;)c.unshift(l.record),l=l.parent;return{name:s,path:o,params:a,matched:c,meta:c.reduce((e,t)=>O(e,t.meta),{})}},removeRoute:a,clearRoutes:function(){n.length=0,r.clear()},getRoutes:function(){return n},getRecordMatcher:function(e){return r.get(e)}}}(e.routes,e),n=e.parseQuery||aa,r=e.stringifyQuery||oa,i=e.history,a=sa(),o=sa(),s=sa(),c=_(A),l=_(0),u=A;li&&e.scrollBehavior&&`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let d=pt.bind(null,e=>``+e),f=pt.bind(null,e=>e==null?e:function(e){return function(e){return un(e).replace(ir,`%23`).replace(cr,`%3F`)}(e).replace(or,`%2F`)}(e)),T=pt.bind(null,pn);function m(e,a){if(l.value,typeof e==`string`){a||=e.startsWith(`/`)?A:c.value;let r=mn(n,e,a.path),o=t.resolve({path:r.path},a),s=i.createHref(r.fullPath);return O(r,o,{params:T(o.params),redirectedFrom:void 0,href:s})}a=O({},a||(e.path!=null&&e.path.startsWith(`/`)&&!(`name`in e&&e.name)?A:c.value));let o;e.path==null?(o=O({},e,{params:f(e.params)}),a.params=f(a.params)):o=O({},e,{path:mn(n,e.path,a.path).path});let s=t.resolve(o,a),u=e.hash||``;s.params=d(T(s.params));let m=function(e,t){let n=t.query?e(t.query):``;return t.path+(n&&`?`)+n+(t.hash||``)}(r,O({},e,{hash:function(e){return un(e).replace(hr,`{`).replace(_r,`}`).replace(pr,`^`)}(u),path:s.path})),h=i.createHref(m);return O({fullPath:m,hash:u,query:r===oa?function(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[n]=k(r)?r.map(e=>e==null?null:``+e):r==null?r:``+r)}return t}(e.query):e.query||{}},s,{redirectedFrom:void 0,href:h})}function h(e){return typeof e==`string`?mn(n,e,c.value.path):O({},e)}function v(e,t){if(u!==e)return ht(8,{from:t,to:e})}function b(e){return x(e)}function ee(e,t){let n=e.matched[e.matched.length-1];if(n&&n.redirect){let{redirect:r}=n,i=typeof r==`function`?r(e,t):r;return typeof i==`string`&&(i=i.includes(`?`)||i.includes(`#`)?i=h(i):{path:i},i.params={}),O({query:e.query,hash:e.hash,params:i.path==null?e.params:{}},i)}}function x(e,t){let n=u=m(e),i=c.value,a=e.state,o=e.force,s=e.replace===!0,l=ee(n,i);if(l)return x(O(h(l),{state:typeof l==`object`?O({},a,l.state):a,force:o,replace:s}),t||n);let d=n,f;return d.redirectedFrom=t,!o&&function(e,t,n){let r=t.matched.length-1,i=n.matched.length-1;return r>-1&&r===i&&gn(t.matched[r],n.matched[i])&&_n(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}(r,i,n)&&(f=ht(16,{to:d,from:i}),ue(i,i)),(f?Promise.resolve(f):ne(d,i)).catch(e=>D(e)?D(e,2)?e:le(e):ce(e,d,i)).then(e=>{if(e){if(D(e,2))return x(O({replace:s},h(e.to),{state:typeof e.to==`object`?O({},a,e.to.state):a,force:o}),t||d)}else e=ie(d,i,!0,s,a);return re(d,i,e),e})}function S(e,t){let n=v(e,t);return n?Promise.reject(n):Promise.resolve()}function te(e){let t=pe.values().next().value;return t&&typeof t.runWithContext==`function`?t.runWithContext(e):e()}function ne(e,t){let n,[r,i,s]=function(e,t){let n=[],r=[],i=[],a=Math.max(t.matched.length,e.matched.length);for(let o=0;o<a;o++){let a=t.matched[o];a&&(e.matched.find(e=>gn(e,a))?r.push(a):n.push(a));let s=e.matched[o];s&&(t.matched.find(e=>gn(e,s))||i.push(s))}return[n,r,i]}(e,t);n=ha(r.reverse(),`beforeRouteLeave`,e,t);for(let i of r)i.leaveGuards.forEach(r=>{n.push(M(r,e,t))});let c=S.bind(null,e,t);return n.push(c),w(n).then(()=>{n=[];for(let r of a.list())n.push(M(r,e,t));return n.push(c),w(n)}).then(()=>{n=ha(i,`beforeRouteUpdate`,e,t);for(let r of i)r.updateGuards.forEach(r=>{n.push(M(r,e,t))});return n.push(c),w(n)}).then(()=>{n=[];for(let r of s)if(r.beforeEnter){if(k(r.beforeEnter))for(let i of r.beforeEnter)n.push(M(i,e,t));else n.push(M(r.beforeEnter,e,t))}return n.push(c),w(n)}).then(()=>(e.matched.forEach(e=>e.enterCallbacks={}),n=ha(s,`beforeRouteEnter`,e,t,te),n.push(c),w(n))).then(()=>{n=[];for(let r of o.list())n.push(M(r,e,t));return n.push(c),w(n)}).catch(e=>D(e,8)?e:Promise.reject(e))}function re(e,t,n){s.list().forEach(r=>te(()=>r(e,t,n)))}function ie(e,t,n,r,a){let o=v(e,t);if(o)return o;let s=t===A,l=li&&(s||!n)&&function(e){let t=ea(e,0),n=ua[t];return delete ua[t],_i(),n}(e.fullPath);n&&(r||s?i.replace(e.fullPath,a):i.push(e.fullPath,a)),c.value=e,ue(e,t,l),le()}let C,ae=sa(),oe=sa(),se;function ce(e,t,n){le(e);let r=oe.list();return r.length?r.forEach(r=>r(e,t,n)):console.error(e),Promise.reject(e)}function le(e){return se||(se=!e,C||=i.listen((e,t,n)=>{if(!me.listening)return;let r=m(e),a=ee(r,me.currentRoute.value);if(a){x(O(a,{replace:!0,force:!0}),r).catch(_t);return}u=r;let o=c.value;li&&n.delta&&ta(o.fullPath,n.delta),ne(r,o).catch(e=>D(e,12)?e:D(e,2)?(x(O(h(e.to),{force:!0}),r).then(e=>{D(e,20)&&!n.delta&&n.type===`pop`&&i.go(-1,!1)}).catch(_t),Promise.reject()):(n.delta&&i.go(-n.delta,!1),ce(e,r,o))).then(e=>{(e||=ie(r,o,!1))&&(n.delta&&!D(e,8)?i.go(-n.delta,!1):n.type===`pop`&&D(e,20)&&i.go(-1,!1)),re(r,o,e)}).catch(_t)}),ae.list().forEach(([t,n])=>e?n(e):t()),ae.reset()),e}function ue(t,n,r){let{scrollBehavior:i}=e;return!li||!i?Promise.resolve():g().then(()=>i(t,n,r||null)).then(e=>t===c.value&&e&&function(e){let t;if(`el`in e){let n=e.el,r=typeof n==`string`&&n.startsWith(`#`),i=typeof n==`string`?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;t=function(e,t){let n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}(i,e)}else t=e;`scrollBehavior`in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left==null?window.scrollX:t.left,t.top==null?window.scrollY:t.top)}(e)).catch(e=>t===c.value&&ce(e,t,n))}let de=e=>i.go(e),fe,pe=new Set,me={currentRoute:c,listening:!0,addRoute:function(e,n){let r,i;rr(e)?(r=t.getRecordMatcher(e),i=n):i=e;let a=t.addRoute(i,r);return l.value++,()=>{a(),l.value++}},removeRoute:function(e){let n=t.getRecordMatcher(e);n&&(t.removeRoute(n),l.value++)},clearRoutes:function(){t.clearRoutes(),l.value++},hasRoute:function(e){return!!t.getRecordMatcher(e)},getRoutes:function(){return t.getRoutes().map(e=>e.record)},resolve:m,options:e,push:b,replace:function(e){return b(O(h(e),{replace:!0}))},go:de,back:()=>de(-1),forward:()=>de(1),beforeEach:a.add,beforeResolve:o.add,afterEach:s.add,onError:oe.add,isReady:function(){return se&&c.value!==A?Promise.resolve():new Promise((e,t)=>{ae.add([e,t])})},install(e){e.vapor||(e.component(`RouterLink`,ui),e.component(`RouterView`,mi)),e.config.globalProperties.$router=me,Object.defineProperty(e.config.globalProperties,"$route",{enumerable:!0,get:()=>y(c)}),li&&!fe&&c.value===A&&(fe=!0,b(i.location).catch(e=>{})),e.provide(an,me),e.provide(on,nr(c)),e.provide(sn,c);let t=e.unmount;pe.add(e),e.unmount=function(){pe.delete(e),pe.size<1&&(u=A,C&&C(),C=null,c.value=A,fe=!1,se=!1),t()}}};function w(e){return e.reduce((e,t)=>e.then(()=>te(t)),Promise.resolve())}return me}var po,mo,ho,go;function _o(){return(_o=j((()=>{pa(),ln(),ri(),S(),ga(),hi(),to(),po=`[^/]+?`,mo={sensitive:!1,strict:!1,start:!0,end:!0},ho=/[.+*?^${}()[\]/\\|]/g,go={strict:!1,end:!0,sensitive:!1}})))()}function es(e,t){return o(),ne(`div`,ns,ie(`Failed to fetch this slide. Please check your network connection.`))}var ts,ns,N;function rs(){return(rs=j((()=>{S(),ue(),ts={},ns={class:`px-4 py-10 text-center text-red-700 dark:text-red-500 font-bold font-mono`},N=de(ts,[[`render`,es]])})))()}var is,as;function os(){return(os=j((()=>{S(),is={class:`h-full w-full flex items-center justify-center gap-2 slidev-slide-loading`},as=l({__name:`SlideLoading`,setup(e){let t=b(!1);return rp(()=>{setTimeout(()=>{t.value=!0},200)}),(e,n)=>(o(),ne(`div`,is,[t.value?(o(),ne(f,{key:0},[n[0]||=m(`div`,{class:`i-svg-spinners-90-ring-with-bg text-xl`},null,-1),n[1]||=m(`div`,null,`Loading slide...`,-1)],64)):d(`v-if`,!0)]))}})})))()}var ss;function cs(){return(cs=j((()=>{os(),ss=as})))()}var ls,P,us;function ds(){return(ds=j((()=>{S(),ls={},P=h(ls),us=x({get layout(){return P.layout},get transition(){return P.transition},get class(){return P.class},get clicks(){return P.clicks},get name(){return P.name},get preload(){return P.preload},slide:{content:``,revision:`0`,note:``,index:0,gridCol:0,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:P,filepath:``,start:0,sourceIndex:0,id:0,no:1},__clicksContext:null,__preloaded:!1})})))()}function fs(){return(fs=j((()=>{ds()})))()}var ps,F,ms;function hs(){return(hs=j((()=>{S(),ps={marp:!0,theme:`default`,paginate:!0,size:`16:9`,backgroundColor:null,style:`section {
  box-sizing: border-box;
  padding: 58px 70px;
  color: #26364a;
  background:
    radial-gradient(circle at 95% 5%, rgba(219,239,255,.45), transparent 32%),
    linear-gradient(145deg, #ffffff 0%, #f8fbff 100%);
  border: none;
  border-radius: 8px;
  box-shadow: none;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 22px;
  line-height: 1.4;
}

h1 {
  color: #123d68;
  font-size: 44px;
  border-bottom: 2px solid #dceaf5;
  padding-bottom: 12px;
  margin-bottom: 25px;
}

h2 {
  color: #145b91;
  font-size: 34px;
  margin-bottom: 20px;
}

h3 {
  color: #2878ad;
  font-size: 25px;
}

strong {
  color: #0878c9;
}

li {
  margin-bottom: 9px;
}

li::marker {
  color: #1685ce;
}

pre {
  background: #14283e;
  color: #e6f2ff;
  border-radius: 10px;
  padding: 20px;
  font-size: 16px;
}

code {
  background: #eaf4fc;
  color: #07569b;
  padding: 3px 6px;
  border-radius: 4px;
}

blockquote {
  border-left: 4px solid #c5dced;
  background: #f3f8fc;
  padding: 15px 22px;
  color: #34465a;
}

table {
  font-size: 18px;
  border-collapse: collapse;
  width: 100%;
}

th {
  background: #eaf4fc;
  color: #145b91;
}

th, td {
  border: 1px solid #e1eaf2;
  padding: 10px 13px;
}

section::after {
  color: #54718c;
  font-size: 15px;
}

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
  background: #ffffff;
  border: 1px solid #e5edf4;
  border-radius: 10px;
  padding: 17px 20px;
}

.card h3 {
  margin-top: 0;
}

.accent {
  color: #0878c9;
  font-weight: bold;
}

.small {
  font-size: 16px;
  color: #64809a;
}

.result {
  background: #f0f7fc;
  border: 1px solid #dceaf5;
  border-radius: 10px;
  padding: 15px;
  color: #07569b;
  text-align: center;
  font-weight: bold;
}
`},F=h(ps),ms=x({get layout(){return F.layout},get transition(){return F.transition},get class(){return F.class},get clicks(){return F.clicks},get name(){return F.name},get preload(){return F.preload},slide:{content:``,revision:`ehmt89`,frontmatterRaw:`marp: true
theme: default
paginate: true
size: 16:9
backgroundColor: #ffffff

style: |
  section {
    box-sizing: border-box;
    padding: 58px 70px;
    color: #26364a;
    background:
      radial-gradient(circle at 95% 5%, rgba(219,239,255,.45), transparent 32%),
      linear-gradient(145deg, #ffffff 0%, #f8fbff 100%);
    border: none;
    border-radius: 8px;
    box-shadow: none;
    font-family: Arial, Helvetica, sans-serif;
    font-size: 22px;
    line-height: 1.4;
  }

  h1 {
    color: #123d68;
    font-size: 44px;
    border-bottom: 2px solid #dceaf5;
    padding-bottom: 12px;
    margin-bottom: 25px;
  }

  h2 {
    color: #145b91;
    font-size: 34px;
    margin-bottom: 20px;
  }

  h3 {
    color: #2878ad;
    font-size: 25px;
  }

  strong {
    color: #0878c9;
  }

  li {
    margin-bottom: 9px;
  }

  li::marker {
    color: #1685ce;
  }

  pre {
    background: #14283e;
    color: #e6f2ff;
    border-radius: 10px;
    padding: 20px;
    font-size: 16px;
  }

  code {
    background: #eaf4fc;
    color: #07569b;
    padding: 3px 6px;
    border-radius: 4px;
  }

  blockquote {
    border-left: 4px solid #c5dced;
    background: #f3f8fc;
    padding: 15px 22px;
    color: #34465a;
  }

  table {
    font-size: 18px;
    border-collapse: collapse;
    width: 100%;
  }

  th {
    background: #eaf4fc;
    color: #145b91;
  }

  th, td {
    border: 1px solid #e1eaf2;
    padding: 10px 13px;
  }

  section::after {
    color: #54718c;
    font-size: 15px;
  }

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
    background: #ffffff;
    border: 1px solid #e5edf4;
    border-radius: 10px;
    padding: 17px 20px;
  }

  .card h3 {
    margin-top: 0;
  }

  .accent {
    color: #0878c9;
    font-weight: bold;
  }

  .small {
    font-size: 16px;
    color: #64809a;
  }

  .result {
    background: #f0f7fc;
    border: 1px solid #dceaf5;
    border-radius: 10px;
    padding: 15px;
    color: #07569b;
    text-align: center;
    font-weight: bold;
  }
`,note:``,title:`Database Fundamentals`,level:1,index:1,gridCol:1,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:F,filepath:``,start:1,sourceIndex:1,id:1,no:2},__clicksContext:null,__preloaded:!1})})))()}function gs(){return(gs=j((()=>{hs()})))()}var _s,I,ec;function tc(){return(tc=j((()=>{S(),_s={},I=h(_s),ec=x({get layout(){return I.layout},get transition(){return I.transition},get class(){return I.class},get clicks(){return I.clicks},get name(){return I.name},get preload(){return I.preload},slide:{content:``,revision:`-868i6i`,note:``,title:`Presentation Overview`,level:1,index:2,gridCol:2,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:I,filepath:``,start:168,sourceIndex:2,id:2,no:3},__clicksContext:null,__preloaded:!1})})))()}function nc(){return(nc=j((()=>{tc()})))()}var rc,L,ic;function ac(){return(ac=j((()=>{S(),rc={},L=h(rc),ic=x({get layout(){return L.layout},get transition(){return L.transition},get class(){return L.class},get clicks(){return L.clicks},get name(){return L.name},get preload(){return L.preload},slide:{content:``,revision:`4p5tsf`,note:``,title:`01 — Database Architecture`,level:1,index:3,gridCol:3,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:L,filepath:``,start:203,sourceIndex:3,id:3,no:4},__clicksContext:null,__preloaded:!1})})))()}function oc(){return(oc=j((()=>{ac()})))()}var sc,R,cc;function lc(){return(lc=j((()=>{S(),sc={},R=h(sc),cc=x({get layout(){return R.layout},get transition(){return R.transition},get class(){return R.class},get clicks(){return R.clicks},get name(){return R.name},get preload(){return R.preload},slide:{content:``,revision:`q1ffet`,note:``,title:`PostgreSQL Server Components`,level:1,index:4,gridCol:4,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:R,filepath:``,start:213,sourceIndex:4,id:4,no:5},__clicksContext:null,__preloaded:!1})})))()}function uc(){return(uc=j((()=>{lc()})))()}var dc,z,fc;function pc(){return(pc=j((()=>{S(),dc={},z=h(dc),fc=x({get layout(){return z.layout},get transition(){return z.transition},get class(){return z.class},get clicks(){return z.clicks},get name(){return z.name},get preload(){return z.preload},slide:{content:``,revision:`lpqq08`,note:``,title:`PostgreSQL Memory Architecture`,level:1,index:5,gridCol:5,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:z,filepath:``,start:231,sourceIndex:5,id:5,no:6},__clicksContext:null,__preloaded:!1})})))()}function mc(){return(mc=j((()=>{pc()})))()}var hc,B,gc;function _c(){return(_c=j((()=>{S(),hc={},B=h(hc),gc=x({get layout(){return B.layout},get transition(){return B.transition},get class(){return B.class},get clicks(){return B.clicks},get name(){return B.name},get preload(){return B.preload},slide:{content:``,revision:`-o5wdtc`,note:``,title:`SQL Code Example`,level:1,index:6,gridCol:6,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:B,filepath:``,start:270,sourceIndex:6,id:6,no:7},__clicksContext:null,__preloaded:!1})})))()}function el(){return(el=j((()=>{_c()})))()}var tl,V,nl;function rl(){return(rl=j((()=>{S(),tl={},V=h(tl),nl=x({get layout(){return V.layout},get transition(){return V.transition},get class(){return V.class},get clicks(){return V.clicks},get name(){return V.name},get preload(){return V.preload},slide:{content:``,revision:`-x2e1bp`,note:``,title:`Understanding Query Execution`,level:1,index:7,gridCol:7,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:V,filepath:``,start:297,sourceIndex:7,id:7,no:8},__clicksContext:null,__preloaded:!1})})))()}function il(){return(il=j((()=>{rl()})))()}var al,H,ol;function sl(){return(sl=j((()=>{S(),al={},H=h(al),ol=x({get layout(){return H.layout},get transition(){return H.transition},get class(){return H.class},get clicks(){return H.clicks},get name(){return H.name},get preload(){return H.preload},slide:{content:``,revision:`htpvjz`,note:``,title:`PostgreSQL Memory Parameters`,level:1,index:8,gridCol:8,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:H,filepath:``,start:319,sourceIndex:8,id:8,no:9},__clicksContext:null,__preloaded:!1})})))()}function cl(){return(cl=j((()=>{sl()})))()}var ll,U,ul;function dl(){return(dl=j((()=>{S(),ll={},U=h(ll),ul=x({get layout(){return U.layout},get transition(){return U.transition},get class(){return U.class},get clicks(){return U.clicks},get name(){return U.name},get preload(){return U.preload},slide:{content:``,revision:`on4cd2`,note:``,title:`Simplified PostgreSQL Architecture`,level:1,index:9,gridCol:9,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:U,filepath:``,start:335,sourceIndex:9,id:9,no:10},__clicksContext:null,__preloaded:!1})})))()}function fl(){return(fl=j((()=>{dl()})))()}var pl,W,ml;function hl(){return(hl=j((()=>{S(),pl={},W=h(pl),ml=x({get layout(){return W.layout},get transition(){return W.transition},get class(){return W.class},get clicks(){return W.clicks},get name(){return W.name},get preload(){return W.preload},slide:{content:``,revision:`qupdgj`,note:``,title:`Database Transaction Lifecycle`,level:1,index:10,gridCol:10,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:W,filepath:``,start:385,sourceIndex:10,id:10,no:11},__clicksContext:null,__preloaded:!1})})))()}function gl(){return(gl=j((()=>{hl()})))()}var _l,G,eu;function tu(){return(tu=j((()=>{S(),_l={},G=h(_l),eu=x({get layout(){return G.layout},get transition(){return G.transition},get class(){return G.class},get clicks(){return G.clicks},get name(){return G.name},get preload(){return G.preload},slide:{content:``,revision:`mx00wh`,note:``,title:`Database Performance`,level:1,index:11,gridCol:11,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:G,filepath:``,start:423,sourceIndex:11,id:11,no:12},__clicksContext:null,__preloaded:!1})})))()}function nu(){return(nu=j((()=>{tu()})))()}var ru,K,iu;function au(){return(au=j((()=>{S(),ru={},K=h(ru),iu=x({get layout(){return K.layout},get transition(){return K.transition},get class(){return K.class},get clicks(){return K.clicks},get name(){return K.name},get preload(){return K.preload},slide:{content:``,revision:`-a5kwnv`,note:``,title:`Important DBA Principle`,level:1,index:12,gridCol:12,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:K,filepath:``,start:481,sourceIndex:12,id:12,no:13},__clicksContext:null,__preloaded:!1})})))()}function ou(){return(ou=j((()=>{au()})))()}var su,q,cu;function lu(){return(lu=j((()=>{S(),su={},q=h(su),cu=x({get layout(){return q.layout},get transition(){return q.transition},get class(){return q.class},get clicks(){return q.clicks},get name(){return q.name},get preload(){return q.preload},slide:{content:``,revision:`-gaaqnb`,note:``,title:`PostgreSQL Core Areas`,level:1,index:13,gridCol:13,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:q,filepath:``,start:498,sourceIndex:13,id:13,no:14},__clicksContext:null,__preloaded:!1})})))()}function uu(){return(uu=j((()=>{lu()})))()}var du,J,fu;function pu(){return(pu=j((()=>{S(),du={},J=h(du),fu=x({get layout(){return J.layout},get transition(){return J.transition},get class(){return J.class},get clicks(){return J.clicks},get name(){return J.name},get preload(){return J.preload},slide:{content:``,revision:`-wma15k`,note:``,title:`Database Maintenance Lifecycle`,level:1,index:14,gridCol:14,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:J,filepath:``,start:568,sourceIndex:14,id:14,no:15},__clicksContext:null,__preloaded:!1})})))()}function mu(){return(mu=j((()=>{pu()})))()}var hu,Y,gu;function _u(){return(_u=j((()=>{S(),hu={},Y=h(hu),gu=x({get layout(){return Y.layout},get transition(){return Y.transition},get class(){return Y.class},get clicks(){return Y.clicks},get name(){return Y.name},get preload(){return Y.preload},slide:{content:``,revision:`-jl6gqf`,note:``,title:`PostgreSQL Configuration`,level:1,index:15,gridCol:15,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:Y,filepath:``,start:606,sourceIndex:15,id:15,no:16},__clicksContext:null,__preloaded:!1})})))()}function ed(){return(ed=j((()=>{_u()})))()}var td,X,nd;function rd(){return(rd=j((()=>{S(),td={},X=h(td),nd=x({get layout(){return X.layout},get transition(){return X.transition},get class(){return X.class},get clicks(){return X.clicks},get name(){return X.name},get preload(){return X.preload},slide:{content:``,revision:`g1dti0`,note:``,title:`Visual Architecture`,level:1,index:16,gridCol:16,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:X,filepath:``,start:630,sourceIndex:16,id:16,no:17},__clicksContext:null,__preloaded:!1})})))()}function id(){return(id=j((()=>{rd()})))()}var ad,od,sd;function cd(){return(cd=j((()=>{S(),ad={},od=h(ad),sd=x({get layout(){return od.layout},get transition(){return od.transition},get class(){return od.class},get clicks(){return od.clicks},get name(){return od.name},get preload(){return od.preload},slide:{content:``,revision:`-3z3y42`,note:``,title:`Summary & Conclusion`,level:1,index:17,gridCol:17,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:od,filepath:``,start:650,sourceIndex:17,id:17,no:18},__clicksContext:null,__preloaded:!1})})))()}function ld(){return(ld=j((()=>{cd()})))()}var ud,dd,fd;function pd(){return(pd=j((()=>{S(),ud={},dd=h(ud),fd=x({get layout(){return dd.layout},get transition(){return dd.transition},get class(){return dd.class},get clicks(){return dd.clicks},get name(){return dd.name},get preload(){return dd.preload},slide:{content:``,revision:`3b44j2`,note:``,title:`Thank You`,level:1,index:18,gridCol:18,gridRow:0,noteHTML:``,images:[],raw:``,frontmatter:dd,filepath:``,start:666,sourceIndex:18,id:18,no:19},__clicksContext:null,__preloaded:!1})})))()}function md(){return(md=j((()=>{pd()})))()}var Z,Q,hd,gd,_d,ef,tf,nf,rf,af,of,sf,cf,lf,uf,df,ff,pf,mf,hf,gf,_f,$;function ep(){return(ep=j((()=>{S(),rs(),cs(),fs(),gs(),nc(),oc(),uc(),mc(),el(),il(),cl(),fl(),gl(),nu(),ou(),uu(),mu(),ed(),id(),ld(),md(),ot(),Z=Array(19),Q=(e,t)=>re({loader:t,delay:300,loadingComponent:ss,errorComponent:N,onError:t=>console.error(`Failed to load slide `+(e+1),t)}),hd=async()=>{try{return Z[0]??=await E(()=>import(`./slidev/md-FhNM388L.js`),__vite__mapDeps([0,1,2,3,4]))}catch(e){return console.error(`slide failed to load`,e),N}},gd=async()=>{try{return Z[1]??=await E(()=>import(`./md-Bg_w_7Mc.js`),__vite__mapDeps([5,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),N}},_d=async()=>{try{return Z[2]??=await E(()=>import(`./md-B_BjQPKF.js`),__vite__mapDeps([8,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),N}},ef=async()=>{try{return Z[3]??=await E(()=>import(`./md-0zImMoOP.js`),__vite__mapDeps([9,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),N}},tf=async()=>{try{return Z[4]??=await E(()=>import(`./md-Djb_YvRA.js`),__vite__mapDeps([10,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),N}},nf=async()=>{try{return Z[5]??=await E(()=>import(`./md-R1wMbXLg.js`),__vite__mapDeps([11,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),N}},rf=async()=>{try{return Z[6]??=await E(()=>import(`./md-TeVhdF3v.js`),__vite__mapDeps([12,1,2,3,4,6,7,13,14,15,16,17,18,19,20,21]))}catch(e){return console.error(`slide failed to load`,e),N}},af=async()=>{try{return Z[7]??=await E(()=>import(`./md-7GgKJgNi.js`),__vite__mapDeps([22,1,2,3,4,6,7,13,14,15,16,17,18,19,20,21]))}catch(e){return console.error(`slide failed to load`,e),N}},of=async()=>{try{return Z[8]??=await E(()=>import(`./md-Bwf1TeWo.js`),__vite__mapDeps([23,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),N}},sf=async()=>{try{return Z[9]??=await E(()=>import(`./md-CSYgs_5d.js`),__vite__mapDeps([24,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),N}},cf=async()=>{try{return Z[10]??=await E(()=>import(`./md-DbFaoMdW.js`),__vite__mapDeps([25,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),N}},lf=async()=>{try{return Z[11]??=await E(()=>import(`./slidev/md-Cnx9Vmbs.js`),__vite__mapDeps([26,1,14,2,15,16,4,17,18,19,3,20,6,7]))}catch(e){return console.error(`slide failed to load`,e),N}},uf=async()=>{try{return Z[12]??=await E(()=>import(`./md-CAOnhlpg.js`),__vite__mapDeps([27,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),N}},df=async()=>{try{return Z[13]??=await E(()=>import(`./md-CXckLUzV.js`),__vite__mapDeps([28,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),N}},ff=async()=>{try{return Z[14]??=await E(()=>import(`./md-DSsT8pU7.js`),__vite__mapDeps([29,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),N}},pf=async()=>{try{return Z[15]??=await E(()=>import(`./md-DmtG9ywI.js`),__vite__mapDeps([30,1,2,3,4,6,7,13,14,15,16,17,18,19,20,21]))}catch(e){return console.error(`slide failed to load`,e),N}},mf=async()=>{try{return Z[16]??=await E(()=>import(`./md-3B3ZL9x4.js`),__vite__mapDeps([31,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),N}},hf=async()=>{try{return Z[17]??=await E(()=>import(`./md-CbOlzZ9H.js`),__vite__mapDeps([32,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),N}},gf=async()=>{try{return Z[18]??=await E(()=>import(`./md-Dyohi52G.js`),__vite__mapDeps([33,1,2,3,4,6,7]))}catch(e){return console.error(`slide failed to load`,e),N}},_f=[{no:1,meta:us,load:hd,component:Q(0,hd)},{no:2,meta:ms,load:gd,component:Q(1,gd)},{no:3,meta:ec,load:_d,component:Q(2,_d)},{no:4,meta:ic,load:ef,component:Q(3,ef)},{no:5,meta:cc,load:tf,component:Q(4,tf)},{no:6,meta:fc,load:nf,component:Q(5,nf)},{no:7,meta:gc,load:rf,component:Q(6,rf)},{no:8,meta:nl,load:af,component:Q(7,af)},{no:9,meta:ol,load:of,component:Q(8,of)},{no:10,meta:ul,load:sf,component:Q(9,sf)},{no:11,meta:ml,load:cf,component:Q(10,cf)},{no:12,meta:eu,load:lf,component:Q(11,lf)},{no:13,meta:iu,load:uf,component:Q(12,uf)},{no:14,meta:cu,load:df,component:Q(13,df)},{no:15,meta:fu,load:ff,component:Q(14,ff)},{no:16,meta:gu,load:pf,component:Q(15,pf)},{no:17,meta:nd,load:mf,component:Q(16,mf)},{no:18,meta:sd,load:hf,component:Q(17,hf)},{no:19,meta:fd,load:gf,component:Q(18,gf)}],$=_(_f)})))()}function tp(e){return e.some(e=>(e.meta.slide?.gridRow??0)>0)}function n(e=0,t=0){return`${e+1}.${t+1}`}function r(e){let t=new Map;for(let n of e){let e=n.meta.slide?.gridCol??0,r=t.get(e);r||(r=[],t.set(e,r)),r.push(n)}return[...t.keys()].sort((e,t)=>e-t).map(e=>t.get(e))}function ip(e,t,n,r){let i=e.find(e=>e.no===t)?.meta.slide;if(!i)return;let a=(i.gridCol??0)+n,o=n?0:(i.gridRow??0)+r;return e.find(e=>e.meta.slide?.gridCol===a&&e.meta.slide?.gridRow===o)}function ap(){return(ap=j((()=>{})))()}function op(e,t,{mode:n=`replace`}={}){let r=_a();return v({get(){let n=r.currentRoute.value.query[e];return n==null?t??null:Array.isArray(n)?n.filter(Boolean):n},set(i){g(()=>{(r.currentRoute.value.query[e]??t?.toString())!==i.toString()&&r[y(n)]({query:{...r.currentRoute.value.query,[e]:`${i}`===t?void 0:i}})})}})}function sp(){return(sp=j((()=>{S(),_o()})))()}function cp(e,t,n=!1){let r=e.meta.slide?.frontmatter.routeAlias??e.no;return n?`/export/${r}`:t?`/presenter/${r}`:`/${r}`}function lp(e){return $.value.find(t=>t.no===+e||t.meta.slide?.frontmatter.routeAlias===e)}function up(e,t,n=!1){return(typeof e==`number`||typeof e==`string`)&&(e=lp(e)),cp(e,t,n)}function dp(){return(dp=j((()=>{S(),ep(),lt()})))()}function fp(e,t=!1){if(!e||(typeof e==`string`&&(e={name:e}),!e.name))return;let n=e.name.includes(`|`)?e.name:pp[e.name]||e.name;if(n.includes(`|`)){let[e,r]=n.split(`|`).map(e=>e.trim());n=t?r:e}if(n)return{...e,name:n}}var pp;function mp(){return(mp=j((()=>{le(),pp={"slide-left":`slide-left | slide-right`,"slide-right":`slide-right | slide-left`,"slide-up":`slide-up | slide-down`,"slide-down":`slide-down | slide-up`}})))()}function hp(){nh.value=!nh.value}function gp(){uh.value+=1,uh.value>3&&(uh.value=1)}function _p(){lh.value=Math.min(2,lh.value+.1)}function em(){lh.value=Math.max(.5,lh.value-.1)}var tm,nm,rm,im,am,om,sm,cm,lm,um,dm,fm,pm,mm,hm,gm,_m,eh,th,nh,rh,ih,ah,oh,sh,ch,lh,uh,dh,fh,ph,mh,hh;function gh(){return(gh=j((()=>{et(),S(),le(),tm=b(!1),nm=b(!1),rm=b(!1),im=b(!1),am=b(!1),om=b(!0),sm=h(new Set),cm=v(()=>sm.size>0),lm=tt({xs:460,...nt}),um=fe(),dm=_e(),fm=v(()=>um.height.value-um.width.value/se.value>120),pm=he(ge?document.body:null),mm=w(),hm=v(()=>[`INPUT`,`TEXTAREA`].includes(mm.value?.tagName||``)),gm=v(()=>[`BUTTON`,`A`].includes(mm.value?.tagName||``)),_m=p(`slidev-scale`,0),eh=p(`slidev-wake-lock`,!0),th=p(`slidev-hide-cursor-idle`,!0),p(`slidev-skip-export-pdf-tip`,!1),p(`slidev-export-capture-delay`,400,{listenToStorageChanges:!1}),nh=p(`slidev-presenter-cursor`,!0,{listenToStorageChanges:!1}),rh=p(`slidev-cursor-style`,`cursor`,{listenToStorageChanges:!1}),ih=p(`slidev-show-editor`,!1,{listenToStorageChanges:!1}),ah=p(`slidev-editor-vertical`,!1,{listenToStorageChanges:!1}),oh=p(`slidev-editor-width`,ge?window.innerWidth*.4:318,{listenToStorageChanges:!1}),sh=p(`slidev-editor-height`,ge?window.innerHeight*.4:300,{listenToStorageChanges:!1}),ch=_(null),lh=p(`slidev-presenter-font-size`,1,{listenToStorageChanges:!1}),uh=p(`slidev-presenter-layout`,1,{listenToStorageChanges:!1}),dh={invert:!1,contrast:1,brightness:1,hueRotate:0,saturate:1,sepia:0},fh=p(`slidev-viewer-css-filter`,dh,{listenToStorageChanges:!1,mergeDefaults:!0,deep:!0}),ph=v(()=>Object.keys(dh).some(e=>fh.value[e]!==dh[e])),mh=pe(rm),hh=p(`slidev-sync-directions`,{viewerSend:!0,viewerReceive:!0,presenterSend:!0,presenterReceive:!0},{listenToStorageChanges:!1,mergeDefaults:!0})})))()}function _h(){return(_h=j((()=>{gh()})))()}function eg(e){if(e===!1||e===`false`)return null;if(e==null||e===!0||e===`true`)return`+1`;if(typeof e==`string`&&`+-`.includes(e[0]))return e;let t=+e;return Number.isNaN(t)?(console.error(`Invalid "at" prop value: ${e}`),null):t<=0?(console.warn(`[Slidev] "at" prop value must be greater than 0, but got ${e}, has been set to 1`),1):t}function tg(e,t=0,n){let r=b(!1),i=new Map,o=new Map,s={get current(){return oe(+e.value,t,s.total)},set current(n){e.value=r.value?oe(n,t,s.total):n},clicksStart:t,get relativeSizeMap(){return i},get maxMap(){return o},get isMounted(){return r.value},setup(){rp(()=>{r.value=!0,o=x(o),T(e)||(s.current=e.value)}),a(()=>{r.value=!1,i=new Map,o=new Map})},calculateSince(e,t=1){let n=eg(e);if(n==null)return null;let r,i,a;if(typeof n==`string`){let e=s.currentOffset,o=+n;r=e+o,i=e+o+t-1,a=o+t-1}else r=n,i=n+t-1,a=0;return{start:r,end:1/0,max:i,delta:a,currentOffset:v(()=>s.current-r),isCurrent:v(()=>s.current===r),isActive:v(()=>s.current>=r)}},calculateRange(e){let t=Array.isArray(e)?[eg(e[0]),eg(e[1])]:null;if(t==null)return null;let[n,r]=t,i,a,o;return typeof n==`string`?(i=s.currentOffset+ +n,o=+n):(i=n,o=0),typeof r==`string`?(a=i+ +r,o+=+r):a=r,{start:i,end:a,max:a,delta:o,currentOffset:v(()=>s.current-i),isCurrent:v(()=>s.current===i),isActive:v(()=>i<=s.current&&s.current<a)}},calculate(e){return Array.isArray(e)?s.calculateRange(e):s.calculateSince(e)},register(e,t){if(!t)return;let{delta:n,max:r}=t;i.set(e,n),o.set(e,r)},unregister(e){i.delete(e),o.delete(e)},get currentOffset(){return C(...i.values())},get total(){return n??(r.value?Math.max(0,...o.values()):0)}};return s}function ng(e,t=0){let n=e?.meta.slide?.frontmatter.clicksStart??0,r=b(Math.max(ee(t),n));return i(()=>ee(t),e=>{r.value=Math.max(e,n)}),tg(r,n,e?.meta?.clicks)}function rg(){return(rg=j((()=>{ae(),S()})))()}function ig(e,t,n=1){let r=t.meta.slide.level??n;r&&r>n&&e.length>0&&e[e.length-1].titleLevel<r?ig(e[e.length-1].children,t,n+1):e.push({no:t.no,children:[],level:n,titleLevel:r,path:up(t.meta.slide?.frontmatter?.routeAlias??t,!1),hideInToc:!!t.meta?.slide?.frontmatter?.hideInToc,title:t.meta?.slide?.title})}function ag(e,t,n=!1,r,i){return e.map(e=>{let a={...e,active:e.no===i?.value,hasActiveParent:n};return a.children.length>0&&(a.children=ag(a.children,t,a.active||a.hasActiveParent,a,i)),r&&(a.active||a.activeParent)&&(r.activeParent=!0),a})}function og(e,t=1){return e.filter(e=>!e.hideInToc).map(e=>({...e,children:og(e.children,t+1)}))}function sg(){return(sg=j((()=>{S(),dp()})))()}function cg(e,t,n=b(0),r,a,o){let s=v(()=>$.value.length),c=b(0),l=b(),u=b(0),d=-1/0;function f(){let e=ce.advanceDebounce;if(a.value||!Number.isFinite(e)||e<=0)return!0;let t=performance.now();return t-d<e?!1:(d=t,!0)}let T=v(()=>up(e.value,r.value)),m=v(()=>e.value.no),h=v(()=>e.value.meta?.layout||(m.value===1?`cover`:`default`)),g=v(()=>e.value.meta.slide.frontmatter),_=v(()=>tp($.value)),y=v(()=>e.value.meta.slide?.gridCol??0),ee=v(()=>e.value.meta.slide?.gridRow??0),x=v(()=>_.value&&!!ip($.value,m.value,-1,0)),S=v(()=>_.value&&!!ip($.value,m.value,1,0)),te=v(()=>_.value&&!!ip($.value,m.value,0,-1)),ne=v(()=>_.value&&!!ip($.value,m.value,0,1)),re=v(()=>t.value.current),ie=v(()=>t.value.clicksStart),C=v(()=>t.value.total),ae=v(()=>$.value[Math.min($.value.length,m.value+1)-1]),se=v(()=>$.value[Math.max(1,m.value-1)-1]),le=v(()=>m.value<$.value.length||re.value<C.value),ue=v(()=>m.value>1||re.value>0),de=v(()=>a.value?void 0:function(e,t,n,r){let i=e>0?n?.meta?.transition:t?.meta?.transition;if(i||=ce.transition||void 0,r){let e=typeof i==`string`?i:i?.name;if(e&&Object.hasOwn(pp,e)){let e=r===`horizontal`?`slide-left`:`slide-up`;i=typeof i==`string`?e:{...i,name:e}}}return fp(i,e<0)}(c.value,e.value,se.value,l.value));i(e,(e,t)=>{if(c.value=e.no-t.no,l.value=void 0,_.value){let n=e.meta.slide,r=t.meta.slide;(n?.gridCol??0)===(r?.gridCol??0)?(n?.gridRow??0)!==(r?.gridRow??0)&&(l.value=`vertical`):l.value=`horizontal`}});let fe=function(e,t,n){let r=v(()=>e.value.filter(e=>e.meta?.slide?.title).reduce((e,t)=>(ig(e,t),e),[])),i=v(()=>ag(r.value,n.value,void 0,void 0,t));return v(()=>og(i.value))}($,m,e);async function pe(e=!1){u.value=1,m.value<$.value.length&&await ge(m.value+1,e&&!a.value?ct:void 0)}async function me(e=!1){d=-1/0,u.value=-1,m.value>1&&await he(m.value-1,e&&!a.value?ct:void 0)}async function w(e,t){if(!_.value)return;let n=ip($.value,m.value,e,t);n&&await he(n.no,0)}async function he(e,t=0,n=!1){d=-1/0,await ge(e,t,n)}async function ge(e,t=0,i=!1){im.value=!1;let a=m.value!==e,s=t!==n.value,c=lp(e)?.meta,l=c?.slide?.frontmatter.clicksStart??0;t=oe(t,l,c?.__clicksContext?.total??999999),(i||a||s)&&await o?.push({path:up(e,r.value,o.currentRoute.value.name===`export`),query:{...o.currentRoute.value.query,clicks:t===0?void 0:t.toString(),embedded:location.search.includes(`embedded`)?`true`:void 0}})}return{slides:$,total:s,currentPath:T,currentSlideNo:m,currentPage:m,currentSlideRoute:e,currentLayout:h,currentFrontmatter:g,currentTransition:de,clicksDirection:u,nextRoute:ae,prevRoute:se,clicksContext:t,clicks:re,clicksStart:ie,clicksTotal:C,hasNext:le,hasPrev:ue,hasGrid:_,currentGridCol:y,currentGridRow:ee,hasLeft:x,hasRight:S,hasUp:te,hasDown:ne,tocTree:fe,navDirection:c,openInEditor:async function(e){return!1},next:async function(){f()&&(u.value=1,C.value<=n.value?await pe():n.value+=1)},prev:async function(){d=-1/0,u.value=-1,n.value<=ie.value?await me(!0):--n.value},go:he,goLast:function(){return he(s.value)},goFirst:function(){return he(1)},goLeft:()=>w(-1,0),goRight:()=>w(1,0),goUp:()=>w(0,-1),goDown:()=>w(0,1),nextSlide:async function(e=!1){f()&&await pe(e)},prevSlide:me,enterPresenter:function(){o?.push({path:up(m.value,!0),query:{...o.currentRoute.value.query}})},exitPresenter:function(){o?.push({path:up(m.value,!1),query:{...o.currentRoute.value.query}})}}}function lg(){let e=dg(),t=np()?me(st,void 0):void 0;if(!t)return e;let n=te(t).nav;return{...e,...n}}var ug,dg;function fg(){return(fg=j((()=>{ae(),at(),et(),S(),_o(),ep(),ut(),le(),sp(),dp(),mp(),_h(),rg(),sg(),ug=rt(()=>{let e=_a(),t=eo(),n=v(()=>(e?.currentRoute?.value?.query,new URLSearchParams(location.search))),r=v(()=>n.value.has(`print`)||t.name===`export`||t.name===`print`),i=b(n.value.get(`print`)===`clicks`),a=v(()=>n.value.has(`embedded`)),o=v(()=>t.name===`play`),s=v(()=>t.name===`presenter`),c=v(()=>t.name===`notes`),l=v(()=>!s.value&&(!ce.remote||n.value.get(`password`)===ce.remote)),u=v(()=>!!t.params.no),d=v(()=>u.value?lp(t.params.no)?.no??1:1),f=v(()=>$.value[d.value-1]),T=t?.query?.range,m=typeof T==`string`?T:n.value.get(`range`)??void 0,h=b(it($.value.length,m)),g=op(`clicks`,`0`),_=v(()=>ee(f.value)),y=v({get(){let e=+(g.value||0);return Number.isNaN(e)&&(e=0),e},set(e){im.value=!1,g.value=e.toString()}});function ee(e){if(e?.meta?.__clicksContext)return e.meta.__clicksContext;let t=e.no,n=tg(v({get(){return d.value===t?Math.max(+(g.value??0),n.clicksStart):d.value>t?ct:n.clicksStart},set(e){d.value===t&&(g.value=e.toString())}}),e?.meta.slide?.frontmatter.clicksStart??0,e?.meta.clicks);return e?.meta&&(e.meta.__clicksContext=n),n}return{router:e,currentRoute:v(()=>t),isPrintMode:r,isPrintWithClicks:i,isEmbedded:a,isPlaying:o,isPresenter:s,isNotesViewer:c,isPresenterAvailable:l,hasPrimarySlide:u,currentSlideNo:d,currentSlideRoute:f,clicksContext:_,queryClicksRaw:g,queryClicks:y,printRange:h,getPrimaryClicks:ee}}),dg=rt(()=>{let e=ug(),t=_a(),n=cg(e.currentSlideRoute,e.clicksContext,e.queryClicks,e.isPresenter,e.isPrintMode,t);return i([n.total,e.currentRoute],async()=>{let t=e.currentRoute.value.params.no;e.hasPrimarySlide.value&&!lp(t)&&(t&&t!==`index.html`?await n.go(n.total.value,0,!0):await n.go(1,0,!0))},{flush:`pre`,immediate:!0}),{...n,...e}})})))()}export{$,ih as A,fh as B,gm as C,lh as D,uh as E,_m as F,up as G,eh as H,hh as I,r as J,dp as K,mh as L,tm as M,rm as N,om as O,nh as P,ep as Q,hp as R,hm as S,dm as T,um as U,dh as V,lp as W,tp as X,ip as Y,ap as Z,th as _,rg as a,e as at,gh as b,mm as c,ln as ct,em as d,t as et,am as f,ph as g,pm as h,ng as i,_a as it,nm as j,cm as k,lm as l,D as lt,oh as m,lg as n,to as nt,_h as o,pa as ot,sh as p,n as q,tg as r,eo as rt,ch as s,tn as st,fg as t,_o as tt,rh as u,im as v,fm as w,ah as x,_p as y,gp as z};