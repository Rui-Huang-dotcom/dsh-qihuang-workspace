window.__ModuleLoader__.load({id:'dsh-qihuang-workspace',factory:(require)=>{
 const module={exports:{}}; const exports=module.exports;
 const React=require('react'); const h=React.createElement;
 var QhMarkdown = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __typeError = (msg) => {
    throw TypeError(msg);
  };
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
  var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

  // public/markdown.js
  var markdown_exports = {};
  __export(markdown_exports, {
    renderMarkdown: () => renderMarkdown
  });

  // node_modules/marked/lib/marked.esm.js
  function G() {
    return { async: false, breaks: false, extensions: null, gfm: true, hooks: null, pedantic: false, renderer: null, silent: false, tokenizer: null, walkTokens: null };
  }
  var _ = G();
  function pe(l2) {
    _ = l2;
  }
  var v = { exec: () => null };
  function H(l2) {
    let e = [];
    return (t) => {
      let n = Math.max(0, Math.min(3, t - 1)), r = e[n];
      return r || (r = l2(n), e[n] = r), r;
    };
  }
  function d(l2, e = "") {
    let t = typeof l2 == "string" ? l2 : l2.source, n = { replace: (r, s) => {
      let o = typeof s == "string" ? s : s.source;
      return o = o.replace(T.caret, "$1"), t = t.replace(r, o), n;
    }, getRegex: () => new RegExp(t, e) };
    return n;
  }
  var $e = ((l2 = "") => {
    try {
      return !!new RegExp("(?<=1)(?<!1)" + l2);
    } catch {
      return false;
    }
  })();
  var Ce = "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)";
  var T = { codeRemoveIndent: /^(?: {0,3}\t| {1,4})/gm, listInterruptsParagraph: /^ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/, outputLinkReplace: /\\([\[\]])/g, indentCodeCompensation: /^(\s+)(?:```)/, beginningSpace: /^\s+/, endingHash: /#$/, startingSpaceChar: /^ /, endingSpaceChar: / $/, endingSpaceTabChar: /[ \t]$/, nonSpaceChar: /[^ ]/, newLineCharGlobal: /\n/g, tabCharGlobal: /\t/g, leadingSpaceTab: /^[ \t]+/, multipleSpaceGlobal: /\s+/g, blankLine: /^[ \t]*$/, doubleBlankLine: /\n[ \t]*\n[ \t]*$/, textIndentedContinuation: /^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/, blockquoteStart: /^ {0,3}>/, blockquoteSetextReplace: /\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g, blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm, blockquoteMarkerWhitespace: /^( {0,3}>)(\t[ \t]*)/gm, blockquoteFenceOpen: /^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/, blockquoteFenceClose: /^ {0,3}(`{3,}|~{3,})[ \t]*$/, blockquoteListItemStart: /^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/, nestedBlockMarker: /^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/, listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g, listIsTask: /^\[[ xX]\][ \t]+\S/, listReplaceTask: /^\[[ xX]\][ \t]+/, listTaskCheckbox: /\[[ xX]\]/, anyLine: /\n.*\n/, hrefBrackets: /^<(.*)>$/, tableHeader: new RegExp(Ce + "(?:\\n|$)"), tableDelimiter: /[:|]/, tableAlignChars: /^\||\| *$/g, tableRowBlankLine: /\n[ \t]*$/, tableAlignRight: /^ *-+: *$/, tableAlignCenter: /^ *:-+: *$/, tableAlignLeft: /^ *:-+ *$/, startATag: /^<a /i, endATag: /^<\/a>/i, startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i, endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i, startAngleBracket: /^</, endAngleBracket: />$/, pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/, unicodeAlphaNumeric: /[\p{L}\p{N}]/u, numericCharacterReference: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/, numericCharacterReferenceOrAmpersand: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, escapeTest: /[&<>"']/, escapeReplace: /[&<>"']/g, escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, caret: /(^|[^\[])\^/g, percentDecode: /%25/g, findPipe: /\|/g, splitPipe: / \|/, slashPipe: /\\\|/g, carriageReturn: /\r\n|\r/g, spaceLine: /^ +$/gm, notSpaceStart: /^\S*/, endingNewline: /\n$/, listItemRegex: (l2) => new RegExp(`^( {0,3}${l2})((?:[	 ][^\\n]*)?(?:\\n|$))`), nextBulletRegex: H((l2) => new RegExp(`^ {0,${l2}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)), hrRegex: H((l2) => new RegExp(`^ {0,${l2}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)), fencesBeginRegex: H((l2) => new RegExp(`^ {0,${l2}}(?:\`\`\`|~~~)`)), headingBeginRegex: H((l2) => new RegExp(`^ {0,${l2}}#{1,6}(?:\\s|$)`)), pedanticHeadingBeginRegex: H((l2) => new RegExp(`^ {0,${l2}}#`)), htmlBeginRegex: H((l2) => new RegExp(`^ {0,${l2}}(?:</?(?:${ge})(?:[ \\t]+|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`, "i")), blockquoteBeginRegex: H((l2) => new RegExp(`^ {0,${l2}}>`)), nestedContainerMarkers: /^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/ };
  var Ue = /^(?:[ \t]*(?:\n|$))+/;
  var Ke = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/;
  var Xe = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/;
  var V = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/;
  var Ve = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/;
  var de = / {0,3}(?:[*+-]|\d{1,9}[.)])/;
  var ge = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul";
  var J = d(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", ge).getRegex();
  var Le = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/;
  var Ie = d(Le).replace(/bull/g, de).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}(?:\s|$)/).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g, "").replace(/html/g, J).getRegex();
  var Je = d(Le).replace(/bull/g, de).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}(?:\s|$)/).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g, J).getRegex();
  var ke = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/;
  var Ye = /^[^\n]+/;
  var fe = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/;
  var et = d(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", fe).replace("title", /(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex();
  var tt = d(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g, de).getRegex();
  var me = /<!--(?:-?>|[\s\S]*?(?:-->|$))/;
  var nt = d("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", me).replace("tag", ge).replace("attribute", /[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex();
  var Ae = (l2) => d(ke).replace("hr", V).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", l2).replace("html", J).getRegex();
  var rt = Ae(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/);
  var st = Ae(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/);
  var ye = / {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/;
  var it = d(/^(first)(?:next)*/).replace("first", d(ye).replace("blank", /[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next", d(ye).replace("blank", /[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g, st).getRegex();
  var xe = { blockquote: it, code: Ke, def: et, fences: Xe, heading: Ve, hr: V, html: nt, lheading: Ie, list: tt, newline: Ue, paragraph: rt, table: v, text: Ye };
  var ot = d(Ce + "(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", V).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", " {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html", J).getRegex();
  var at = { ...xe, lheading: Je, table: ot, paragraph: d(ke).replace("hr", V).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", T.tableHeader).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", " {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]").replace("html", J).getRegex() };
  var lt = { ...xe, html: d(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment", me).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(), def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/, heading: /^(#{1,6})(.*)(?:\n+|$)/, fences: v, lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/, paragraph: d(ke).replace("hr", V).replace("heading", ` *#{1,6} *[^
]`).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").replace("lheading", Ie).getRegex() };
  var ut = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/;
  var ct = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/;
  var Ee = /^( {2,}|\\)\n(?!\s*$)[ \t]*/;
  var pt = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/;
  var I = /[\p{P}\p{S}]/u;
  var N = /[\s\p{P}\p{S}]/u;
  var Y = /[^\s\p{P}\p{S}]/u;
  var ht = d(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, N).getRegex();
  var dt = /[\p{Pi}\p{Ps}"']/u;
  var ze = /(?!~)[\p{P}\p{S}]/u;
  var gt = /(?!~)[\s\p{P}\p{S}]/u;
  var kt = /(?:[^\s\p{P}\p{S}]|~)/u;
  var ft = d(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", $e ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex();
  var Me = /^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/;
  var mt = d(Me, "u").replace(/punct/g, I).getRegex();
  var xt = d(Me, "u").replace(/punct/g, ze).getRegex();
  var bt = /^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/;
  var Rt = d(bt, "u").replace(/openQuote/g, dt).replace(/punct/g, I).getRegex();
  var Be = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)";
  var Tt = d(Be, "gu").replace(/notPunctSpace/g, Y).replace(/punctSpace/g, N).replace(/punct/g, I).getRegex();
  var Ot = d(Be, "gu").replace(/notPunctSpace/g, kt).replace(/punctSpace/g, gt).replace(/punct/g, ze).getRegex();
  var wt = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)";
  var Pt = d(wt, "gu").replace(/notPunctSpace/g, Y).replace(/punctSpace/g, N).replace(/punct/g, I).getRegex();
  var yt = d("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, Y).replace(/punctSpace/g, N).replace(/punct/g, I).getRegex();
  var St = "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)";
  var _t = d(St, "gu").replace(/notPunctSpace/g, Y).replace(/punctSpace/g, N).replace(/punct/g, I).getRegex();
  var $t = d(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, I).getRegex();
  var Ct = "^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)";
  var Lt = d(Ct, "gu").replace(/notPunctSpace/g, Y).replace(/punctSpace/g, N).replace(/punct/g, I).getRegex();
  var It = d(/\\(punct)/, "gu").replace(/punct/g, I).getRegex();
  var At = d(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/, "gu").replace(/punct/g, I).getRegex();
  var Et = d(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex();
  var zt = d(me).replace("(?:-->|$)", "-->").getRegex();
  var Mt = d("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", zt).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex();
  var De = /\[(?:\\[\s\S]|[^\[\]\\])*\]/;
  var ie = d(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets", De).getRegex();
  var oe = /\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/;
  var Bt = d(/\((?:char)*\)/).replace("char", oe).getRegex();
  var Dt = d(/\((?:char|p1)*\)/).replace("char", oe).replace("p1", Bt).getRegex();
  var qt = d(/\((?:char|p2)*\)/).replace("char", oe).replace("p2", Dt).getRegex();
  var Ht = d(/(?!<)(?:char|p3)+/).replace("char", oe).replace("p3", qt).getRegex();
  var vt = d(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label", ie).replace("href", d(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref", Ht).getRegex()).replace("title", /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^)\\])*\)/).getRegex();
  var Zt = d(/^!?\[(label)\]\[(ref)\]/).replace("label", ie).replace("ref", fe).getRegex();
  var jt = d(/^!?\[(ref)\](?:\[\])?/).replace("ref", fe).getRegex();
  var Se = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/;
  var Ft = d(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets", De).getRegex();
  var Gt = d("reflink|nolink(?!\\()", "g").replace("reflink", d(/^!?\[(label)\]\[(ref)\]/).replace("label", Ft).replace("ref", Se).getRegex()).replace("nolink", d(/^!?\[(ref)\](?:\[\])?/).replace("ref", Se).getRegex()).getRegex();
  var _e = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/;
  var Nt = /[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/;
  var Qt = d(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g, Nt).getRegex();
  var be = { _backpedal: v, anyPunctuation: It, anyPunctuationOutsideCode: At, autolink: Et, blockSkip: ft, br: Ee, code: ct, del: v, delLDelim: v, delRDelim: v, emStrongLDelim: mt, emStrongRDelimAst: Tt, emStrongRDelimUnd: yt, escape: ut, link: vt, nolink: jt, punctuation: ht, reflink: Zt, reflinkSearch: Gt, tag: Mt, text: pt, url: v };
  var Wt = { ...be, emStrongLDelim: Rt, emStrongRDelimAst: Pt, emStrongRDelimUnd: _t, link: d(/^!?\[(label)\]\((.*?)\)/).replace("label", ie).getRegex(), reflink: d(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", ie).getRegex() };
  var he = { ...be, emStrongRDelimAst: Ot, emStrongLDelim: xt, delLDelim: $t, delRDelim: Lt, url: d(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol", Qt).replace("protocol", _e).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(), _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/, del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/, text: d(/^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocol", _e).replace(/emailProtocol/g, /(?:mailto|xmpp):/).replace("wwwStart", $e ? "(?<![^\\s*_~(])www\\." : "www\\.").getRegex() };
  var Ut = { ...he, br: d(Ee).replace("{2,}", "*").getRegex(), text: d(he.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex() };
  var ee = { normal: xe, gfm: at, pedantic: lt };
  var Q = { normal: be, gfm: he, breaks: Ut, pedantic: Wt };
  var Kt = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var qe = (l2) => Kt[l2];
  function y(l2, e) {
    if (e) {
      if (T.escapeTest.test(l2)) return l2.replace(T.escapeReplace, qe);
    } else if (T.escapeTestNoEncode.test(l2)) return l2.replace(T.escapeReplaceNoEncode, qe);
    return l2;
  }
  function ve(l2) {
    return T.numericCharacterReference.test(l2) ? l2.replace(T.numericCharacterReferenceOrAmpersand, (e, t, n) => {
      if (t === void 0 && n === void 0) return "&amp;";
      let r = t === void 0 ? Number.parseInt(n, 16) : Number.parseInt(t, 10);
      return r === 0 || r > 1114111 || r >= 55296 && r <= 57343 ? "\uFFFD" : r === 38 ? "&amp;" : String.fromCodePoint(r);
    }) : l2;
  }
  function Re(l2) {
    try {
      l2 = encodeURI(l2).replace(T.percentDecode, "%");
    } catch {
      return null;
    }
    return l2;
  }
  function ae(l2, e) {
    let t = l2.replace(T.findPipe, (s, o, i) => {
      let a = false, c = o;
      for (; --c >= 0 && i[c] === "\\"; ) a = !a;
      return a ? "|" : " |";
    }), n = t.split(T.splitPipe), r = 0;
    if (n[0].trim() || n.shift(), n.length > 0 && !n.at(-1)?.trim() && n.pop(), e) if (n.length > e) n.splice(e);
    else for (; n.length < e; ) n.push("");
    for (; r < n.length; r++) n[r] = n[r].trim().replace(T.slashPipe, "|");
    return n;
  }
  function A(l2, e, t) {
    let n = l2.length;
    if (n === 0) return "";
    let r = 0;
    for (; r < n; ) {
      let s = l2.charAt(n - r - 1);
      if (s === e && !t) r++;
      else if (s !== e && t) r++;
      else break;
    }
    return l2.slice(0, n - r);
  }
  function Te(l2) {
    let e = l2.split(`
`), t = e.length - 1;
    for (; t >= 0 && T.blankLine.test(e[t]); ) t--;
    return e.length - t <= 2 ? l2 : e.slice(0, t + 1).join(`
`);
  }
  function U(l2) {
    return l2.trim().replace(T.multipleSpaceGlobal, " ").toLowerCase().toUpperCase().toLowerCase();
  }
  function Oe(l2, e) {
    if (l2.indexOf(e[0]) === -1 && l2.indexOf(e[1]) === -1) return -1;
    let t = 0;
    for (let n = 0; n < l2.length; n++) if (l2[n] === "\\") n++;
    else if (l2[n] === e[0]) t++;
    else if (l2[n] === e[1] && (t--, t < 0)) return n;
    return t > 0 ? -2 : -1;
  }
  var W = /* @__PURE__ */ new WeakMap();
  function we(l2) {
    let e = { "*": -1, _: -1 }, t = -1, n = l2.length;
    for (let r = 0; r < n; r++) {
      let s = l2[r];
      if (s !== "*" && s !== "_" && s !== "~") continue;
      let o = r === 0 ? `
` : l2[r - 1], i = r + 1;
      for (; i < n && l2[i] === s; ) i++;
      o !== " " && o !== "	" && o !== `
` && o !== "\r" && o !== "\f" && (s === "~" ? t = r : e[s] = r), r = i - 1;
    }
    return { maskedSrc: l2, lastPossibleEmStrongCloserIndex: e, lastPossibleDelCloserIndex: t };
  }
  function Ze(l2, e) {
    let t = we(e), n = W.get(l2);
    n ? n.push(t) : W.set(l2, [t]);
  }
  function je(l2) {
    let e = W.get(l2);
    e && (e.pop(), e.length === 0 && W.delete(l2));
  }
  function le(l2, e, t) {
    let n = W.get(l2)?.at(-1);
    return n && n.maskedSrc === e ? n.lastPossibleEmStrongCloserIndex[t] : we(e).lastPossibleEmStrongCloserIndex[t];
  }
  function ue(l2, e) {
    let t = W.get(l2)?.at(-1);
    return t && t.maskedSrc === e ? t.lastPossibleDelCloserIndex : we(e).lastPossibleDelCloserIndex;
  }
  function te(l2, e = 0) {
    let t = e, n = "";
    for (let r of l2) if (r === "	") {
      let s = 4 - t % 4;
      n += " ".repeat(s), t += s;
    } else n += r, t++;
    return n;
  }
  function Fe(l2) {
    let e, t = false;
    return l2.map((n) => {
      if (t) return n;
      let { depth: r, expanded: s, keptIndent: o, content: i } = Xt(n, e?.depth ?? 1 / 0);
      if (e?.depth !== r && (e = void 0), e) {
        let c = T.blockquoteFenceClose.exec(i)?.[1];
        return !c || c[0] !== e.marker[0] || c.length < e.marker.length ? o : (e = void 0, s);
      }
      if (t = T.blockquoteListItemStart.test(i), t) return n;
      let a = T.blockquoteFenceOpen.exec(i)?.[1];
      return a && (e = { marker: a, depth: r }), s;
    }).join(`
`);
  }
  function Xt(l2, e) {
    let t = 0, n = 0, r = 0, s = 0, o = "";
    for (; r < e; ) {
      let u = t, g = n;
      for (; l2[u] === " " || l2[u] === "	"; ) g += He(l2[u], g), u++;
      if (l2[u] !== ">" || g - s > 3) break;
      o += " ".repeat(g - n) + ">", r++, t = u + 1, n = g + 1, s = l2[t] === " " || l2[t] === "	" ? n + 1 : n;
    }
    if (r === 0) return { depth: r, expanded: l2, keptIndent: l2, content: l2 };
    let i = "", a = "";
    for (; (l2[t] === " " || l2[t] === "	") && n < s + 4; ) {
      let u = He(l2[t], n);
      i += " ".repeat(u), a += n < s && u > 1 ? " ".repeat(u) : l2[t], n += u, t++;
    }
    let c = l2.slice(t);
    return { depth: r, expanded: o + i + c, keptIndent: o + a + c, content: " ".repeat(Math.max(0, n - s)) + c };
  }
  function He(l2, e) {
    return l2 === "	" ? 4 - e % 4 : 1;
  }
  function Vt(l2, e) {
    let t = "";
    for (let n = 0; n < l2.length; n++) {
      if (l2[n] === "`") {
        let r = e.inline.code.exec(l2.slice(n));
        if (r) {
          t += r[0], n += r[0].length - 1;
          continue;
        }
      }
      if (l2[n] === "\\" && (l2[n + 1] === "[" || l2[n + 1] === "]")) {
        t += l2[n + 1], n++;
        continue;
      }
      t += l2[n];
    }
    return t;
  }
  function Ge(l2, e, t, n, r) {
    let s = e.href, o = e.title || null, i = Vt(l2[1], r), a = l2[0].charAt(0) === "!", c = n.state.inLink, u = n.state.linkEmitted, g = n.state.inRawBlock;
    n.state.inLink = true, n.state.linkEmitted = false;
    let h = n.inlineTokens(i), p = n.state.linkEmitted;
    if (n.state.linkEmitted = u, n.state.inLink = c, !a) {
      if (p) {
        n.state.inRawBlock = g;
        return;
      }
      n.state.linkEmitted = true;
    }
    return { type: a ? "image" : "link", raw: t, href: s, title: o, text: i, tokens: h };
  }
  function Jt(l2, e, t) {
    let n = l2.match(t.other.indentCodeCompensation);
    if (n === null) return e;
    let r = n[1];
    return e.split(`
`).map((s) => {
      let o = s.match(t.other.beginningSpace);
      if (o === null) return s;
      let [i] = o;
      return s.slice(Math.min(i.length, r.length));
    }).join(`
`);
  }
  function Ne(l2, e, t, n) {
    if (!e.includes("<")) return false;
    for (let r = 0; r < e.length; r++) {
      if (e[r] === "\\") {
        r++;
        continue;
      }
      if (e[r] === "`") {
        let i = n.inline.code.exec(e.slice(r));
        if (i) {
          r += i[0].length - 1;
          continue;
        }
      }
      if (e[r] !== "<") continue;
      let s = l2.slice(t + r), o = n.inline.tag.exec(s) || n.inline.autolink.exec(s);
      if (o) {
        if (o[0].length > e.length - r) return true;
        r += o[0].length - 1;
      }
    }
    return false;
  }
  var $ = class {
    constructor(e) {
      __publicField(this, "options");
      __publicField(this, "rules");
      __publicField(this, "lexer");
      this.options = e || _;
    }
    space(e) {
      let t = this.rules.block.newline.exec(e);
      if (t && t[0].length > 0) return { type: "space", raw: t[0] };
    }
    code(e) {
      let t = this.rules.block.code.exec(e);
      if (t) {
        let n = this.options.pedantic ? t[0] : Te(t[0]), r = n.replace(this.rules.other.codeRemoveIndent, "");
        return { type: "code", raw: n, codeBlockStyle: "indented", text: r };
      }
    }
    fences(e) {
      let t = this.rules.block.fences.exec(e);
      if (t) {
        let n = t[0], r = Jt(n, t[3] || "", this.rules);
        return t[3] !== void 0 && (r === "" || r.endsWith(`
`)) && (r += `
`), { type: "code", raw: n, lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2], text: r };
      }
    }
    heading(e) {
      let t = this.rules.block.heading.exec(e);
      if (t) {
        let n = t[2].trim();
        if (this.rules.other.endingHash.test(n)) {
          let r = A(n, "#");
          (this.options.pedantic || !r || this.rules.other.endingSpaceTabChar.test(r)) && (n = r.trim());
        }
        return { type: "heading", raw: A(t[0], `
`), depth: t[1].length, text: n, tokens: this.lexer.inline(n) };
      }
    }
    hr(e) {
      let t = this.rules.block.hr.exec(e);
      if (t) return { type: "hr", raw: A(t[0], `
`) };
    }
    blockquote(e) {
      let t = this.rules.block.blockquote.exec(e);
      if (t) {
        let n = A(t[0], `
`).split(`
`), r = "", s = "", o = [];
        for (; n.length > 0; ) {
          let i = false, a = [], c;
          for (c = 0; c < n.length; c++) if (this.rules.other.blockquoteStart.test(n[c])) a.push(n[c]), i = true;
          else if (!i) a.push(n[c]);
          else break;
          n = n.slice(c);
          let u = a.join(`
`), h = (this.lexer.state.top && !this.lexer.state.inBlockquote && u.includes("	") ? Fe(a) : u).replace(this.rules.other.blockquoteMarkerWhitespace, (O, k, m) => m.startsWith(" ") ? k + " " + m.slice(1) : k + te(m, k.length)).replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
          r = r ? `${r}
${u}` : u, s = s ? `${s}
${h}` : h;
          let p = this.lexer.state.top, x = this.lexer.state.inBlockquote;
          if (this.lexer.state.top = true, this.lexer.state.inBlockquote = true, this.lexer.blockTokens(h, o, true), this.lexer.state.top = p, this.lexer.state.inBlockquote = x, n.length === 0) break;
          let f = o.at(-1);
          if (f?.type === "code" || f?.type === "heading" || f?.type === "hr" || f?.type === "html" || f?.type === "table") break;
          if (f?.type === "blockquote") {
            let O = f, k = n.join(`
`), m = O.raw + `
` + k.replace(this.rules.other.blockquoteSetextReplace2, "");
            this.lexer.state.inBlockquote = true;
            let S = this.blockquote(m);
            this.lexer.state.inBlockquote = x, o[o.length - 1] = S;
            let R = m.substring(S.raw.length).replace(/^\n/, ""), B = R ? R.split(`
`).length : 0, L = B ? n.slice(0, -B) : n;
            if (L.length > 0 && (r = `${r}
${L.join(`
`)}`), s = s.substring(0, s.length - O.text.length) + S.text, n = n.slice(L.length), n.length > 0 && this.rules.other.blockquoteStart.test(n[0])) continue;
            break;
          } else if (f?.type === "list") {
            let O = f, k = O.raw + `
` + n.join(`
`), m = this.list(k);
            o[o.length - 1] = m;
            let S = m.raw.length > O.raw.length ? k.slice(O.raw.length + 1, m.raw.length).split(`
`).length : 0;
            if (S > 0) {
              let R = n.slice(0, S).join(`
`);
              r = `${r}
${R}`, s = `${s}
${R}`;
            }
            if (n = n.slice(S), n.length > 0 && !this.rules.other.blockquoteStart.test(n[0])) break;
            continue;
          }
        }
        return { type: "blockquote", raw: r, tokens: o, text: s };
      }
    }
    list(e) {
      let t = this.rules.block.list.exec(e);
      if (t) {
        if (!this.options.pedantic && this.lexer.state.lastToken?.type === "text" && !this.rules.other.listInterruptsParagraph.test(e)) return;
        let n = e, r = () => n.length - e.length, s = t[1].trim(), o = s.length > 1, i = { type: "list", raw: "", ordered: o, start: o ? +s.slice(0, -1) : "", loose: false, items: [] };
        s = o ? `\\d{1,9}\\${s.slice(-1)}` : `\\${s}`, this.options.pedantic && (s = o ? s : "[*+-]");
        let a = this.rules.other.listItemRegex(s), c = false;
        for (; e; ) {
          let h = false, p = "";
          if (!(t = a.exec(e)) || this.rules.block.hr.test(e)) break;
          let x = r();
          e = e.substring(t[0].length);
          let f = t[2].split(`
`, 1)[0], O = t[1].length, k = this.options.pedantic ? te(f, O) : f.replace(this.rules.other.leadingSpaceTab, (L) => te(L, O)), m = e.split(`
`, 1)[0], S = !k.trim(), R = 0;
          if (this.options.pedantic ? (R = 2, p = k.trimStart()) : S ? R = O + 1 : (R = k.search(this.rules.other.nonSpaceChar), R = R > 4 ? 1 : R, p = k.slice(R), R += O), S && this.rules.other.blankLine.test(m) && (e = e.substring(m.length + 1), h = true), !h) {
            let L = this.rules.other.nextBulletRegex(R), K = this.rules.other.hrRegex(R), re = this.rules.other.fencesBeginRegex(R), q = this.options.pedantic ? this.rules.other.pedanticHeadingBeginRegex(R) : this.rules.other.headingBeginRegex(R), X = this.rules.other.htmlBeginRegex(R), se = this.rules.other.blockquoteBeginRegex(R), ce = false;
            for (; e; ) {
              let Pe = e.split(`
`, 1)[0], j;
              if (m = Pe, this.options.pedantic ? (m = m.replace(this.rules.other.listReplaceNesting, "  "), j = m) : j = m.replace(this.rules.other.leadingSpaceTab, (C) => te(C)), re.test(m) || q.test(m) || X.test(m) || se.test(m) || L.test(m) || K.test(m)) break;
              if (j.search(this.rules.other.nonSpaceChar) >= R || !m.trim()) p += `
` + j.slice(R), ce = false;
              else {
                if (S) break;
                let C = k;
                if (!this.options.pedantic && !p.includes(`
`) && !k.includes("	")) {
                  let F;
                  for (; !K.test(C) && (F = this.rules.other.nestedBlockMarker.exec(C)); ) C = C.slice(F[0].length);
                  if (!C.trim()) break;
                }
                if (C.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || re.test(C) || q.test(C) || X.test(C) || K.test(C)) break;
                if (!this.options.pedantic && !ce) {
                  let F = k.replace(this.rules.other.nestedContainerMarkers, "");
                  if (this.rules.block.fences.test(F) || this.rules.block.heading.test(F) || this.rules.block.hr.test(F)) break;
                }
                let We = !this.options.pedantic && /^ {0,3}(?:=+|-+) *$/.test(m) && this.rules.block.lheading.test(`${k}
${m}`) ? `    ${j.replace(/^ {0,3}/, "")}` : m;
                p += `
` + We, ce = true;
              }
              S = !m.trim(), e = e.substring(Pe.length + 1), k = j.slice(R);
            }
          }
          let B = n.slice(x, r());
          i.loose || (c ? i.loose = true : this.rules.other.doubleBlankLine.test(B) && (c = true)), i.items.push({ type: "list_item", raw: B, task: !!this.options.gfm && this.rules.other.listIsTask.test(p), loose: false, text: p, tokens: [] });
        }
        let u = i.items.at(-1);
        if (u) u.raw = u.raw.trimEnd(), u.text = u.text.trimEnd();
        else return;
        i.raw = n.slice(0, r()).trimEnd();
        let g = [];
        for (let h of i.items) if (this.lexer.state.top = false, g.push(this.lexer.inlineQueue.length), h.tokens = this.lexer.blockTokens(h.text, []), !i.loose) {
          let p = h.tokens.filter((f) => f.type === "space"), x = p.length > 0 && p.some((f) => this.rules.other.anyLine.test(f.raw));
          i.loose = x;
        }
        for (let h = 0; h < i.items.length; h++) {
          let p = i.items[h], x = p.tokens[0];
          if (p.task && (x?.type === "text" || x?.type === "paragraph")) {
            p.text = p.text.replace(this.rules.other.listReplaceTask, ""), x.raw = x.raw.replace(this.rules.other.listReplaceTask, ""), x.text = x.text.replace(this.rules.other.listReplaceTask, "");
            let f = this.lexer.inlineQueue;
            for (let k = g[h]; k < f.length; k++) if (f[k].tokens === x.tokens) {
              f[k].src = f[k].src.replace(this.rules.other.listReplaceTask, "");
              break;
            }
            let O = this.rules.other.listTaskCheckbox.exec(p.raw);
            if (O) {
              let k = { type: "checkbox", raw: O[0] + " ", checked: O[0] !== "[ ]" };
              p.checked = k.checked, i.loose ? p.tokens[0] && ["paragraph", "text"].includes(p.tokens[0].type) && "tokens" in p.tokens[0] && p.tokens[0].tokens ? (p.tokens[0].raw = k.raw + p.tokens[0].raw, p.tokens[0].text = k.raw + p.tokens[0].text, p.tokens[0].tokens.unshift(k)) : p.tokens.unshift({ type: "paragraph", raw: k.raw, text: k.raw, tokens: [k] }) : p.tokens.unshift(k);
            }
          } else p.task && (p.task = false);
        }
        if (i.loose) for (let h of i.items) {
          h.loose = true;
          for (let p of h.tokens) p.type === "text" && (p.type = "paragraph");
        }
        return i;
      }
    }
    html(e) {
      let t = this.rules.block.html.exec(e);
      if (t) {
        if (this.lexer.state.lastToken?.type === "paragraph" && !this.rules.other.htmlBeginRegex(4).test(e)) return;
        let n = Te(t[0]);
        return { type: "html", block: true, raw: n, pre: t[1] === "pre" || t[1] === "script" || t[1] === "style", text: n };
      }
    }
    def(e) {
      let t = this.rules.block.def.exec(e);
      if (t) {
        if (!this.rules.other.startAngleBracket.test(t[2]) && Oe(t[2], "()") !== -1) return;
        let n = U(t[1]), r = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", s = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
        return { type: "def", tag: n, raw: A(t[0], `
`), href: r, title: s };
      }
    }
    table(e) {
      let t, n;
      if (this.options.gfm && !this.options.pedantic) {
        let i = this.rules.other.tableHeader.exec(e);
        if (!i || !this.rules.other.tableDelimiter.test(i[2]) || (t = ae(i[1]), n = i[2].replace(this.rules.other.tableAlignChars, "").split("|"), t.length !== n.length)) return;
      }
      let r = this.rules.block.table.exec(e);
      if (!r || !this.rules.other.tableDelimiter.test(r[2])) return;
      t ?? (t = ae(r[1])), n ?? (n = r[2].replace(this.rules.other.tableAlignChars, "").split("|"));
      let s = r[3]?.trim() ? r[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], o = { type: "table", raw: A(r[0], `
`), header: [], align: [], rows: [] };
      if (t.length === n.length) {
        for (let i of n) this.rules.other.tableAlignRight.test(i) ? o.align.push("right") : this.rules.other.tableAlignCenter.test(i) ? o.align.push("center") : this.rules.other.tableAlignLeft.test(i) ? o.align.push("left") : o.align.push(null);
        for (let i = 0; i < t.length; i++) o.header.push({ text: t[i], tokens: this.lexer.inline(t[i]), header: true, align: o.align[i] });
        for (let i of s) o.rows.push(ae(i, o.header.length).map((a, c) => ({ text: a, tokens: this.lexer.inline(a), header: false, align: o.align[c] })));
        return o;
      }
    }
    lheading(e) {
      let t = this.rules.block.lheading.exec(e);
      if (t) {
        let n = t[1].trim();
        return { type: "heading", raw: A(t[0], `
`), depth: t[2].charAt(0) === "=" ? 1 : 2, text: n, tokens: this.lexer.inline(n) };
      }
    }
    paragraph(e) {
      let t = this.rules.block.paragraph.exec(e);
      if (t) {
        let n = t[1].charAt(t[1].length - 1) === `
` ? t[1].slice(0, -1) : t[1];
        return { type: "paragraph", raw: t[0], text: n, tokens: this.lexer.inline(n) };
      }
    }
    text(e) {
      let t = this.rules.block.text.exec(e);
      if (t) {
        let n = t[0], r = t[0], s = this.rules.other.textIndentedContinuation.exec(e.slice(n.length));
        return s && (n += s[0], r += s[0].replace(this.rules.other.codeRemoveIndent, "")), { type: "text", raw: n, text: r, tokens: this.lexer.inline(r) };
      }
    }
    escape(e) {
      if (e.charCodeAt(0) !== 92) return;
      let t = this.rules.inline.escape.exec(e);
      if (t) return { type: "escape", raw: t[0], text: t[1] };
    }
    tag(e) {
      if (e.charCodeAt(0) !== 60) return;
      let t = this.rules.inline.tag.exec(e);
      if (t) return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = true : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = false), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = true : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = false), { type: "html", raw: t[0], inLink: this.lexer.state.inLink, inRawBlock: this.lexer.state.inRawBlock, block: false, text: t[0] };
    }
    link(e) {
      if (this.lexer.state.linkParenPossible === false) return;
      let t = e.charCodeAt(0);
      if (t !== 91 && t !== 33) return;
      let n = this.rules.inline.link.exec(e);
      if (n) {
        let r = n[0].charAt(0) === "!" ? 2 : 1;
        if (!this.options.pedantic && Ne(e, n[1], r, this.rules)) return;
        let s = n[2].trim();
        if (!this.options.pedantic && this.rules.other.startAngleBracket.test(s)) {
          if (!this.rules.other.endAngleBracket.test(s)) return;
          let c = A(s.slice(0, -1), "\\");
          if ((s.length - c.length) % 2 === 0) return;
        } else {
          let c = Oe(n[2], "()");
          if (c === -2) return;
          if (c > -1) {
            let g = (n[0].indexOf("!") === 0 ? 5 : 4) + n[1].length + c;
            n[2] = n[2].substring(0, c), n[0] = n[0].substring(0, g).trim(), n[3] = "";
          }
        }
        let o = A(n[0].slice(0, -1), "\\");
        if ((n[0].length - o.length) % 2 === 0) return;
        let i = n[2], a = "";
        if (this.options.pedantic) {
          let c = this.rules.other.pedanticHrefTitle.exec(i);
          c && (i = c[1], a = c[3]);
        } else a = n[3] ? n[3].slice(1, -1) : "";
        return i = i.trim(), this.rules.other.startAngleBracket.test(i) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(s) ? i = i.slice(1) : i = i.slice(1, -1)), Ge(n, { href: i && i.replace(this.rules.inline.anyPunctuation, "$1"), title: a && a.replace(this.rules.inline.anyPunctuation, "$1") }, n[0], this.lexer, this.rules);
      }
    }
    reflink(e, t) {
      let n = e.charCodeAt(0);
      if (n !== 91 && n !== 33) return;
      let r;
      if ((r = this.rules.inline.reflink.exec(e)) || (r = this.rules.inline.nolink.exec(e))) {
        let s = r[0].charAt(0) === "!" ? 2 : 1;
        if (!this.options.pedantic && Ne(e, r[1], s, this.rules)) return;
        let o = t[U(r[2] || r[1])];
        if (!o) {
          let i = r[0].charAt(0);
          return { type: "text", raw: i, text: i };
        }
        return Ge(r, o, r[0], this.lexer, this.rules);
      }
    }
    emStrong(e, t, n = "") {
      let r = this.rules.inline.emStrongLDelim.exec(e);
      if (!r || !r[1] && !r[2] && !r[3] && !r[4]) return;
      let s = r[0][0], o = n === s, i = t.length - e.length, a = i;
      for (; !this.options.pedantic && a > 0 && t[a - 1] === s; ) a--;
      let c = [...t.slice(Math.max(0, a - 2), a)].at(-1) ?? "", u = c === "*" || c === "_" || !!this.rules.inline.punctuation.exec(c);
      a < i && (n = c);
      let g = a < i ? u : n === "*" || n === "_" || !!this.rules.inline.punctuation.exec(n);
      if (r[4] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
      let h = r[1] || r[3] || "";
      if (!h || !n || g) {
        let p = [...r[0]].length - 1, x, f, O = p, k = 0, m = i - a + p, S = !this.options.pedantic && !!c.trim() && (!!h || s === "*" && !u);
        if (s !== "*" && s !== "_") return;
        let R = s === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd, B = le(this, t, s), L = t.length - e.length + p;
        if (B < L) return;
        t = t.slice(-1 * e.length + p);
        let K = B - L;
        for (R.lastIndex = 0; (r = R.exec(t)) !== null && !(r.index > K); ) {
          if (x = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !x) continue;
          if (f = [...x].length, r[3] || r[4]) {
            O += f;
            continue;
          } else if ((r[5] || r[6] || S) && m % 3 && !((m + f) % 3)) {
            if (o && (r[5] || r[6])) break;
            k += f;
            continue;
          }
          if (O -= f, O > 0) continue;
          f = Math.min(f, f + O + k);
          let re = [...r[0]][0].length, q = e.slice(0, p + r.index + re + f);
          if (Math.min(p, f) % 2) {
            let se = q.slice(1, -1);
            return { type: "em", raw: q, text: se, tokens: this.lexer.inlineTokens(se) };
          }
          let X = q.slice(2, -2);
          return { type: "strong", raw: q, text: X, tokens: this.lexer.inlineTokens(X) };
        }
      }
    }
    codespan(e) {
      if (e.charCodeAt(0) !== 96) return;
      let t = this.rules.inline.code.exec(e);
      if (t) {
        let n = t[2].replace(this.rules.other.newLineCharGlobal, " "), r = this.rules.other.nonSpaceChar.test(n), s = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
        return r && s && (n = n.substring(1, n.length - 1)), { type: "codespan", raw: t[0], text: n };
      }
    }
    br(e) {
      let t = e.charCodeAt(0);
      if (t !== 32 && t !== 92 && t !== 10) return;
      let n = this.rules.inline.br.exec(e);
      if (n) return { type: "br", raw: n[0] };
    }
    del(e, t, n = "") {
      if (e.charCodeAt(0) !== 126) return;
      let r = this.rules.inline.delLDelim.exec(e);
      if (!r) return;
      if (!(r[1] || "") || !n || this.rules.inline.punctuation.exec(n)) {
        let o = [...r[0]].length - 1, i, a, c = o, u = this.rules.inline.delRDelim, g = ue(this, t), h = t.length - e.length + o;
        if (g < h) return;
        t = t.slice(-1 * e.length + o);
        let p = g - h;
        for (u.lastIndex = 0; (r = u.exec(t)) !== null && !(r.index > p); ) {
          if (i = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !i || (a = [...i].length, a !== o)) continue;
          if (r[3] || r[4]) {
            c += a;
            continue;
          }
          if (c -= a, c > 0) continue;
          a = Math.min(a, a + c);
          let x = [...r[0]][0].length, f = e.slice(0, o + r.index + x + a), O = f.slice(o, -o);
          return { type: "del", raw: f, text: O, tokens: this.lexer.inlineTokens(O) };
        }
      }
    }
    autolink(e) {
      if (e.charCodeAt(0) !== 60) return;
      let t = this.rules.inline.autolink.exec(e);
      if (t) {
        let n, r;
        return t[2] === "@" ? (n = t[1], r = "mailto:" + n) : (n = t[1], r = n), { type: "link", raw: t[0], text: n, href: r, autolink: true, tokens: [{ type: "text", raw: n, text: n }] };
      }
    }
    url(e) {
      let t;
      if (t = this.rules.inline.url.exec(e)) {
        let n, r;
        if (t[2] === "@") n = t[0], r = "mailto:" + n;
        else {
          let s;
          do
            s = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
          while (s !== t[0]);
          n = t[0], t[1] === "www." ? r = "http://" + t[0] : r = t[0];
        }
        return { type: "link", raw: t[0], text: n, href: r, autolink: true, tokens: [{ type: "text", raw: n, text: n }] };
      }
    }
    inlineText(e) {
      let t = this.rules.inline.text.exec(e);
      if (t) {
        let n = this.lexer.state.inRawBlock;
        return { type: "text", raw: t[0], text: n ? t[0] : ve(t[0]), escaped: n };
      }
    }
  };
  var _l_instances, t_fn, e_fn, n_fn, r_fn, _a;
  var w = (_a = class {
    constructor(e) {
      __privateAdd(this, _l_instances);
      __publicField(this, "tokens");
      __publicField(this, "options");
      __publicField(this, "state");
      __publicField(this, "inlineQueue");
      __publicField(this, "tokenizer");
      this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e || _, this.options.tokenizer = this.options.tokenizer || new $(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = { inLink: false, inRawBlock: false, linkEmitted: false, linkParenPossible: true, top: true, inBlockquote: false };
      let t = { other: T, block: ee.normal, inline: Q.normal };
      this.options.pedantic ? (t.block = ee.pedantic, t.inline = Q.pedantic) : this.options.gfm && (t.block = ee.gfm, this.options.breaks ? t.inline = Q.breaks : t.inline = Q.gfm), this.tokenizer.rules = t;
    }
    static get rules() {
      return { block: ee, inline: Q };
    }
    static lex(e, t) {
      return new _a(t).lex(e);
    }
    static lexInline(e, t) {
      return new _a(t).inlineTokens(e);
    }
    lex(e) {
      e = e.replace(T.carriageReturn, `
`), this.blockTokens(e, this.tokens);
      for (let t = 0; t < this.inlineQueue.length; t++) {
        let n = this.inlineQueue[t];
        this.state.inRawBlock = false, this.inlineTokens(n.src, n.tokens);
      }
      return this.inlineQueue = [], this.tokens;
    }
    blockTokens(e, t = [], n = false) {
      this.tokenizer.lexer = this;
      let r = this.state.lastToken;
      this.options.pedantic && (e = e.replace(T.tabCharGlobal, "    ").replace(T.spaceLine, ""));
      let s = 1 / 0, o, i = this.options.gfm && !this.options.pedantic && this.tokenizer.paragraph === $.prototype.paragraph;
      for (; e; ) {
        if (e.length < s) s = e.length;
        else {
          this.infiniteLoopError(e.charCodeAt(0));
          break;
        }
        this.state.lastToken = t.at(-1);
        let a;
        if (this.options.extensions?.block?.some((u) => (a = u.call({ lexer: this }, e, t)) ? (e = e.substring(a.raw.length), t.push(a), true) : false)) continue;
        if (a = this.tokenizer.space(e)) {
          e = e.substring(a.raw.length);
          let u = t.at(-1);
          a.raw.length === 1 && u !== void 0 ? u.raw += `
` : t.push(a);
          continue;
        }
        if (a = this.tokenizer.code(e)) {
          e = e.substring(a.raw.length);
          let u = t.at(-1);
          u?.type === "paragraph" || u?.type === "text" ? (u.raw += (u.raw.endsWith(`
`) ? "" : `
`) + a.raw, u.text += `
` + a.text, this.inlineQueue.at(-1).src = u.text) : t.push(a);
          continue;
        }
        if (a = this.tokenizer.fences(e)) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        if (a = this.tokenizer.heading(e)) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        if (a = this.tokenizer.hr(e)) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        if (a = this.tokenizer.blockquote(e)) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        if (a = this.tokenizer.list(e)) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        if (a = this.tokenizer.html(e)) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        if (a = this.tokenizer.def(e)) {
          e = e.substring(a.raw.length);
          let u = t.at(-1);
          u?.type === "paragraph" || u?.type === "text" ? (u.raw += (u.raw.endsWith(`
`) ? "" : `
`) + a.raw, u.text += `
` + a.raw, this.inlineQueue.at(-1).src = u.text) : (this.tokens.links[a.tag] || (this.tokens.links[a.tag] = { href: a.href, title: a.title }), t.push(a));
          continue;
        }
        if (a = this.tokenizer.table(e)) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        if (a = this.tokenizer.lheading(e)) {
          e = e.substring(a.raw.length), t.push(a);
          continue;
        }
        let c = e;
        if (this.options.extensions?.startBlock) {
          let u = 1 / 0, g = e.slice(1), h;
          this.options.extensions.startBlock.forEach((p) => {
            h = p.call({ lexer: this }, g), typeof h == "number" && h >= 0 && (u = Math.min(u, h));
          }), u < 1 / 0 && u >= 0 && (c = e.substring(0, u + 1));
        }
        if (this.state.top && (a = this.tokenizer.paragraph(c))) {
          let u = t.at(-1);
          (n || u === o && i) && u?.type === "paragraph" ? (u.raw += (u.raw.endsWith(`
`) ? "" : `
`) + a.raw, u.text += `
` + a.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = u.text, o = u) : (t.push(a), o = a), n = c.length !== e.length, e = e.substring(a.raw.length);
          continue;
        }
        if (a = this.tokenizer.text(e)) {
          e = e.substring(a.raw.length);
          let u = t.at(-1);
          u?.type === "text" ? (u.raw += (u.raw.endsWith(`
`) ? "" : `
`) + a.raw, u.text += `
` + a.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = u.text) : t.push(a);
          continue;
        }
        if (e) {
          this.infiniteLoopError(e.charCodeAt(0));
          break;
        }
      }
      return this.state.top = true, this.state.lastToken = r, t;
    }
    inline(e, t = []) {
      return this.inlineQueue.push({ src: e, tokens: t }), t;
    }
    linkInText(e) {
      if (!e.includes("[")) return false;
      let t = this.tokenizer.rules.inline.link;
      for (let n of e.matchAll(this.tokenizer.rules.inline.blockSkip)) if (t.test(n[0]) && e.charAt(n.index - 1) !== "!") return true;
      for (let n of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
        let r = n[0], s = r.lastIndexOf("[");
        if (!(r.charAt(0) === "!" || !Object.hasOwn(this.tokens.links, U(r.slice(s + 1, -1)))) && !(s > 1 && this.linkInText(r.slice(1, s - 1)))) return true;
      }
      return false;
    }
    inlineTokens(e, t = []) {
      this.tokenizer.lexer = this;
      let n = this.state.linkParenPossible;
      this.state.linkParenPossible = e.includes(")");
      try {
        return __privateMethod(this, _l_instances, t_fn).call(this, e, t);
      } finally {
        this.state.linkParenPossible = n;
      }
    }
    infiniteLoopError(e) {
      let t = "Infinite loop on byte: " + e;
      if (this.options.silent) console.error(t);
      else throw new Error(t);
    }
  }, _l_instances = new WeakSet(), t_fn = function(e, t) {
    let n = e.includes("*") || e.includes("_") || e.includes("~"), r = n || this.options.hooks?.emStrongMask || this.tokenizer.emStrong !== $.prototype.emStrong || this.tokenizer.del !== $.prototype.del ? __privateMethod(this, _l_instances, r_fn).call(this, e) : e;
    if (!n) return __privateMethod(this, _l_instances, e_fn).call(this, e, r, t);
    Ze(this.tokenizer, r);
    try {
      return __privateMethod(this, _l_instances, e_fn).call(this, e, r, t);
    } finally {
      je(this.tokenizer);
    }
  }, e_fn = function(e, t, n) {
    let r = false, s = "", o = 1 / 0;
    for (; e; ) {
      if (e.length < o) o = e.length;
      else {
        this.infiniteLoopError(e.charCodeAt(0));
        break;
      }
      r || (s = ""), r = false;
      let i;
      if (this.options.extensions?.inline?.some((u) => (i = u.call({ lexer: this }, e, n)) ? (e = e.substring(i.raw.length), n.push(i), true) : false)) continue;
      if (i = this.tokenizer.escape(e)) {
        e = e.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.tag(e)) {
        e = e.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.link(e)) {
        e = e.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.reflink(e, this.tokens.links)) {
        e = e.substring(i.raw.length);
        let u = n.at(-1);
        i.type === "text" && u?.type === "text" ? (u.raw += i.raw, u.text += i.text) : n.push(i);
        continue;
      }
      let a = e[0];
      if (a === "*" || a === "_") {
        let u = t.length - e.length;
        if (le(this.tokenizer, t, a) <= u) {
          let h = 1;
          for (; h < e.length && e.charCodeAt(h) === a.charCodeAt(0); ) h++;
          let p = e.substring(0, h), x = n.at(-1);
          x?.type === "text" && !x.escaped ? (x.raw += p, x.text += p) : n.push({ type: "text", raw: p, text: p, escaped: false }), e = e.substring(h), s = a, r = true;
          continue;
        }
      } else if (a === "~") {
        let u = t.length - e.length;
        if (ue(this.tokenizer, t) <= u) {
          let h = 1;
          for (; h < e.length && e.charCodeAt(h) === 126; ) h++;
          let p = e.substring(0, h), x = n.at(-1);
          x?.type === "text" && !x.escaped ? (x.raw += p, x.text += p) : n.push({ type: "text", raw: p, text: p, escaped: false }), e = e.substring(h), s = a, r = true;
          continue;
        }
      }
      if (i = this.tokenizer.emStrong(e, t, s)) {
        e = e.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.codespan(e)) {
        e = e.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.br(e)) {
        e = e.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.del(e, t, s)) {
        e = e.substring(i.raw.length), n.push(i);
        continue;
      }
      if (i = this.tokenizer.autolink(e)) {
        e = e.substring(i.raw.length), n.push(i);
        continue;
      }
      if (!this.state.inLink && (i = this.tokenizer.url(e))) {
        e = e.substring(i.raw.length), n.push(i);
        continue;
      }
      let c = e;
      if (this.options.extensions?.startInline) {
        let u = 1 / 0, g = e.slice(1), h;
        this.options.extensions.startInline.forEach((p) => {
          h = p.call({ lexer: this }, g), typeof h == "number" && h >= 0 && (u = Math.min(u, h));
        }), u < 1 / 0 && u >= 0 && (c = e.substring(0, u + 1));
      }
      if (i = this.tokenizer.inlineText(c)) {
        e = e.substring(i.raw.length), i.raw.slice(-1) !== "_" && (s = i.raw.slice(-1)), r = true;
        let u = n.at(-1);
        u?.type === "text" ? (u.raw += i.raw, u.text += i.text) : n.push(i);
        continue;
      }
      if (e) {
        this.infiniteLoopError(e.charCodeAt(0));
        break;
      }
    }
    return n;
  }, n_fn = function(e) {
    let { blockSkip: t, tag: n, autolink: r } = this.tokenizer.rules.inline, s = "", o = 0, i;
    for (t.lastIndex = 0; i = t.exec(e); ) {
      let a = i.index + (i[2] ? i[2].length : 0), c = i.index + i[0].length;
      if (e.charAt(a) === "<") {
        let u = e.slice(a), g = n.exec(u) || r.exec(u);
        if (!g) {
          t.lastIndex = a + 1;
          continue;
        }
        c = a + g[0].length, t.lastIndex = c;
      }
      s += e.slice(o, a) + "[" + "a".repeat(c - a - 2) + "]", o = c;
    }
    return s + e.slice(o);
  }, r_fn = function(e) {
    let t = e;
    if (this.tokens.links && e.includes("[")) {
      let n = this.tokenizer.rules.inline.reflinkSearch, r = (s) => {
        let o = s.lastIndexOf("[");
        if (!Object.hasOwn(this.tokens.links, U(s.slice(o + 1, -1)))) return s;
        if (o > 1 && s.charAt(0) !== "!") {
          let i = s.slice(1, o - 1);
          if (this.linkInText(i)) return "[" + i.replace(n, r) + "][" + "a".repeat(s.length - o - 2) + "]";
        }
        return "[" + "a".repeat(s.length - 2) + "]";
      };
      t = t.replace(n, r);
    }
    return t = t.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode, (n, r, s) => s ? "+".repeat(n.length) : r ? r + n.slice(r.length, -r.length).replace(/`/g, "+") + r : n), t = __privateMethod(this, _l_instances, n_fn).call(this, t), t = this.options.hooks?.emStrongMask?.call({ lexer: this }, t) ?? t, t;
  }, _a);
  function Qe(l2) {
    return l2.map((e) => e.type === "codespan" || e.type === "escape" ? { ...e, text: y(e.text, true) } : "tokens" in e && e.tokens ? { ...e, tokens: Qe(e.tokens) } : e);
  }
  var E = class {
    constructor(e) {
      __publicField(this, "options");
      __publicField(this, "parser");
      this.options = e || _;
    }
    space(e) {
      return "";
    }
    code({ text: e, lang: t, escaped: n }) {
      let r = (t || "").match(T.notSpaceStart)?.[0], s = e ? e.replace(T.endingNewline, "") + `
` : "";
      return r ? '<pre><code class="language-' + y(r) + '">' + (n ? s : y(s, true)) + `</code></pre>
` : "<pre><code>" + (n ? s : y(s, true)) + `</code></pre>
`;
    }
    blockquote({ tokens: e }) {
      return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
    }
    html({ text: e }) {
      return e;
    }
    def(e) {
      return "";
    }
    heading({ tokens: e, depth: t }) {
      return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
    }
    hr(e) {
      return `<hr>
`;
    }
    list(e) {
      let t = e.ordered, n = e.start, r = "";
      for (let i = 0; i < e.items.length; i++) {
        let a = e.items[i];
        r += this.listitem(a);
      }
      let s = t ? "ol" : "ul", o = t && n !== 1 ? ' start="' + n + '"' : "";
      return "<" + s + o + `>
` + r + "</" + s + `>
`;
    }
    listitem(e) {
      return `<li>${this.parser.parse(e.tokens)}</li>
`;
    }
    checkbox({ checked: e }) {
      return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox"> ';
    }
    paragraph({ tokens: e }) {
      return `<p>${this.parser.parseInline(e)}</p>
`;
    }
    table(e) {
      let t = "", n = "";
      for (let s = 0; s < e.header.length; s++) n += this.tablecell(e.header[s]);
      t += this.tablerow({ text: n });
      let r = "";
      for (let s = 0; s < e.rows.length; s++) {
        let o = e.rows[s];
        n = "";
        for (let i = 0; i < o.length; i++) n += this.tablecell(o[i]);
        r += this.tablerow({ text: n });
      }
      return r && (r = `<tbody>${r}</tbody>`), `<table>
<thead>
` + t + `</thead>
` + r + `</table>
`;
    }
    tablerow({ text: e }) {
      return `<tr>
${e}</tr>
`;
    }
    tablecell(e) {
      let t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
      return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
    }
    strong({ tokens: e }) {
      return `<strong>${this.parser.parseInline(e)}</strong>`;
    }
    em({ tokens: e }) {
      return `<em>${this.parser.parseInline(e)}</em>`;
    }
    codespan({ text: e }) {
      return `<code>${y(e, true)}</code>`;
    }
    br(e) {
      return "<br>";
    }
    del({ tokens: e }) {
      return `<del>${this.parser.parseInline(e)}</del>`;
    }
    link({ href: e, title: t, text: n, tokens: r, autolink: s }) {
      let o = s ? y(n, true) : this.parser.parseInline(r), i = Re(e);
      if (i === null) return o;
      e = y(i, s);
      let a = '<a href="' + e + '"';
      return t && (a += ' title="' + y(t) + '"'), a += ">" + o + "</a>", a;
    }
    image({ href: e, title: t, text: n, tokens: r }) {
      r && (n = this.parser.parseInline(Qe(r), this.parser.textRenderer));
      let s = Re(e);
      if (s === null) return y(n);
      e = s;
      let o = `<img src="${y(e)}" alt="${y(n)}"`;
      return t && (o += ` title="${y(t)}"`), o += ">", o;
    }
    text(e) {
      return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : y(e.text);
    }
  };
  var M = class {
    constructor() {
      __publicField(this, "parser");
    }
    strong({ text: e, tokens: t }) {
      return t ? this.parser.parseInline(t, this) : e;
    }
    em({ text: e, tokens: t }) {
      return t ? this.parser.parseInline(t, this) : e;
    }
    codespan({ text: e }) {
      return e;
    }
    del({ text: e, tokens: t }) {
      return t ? this.parser.parseInline(t, this) : e;
    }
    html({ text: e }) {
      return e;
    }
    text({ text: e }) {
      return e;
    }
    link({ text: e, tokens: t }) {
      return t ? this.parser.parseInline(t, this) : e;
    }
    image({ text: e, tokens: t }) {
      return t ? this.parser.parseInline(t, this) : e;
    }
    br() {
      return `
`;
    }
    checkbox({ raw: e }) {
      return e;
    }
  };
  var P = class l {
    constructor(e) {
      __publicField(this, "options");
      __publicField(this, "renderer");
      __publicField(this, "textRenderer");
      this.options = e || _, this.options.renderer = this.options.renderer || new E(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new M(), this.textRenderer.parser = this;
    }
    static parse(e, t) {
      return new l(t).parse(e);
    }
    static parseInline(e, t) {
      return new l(t).parseInline(e);
    }
    parse(e) {
      this.renderer.parser = this;
      let t = "";
      for (let n = 0; n < e.length; n++) {
        let r = e[n], s = this.options.extensions?.renderers;
        if (s && Object.hasOwn(s, r.type) && s[r.type]) {
          let i = r, a = s[i.type].call({ parser: this }, i);
          if (a !== false || !["space", "hr", "heading", "code", "table", "blockquote", "list", "checkbox", "html", "def", "paragraph", "text"].includes(i.type)) {
            t += a === false ? "" : a ?? "";
            continue;
          }
        }
        let o = r;
        switch (o.type) {
          case "space": {
            t += this.renderer.space(o);
            break;
          }
          case "hr": {
            t += this.renderer.hr(o);
            break;
          }
          case "heading": {
            t += this.renderer.heading(o);
            break;
          }
          case "code": {
            t += this.renderer.code(o);
            break;
          }
          case "table": {
            t += this.renderer.table(o);
            break;
          }
          case "blockquote": {
            t += this.renderer.blockquote(o);
            break;
          }
          case "list": {
            t += this.renderer.list(o);
            break;
          }
          case "checkbox": {
            t += this.renderer.checkbox(o);
            break;
          }
          case "html": {
            t += this.renderer.html(o);
            break;
          }
          case "def": {
            t += this.renderer.def(o);
            break;
          }
          case "paragraph": {
            t += this.renderer.paragraph(o);
            break;
          }
          case "text": {
            t += this.renderer.text(o);
            break;
          }
          default: {
            let i = 'Token with "' + o.type + '" type was not found.';
            if (this.options.silent) return console.error(i), "";
            throw new Error(i);
          }
        }
      }
      return t;
    }
    parseInline(e, t = this.renderer) {
      this.renderer.parser = this;
      let n = "";
      for (let r = 0; r < e.length; r++) {
        let s = e[r], o = this.options.extensions?.renderers;
        if (o && Object.hasOwn(o, s.type) && o[s.type]) {
          let a = o[s.type].call({ parser: this }, s);
          if (a !== false || !["escape", "html", "link", "image", "checkbox", "strong", "em", "codespan", "br", "del", "text"].includes(s.type)) {
            n += a === false ? "" : a ?? "";
            continue;
          }
        }
        let i = s;
        switch (i.type) {
          case "escape": {
            n += t.text(i);
            break;
          }
          case "html": {
            n += t.html(i);
            break;
          }
          case "link": {
            n += t.link(i);
            break;
          }
          case "image": {
            n += t.image(i);
            break;
          }
          case "checkbox": {
            n += t.checkbox(i);
            break;
          }
          case "strong": {
            n += t.strong(i);
            break;
          }
          case "em": {
            n += t.em(i);
            break;
          }
          case "codespan": {
            n += t.codespan(i);
            break;
          }
          case "br": {
            n += t.br(i);
            break;
          }
          case "del": {
            n += t.del(i);
            break;
          }
          case "text": {
            n += t.text(i);
            break;
          }
          default: {
            let a = 'Token with "' + i.type + '" type was not found.';
            if (this.options.silent) return console.error(a), "";
            throw new Error(a);
          }
        }
      }
      return n;
    }
  };
  var _a2;
  var z = (_a2 = class {
    constructor(e) {
      __publicField(this, "options");
      __publicField(this, "block");
      this.options = e || _;
    }
    preprocess(e) {
      return e;
    }
    postprocess(e) {
      return e;
    }
    processAllTokens(e) {
      return e;
    }
    emStrongMask(e) {
      return e;
    }
    provideLexer(e = this.block) {
      return e ? w.lex : w.lexInline;
    }
    provideParser(e = this.block) {
      return e ? P.parse : P.parseInline;
    }
  }, __publicField(_a2, "passThroughHooks", /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"])), __publicField(_a2, "passThroughHooksRespectAsync", /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens"])), _a2);
  function D(l2, e) {
    if (Array.isArray(e)) for (let t = 0; t < e.length; t++) l2.push(e[t]);
    else l2.push(e);
  }
  var ne = class {
    constructor(...e) {
      __publicField(this, "defaults", G());
      __publicField(this, "options", this.setOptions);
      __publicField(this, "parse", this.parseMarkdown(true));
      __publicField(this, "parseInline", this.parseMarkdown(false));
      __publicField(this, "Parser", P);
      __publicField(this, "Renderer", E);
      __publicField(this, "TextRenderer", M);
      __publicField(this, "Lexer", w);
      __publicField(this, "Tokenizer", $);
      __publicField(this, "Hooks", z);
      this.use(...e);
    }
    walkTokens(e, t) {
      let n = [];
      for (let r of e) switch (D(n, t.call(this, r)), r.type) {
        case "table": {
          let s = r;
          for (let o of s.header) D(n, this.walkTokens(o.tokens, t));
          for (let o of s.rows) for (let i of o) D(n, this.walkTokens(i.tokens, t));
          break;
        }
        case "list": {
          let s = r;
          D(n, this.walkTokens(s.items, t));
          break;
        }
        default: {
          let s = r;
          this.defaults.extensions?.childTokens?.[s.type] ? this.defaults.extensions.childTokens[s.type].forEach((o) => {
            if (s[o]) {
              let i = s[o].flat(1 / 0);
              D(n, this.walkTokens(i, t));
            }
          }) : s.tokens && D(n, this.walkTokens(s.tokens, t));
        }
      }
      return n;
    }
    use(...e) {
      let t = this.defaults.extensions || { renderers: /* @__PURE__ */ Object.create(null), childTokens: /* @__PURE__ */ Object.create(null) };
      return e.forEach((n) => {
        let r = { ...n };
        if (r.async = this.defaults.async || r.async || false, n.extensions && (n.extensions.forEach((s) => {
          if (!s.name) throw new Error("extension name required");
          if ("renderer" in s) {
            let o = t.renderers[s.name];
            o ? t.renderers[s.name] = function(...i) {
              let a = s.renderer.apply(this, i);
              return a === false && (a = o.apply(this, i)), a;
            } : t.renderers[s.name] = s.renderer;
          }
          if ("tokenizer" in s) {
            if (!s.level || s.level !== "block" && s.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
            let o = t[s.level];
            o ? o.unshift(s.tokenizer) : t[s.level] = [s.tokenizer], s.start && (s.level === "block" ? t.startBlock ? t.startBlock.push(s.start) : t.startBlock = [s.start] : s.level === "inline" && (t.startInline ? t.startInline.push(s.start) : t.startInline = [s.start]));
          }
          "childTokens" in s && s.childTokens && (t.childTokens[s.name] = s.childTokens);
        }), r.extensions = t), n.renderer) {
          let s = this.defaults.renderer || new E(this.defaults);
          for (let o in n.renderer) {
            if (!(o in s)) throw new Error(`renderer '${o}' does not exist`);
            if (["options", "parser"].includes(o)) continue;
            let i = o, a = n.renderer[i], c = s[i];
            s[i] = (...u) => {
              let g = a.apply(s, u);
              return g === false && (g = c.apply(s, u)), g === false ? "" : g ?? "";
            };
          }
          r.renderer = s;
        }
        if (n.tokenizer) {
          let s = this.defaults.tokenizer || new $(this.defaults);
          for (let o in n.tokenizer) {
            if (!(o in s)) throw new Error(`tokenizer '${o}' does not exist`);
            if (["options", "rules", "lexer"].includes(o)) continue;
            let i = o, a = n.tokenizer[i], c = s[i];
            s[i] = (...u) => {
              let g = a.apply(s, u);
              return g === false && (g = c.apply(s, u)), g;
            };
          }
          r.tokenizer = s;
        }
        if (n.hooks) {
          let s = this.defaults.hooks || new z();
          for (let o in n.hooks) {
            if (!(o in s)) throw new Error(`hook '${o}' does not exist`);
            if (["options", "block"].includes(o)) continue;
            let i = o, a = n.hooks[i], c = s[i];
            z.passThroughHooks.has(o) ? s[i] = (u) => {
              if (s.options.async && z.passThroughHooksRespectAsync.has(o)) return (async () => {
                let h = await a.call(s, u);
                return c.call(s, h);
              })();
              let g = a.call(s, u);
              return c.call(s, g);
            } : s[i] = (...u) => {
              if (s.options.async) return (async () => {
                let h = await a.apply(s, u);
                return h === false && (h = await c.apply(s, u)), h;
              })();
              let g = a.apply(s, u);
              return g === false && (g = c.apply(s, u)), g;
            };
          }
          r.hooks = s;
        }
        if (n.walkTokens) {
          let s = this.defaults.walkTokens, o = n.walkTokens;
          r.walkTokens = function(i) {
            let a = [];
            return D(a, o.call(this, i)), s && D(a, s.call(this, i)), a;
          };
        }
        this.defaults = { ...this.defaults, ...r };
      }), this;
    }
    setOptions(e) {
      return this.defaults = { ...this.defaults, ...e }, this;
    }
    lexer(e, t) {
      return w.lex(e, t ?? this.defaults);
    }
    parser(e, t) {
      return P.parse(e, t ?? this.defaults);
    }
    parseMarkdown(e) {
      return (n, r) => {
        let s = { ...r }, o = { ...this.defaults, ...s }, i = this.onError(!!o.silent, !!o.async);
        if (this.defaults.async === true && s.async === false) return i(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
        if (typeof n > "u" || n === null) return i(new Error("marked(): input parameter is undefined or null"));
        if (typeof n != "string") return i(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
        if (o.hooks && (o.hooks.options = o, o.hooks.block = e), o.async) return (async () => {
          let a = o.hooks ? await o.hooks.preprocess(n) : n, u = await (o.hooks ? await o.hooks.provideLexer(e) : e ? w.lex : w.lexInline)(a, o), g = o.hooks ? await o.hooks.processAllTokens(u) : u;
          o.walkTokens && await Promise.all(this.walkTokens(g, o.walkTokens));
          let p = await (o.hooks ? await o.hooks.provideParser(e) : e ? P.parse : P.parseInline)(g, o);
          return o.hooks ? await o.hooks.postprocess(p) : p;
        })().catch(i);
        try {
          o.hooks && (n = o.hooks.preprocess(n));
          let c = (o.hooks ? o.hooks.provideLexer(e) : e ? w.lex : w.lexInline)(n, o);
          o.hooks && (c = o.hooks.processAllTokens(c)), o.walkTokens && this.walkTokens(c, o.walkTokens);
          let g = (o.hooks ? o.hooks.provideParser(e) : e ? P.parse : P.parseInline)(c, o);
          return o.hooks && (g = o.hooks.postprocess(g)), g;
        } catch (a) {
          return i(a);
        }
      };
    }
    onError(e, t) {
      return (n) => {
        if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
          let r = "<p>An error occurred:</p><pre>" + y(n.message + "", true) + "</pre>";
          return t ? Promise.resolve(r) : r;
        }
        if (t) return Promise.reject(n);
        throw n;
      };
    }
  };
  var Z = new ne();
  function b(l2, e) {
    return Z.parse(l2, e);
  }
  b.options = b.setOptions = function(l2) {
    return Z.setOptions(l2), b.defaults = Z.defaults, pe(b.defaults), b;
  };
  b.getDefaults = G;
  b.defaults = _;
  function Yt(...l2) {
    return Z.use(...l2), b.defaults = Z.defaults, pe(b.defaults), b;
  }
  b.use = Yt;
  b.walkTokens = function(l2, e) {
    return Z.walkTokens(l2, e);
  };
  b.parseInline = Z.parseInline;
  b.Parser = P;
  b.parser = P.parse;
  b.Renderer = E;
  b.TextRenderer = M;
  b.Lexer = w;
  b.lexer = w.lex;
  b.Tokenizer = $;
  b.Hooks = z;
  b.parse = b;
  var Gn = b.options;
  var Nn = b.setOptions;
  var Qn = b.walkTokens;
  var Wn = b.parseInline;
  var Kn = P.parse;
  var Xn = w.lex;

  // public/markdown.js
  function renderMarkdown(React, text) {
    const h = React.createElement;
    function render(tokens) {
      return (tokens || []).map((token, i) => {
        const props = { key: i }, children = () => render(token.tokens);
        switch (token.type) {
          case "space":
            return null;
          case "heading":
            return h(`h${Math.min(6, token.depth + 2)}`, props, children());
          case "paragraph":
            return h("p", props, children());
          case "strong":
            return h("strong", props, children());
          case "em":
            return h("em", props, children());
          case "del":
            return h("del", props, children());
          case "blockquote":
            return h("blockquote", props, children());
          case "list":
            return h(token.ordered ? "ol" : "ul", { ...props, ...token.ordered ? { start: token.start } : {} }, token.items.map((item, j) => h("li", { key: j }, render(item.tokens))));
          case "codespan":
            return h("code", props, token.text);
          case "code": {
            const language = (token.lang || "").trim().split(/\s+/)[0];
            return h("pre", props, h("code", language ? { className: `language-${language.replace(/[^a-zA-Z0-9_+-]/g, "")}` } : {}, token.text));
          }
          case "hr":
            return h("hr", props);
          case "table":
            return h("div", { ...props, className: "qh-ai-table-scroll", tabIndex: 0, role: "region", "aria-label": "\u8868\u683C\uFF0C\u53EF\u6A2A\u5411\u6EDA\u52A8" }, h("table", null, h("thead", null, h("tr", null, ...token.header.map((cell, j) => h("th", { key: j, scope: "col", style: token.align[j] ? { textAlign: token.align[j] } : void 0 }, render(cell.tokens))))), h("tbody", null, ...token.rows.map((row, j) => h("tr", { key: j }, ...row.map((cell, k) => h("td", { key: k, style: token.align[k] ? { textAlign: token.align[k] } : void 0 }, render(cell.tokens))))))));
          case "br":
            return h("br", props);
          case "link": {
            let safe = false;
            try {
              safe = ["http:", "https:", "mailto:"].includes(new URL(token.href).protocol);
            } catch {
            }
            return safe ? h("a", { ...props, href: token.href, target: "_blank", rel: "noopener noreferrer" }, children()) : h("span", props, children());
          }
          case "text":
            return token.tokens ? h(React.Fragment, props, children()) : token.text;
          case "html":
            return token.raw;
          case "image":
            return token.text;
          default:
            return token.text || token.raw || null;
        }
      });
    }
    return render(b.lexer(text, { gfm: true, breaks: true }));
  }
  return __toCommonJS(markdown_exports);
})();

const {renderMarkdown}=QhMarkdown;
// Text follows 成无己《注解伤寒论》卷二; numbering is the familiar modern sequence.
const source = {title:'成无己《伤寒论注释》（四库全书本）卷二', url:'https://zh.wikisource.org/wiki/傷寒論注釋_(四庫全書本)/卷02'};
const chapter='辨太阳病脉证并治法上';
const passages = [
 {id:'ty-001',number:1,keywords:['脉浮','头项强痛','恶寒'],text:'太阳之为病，脉浮，头项强痛而恶寒。'},
 {id:'ty-002',number:2,keywords:['发热','汗出','恶风','脉缓','中风'],text:'太阳病，发热，汗出，恶风，脉缓者，名为中风。'},
 {id:'ty-003',number:3,keywords:['发热','恶寒','体痛','呕逆','脉阴阳俱紧','伤寒'],text:'太阳病，或已发热，或未发热，必恶寒，体痛，呕逆，脉阴阳俱紧者，名曰伤寒。'},
 {id:'ty-004',number:4,keywords:['脉若静','不传','欲吐','燥烦','脉数急','传'],text:'伤寒一日，太阳受之，脉若静者，为不传。颇欲吐，若燥烦，脉数急者，为传也。'},
 {id:'ty-005',number:5,keywords:['阳明','少阳','不传'],text:'伤寒二三日，阳明少阳证不见者，为不传也。'},
 {id:'ty-006',number:6,keywords:['发热而渴','不恶寒','温病','风温','自汗出'],text:'太阳病，发热而渴，不恶寒者，为温病。若发汗已，身灼热者，名曰风温。风温为病，脉阴阳俱浮，自汗出，身重，多眠睡，鼻息必鼾，语言难出。若被下者，小便不利，直视失溲；若被火者，微发黄色，剧则如惊痫，时瘛疭，若火熏之。一逆尚引日，再逆促命期。'},
 {id:'ty-007',number:7,keywords:['发热恶寒','发于阳','发于阴','七日愈','六日愈'],text:'病有发热恶寒者，发于阳也；无热恶寒者，发于阴也。发于阳者，七日愈；发于阴者，六日愈。以阳数七，阴数六故也。'},
 {id:'ty-008',number:8,keywords:['七日以上','行其经尽','再经','针足阳明'],text:'太阳病，头痛至七日以上自愈者，以行其经尽故也。若欲作再经者，针足阳明，使经不传则愈。'},
 {id:'ty-009',number:9,keywords:['欲解时','巳至未'],text:'太阳病欲解时，从巳至未上。'},
 {id:'ty-010',number:10,keywords:['表解','十二日愈'],text:'风家，表解而不了了者，十二日愈。'},
 {id:'ty-011',number:11,keywords:['身大热','寒在骨髓','身大寒','热在骨髓'],text:'病人身大热，反欲得近衣者，热在皮肤，寒在骨髓也；身大寒，反不欲近衣者，寒在皮肤，热在骨髓也。'},
 {id:'ty-012',number:12,keywords:['阳浮','阴弱','汗自出','恶寒','恶风','桂枝汤'],text:'太阳中风，阳浮而阴弱。阳浮者，热自发；阴弱者，汗自出。啬啬恶寒，淅淅恶风，翕翕发热，鼻鸣干呕者，桂枝汤主之。'},
 {id:'ty-013',number:13,keywords:['头痛','发热','汗出','恶风','桂枝汤'],text:'太阳病，头痛，发热，汗出，恶风者，桂枝汤主之。'},
 {id:'ty-014',number:14,keywords:['项背强几几','汗出恶风','桂枝加葛根汤'],text:'太阳病，项背强几几，反汗出恶风者，桂枝加葛根汤主之。'},
 {id:'ty-015',number:15,keywords:['下之后','气上冲','桂枝汤','不上冲'],text:'太阳病，下之后，其气上冲者，可与桂枝汤，方用前法。若不上冲者，不可与之。'},
 {id:'ty-016',number:16,keywords:['太阳病三日','坏病','桂枝不中与','随证治之','脉浮紧','汗不出'],text:'太阳病三日，已发汗，若吐，若下，若温针，仍不解者，此为坏病，桂枝不中与也。观其脉证，知犯何逆，随证治之。桂枝本为解肌，若其人脉浮紧，发热汗不出者，不可与也。常须识此，勿令误也。'},
 {id:'ty-017',number:17,keywords:['酒客病','桂枝汤','得汤则呕'],text:'若酒客病，不可与桂枝汤，得汤则呕，以酒客不喜甘故也。'},
 {id:'ty-018',number:18,keywords:['喘家','桂枝汤','厚朴','杏子仁'],text:'喘家，作桂枝汤，加厚朴、杏子仁。'},
 {id:'ty-019',number:19,keywords:['桂枝汤吐','吐脓血'],text:'凡服桂枝汤吐者，其后必吐脓血也。'},
 {id:'ty-020',number:20,keywords:['发汗','漏不止','恶风','小便难','桂枝加附子汤'],text:'太阳病，发汗，遂漏不止，其人恶风，小便难，四支微急，难以屈伸者，桂枝加附子汤主之。'},
 {id:'ty-021',number:21,keywords:['下之后','脉促胸满','桂枝去芍药汤'],text:'太阳病，下之后，脉促胸满者，桂枝去芍药汤主之。'},
 {id:'ty-022',number:22,keywords:['微恶寒','去芍药方中','附子汤'],text:'若微恶寒者，去芍药方中加附子汤主之。'},
 {id:'ty-023',number:23,keywords:['八九日','热多寒少','脉微缓','阴阳俱虚','桂枝麻黄各半汤'],text:'太阳病，得之八九日，如疟状，发热恶寒，热多寒少，其人不呕，清便欲自可，一日二三度发。脉微缓者，为欲愈也；脉微而恶寒者，此阴阳俱虚，不可更发汗、更下、更吐也。面色反有热色者，未欲解也，以其不能得小汗出，身必痒，宜桂枝麻黄各半汤。'},
 {id:'ty-024',number:24,keywords:['初服桂枝汤','反烦不解','风池','风府'],text:'太阳病，初服桂枝汤，反烦不解者，先刺风池、风府，却与桂枝汤则愈。'},
 {id:'ty-025',number:25,keywords:['大汗出','脉洪大','如疟','日再发','桂枝二麻黄一汤'],text:'服桂枝汤，大汗出，脉洪大者，与桂枝汤，如前法。若形如疟，日再发者，汗出必解，宜桂枝二麻黄一汤。'},
 {id:'ty-026',number:26,keywords:['大汗出后','大烦渴不解','脉洪大','白虎加人参汤'],text:'服桂枝汤，大汗出后，大烦渴不解，脉洪大者，白虎加人参汤主之。'},
 {id:'ty-027',number:27,keywords:['热多寒少','脉微弱','此无阳','桂枝二越婢一汤'],text:'太阳病，发热恶寒，热多寒少，脉微弱者，此无阳也，不可发汗，宜桂枝二越婢一汤。'},
 {id:'ty-028',number:28,keywords:['头项强痛','无汗','心下满微痛','小便不利','桂枝去桂加茯苓白术汤'],text:'服桂枝汤，或下之，仍头项强痛，翕翕发热，无汗，心下满微痛，小便不利者，桂枝去桂加茯苓白术汤主之。'},
 {id:'ty-029',number:29,keywords:['脉浮','自汗出','脚挛急','甘草干姜汤','芍药甘草汤','调胃承气汤','四逆汤'],text:'伤寒脉浮，自汗出，小便数，心烦，微恶寒，脚挛急，反与桂枝汤，欲攻其表，此误也。得之便厥，咽中干，烦燥吐逆者，作甘草干姜汤与之，以复其阳。若厥愈足温者，更作芍药甘草汤与之，其脚即伸。若胃气不和谵语者，少与调胃承气汤。若重发汗，复加烧针者，四逆汤主之。'},
 {id:'ty-030',number:30,keywords:['证象阳旦','至夜半','寸口脉浮而大','甘草干姜汤','芍药甘草汤','以承气汤微溏'],text:'问曰：证象阳旦，按法治之而增剧，厥逆，咽中干，两胫拘急而谵语。师曰：至夜半，手足当温，两脚当伸。后如师言。何以知此？答曰：寸口脉浮而大，浮则为风，大则为虚。风则生微热，虚则两胫挛，病证象桂枝，因加附子参其间，增桂令汗出，附子温经，亡阳故也。厥逆，咽中干，烦燥，阳明内结，谵语烦乱，更饮甘草干姜汤，夜半阳气还，两足当热，胫尚微拘急。重与芍药甘草汤，尔乃胫伸。以承气汤微溏，则止其谵语，故知病可愈。'}
].map(p=>({...p,bookId:'shanghanlun',chapterId:'taiyang-shang',verseNumber:String(p.number),source:source.url,edition:source.title}));

function normalize(s) { return Array.from(s.normalize('NFKC').replace(/[\p{P}\p{Z}\s]/gu,'')); }
function compare(expected, actual) {
 const a=normalize(expected), b=normalize(actual);
 if(a.length>1000 || b.length>1000) throw new RangeError('内容过长，请分段练习（最多 1000 字）');
 const d=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
 for(let i=0;i<=a.length;i++) d[i][0]=i; for(let j=0;j<=b.length;j++) d[0][j]=j;
 for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++) d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
 let i=a.length,j=b.length,out=[]; while(i||j){if(i&&j&&d[i][j]===d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){out.push({type:a[i-1]===b[j-1]?'正确':'错字',expected:a[--i],actual:b[--j]});}else if(i&&d[i][j]===d[i-1][j]+1){out.push({type:'漏字',expected:a[--i]});}else{out.push({type:'多字',actual:b[--j]});}} return {items:out.reverse(),distance:d[a.length][b.length],total:a.length};
}

const isText = c => /[\p{L}\p{N}]/u.test(c);
function hint(text, mode, keywords=[]) {
 if(mode==='reading')return text;
 if(mode==='first'){let start=true,hiding=false,out='';for(const c of text){if(isText(c)){if(start&&/\p{Script=Han}/u.test(c)){out+=c;start=false;hiding=false}else if(!hiding){out+='…';hiding=true}}else{out+=c;hiding=false;if(/[,，。；;：:！？!?、（()）【】「」『』《》“”‘’]/u.test(c))start=true}}return out;}
 const chars=Array.from(text),hidden=Array(chars.length).fill(false);
 if(mode==='keyword'&&keywords.length){
  for(const word of keywords){const target=Array.from(word);if(!target.length)continue;for(let i=0;i<=chars.length-target.length;i++)if(target.every((c,j)=>chars[i+j]===c))for(let j=0;j<target.length;j++)hidden[i+j]=true}
 }else{
  let start=true,position=0;
  chars.forEach((c,i)=>{if(!isText(c)){if(/[,，。；;！？!?]/u.test(c))start=true;return}hidden[i]=!(mode==='first'?start:mode==='keyword'?position%3!==2:false);start=false;position++});
 }
 let out='',hiding=false;
 chars.forEach((c,i)=>{if(hidden[i]){if(!hiding)out+='____';hiding=true}else{out+=c;hiding=false}});
 return out;
}

const defaultGoals={newCount:2,reviewCount:3};
function localDay(now=new Date()) {return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`}
function addDays(day,days){const d=new Date(`${day}T12:00:00Z`);d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10)}
function reviewDue(review){
 const due=review.due;
 if(typeof due==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(due)){const time=Date.parse(`${due}T12:00:00Z`);if(!Number.isNaN(time)&&new Date(time).toISOString().slice(0,10)===due)return due}
 return addDays(review.day,review.rating==='remembered'?3:1);
}
function validPlan(plan,passages){
 if(!plan || !Number.isInteger(plan.newCount)||plan.newCount<0||plan.newCount>20||!Number.isInteger(plan.reviewCount)||plan.reviewCount<0||plan.reviewCount>20||!Array.isArray(plan.reviews)||plan.reviews.length>10000)return false;
 const ids=new Set(passages.map(p=>p.id));const keys=new Set();
 return plan.reviews.every(r=>{const valid=r&&ids.has(r.passageId)&&/^\d{4}-\d{2}-\d{2}$/.test(r.day)&&!Number.isNaN(Date.parse(`${r.day}T12:00:00Z`))&&new Date(`${r.day}T12:00:00Z`).toISOString().slice(0,10)===r.day&&['remembered','uncertain','forgot'].includes(r.rating)&&typeof r.updatedAt==='string'&&!Number.isNaN(Date.parse(r.updatedAt))&&!keys.has(`${r.day}/${r.passageId}`);if(valid)keys.add(`${r.day}/${r.passageId}`);return valid});
}
function planForDay(passages,plan,day){
 const entries=plan.reviews.filter(r=>r.day<=day);const today=entries.filter(r=>r.day===day);const before=entries.filter(r=>r.day<day);const previous=new Map();for(const r of before)if(!previous.has(r.passageId)||previous.get(r.passageId).day<r.day)previous.set(r.passageId,r);
 const firstToday=today.filter(r=>!previous.has(r.passageId)).map(r=>r.passageId);const reviewToday=today.filter(r=>previous.has(r.passageId)).map(r=>r.passageId);const used=new Set(entries.map(r=>r.passageId));
 const fresh=passages.filter(p=>!used.has(p.id)).map(p=>p.id).slice(0,Math.max(0,plan.newCount-firstToday.length));
 const due=passages.filter(p=>{const r=previous.get(p.id);return r&&!reviewToday.includes(p.id)&&reviewDue(r)<=day}).sort((a,b)=>reviewDue(previous.get(a.id)).localeCompare(reviewDue(previous.get(b.id)))||a.number-b.number).map(p=>p.id).slice(0,Math.max(0,plan.reviewCount-reviewToday.length));
 return {newIds:[...firstToday,...fresh],reviewIds:[...reviewToday,...due],done:new Set(today.map(r=>r.passageId))};
}
function mergeReviews(existing,incoming){const map=new Map(existing.map(r=>[`${r.day}/${r.passageId}`,r]));for(const r of incoming){const key=`${r.day}/${r.passageId}`,old=map.get(key);if(!old||Date.parse(r.updatedAt)>Date.parse(old.updatedAt))map.set(key,r)}return [...map.values()]}


// A review day counts once even when a passage is retried several times.
function scheduleReview(history,passageId,rating,day){
 if(!['forgot','uncertain','remembered'].includes(rating))throw Error('无效的自评');
 let streak=0;
 if(rating==='remembered'&&!history.some(entry=>entry.passageId===passageId&&entry.day===day&&entry.rating==='forgot')){
  const byDay=new Map(),resetDays=new Set();
  for(const entry of history){
   if(entry.passageId!==passageId||entry.day>=day)continue;
   if(entry.rating==='forgot')resetDays.add(entry.day);
   const previous=byDay.get(entry.day);
   if(!previous||entry.updatedAt>previous.updatedAt)byDay.set(entry.day,entry);
  }
  for(const entry of [...byDay.values()].sort((a,b)=>b.day.localeCompare(a.day))){
   if(entry.rating!=='remembered')break;
   streak++;
   if(resetDays.has(entry.day))break;
  }
 }
 const intervals=[1,3,7,14,30];
 const interval=rating==='remembered'?intervals[Math.min(streak,intervals.length-1)]:1;
 return {interval,due:addDays(day,interval)};
}

function insertRetry(queue,index,task){
 const next=queue.slice();
 if(!next.slice(index+1).some(item=>item.id===task.id))next.splice(Math.min(index+4,next.length),0,{...task,kind:'retry'});
 return next;
}

const MAX_IMPORT_BYTES = 16_000_000;
function parseBackup(raw, passages) {
 if (new TextEncoder().encode(raw).length > MAX_IMPORT_BYTES) throw Error('备份文件过大');
 const value=JSON.parse(raw);
 if (!value || value.format!=='qihuang-backup' || ![1,2].includes(value.version) || !Array.isArray(value.history) || value.history.length>10000) throw Error('备份格式不正确');
 const ids=new Set(passages.map(p=>p.id));
 const history=value.history.map(x=>{
  if(!x || typeof x.date!=='string' || x.date.length>100 || typeof x.answer!=='string' || x.answer.length>5000 || !Number.isInteger(x.distance) || x.distance<0 || !Number.isInteger(x.total) || x.total<0 || (x.passageId!==undefined && !ids.has(x.passageId)) || (x.passageNumber!==undefined && !Number.isInteger(x.passageNumber))) throw Error('备份包含无效记录');
  return {date:x.date,answer:x.answer,distance:x.distance,total:x.total,...(x.passageId?{passageId:x.passageId}:{}),...(x.passageNumber?{passageNumber:x.passageNumber}:{})};
 });
 if(value.lastPassage!==undefined && !ids.has(value.lastPassage))throw Error('备份中的条文不存在');
 if(value.version===2 && !validPlan(value.plan,passages))throw Error('备份中的学习计划无效');
 return {history,lastPassage:value.lastPassage,...(value.version===2?{plan:value.plan}:{})};
}
function makeBackup(data){
 return JSON.stringify({format:'qihuang-backup',version:2,plan:{newCount:data.plan?.newCount??2,reviewCount:data.plan?.reviewCount??3,reviews:(data.plan?.reviews||[]).map(({passageId,day,rating,updatedAt})=>({passageId,day,rating,updatedAt}))},history:(Array.isArray(data.history)?data.history:[]).map(({date,answer,distance,total,passageId,passageNumber})=>({date,answer,distance,total,...(passageId?{passageId}:{}),...(passageNumber?{passageNumber}:{})})),...(data.lastPassage?{lastPassage:data.lastPassage}:{})},null,2);
}
function mergeHistory(existing, incoming){
 const key=x=>JSON.stringify([x.date,x.answer,x.distance,x.total,x.passageId||'',x.passageNumber||0]);
 const seen=new Set(existing.map(key));const added=[];for(const item of incoming){const id=key(item);if(!seen.has(id)){seen.add(id);added.push(item)}}
 return [...existing,...added];
}


// Keep old self-assessments and dictation records when moving to session-based study.
function migrateStudy(old={}) {
 if(old.schemaVersion===3)return {...old,settingsCustomized:old.settingsCustomized??true,assessmentHistory:old.assessmentHistory||old.reviews.map(r=>({...r,id:`legacy:${r.day}:${r.passageId}`})),practiceHistory:old.practiceHistory||[],lastPassage:old.lastPassage??null,session:old.session??null};
 const plan=old.plan||{...defaultGoals,reviews:[]};
 return {schemaVersion:3,settingsCustomized:Boolean(old.plan),settings:{newCount:plan.newCount,reviewCount:plan.reviewCount,hint:'blank'},reviews:(plan.reviews||[]).map(r=>({...r,kind:'legacy'})),assessmentHistory:(plan.reviews||[]).map(r=>({...r,id:`legacy:${r.day}:${r.passageId}`,kind:'legacy'})),practiceHistory:[],dictations:old.history||[],lastPassage:old.lastPassage||null,session:null};
}
function dailyTasks(state,passages,day=localDay()){
 const plan={...state.settings,reviews:state.reviews};
 const tasks=planForDay(passages,plan,day),retryIds=new Set(),needsWork=new Set();
 for(const r of state.reviews.filter(r=>r.day===day&&r.rating==='forgot')){
  const attempts=Math.max(1,(state.assessmentHistory||[]).filter(e=>e.day===day&&e.passageId===r.passageId).length);
  if(attempts<3)retryIds.add(r.passageId);else needsWork.add(r.passageId);
 }
 return {...tasks,assessed:tasks.done,done:new Set([...tasks.done].filter(id=>!retryIds.has(id))),retryIds,needsWork};
}
function startSession(state,passages,day=localDay()){
 const tasks=dailyTasks(state,passages,day);
 const active=state.session&&(state.session.mode==='daily'||state.session.mode===undefined)&&state.session.day===day&&!state.session.completed?state.session:null;
 const old=active||(state.parkedSession?.day===day?state.parkedSession:null);
 if(old){
  const seen=new Set(),remaining=old.queue.slice(old.index).filter(x=>{const valid=x.kind==='retry'?tasks.retryIds.has(x.id):!tasks.assessed.has(x.id);if(!valid||seen.has(x.id))return false;seen.add(x.id);return true});
  for(const id of tasks.retryIds)if(!seen.has(id))remaining.push({id,kind:'retry'});
  const prefix=active?old.queue.slice(0,old.index):[],queue=[...prefix,...remaining],index=prefix.length;
  return {...state,parkedSession:null,session:{...old,mode:'daily',queue,index,completed:index===queue.length,undo:active?old.undo:null}};
 }
 const queue=[...tasks.reviewIds.filter(id=>!tasks.assessed.has(id)).map(id=>({id,kind:'review'})),...tasks.newIds.filter(id=>!tasks.assessed.has(id)).map(id=>({id,kind:'new'})),...[...tasks.retryIds].map(id=>({id,kind:'retry'}))];
 return {...state,parkedSession:null,session:{day,mode:'daily',queue,index:0,completed:queue.length===0,undo:null}};
}
function recordAssessment(state,rating,now=new Date()){
 if(!['remembered','uncertain','forgot'].includes(rating))throw Error('无效的自评');
 const session=state.session,task=session?.queue[session.index];if(!task||session.completed)throw Error('没有可评价的条文');
 const day=localDay(now);if(day!==session.day)throw Error('日期已变化，请重新开始今日学习');
 if(session.mode==='manual'||session.mode==='random'){
  const queue=rating==='forgot'?insertRetry(session.queue,session.index,task):session.queue.slice(),index=session.index+1;
  const event={id:`${now.toISOString()}:${task.id}:${Math.random().toString(36).slice(2)}`,passageId:task.id,day,rating,updatedAt:now.toISOString(),mode:session.mode};
  return {...state,practiceHistory:[...(state.practiceHistory||[]),event],lastPassage:task.id,session:{...session,queue,index,completed:index>=queue.length,undo:{practice:true,eventId:event.id,previousLastPassage:state.lastPassage,priorQueue:session.queue,priorIndex:session.index,passageId:task.id,day}}};
 }
 const previous=state.reviews.find(r=>r.day===day&&r.passageId===task.id)||null;
 const history=state.assessmentHistory||[];
 const historyForPassage=history.filter(e=>e.day===day&&e.passageId===task.id);
 const priorHistory=previous&&historyForPassage.length===0?[...history,{...previous,id:`legacy:${day}:${task.id}`}]:history;
 const entry={passageId:task.id,day,rating,kind:task.kind==='retry'?(previous?.kind||'review'):task.kind,updatedAt:now.toISOString(),...scheduleReview([...state.reviews,...(state.assessmentHistory||[])],task.id,rating,day)};
 const event={...entry,id:`${entry.updatedAt}:${task.id}:${Math.random().toString(36).slice(2)}`};
 const reviews=[...state.reviews.filter(r=>r.day!==day||r.passageId!==task.id),entry];
 const attempts=Math.max(previous?1:0,historyForPassage.length)+1;
 const queue=rating==='forgot'&&attempts<3?insertRetry(session.queue,session.index,task):session.queue.slice();
 const index=session.index+1;
 return {...state,reviews,assessmentHistory:[...priorHistory,event],lastPassage:task.id,session:{...session,queue,index,completed:index>=queue.length,undo:{eventId:event.id,previous,previousLastPassage:state.lastPassage,priorQueue:session.queue,priorIndex:session.index,passageId:task.id,day}}};
}
function undoAssessment(state){
 const u=state.session?.undo;if(!u)return state;
 if(u.practice)return {...state,practiceHistory:(state.practiceHistory||[]).filter(event=>event.id!==u.eventId),lastPassage:u.previousLastPassage??null,session:{...state.session,queue:u.priorQueue,index:u.priorIndex,completed:false,undo:null}};
 const reviews=state.reviews.filter(r=>r.day!==u.day||r.passageId!==u.passageId);if(u.previous)reviews.push(u.previous);
 return {...state,reviews,assessmentHistory:(state.assessmentHistory||[]).filter(x=>x.id!==u.eventId),lastPassage:u.previousLastPassage===undefined?state.lastPassage:u.previousLastPassage,session:{...state.session,queue:u.priorQueue,index:u.priorIndex,completed:false,undo:null}};
}
function updateGoals(state,settings,passages,day=localDay()){
 const updated={...state,settingsCustomized:true,settings:{...state.settings,...settings}};
 const tasks=dailyTasks(updated,passages,day);
 function replan(session){
  if(!session||session.mode!=='daily'||session.day!==day||session.completed)return session;
  const queue=[...tasks.reviewIds.filter(id=>!tasks.assessed.has(id)).map(id=>({id,kind:'review'})),...tasks.newIds.filter(id=>!tasks.assessed.has(id)).map(id=>({id,kind:'new'})),...[...tasks.retryIds].map(id=>({id,kind:'retry'}))];
  return {...session,queue,index:0,completed:queue.length===0,undo:null};
 }
 return {...updated,session:replan(state.session),parkedSession:replan(state.parkedSession)};
}

const newKey='qihuang-study-v3',oldKey='qihuang-v1';
function browserStorage(){try{return window.localStorage}catch{return null}}
function validStudy(state,passages){
 if(!state||state.schemaVersion!==3||state.settingsCustomized!==undefined&&typeof state.settingsCustomized!=='boolean'||!state.settings||!['blank','first','keyword'].includes(state.settings.hint)||!validPlan({...state.settings,reviews:state.reviews},passages)||!Array.isArray(state.dictations))return false;
 const ids=new Set(passages.map(p=>p.id));if(state.assessmentHistory!==undefined&&(!Array.isArray(state.assessmentHistory)||state.assessmentHistory.length>10000||!state.assessmentHistory.every(e=>e&&typeof e.id==='string'&&e.id.length<=200&&validPlan({...state.settings,reviews:[e]},passages))||new Set(state.assessmentHistory.map(e=>e.id)).size!==state.assessmentHistory.length))return false;if(state.dictations.length>10000||!state.dictations.every(d=>d&&typeof d.date==='string'&&d.date.length<=100&&typeof d.answer==='string'&&d.answer.length<=5000&&Number.isInteger(d.distance)&&d.distance>=0&&Number.isInteger(d.total)&&d.total>=0&&(!d.passageId||ids.has(d.passageId))&&(!d.passageNumber||Number.isInteger(d.passageNumber))))return false;if(state.lastPassage!=null&&!ids.has(state.lastPassage))return false;
 if(state.practiceHistory!==undefined&&(!Array.isArray(state.practiceHistory)||state.practiceHistory.length>10000||!state.practiceHistory.every(e=>e&&typeof e.id==='string'&&e.id.length<=200&&['manual','random'].includes(e.mode)&&validPlan({...state.settings,reviews:[e]},passages))||new Set(state.practiceHistory.map(e=>e.id)).size!==state.practiceHistory.length))return false;
 for(const session of [state.session,state.parkedSession]){
  if(session==null)continue;
  const validQueue=q=>Array.isArray(q)&&q.length<=10000&&q.every(x=>x&&ids.has(x.id)&&['new','review','retry'].includes(x.kind));
  if(!session||typeof session!=='object'||!/^\d{4}-\d{2}-\d{2}$/.test(session.day)||!validQueue(session.queue)||!Number.isInteger(session.index)||session.index<0||session.index>session.queue.length||typeof session.completed!=='boolean'||session.completed!==(session.index===session.queue.length)||!(session.mode===undefined||['daily','manual','random'].includes(session.mode)))return false;
  const u=session.undo;
  if(u!=null&&(!u||typeof u!=='object'||!ids.has(u.passageId)||!/^\d{4}-\d{2}-\d{2}$/.test(u.day)||!validQueue(u.priorQueue)||!Number.isInteger(u.priorIndex)||u.priorIndex<0||u.priorIndex>=u.priorQueue.length||u.eventId!==undefined&&typeof u.eventId!=='string'||u.previous!=null&&!validPlan({...state.settings,reviews:[u.previous]},passages)))return false;
 }
 return true;
}
function loadStudy(storage,passages,key=newKey){
 try{
  const legacy=key===newKey?storage.getItem(oldKey):null;let message='';
  if(legacy!==null){try{const prior=JSON.parse(legacy);if(prior?.notes?.length||prior?.reviews?.length)message='发现旧版笔记或旧格式复习记录：原始数据仍保留并会包含在完整备份中，但尚未转换到当前学习记录。'}catch{message='旧版数据无法读取，原始数据未修改，请先备份并核对。'}}
  const saved=storage.getItem(key);if(saved!==null){const value=JSON.parse(saved);if(!validStudy(value,passages))throw Error();return {state:migrateStudy(value),readOnly:false,message}}
  const raw=key===newKey?storage.getItem(oldKey):null,old=raw===null?{}:JSON.parse(raw);if(!old||typeof old!=='object'||Array.isArray(old)||old.plan&&!validPlan(old.plan,passages)||old.history&&!Array.isArray(old.history))throw Error();
  const state=migrateStudy(old);if(!validStudy(state,passages))throw Error();return {state,readOnly:false,message};
 }catch{return {state:migrateStudy({}),readOnly:true}}
}
function saveStudy(storage,state,passages,key=newKey){try{if(!validStudy(state,passages))return false;storage.setItem(key,JSON.stringify(state));return true}catch{return false}}

const stablePdfStudyKey='qihuang-study-shanghan-chaiqin-v1';
function corpusManifest(corpus){
 return JSON.stringify(corpus.passages.map(v=>[v.id,v.number,v.chapterId,v.chapterTitle,v.text]));
}
function customEditionKey(corpus){
 const text=JSON.stringify([corpus.filename,corpusManifest(corpus)]);let hash=14695981039346656037n;
 for(let i=0;i<text.length;i++)hash=BigInt.asUintN(64,(hash^BigInt(text.charCodeAt(i)))*1099511628211n);
 return `qihuang-study-edition-${hash.toString(16).padStart(16,'0')}`;
}
function loadCustomStudy(storage,corpus,raw){
 const key=customEditionKey(corpus),manifest=corpusManifest(corpus),failed=message=>({state:migrateStudy({}),readOnly:true,message});
 try{
  const saved=storage.getItem(key);
  if(saved!==null){const e=JSON.parse(saved),source=parsePdfCorpus(e.corpus);if(e?.format!=='qihuang-custom-study'||e.version!==1||e.filename!==corpus.filename||e.manifest!==manifest||source.filename!==corpus.filename||corpusManifest(source)!==manifest||!validStudy(e.state,corpus.passages))return failed('经典版本无法安全核对，已暂停保存。原数据未修改。');return {state:migrateStudy(e.state),readOnly:false};}
  const legacyKey=`qihuang-study-pdf-${corpus.id}`,legacy=storage.getItem(legacyKey);
  if(legacy===null){for(let i=0;i<storage.length;i++){const k=storage.key(i);if(k?.startsWith('qihuang-study-pdf-')||k?.startsWith('qihuang-study-edition-'))return failed('存在无法核对来源的旧记录，已暂停保存；请先备份并核对版本。')}return {state:migrateStudy({}),readOnly:false}}
  const parsed=JSON.parse(legacy);if(!validStudy(parsed,corpus.passages))return failed('旧版学习记录无法验证，原数据未修改。');
  const state=migrateStudy(parsed),value=JSON.stringify({format:'qihuang-custom-study',version:1,filename:corpus.filename,manifest,corpus:raw,state});
  storage.setItem(key,value);if(storage.getItem(key)!==value)throw Error();return {state,readOnly:false};
 }catch{return failed('经典记录读取或迁移失败，原数据未修改。请检查空间并备份。')}
}
function saveCustomStudy(storage,state,corpus,raw){
 try{if(!validStudy(state,corpus.passages))return false;const key=customEditionKey(corpus),manifest=corpusManifest(corpus),old=storage.getItem(key);let source=raw;if(old!==null){const e=JSON.parse(old),prior=parsePdfCorpus(e.corpus);if(e?.format!=='qihuang-custom-study'||e.version!==1||e.filename!==corpus.filename||e.manifest!==manifest||prior.filename!==corpus.filename||corpusManifest(prior)!==manifest||!validStudy(e.state,corpus.passages))return false;source=e.corpus}storage.setItem(key,JSON.stringify({format:'qihuang-custom-study',version:1,filename:corpus.filename,manifest,corpus:source,state}));return true}catch{return false}
}
function loadStablePdfStudy(storage,corpus,reference){
 const manifest=corpusManifest(corpus),expected=corpusManifest(reference);
 const failed=message=>({state:migrateStudy({}),readOnly:true,message});
 try{
  if(corpus.filename!==reference.filename||manifest!==expected)return failed('经典内容或条文顺序与已知版本不同，无法安全对应学习记录。原数据未修改，请先备份并核对版本。');
  const existing=storage.getItem(stablePdfStudyKey);
  if(existing!==null){
   const envelope=JSON.parse(existing);
   if(envelope?.format!=='qihuang-edition-study'||envelope.version!==1||envelope.manifest!==manifest||!validStudy(envelope.state,corpus.passages))return failed('经典版本或学习数据无法安全验证，已暂停保存。原数据未修改，请导出备份。');
   return {state:migrateStudy(envelope.state),readOnly:false};
  }
  const candidates=[...new Set([`qihuang-study-pdf-${corpus.id}`,`qihuang-study-pdf-${reference.id}`])].filter(key=>storage.getItem(key)!==null);
  if(typeof storage.length==='number'&&typeof storage.key==='function'){
   const verified=new Set();for(let i=0;i<storage.length;i++){const key=storage.key(i);if(key?.startsWith('qihuang-study-edition-')){const e=JSON.parse(storage.getItem(key)),c=parsePdfCorpus(e.corpus);if(e.format!=='qihuang-custom-study'||e.version!==1||e.filename!==c.filename||e.manifest!==corpusManifest(c)||customEditionKey(c)!==key||!validStudy(e.state,c.passages))throw Error();verified.add(`qihuang-study-pdf-${c.id}`)}}
   for(let i=0;i<storage.length;i++){const key=storage.key(i);if(key?.startsWith('qihuang-study-pdf-')&&!candidates.includes(key)&&!verified.has(key))return failed('发现无法核对来源的旧版学习记录，已暂停迁移。原记录未修改，请先导出备份并核对经典版本。')}
  }
  if(candidates.length>1&&storage.getItem(candidates[0])!==storage.getItem(candidates[1]))return failed('发现多份不同的旧版学习记录，已暂停自动迁移。原记录未修改，请先备份并核对。');
  if(!candidates.length)return {state:migrateStudy({}),readOnly:false};
  const original=storage.getItem(candidates[0]),parsed=JSON.parse(original);
  if(!validStudy(parsed,corpus.passages))return failed('旧版学习记录无法验证，已暂停迁移。原记录未修改，请先备份。');
  const state=migrateStudy(parsed);
  if(!validStudy(state,corpus.passages))return failed('旧版学习记录迁移验证失败，原记录未修改。');
  const migrated=JSON.stringify({format:'qihuang-edition-study',version:1,manifest,state});
  storage.setItem(stablePdfStudyKey,migrated);
  if(storage.getItem(stablePdfStudyKey)!==migrated)throw Error('写入验证失败');
  return {state,readOnly:false};
 }catch{return failed('学习记录读取或迁移失败，原数据未修改。请检查本地存储空间并导出备份。')}
}
function saveStablePdfStudy(storage,state,corpus){
 try{
  if(!validStudy(state,corpus.passages))return false;
  const manifest=corpusManifest(corpus),raw=storage.getItem(stablePdfStudyKey);
  if(raw!==null){const current=JSON.parse(raw);if(current?.format!=='qihuang-edition-study'||current.version!==1||current.manifest!==manifest||!validStudy(current.state,corpus.passages))return false}
  storage.setItem(stablePdfStudyKey,JSON.stringify({format:'qihuang-edition-study',version:1,manifest,state}));return true;
 }catch{return false}
}


const maxStudyBackupBytes=16_000_000;
function exportStudy(state,corpusId='builtin'){
 const raw=JSON.stringify({format:'qihuang-study',version:3,corpusId,settings:state.settings,settingsCustomized:state.settingsCustomized,reviews:state.reviews.map(({passageId,day,rating,updatedAt,kind,due,interval})=>({passageId,day,rating,updatedAt,...(kind?{kind}:{}),...(due?{due}:{}),...(interval!==undefined?{interval}:{})})),assessmentHistory:(state.assessmentHistory||[]).map(({id,passageId,day,rating,updatedAt,kind,due,interval})=>({id,passageId,day,rating,updatedAt,...(kind?{kind}:{}),...(due?{due}:{}),...(interval!==undefined?{interval}:{})})),practiceHistory:(state.practiceHistory||[]).map(({id,passageId,day,rating,updatedAt,mode})=>({id,passageId,day,rating,updatedAt,mode})),dictations:state.dictations.map(({date,answer,distance,total,passageId,passageNumber})=>({date,answer,distance,total,...(passageId?{passageId}:{}),...(passageNumber?{passageNumber}:{})})),lastPassage:state.lastPassage,session:state.session||null,parkedSession:state.parkedSession||null},null,2);
 if(new TextEncoder().encode(raw).length>maxStudyBackupBytes)throw Error('备份文件过大，无法安全导出');
 return raw;
}
function previewStudyImport(raw,current,passages,corpusId='builtin',compatibleIds=[]){
 if(new TextEncoder().encode(raw).length>maxStudyBackupBytes)throw Error('备份文件过大');
 const value=JSON.parse(raw);if(value?.format==='qihuang-study'&&value.corpusId&&value.corpusId!==corpusId&&!compatibleIds.includes(value.corpusId))throw Error('备份属于其他经典版本，请先切换到对应版本');let incoming;
 if(value?.format==='qihuang-backup')incoming=migrateStudy(parseBackup(raw,passages));
 else if(value?.format==='qihuang-study'&&value.version===3)incoming={schemaVersion:3,settings:value.settings,settingsCustomized:value.settingsCustomized,reviews:value.reviews,assessmentHistory:value.assessmentHistory,practiceHistory:value.practiceHistory,dictations:value.dictations,lastPassage:value.lastPassage,session:value.session??null,parkedSession:value.parkedSession??null};
 else throw Error('不支持的备份格式');
 if(!validStudy(incoming,passages))throw Error('备份格式不正确');incoming=migrateStudy(incoming);
 const reviews=mergeReviews(current.reviews,incoming.reviews);const key=x=>JSON.stringify([x.date,x.answer,x.distance,x.total,x.passageId||'',x.passageNumber||0]);const known=new Set(current.dictations.map(key));const dictations=current.dictations.slice();for(const d of incoming.dictations){const k=key(d);if(!known.has(k)){known.add(k);dictations.push(d)}}
 const eventIds=new Set((current.assessmentHistory||[]).map(x=>x.id));const assessmentHistory=[...(current.assessmentHistory||[])];for(const item of incoming.assessmentHistory)if(!eventIds.has(item.id)){eventIds.add(item.id);assessmentHistory.push(item)}
 const practiceIds=new Set((current.practiceHistory||[]).map(x=>x.id));const practiceHistory=[...(current.practiceHistory||[])];for(const item of incoming.practiceHistory||[])if(!practiceIds.has(item.id)){practiceIds.add(item.id);practiceHistory.push(item)}
 const hasSettings=value.format==='qihuang-study'||value.version===2;const restoreSettings=hasSettings&&!current.settingsCustomized&&!current.reviews.length&&!(current.assessmentHistory||[]).length&&!current.dictations.length&&!current.lastPassage&&!current.session&&!current.parkedSession;
 return {incoming,next:{...current,...(restoreSettings?{settings:incoming.settings,settingsCustomized:true}:{}),...(!current.lastPassage&&incoming.lastPassage?{lastPassage:incoming.lastPassage}:{}),...(restoreSettings?{session:incoming.session||null,parkedSession:incoming.parkedSession||null}:{}),reviews,assessmentHistory,practiceHistory,dictations},restoreSettings,restoreSession:Boolean(restoreSettings&&(incoming.session||incoming.parkedSession)),newReviews:reviews.length-current.reviews.length,newAssessments:assessmentHistory.length-(current.assessmentHistory||[]).length,newPractice:practiceHistory.length-(current.practiceHistory||[]).length,newDictations:dictations.length-current.dictations.length};
}

const labels={explain:'理解原文',memory:'帮我记忆',quiz:'考考我',guide:'AI 引导式研习',scenario:'经典情境推演'};
const interactive=['quiz','guide','scenario'];
const common='仅供经典学习与学术研习，不提供针对个人的诊断、治疗、用药或处方建议。区分原文、解释和推测；不编造出处、医家观点或历史资料，信息不足或存在争议时明确说明。回答简洁，避免复杂表格。';
const templates={
 explain:'请用短段落和必要的小标题简洁解释原文大意、重要中医术语及条文内部逻辑，区分原文与解释，避免无意义的长表格。区分经典语境和现代医学中的不同含义，存在争议或不确定时明确说明，不编造出处或医家观点，不提供个人诊疗建议。',
 memory:'请帮助我更容易地记住这条原文。\n要求：\n1. 按照原文的结构，把内容拆分成容易记忆的几个部分。\n2. 找出关键的逻辑关系或文字顺序。\n3. 提取关键字、记忆顺序和容易遗漏或背错的字词，提供自然的记忆线索，避免牵强的谐音。\n4. 如果强行编口诀会改变原意，就不要编造，改用结构化记忆提示。\n5. 明确区分原文和你生成的记忆辅助内容。\n6. 不要擅自改变原文中的否定、条件、可能性及关键术语。\n7. 目标是帮助我准确背出原文，而不是用口诀代替原文。\n优先使用编号、关键词和分段提示，不强行使用表格，不做机械字数统计或复杂符号，尽量简洁。',
 quiz:'请根据原文提出一道能够检验我是否真正理解文字含义的问题。\n要求：\n1. 优先考查原文的条件、逻辑关系或容易误读的措辞。\n2. 一次只提出一道题。\n3. 先不要告诉我答案或解析；问题简洁清楚，反馈用简短段落或列表。\n4. 等我作答后，再根据原文给予反馈。\n5. 指出能够支持判断的原文证据。\n6. 明确区分原文支持、原文反驳和证据不足。\n7. 不要编造原文不存在的依据。\n8. 等用户作答后，依据原文反馈正确、遗漏和偏差，简短补充并询问是否继续；只有用户同意才出下一道不同的问题。用户转问其他话题时正常回答，意图不明时先询问。只进行经典文本理解练习，不涉及个人诊疗建议。'
};
templates.memory+='最后给出一个适合立即口头回忆的小练习。';
templates.guide='请作为耐心严谨的中医经典导学老师，引导初学者逐步理解当前条文。不要一开始输出完整答案，先提出一个简短的问题并等待回答；根据回答给予提示、解释和下一步引导，一次只推进一个学习步骤。逐步覆盖关键术语、原文结构、条件和逻辑关系、容易误解的表述与整体理解。不要机械连续考试、自问自答或过度夸赞；基本理解后简要总结，并允许结束或继续追问。用户转问其他问题时正常回答。';
templates.scenario='请围绕当前条文设计一个简短、生动、明确标记为虚构的古代经典学习情境，用于文本理解练习，不是真实诊疗或真实历史医案。先展示情境并提出一个思考问题，等待用户回答后再反馈和继续推演，不要立即给出完整分析。引导识别相关信息、经典术语和条件，判断原文依据、证据不足与过度推断。不要编造经典引文、作者、医家观点或出处，不提供真实患者的诊断、治疗、处方或用药建议。用户转问其他问题时正常回答。';
function buildStudyPrompt({passages,verse,chapter,kind,question=''}){
 if(!verse||!passages.some(p=>p.id===verse.id))throw Error('当前条文不可用');
 if(kind!=='free'&&!templates[kind])throw Error('未知提问类型');
 if(kind==='free'&&!question.trim())throw Error('请输入问题');
 let adjacent='';const index=passages.findIndex(p=>p.id===verse.id);
 if(kind==='free')for(const [pattern,offset,label] of [[/上一条|前一条/u,-1,'上一条'],[/下一条|后一条/u,1,'下一条']])if(pattern.test(question)){
  const p=passages[index+offset];adjacent+=p?`\n${label}（第 ${p.number} 条）：${p.text}`:`\n${label}：当前版本没有对应条文，请明确说明资料缺失。`;
 }
 return `我正在学习《伤寒论》。\n篇章：${verse.chapterTitle||chapter}\n条文编号：${verse.number}\n原文：${verse.text}${adjacent}\n\n${kind==='free'?question.trim():templates[kind]}\n\n${common}`;
}
function deepSeekUrl(prompt){const url=new URL('https://chat.deepseek.com/');url.search=new URLSearchParams({q:prompt,autosend:'1',thinking:'0',search:'0'}).toString();return url.toString()}
function harnessFailure(code){
 if(['session/model-unavailable','session/provider-models-unavailable','MISSING_CREDENTIAL','INVALID_CREDENTIAL','AUTHENTICATION','HTTP_401'].includes(code))return '模型或凭证不可用，请在 Harness 中检查模型配置，或切换到 DeepSeek 网页版。';
 if(['QUOTA','ACCOUNT_QUOTA','RATE_LIMIT','HTTP_429'].includes(code))return '模型额度不足或请求过于频繁，请检查服务商额度后重试。';
 if(['NETWORK','TRANSPORT','HTTP_502','HTTP_503'].includes(code))return '无法连接模型服务，请检查网络后重试。';
 return 'Harness 未能完成请求，请检查模型配置或网络后重试。';
}
async function askHarness(remote,sessionId,prompt,requestId,signal,onSession){
 if(!remote?.session?.create||!remote.session.prompt||!remote.session.follow)throw Error('当前环境没有可用的 Harness 会话服务。');
 signal.throwIfAborted();
 if(!sessionId){const created=await remote.session.create({});if(!created.ok)throw Error(harnessFailure(created.error?.code));sessionId=created.value.sessionId;onSession(sessionId)}
 signal.throwIfAborted();
 const stream=remote.session.follow({address:{kind:'session',sessionId},activate:true},signal)[Symbol.asyncIterator]();
 try{
  const opening=await stream.next();signal.throwIfAborted();if(opening.done||opening.value.type!=='snapshot')throw Error('无法订阅 Harness 会话');
  signal.throwIfAborted();
  const accepted=await remote.session.prompt({sessionId,requestId,mode:'queue',content:[{type:'text',text:prompt}]},signal);
  signal.throwIfAborted();if(!accepted.ok)throw Error(harnessFailure(accepted.error?.code));
  let answer='',matched=false;const initial=opening.value.records||[];
  function consume(event){if(event.type==='user/message'&&event.data?.source?.rpcId===requestId){matched=true;answer='';return null}if(!matched)return null;
   if(event.type==='assistant/message')answer=(event.data?.message?.content||[]).filter(x=>x.type==='text').map(x=>x.text).join('');
   if(event.type==='turn/end'){if(event.data?.reason?.kind!=='completed'||!answer){const e=Error(harnessFailure(event.data?.reason?.error?.code));e.terminal=true;throw e}return answer}return null}
  for(const item of initial){const result=consume(item.event);if(result!==null)return result}
  for(;;){const item=await stream.next();signal.throwIfAborted();if(item.done)throw Error('会话连接已中断');if(item.value.type!=='event')continue;const result=consume(item.value.event);if(result!==null)return result}
 }finally{await stream.return?.()}
}

function createCompanionPanel(React,remote){
 const h=React.createElement;
 return function CompanionPanel({passages,verse,chapter,onClose,sessionRegistry,sessionKey}){
  const conversation=React.useRef(sessionRegistry.current.get(sessionKey)||{id:null,messages:[],draft:'',error:'',last:null});
  const [question,setQuestion]=React.useState(conversation.current.draft||''),[messages,setMessages]=React.useState(conversation.current.messages),[busy,setBusy]=React.useState(false),[error,setError]=React.useState(conversation.current.error||'');
  const [mode,setMode]=React.useState(()=>{try{return localStorage.getItem('qihuang-ai-mode')==='harness'?'harness':'web'}catch{return 'web'}});
  const [webPrompt,setWebPrompt]=React.useState(''),[webNotice,setWebNotice]=React.useState('');
  const activeKind=React.useRef(conversation.current.activeKind||null);
  const pending=React.useRef(false),alive=React.useRef(true),controller=React.useRef(null),scroll=React.useRef(null),nearBottom=React.useRef(true);
  React.useEffect(()=>{alive.current=true;return()=>{alive.current=false;if(pending.current){conversation.current.error='请求已中断，可以重试。';sessionRegistry.current.set(sessionKey,conversation.current)}controller.current?.abort()}},[]);
  React.useEffect(()=>{if(nearBottom.current&&scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight},[messages,busy,error]);
  function updateDraft(value){conversation.current.draft=value;sessionRegistry.current.set(sessionKey,conversation.current);setQuestion(value)}
  function addMessage(message){if(conversation.current.messages.some(m=>m.id===message.id))return;conversation.current.messages=[...conversation.current.messages,message];sessionRegistry.current.set(sessionKey,conversation.current);setMessages(conversation.current.messages)}
  async function send(kind,text='',retry=false){if(pending.current)return;const previous=conversation.current.last;let prompt;try{prompt=retry?previous.prompt:buildStudyPrompt({passages,verse,chapter,kind,question:text})}catch(e){setError(e.message);return}
   if(!retry&&kind!=='free'){if(activeKind.current!==kind){conversation.current.id=null;conversation.current.messages=[];setMessages([])}activeKind.current=kind;conversation.current.activeKind=kind}if(!retry&&kind==='free')prompt+='\n\n'+(interactive.includes(activeKind.current)?'若用户是在回答当前互动问题，请依据原文反馈并继续引导；若是另一个问题，请正常回答。意图不明确时先询问。用户要求结束时结束互动。':'请正常回答当前问题。');
   const requestId=retry&&!previous.terminal?previous.requestId:crypto.randomUUID();const messageId=retry?previous.messageId:requestId;const operation={prompt,requestId,messageId,kind,text};conversation.current.last=operation;sessionRegistry.current.set(sessionKey,conversation.current);
   if(!retry)addMessage({id:messageId,role:'user',text:kind==='free'?text:labels[kind]});
   pending.current=true;setBusy(true);setError('');conversation.current.error='';const abort=new AbortController();controller.current=abort;let timedOut=false;const timer=setTimeout(()=>{timedOut=true;abort.abort()},120000);
   try{const answer=await askHarness(remote.current,conversation.current.id,prompt,requestId,abort.signal,id=>{conversation.current.id=id;sessionRegistry.current.set(sessionKey,conversation.current)});if(alive.current){addMessage({id:messageId+':answer',role:'assistant',text:answer});if(kind==='free'&&conversation.current.draft===text)updateDraft('')}}catch(e){if(e.terminal)operation.terminal=true;if(alive.current){const message=e.name==='AbortError'?(timedOut?'等待模型回答超时，请检查 Harness 会话后重试。':'已取消等待；模型可能仍在处理，可重试查看结果。'):e.message;conversation.current.error=message;setError(message)}}finally{clearTimeout(timer);pending.current=false;if(alive.current)setBusy(false)}
  }
  function changeMode(next){setMode(next);try{localStorage.setItem('qihuang-ai-mode',next)}catch{}setWebNotice('')}
  function webRequest(kind,text=''){try{return buildStudyPrompt({passages,verse,chapter,kind,question:text})}catch{return ''}}
  function webLink(kind,text=''){const prompt=webRequest(kind,text);return prompt?deepSeekUrl(prompt):'#'}
  function openWeb(e,kind,text=''){const prompt=webRequest(kind,text);setWebPrompt(prompt);setWebNotice('');if(!prompt){e.preventDefault();return}if(deepSeekUrl(prompt).length>8000){e.preventDefault();setWebNotice('提问内容较长，无法可靠打开网页，请复制完整提问后粘贴到 DeepSeek。')}}
  function shortcut(kind){return mode==='web'?h('a',{key:kind,className:'qh-ai-web-button',href:webLink(kind),target:'_blank',rel:'noopener noreferrer',onClick:e=>openWeb(e,kind)},labels[kind]):h('button',{key:kind,type:'button',disabled:busy,onClick:()=>send(kind)},labels[kind])}
  return h('section',{className:'qh-ai','aria-label':'AI 伴学'},
   h('header',{className:'qh-ai-header'},h('div',null,h('h2',null,'AI 伴学'),h('p',{className:'qh-ai-subtitle'},`通用 AI 伴学 · 伤寒论 · 第 ${verse.number} 条`)),h('button',{type:'button',onClick:onClose,'aria-label':'关闭 AI 伴学'},'关闭')),
   h('div',{className:'qh-ai-modes',role:'group','aria-label':'AI 使用方式'},h('span',null,'AI 使用方式'),...[['web','DeepSeek 网页版'],['harness','Harness 内置 AI']].map(([value,label])=>h('button',{key:value,type:'button',disabled:busy,'aria-pressed':mode===value,onClick:()=>changeMode(value)},label))),
   h('p',{className:'qh-ai-notice'},mode==='web'?'在浏览器中与 DeepSeek 对话，不消耗 Harness API 额度，实际使用受网页版服务规则限制。网页对话不会同步到工作台。':'使用 Harness 已配置的模型，在工作台内直接互动，可能产生 Token 费用。'),
   h('div',{className:'qh-ai-group'},h('strong',null,'基础伴学'),h('div',{className:'qh-ai-presets'},...['explain','memory','quiz'].map(shortcut))),
   h('div',{className:'qh-ai-group'},h('strong',null,'深度研习'),h('div',{className:'qh-ai-presets'},...['guide','scenario'].map(shortcut))),
   mode==='web'?h(React.Fragment,null,
    h('div',{className:'qh-ai-compose'},h('label',{htmlFor:'qh-ai-question'},'自由提问'),h('textarea',{id:'qh-ai-question',value:question,placeholder:'对这一条还有什么疑问？直接问 AI……',onChange:e=>updateDraft(e.target.value)}),question.trim()&&h('a',{className:'qh-ai-web-button',href:webLink('free',question),target:'_blank',rel:'noopener noreferrer',onClick:e=>openWeb(e,'free',question)},'在 DeepSeek 提问')),
    h('p',{className:'qh-ai-notice'},'网页未自动发送时，可复制提问内容并手动粘贴。'),webPrompt&&h('button',{type:'button',onClick:async()=>{try{await navigator.clipboard.writeText(webPrompt);setWebNotice('提问内容已复制。')}catch{setWebNotice('无法自动复制，请手动选择下方完整提问内容。')}}},'复制提问内容'),webNotice&&h('p',{role:'status'},webNotice),webPrompt&&h('details',null,h('summary',null,'查看完整提问内容'),h('textarea',{readOnly:true,value:webPrompt,'aria-label':'完整提问内容'}))):h(React.Fragment,null,
   interactive.includes(activeKind.current)&&h('button',{type:'button',disabled:busy,onClick:()=>{activeKind.current=null;conversation.current.activeKind=null;conversation.current.id=null;conversation.current.last=null;conversation.current.error='';setError('');sessionRegistry.current.set(sessionKey,conversation.current);setMessages([...conversation.current.messages])}},'结束互动'),
   h('div',{className:'qh-ai-chat',ref:scroll,onScroll:e=>{const el=e.currentTarget;nearBottom.current=el.scrollHeight-el.clientHeight-el.scrollTop<48},'aria-label':'对话记录'},
    !messages.length&&h('p',{className:'qh-ai-empty'},'选择一个问题，或说说你想了解什么。'),
    ...messages.map((m,i)=>h('article',{key:m.id||i,className:m.role==='assistant'?'qh-ai-answer':'qh-ai-question'},h('strong',{className:'qh-ai-speaker'},m.role==='assistant'?'AI 回答':'你'),m.role==='assistant'?h('div',{className:'qh-ai-markdown'},...renderMarkdown(React,m.text)):h('p',null,m.text),m.role==='assistant'&&h('button',{type:'button',className:'qh-ai-copy',onClick:()=>navigator.clipboard?.writeText(m.text)},'复制回答'))),
    busy&&h('div',null,h('p',{role:'status',className:'qh-ai-status'},'正在生成回答…'),h('button',{type:'button',onClick:()=>controller.current?.abort()},'取消等待')),error&&h('div',{role:'alert',className:'qh-ai-error'},h('p',null,error),conversation.current.last&&h('button',{type:'button',disabled:busy,onClick:()=>{const last=conversation.current.last;send(last.kind,last.text,true)}},'重试'))),
   h('div',{className:'qh-ai-compose'},h('label',{htmlFor:'qh-ai-question'},'自由提问'),h('textarea',{id:'qh-ai-question',value:question,placeholder:'对这一条还有什么疑问？直接问 AI……',onChange:e=>updateDraft(e.target.value)}),h('button',{type:'button',className:'primary',disabled:busy||!question.trim(),onClick:()=>send('free',question)},'发送'))));
 };
}


// Adapter inputs keep persistence and host integrations outside the learning view.
function createStudyView(React,{passages,chapter,source,save,CompanionPanel,EditionControl,WorkspaceBackup,corpusId='builtin'}){
 const h=React.createElement;
 return function StudyView({initialState,readOnly=false}){
  const [state,setState]=React.useState(initialState),[page,setPage]=React.useState('workspace'),[recordOrigin,setRecordOrigin]=React.useState('workspace'),[reveal,setReveal]=React.useState(false),[error,setError]=React.useState(''),[draft,setDraft]=React.useState(''),[dictation,setDictation]=React.useState(null),[preview,setPreview]=React.useState(null),[backupMode,setBackupMode]=React.useState('merge'),[backupRaw,setBackupRaw]=React.useState(''),[backupNotice,setBackupNotice]=React.useState(''),[showCatalogPreview,setShowCatalogPreview]=React.useState(false),[goalsDraft,setGoalsDraft]=React.useState(initialState.settings),[feedback,setFeedback]=React.useState(''),[aiOpen,setAiOpen]=React.useState(false),[randomScope,setRandomScope]=React.useState('learned'),[randomChapter,setRandomChapter]=React.useState(''),[randomCount,setRandomCount]=React.useState(10),[day,setDay]=React.useState(()=>localDay());
  React.useEffect(()=>{const timer=setInterval(()=>setDay(localDay()),60000);return()=>clearInterval(timer)},[]);
  React.useEffect(()=>{if(!feedback)return;const timer=setTimeout(()=>setFeedback(''),10000);return()=>clearTimeout(timer)},[feedback]);
  const locked=React.useRef(false),top=React.useRef(null),aiSessions=React.useRef(new Map());const tasks=dailyTasks(state,passages,day),session=state.session,task=session?.queue[session.index],verse=passages.find(x=>x.id===task?.id);
  const retryIds=tasks.retryIds,doneCount=tasks.done.size,totalCount=tasks.newIds.length+tasks.reviewIds.length,hasActiveDaily=retryIds.size>0||[...tasks.newIds,...tasks.reviewIds].some(id=>!tasks.assessed.has(id));
  React.useEffect(()=>{top.current?.scrollIntoView?.({block:'start'})},[page,session?.index,task?.id]);
  React.useEffect(()=>{setAiOpen(false)},[verse?.id,page]);
  const groups=[];for(const v of passages){const key=v.chapterId||'default';let g=groups.find(x=>x.id===key);if(!g){g={id:key,title:v.chapterTitle||chapter,verses:[]};groups.push(g)}g.verses.push(v)}

  const persist=next=>{if(!save(next)){setError('保存失败，请检查设备存储空间并尽快导出备份；原有记录未被覆盖。');return false}setState(next);setError('');return true};
  const button=(label,action,props={})=>h('button',{type:'button',onClick:action,...props},label);
  function begin(){const next=startSession(state,passages,localDay());if(persist(next)){setReveal(false);setPage('practice')}}
  function startRandom(items,count){
   if(!items.length){setError('这个范围还没有可抽背的条文。');return}
   const pool=items.slice();for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
   const parkedSession=state.session?.mode==='daily'&&!state.session.completed?state.session:state.parkedSession;
   const queue=pool.slice(0,count).map(v=>({id:v.id,kind:'review'}));
   if(persist({...state,lastPassage:queue[0].id,parkedSession,session:{day:localDay(),mode:'random',queue,index:0,completed:false,undo:null}})){setReveal(false);setDraft('');setDictation(null);setFeedback(items.length<count?`当前范围只有 ${items.length} 条，已全部加入练习。`:'');setPage('practice')}
  }
  function selectVerse(id){const parkedSession=state.session?.mode==='daily'&&!state.session.completed?state.session:state.parkedSession;const start=passages.findIndex(v=>v.id===id),chapterId=passages[start].chapterId;const queue=[];for(let i=start;i<passages.length&&passages[i].chapterId===chapterId;i++){const passageId=passages[i].id;queue.push({id:passageId,kind:state.reviews.some(x=>x.passageId===passageId)?'review':'new'})}const next={...state,lastPassage:id,parkedSession,session:{day:localDay(),mode:'manual',queue,index:0,completed:false,undo:null}};if(persist(next)){setReveal(false);setDraft('');setDictation(null);setPage('practice')}}
  function resumeLast(){if(['manual','random'].includes(session?.mode)&&!session.completed){if(session.day!==localDay()){if(session.mode==='manual')return selectVerse(task.id);if(!persist({...state,session:{...session,day:localDay(),undo:null}}))return}setReveal(false);setDraft('');setDictation(null);setPage('practice')}else selectVerse(state.lastPassage)}
  function assess(rating){if(locked.current)return;locked.current=true;try{const next=recordAssessment(state,rating);if(persist(next)){const label={forgot:'不记得',uncertain:'有点模糊',remembered:'记住了'}[rating];let result='本次自由练习不影响正式复习计划。';if(session.mode==='daily'){const review=next.reviews.find(r=>r.passageId===task.id&&r.day===localDay());const pending=dailyTasks(next,passages,localDay()).retryIds.has(task.id);result=rating==='forgot'?(pending?'稍后会再次练习，明天也将复习。':'今日练习结束，仍需巩固，明天继续复习。'):rating==='uncertain'?'本条今日练习完成，明天再巩固一次。':`本条今日练习完成，下次复习：${review.due}。`}setFeedback(`已记录：${label}。${result}`);setReveal(false);setDraft('');setDictation(null)}}catch(e){setError(e.message)}finally{setTimeout(()=>{locked.current=false},300)}}

  function makePreview(raw,mode){const data=JSON.parse(raw);if(data?.format==='qihuang-workspace'&&WorkspaceBackup)return {...WorkspaceBackup.preview(raw,mode),workspace:true};const legacy=previewStudyImport(raw,state,passages,corpusId,WorkspaceBackup?.compatibleIds||[]);if(mode==='restore'&&WorkspaceBackup){if(data.format==='qihuang-backup')throw Error('这份旧版备份不含完整学习状态，请选择合并记录');const workspaceRaw=WorkspaceBackup.wrapLegacy(legacy.incoming);return {...WorkspaceBackup.preview(workspaceRaw,mode),workspace:true,workspaceRaw}}return legacy}
  async function readBackup(e){setBackupNotice('');const file=e.target.files?.[0];e.target.value='';if(!file)return;try{if(file.size>maxStudyBackupBytes)throw Error('备份文件过大');const raw=await file.text();setPreview(makePreview(raw,backupMode));setBackupRaw(raw);setError('')}catch(err){setPreview(null);setBackupRaw('');setError('无法导入：'+err.message)}}
  function changeBackupMode(mode){setBackupMode(mode);if(backupRaw)try{setPreview(makePreview(backupRaw,mode));setError('')}catch(err){setPreview(null);setError('无法导入：'+err.message)}}
  function applyBackup(){try{if(preview.workspace){const next=WorkspaceBackup.apply(preview.workspaceRaw||backupRaw,preview.snapshot?'snapshot':backupMode);setState(next);setBackupNotice('导入完成。若备份包含版本选择，请重新打开工作台查看。')}else if(persist(preview.next))setBackupNotice(`导入完成：新增 ${preview.newAssessments} 条自评记录、${preview.newPractice} 条自由练习、${preview.newDictations} 条默写。`);setPreview(null);setBackupRaw('');setError('')}catch(err){setError('无法导入：'+err.message)}}

  function checkDictation(){try{if(!draft.trim())throw Error('请先输入默写内容');setDictation(compare(verse.text,draft));setError('')}catch(e){setError(e.message)}}
  function saveDictation(){const record={date:new Date().toISOString(),answer:draft,distance:dictation.distance,total:dictation.total,passageId:verse.id,passageNumber:verse.number};if(persist({...state,dictations:[...state.dictations,record]}))setDictation(null)}
  function undo(){if(persist(undoAssessment(state))){setFeedback('');setReveal(true);setPage('practice')}}
  const todaySummary=()=>h(React.Fragment,null,h('h2',null,'今日学习进度'),h('p',{className:'qh-today-count'},`已完成 ${doneCount} / 今日安排 ${totalCount} 条`),h('progress',{className:'qh-progress',value:doneCount,max:Math.max(totalCount,1),'aria-label':'今日学习进度'}),h('p',{className:'qh-today-breakdown'},`今日新背 ${tasks.newIds.length} 条 · 今日到期复习 ${tasks.reviewIds.length} 条 · 待重练 ${retryIds.size} 条`),h('p',{className:'qh-dictation-note'},'完成今日练习不等于已经熟练掌握。'),tasks.needsWork.size>0&&h('p',{className:'qh-dictation-note'},`${tasks.needsWork.size} 条今日练习结束，仍需巩固，明天继续复习。`));
  const content=page==='workspace'?h('main',{className:'qh-workspace'},h('p',{className:'qh-eyebrow'},'个人学习工作台'),h('h1',null,'岐黄研习台'),h('p',{className:'qh-intro'},'经典学习与 AI 研习'),h('section',{className:'qh-today'},todaySummary(),hasActiveDaily&&button('继续今日学习',begin,{className:'primary'}),state.lastPassage&&h('p',null,`最近学习：第 ${passages.find(p=>p.id===state.lastPassage)?.number||'—'} 条`),button('进入经典背诵',()=>setPage('classic'),{className:'primary'})),h('div',{className:'qh-modules'},h('section',{className:'qh-module'},h('h2',null,'经典背诵'),h('p',null,'阅读、背诵与复习《伤寒论》。')),h('section',{className:'qh-module'},h('h2',null,'中药记忆'),h('p',null,'中药知识记忆与复习。'),h('span',{className:'qh-status'},'开发中')),h('section',{className:'qh-module'},h('h2',null,'AI 医家研习'),h('p',null,'学习医家观点与经典资料。'),h('span',{className:'qh-status'},'开发中')),h('section',{className:'qh-module'},h('h2',null,'我的学习'),h('p',null,'查看学习记录和备份。'),button('查看学习记录',()=>{setRecordOrigin('workspace');setPage('backup')})))):page==='classic'?h('main',null,button('← 返回工作台',()=>setPage('workspace')),h('p',{className:'qh-eyebrow'},'经典背诵'),h('div',{className:'qh-top'},h('h1',null,'伤寒论'),button('学习设置',()=>{setGoalsDraft(state.settings);setPage('settings')})),h('p',null,`当前篇章：${(passages.find(p=>p.id===state.lastPassage)||passages[0])?.chapterTitle||chapter}`),h('p',null,state.lastPassage?`最近学习：第 ${passages.find(p=>p.id===state.lastPassage)?.number||'—'} 条`:'最近学习：尚未开始'),h('section',{className:'qh-today'},todaySummary(),h('details',null,h('summary',null,'查看今日条目'),h('p',null,`新背：${tasks.newIds.length?tasks.newIds.map(id=>`第 ${passages.find(p=>p.id===id).number} 条${retryIds.has(id)?'（待重练）':tasks.done.has(id)?'（已完成）':''}`).join('、'):'暂无'}`),h('p',null,`复习：${tasks.reviewIds.length?tasks.reviewIds.map(id=>`第 ${passages.find(p=>p.id===id).number} 条${retryIds.has(id)?'（待重练）':tasks.done.has(id)?'（已完成）':''}`).join('、'):'暂无到期复习'}`)),hasActiveDaily?button(tasks.assessed.size||[session,state.parkedSession].some(q=>q?.mode==='daily'&&q.day===day&&!q.completed)?'继续今日学习':'开始今日学习',begin,{className:'primary'}):h('p',null,tasks.done.size?'今日任务已完成，可以到目录继续学习。':'今天没有安排学习任务，可以到目录自主学习。')),h('p',null,`已学习 ${new Set(state.reviews.map(x=>x.passageId)).size} / ${passages.length} 条`),h('progress',{className:'qh-progress',value:new Set(state.reviews.map(x=>x.passageId)).size,max:passages.length,'aria-label':'经典学习进度'}),h('p',{className:'qh-dictation-note'},'已学习表示至少正式练习过一次，不代表已经熟练掌握。'),new Set(state.reviews.map(x=>x.passageId)).size===passages.length&&h('p',null,`已学完当前收录的 ${passages.length} 条，仍可继续复习。`),button('顺序背诵',()=>setPage('catalog')),button('章节目录',()=>setPage('catalog')),button('随机抽背',()=>setPage('random')),state.lastPassage&&button('继续上次学习',resumeLast),button('学习记录',()=>{setRecordOrigin('classic');setPage('backup')})):
   page==='random'?h('main',null,button('← 返回经典背诵',()=>setPage('classic')),h('h1',null,'随机抽背'),h('p',null,'自由练习不会修改正式复习计划。'),h('fieldset',{className:'qh-random'},h('legend',null,'选择抽取范围'),...[["learned","从已学条文抽取"],["chapter","按章节抽取"],["all","全书随机抽背"]].map(([value,label])=>h('label',{key:value},h('input',{type:'radio',name:'random-scope',value,checked:randomScope===value,onChange:()=>setRandomScope(value)}),label)),randomScope==='chapter'&&h('label',null,'选择章节',h('select',{value:randomChapter||groups[0]?.id,onChange:e=>setRandomChapter(e.target.value)},...groups.map(g=>h('option',{key:g.id,value:g.id},g.title)))),h('label',null,'抽取数量',h('select',{value:randomCount,onChange:e=>setRandomCount(Number(e.target.value))},...Array.from({length:10},(_,i)=>h('option',{key:i+1,value:i+1},`${i+1} 条`))))),button('开始随机抽背',()=>startRandom(randomScope==='all'?passages:randomScope==='chapter'?(groups.find(g=>g.id===(randomChapter||groups[0]?.id))?.verses||[]):passages.filter(v=>state.reviews.some(r=>r.passageId===v.id)),randomCount),{className:'primary'})):
   page==='catalog'?h('main',null,button('← 返回经典背诵',()=>setPage('classic')),h('h1',null,'章节目录'),h('p',{className:'qh-dictation-note'},'选择条文开始顺序背诵；自由练习不影响正式复习计划。'),h('p',null,`已学习 ${new Set(state.reviews.map(r=>r.passageId)).size} / ${passages.length} 条`),h('label',null,h('input',{type:'checkbox',checked:showCatalogPreview,onChange:e=>setShowCatalogPreview(e.target.checked)}),'显示原文预览'),...groups.map(g=>h('details',{key:g.id,open:groups.length===1?true:undefined,className:'qh-chapter'},h('summary',null,`${g.title} · ${g.verses.length} 条`),...g.verses.map(v=>{const latest=state.reviews.filter(r=>r.passageId===v.id).sort((a,b)=>b.day.localeCompare(a.day))[0];const dueDate=latest&&reviewDue(latest);const due=dueDate&&dueDate<=day;const retry=retryIds.has(v.id);return h('div',{key:v.id,className:'qh-row'},h('div',null,button(`第 ${v.number} 条`,()=>selectVerse(v.id)),showCatalogPreview&&h('p',null,v.text.slice(0,35)+(v.text.length>35?'…':''))),h('span',null,retry?'待重练':due?'待复习':latest?'已学习':'未学习',latest&&h('small',{className:'qh-review-detail'},`${{remembered:'记住了',uncertain:'有点模糊',forgot:'不记得'}[latest.rating]} · ${dueDate} 复习`)))})))):
   page==='backup'?h('main',null,button(recordOrigin==='workspace'?'← 返回工作台':'← 返回经典背诵',()=>setPage(recordOrigin)),h('h1',null,'记录与备份'),h('p',null,'学习记录默认保存在当前设备的 Harness 本地存储中。建议定期导出备份，尤其是在更新、卸载插件或更换设备之前。'),h('p',null,`正式自评 ${(state.assessmentHistory||[]).length} 次 · 自由练习 ${(state.practiceHistory||[]).length} 次 · 默写 ${state.dictations.length} 次`),h('details',null,h('summary',null,'查看自评记录'),...(state.assessmentHistory||[]).slice().reverse().slice(0,50).map(x=>h('p',{key:x.id},`${x.day} · 第 ${passages.find(p=>p.id===x.passageId)?.number||'—'} 条 · ${{remembered:'记住了',uncertain:'有点模糊',forgot:'不记得'}[x.rating]}`))),h('details',null,h('summary',null,'查看自由练习记录'),...(state.practiceHistory||[]).slice().reverse().slice(0,50).map(x=>h('p',{key:x.id},`${x.day} · 第 ${passages.find(p=>p.id===x.passageId)?.number||'—'} 条 · ${{remembered:'记住了',uncertain:'有点模糊',forgot:'不记得'}[x.rating]}`))),h('details',null,h('summary',null,'查看默写记录'),...state.dictations.slice().reverse().slice(0,50).map((x,i)=>h('p',{key:i},`${x.date} · 第 ${x.passageNumber||'—'} 条 · 差异 ${x.distance} 处 · ${x.answer}`))),button(WorkspaceBackup?'导出完整备份':'导出备份',()=>{try{const raw=WorkspaceBackup?WorkspaceBackup.export():exportStudy(state,corpusId);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));a.download='qihuang-study.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}catch(e){setError('无法导出：'+e.message)}},{disabled:readOnly&&!WorkspaceBackup}),WorkspaceBackup&&h('fieldset',null,h('legend',null,'导入方式'),...[["merge","合并记录"],["restore","完整恢复"]].map(([value,label])=>h('label',{key:value},h('input',{type:'radio',name:'backup-mode',checked:backupMode===value,onChange:()=>changeBackupMode(value)}),label)),h('p',{className:'qh-dictation-note'},'合并保留现有设置和记录；完整恢复会替换备份涉及的版本，并先创建本地快照。')),h('label',null,'选择备份预览',h('input',{type:'file',accept:'.json,application/json',onChange:readBackup})),preview&&h('section',null,preview.snapshot?h('p',null,'将恢复上一次操作前的本地数据，并为当前状态创建新的快照。'):preview.workspace?h('p',null,`包含：${preview.versions.join('、')||'无学习记录'}；正式自评 ${preview.assessments} 次、自由练习 ${preview.practice} 次、默写 ${preview.dictations} 条。${preview.unverified?`另有 ${preview.unverified} 份来源未核实的旧记录，仅原样保存，不能自动匹配条文。`:''}${backupMode==='restore'?'将恢复对应版本的学习状态，并先创建本地快照。':'将合并记录，保留现有设置。'}`):h('p',null,`旧版备份将新增 ${preview.newAssessments} 条自评记录、${preview.newPractice} 条自由练习、${preview.newDictations} 条默写；${preview.restoreSettings?'恢复备份设置':'保留当前设置'}${preview.restoreSession?'和未完成任务':''}。`),button(preview.snapshot?'确认恢复本地快照':preview.workspace&&backupMode==='restore'?'确认完整恢复':'确认合并',applyBackup),button('取消',()=>{setPreview(null);setBackupRaw('')})),WorkspaceBackup&&button('恢复上一次本地快照',()=>{try{WorkspaceBackup.snapshot();setPreview({workspace:true,snapshot:true});setBackupRaw('');setError('')}catch(err){setError('无法恢复：'+err.message)}}),h('p',{role:'status'},backupNotice)):
   page==='settings'?h('main',null,button('← 返回经典背诵',()=>setPage('classic')),h('h1',null,'学习设置'),...[["newCount","每天最多新背","每天最多安排多少条从未正式学习的条文。"],["reviewCount","每天最多复习","每天最多安排多少条已到期的复习，不包括待重练。"]].map(([key,label,description])=>h('section',{key},h('h2',null,label),h('p',null,description),h('div',null,button('−',()=>setGoalsDraft({...goalsDraft,[key]:Math.max(0,goalsDraft[key]-1)}),{'aria-label':`减少${label}`,disabled:goalsDraft[key]<=0}),h('span',{'aria-live':'polite'},`${goalsDraft[key]} 条`),button('+',()=>setGoalsDraft({...goalsDraft,[key]:Math.min(20,goalsDraft[key]+1)}),{'aria-label':`增加${label}`,disabled:goalsDraft[key]>=20})))),h('p',{className:'qh-dictation-note'},'系统会先安排已到期的复习，再安排新条文；实际数量取决于当天的学习情况。记不住的条文可能在当天再次出现。'),button('保存设置',()=>{if(persist(updateGoals(state,{newCount:goalsDraft.newCount,reviewCount:goalsDraft.reviewCount},passages)))setPage('classic')},{className:'primary'}),EditionControl&&h(EditionControl),corpusId!=='builtin'&&h('p',null,'条文整理：',h('a',{href:'https://www.xiaohongshu.com/user/profile/648718c800000000120373b3',target:'_blank',rel:'noreferrer'},'柴芩夏参草'))):
   !verse?h('main',null,h('h1',null,['manual','random'].includes(session?.mode)?'本次练习已完成':'今日任务已完成'),h('p',null,['manual','random'].includes(session?.mode)?'可以返回首页继续今日任务，或从目录选择条文。':'完成今日练习不代表已经熟练掌握。你可以回到目录继续学习。'),feedback&&session?.undo&&button('撤销上次评价',undo),button('章节目录',()=>setPage('catalog')),button('返回经典背诵',()=>setPage('classic'))):
   h('main',null,h('div',{className:'qh-top'},button('← 返回经典背诵',()=>setPage('classic')),h('span',null,session.mode==='daily'?`今日练习 · 本轮第 ${session.index+1} 次 / 当前共 ${session.queue.length} 次 · ${{new:'新背',review:'到期复习',retry:'再次练习'}[task.kind]}`:`${session.mode==='random'?'随机抽背':'顺序背诵'} · 第 ${session.index+1} 次 / 当前共 ${session.queue.length} 次`)),h('p',{className:'qh-eyebrow'},`伤寒论 · ${verse.chapterTitle||chapter}`),h('h1',null,`第 ${verse.number} 条${verse.excerpt?' · 节选':''}`),h('section',{className:'qh-reading'},h('p',null,reveal?verse.text:verse.text.replace(/([，,])[\s\S]*/u,'$1……')),!reveal&&h('div',{className:'qh-reveal-actions'},button('显示原文',()=>setReveal(true),{className:'primary'}))),h('section',{className:'qh-ai-entry'},button('AI 伴学',()=>setAiOpen(true)),aiOpen&&(CompanionPanel?h(CompanionPanel,{key:corpusId+':'+verse.id,sessionKey:corpusId+':'+verse.id,sessionRegistry:aiSessions,passages,verse,chapter,onClose:()=>setAiOpen(false)}):h('p',null,'独立预览不提供 Harness AI 伴学，请在 Harness 插件中使用。'))),reveal&&h('section',null,h('h2',null,'这一条记得怎么样？'),h('div',{className:'qh-ratings'},button('不记得',()=>assess('forgot')),button('有点模糊',()=>assess('uncertain')),button('记住了',()=>assess('remembered'),{className:'primary'}))),h('details',{className:'qh-dictation',key:verse.id},h('summary',null,'练习默写（可选）'),h('p',{className:'qh-dictation-note'},reveal?'已显示原文：此时为对照练习。':'默写时原文保持隐藏，检查后显示对照。'),h('label',null,'默写内容',h('textarea',{value:draft,onChange:e=>{setDraft(e.target.value);setDictation(null)}})),button('检查默写',checkDictation),button('清空',()=>{setDraft('');setDictation(null)}),dictation&&h('div',{className:'qh-dictation-result'},h('p',null,`漏字 ${dictation.items.filter(x=>x.type==='漏字').length} · 错字 ${dictation.items.filter(x=>x.type==='错字').length} · 多字 ${dictation.items.filter(x=>x.type==='多字').length}`),h('p',{className:'qh-dictation-note'},'标点和空格不计，简繁字按原文比较；结果供自行核对。'),h('p',null,...dictation.items.map((x,i)=>h('span',{key:i,className:x.type==='正确'?undefined:'qh-diff-mark'},x.type==='正确'?x.actual:`【${x.type}：${x.expected||''}${x.actual?'→'+x.actual:''}】`))),!reveal&&h('p',null,'原文：',verse.text),h('p',null,'你的输入：',draft),button('保存默写结果',saveDictation))),feedback&&session.undo&&button('撤销上次评价',undo),session.mode==='daily'&&h('p',{className:'qh-dictation-note'},'完成自评后，将自动进入今日计划的下一项。'),h('div',{className:'qh-top'},button('← 上一条',()=>selectVerse(passages[passages.indexOf(verse)-1].id),{disabled:session.mode==='random'||passages.indexOf(verse)===0||passages[passages.indexOf(verse)-1]?.chapterId!==verse.chapterId}),h('span',{className:'qh-nav-progress'},`本轮第 ${session.index+1} 次 / 当前共 ${session.queue.length} 次`),button('下一条 →',()=>selectVerse(passages[passages.indexOf(verse)+1].id),{disabled:session.mode!=='manual'||passages.indexOf(verse)===passages.length-1||passages[passages.indexOf(verse)+1]?.chapterId!==verse.chapterId,title:session.mode==='daily'?'请先自评，系统会进入下一项':''})),button('返回目录',()=>setPage('catalog')));
  return h('div',{className:'qh-study',ref:top},error&&h('p',{role:'alert'},error),feedback&&h('p',{role:'status'},feedback),content);
 };
}

function parsePdfCorpus(raw){
 if(new TextEncoder().encode(raw).length>2000000)throw Error('文件过大');
 const doc=JSON.parse(raw);
 if(!doc||doc.format!=='qihuang-local-pdf'||doc.version!==1||!/^[a-f0-9]{64}$/.test(doc.pdfSha256)||typeof doc.pdfFile!=='string'||doc.pdfFile.length>200||!Number.isInteger(doc.pages)||doc.pages<1||doc.pages>10000||!Array.isArray(doc.chapters)||!doc.chapters.length||!Array.isArray(doc.issues)||doc.issues.length)throw Error('数据格式不正确或存在待核对内容');
 const ids=new Set(),chapterIds=new Set(),numbers=new Set(),verses=[];
 for(const c of doc.chapters){
  if(!c||typeof c.id!=='string'||!/^pdf-chapter-\d+$/.test(c.id)||chapterIds.has(c.id)||typeof c.title!=='string'||!c.title||c.title.length>200||!Number.isInteger(c.start)||!Number.isInteger(c.end)||!Array.isArray(c.verses)||c.verses.length!==c.end-c.start+1)throw Error('章节格式错误');chapterIds.add(c.id);
  for(const v of c.verses){
   if(!v||!Number.isInteger(v.number)||v.number!==c.start+verses.filter(x=>x.chapterId===c.id).length||v.id!==`pdf-shanghan-${String(v.number).padStart(3,'0')}`||ids.has(v.id)||numbers.has(v.number)||v.chapterId!==c.id||typeof v.text!=='string'||!v.text.trim()||v.text.length>10000||!Array.isArray(v.pdfPages)||!v.pdfPages.length||!v.pdfPages.every(n=>Number.isInteger(n)&&n>=1&&n<=doc.pages))throw Error('条文编号、正文或页码无效');
   ids.add(v.id);numbers.add(v.number);verses.push({id:v.id,bookId:'shanghanlun',chapterId:c.id,chapterTitle:c.title,number:v.number,verseNumber:String(v.number),text:v.text,keywords:[],pdfPages:v.pdfPages,pdfFile:doc.pdfFile,source:doc.pdfFile,edition:`本地 PDF · ${doc.pdfSha256.slice(0,12)}`});
  }
 }
 return {id:doc.pdfSha256,filename:doc.pdfFile,passages:verses,chapters:doc.chapters.map(({id,title,start,end})=>({id,title,start,end}))};
}

// 整理：柴芩夏参草。经用户确认，可用于免费插件及付费定制；详见 docs/pdf-data-audit.md。
const bundledPdfRaw = "{\n  \"format\": \"qihuang-local-pdf\",\n  \"version\": 1,\n  \"title\": \"伤寒论\",\n  \"pdfFile\": \"《伤寒论》条文.pdf\",\n  \"pdfSha256\": \"2e9494f3b6debae6503b4c49f5ac4f0e1aedba7be7eba170193bdd428587175c\",\n  \"pages\": 34,\n  \"chapters\": [\n    {\n      \"id\": \"pdf-chapter-01\",\n      \"title\": \"辨太阳病脉证并治上\",\n      \"start\": 1,\n      \"end\": 30,\n      \"verses\": [\n        {\n          \"id\": \"pdf-shanghan-001\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 1,\n          \"text\": \"太阳之为病，脉浮，头项强痛而恶寒。\",\n          \"pdfPages\": [\n            1\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-002\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 2,\n          \"text\": \"太阳病，发热，汗出，恶风，脉缓者，名为中风。\",\n          \"pdfPages\": [\n            1\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-003\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 3,\n          \"text\": \"太阳病，或已发热，或未发热，必恶寒，体痛，呕逆，脉阴阳俱紧者，名为伤寒。\",\n          \"pdfPages\": [\n            1\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-004\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 4,\n          \"text\": \"伤寒一日，太阳受之，脉若静者，为不传；颇欲吐，若躁烦，脉数急者，为传也。\",\n          \"pdfPages\": [\n            1\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-005\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 5,\n          \"text\": \"伤寒二三日，阳明、少阳证不见者，为不传也。\",\n          \"pdfPages\": [\n            1\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-006\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 6,\n          \"text\": \"太阳病，发热而渴，不恶寒者，为温病。若发汗已，身灼热者，名为风温。风温为病，脉阴阳俱浮，自汗出，身重，多眠睡，鼻息必鼾，语言难出。若被下者，小便不利，直视失溲；若被火者，微发黄色，剧则如惊痫，时瘛疭，若火熏之。一逆尚引日，再逆促命期。\",\n          \"pdfPages\": [\n            1\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-007\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 7,\n          \"text\": \"病有发热恶寒者，发于阳也；无热恶寒者，发于阴也。发于阳，七日愈；发于阴，六日愈。以阳数七，阴数六故也。\",\n          \"pdfPages\": [\n            1\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-008\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 8,\n          \"text\": \"太阳病，头痛至七日以上自愈者，以行其经尽故也。若欲作再经者，针足阳明，使经不传则愈。\",\n          \"pdfPages\": [\n            1\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-009\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 9,\n          \"text\": \"太阳病，欲解时，从巳至未上。\",\n          \"pdfPages\": [\n            1\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-010\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 10,\n          \"text\": \"风家，表解而不了了者，十二日愈。\",\n          \"pdfPages\": [\n            1\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-011\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 11,\n          \"text\": \"病人身大热，反欲得衣者，热在皮肤，寒在骨髓也；身大寒，反不欲近衣者，寒在皮肤，热在骨髓也。\",\n          \"pdfPages\": [\n            1\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-012\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 12,\n          \"text\": \"太阳中风，阳浮而阴弱。阳浮者，热自发；阴弱者，汗自出。啬啬恶寒，淅淅恶风，翕翕发热，鼻鸣干呕者，桂枝汤主之。\",\n          \"pdfPages\": [\n            2\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-013\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 13,\n          \"text\": \"太阳病，头痛，发热，汗出，恶风，桂枝汤主之。\",\n          \"pdfPages\": [\n            2\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-014\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 14,\n          \"text\": \"太阳病，项背强几几，反汗出恶风者，桂枝加葛根汤主之。\",\n          \"pdfPages\": [\n            2\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-015\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 15,\n          \"text\": \"太阳病，下之后，其气上冲者，可与桂枝汤，方用前法。若不上冲者，不得与之。\",\n          \"pdfPages\": [\n            2\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-016\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 16,\n          \"text\": \"太阳病三日，已发汗，若吐，若下，若温针，仍不解者，此为坏病，桂枝不中与之也。观其脉证，知犯何逆，随证治之。桂枝本为解肌，若其人脉浮紧，发热汗不出者，不可与之也。常须识此，勿令误也。\",\n          \"pdfPages\": [\n            2\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-017\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 17,\n          \"text\": \"若酒客病，不可与桂枝汤，得之则呕，以酒客不喜甘故也。\",\n          \"pdfPages\": [\n            2\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-018\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 18,\n          \"text\": \"喘家，作桂枝汤，加厚朴、杏子佳。\",\n          \"pdfPages\": [\n            2\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-019\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 19,\n          \"text\": \"凡服桂枝汤吐者，其后必吐脓血也。\",\n          \"pdfPages\": [\n            2\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-020\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 20,\n          \"text\": \"太阳病，发汗，遂漏不止，其人恶风，小便难，四肢微急，难以屈伸者，桂枝加附子汤主之。\",\n          \"pdfPages\": [\n            2\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-021\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 21,\n          \"text\": \"太阳病，下之后，脉促胸满者，桂枝去芍药汤主之。\",\n          \"pdfPages\": [\n            2\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-022\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 22,\n          \"text\": \"若微寒者，桂枝去芍药加附子汤主之。\",\n          \"pdfPages\": [\n            2\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-023\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 23,\n          \"text\": \"太阳病，得之八九日，如疟状，发热恶寒，热多寒少，其人不呕，清便欲自可，一日二三度发。脉微缓者，为欲愈也；脉微而恶寒者，此阴阳俱虚，不可更发汗，更下，更吐也；面色反有热色者，未欲解也，以其不能得小汗出，身必痒，宜桂枝麻黄各半汤。\",\n          \"pdfPages\": [\n            2\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-024\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 24,\n          \"text\": \"太阳病，初服桂枝汤，反烦不解者，先刺风池、风府，却与桂枝汤则愈。\",\n          \"pdfPages\": [\n            2\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-025\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 25,\n          \"text\": \"服桂枝汤，大汗出，脉洪大者，与桂枝汤，如前法。若形似疟，一日再发者，汗出必解，宜桂枝二麻黄一汤。\",\n          \"pdfPages\": [\n            3\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-026\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 26,\n          \"text\": \"服桂枝汤，大汗出后，大烦渴不解，脉洪大者，白虎加人参汤主之。\",\n          \"pdfPages\": [\n            3\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-027\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 27,\n          \"text\": \"太阳病，发热恶寒，热多寒少，脉微弱者，此无阳也，不可发汗，宜桂枝二越婢一汤。\",\n          \"pdfPages\": [\n            3\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-028\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 28,\n          \"text\": \"服桂枝汤，或下之，仍头项强痛，翕翕发热，无汗，心下满微痛，小便不利者，桂枝去桂加茯苓白术汤主之。\",\n          \"pdfPages\": [\n            3\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-029\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 29,\n          \"text\": \"伤寒脉浮，自汗出，小便数，心烦，微恶寒，脚挛急，反与桂枝，欲攻其表，此误也，得之便厥，咽中干，烦躁吐逆者，作甘草干姜汤与之，以复其阳。若厥愈足温者，更作芍药甘草汤与之，其脚即伸。若胃气不和谵语者，少与调胃承气汤。若重发汗，复加烧针者，四逆汤主之。\",\n          \"pdfPages\": [\n            3\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-030\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-01\",\n          \"number\": 30,\n          \"text\": \"问曰：证象阳旦，按法治之而增剧，厥逆，咽中干，两胫拘急而谵语。师曰：言夜半手足当温，两脚当伸。后如师言。何以知此？答曰：寸口脉浮而大，浮为风，大为虚，风则生微热，虚则两胫挛，病形象桂枝，因加附子参其间，增桂令汗出，附子温经，亡阳故也。厥逆，咽中干，烦躁，阳明内结，谵语烦乱，更饮甘草干姜汤，夜半阳气还，两足当热，胫尚微拘急，重与芍药甘草汤，尔乃胫伸，以承气汤微溏，则止其谵语，故知病可愈。\",\n          \"pdfPages\": [\n            3\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        }\n      ]\n    },\n    {\n      \"id\": \"pdf-chapter-02\",\n      \"title\": \"辨太阳病脉证并治中\",\n      \"start\": 31,\n      \"end\": 127,\n      \"verses\": [\n        {\n          \"id\": \"pdf-shanghan-031\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 31,\n          \"text\": \"太阳病，项背强几几，无汗恶风，葛根汤主之。\",\n          \"pdfPages\": [\n            4\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-032\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 32,\n          \"text\": \"太阳与阳明合病者，必自下利，葛根汤主之。\",\n          \"pdfPages\": [\n            4\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-033\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 33,\n          \"text\": \"太阳与阳明合病，不下利但呕者，葛根加半夏汤主之。\",\n          \"pdfPages\": [\n            4\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-034\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 34,\n          \"text\": \"太阳病，桂枝证，医反下之，利遂不止，脉促者，表未解也，喘而汗出者，葛根黄芩黄连汤主之。\",\n          \"pdfPages\": [\n            4\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-035\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 35,\n          \"text\": \"太阳病，头痛发热，身疼腰痛，骨节疼痛，恶风无汗而喘者，麻黄汤主之。\",\n          \"pdfPages\": [\n            4\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-036\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 36,\n          \"text\": \"太阳与阳明合病，喘而胸满者，不可下，宜麻黄汤。\",\n          \"pdfPages\": [\n            4\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-037\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 37,\n          \"text\": \"太阳病，十日以去，脉浮细而嗜卧者，外已解也。设胸满胁痛者，与小柴胡汤。脉但浮者，与麻黄汤。\",\n          \"pdfPages\": [\n            4\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-038\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 38,\n          \"text\": \"太阳中风，脉浮紧，发热恶寒，身疼痛，不汗出而烦躁者，大青龙汤主之。若脉微弱，汗出恶风者，不可服之，服之则厥逆，筋惕肉瞤，此为逆也。\",\n          \"pdfPages\": [\n            4\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-039\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 39,\n          \"text\": \"伤寒脉浮缓，身不疼，但重，乍有轻时，无少阴证者，大青龙汤发之。\",\n          \"pdfPages\": [\n            4\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-040\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 40,\n          \"text\": \"伤寒表不解，心下有水气，干呕发热而咳，或渴，或利，或噎，或小便不利，少腹满，或喘者，小青龙汤主之。\",\n          \"pdfPages\": [\n            4\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-041\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 41,\n          \"text\": \"伤寒心下有水气，咳而微喘，发热不渴。服汤已渴者，此寒去欲解也。小青龙汤主之。\",\n          \"pdfPages\": [\n            4\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-042\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 42,\n          \"text\": \"太阳病，外证未解，脉浮弱者，当以汗解，宜桂枝汤。\",\n          \"pdfPages\": [\n            4\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-043\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 43,\n          \"text\": \"太阳病，下之微喘者，表未解故也，桂枝加厚朴杏子汤主之。\",\n          \"pdfPages\": [\n            4\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-044\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 44,\n          \"text\": \"太阳病，外证未解，不可下也，下之为逆，欲解外者，宜桂枝汤。\",\n          \"pdfPages\": [\n            4\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-045\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 45,\n          \"text\": \"太阳病，先发汗不解，而复下之，脉浮者不愈。浮为在外，而反下之，故令不愈。今脉浮，故在外，当须解外则愈，宜桂枝汤。\",\n          \"pdfPages\": [\n            4\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-046\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 46,\n          \"text\": \"太阳病，脉浮紧，无汗，发热，身疼痛，八九日不解，表证仍在，此当发其汗。服药已微除，其人发烦目瞑，剧者必衄，衄乃解。所以然者，阳气重故也。麻黄汤主之。\",\n          \"pdfPages\": [\n            5\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-047\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 47,\n          \"text\": \"太阳病，脉浮紧，发热身无汗，自衄者愈。\",\n          \"pdfPages\": [\n            5\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-048\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 48,\n          \"text\": \"二阳并病，太阳初得病时，发其汗，汗先出不彻，因转属阳明，续自微汗出，不恶寒。若太阳病证不罢者，不可下，下之为逆，如此可小发汗。设面色缘缘正赤者，阳气怫郁在表，当解之熏之。若发汗不彻，不足言阳气怫郁不得越，当汗不汗，其人躁烦，不知痛处，乍在腹中，乍在四肢，按之不可得，其人短气，但坐以汗出不彻故也，更发汗则愈。何以知汗出不彻？以脉涩故知也。\",\n          \"pdfPages\": [\n            5\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-049\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 49,\n          \"text\": \"脉浮数者，法当汗出而愈。若下之，身重心悸者，不可发汗，当自汗出乃解。所以然者，尺中脉微，此里虚，须表里实，津液自和，便自汗出愈。\",\n          \"pdfPages\": [\n            5\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-050\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 50,\n          \"text\": \"脉浮紧者，法当身疼痛，宜以汗解之。假令尺中迟者，不可发汗。何以知然？以荣气不足，血少故也。\",\n          \"pdfPages\": [\n            5\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-051\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 51,\n          \"text\": \"脉浮者，病在表，可发汗，宜麻黄汤。\",\n          \"pdfPages\": [\n            5\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-052\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 52,\n          \"text\": \"脉浮而数者，可发汗，宜麻黄汤。\",\n          \"pdfPages\": [\n            5\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-053\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 53,\n          \"text\": \"病常自汗出者，此为荣气和，荣气和者，外不谐，以卫气不共荣气谐和故尔。以荣行脉中，卫行脉外。复发其汗，荣卫和则愈。宜桂枝汤。\",\n          \"pdfPages\": [\n            5\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-054\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 54,\n          \"text\": \"病人脏无他病，时发热，自汗出，而不愈者，此卫气不和也。先其时发汗则愈，宜桂枝汤。\",\n          \"pdfPages\": [\n            5\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-055\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 55,\n          \"text\": \"伤寒脉浮紧，不发汗，因致衄者，麻黄汤主之。\",\n          \"pdfPages\": [\n            5\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-056\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 56,\n          \"text\": \"伤寒不大便六七日，头痛有热者，与承气汤。其小便清者，知不在里，仍在表也，当须发汗。若头痛者必衄，宜桂枝汤。\",\n          \"pdfPages\": [\n            5\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-057\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 57,\n          \"text\": \"伤寒发汗已解，半日许复烦，脉浮数者，可更发汗，宜桂枝汤。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-058\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 58,\n          \"text\": \"凡病若发汗、若吐、若下、若亡血、亡津液，阴阳自和者，必自愈。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-059\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 59,\n          \"text\": \"大下之后，复发汗，小便不利者，亡津液故也，勿治之，得小便利，必自愈。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-060\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 60,\n          \"text\": \"下之后，复发汗，必振寒，脉微细。所以然者，以内外俱虚故也。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-061\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 61,\n          \"text\": \"下之后，复发汗，昼日烦躁不得眠，夜而安静，不呕，不渴，无表证，脉沉微，身无大热者，干姜附子汤主之。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-062\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 62,\n          \"text\": \"发汗后，身疼痛，脉沉迟者，桂枝加芍药生姜各一两人参三两新加汤主之。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-063\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 63,\n          \"text\": \"发汗后，不可更行桂枝汤，汗出而喘，无大热者，可与麻黄杏仁甘草石膏汤。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-064\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 64,\n          \"text\": \"发汗过多，其人叉手自冒心，心下悸，欲得按者，桂枝甘草汤主之。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-065\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 65,\n          \"text\": \"发汗后，其人脐下悸者，欲作奔豚，茯苓桂枝甘草大枣汤主之。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-066\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 66,\n          \"text\": \"发汗后，腹胀满者，厚朴生姜半夏甘草人参汤主之。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-067\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 67,\n          \"text\": \"伤寒若吐、若下后，心下逆满，气上冲胸，起则头眩，脉沉紧，发汗则动经，身为振振摇者，茯苓桂枝白术甘草汤主之。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-068\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 68,\n          \"text\": \"发汗，病不解，反恶寒者，虚故也，芍药甘草附子汤主之。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-069\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 69,\n          \"text\": \"发汗，若下之，病仍不解，烦躁者，茯苓四逆汤主之。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-070\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 70,\n          \"text\": \"发汗后，恶寒者，虚故也。不恶寒，但热者，实也。当和胃气，与调胃承气汤。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-071\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 71,\n          \"text\": \"太阳病，发汗后，大汗出，胃中干，烦躁不得眠，欲得饮水者，少少与饮之，令胃气和则愈。若脉浮，小便不利，微热消渴者，五苓散主之。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-072\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 72,\n          \"text\": \"发汗已，脉浮数烦渴者，五苓散主之。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-073\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 73,\n          \"text\": \"伤寒，汗出而渴者，五苓散主之。不渴者，茯苓甘草汤主之。\",\n          \"pdfPages\": [\n            6\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-074\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 74,\n          \"text\": \"中风发热，六七日不解而烦，有表里证，渴欲饮水，水入则吐者，名曰水逆，五苓散主之。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-075\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 75,\n          \"text\": \"未持脉时，病人手叉自冒心，师因教试令咳而不咳者，此必两耳聋无闻也。所以然者，以重发汗，虚，故如此。发汗后，饮水多必喘，以水灌之亦喘。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-076\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 76,\n          \"text\": \"发汗后，水药不得入口为逆，若更发汗，必吐下不止。发汗吐下后，虚烦不得眠，若剧者，必反复颠倒，心中懊憹，栀子豉汤主之；若少气者，栀子甘草豉汤主之；若呕者，栀子生姜豉汤主之。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-077\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 77,\n          \"text\": \"发汗，若下之，而烦热胸中窒者，栀子豉汤主之。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-078\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 78,\n          \"text\": \"伤寒五六日，大下之后，身热不去，心中结痛者，未欲解也，栀子豉汤主之。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-079\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 79,\n          \"text\": \"伤寒下后，心烦腹满，卧起不安者，栀子厚朴汤主之。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-080\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 80,\n          \"text\": \"伤寒，医以丸药大下之，身热不去，微烦者，栀子干姜汤主之。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-081\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 81,\n          \"text\": \"凡用栀子汤，病人旧微溏者，不可与服之。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-082\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 82,\n          \"text\": \"太阳病发汗，汗出不解，其人仍发热，心下悸，头眩，身瞤动，振振欲擗地者，真武汤主之。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-083\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 83,\n          \"text\": \"咽喉干燥者，不可发汗。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-084\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 84,\n          \"text\": \"淋家不可发汗，发汗必便血。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-085\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 85,\n          \"text\": \"疮家，虽身疼痛，不可发汗，汗出则痉。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-086\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 86,\n          \"text\": \"衄家不可发汗，汗出必额上陷，脉急紧，直视不能眴，不得眠。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-087\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 87,\n          \"text\": \"亡血家不可发汗，发汗则寒栗而振。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-088\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 88,\n          \"text\": \"汗家重发汗，必恍惚心乱，小便已阴疼，与禹余粮丸。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-089\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 89,\n          \"text\": \"病人有寒，复发汗，胃中冷，必吐蛔。\",\n          \"pdfPages\": [\n            7\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-090\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 90,\n          \"text\": \"本发汗，而复下之，此为逆也；若先发汗，治不为逆。本先下之，而反汗之，为逆；若先下之，治不为逆。\",\n          \"pdfPages\": [\n            8\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-091\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 91,\n          \"text\": \"伤寒，医下之，续得下利清谷不止，身疼痛者，急当救里；后身疼痛，清便自调者，急当救表。救里宜四逆汤，救表宜桂枝汤。\",\n          \"pdfPages\": [\n            8\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-092\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 92,\n          \"text\": \"病发热头痛，脉反沉，若不差，身体疼痛，当救其里，四逆汤方。\",\n          \"pdfPages\": [\n            8\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-093\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 93,\n          \"text\": \"太阳病，先下而不愈，因复发汗，以此表里俱虚，其人因致冒，冒家汗出自愈。所以然者，汗出表和故也。里未和，然后复下之。\",\n          \"pdfPages\": [\n            8\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-094\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 94,\n          \"text\": \"太阳病未解，脉阴阳俱停，必先振栗汗出而解。但阳脉微者，先汗出而解。但阴脉微者，下之而解。若欲下之，宜调胃承气汤。\",\n          \"pdfPages\": [\n            8\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-095\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 95,\n          \"text\": \"太阳病，发热汗出者，此为荣弱卫强，故使汗出，欲救邪风者，宜桂枝汤。\",\n          \"pdfPages\": [\n            8\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-096\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 96,\n          \"text\": \"伤寒五六日中风，往来寒热，胸胁苦满，嘿嘿不欲饮食，心烦喜呕，或胸中烦而不呕，或渴，或腹中痛，或胁下痞硬，或心下悸、小便不利，或不渴、身有微热，或咳者，小柴胡汤主之。\",\n          \"pdfPages\": [\n            8\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-097\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 97,\n          \"text\": \"血弱气尽，腠理开，邪气因入，与正气相搏，结于胁下。正邪分争，往来寒热，休作有时，嘿嘿不欲饮食，脏腑相连，其痛必下，邪高痛下，故使呕也，小柴胡汤主之。服柴胡汤已，渴者，属阳明，以法治之。\",\n          \"pdfPages\": [\n            8\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-098\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 98,\n          \"text\": \"得病六七日，脉迟浮弱，恶风寒，手足温，医二三下之，不能食，而胁下满痛，面目及身黄，颈项强，小便难者，与柴胡汤，后必下重；本渴饮水而呕者，柴胡汤不中与也，食谷者哕。\",\n          \"pdfPages\": [\n            8\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-099\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 99,\n          \"text\": \"伤寒四五日，身热恶风，颈项强，胁下满，手足温而渴者，小柴胡汤主之。\",\n          \"pdfPages\": [\n            8\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-100\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 100,\n          \"text\": \"伤寒，阳脉涩，阴脉弦，法当腹中急痛，先与小建中汤，不差者，小柴胡汤主之。\",\n          \"pdfPages\": [\n            8\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-101\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 101,\n          \"text\": \"伤寒中风，有柴胡证，但见一证便是，不必悉具。凡柴胡汤病证而下之，若柴胡证不罢者，复与柴胡汤，必蒸蒸而振，却复发热汗出而解。\",\n          \"pdfPages\": [\n            9\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-102\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 102,\n          \"text\": \"伤寒二三日，心中悸而烦者，小建中汤主之。\",\n          \"pdfPages\": [\n            9\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-103\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 103,\n          \"text\": \"太阳病，过经十余日，反二三下之，后四五日，柴胡证仍在者，先与小柴胡。呕不止，心下急，郁郁微烦者，为未解也，与大柴胡汤下之则愈。\",\n          \"pdfPages\": [\n            9\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-104\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 104,\n          \"text\": \"伤寒十三日不解，胸胁满而呕，日晡所发潮热，已而微利，此本柴胡证，下之以不得利，今反利者，知医以丸药下之，此非其治也。潮热者，实也，先宜服小柴胡汤以解外，后以柴胡加芒硝汤主之。\",\n          \"pdfPages\": [\n            9\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-105\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 105,\n          \"text\": \"伤寒十三日，过经谵语者，以有热也，当以汤下之。若小便利者，大便当硬，而反下利，脉调和者，知医以丸药下之，非其治也。若自下利者，脉当微厥，今反和者，此为内实也，调胃承气汤主之。\",\n          \"pdfPages\": [\n            9\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-106\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 106,\n          \"text\": \"太阳病不解，热结膀胱，其人如狂，血自下，下者愈。其外不解者，尚未可攻，当先解其外；外解已，但少腹急结者，乃可攻之，宜桃核承气汤。\",\n          \"pdfPages\": [\n            9\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-107\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 107,\n          \"text\": \"伤寒八九日，下之，胸满烦惊，小便不利，谵语，一身尽重，不可转侧者，柴胡加龙骨牡蛎汤主之。\",\n          \"pdfPages\": [\n            9\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-108\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 108,\n          \"text\": \"伤寒，腹满谵语，寸口脉浮而紧，此肝乘脾也，名曰纵，刺期门。\",\n          \"pdfPages\": [\n            9\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-109\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 109,\n          \"text\": \"伤寒发热，啬啬恶寒，大渴欲饮水，其腹必满，自汗出，小便利，其病欲解，此肝乘肺也，名曰横，刺期门。\",\n          \"pdfPages\": [\n            9\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-110\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 110,\n          \"text\": \"太阳病，二日反躁，凡熨其背，而大汗出，大热入胃，胃中水竭，躁烦必发谵语。十余日振栗自下利者，此为欲解也。故其汗从腰以下不得汗，欲小便不得，反呕，欲失溲，足下恶风，大便硬，小便当数，而反不数，及不多，大便已，头卓然而痛，其人足心必热，谷气下流故也。\",\n          \"pdfPages\": [\n            9\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-111\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 111,\n          \"text\": \"太阳病中风，以火劫发汗，邪风被火热，血气流溢，失其常度。两阳相熏灼，其身发黄。阳盛则欲衄，阴虚小便难。阴阳俱虚竭，身体则枯燥，但头汗出，剂颈而还，腹满微喘，口干咽烂，或不大便，久则谵语，甚者至哕，手足躁扰，捻衣摸床。小便利者，其人可治。\",\n          \"pdfPages\": [\n            10\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-112\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 112,\n          \"text\": \"伤寒脉浮，医以火迫劫之，亡阳必惊狂，卧起不安者，桂枝去芍药加蜀漆牡蛎龙骨救逆汤主之。\",\n          \"pdfPages\": [\n            10\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-113\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 113,\n          \"text\": \"形作伤寒，其脉不弦紧而弱。弱者必渴，被火必谵语。弱者发热脉浮，解之当汗出愈。\",\n          \"pdfPages\": [\n            10\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-114\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 114,\n          \"text\": \"太阳病，以火熏之，不得汗，其人必躁，到经不解，必清血，名为火邪。\",\n          \"pdfPages\": [\n            10\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-115\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 115,\n          \"text\": \"脉浮热甚，而反灸之，此为实，实以虚治，因火而动，必咽燥吐血。\",\n          \"pdfPages\": [\n            10\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-116\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 116,\n          \"text\": \"微数之脉，慎不可灸，因火为邪，则为烦逆，追虚逐实，血散脉中，火气虽微，内攻有力，焦骨伤筋，血难复也。脉浮，宜以汗解，用火灸之，邪无从出，因火而盛，病从腰以下，必重而痹，名火逆也。欲自解者，必当先烦，烦乃有汗而解。何以知之？脉浮，故知汗出解。\",\n          \"pdfPages\": [\n            10\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-117\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 117,\n          \"text\": \"烧针令其汗，针处被寒，核起而赤者，必发奔豚。气从少腹上冲心者，灸其核上各一壮，与桂枝加桂汤，更加桂二两也。\",\n          \"pdfPages\": [\n            10\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-118\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 118,\n          \"text\": \"火逆下之，因烧针烦躁者，桂枝甘草龙骨牡蛎汤主之。\",\n          \"pdfPages\": [\n            10\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-119\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 119,\n          \"text\": \"太阳伤寒者，加温针必惊也。\",\n          \"pdfPages\": [\n            10\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-120\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 120,\n          \"text\": \"太阳病，当恶寒发热，今自汗出，反不恶寒发热，关上脉细数者，以医吐之过也。一二日吐之者，腹中饥，口不能食；三四日吐之者，不喜糜粥，欲食冷食，朝食暮吐。以医吐之所致也，此为小逆。\",\n          \"pdfPages\": [\n            10\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-121\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 121,\n          \"text\": \"太阳病吐之，但太阳病当恶寒，今反不恶寒，不欲近衣，此为吐之内烦也。\",\n          \"pdfPages\": [\n            10\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-122\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 122,\n          \"text\": \"病人脉数，数为热，当消谷引食，而反吐者，此以发汗，令阳气微，膈气虚，脉乃数也。数为客热，不能消谷，以胃中虚冷，故吐也。\",\n          \"pdfPages\": [\n            11\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-123\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 123,\n          \"text\": \"太阳病，过经十余日，心下温温欲吐，而胸中痛，大便反溏，腹微满，郁郁微烦。先此时自极吐下者，与调胃承气汤。若不尔者，不可与。但欲呕，胸中痛，微溏者，此非柴胡汤证，以呕故知极吐下也。\",\n          \"pdfPages\": [\n            11\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-124\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 124,\n          \"text\": \"太阳病六七日，表证仍在，脉微而沉，反不结胸，其人发狂者，以热在下焦，少腹当硬满，小便自利者，下血乃愈。所以然者，以太阳随经，瘀热在里故也。抵当汤主之。\",\n          \"pdfPages\": [\n            11\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-125\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 125,\n          \"text\": \"太阳病身黄，脉沉结，少腹硬，小便不利者，为无血也。小便自利，其人如狂者，血证谛也，抵当汤主之。\",\n          \"pdfPages\": [\n            11\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-126\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 126,\n          \"text\": \"伤寒有热，少腹满，应小便不利，今反利者，为有血也，当下之，不可余药，宜抵当丸。\",\n          \"pdfPages\": [\n            11\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-127\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-02\",\n          \"number\": 127,\n          \"text\": \"太阳病，小便利者，以饮水多，必心下悸；小便少者，必苦里急也。\",\n          \"pdfPages\": [\n            11\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        }\n      ]\n    },\n    {\n      \"id\": \"pdf-chapter-03\",\n      \"title\": \"辨太阳病脉证并治下\",\n      \"start\": 128,\n      \"end\": 178,\n      \"verses\": [\n        {\n          \"id\": \"pdf-shanghan-128\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 128,\n          \"text\": \"问曰：病有结胸，有脏结，其状何如？答曰：按之痛，寸脉浮，关脉沉，名曰结胸也。\",\n          \"pdfPages\": [\n            12\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-129\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 129,\n          \"text\": \"何为脏结？答曰：如结胸状，饮食如故，时时下利，寸脉浮，关脉小细沉紧，名曰脏结。舌上白胎滑者，难治。\",\n          \"pdfPages\": [\n            12\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-130\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 130,\n          \"text\": \"脏结无阳证，不往来寒热，其人反静，舌上胎滑者，不可攻也。\",\n          \"pdfPages\": [\n            12\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-131\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 131,\n          \"text\": \"病发于阳，而反下之，热入因作结胸；病发于阴，而反下之，因作痞也。所以成结胸者，以下之太早故也。结胸者，项亦强，如柔痉状，下之则和，宜大陷胸丸。\",\n          \"pdfPages\": [\n            12\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-132\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 132,\n          \"text\": \"结胸证，其脉浮大者，不可下，下之则死。\",\n          \"pdfPages\": [\n            12\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-133\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 133,\n          \"text\": \"结胸证悉具，烦躁者亦死。\",\n          \"pdfPages\": [\n            12\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-134\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 134,\n          \"text\": \"太阳病，脉浮而动数，浮则为风，数则为热，动则为痛，数则为虚。头痛发热，微盗汗出，而反恶寒者，表未解也。医反下之，动数变迟，膈内拒痛，胃中空虚，客气动膈，短气躁烦，心中懊憹，阳气内陷，心下因硬，则为结胸，大陷胸汤主之。若不结胸，但头汗出，余处无汗，剂颈而还，小便不利，身必发黄。\",\n          \"pdfPages\": [\n            12\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-135\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 135,\n          \"text\": \"伤寒六七日，结胸热实，脉沉而紧，心下痛，按之石硬者，大陷胸汤主之。\",\n          \"pdfPages\": [\n            12\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-136\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 136,\n          \"text\": \"伤寒十余日，热结在里，复往来寒热者，与大柴胡汤。但结胸，无大热者，此为水结在胸胁也。但头微汗出者，大陷胸汤主之。\",\n          \"pdfPages\": [\n            12\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-137\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 137,\n          \"text\": \"太阳病，重发汗而复下之，不大便五六日，舌上燥而渴，日晡所小有潮热，从心下至少腹硬满，而痛不可近者，大陷胸汤主之。\",\n          \"pdfPages\": [\n            12\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-138\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 138,\n          \"text\": \"小结胸病，正在心下，按之则痛，脉浮滑者，小陷胸汤主之。\",\n          \"pdfPages\": [\n            12\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-139\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 139,\n          \"text\": \"太阳病，二三日，不能卧，但欲起，心下必结，脉微弱者，此本有寒分也。反下之，若利止，必作结胸；未止者，四日复下之，此作协热利也。\",\n          \"pdfPages\": [\n            13\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-140\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 140,\n          \"text\": \"太阳病，下之，其脉促，不结胸者，此为欲解也。脉浮者，必结胸。脉紧者，必咽痛。脉弦者，必两胁拘急。脉细数者，头痛未止。脉沉紧者，必欲呕。脉沉滑者，协热利。脉浮滑者，必下血。\",\n          \"pdfPages\": [\n            13\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-141\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 141,\n          \"text\": \"病在阳，应以汗解之，反以冷水潠之，若灌之，其热被劫不得去，弥更益烦，肉上粟起，意欲饮水，反不渴者，服文蛤散；若不差者，与五苓散。寒实结胸，无热证者，与三物小陷胸汤，白散亦可服。\",\n          \"pdfPages\": [\n            13\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-142\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 142,\n          \"text\": \"太阳与少阳并病，头项强痛，或眩冒，时如结胸，心下痞硬者，当刺大椎第一间，肺俞、肝俞，慎不可发汗；发汗则谵语，脉弦，五六日谵语不止，当刺期门。\",\n          \"pdfPages\": [\n            13\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-143\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 143,\n          \"text\": \"妇人中风，发热恶寒，经水适来，得之七八日，热除而脉迟身凉，胸胁下满，如结胸状，谵语者，此为热入血室也，当刺期门，随其实而取之。\",\n          \"pdfPages\": [\n            13\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-144\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 144,\n          \"text\": \"妇人中风，七八日续得寒热，发作有时，经水适断者，此为热入血室，其血必结，故使如疟状，发作有时，小柴胡汤主之。\",\n          \"pdfPages\": [\n            13\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-145\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 145,\n          \"text\": \"妇人伤寒，发热，经水适来，昼日明了，暮则谵语，如见鬼状者，此为热入血室。无犯胃气及上二焦，必自愈。\",\n          \"pdfPages\": [\n            13\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-146\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 146,\n          \"text\": \"伤寒六七日，发热，微恶寒，支节烦疼，微呕，心下支结，外证未去者，柴胡桂枝汤主之。\",\n          \"pdfPages\": [\n            13\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-147\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 147,\n          \"text\": \"伤寒五六日，已发汗而复下之，胸胁满微结，小便不利，渴而不呕，但头汗出，往来寒热，心烦者，此为未解也，柴胡桂枝干姜汤主之。\",\n          \"pdfPages\": [\n            13\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-148\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 148,\n          \"text\": \"伤寒五六日，头汗出，微恶寒，手足冷，心下满，口不欲食，大便硬，脉细者，此为阳微结，必有表，复有里也。脉沉亦在里也。汗出为阳微，假令纯阴结，不得复有外证，悉入在里，此为半在里半在外也。脉虽沉紧，不得为少阴病。所以然者，阴不得有汗，今头汗出，故知非少阴也，可与小柴胡汤。设不了了者，得屎而解。\",\n          \"pdfPages\": [\n            14\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-149\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 149,\n          \"text\": \"伤寒五六日，呕而发热者，柴胡汤证具，而以他药下之，柴胡证仍在者，复与柴胡汤。此虽已下之，不为逆，必蒸蒸而振，却发热汗出而解。若心下满而硬痛者，此为结胸也，大陷胸汤主之。但满而不痛者，此为痞，柴胡不中与之，宜半夏泻心汤。\",\n          \"pdfPages\": [\n            14\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-150\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 150,\n          \"text\": \"太阳少阳并病，而反下之，成结胸，心下硬，下利不止，水浆不下，其人心烦。\",\n          \"pdfPages\": [\n            14\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-151\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 151,\n          \"text\": \"脉浮而紧，而复下之，紧反入里，则作痞，按之自濡，但气痞耳。\",\n          \"pdfPages\": [\n            14\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-152\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 152,\n          \"text\": \"太阳中风，下利，呕逆，表解者，乃可攻之。其人漐漐汗出，发作有时，头痛，心下痞硬满，引胁下痛，干呕短气，汗出不恶寒者，此表解里未和也，十枣汤主之。\",\n          \"pdfPages\": [\n            14\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-153\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 153,\n          \"text\": \"太阳病，医发汗，遂发热恶寒，因复下之，心下痞，表里俱虚，阴阳气并竭。无阳则阴独，复加烧针，因胸烦，面色青黄，肤瞤者，难治；今色微黄，手足温者，易愈。\",\n          \"pdfPages\": [\n            14\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-154\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 154,\n          \"text\": \"心下痞，按之濡，其脉关上浮者，大黄黄连泻心汤主之。\",\n          \"pdfPages\": [\n            14\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-155\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 155,\n          \"text\": \"心下痞，而复恶寒汗出者，附子泻心汤主之。\",\n          \"pdfPages\": [\n            14\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-156\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 156,\n          \"text\": \"本以下之，故心下痞，与泻心汤，痞不解，其人渴而口燥烦，小便不利者，五苓散主之。\",\n          \"pdfPages\": [\n            14\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-157\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 157,\n          \"text\": \"伤寒汗出，解之后，胃中不和，心下痞硬，干噫食臭，胁下有水气，腹中雷鸣，下利者，生姜泻心汤主之。\",\n          \"pdfPages\": [\n            15\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-158\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 158,\n          \"text\": \"伤寒中风，医反下之，其人下利日数十行，谷不化，腹中雷鸣，心下痞硬而满，干呕心烦不得安，医见心下痞，谓病不尽，复下之，其痞益甚，此非结热，但以胃中虚，客气上逆，故使硬也，甘草泻心汤主之。\",\n          \"pdfPages\": [\n            15\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-159\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 159,\n          \"text\": \"伤寒服汤药，下利不止，心下痞硬，服泻心汤已，复以他药下之，利不止，医以理中与之，利益甚。理中者，理中焦，此利在下焦，赤石脂禹余粮汤主之。复不止者，当利其小便。\",\n          \"pdfPages\": [\n            15\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-160\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 160,\n          \"text\": \"伤寒吐下后，发汗，虚烦，脉甚微，八九日心下痞硬，胁下痛，气上冲咽喉，眩冒，经脉动惕者，久而成痿。\",\n          \"pdfPages\": [\n            15\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-161\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 161,\n          \"text\": \"伤寒发汗，若吐若下，解后，心下痞硬，噫气不除者，旋覆代赭汤主之。\",\n          \"pdfPages\": [\n            15\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-162\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 162,\n          \"text\": \"下后不可更行桂枝汤，若汗出而喘，无大热者，可与麻黄杏子甘草石膏汤。\",\n          \"pdfPages\": [\n            15\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-163\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 163,\n          \"text\": \"太阳病，外证未除，而数下之，遂协热而利，利下不止，心下痞硬，表里不解者，桂枝人参汤主之。\",\n          \"pdfPages\": [\n            15\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-164\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 164,\n          \"text\": \"伤寒大下后，复发汗，心下痞，恶寒者，表未解也。不可攻痞，当先解表，表解乃可攻痞。解表宜桂枝汤，攻痞宜大黄黄连泻心汤。\",\n          \"pdfPages\": [\n            15\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-165\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 165,\n          \"text\": \"伤寒发热，汗出不解，心中痞硬，呕吐而下利者，大柴胡汤主之。\",\n          \"pdfPages\": [\n            15\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-166\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 166,\n          \"text\": \"病如桂枝证，头不痛，项不强，寸脉微浮，胸中痞硬，气上冲喉咽，不得息者，此为胸有寒也，当吐之，宜瓜蒂散。\",\n          \"pdfPages\": [\n            15\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-167\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 167,\n          \"text\": \"病胁下素有痞，连在脐傍，痛引少腹，入阴筋者，此名脏结，死。\",\n          \"pdfPages\": [\n            15\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-168\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 168,\n          \"text\": \"伤寒若吐若下后，七八日不解，热结在里，表里俱热，时时恶风，大渴，舌上干燥而烦，欲饮水数升者，白虎加人参汤主之。\",\n          \"pdfPages\": [\n            15\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-169\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 169,\n          \"text\": \"伤寒无大热，口燥渴，心烦，背微恶寒者，白虎加人参汤主之。\",\n          \"pdfPages\": [\n            16\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-170\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 170,\n          \"text\": \"伤寒脉浮，发热无汗，其表不解，不可与白虎汤。渴欲饮水，无表证者，白虎加人参汤主之。\",\n          \"pdfPages\": [\n            16\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-171\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 171,\n          \"text\": \"太阳少阳并病，心下硬，颈项强而眩者，当刺大椎、肺俞、肝俞，慎勿下之。\",\n          \"pdfPages\": [\n            16\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-172\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 172,\n          \"text\": \"太阳与少阳合病，自下利者，与黄芩汤；若呕者，黄芩加半夏生姜汤主之。\",\n          \"pdfPages\": [\n            16\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-173\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 173,\n          \"text\": \"伤寒胸中有热，胃中有邪气，腹中痛，欲呕吐者，黄连汤主之。\",\n          \"pdfPages\": [\n            16\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-174\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 174,\n          \"text\": \"伤寒八九日，风湿相搏，身体疼烦，不能自转侧，不呕，不渴，脉浮虚而涩者，桂枝附子汤主之。若其人大便硬，小便自利者，去桂加白术汤主之。\",\n          \"pdfPages\": [\n            16\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-175\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 175,\n          \"text\": \"风湿相搏，骨节疼烦，掣痛不得屈伸，近之则痛剧，汗出短气，小便不利，恶风不欲去衣，或身微肿者，甘草附子汤主之。\",\n          \"pdfPages\": [\n            16\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-176\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 176,\n          \"text\": \"伤寒脉浮滑，此以表有热，里有寒，白虎汤主之。\",\n          \"pdfPages\": [\n            16\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-177\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 177,\n          \"text\": \"伤寒脉结代，心动悸，炙甘草汤主之。\",\n          \"pdfPages\": [\n            16\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-178\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-03\",\n          \"number\": 178,\n          \"text\": \"脉按之来缓，时一止复来者，名曰结。又脉来动而中止，更来小数，中有还者反动，名曰结，阴也。脉来动而中止，不能自还，因而复动者，名曰代，阴也。得此脉者，必难治。\",\n          \"pdfPages\": [\n            16\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        }\n      ]\n    },\n    {\n      \"id\": \"pdf-chapter-04\",\n      \"title\": \"辨阳明病脉证并治\",\n      \"start\": 179,\n      \"end\": 262,\n      \"verses\": [\n        {\n          \"id\": \"pdf-shanghan-179\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 179,\n          \"text\": \"问曰：病有太阳阳明，有正阳阳明，有少阳阳明，何谓也？答曰：太阳阳明者，脾约是也；正阳阳明者，胃家实是也；少阳阳明者，发汗利小便已，胃中燥烦实，大便难是也。\",\n          \"pdfPages\": [\n            17\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-180\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 180,\n          \"text\": \"阳明之为病，胃家实是也。\",\n          \"pdfPages\": [\n            17\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-181\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 181,\n          \"text\": \"问曰：何缘得阳明病？答曰：太阳病，若发汗，若下，若利小便，此亡津液，胃中干燥，因转属阳明。不更衣，内实，大便难者，此名阳明也。\",\n          \"pdfPages\": [\n            17\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-182\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 182,\n          \"text\": \"问曰：阳明病外证云何？答曰：身热，汗自出，不恶寒，反恶热也。\",\n          \"pdfPages\": [\n            17\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-183\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 183,\n          \"text\": \"问曰：病有得之一日，不发热而恶寒者，何也？答曰：虽得之一日，恶寒将自去，即自汗出而恶热也。\",\n          \"pdfPages\": [\n            17\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-184\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 184,\n          \"text\": \"问曰：恶寒何故自罢？答曰：阳明居中，主土也，万物所归，无所复传，始虽恶寒，二日自止，此为阳明病也。\",\n          \"pdfPages\": [\n            17\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-185\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 185,\n          \"text\": \"本太阳，初得病时，发其汗，汗先出不彻，因转属阳明也。伤寒发热，无汗，呕不能食，而反汗出濈濈然者，是转属阳明也。\",\n          \"pdfPages\": [\n            17\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-186\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 186,\n          \"text\": \"伤寒三日，阳明脉大。\",\n          \"pdfPages\": [\n            17\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-187\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 187,\n          \"text\": \"伤寒脉浮而缓，手足自温者，是为系在太阴。太阴者，身当发黄，若小便自利者，不能发黄。至七八日大便硬者，为阳明病也。\",\n          \"pdfPages\": [\n            17\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-188\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 188,\n          \"text\": \"伤寒转系阳明者，其人濈然微汗出也。\",\n          \"pdfPages\": [\n            17\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-189\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 189,\n          \"text\": \"阳明中风，口苦咽干，腹满微喘，发热恶寒，脉浮而紧，若下之，则腹满小便难也。\",\n          \"pdfPages\": [\n            17\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-190\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 190,\n          \"text\": \"阳明病，若能食，名中风；不能食，名中寒。\",\n          \"pdfPages\": [\n            17\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-191\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 191,\n          \"text\": \"阳明病，若中寒者，不能食，小便不利，手足濈然汗出，此欲作固瘕，必大便初硬后溏。所以然者，以胃中冷，水谷不别故也。\",\n          \"pdfPages\": [\n            17,\n            18\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-192\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 192,\n          \"text\": \"阳明病，初欲食，小便反不利，大便自调，其人骨节疼，翕翕如有热状，奄然发狂，濈然汗出而解者，此水不胜谷气，与汗共并，脉紧则愈。\",\n          \"pdfPages\": [\n            18\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-193\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 193,\n          \"text\": \"阳明病，欲解时，从申至戌上。\",\n          \"pdfPages\": [\n            18\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-194\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 194,\n          \"text\": \"阳明病，不能食，攻其热必哕。所以然者，胃中虚冷故也。以其人本虚，攻其热必哕。\",\n          \"pdfPages\": [\n            18\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-195\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 195,\n          \"text\": \"阳明病，脉迟，食难用饱，饱则微烦头眩，必小便难，此欲作谷瘅。虽下之，腹满如故。所以然者，脉迟故也。\",\n          \"pdfPages\": [\n            18\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-196\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 196,\n          \"text\": \"阳明病，法多汗，反无汗，其身如虫行皮中状者，此以久虚故也。\",\n          \"pdfPages\": [\n            18\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-197\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 197,\n          \"text\": \"阳明病，反无汗，而小便利，二三日呕而咳，手足厥者，必苦头痛；若不咳，不呕，手足不厥者，头不痛。\",\n          \"pdfPages\": [\n            18\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-198\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 198,\n          \"text\": \"阳明病，但头眩，不恶寒，故能食而咳，其人咽必痛；若不咳者，咽不痛。\",\n          \"pdfPages\": [\n            18\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-199\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 199,\n          \"text\": \"阳明病，无汗，小便不利，心中懊憹者，身必发黄。\",\n          \"pdfPages\": [\n            18\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-200\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 200,\n          \"text\": \"阳明病，被火，额上微汗出，而小便不利者，必发黄。\",\n          \"pdfPages\": [\n            18\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-201\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 201,\n          \"text\": \"阳明病，脉浮而紧者，必潮热，发作有时，但浮者，必盗汗出。\",\n          \"pdfPages\": [\n            18\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-202\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 202,\n          \"text\": \"阳明病，口燥，但欲漱水，不欲咽者，此必衄。\",\n          \"pdfPages\": [\n            18\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-203\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 203,\n          \"text\": \"阳明病，本自汗出，医更重发汗，病已差，尚微烦不了了者，此必大便硬故也。以亡津液，胃中干燥，故令大便硬。当问其小便日几行，若本小便日三四行，今日再行，故知大便不久出。今为小便数少，以津液当还入胃中，故知不久必大便也。\",\n          \"pdfPages\": [\n            18\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-204\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 204,\n          \"text\": \"伤寒呕多，虽有阳明证，不可攻之。\",\n          \"pdfPages\": [\n            18\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-205\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 205,\n          \"text\": \"阳明病，心下硬满者，不可攻之。攻之利遂不止者死，利止者愈。\",\n          \"pdfPages\": [\n            18\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-206\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 206,\n          \"text\": \"阳明病，面合色赤，不可攻之，必发热。色黄者，小便不利也。\",\n          \"pdfPages\": [\n            19\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-207\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 207,\n          \"text\": \"阳明病，不吐不下，心烦者，可与调胃承气汤。\",\n          \"pdfPages\": [\n            19\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-208\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 208,\n          \"text\": \"阳明病，脉迟，虽汗出不恶寒者，其身必重，短气，腹满而喘，有潮热者，此外欲解，可攻里也。手足濈然汗出者，此大便已硬也，大承气汤主之。若汗多，微发热恶寒者，外未解也，其热不潮，未可与承气汤。若腹大满不通者，可与小承气汤，微和胃气，勿令至大泄下。\",\n          \"pdfPages\": [\n            19\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-209\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 209,\n          \"text\": \"阳明病，潮热，大便微硬者，可与大承气汤；不硬者，不可与之。若不大便六七日，恐有燥屎，欲知之法，少与小承气汤，汤入腹中，转失气者，此有燥屎也，乃可攻之。若不转失气者，此但初头硬，后必溏，不可攻之，攻之必胀满不能食也。欲饮水者，与水则哕。其后发热者，必大便复硬而少也，以小承气汤和之。不转失气者，慎不可攻也。\",\n          \"pdfPages\": [\n            19\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-210\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 210,\n          \"text\": \"夫实则谵语，虚则郑声。郑声者，重语也。直视谵语，喘满者死，下利者亦死。\",\n          \"pdfPages\": [\n            19\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-211\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 211,\n          \"text\": \"发汗多，若重发汗者，亡其阳，谵语，脉短者死，脉自和者不死。\",\n          \"pdfPages\": [\n            19\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-212\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 212,\n          \"text\": \"伤寒若吐若下后不解，不大便五六日，上至十余日，日晡所发潮热，不恶寒，独语如见鬼状。若剧者，发则不识人，循衣摸床，惕而不安，微喘直视，脉弦者生，涩者死。微者，但发热谵语者，大承气汤主之。若一服利，则止后服。\",\n          \"pdfPages\": [\n            19\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-213\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 213,\n          \"text\": \"阳明病，其人多汗，以津液外出，胃中燥，大便必硬，硬则谵语，小承气汤主之。若一服谵语止者，更莫复服。\",\n          \"pdfPages\": [\n            19\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-214\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 214,\n          \"text\": \"阳明病，谵语，发潮热，脉滑而疾者，小承气汤主之。因与承气汤一升，腹中转气者，更服一升，若不转气者，勿更与之。明日又不大便，脉反微涩者，里虚也，为难治，不可更与承气汤也。\",\n          \"pdfPages\": [\n            19\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-215\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 215,\n          \"text\": \"阳明病，谵语有潮热，反不能食者，胃中必有燥屎五六枚也，若能食者，但硬耳，宜大承气汤下之。\",\n          \"pdfPages\": [\n            20\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-216\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 216,\n          \"text\": \"阳明病，下血谵语者，此为热入血室，但头汗出者，刺期门，随其实而泻之，濈然汗出则愈。\",\n          \"pdfPages\": [\n            20\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-217\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 217,\n          \"text\": \"汗出谵语者，以有燥屎在胃中，此为风也，须下者，过经乃可下之。下之若早，语言必乱，以表虚里实故也。下之愈，宜大承气汤。\",\n          \"pdfPages\": [\n            20\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-218\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 218,\n          \"text\": \"伤寒四五日，脉沉而喘满，沉为在里，而反发其汗，津液越出，大便为难，表虚里实，久则谵语。\",\n          \"pdfPages\": [\n            20\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-219\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 219,\n          \"text\": \"三阳合病，腹满身重，难以转侧，口不仁，面垢，谵语遗尿，发汗则谵语，下之则额上生汗，手足逆冷。若自汗出者，白虎汤主之。\",\n          \"pdfPages\": [\n            20\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-220\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 220,\n          \"text\": \"二阳并病，太阳证罢，但发潮热，手足漐漐汗出，大便难而谵语者，下之则愈，宜大承气汤。\",\n          \"pdfPages\": [\n            20\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-221\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 221,\n          \"text\": \"阳明病，脉浮而紧，咽燥口苦，腹满而喘，发热汗出，不恶寒反恶热，身重。若发汗则躁，心愦愦，反谵语。若加温针，必怵惕，烦躁不得眠。若下之，则胃中空虚，客气动膈，心中懊憹，舌上胎者，栀子豉汤主之。\",\n          \"pdfPages\": [\n            20\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-222\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 222,\n          \"text\": \"若渴欲饮水，口干舌燥者，白虎加人参汤主之。\",\n          \"pdfPages\": [\n            20\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-223\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 223,\n          \"text\": \"若脉浮发热，渴欲饮水，小便不利者，猪苓汤主之。\",\n          \"pdfPages\": [\n            20\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-224\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 224,\n          \"text\": \"阳明病，汗出多而渴者，不可与猪苓汤，以汗多胃中燥，猪苓汤复利其小便故也。\",\n          \"pdfPages\": [\n            20\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-225\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 225,\n          \"text\": \"脉浮而迟，表热里寒，下利清谷者，四逆汤主之。\",\n          \"pdfPages\": [\n            20\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-226\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 226,\n          \"text\": \"若胃中虚冷，不能食者，饮水则哕。\",\n          \"pdfPages\": [\n            20\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-227\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 227,\n          \"text\": \"脉浮发热，口干鼻燥，能食者则衄。\",\n          \"pdfPages\": [\n            20\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-228\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 228,\n          \"text\": \"阳明病，下之，其外有热，手足温，不结胸，心中懊憹，饥不能食，但头汗出者，栀子豉汤主之。\",\n          \"pdfPages\": [\n            21\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-229\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 229,\n          \"text\": \"阳明病，发潮热，大便溏，小便自可，胸胁满不去者，与小柴胡汤。\",\n          \"pdfPages\": [\n            21\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-230\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 230,\n          \"text\": \"阳明病，胁下硬满，不大便而呕，舌上白胎者，可与小柴胡汤。上焦得通，津液得下，胃气因和，身濈然汗出而解。\",\n          \"pdfPages\": [\n            21\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-231\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 231,\n          \"text\": \"阳明中风，脉弦浮大而短气，腹都满，胁下及心痛，久按之气不通，鼻干不得汗，嗜卧，一身及目悉黄，小便难，有潮热，时时哕，耳前后肿，刺之小差，外不解，病过十日，脉续浮者，与小柴胡汤。\",\n          \"pdfPages\": [\n            21\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-232\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 232,\n          \"text\": \"脉但浮，无余证者，与麻黄汤。若不尿，腹满加哕者，不治。\",\n          \"pdfPages\": [\n            21\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-233\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 233,\n          \"text\": \"阳明病，自汗出，若发汗，小便自利者，此为津液内竭，虽硬不可攻之，当须自欲大便，宜蜜煎导而通之。若土瓜根及大猪胆汁，皆可为导。\",\n          \"pdfPages\": [\n            21\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-234\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 234,\n          \"text\": \"阳明病，脉迟，汗出多，微恶寒者，表未解也，可发汗，宜桂枝汤。\",\n          \"pdfPages\": [\n            21\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-235\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 235,\n          \"text\": \"阳明病，脉浮，无汗而喘者，发汗则愈，宜麻黄汤。\",\n          \"pdfPages\": [\n            21\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-236\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 236,\n          \"text\": \"阳明病，发热汗出者，此为热越，不能发黄也。但头汗出，身无汗，剂颈而还，小便不利，渴引水浆者，此为瘀热在里，身必发黄，茵陈蒿汤主之。\",\n          \"pdfPages\": [\n            21\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-237\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 237,\n          \"text\": \"阳明证，其人喜忘者，必有蓄血。所以然者，本有久瘀血，故令喜忘。屎虽硬，大便反易，其色必黑者，宜抵当汤下之。\",\n          \"pdfPages\": [\n            21\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-238\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 238,\n          \"text\": \"阳明病，下之，心中懊憹而烦，胃中有燥屎者，可攻。腹微满，初头硬，后必溏，不可攻之。若有燥屎者，宜大承气汤。\",\n          \"pdfPages\": [\n            21\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-239\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 239,\n          \"text\": \"病人不大便五六日，绕脐痛，烦躁，发作有时者，此有燥屎，故使不大便也。\",\n          \"pdfPages\": [\n            21\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-240\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 240,\n          \"text\": \"病人烦热，汗出则解，又如疟状，日晡所发热者，属阳明也。脉实者，宜下之；脉浮虚者，宜发汗。下之与大承气汤，发汗宜桂枝汤。\",\n          \"pdfPages\": [\n            22\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-241\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 241,\n          \"text\": \"大下后，六七日不大便，烦不解，腹满痛者，此有燥屎也。所以然者，本有宿食故也，宜大承气汤。\",\n          \"pdfPages\": [\n            22\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-242\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 242,\n          \"text\": \"病人小便不利，大便乍难乍易，时有微热，喘冒不能卧者，有燥屎也，宜大承气汤。\",\n          \"pdfPages\": [\n            22\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-243\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 243,\n          \"text\": \"食谷欲呕，属阳明也，吴茱萸汤主之。得汤反剧者，属上焦也。\",\n          \"pdfPages\": [\n            22\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-244\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 244,\n          \"text\": \"太阳病，寸缓关浮尺弱，其人发热汗出，复恶寒，不呕，但心下痞者，此以医下之也。如其不下者，病人不恶寒而渴者，此转属阳明也。小便数者，大便必硬，不更衣十日，无所苦也。渴欲饮水，少少与之，但以法救之。渴者，宜五苓散。\",\n          \"pdfPages\": [\n            22\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-245\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 245,\n          \"text\": \"脉阳微而汗出少者，为自和也，汗出多者，为太过。阳脉实，因发其汗，出多者，亦为太过。太过者，为阳绝于里，亡津液，大便因硬也。\",\n          \"pdfPages\": [\n            22\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-246\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 246,\n          \"text\": \"脉浮而芤，浮为阳，芤为阴，浮芤相搏，胃气生热，其阳则绝。\",\n          \"pdfPages\": [\n            22\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-247\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 247,\n          \"text\": \"趺阳脉浮而涩，浮则胃气强，涩则小便数，浮涩相搏，大便则硬，其脾为约，麻子仁丸主之。\",\n          \"pdfPages\": [\n            22\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-248\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 248,\n          \"text\": \"太阳病三日，发汗不解，蒸蒸发热者，属胃也，调胃承气汤主之。\",\n          \"pdfPages\": [\n            22\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-249\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 249,\n          \"text\": \"伤寒吐后，腹胀满者，与调胃承气汤。\",\n          \"pdfPages\": [\n            22\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-250\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 250,\n          \"text\": \"太阳病，若吐若下若发汗后，微烦，小便数，大便因硬者，与小承气汤和之，愈。\",\n          \"pdfPages\": [\n            22\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-251\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 251,\n          \"text\": \"得病二三日，脉弱，无太阳柴胡证，烦躁，心下硬，至四五日，虽能食，以小承气汤，少少与，微和之，令小安。至六日，与承气汤一升。若不大便六七日，小便少者，虽不受食，但初头硬，后必溏，未定成硬，攻之必溏；须小便利，屎定硬，乃可攻之，宜大承气汤。\",\n          \"pdfPages\": [\n            23\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-252\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 252,\n          \"text\": \"伤寒六七日，目中不了了，睛不和，无表里证，大便难，身微热者，此为实也，急下之，宜大承气汤。\",\n          \"pdfPages\": [\n            23\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-253\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 253,\n          \"text\": \"阳明病，发热汗多者，急下之，宜大承气汤。\",\n          \"pdfPages\": [\n            23\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-254\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 254,\n          \"text\": \"发汗不解，腹满痛者，急下之，宜大承气汤。\",\n          \"pdfPages\": [\n            23\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-255\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 255,\n          \"text\": \"腹满不减，减不足言，当下之，宜大承气汤。\",\n          \"pdfPages\": [\n            23\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-256\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 256,\n          \"text\": \"阳明少阳合病，必下利，其脉不负者，为顺也。负者，失也，互相克贼，名为负也。脉滑而数者，有宿食也，当下之，宜大承气汤。\",\n          \"pdfPages\": [\n            23\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-257\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 257,\n          \"text\": \"病人无表里证，发热七八日，虽脉浮数者，可下之。假令已下，脉数不解，合热则消谷喜饥，至六七日不大便者，有瘀血，宜抵当汤。\",\n          \"pdfPages\": [\n            23\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-258\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 258,\n          \"text\": \"若脉数不解，而下不止，必协热便脓血也。\",\n          \"pdfPages\": [\n            23\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-259\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 259,\n          \"text\": \"伤寒发汗已，身目为黄，所以然者，以寒湿在里不解故也，以为不可下也，于寒湿中求之。\",\n          \"pdfPages\": [\n            23\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-260\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 260,\n          \"text\": \"伤寒七八日，身黄如橘子色，小便不利，腹微满者，茵陈蒿汤主之。\",\n          \"pdfPages\": [\n            23\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-261\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 261,\n          \"text\": \"伤寒身黄发热，栀子柏皮汤主之。\",\n          \"pdfPages\": [\n            23\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-262\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-04\",\n          \"number\": 262,\n          \"text\": \"伤寒，瘀热在里，身必黄，麻黄连轺赤小豆汤主之。\",\n          \"pdfPages\": [\n            23\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        }\n      ]\n    },\n    {\n      \"id\": \"pdf-chapter-05\",\n      \"title\": \"辨少阳病脉证并治\",\n      \"start\": 263,\n      \"end\": 272,\n      \"verses\": [\n        {\n          \"id\": \"pdf-shanghan-263\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-05\",\n          \"number\": 263,\n          \"text\": \"少阳之为病，口苦、咽干、目眩也。\",\n          \"pdfPages\": [\n            24\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-264\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-05\",\n          \"number\": 264,\n          \"text\": \"少阳中风，两耳无所闻，目赤，胸中满而烦者，不可吐下，吐下则悸而惊。\",\n          \"pdfPages\": [\n            24\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-265\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-05\",\n          \"number\": 265,\n          \"text\": \"伤寒，脉弦细，头痛发热者，属少阳。少阳不可发汗，发汗则谵语，此属胃，胃和则愈，胃不和，烦而悸。\",\n          \"pdfPages\": [\n            24\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-266\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-05\",\n          \"number\": 266,\n          \"text\": \"本太阳病不解，转入少阳者，胁下硬满，干呕不能食，往来寒热，尚未吐下，脉沉紧者，与小柴胡汤。\",\n          \"pdfPages\": [\n            24\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-267\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-05\",\n          \"number\": 267,\n          \"text\": \"若已吐下、发汗、温针，谵语，柴胡汤证罢，此为坏病。知犯何逆，以法治之。\",\n          \"pdfPages\": [\n            24\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-268\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-05\",\n          \"number\": 268,\n          \"text\": \"三阳合病，脉浮大，上关上，但欲眠睡，目合则汗。\",\n          \"pdfPages\": [\n            24\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-269\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-05\",\n          \"number\": 269,\n          \"text\": \"伤寒六七日，无大热，其人躁烦者，此为阳去入阴故也。\",\n          \"pdfPages\": [\n            24\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-270\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-05\",\n          \"number\": 270,\n          \"text\": \"伤寒三日，三阳为尽，三阴当受邪，其人反能食而不呕，此为三阴不受邪也。\",\n          \"pdfPages\": [\n            24\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-271\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-05\",\n          \"number\": 271,\n          \"text\": \"伤寒三日，少阳脉小者，欲已也。\",\n          \"pdfPages\": [\n            24\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-272\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-05\",\n          \"number\": 272,\n          \"text\": \"少阳病，欲解时，从寅至辰上。\",\n          \"pdfPages\": [\n            24\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        }\n      ]\n    },\n    {\n      \"id\": \"pdf-chapter-06\",\n      \"title\": \"辨太阴病脉证并治\",\n      \"start\": 273,\n      \"end\": 280,\n      \"verses\": [\n        {\n          \"id\": \"pdf-shanghan-273\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-06\",\n          \"number\": 273,\n          \"text\": \"太阴之为病，腹满而吐，食不下，自利益甚，时腹自痛。若下之，必胸下结硬。\",\n          \"pdfPages\": [\n            25\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-274\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-06\",\n          \"number\": 274,\n          \"text\": \"太阴中风，四肢烦疼，阳微阴涩而长者，为欲愈。\",\n          \"pdfPages\": [\n            25\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-275\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-06\",\n          \"number\": 275,\n          \"text\": \"太阴病欲解时，从亥至丑上。\",\n          \"pdfPages\": [\n            25\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-276\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-06\",\n          \"number\": 276,\n          \"text\": \"太阴病，脉浮者，可发汗，宜桂枝汤。\",\n          \"pdfPages\": [\n            25\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-277\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-06\",\n          \"number\": 277,\n          \"text\": \"自利不渴者，属太阴，以其脏有寒故也，当温之，宜服四逆辈。\",\n          \"pdfPages\": [\n            25\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-278\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-06\",\n          \"number\": 278,\n          \"text\": \"伤寒脉浮而缓，手足自温者，系在太阴。太阴当发身黄，若小便自利者，不能发黄。至七八日，虽暴烦下利日十余行，必自止，以脾家实，腐秽当去故也。\",\n          \"pdfPages\": [\n            25\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-279\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-06\",\n          \"number\": 279,\n          \"text\": \"本太阳病，医反下之，因尔腹满时痛者，属太阴也，桂枝加芍药汤主之。大实痛者，桂枝加大黄汤主之。\",\n          \"pdfPages\": [\n            25\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-280\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-06\",\n          \"number\": 280,\n          \"text\": \"太阴为病，脉弱，其人续自便利，设当行大黄芍药者，宜减之，以其人胃气弱，易动故也。\",\n          \"pdfPages\": [\n            25\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        }\n      ]\n    },\n    {\n      \"id\": \"pdf-chapter-07\",\n      \"title\": \"辨少阴病脉证并治\",\n      \"start\": 281,\n      \"end\": 325,\n      \"verses\": [\n        {\n          \"id\": \"pdf-shanghan-281\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 281,\n          \"text\": \"少阴之为病，脉微细，但欲寐也。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-282\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 282,\n          \"text\": \"少阴病，欲吐不吐，心烦，但欲寐，五六日自利而渴者，属少阴也，虚故引水自救。若小便色白者，少阴病形悉具。小便白者，以下焦虚有寒，不能制水，故令色白也。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-283\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 283,\n          \"text\": \"病人脉阴阳俱紧，反汗出者，亡阳也，此属少阴，法当咽痛而复吐利。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-284\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 284,\n          \"text\": \"少阴病，咳而下利谵语者，被火气劫故也，小便必难，以强责少阴汗也。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-285\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 285,\n          \"text\": \"少阴病，脉细沉数，病为在里，不可发汗。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-286\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 286,\n          \"text\": \"少阴病，脉微，不可发汗，亡阳故也。阳已虚，尺脉弱涩者，复不可下之。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-287\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 287,\n          \"text\": \"少阴病，脉紧，至七八日，自下利，脉暴微，手足反温，脉紧反去者，为欲解也，虽烦下利，必自愈。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-288\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 288,\n          \"text\": \"少阴病，下利，若利自止，恶寒而蜷卧，手足温者，可治。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-289\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 289,\n          \"text\": \"少阴病，恶寒而蜷，时自烦，欲去衣被者，可治。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-290\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 290,\n          \"text\": \"少阴中风，脉阳微阴浮者，为欲愈。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-291\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 291,\n          \"text\": \"少阴病，欲解时，从子至寅上。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-292\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 292,\n          \"text\": \"少阴病，吐利，手足不逆冷，反发热者，不死。脉不至者，灸少阴七壮。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-293\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 293,\n          \"text\": \"少阴病，八九日，一身手足尽热者，以热在膀胱，必便血也。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-294\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 294,\n          \"text\": \"少阴病，但厥无汗，而强发之，必动其血，未知从何道出，或从口鼻，或从目出者，是名下厥上竭，为难治。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-295\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 295,\n          \"text\": \"少阴病，恶寒，身蜷而利，手足逆冷者，不治。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-296\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 296,\n          \"text\": \"少阴病，吐利躁烦，四逆者死。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-297\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 297,\n          \"text\": \"少阴病，下利而头眩，时时自冒者死。\",\n          \"pdfPages\": [\n            26\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-298\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 298,\n          \"text\": \"少阴病，四逆，恶寒而身蜷，脉不至，不烦而躁者死。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-299\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 299,\n          \"text\": \"少阴病，六七日，息高者死。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-300\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 300,\n          \"text\": \"少阴病，脉微细沉，但欲卧，汗出不烦，自欲吐，至五六日自利，复烦躁，不得卧寐者死。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-301\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 301,\n          \"text\": \"少阴病，始得之，反发热脉沉者，麻黄细辛附子汤主之。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-302\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 302,\n          \"text\": \"少阴病，得之二三日，麻黄附子甘草汤微发汗。以二三日无证，故微发汗也。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-303\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 303,\n          \"text\": \"少阴病，得之二三日以上，心中烦，不得卧，黄连阿胶汤主之。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-304\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 304,\n          \"text\": \"少阴病，得之一二日，口中和，其背恶寒者，当灸之，附子汤主之。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-305\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 305,\n          \"text\": \"少阴病，身体痛，手足寒，骨节痛，脉沉者，附子汤主之。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-306\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 306,\n          \"text\": \"少阴病，下利便脓血者，桃花汤主之。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-307\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 307,\n          \"text\": \"少阴病，二三日至四五日腹痛，小便不利，下利不止，便脓血者，桃花汤主之。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-308\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 308,\n          \"text\": \"少阴病，下利便脓血者，可刺。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-309\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 309,\n          \"text\": \"少阴病，吐利，手足逆冷，烦躁欲死者，吴茱萸汤主之。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-310\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 310,\n          \"text\": \"少阴病，下利，白通汤主之。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-311\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 311,\n          \"text\": \"少阴病，二三日，咽痛者，可与甘草汤，不差，与桔梗汤。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-312\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 312,\n          \"text\": \"少阴病，咽中伤，生疮，不能语言，声不出者，苦酒汤主之。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-313\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 313,\n          \"text\": \"少阴病，咽中痛，半夏散及汤主之。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-314\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 314,\n          \"text\": \"少阴病，下利，白通汤主之。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-315\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 315,\n          \"text\": \"少阴病，下利脉微者，与白通汤。利不止，厥逆无脉，干呕烦者，白通加猪胆汁汤主之。服汤脉暴出者，死；微续者，生。\",\n          \"pdfPages\": [\n            27\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-316\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 316,\n          \"text\": \"少阴病，二三日不已，至四五日，腹痛，小便不利，四肢沉重疼痛，自下利者，此为有水气，其人或咳，或小便利，或下利，或呕者，真武汤主之。\",\n          \"pdfPages\": [\n            28\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-317\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 317,\n          \"text\": \"少阴病，下利清谷，里寒外热，手足厥逆，脉微欲绝，身反不恶寒，其人面色赤，或腹痛，或干呕，或咽痛，或利止脉不出者，通脉四逆汤主之。\",\n          \"pdfPages\": [\n            28\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-318\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 318,\n          \"text\": \"少阴病，四逆，其人或咳，或悸，或小便不利，或腹中痛，或泄利下重者，四逆散主之。\",\n          \"pdfPages\": [\n            28\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-319\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 319,\n          \"text\": \"少阴病，下利六七日，咳而呕渴，心烦不得眠者，猪苓汤主之。\",\n          \"pdfPages\": [\n            28\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-320\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 320,\n          \"text\": \"少阴病，得之二三日，口燥咽干者，急下之，宜大承气汤。\",\n          \"pdfPages\": [\n            28\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-321\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 321,\n          \"text\": \"少阴病，自利清水，色纯青，心下必痛，口干燥者，可下之，宜大承气汤。\",\n          \"pdfPages\": [\n            28\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-322\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 322,\n          \"text\": \"少阴病，六七日，腹胀不大便者，急下之，宜大承气汤。\",\n          \"pdfPages\": [\n            28\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-323\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 323,\n          \"text\": \"少阴病，脉沉者，急温之，宜四逆汤。\",\n          \"pdfPages\": [\n            28\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-324\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 324,\n          \"text\": \"少阴病，饮食入口则吐，心中温温欲吐，复不能吐，始得之，手足寒，脉弦迟者，此胸中实，不可下也，当吐之。若膈上有寒饮，干呕者，不可吐也，当温之，宜四逆汤。\",\n          \"pdfPages\": [\n            28\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-325\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-07\",\n          \"number\": 325,\n          \"text\": \"少阴病，下利，脉微涩，呕而汗出，必数更衣，反少者，当温其上，灸之。\",\n          \"pdfPages\": [\n            28\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        }\n      ]\n    },\n    {\n      \"id\": \"pdf-chapter-08\",\n      \"title\": \"辨厥阴病脉证并治\",\n      \"start\": 326,\n      \"end\": 381,\n      \"verses\": [\n        {\n          \"id\": \"pdf-shanghan-326\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 326,\n          \"text\": \"厥阴之为病，消渴，气上撞心，心中疼热，饥而不欲食，食则吐蛔，下之利不止。\",\n          \"pdfPages\": [\n            29\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-327\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 327,\n          \"text\": \"厥阴中风，脉微浮为欲愈，不浮为未愈。\",\n          \"pdfPages\": [\n            29\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-328\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 328,\n          \"text\": \"厥阴病欲解时，从丑至卯上。\",\n          \"pdfPages\": [\n            29\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-329\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 329,\n          \"text\": \"厥阴病，渴欲饮水者，少少与之愈。\",\n          \"pdfPages\": [\n            29\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-330\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 330,\n          \"text\": \"诸四逆厥者，不可下之，虚家亦然。\",\n          \"pdfPages\": [\n            29\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-331\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 331,\n          \"text\": \"伤寒先厥后发热而利者，必自止，见厥复利。\",\n          \"pdfPages\": [\n            29\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-332\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 332,\n          \"text\": \"伤寒始发热六日，厥反九日而利。凡厥利者，当不能食，今反能食者，恐为除中。食以索饼，不发热者，知胃气尚在，必愈。恐暴热来出而复去也。后日脉之，其热续在者，期之旦日夜半愈。所以然者，本发热六日，厥反九日，复发热三日，并前六日，亦为九日，与厥相应，故期之旦日夜半愈。后三日脉之，而脉数，其热不罢者，此为热气有余，必发痈脓也。\",\n          \"pdfPages\": [\n            29\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-333\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 333,\n          \"text\": \"伤寒脉迟六七日，而反与黄芩汤彻其热。脉迟为寒，今与黄芩汤复除其热，腹中应冷，当不能食，今反能食，此名除中，必死。\",\n          \"pdfPages\": [\n            29\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-334\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 334,\n          \"text\": \"伤寒先厥后发热，下利必自止，而反汗出，咽中痛者，其喉为痹。发热无汗，而利必自止，若不止，必便脓血。便脓血者，其喉不痹。\",\n          \"pdfPages\": [\n            29\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-335\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 335,\n          \"text\": \"伤寒一二日至四五日，厥者必发热，前热者后必厥，厥深者热亦深，厥微者热亦微。厥应下之，而反发汗者，必口伤烂赤。\",\n          \"pdfPages\": [\n            29\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-336\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 336,\n          \"text\": \"伤寒病，厥五日，热亦五日，设六日当复厥，不厥者自愈。厥终不过五日，以热五日，故知自愈。\",\n          \"pdfPages\": [\n            29\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-337\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 337,\n          \"text\": \"凡厥者，阴阳气不相顺接，便为厥。厥者，手足逆冷者是也。\",\n          \"pdfPages\": [\n            29\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-338\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 338,\n          \"text\": \"伤寒脉微而厥，至七八日肤冷，其人躁，无暂安时者，此为脏厥，非蛔厥也。蛔厥者，其人当吐蛔。今病者静而复时烦者，此为脏寒，蛔上入其膈，故烦，须臾复止，得食而呕，又烦者，蛔闻食臭出，其人常自吐蛔。蛔厥者，乌梅丸主之。又主久利。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-339\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 339,\n          \"text\": \"伤寒热少微厥，指头寒，嘿嘿不欲食，烦躁，数日，小便利，色白者，此热除也，欲得食，其病为愈。若厥而呕，胸胁烦满者，其后必便血。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-340\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 340,\n          \"text\": \"病者手足厥冷，言我不结胸，小腹满，按之痛者，此冷结在膀胱关元也。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-341\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 341,\n          \"text\": \"伤寒发热四日，厥反三日，复热四日，厥少热多者，其病当愈。四日至七日热不除者，必便脓血。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-342\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 342,\n          \"text\": \"伤寒厥四日，热反三日，复厥五日，其病为进。寒多热少，阳气退，故为进也。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-343\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 343,\n          \"text\": \"伤寒六七日，脉微，手足厥冷，烦躁，灸厥阴，厥不还者，死。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-344\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 344,\n          \"text\": \"伤寒发热，下利厥逆，躁不得卧者，死。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-345\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 345,\n          \"text\": \"伤寒发热，下利至甚，厥不止者，死。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-346\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 346,\n          \"text\": \"伤寒六七日，不利，便发热而利，其人汗出不止者，死。有阴无阳故也。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-347\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 347,\n          \"text\": \"伤寒五六日，不结胸，腹濡，脉虚复厥者，不可下，此亡血，下之死。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-348\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 348,\n          \"text\": \"发热而厥，七日下利者，为难治。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-349\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 349,\n          \"text\": \"伤寒脉促，手足厥逆者，可灸之。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-350\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 350,\n          \"text\": \"伤寒脉滑而厥者，里有热，白虎汤主之。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-351\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 351,\n          \"text\": \"手足厥寒，脉细欲绝者，当归四逆汤主之。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-352\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 352,\n          \"text\": \"若其人内有久寒者，宜当归四逆加吴茱萸生姜汤主之。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-353\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 353,\n          \"text\": \"大汗出，热不去，内拘急，四肢疼，又下利厥逆而恶寒者，四逆汤主之。\",\n          \"pdfPages\": [\n            30\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-354\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 354,\n          \"text\": \"大汗，若大下利而厥冷者，四逆汤主之。\",\n          \"pdfPages\": [\n            31\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-355\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 355,\n          \"text\": \"病人手足厥冷，脉乍紧者，邪结在胸中，心下满而烦，饥不能食者，病在胸中，当须吐之，宜瓜蒂散。\",\n          \"pdfPages\": [\n            31\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-356\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 356,\n          \"text\": \"伤寒厥而心下悸，宜先治水，当服茯苓甘草汤，却治其厥；不尔，水渍入胃，必作利也。\",\n          \"pdfPages\": [\n            31\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-357\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 357,\n          \"text\": \"伤寒六七日，大下后，寸脉沉而迟，手足厥逆，下部脉不至，喉咽不利，唾脓血，泄利不止者，为难治，麻黄升麻汤主之。\",\n          \"pdfPages\": [\n            31\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-358\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 358,\n          \"text\": \"伤寒四五日，腹中痛，若转气下趣少腹者，此欲自利也。\",\n          \"pdfPages\": [\n            31\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-359\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 359,\n          \"text\": \"伤寒本自寒下，医复吐下之，寒格更逆吐下，若食入口即吐，干姜黄芩黄连人参汤主之。\",\n          \"pdfPages\": [\n            31\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-360\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 360,\n          \"text\": \"下利，有微热而渴，脉弱者，今自愈。\",\n          \"pdfPages\": [\n            31\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-361\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 361,\n          \"text\": \"下利，脉数，有微热汗出，今自愈，设复紧，为未解。\",\n          \"pdfPages\": [\n            31\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-362\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 362,\n          \"text\": \"下利，手足厥冷，无脉者，灸之不温，若脉不还，反微喘者，死。少阴负趺阳者，为顺也。\",\n          \"pdfPages\": [\n            31\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-363\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 363,\n          \"text\": \"下利，寸脉反浮数，尺中自涩者，必清脓血。\",\n          \"pdfPages\": [\n            31\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-364\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 364,\n          \"text\": \"下利清谷，不可攻表，汗出必胀满。\",\n          \"pdfPages\": [\n            31\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-365\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 365,\n          \"text\": \"下利，脉沉弦者，下重也；脉大者，为未止；脉微弱数者，为欲自止，虽发热，不死。\",\n          \"pdfPages\": [\n            31\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-366\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 366,\n          \"text\": \"下利，脉沉而迟，其人面少赤，身有微热，下利清谷者，必郁冒汗出而解，病人必微厥。所以然者，其面戴阳，下虚故也。\",\n          \"pdfPages\": [\n            31\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-367\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 367,\n          \"text\": \"下利，脉数而渴者，今自愈。设不差，必清脓血，以有热故也。\",\n          \"pdfPages\": [\n            31\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-368\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 368,\n          \"text\": \"下利后脉绝，手足厥冷，晬时脉还，手足温者生，脉不还者死。\",\n          \"pdfPages\": [\n            31\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-369\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 369,\n          \"text\": \"伤寒下利，日十余行，脉反实者，死。\",\n          \"pdfPages\": [\n            32\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-370\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 370,\n          \"text\": \"下利清谷，里寒外热，汗出而厥者，通脉四逆汤主之。\",\n          \"pdfPages\": [\n            32\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-371\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 371,\n          \"text\": \"热利下重者，白头翁汤主之。\",\n          \"pdfPages\": [\n            32\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-372\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 372,\n          \"text\": \"下利腹胀满，身体疼痛者，先温其里，乃攻其表。温里宜四逆汤，攻表宜桂枝汤。\",\n          \"pdfPages\": [\n            32\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-373\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 373,\n          \"text\": \"下利欲饮水者，以有热故也，白头翁汤主之。\",\n          \"pdfPages\": [\n            32\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-374\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 374,\n          \"text\": \"下利谵语者，有燥屎也，宜小承气汤。\",\n          \"pdfPages\": [\n            32\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-375\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 375,\n          \"text\": \"下利后更烦，按之心下濡者，为虚烦也，宜栀子豉汤。\",\n          \"pdfPages\": [\n            32\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-376\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 376,\n          \"text\": \"呕家有痈脓者，不可治呕，脓尽自愈。\",\n          \"pdfPages\": [\n            32\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-377\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 377,\n          \"text\": \"呕而脉弱，小便复利，身有微热，见厥者难治，四逆汤主之。\",\n          \"pdfPages\": [\n            32\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-378\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 378,\n          \"text\": \"干呕，吐涎沫，头痛者，吴茱萸汤主之。\",\n          \"pdfPages\": [\n            32\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-379\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 379,\n          \"text\": \"呕而发热者，小柴胡汤主之。\",\n          \"pdfPages\": [\n            32\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-380\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 380,\n          \"text\": \"伤寒大吐大下之，极虚，复极汗者，其人外气怫郁，复与之水，以发其汗，因得哕。所以然者，胃中寒冷故也。\",\n          \"pdfPages\": [\n            32\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-381\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-08\",\n          \"number\": 381,\n          \"text\": \"伤寒哕而腹满，视其前后，知何部不利，利之即愈。\",\n          \"pdfPages\": [\n            32\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        }\n      ]\n    },\n    {\n      \"id\": \"pdf-chapter-09\",\n      \"title\": \"辨霍乱病脉证并治\",\n      \"start\": 382,\n      \"end\": 391,\n      \"verses\": [\n        {\n          \"id\": \"pdf-shanghan-382\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-09\",\n          \"number\": 382,\n          \"text\": \"问曰：病有霍乱者何？答曰：呕吐而利，此名霍乱。\",\n          \"pdfPages\": [\n            33\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-383\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-09\",\n          \"number\": 383,\n          \"text\": \"问曰：病发热头痛，身疼恶寒吐利者，此属何病？答曰：此名霍乱。霍乱自吐下，又利止，复更发热也。\",\n          \"pdfPages\": [\n            33\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-384\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-09\",\n          \"number\": 384,\n          \"text\": \"伤寒，其脉微涩者，本是霍乱，今是伤寒，却四五日，至阴经上，转入阴必利，本呕下利者，不可治也。欲似大便，而反失气，仍不利者，此属阳明也，便必硬，十三日愈。所以然者，经尽故也。下利后，当便硬，硬则能食者愈。今反不能食，到后经中，颇能食，复过一经能食，过之一日当愈，不愈者，不属阳明也。\",\n          \"pdfPages\": [\n            33\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-385\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-09\",\n          \"number\": 385,\n          \"text\": \"恶寒，脉微而复利，利止，亡血也，四逆加人参汤主之。\",\n          \"pdfPages\": [\n            33\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-386\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-09\",\n          \"number\": 386,\n          \"text\": \"霍乱，头痛发热，身疼痛，热多欲饮水者，五苓散主之；寒多不用水者，理中丸主之。\",\n          \"pdfPages\": [\n            33\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-387\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-09\",\n          \"number\": 387,\n          \"text\": \"吐利止，而身痛不休者，当消息和解其外，宜桂枝汤小和之。\",\n          \"pdfPages\": [\n            33\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-388\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-09\",\n          \"number\": 388,\n          \"text\": \"吐利汗出，发热恶寒，四肢拘急，手足厥冷者，四逆汤主之。\",\n          \"pdfPages\": [\n            33\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-389\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-09\",\n          \"number\": 389,\n          \"text\": \"既吐且利，小便复利，而大汗出，下利清谷，内寒外热，脉微欲绝者，四逆汤主之。\",\n          \"pdfPages\": [\n            33\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-390\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-09\",\n          \"number\": 390,\n          \"text\": \"吐已下断，汗出而厥，四肢拘急不解，脉微欲绝者，通脉四逆加猪胆汤主之。\",\n          \"pdfPages\": [\n            33\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-391\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-09\",\n          \"number\": 391,\n          \"text\": \"吐利发汗，脉平，小烦者，以新虚不胜谷气故也。\",\n          \"pdfPages\": [\n            33\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        }\n      ]\n    },\n    {\n      \"id\": \"pdf-chapter-10\",\n      \"title\": \"辨阴阳易后劳复病脉证并治\",\n      \"start\": 392,\n      \"end\": 398,\n      \"verses\": [\n        {\n          \"id\": \"pdf-shanghan-392\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-10\",\n          \"number\": 392,\n          \"text\": \"伤寒阴易之为病，其人身体重，少气，少腹里急，或引阴中拘挛，热上冲胸，头重不欲举，眼中生花，膝胫拘急者，烧裈散主之。\",\n          \"pdfPages\": [\n            34\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-393\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-10\",\n          \"number\": 393,\n          \"text\": \"大病差后劳复者，枳实栀子豉汤主之。\",\n          \"pdfPages\": [\n            34\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-394\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-10\",\n          \"number\": 394,\n          \"text\": \"伤寒差以后，更发热，小柴胡汤主之。脉浮者，以汗解之；脉沉实者，以下解之。\",\n          \"pdfPages\": [\n            34\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-395\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-10\",\n          \"number\": 395,\n          \"text\": \"大病差后，从腰以下有水气者，牡蛎泽泻散主之。\",\n          \"pdfPages\": [\n            34\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-396\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-10\",\n          \"number\": 396,\n          \"text\": \"大病差后，喜唾，久不了了，胸上有寒，当以丸药温之，宜理中丸。\",\n          \"pdfPages\": [\n            34\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-397\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-10\",\n          \"number\": 397,\n          \"text\": \"伤寒解后，虚羸少气，气逆欲吐，竹叶石膏汤主之。\",\n          \"pdfPages\": [\n            34\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        },\n        {\n          \"id\": \"pdf-shanghan-398\",\n          \"bookId\": \"shanghanlun\",\n          \"chapterId\": \"pdf-chapter-10\",\n          \"number\": 398,\n          \"text\": \"病人脉已解，而日暮微烦，以病新差，人强与谷，脾胃气尚弱，不能消谷，故令微烦，损谷则愈。\",\n          \"pdfPages\": [\n            34\n          ],\n          \"pdfFile\": \"《伤寒论》条文.pdf\"\n        }\n      ]\n    }\n  ],\n  \"issues\": []\n}";

const sampleEditionManifest="[[\"ty-001\",1,\"taiyang-shang\",null,\"太阳之为病，脉浮，头项强痛而恶寒。\"],[\"ty-002\",2,\"taiyang-shang\",null,\"太阳病，发热，汗出，恶风，脉缓者，名为中风。\"],[\"ty-003\",3,\"taiyang-shang\",null,\"太阳病，或已发热，或未发热，必恶寒，体痛，呕逆，脉阴阳俱紧者，名曰伤寒。\"],[\"ty-004\",4,\"taiyang-shang\",null,\"伤寒一日，太阳受之，脉若静者，为不传。颇欲吐，若燥烦，脉数急者，为传也。\"],[\"ty-005\",5,\"taiyang-shang\",null,\"伤寒二三日，阳明少阳证不见者，为不传也。\"],[\"ty-006\",6,\"taiyang-shang\",null,\"太阳病，发热而渴，不恶寒者，为温病。若发汗已，身灼热者，名曰风温。风温为病，脉阴阳俱浮，自汗出，身重，多眠睡，鼻息必鼾，语言难出。若被下者，小便不利，直视失溲；若被火者，微发黄色，剧则如惊痫，时瘛疭，若火熏之。一逆尚引日，再逆促命期。\"],[\"ty-007\",7,\"taiyang-shang\",null,\"病有发热恶寒者，发于阳也；无热恶寒者，发于阴也。发于阳者，七日愈；发于阴者，六日愈。以阳数七，阴数六故也。\"],[\"ty-008\",8,\"taiyang-shang\",null,\"太阳病，头痛至七日以上自愈者，以行其经尽故也。若欲作再经者，针足阳明，使经不传则愈。\"],[\"ty-009\",9,\"taiyang-shang\",null,\"太阳病欲解时，从巳至未上。\"],[\"ty-010\",10,\"taiyang-shang\",null,\"风家，表解而不了了者，十二日愈。\"],[\"ty-011\",11,\"taiyang-shang\",null,\"病人身大热，反欲得近衣者，热在皮肤，寒在骨髓也；身大寒，反不欲近衣者，寒在皮肤，热在骨髓也。\"],[\"ty-012\",12,\"taiyang-shang\",null,\"太阳中风，阳浮而阴弱。阳浮者，热自发；阴弱者，汗自出。啬啬恶寒，淅淅恶风，翕翕发热，鼻鸣干呕者，桂枝汤主之。\"],[\"ty-013\",13,\"taiyang-shang\",null,\"太阳病，头痛，发热，汗出，恶风者，桂枝汤主之。\"],[\"ty-014\",14,\"taiyang-shang\",null,\"太阳病，项背强几几，反汗出恶风者，桂枝加葛根汤主之。\"],[\"ty-015\",15,\"taiyang-shang\",null,\"太阳病，下之后，其气上冲者，可与桂枝汤，方用前法。若不上冲者，不可与之。\"],[\"ty-016\",16,\"taiyang-shang\",null,\"太阳病三日，已发汗，若吐，若下，若温针，仍不解者，此为坏病，桂枝不中与也。观其脉证，知犯何逆，随证治之。桂枝本为解肌，若其人脉浮紧，发热汗不出者，不可与也。常须识此，勿令误也。\"],[\"ty-017\",17,\"taiyang-shang\",null,\"若酒客病，不可与桂枝汤，得汤则呕，以酒客不喜甘故也。\"],[\"ty-018\",18,\"taiyang-shang\",null,\"喘家，作桂枝汤，加厚朴、杏子仁。\"],[\"ty-019\",19,\"taiyang-shang\",null,\"凡服桂枝汤吐者，其后必吐脓血也。\"],[\"ty-020\",20,\"taiyang-shang\",null,\"太阳病，发汗，遂漏不止，其人恶风，小便难，四支微急，难以屈伸者，桂枝加附子汤主之。\"],[\"ty-021\",21,\"taiyang-shang\",null,\"太阳病，下之后，脉促胸满者，桂枝去芍药汤主之。\"],[\"ty-022\",22,\"taiyang-shang\",null,\"若微恶寒者，去芍药方中加附子汤主之。\"],[\"ty-023\",23,\"taiyang-shang\",null,\"太阳病，得之八九日，如疟状，发热恶寒，热多寒少，其人不呕，清便欲自可，一日二三度发。脉微缓者，为欲愈也；脉微而恶寒者，此阴阳俱虚，不可更发汗、更下、更吐也。面色反有热色者，未欲解也，以其不能得小汗出，身必痒，宜桂枝麻黄各半汤。\"],[\"ty-024\",24,\"taiyang-shang\",null,\"太阳病，初服桂枝汤，反烦不解者，先刺风池、风府，却与桂枝汤则愈。\"],[\"ty-025\",25,\"taiyang-shang\",null,\"服桂枝汤，大汗出，脉洪大者，与桂枝汤，如前法。若形如疟，日再发者，汗出必解，宜桂枝二麻黄一汤。\"],[\"ty-026\",26,\"taiyang-shang\",null,\"服桂枝汤，大汗出后，大烦渴不解，脉洪大者，白虎加人参汤主之。\"],[\"ty-027\",27,\"taiyang-shang\",null,\"太阳病，发热恶寒，热多寒少，脉微弱者，此无阳也，不可发汗，宜桂枝二越婢一汤。\"],[\"ty-028\",28,\"taiyang-shang\",null,\"服桂枝汤，或下之，仍头项强痛，翕翕发热，无汗，心下满微痛，小便不利者，桂枝去桂加茯苓白术汤主之。\"],[\"ty-029\",29,\"taiyang-shang\",null,\"伤寒脉浮，自汗出，小便数，心烦，微恶寒，脚挛急，反与桂枝汤，欲攻其表，此误也。得之便厥，咽中干，烦燥吐逆者，作甘草干姜汤与之，以复其阳。若厥愈足温者，更作芍药甘草汤与之，其脚即伸。若胃气不和谵语者，少与调胃承气汤。若重发汗，复加烧针者，四逆汤主之。\"],[\"ty-030\",30,\"taiyang-shang\",null,\"问曰：证象阳旦，按法治之而增剧，厥逆，咽中干，两胫拘急而谵语。师曰：至夜半，手足当温，两脚当伸。后如师言。何以知此？答曰：寸口脉浮而大，浮则为风，大则为虚。风则生微热，虚则两胫挛，病证象桂枝，因加附子参其间，增桂令汗出，附子温经，亡阳故也。厥逆，咽中干，烦燥，阳明内结，谵语烦乱，更饮甘草干姜汤，夜半阳气还，两足当热，胫尚微拘急。重与芍药甘草汤，尔乃胫伸。以承气汤微溏，则止其谵语，故知病可愈。\"]]";


const workspaceSnapshotKey='qihuang-pre-restore-snapshot-v1';
const workspaceCorpusKey='qihuang-local-pdf-corpus-v1',workspaceSelectionKey='qihuang-selected-corpus-v1';
const isWorkspaceKey=key=>['qihuang-v1','qihuang-study-v3',stablePdfStudyKey,workspaceCorpusKey,workspaceSelectionKey].includes(key)||/^qihuang-study-pdf-[a-f0-9]{64}$/.test(key)||/^qihuang-study-edition-[a-f0-9]{16}$/.test(key);
function workspaceMemory(entries){const data=new Map(Object.entries(entries));return {get length(){return data.size},key:i=>[...data.keys()][i]??null,getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)}}
function workspaceEntries(storage){const entries=Object.create(null);for(let i=0;i<storage.length;i++){const key=storage.key(i);if(key&&isWorkspaceKey(key))entries[key]=storage.getItem(key)}return entries}
function validateWorkspaceEntries(entries,sample,reference){
 if(!entries||typeof entries!=='object'||Array.isArray(entries))throw Error('备份内容无效');
 for(const [key,value] of Object.entries(entries))if(!isWorkspaceKey(key)||typeof value!=='string')throw Error('备份包含不支持的数据');
 const selected=entries[workspaceSelectionKey];if(selected!==undefined&&!['pdf','sample'].includes(selected))throw Error('经典版本选择无效');
 const local=entries[workspaceCorpusKey]!==undefined?parsePdfCorpus(entries[workspaceCorpusKey]):reference;
 const isReference=local.filename===reference.filename&&corpusManifest(local)===corpusManifest(reference);
 if(!isReference&&local.id===reference.id)throw Error('备份中的经典内容与已知版本不一致，无法安全恢复');
 const sampleStore=workspaceMemory(entries),sampleLoaded=loadStudy(sampleStore,sample);if(sampleLoaded.readOnly)throw Error('备份中的旧版学习记录无效');
 if(entries['qihuang-v1']!==undefined){const old=loadStudy(workspaceMemory({'qihuang-v1':entries['qihuang-v1']}),sample);if(old.readOnly)throw Error('备份中的旧版记录无效')}
 const customs=[];for(const [key,value] of Object.entries(entries))if(key.startsWith('qihuang-study-edition-')){const e=JSON.parse(value),c=parsePdfCorpus(e.corpus);if(e.format!=='qihuang-custom-study'||e.version!==1||e.filename!==c.filename||e.manifest!==corpusManifest(c)||customEditionKey(c)!==key||!validStudy(e.state,c.passages))throw Error('其他经典版本的学习记录无效');customs.push({key,corpus:c,raw:e.corpus,state:e.state})}
 const unverified=[];const pdfIds=new Map([[reference.id,reference],[local.id,local],...customs.map(x=>[x.corpus.id,x.corpus])]);for(const [key,value] of Object.entries(entries)){
  if(key.startsWith('qihuang-study-pdf-')){const id=key.slice('qihuang-study-pdf-'.length),c=pdfIds.get(id);if(!c){unverified.push(key);continue}let state;try{state=JSON.parse(value)}catch{throw Error('备份中的学习记录无法读取')}if(!validStudy(state,c.passages))throw Error('备份中的学习记录无效')}
 }
 const referenceEntries={...entries};for(const key of Object.keys(referenceEntries))if(key.startsWith('qihuang-study-edition-')||key.startsWith('qihuang-study-pdf-')&&key!==`qihuang-study-pdf-${reference.id}`&&!(isReference&&key===`qihuang-study-pdf-${local.id}`))delete referenceEntries[key];
 const pdfLoaded=loadStablePdfStudy(workspaceMemory(referenceEntries),reference,reference);if(pdfLoaded.readOnly)throw Error(pdfLoaded.message);
 const customKey=`qihuang-study-pdf-${local.id}`,customLoaded=!isReference?loadStudy(sampleStore,local.passages,customKey):null;if(customLoaded?.readOnly)throw Error('其他经典版本的学习记录无效');
 if(!isReference&&entries[customKey]!==undefined&&!customs.some(x=>x.key===customEditionKey(local)))customs.push({key:customEditionKey(local),corpus:local,raw:entries[workspaceCorpusKey],state:customLoaded.state});
 return {sample:sampleLoaded.state,pdf:pdfLoaded.state,local,customs,unverified,hasSample:entries['qihuang-v1']!==undefined||entries['qihuang-study-v3']!==undefined,hasPdf:entries[stablePdfStudyKey]!==undefined||entries[`qihuang-study-pdf-${reference.id}`]!==undefined||isReference&&entries[customKey]!==undefined};
}
function exportWorkspaceBackup(storage,sample,reference){
 const entries=workspaceEntries(storage);validateWorkspaceEntries(entries,sample,reference);
 if(entries[workspaceSelectionKey]===undefined)entries[workspaceSelectionKey]=entries['qihuang-study-v3']!==undefined||entries['qihuang-v1']!==undefined?'sample':'pdf';
 const manifests={sample:corpusManifest({passages:sample}),pdf:corpusManifest(reference)};
 const raw=JSON.stringify({format:'qihuang-workspace',version:1,manifests,entries},null,2);if(new TextEncoder().encode(raw).length>maxStudyBackupBytes)throw Error('完整备份过大，无法安全导出');return raw;
}
function previewWorkspaceImport(raw,storage,sample,reference,mode='merge'){
 if(new TextEncoder().encode(raw).length>maxStudyBackupBytes)throw Error('备份文件过大');
 const value=JSON.parse(raw);if(value?.format!=='qihuang-workspace'||value.version!==1||!['merge','restore'].includes(mode))throw Error('不支持的完整备份格式');
 if(value.manifests?.sample!==corpusManifest({passages:sample})||value.manifests?.pdf!==corpusManifest(reference))throw Error('备份中的经典来源、条文内容或顺序不匹配，无法安全恢复');
 const incoming=validateWorkspaceEntries(value.entries,sample,reference),currentEntries=workspaceEntries(storage),current=validateWorkspaceEntries(currentEntries,sample,reference),writes=Object.create(null);
 if(value.entries['qihuang-v1']!==undefined&&currentEntries['qihuang-v1']!==undefined&&value.entries['qihuang-v1']!==currentEntries['qihuang-v1'])throw Error('两份旧版原始记录不同，无法安全合并旧版笔记；原数据未修改，请保留备份并核对。');
 for(const key of incoming.unverified)if(currentEntries[key]!==undefined&&currentEntries[key]!==value.entries[key])throw Error('存在无法核对来源且内容不同的旧记录，已停止导入；原数据未修改。');
 for(const item of incoming.customs){
  const existing=current.customs.find(x=>x.key===item.key);
  if(existing&&(existing.corpus.filename!==item.corpus.filename||corpusManifest(existing.corpus)!==corpusManifest(item.corpus)))throw Error('经典版本标识冲突，无法安全恢复');
  const oldState=existing?.state||loadStudy(workspaceMemory({}),item.corpus.passages,`qihuang-study-pdf-${item.corpus.id}`).state;
  const merged=mode==='merge'?previewStudyImport(JSON.stringify({...item.state,format:'qihuang-study',version:3,corpusId:'custom'}),oldState,item.corpus.passages,'custom').next:null;
  const next=mode==='restore'?item.state:{...merged,settings:oldState.settings,settingsCustomized:oldState.settingsCustomized,session:oldState.session??null,parkedSession:oldState.parkedSession??null};
  if(!validStudy(next,item.corpus.passages))throw Error('其他经典版本的学习记录无效');
  writes[item.key]=JSON.stringify({format:'qihuang-custom-study',version:1,filename:item.corpus.filename,manifest:corpusManifest(item.corpus),corpus:item.raw,state:next});
 }

 for(const [name,has,list,oldState,newState,key] of [['sample',incoming.hasSample,sample,current.sample,incoming.sample,'qihuang-study-v3'],['pdf',incoming.hasPdf,reference.passages,current.pdf,incoming.pdf,stablePdfStudyKey]]){
  if(!has)continue;
  const merged=mode==='merge'?previewStudyImport(JSON.stringify({...newState,format:'qihuang-study',version:3,corpusId:name}),oldState,list,name).next:null;
  const next=mode==='restore'?newState:{...merged,settings:oldState.settings,settingsCustomized:oldState.settingsCustomized,session:oldState.session??null,parkedSession:oldState.parkedSession??null};
  if(!validStudy(next,list))throw Error('合并后的学习记录无效');
  writes[key]=name==='pdf'?JSON.stringify({format:'qihuang-edition-study',version:1,manifest:corpusManifest(reference),state:next}):JSON.stringify(next);
 }
 for(const key of ['qihuang-v1',...Object.keys(value.entries).filter(k=>k.startsWith('qihuang-study-pdf-'))])if(value.entries[key]!==undefined&&currentEntries[key]===undefined&&writes[key]===undefined)writes[key]=value.entries[key];
 if(mode==='restore'&&value.entries[workspaceCorpusKey]!==undefined&&currentEntries[workspaceCorpusKey]!==undefined&&(current.local.filename!==incoming.local.filename||corpusManifest(current.local)!==corpusManifest(incoming.local))&&current.customs.length)throw Error('当前已有不同来源的本地经典，请先导出备份并核对版本。');
 if(mode==='restore')for(const key of [workspaceCorpusKey,workspaceSelectionKey])if(value.entries[key]!==undefined)writes[key]=value.entries[key];
 return {mode,writes,unverified:incoming.unverified.length,versions:[...(incoming.hasSample?['旧版示例']:[]),...(incoming.hasPdf?['398 条版本']:[]),...incoming.customs.map(x=>`本地经典：${x.corpus.filename}`)],assessments:(incoming.hasSample?incoming.sample.assessmentHistory.length:0)+(incoming.hasPdf?incoming.pdf.assessmentHistory.length:0)+incoming.customs.reduce((n,x)=>n+(x.state.assessmentHistory||[]).length,0),dictations:(incoming.hasSample?incoming.sample.dictations.length:0)+(incoming.hasPdf?incoming.pdf.dictations.length:0)+incoming.customs.reduce((n,x)=>n+x.state.dictations.length,0),practice:(incoming.hasSample?incoming.sample.practiceHistory.length:0)+(incoming.hasPdf?incoming.pdf.practiceHistory.length:0)+incoming.customs.reduce((n,x)=>n+(x.state.practiceHistory||[]).length,0)};
}
function applyWorkspaceImport(storage,preview){
 const before=Object.create(null);for(const key of Object.keys(preview.writes))before[key]=storage.getItem(key);
 if(Object.keys(preview.writes).length){
  const snapshot=JSON.stringify({format:'qihuang-restore-snapshot',version:1,entries:before});
  if(new TextEncoder().encode(snapshot).length>maxStudyBackupBytes)throw Error('本地快照过大，无法安全恢复，请先导出备份');
  try{storage.setItem(workspaceSnapshotKey,snapshot);if(storage.getItem(workspaceSnapshotKey)!==snapshot)throw Error()}catch{throw Error('无法创建恢复前快照，请检查存储空间并先导出备份')}
 }
 try{for(const [key,value] of Object.entries(preview.writes))if(value===null)storage.removeItem(key);else storage.setItem(key,value)}catch{
  let rollback=true;for(const [key,value] of Object.entries(before))try{if(value===null)storage.removeItem(key);else storage.setItem(key,value)}catch{rollback=false}
  throw Error(rollback?'导入失败，原数据已恢复；请检查存储空间':'导入失败且无法自动回滚，请保留数据并从恢复前快照或导出备份恢复');
 }
}
function previewWorkspaceSnapshot(storage,sample,reference){
 const raw=storage.getItem(workspaceSnapshotKey);if(!raw)throw Error('没有可恢复的本地快照');
 const value=JSON.parse(raw);if(value?.format!=='qihuang-restore-snapshot'||value.version!==1||!value.entries||typeof value.entries!=='object'||Array.isArray(value.entries))throw Error('本地快照无效');
 const combined=workspaceEntries(storage),writes=Object.create(null);
 for(const [key,entry] of Object.entries(value.entries)){if(!isWorkspaceKey(key)||entry!==null&&typeof entry!=='string')throw Error('本地快照无效');writes[key]=entry;if(entry===null)delete combined[key];else combined[key]=entry}
 validateWorkspaceEntries(combined,sample,reference);
 return {mode:'restore',writes};
}

const corpusKey='qihuang-local-pdf-corpus-v1',selectionKey='qihuang-selected-corpus-v1';
function createCorpusShell(React,{storage,passages,chapter,source,CompanionPanel}){
 const h=React.createElement;
 return function CorpusShell(){
  const [raw]=React.useState(()=>{try{const stored=storage?.getItem(corpusKey);return stored!==null&&stored!==undefined?stored:storage?.getItem(selectionKey)==='pdf'?'':bundledPdfRaw}catch{return ''}});
  const [selected,setSelected]=React.useState(()=>{try{const saved=storage?.getItem(selectionKey);if(saved==='pdf'||saved==='sample')return saved;return storage?.getItem('qihuang-study-v3')!==null||storage?.getItem('qihuang-v1')!==null?'sample':'pdf'}catch{return 'sample'}});
  const [selectionError,setSelectionError]=React.useState('');
  let corpus;try{corpus=raw?parsePdfCorpus(raw):null}catch{corpus=null}
  const active=selected==='pdf'&&corpus?corpus:null;const list=active?active.passages:passages;
  const referencePdf=parsePdfCorpus(bundledPdfRaw);const knownPdf=active&&active.filename===referencePdf.filename&&corpusManifest(active)===corpusManifest(referencePdf);
  const loaded=React.useMemo(()=>{if(active){if(knownPdf)return loadStablePdfStudy(storage,active,referencePdf);return loadCustomStudy(storage,active,raw)}const sample=loadStudy(storage,list);return corpusManifest({passages})===sampleEditionManifest?sample:{...sample,readOnly:true,message:'旧版示例的条文内容或顺序发生变化，无法安全对应学习记录。原数据未修改，请核对版本。'}},[active?.id,raw,storage]);
  const save=React.useCallback(next=>!loaded.readOnly&&(active?(knownPdf?saveStablePdfStudy(storage,next,active):saveCustomStudy(storage,next,active,raw)):saveStudy(storage,next,list)),[loaded.readOnly,active?.id,raw,storage]);
  const View=React.useMemo(()=>{
   function EditionControl(){
    const [message,setMessage]=React.useState('');
    if(!corpus)return null;
    function change(){try{const next=active?'sample':'pdf';if(next==='pdf'&&storage.getItem(corpusKey)===null)storage.setItem(corpusKey,raw);storage.setItem(selectionKey,next);setSelected(next)}catch{setMessage('切换失败，请检查本地存储。')}}
    return h('section',null,h('h2',null,'经典版本'),h('p',null,active?'当前为 398 条版本。旧版示例和它的记录仍单独保留。':'当前为旧版示例。切换至 398 条版本后，两版记录分别保存，不自动对应。'),h('button',{type:'button',onClick:change},active?'查看旧版示例':'使用 398 条版本'),h('p',{role:'status'},message));
   }
   const reference=parsePdfCorpus(bundledPdfRaw);
   function verifySample(){if(corpusManifest({passages})!==sampleEditionManifest)throw Error('旧版示例的条文内容或顺序发生变化，无法安全处理备份')}
   const WorkspaceBackup={
    compatibleIds:knownPdf?[reference.id]:[],
    export:()=>{verifySample();return exportWorkspaceBackup(storage,passages,reference)},
    preview:(raw,mode)=>{verifySample();return previewWorkspaceImport(raw,storage,passages,reference,mode)},
    wrapLegacy:state=>JSON.stringify({format:'qihuang-workspace',version:1,manifests:{sample:corpusManifest({passages}),pdf:corpusManifest(reference)},entries:active?(knownPdf?{[stablePdfStudyKey]:JSON.stringify({format:'qihuang-edition-study',version:1,manifest:corpusManifest(reference),state})}:{[`qihuang-study-pdf-${active.id}`]:JSON.stringify(state),[corpusKey]:raw,[selectionKey]:'pdf'}):{'qihuang-study-v3':JSON.stringify(state)}}),
    snapshot:()=>{verifySample();return previewWorkspaceSnapshot(storage,passages,reference)},
    apply:(raw,mode)=>{verifySample();const preview=mode==='snapshot'?previewWorkspaceSnapshot(storage,passages,reference):previewWorkspaceImport(raw,storage,passages,reference,mode);applyWorkspaceImport(storage,preview);const result=active?(knownPdf?loadStablePdfStudy(storage,active,reference):loadCustomStudy(storage,active,raw)):loadStudy(storage,passages);if(result.readOnly)throw Error(result.message||'恢复后无法读取学习记录');return result.state}
   };
   return createStudyView(React,{passages:list,chapter:active?'伤寒论':chapter,source,save,CompanionPanel,EditionControl,WorkspaceBackup,corpusId:active?.id||'builtin'});
  },[active?.id,save]);
  if(selected==='pdf'&&!corpus)return h('div',{role:'alert'},h('p',null,'本地 PDF 数据缺失或无法读取，已暂停进入学习。原有数据和学习记录未被覆盖，请先备份本地学习数据。'),h('button',{type:'button',onClick:()=>{try{storage.setItem(selectionKey,'sample');setSelected('sample');setSelectionError('')}catch{setSelectionError('无法保存版本选择')}}},'使用内置示例'),selectionError&&h('p',null,selectionError));
  return h(React.Fragment,null,raw&&!corpus&&h('p',{role:'alert'},'本地 PDF 数据无法读取，原数据未被覆盖；请先备份本地学习数据。'),(loaded.readOnly||loaded.message)&&h('p',{role:'alert'},loaded.message||'已有数据无法读取，已暂停保存，请先备份本地学习数据。'),h(View,{key:active?.id||'sample',initialState:loaded.state,readOnly:loaded.readOnly}));
 };
}

 const id='dsh-qihuang-workspace';
 function NewWorkspace({companion}){
  const [storage]=React.useState(browserStorage);
  const [View]=React.useState(()=>createCorpusShell(React,{storage,passages,chapter,source,CompanionPanel:createCompanionPanel(React,companion)}));
  return h('div',{className:'qh-study-host'},h(View));
 }
 function WorkspaceIcon({size=20}){return h('svg',{width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.8,'aria-hidden':true},h('path',{d:'M4 5.5c3-1.5 5.5-1.5 8 .5 2.5-2 5-2 8-.5v13c-3-1.5-5.5-1.5-8 .5-2.5-2-5-2-8-.5z'}),h('path',{d:'M12 6v13'}))}
 exports.inject=['slots','sidebarRightTabs','remote'];
 exports.apply=ctx=>{const companion={current:null};ctx.inject(['remote.session'],scope=>{companion.current=scope.remote;scope.effect(()=>()=>{companion.current=null})});ctx.effect(()=>{const style=document.createElement('style');style.textContent=CSS+".qh-study-host{container-type:inline-size;height:100%;overflow:auto}.qh-study-host *{box-sizing:border-box}.qh-study{max-width:720px;margin:auto;padding:32px 24px 64px}.qh-study h1{font:600 27px/1.3 'Songti SC',serif;margin:12px 0 18px}.qh-study h2{font-size:18px}.qh-study p{line-height:1.7}.qh-eyebrow{font-size:13px;color:#74867b}.qh-today,.qh-reading{background:#fff;border:1px solid #e0e9de;border-radius:16px;padding:24px;margin:24px 0}.qh-reading{background:#ebf2e9;min-height:180px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}.qh-reading p{font:22px/1.9 'Songti SC',serif;letter-spacing:.04em}.qh-top,.qh-row{display:flex;align-items:center;justify-content:space-between;gap:12px}.qh-review-detail{display:block;color:#74867b;font-size:12px}.qh-row>span{text-align:right}.qh-row{border-bottom:1px solid #e0e9de;padding:8px 0}.qh-ratings{display:flex;gap:8px;flex-wrap:wrap}.qh-study button{border:1px solid #bdcfc0;background:white;color:#356d56;padding:10px 16px;border-radius:8px;cursor:pointer;min-height:44px;margin:4px}.qh-study button.primary{background:#356d56;color:white;border-color:#356d56}.qh-study button:focus-visible,.qh-study select:focus-visible,.qh-study textarea:focus-visible{outline:3px solid #d4a75a}.qh-study label{display:block;margin:18px 0}.qh-study select,.qh-study input{margin-left:10px;padding:8px}.qh-study textarea{display:block;width:100%;min-height:110px;padding:12px;font:inherit}.qh-study summary{cursor:pointer;padding:14px 0}.qh-study a{color:#356d56}@media(max-width:480px){.qh-study{padding:20px 16px 40px}.qh-today,.qh-reading{padding:18px}.qh-ratings button{flex:1;min-width:95px}.qh-reading p{font-size:20px}}\n\n@container (max-width:480px){.qh-study{padding:20px 16px 40px}.qh-today,.qh-reading{padding:18px}.qh-ratings button{flex:1;min-width:95px}.qh-reading p{font-size:20px}}\n.qh-intro{color:#526b5c;margin-top:-8px}.qh-modules{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.qh-module{background:#fff;border:1px solid #dfe9dd;border-radius:12px;padding:16px}.qh-module h2{margin:0;font-size:17px}.qh-module p{color:#526b5c;font-size:14px}.qh-status{display:inline-block;color:#526b5c;font-size:13px;padding:7px 4px}@container (max-width:480px){.qh-modules{grid-template-columns:1fr}}\n\n.qh-dictation{margin:20px 0;padding:0 16px 14px;border:1px solid #dfe9dd;border-radius:10px;background:#fff}.qh-dictation summary{font-weight:600;color:#253b30}.qh-dictation-note{font-size:13px;color:#526b5c}.qh-study textarea{min-height:88px;max-height:240px;resize:vertical;field-sizing:content;border:1px solid #b9cbbd;border-radius:8px;background:#fdfefd;color:#253b30}.qh-study select,.qh-study input[type=file]{max-width:100%;border:1px solid #b9cbbd;border-radius:8px;color:#253b30;background:white}.qh-study button:disabled{opacity:.48;cursor:not-allowed}.qh-study button:hover:not(:disabled){border-color:#356d56}.qh-study a:focus-visible,.qh-study summary:focus-visible,.qh-study input:focus-visible{outline:3px solid #d4a75a;outline-offset:2px}.qh-chapter{border-bottom:1px solid #dfe9dd}.qh-chapter summary{font-weight:600}.qh-corpus{margin:20px 0;padding:12px;border:1px solid #dfe9dd;border-radius:10px}.qh-corpus input{display:block;margin:8px 0;max-width:100%}\n\n.qh-progress{display:block;width:100%;height:7px;accent-color:#356d56;border:0}.qh-progress::-webkit-progress-bar{background:#e3ebe1;border-radius:8px}.qh-progress::-webkit-progress-value{background:#356d56;border-radius:8px}\n\n.qh-dictation-result{padding:12px;border-radius:8px;background:#f3f7f1;overflow-wrap:anywhere}.qh-diff-mark{color:#9b3f33;font-weight:600}.qh-reveal-actions{display:flex;flex-wrap:wrap;gap:6px}.qh-top{flex-wrap:wrap}\n\n.qh-nav-progress{font-size:13px;color:#526b5c}.qh-study-host{background:#f7f9f4;color:#253b30;font:14px/1.6 system-ui,-apple-system,'PingFang SC',sans-serif}\n.qh-ai-entry{margin:16px 0}.qh-ai{display:flex;flex-direction:column;max-height:min(760px,85vh);padding:20px;background:#fff;border:1px solid #dfe9dd;border-radius:14px;gap:12px}.qh-ai-header{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}.qh-study .qh-ai-header h2{margin:0;font-size:19px}.qh-ai-subtitle,.qh-ai-notice,.qh-ai-empty,.qh-ai-status{color:#667c6d;font-size:13px}.qh-study .qh-ai p{margin:0}.qh-study .qh-ai-header button,.qh-study .qh-ai-presets button,.qh-study .qh-ai-copy{margin:0;padding:6px 10px;min-height:36px;font-size:13px}.qh-ai-presets{display:flex;flex-wrap:wrap;gap:8px}.qh-ai-chat{flex:1 1 auto;min-height:100px;overflow-y:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:4px 2px}.qh-ai-answer,.qh-ai-question{max-width:68ch;margin:0 0 18px;overflow-wrap:anywhere}.qh-ai-question{margin-left:auto;padding:10px 14px;border-radius:12px;background:#edf4ec;white-space:pre-wrap}.qh-ai-speaker{display:block;color:#526b5c;font-size:12px;margin-bottom:6px}.qh-ai-markdown{line-height:1.75;overflow-wrap:anywhere;word-break:break-word}.qh-study .qh-ai-markdown p{margin:8px 0}.qh-ai-markdown h3,.qh-ai-markdown h4,.qh-ai-markdown h5,.qh-ai-markdown h6{font-family:inherit;margin:18px 0 6px;line-height:1.45}.qh-ai-markdown h3{font-size:16px}.qh-ai-markdown ul,.qh-ai-markdown ol{padding-left:1.6em;margin:8px 0}.qh-ai-markdown blockquote{margin:10px 0;padding:2px 12px;border-left:3px solid #a9c4ae;color:#526b5c}.qh-ai-markdown code{background:#f1f5ef;border-radius:4px;padding:1px 4px}.qh-ai-markdown pre{max-width:100%;overflow:auto;white-space:pre-wrap}.qh-study .qh-ai-copy{border:0;padding-left:0;color:#667c6d}.qh-ai-error{color:#a12a25}.qh-ai-compose{flex:none;border-top:1px solid #e7eee5;padding-top:10px}.qh-study .qh-ai-compose label{margin:0 0 6px;font-weight:600}.qh-study .qh-ai-compose textarea{min-height:64px;max-height:120px;resize:vertical}.qh-study .qh-ai-compose button{display:block;margin:8px 0 0 auto}@container (max-width:480px){.qh-ai{padding:14px;max-height:78vh}.qh-ai-presets button{flex:1 1 40%}}\n.qh-random{border:1px solid #dfe9dd;border-radius:12px;padding:16px;margin:20px 0}.qh-random legend{font-weight:600}.qh-study .qh-random label{display:block;margin:10px 0}.qh-random input[type=radio]{margin:0 8px 0 0;accent-color:#356d56}.qh-random select{max-width:100%}.qh-study-host{font-size:16px}\n.qh-ai-chat,.qh-ai-answer,.qh-ai-markdown{min-width:0;max-width:100%}.qh-ai-table-scroll{max-width:100%;overflow-x:auto;margin:12px 0}.qh-ai-markdown table{border-collapse:collapse;width:max-content;min-width:100%;font-size:14px}.qh-ai-markdown th,.qh-ai-markdown td{border:1px solid #dfe9dd;padding:8px 12px;text-align:left;vertical-align:top;overflow-wrap:anywhere}.qh-ai-markdown th{background:#f3f7f1}.qh-ai-markdown pre{overflow-x:auto;white-space:pre;max-width:100%;padding:12px;background:#f3f7f1;border-radius:8px}.qh-ai-markdown pre code{padding:0;background:transparent}.qh-ai-markdown hr{border:0;border-top:1px solid #dfe9dd;margin:16px 0}.qh-ai-markdown .qh-study a{overflow-wrap:anywhere}\n.qh-ai{overflow-y:auto}.qh-ai-modes{display:flex;align-items:center;flex-wrap:wrap;gap:7px}.qh-study .qh-ai-modes button{margin:0;padding:6px 10px;font-size:13px}.qh-study .qh-ai-modes button[aria-pressed=true]{background:#356d56;color:white;border-color:#356d56}.qh-ai-group{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.qh-ai-group>strong{font-size:13px;color:#526b5c}.qh-study .qh-ai-web-button{display:inline-block;padding:6px 10px;border:1px solid #c9dacb;border-radius:7px;background:#fff;color:#305f4c;text-decoration:none;font-size:13px;line-height:1.65}.qh-study .qh-ai-web-button:hover{background:#edf4eb}.qh-study .qh-ai-web-button:focus-visible{outline:3px solid #d4a75a}.qh-ai details textarea{width:100%;min-height:120px}\n.qh-today h2{margin-top:0}.qh-today-count{font-size:18px;font-weight:600;margin-bottom:10px}.qh-today-breakdown{color:#526b5c;font-size:14px}.qh-today .qh-progress{height:9px}.qh-today .qh-dictation-note{margin:8px 0}\n";document.head.appendChild(style);return()=>style.remove()});ctx.effect(()=>ctx.sidebarRightTabs.register({id,kind:'qihuang',title:()=> '岐黄研习台',guide:[{id:'study',order:30,title:()=> '岐黄研习台',description:()=> '伤寒论 · 阅读与背诵'}]}));ctx.effect(()=>ctx.slots.inject('sidebar.right.pane.tab',()=>ctx.slots.register({name:'sidebar.right.pane.tab',key:id,inject:()=>({companion})},NewWorkspace)));ctx.effect(()=>ctx.slots.inject('main',()=>ctx.slots.register({name:'main',key:id,inject:()=>({companion})},NewWorkspace)));ctx.effect(()=>ctx.slots.inject('sidebar.panellist',()=>ctx.slots.register({name:'sidebar.panellist',id,order:20,label:()=> '岐黄研习台'},WorkspaceIcon)))};
 const CSS=`.qh-plan{background:#edf4eb;padding:16px 18px;border-radius:10px}.qh-plan h3{margin:0}.qh-goals{display:flex;flex-wrap:wrap;gap:16px}.qh-goals select{padding:5px;border:1px solid #b5c9b9;border-radius:5px;background:white}.qh-import{display:block;margin:12px 0}.qh-import input{display:block;margin-top:5px;max-width:100%}.qh{color:#253b30;background:#f7f9f4;padding:24px;font:14px/1.65 system-ui,sans-serif;overflow:auto;height:100%;box-sizing:border-box}.qh *{box-sizing:border-box}.qh>*{max-width:820px;margin-left:auto;margin-right:auto}.qh-header,.qh-paging{display:flex;justify-content:space-between;align-items:center;gap:12px}.qh h2,.qh h3,.qh-passage{font-family:STSong,Songti SC,serif}.qh h2{margin:4px 0;font-size:26px}.qh h3{font-size:19px}.qh small,.qh-sub,.qh-source{color:#526b5c}.qh-list{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}.qh button{border:1px solid #c9dacb;border-radius:7px;background:white;color:#305f4c;padding:7px 11px;cursor:pointer}.qh button.active,.qh button.primary{background:#356d56;color:white;border-color:#356d56}.qh button:disabled{opacity:.45;cursor:not-allowed}.qh button:focus-visible,.qh textarea:focus-visible{outline:3px solid #d4a75a}.qh-card{padding:18px;border:1px solid #dfe9dd;border-radius:10px;background:white}.qh-passage{background:#edf4eb;border-radius:8px;padding:20px;font-size:22px;line-height:1.9;letter-spacing:.05em}.qh textarea{display:block;width:100%;min-height:110px;padding:10px;border:1px solid #b5c9b9;border-radius:8px;font:inherit}.qh-paging{border-top:1px solid #e1e9df;margin-top:20px;padding-top:18px}.qh-source{font-size:12px}.qh a{color:#356d56}.qh .error{color:#a12a25;font-weight:700}.qh-diff{line-height:2}`;
 return module.exports;
}});
