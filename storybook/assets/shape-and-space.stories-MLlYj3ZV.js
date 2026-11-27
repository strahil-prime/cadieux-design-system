import{j as e,c as s,r as l,s as c}from"./iframe-04zDLzE2.js";import{F as t,a as d,T as o}from"./foundation-ui-DAwId5ox.js";import"./preload-helper-Zf8nSx-t.js";import"./text-Bz2ETcsD.js";const w={title:"Foundations/Radii and spacing",parameters:{controls:{disable:!0}}},p={sm:"Checkboxes, small tiles",md:"Inputs, list rows",lg:"Cards, answer options",xl:"Large panels","2xl":"Hero cards",full:"Pills, buttons, avatars"},r={render:()=>e.jsx(t,{title:"Radii",intro:"Corner radii from “CADIEUX Core”, bound to every component in Figma. Classes: rounded-sm, rounded-md, rounded-lg, rounded-xl, rounded-2xl, rounded-full.",children:e.jsx(d,{title:"Scale",children:e.jsx(s.View,{className:"flex-row flex-wrap gap-6",children:Object.entries(l).map(([a,n])=>e.jsxs(s.View,{className:"w-36 gap-2",children:[e.jsx(s.View,{className:"h-28 border border-strong bg-card",style:{borderRadius:Math.min(n,56)}}),e.jsx(o,{children:`rounded-${a}`}),e.jsx(o,{muted:!0,children:`${n}px · ${p[a]??""}`})]},a))})})})},i={render:()=>e.jsx(t,{title:"Spacing",intro:"A 4px grid, the same as Tailwind’s default scale: p-4 is 16px and gap-6 is 24px. These are the steps used in the Figma designs.",children:e.jsx(d,{title:"Scale",children:e.jsx(s.View,{className:"gap-3",children:Object.entries(c).map(([a,n])=>e.jsxs(s.View,{className:"flex-row items-center gap-4",children:[e.jsxs(s.View,{className:"w-28 gap-0.5",children:[e.jsx(o,{children:`p-${a} · gap-${a}`}),e.jsx(o,{muted:!0,children:`${n}px · --cx-space-${a}`})]}),e.jsx(s.View,{className:"h-6 rounded-xs bg-accent-primary",style:{width:n}})]},a))})})})},h=["Radii","Spacing"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <FoundationPage title="Radii" intro="Corner radii from “CADIEUX Core”, bound to every component in Figma. Classes: rounded-sm, rounded-md, rounded-lg, rounded-xl, rounded-2xl, rounded-full.">
      <FoundationSection title="Scale">
        <View className="flex-row flex-wrap gap-6">
          {Object.entries(core.radius).map(([name, value]) => <View key={name} className="w-36 gap-2">
              <View className="h-28 border border-strong bg-card" style={{
            borderRadius: Math.min(value, 56)
          }} />
              <TokenLabel>{\`rounded-\${name}\`}</TokenLabel>
              <TokenLabel muted>{\`\${value}px · \${radiusUse[name] ?? ''}\`}</TokenLabel>
            </View>)}
        </View>
      </FoundationSection>
    </FoundationPage>
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <FoundationPage title="Spacing" intro="A 4px grid, the same as Tailwind’s default scale: p-4 is 16px and gap-6 is 24px. These are the steps used in the Figma designs.">
      <FoundationSection title="Scale">
        <View className="gap-3">
          {Object.entries(core.space).map(([step, value]) => <View key={step} className="flex-row items-center gap-4">
              <View className="w-28 gap-0.5">
                <TokenLabel>{\`p-\${step} · gap-\${step}\`}</TokenLabel>
                <TokenLabel muted>{\`\${value}px · --cx-space-\${step}\`}</TokenLabel>
              </View>
              <View className="h-6 rounded-xs bg-accent-primary" style={{
            width: value
          }} />
            </View>)}
        </View>
      </FoundationSection>
    </FoundationPage>
}`,...i.parameters?.docs?.source}}};export{r as Radii,i as Spacing,h as __namedExportsOrder,w as default};
