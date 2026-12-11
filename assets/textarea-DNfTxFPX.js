import{g as n,j as c,l as u}from"./index-DXH5hzpB.js";import{u as g,a as x}from"./useComposition-4IdIt3hY.js";/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=n("Package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",key:"yx3hmr"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=n("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);function f({className:i,onKeyDown:e,onCompositionStart:a,onCompositionEnd:s,...r}){const t=g(),{onCompositionStart:d,onCompositionEnd:p,onKeyDown:l}=x({onKeyDown:o=>{const m=o.nativeEvent.isComposing||t.justEndedComposing();o.key==="Enter"&&!o.shiftKey&&m||e?.(o)},onCompositionStart:o=>{t.setComposing(!0),a?.(o)},onCompositionEnd:o=>{t.markCompositionEnd(),setTimeout(()=>{t.setComposing(!1)},100),s?.(o)}});return c.jsx("textarea",{"data-loc":"client/src/components/ui/textarea.tsx:53","data-slot":"textarea",className:u("border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",i),onCompositionStart:d,onCompositionEnd:p,onKeyDown:l,...r})}export{y as P,f as T,b as a};
