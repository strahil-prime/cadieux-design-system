import{m as B,j as s,c as S,b as O}from"./iframe-04zDLzE2.js";import{T as C}from"./text-Bz2ETcsD.js";import"./preload-helper-Zf8nSx-t.js";const h=r=>typeof r=="boolean"?`${r}`:r===0?"0":r,V=B,j=(r,e)=>a=>{var n;if(e?.variants==null)return V(r,a?.class,a?.className);const{variants:m,defaultVariants:c}=e,w=Object.keys(m).map(t=>{const o=a?.[t],d=c?.[t];if(o===null)return null;const i=h(o)||h(d);return m[t][i]}),x=a&&Object.entries(a).reduce((t,o)=>{let[d,i]=o;return i===void 0||(t[d]=i),t},{}),N=e==null||(n=e.compoundVariants)===null||n===void 0?void 0:n.reduce((t,o)=>{let{class:d,className:i,..._}=o;return Object.entries(_).every(k=>{let[f,g]=k;return Array.isArray(g)?g.includes({...c,...x}[f]):{...c,...x}[f]===g})?[...t,d,i]:t},[]);return V(r,w,N,a?.class,a?.className)},T=j("min-h-14 flex-row items-center justify-center gap-2 rounded-full px-6 disabled:opacity-35",{variants:{variant:{primary:"bg-button-primary-bg active:opacity-85",secondary:"border border-strong bg-ghost active:bg-control",ghost:"active:bg-ghost"}},defaultVariants:{variant:"primary"}}),A=j("",{variants:{variant:{primary:"text-button-primary-text",secondary:"text-button-ghost-text",ghost:"text-button-ghost-text"}},defaultVariants:{variant:"primary"}});function l({label:r,variant:e,className:a,disabled:n,...m}){return s.jsx(S.Pressable,{role:"button",disabled:n,"aria-disabled":n??void 0,className:O(T({variant:e}),a),...m,children:s.jsx(C,{variant:"ui-button-mobile",className:A({variant:e}),children:r})})}l.__docgenInfo={description:"A pill button. Wrap it in expo-router's `<Link asChild>` to navigate.",methods:[],displayName:"Button",props:{label:{required:!0,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""}},composes:["Omit","VariantProps"]};const{fn:P}=__STORYBOOK_MODULE_TEST__,G={title:"Components/Button",component:l,args:{label:"Start your check",onPress:P()},argTypes:{variant:{control:"inline-radio",options:["primary","secondary","ghost"]},disabled:{control:"boolean"}}},p={args:{variant:"primary"}},v={args:{variant:"secondary"}},b={args:{variant:"ghost",label:"Skip for now"}},y={args:{disabled:!0}},u={render:r=>s.jsxs(S.View,{className:"flex-row flex-wrap items-center gap-4",children:[s.jsx(l,{...r,variant:"primary"}),s.jsx(l,{...r,variant:"secondary",label:"Back"}),s.jsx(l,{...r,variant:"ghost",label:"Skip for now"}),s.jsx(l,{...r,disabled:!0,label:"Continue"})]})},K=["Primary","Secondary","Ghost","Disabled","AllVariants"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary'
  }
}`,...p.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary'
  }
}`,...v.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'ghost',
    label: 'Skip for now'
  }
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...y.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <View className="flex-row flex-wrap items-center gap-4">
      <Button {...args} variant="primary" />
      <Button {...args} variant="secondary" label="Back" />
      <Button {...args} variant="ghost" label="Skip for now" />
      <Button {...args} disabled label="Continue" />
    </View>
}`,...u.parameters?.docs?.source},description:{story:"All variants side by side, as they appear in the HSA footer.",...u.parameters?.docs?.description}}};export{u as AllVariants,y as Disabled,b as Ghost,p as Primary,v as Secondary,K as __namedExportsOrder,G as default};
