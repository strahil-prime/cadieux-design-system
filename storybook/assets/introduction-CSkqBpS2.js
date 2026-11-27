import{j as e}from"./iframe-04zDLzE2.js";import{u as r,M as i}from"./blocks-DE3W-VJZ.js";import"./preload-helper-Zf8nSx-t.js";function t(s){const n={code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...r(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Introduction"}),`
`,e.jsx(n.h1,{id:"cadieux-design-system",children:"CADIEUX design system"}),`
`,e.jsx(n.p,{children:`This is the live reference for the CADIEUX platform: the tokens, text styles and
components that the app is built from. Everything here renders the real code, so
what you see is what ships.`}),`
`,e.jsx(n.h2,{id:"use-the-toolbar",children:"Use the toolbar"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Theme"})," switches every story between ",e.jsx(n.strong,{children:"Dark"})," and ",e.jsx(n.strong,{children:"Light"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Brand"})," switches between ",e.jsx(n.strong,{children:"CADIEUX"})," and ",e.jsx(n.strong,{children:"Generali"}),`. White-label changes
only the logo and name. Colours, type and layout stay the same for every
partner.`]}),`
`]}),`
`,e.jsx(n.h2,{id:"how-the-system-fits-together",children:"How the system fits together"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Figma"}),` is where design happens. The file holds the variable collections
“CADIEUX Core” (primitives) and “CADIEUX Platform” (Dark and Light), plus the
“Platform/*” text styles and the components.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:e.jsx(n.code,{children:"packages/tokens"})}),` in this repo mirrors those variables in code. It is the
single source of truth for code and generates two files:`,`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"tokens.css"}),`, the Tailwind/NativeWind theme the platform app uses
(classes such as `,e.jsx(n.code,{children:"bg-card"}),", ",e.jsx(n.code,{children:"text-secondary"}),", ",e.jsx(n.code,{children:"type-hsa-question"}),")."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"cadieux.css"}),", plain CSS variables (",e.jsx(n.code,{children:"--cx-neutral-500"}),", ",e.jsx(n.code,{children:"--cx-bg-page"}),`,
`,e.jsx(n.code,{children:"--cx-radius-lg"})," …) for any other codebase, such as the marketing site."]}),`
`]}),`
`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Storybook"})," (this site) documents both, built from the same code."]}),`
`]}),`
`,e.jsx(n.h2,{id:"rules-for-the-platform",children:"Rules for the platform"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Neutral palette only: black, white and cool greys. No gold or beige."}),`
`,e.jsx(n.li,{children:"Red is for notifications and errors only."}),`
`,e.jsx(n.li,{children:"Inter everywhere. The serif appears only in the homepage greeting name."}),`
`,e.jsx(n.li,{children:`Never hard-code a colour. Use a semantic name, so the theme switch and any
future palette change happen in one place.`}),`
`]}),`
`,e.jsx(n.h2,{id:"changing-a-token",children:"Changing a token"}),`
`,e.jsxs(n.p,{children:["Change it in Figma, update the matching file in ",e.jsx(n.code,{children:"packages/tokens/src"}),`, then run
`,e.jsx(n.code,{children:"pnpm tokens"})," and ",e.jsx(n.code,{children:"pnpm test"}),". Storybook and both CSS files pick it up."]})]})}function c(s={}){const{wrapper:n}={...r(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(t,{...s})}):t(s)}export{c as default};
