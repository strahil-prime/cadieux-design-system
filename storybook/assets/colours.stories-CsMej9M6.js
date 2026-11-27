import{j as e,c as a,a as u,t as c}from"./iframe-04zDLzE2.js";import{T as d}from"./text-Bz2ETcsD.js";import{F as x,a as h,T as l}from"./foundation-ui-DAwId5ox.js";import"./preload-helper-Zf8nSx-t.js";const C={title:"Foundations/Colours",parameters:{controls:{disable:!0}}},f=[{prefix:"bg-",title:"Backgrounds",note:"Class: bg-<name>, for example bg-card"},{prefix:"text-",title:"Text",note:"Class: text-<name>, for example text-secondary"},{prefix:"border-",title:"Borders",note:"Class: border-<name>, for example border-subtle"},{prefix:"button-",title:"Buttons",note:"Class: bg-button-primary-bg, text-button-primary-text …"},{prefix:"icon-",title:"Icons",note:"Read from useTheme().colors for SVG fills"},{prefix:"accent-",title:"Accents",note:"Cool greys only: no gold or beige"},{prefix:"status-",title:"Status",note:"Red is reserved for notifications and errors"},{prefix:"ui-",title:"Controls",note:"Tracks and check marks"},{prefix:"logo-",title:"Logo",note:"The CADIEUX mark follows the theme"},{prefix:"shadow-",title:"Shadows",note:"Shadow colours per theme"}],g=Object.keys(c.dark);function p({theme:n,name:o}){const s=c[n][o];return e.jsxs(a.View,{className:"flex-1 gap-1.5",children:[e.jsx(a.View,{className:"h-14 rounded-sm p-1.5",style:{backgroundColor:c[n]["bg-page"]},children:e.jsx(a.View,{className:"flex-1 rounded-xs",style:{backgroundColor:s}})}),e.jsx(l,{muted:!0,children:s})]})}const r={render:()=>e.jsx(x,{title:"Colours",intro:"Components use these semantic names, never hex values. Each name has a Dark and a Light value, from the Figma collection “CADIEUX Platform”. Use the toolbar to switch the page itself; the swatches always show both modes. The palette is neutral so a partner logo sits on it cleanly.",children:f.map(({prefix:n,title:o,note:s})=>e.jsxs(h,{title:o,note:s,children:[e.jsxs(a.View,{className:"flex-row gap-4 px-1",children:[e.jsx(a.View,{className:"w-56"}),e.jsx(d,{variant:"ui-label",className:"flex-1 text-secondary",children:"Dark"}),e.jsx(d,{variant:"ui-label",className:"flex-1 text-secondary",children:"Light"})]}),g.filter(t=>t.startsWith(n)).map(t=>e.jsxs(a.View,{className:"flex-row items-start gap-4 px-1",children:[e.jsxs(a.View,{className:"w-56 gap-0.5 pt-1",children:[e.jsx(l,{children:t}),e.jsx(l,{muted:!0,children:`--cx-${t}`})]}),e.jsx(p,{theme:"dark",name:t}),e.jsx(p,{theme:"light",name:t})]},t))]},n))})},w=[{prefix:"neutral-",title:"Neutral",note:"Cool greys from white (0) to black (1000)"},{prefix:"slate-",title:"Slate",note:"Focus and accent"},{prefix:"red-",title:"Red",note:"Notifications and errors"},{prefix:"amber-",title:"Amber",note:"Warnings only"},{prefix:"green-",title:"Green",note:"Success only"},{prefix:"alpha-",title:"Alpha tints",note:"Transparent overlays, shown on a checkerboard"}],i={render:()=>e.jsx(x,{title:"Core palette",intro:"Primitives from the Figma collection “CADIEUX Core”. Semantic colours point at these. Use them only to define new semantic tokens, never directly in a screen. The marketing site reads them as --cx-<name> from cadieux.css.",children:w.map(({prefix:n,title:o,note:s})=>e.jsx(h,{title:o,note:s,children:e.jsx(a.View,{className:"flex-row flex-wrap gap-3",children:Object.entries(u).filter(([t])=>t.startsWith(n)).map(([t,m])=>e.jsxs(a.View,{className:"w-32 gap-1.5",children:[e.jsx(a.View,{className:"h-20 overflow-hidden rounded-sm border border-subtle",style:n==="alpha-"?{backgroundImage:"repeating-conic-gradient(#8a9298 0% 25%, #eef0f1 0% 50%)",backgroundSize:"16px 16px"}:void 0,children:e.jsx(a.View,{className:"flex-1",style:{backgroundColor:m}})}),e.jsx(l,{children:t}),e.jsx(l,{muted:!0,children:m})]},t))})},n))})},T=["Semantic","CorePalette"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <FoundationPage title="Colours" intro="Components use these semantic names, never hex values. Each name has a Dark and a Light value, from the Figma collection “CADIEUX Platform”. Use the toolbar to switch the page itself; the swatches always show both modes. The palette is neutral so a partner logo sits on it cleanly.">
      {groups.map(({
      prefix,
      title,
      note
    }) => <FoundationSection key={prefix} title={title} note={note}>
          <View className="flex-row gap-4 px-1">
            <View className="w-56" />
            <Text variant="ui-label" className="flex-1 text-secondary">
              Dark
            </Text>
            <Text variant="ui-label" className="flex-1 text-secondary">
              Light
            </Text>
          </View>
          {names.filter(name => name.startsWith(prefix)).map(name => <View key={name} className="flex-row items-start gap-4 px-1">
                <View className="w-56 gap-0.5 pt-1">
                  <TokenLabel>{name}</TokenLabel>
                  <TokenLabel muted>{\`--cx-\${name}\`}</TokenLabel>
                </View>
                <Swatch theme="dark" name={name} />
                <Swatch theme="light" name={name} />
              </View>)}
        </FoundationSection>)}
    </FoundationPage>
}`,...r.parameters?.docs?.source},description:{story:"Every semantic colour, Dark and Light side by side.",...r.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <FoundationPage title="Core palette" intro="Primitives from the Figma collection “CADIEUX Core”. Semantic colours point at these. Use them only to define new semantic tokens, never directly in a screen. The marketing site reads them as --cx-<name> from cadieux.css.">
      {ramps.map(({
      prefix,
      title,
      note
    }) => <FoundationSection key={prefix} title={title} note={note}>
          <View className="flex-row flex-wrap gap-3">
            {Object.entries(core.color).filter(([name]) => name.startsWith(prefix)).map(([name, value]) => <View key={name} className="w-32 gap-1.5">
                  <View className="h-20 overflow-hidden rounded-sm border border-subtle" style={prefix === 'alpha-' ? {
            backgroundImage: 'repeating-conic-gradient(#8a9298 0% 25%, #eef0f1 0% 50%)',
            backgroundSize: '16px 16px'
          } : undefined}>
                    <View className="flex-1" style={{
              backgroundColor: value
            }} />
                  </View>
                  <TokenLabel>{name}</TokenLabel>
                  <TokenLabel muted>{value}</TokenLabel>
                </View>)}
          </View>
        </FoundationSection>)}
    </FoundationPage>
}`,...i.parameters?.docs?.source},description:{story:"The primitives behind the semantic colours. Screens never use these.",...i.parameters?.docs?.description}}};export{i as CorePalette,r as Semantic,T as __namedExportsOrder,C as default};
