import {passages,chapter,source} from './passages.js';
import {createCorpusShell} from './corpus-shell.js';
import {browserStorage} from './study-storage.js';
const storage=browserStorage();
const View=createCorpusShell(React,{storage,passages,chapter,source});
const root=ReactDOM.createRoot(document.querySelector('#app'));
root.render(React.createElement(View));
