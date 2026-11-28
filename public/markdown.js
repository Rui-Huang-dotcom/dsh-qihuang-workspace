import {marked} from 'marked';

export function renderMarkdown(React, text){
 const h=React.createElement;
 function render(tokens){return (tokens||[]).map((token,i)=>{
  const props={key:i},children=()=>render(token.tokens);
  switch(token.type){
   case 'space': return null;
   case 'heading': return h(`h${Math.min(6,token.depth+2)}`,props,children());
   case 'paragraph': return h('p',props,children());
   case 'strong': return h('strong',props,children());
   case 'em': return h('em',props,children());
   case 'del': return h('del',props,children());
   case 'blockquote': return h('blockquote',props,children());
   case 'list': return h(token.ordered?'ol':'ul',{...props,...(token.ordered?{start:token.start}: {})},token.items.map((item,j)=>h('li',{key:j},render(item.tokens))));
   case 'codespan': return h('code',props,token.text);
   case 'code': return h('pre',props,h('code',null,token.text));
   case 'br': return h('br',props);
   case 'link': {let safe=false;try{safe=['http:','https:','mailto:'].includes(new URL(token.href).protocol)}catch{}return safe?h('a',{...props,href:token.href,target:'_blank',rel:'noopener noreferrer'},children()):h('span',props,children())}
   case 'text': return token.tokens?h(React.Fragment,props,children()):token.text;
   case 'html': return token.raw;
   case 'image': return token.text;
   default: return token.text||token.raw||null;
  }
 })}
 return render(marked.lexer(text,{gfm:true,breaks:true}));
}
