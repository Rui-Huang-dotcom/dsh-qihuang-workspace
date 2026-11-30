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
   case 'code': {const language=(token.lang||'').trim().split(/\s+/)[0];return h('pre',props,h('code',language?{className:`language-${language.replace(/[^a-zA-Z0-9_+-]/g,'')}`}:{},token.text))}
   case 'hr': return h('hr',props);
   case 'table': return h('div',{...props,className:'qh-ai-table-scroll',tabIndex:0,role:'region','aria-label':'表格，可横向滚动'},h('table',null,h('thead',null,h('tr',null,...token.header.map((cell,j)=>h('th',{key:j,scope:'col',style:token.align[j]?{textAlign:token.align[j]}:undefined},render(cell.tokens))))),h('tbody',null,...token.rows.map((row,j)=>h('tr',{key:j},...row.map((cell,k)=>h('td',{key:k,style:token.align[k]?{textAlign:token.align[k]}:undefined},render(cell.tokens))))))));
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
