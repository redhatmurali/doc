import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{J as c,L as e,_t as f,b,g,h,mt as s,t,w as l,y}from"./modules/vue-D_RmErAw.js";import{n as d,r,t as p}from"./slidev/context-DK0zcyBf.js";import{n as m,t as o}from"./slidev/default-QMI3odho.js";import{n as a,t as _}from"./slidev/CodeBlockWrapper-CCCqnJ-d.js";var v;function u(){return(u=n((()=>{a(),t(),m(),d(),v={__name:`postgresql-module-04-slides.md__slidev_26`,setup(n){let{$slidev:t,$nav:d,$clicksContext:m,$clicks:a,$page:v,$renderContext:u,$frontmatter:i}=r();return m.setup(),(n,t)=>{let d=_;return e(),g(o,f(l(s(p)(s(i),25))),{default:c(()=>[t[1]||=h(`h1`,null,`Memory areas`,-1),b(d,{title:``,ranges:[]},{default:c(()=>[...t[0]||=[h(`pre`,{class:`shiki shiki-themes vitesse-dark vitesse-light slidev-code`,style:{"--shiki-dark":`#dbd7caee`,"--shiki-light":`#393a34`,"--shiki-dark-bg":`#121212`,"--shiki-light-bg":`#ffffff`}},[h(`code`,{class:`language-text`},[h(`span`,{class:`line`},[h(`span`,null,`Linux host memory`)]),y(`
`),h(`span`,{class:`line`},[h(`span`,null,`├── PostgreSQL shared memory`)]),y(`
`),h(`span`,{class:`line`},[h(`span`,null,`│   ├── Shared buffers`)]),y(`
`),h(`span`,{class:`line`},[h(`span`,null,`│   ├── WAL buffers`)]),y(`
`),h(`span`,{class:`line`},[h(`span`,null,`│   └── Lock and transaction structures`)]),y(`
`),h(`span`,{class:`line`},[h(`span`,null,`├── Backend-local memory`)]),y(`
`),h(`span`,{class:`line`},[h(`span`,null,`│   ├── Executor, sort and hash memory`)]),y(`
`),h(`span`,{class:`line`},[h(`span`,null,`│   └── Catalog caches and session state`)]),y(`
`),h(`span`,{class:`line`},[h(`span`,null,`├── Background worker memory`)]),y(`
`),h(`span`,{class:`line`},[h(`span`,null,`├── Other services`)]),y(`
`),h(`span`,{class:`line`},[h(`span`,null,`└── Linux kernel and page cache`)])])],-1)]]),_:1})]),_:1},16)}}}})))()}function i(){return(i=n((()=>{u()})))()}i();export{v as default};