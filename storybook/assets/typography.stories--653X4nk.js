import{j as s,c as o}from"./iframe-04zDLzE2.js";import{t as l}from"./typography-AMoRIpOY.js";import{T as m}from"./text-Bz2ETcsD.js";import{F as p,a as d,T as i}from"./foundation-ui-DAwId5ox.js";import"./preload-helper-Zf8nSx-t.js";const w={title:"Foundations/Typography",parameters:{controls:{disable:!0}}},c={greeting:"Good morning, Ana",heading:"Your longevity check",body:"Small, steady habits add up. Your plan shows the next three things worth doing.",ui:"Continue",eyebrow:"Step 2 of 8",hsa:"How many hours do you usually sleep?"},y=[{prefix:"greeting",title:"Greeting",note:"The only serif on the platform: the person’s name on the homepage"},{prefix:"heading",title:"Headings",note:"Inter, semibold"},{prefix:"body",title:"Body",note:"Running text"},{prefix:"ui",title:"Interface",note:"Buttons, navigation, labels and meta"},{prefix:"eyebrow",title:"Eyebrows",note:"Uppercase labels above titles"},{prefix:"hsa",title:"Health check (HSA)",note:"One question per screen"}],h=e=>{const t=l[e];return`${t.family==="serif"?"Cormorant Garamond":"Inter"} ${t.weight} · ${t.size}/${t.lineHeight} · ${t.letterSpacing}px tracking`},r={render:()=>s.jsx(p,{title:"Typography",intro:"Text styles mirror the Figma “Platform/*” styles. Use them with <Text variant=…> or the class type-<name>. Styles ending in -mobile are for phones; pair them, for example type-hsa-question-mobile md:type-hsa-question. Colour is separate (text-primary, text-secondary …).",children:y.map(({prefix:e,title:t,note:n})=>s.jsx(d,{title:t,note:n,children:Object.keys(l).filter(a=>a.startsWith(e)).map(a=>s.jsxs(o.View,{className:"gap-2 border-b border-subtle pb-5 md:flex-row md:items-baseline md:gap-8",children:[s.jsxs(o.View,{className:"gap-0.5 md:w-64",children:[s.jsx(i,{children:`type-${a}`}),s.jsx(i,{muted:!0,children:h(a)})]}),s.jsx(m,{variant:a,className:`flex-1 ${e==="greeting"?"text-accent-greeting":""} ${e==="eyebrow"?"uppercase text-eyebrow":""}`,children:a.startsWith("hsa-number")?"7.5":c[e]})]},a))},e))})},T=["TextStyles"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <FoundationPage title="Typography" intro="Text styles mirror the Figma “Platform/*” styles. Use them with <Text variant=…> or the class type-<name>. Styles ending in -mobile are for phones; pair them, for example type-hsa-question-mobile md:type-hsa-question. Colour is separate (text-primary, text-secondary …).">
      {groups.map(({
      prefix,
      title,
      note
    }) => <FoundationSection key={prefix} title={title} note={note}>
          {(Object.keys(textStyles) as TextStyleName[]).filter(name => name.startsWith(prefix)).map(name => <View key={name} className="gap-2 border-b border-subtle pb-5 md:flex-row md:items-baseline md:gap-8">
                <View className="gap-0.5 md:w-64">
                  <TokenLabel>{\`type-\${name}\`}</TokenLabel>
                  <TokenLabel muted>{spec(name)}</TokenLabel>
                </View>
                <Text variant={name} className={\`flex-1 \${prefix === 'greeting' ? 'text-accent-greeting' : ''} \${prefix === 'eyebrow' ? 'uppercase text-eyebrow' : ''}\`}>
                  {name.startsWith('hsa-number') ? '7.5' : samples[prefix]}
                </Text>
              </View>)}
        </FoundationSection>)}
    </FoundationPage>
}`,...r.parameters?.docs?.source},description:{story:'Every "Platform/*" text style from Figma, with its class and spec.',...r.parameters?.docs?.description}}};export{r as TextStyles,T as __namedExportsOrder,w as default};
