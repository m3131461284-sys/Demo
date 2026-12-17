import{c as r,j as e,L as l}from"./index-Be_nOcf9.js";/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c=r("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);function o({items:n}){return e.jsx("nav",{"aria-label":"Breadcrumb",className:"mb-4",children:e.jsx("ol",{className:"m-0 flex flex-wrap items-center gap-1.5 list-none p-0 text-sm text-sz-navy/80",children:n.map((s,a)=>{const t=a===n.length-1;return e.jsxs("li",{className:"inline-flex items-center gap-1.5",children:[a>0&&e.jsx(c,{className:"h-4 w-4 text-sz-mid/60","aria-hidden":"true"}),s.to&&!t?e.jsx(l,{to:s.to,className:"text-sz-mid no-underline hover:text-sz-deep hover:underline",children:s.label}):e.jsx("span",{"aria-current":t?"page":void 0,className:"font-semibold text-sz-deep",children:s.label})]},`${s.label}-${a}`)})})})}export{o as B};
