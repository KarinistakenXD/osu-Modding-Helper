/* Small nearby mod excerpts. Uses the exact links emitted by native osu!web.
 * Never replaces the native duplicate-warning or its confirmation control.
 */
(() => {
 'use strict';
 const cache = new Map();
 const MAX = 6;
 const SEARCH_DISTANCE = 2000;
 const SEARCH_PAGES = 3;
 const searchClass = 'kmh-nearby-search';
 const draftSelector = 'textarea.beatmap-discussion-new__message-area';
 const threadTypes = new Map([['problem', 'Problem'], ['suggestion', 'Suggestion'], ['mapper_note', 'Mapper note'], ['praise', 'Praise']]);
 let searchId = 0;
 function timeOf(s){return String(s||'').match(/\b\d{2}:\d{2}:\d{3}\b/)?.[0]||'';}
 function idsOf(url) {
   try {
     const u = new URL(url,location.href);
     if (u.origin !== location.origin) return {};
     const direct = u.pathname.match(/^\/beatmapsets\/discussions\/(\d+)\/?$/);
     const hash = u.hash.match(/^#\/(\d+)(?:\/(\d+))?$/);
     if (!direct && !/^\/beatmapsets\/\d+\/discussion(?:\/|$)/.test(u.pathname)) return {};
     const discussionId = Number(direct?.[1] || hash?.[1]);
     return {discussionId: Number.isSafeInteger(discussionId) && discussionId > 0 ? discussionId : 0,
       postId: Number(hash?.[2] || 0)};
   } catch { return {}; }
 }
 function short(raw) {
   const cleaned=String(raw||'')
     .replace(/!\[([^\]]*)\]\([^)]+\)/g,'[image]')
     .replace(/\[([^\]]+)\]\([^)]+\)/g,'$1')
     .replace(/[`*_~>#]/g,'')
     .replace(/\s+/g,' ').trim();
   return cleaned.length>132?cleaned.slice(0,129)+'…':cleaned;
 }
 function localExcerpt(anchor){
   const {discussionId,postId}=idsOf(anchor.href);
   // React discussion rows already on the page are a better source than another API request.
   const selectors=['.beatmap-discussion-post','.beatmap-discussion','.beatmap-discussion-post__body'];
   for(const node of document.querySelectorAll(selectors.join(','))){
     if(node.closest('.kmh-nearby-list,.kmh-workspace-overlay'))continue;
     const related=[...node.querySelectorAll('a[href]')].some(a=>{
       const ids=idsOf(a.href);
       return ids.discussionId===discussionId && (!postId || ids.postId===postId || !ids.postId);
     });
     if(!related)continue;
     const text=node.querySelector('.osu-md--discussion,.beatmap-discussion-post__message,.beatmap-discussion-post__content .osu-md,.beatmap-discussion-post__message-content');
     const value=short(text?.textContent||'');
     if(value)return value;
   }
   return '';
 }
 function fetchText(anchor,sub){
   const {discussionId,postId}=idsOf(anchor.href);
   if(!discussionId)return;
   const key=discussionId+':'+postId;
   const existing=localExcerpt(anchor);
   if(existing){cache.set(key,existing);sub.textContent=existing;return;}
   if(cache.has(key)){sub.textContent=cache.get(key)||'Open discussion to read this post';return;}
   if(typeof chrome==='undefined'||!chrome.runtime?.sendMessage){sub.textContent='Open discussion to read this post';return;}
   if(cache.size>=60){sub.textContent='Open discussion to read this post';return;}
   sub.textContent='Loading preview…';
   const show=(value)=>{if(!sub.isConnected)return;const text=short(value);
     sub.textContent=text||'Open discussion to read this post';if(text)cache.set(key,text);
   };
   try{chrome.runtime.sendMessage({action:'fetchDiscussionPosts',discussionId},response=>{
     if(chrome.runtime.lastError || response?.error){
       sub.textContent=localExcerpt(anchor)||'Open discussion to read this post';return;
     }
     const posts=Array.isArray(response?.data?.posts)?response.data.posts:[];
     const p=posts.find(p=>+p.id===postId && !p.system && p.message)
          ||posts.find(p=>p.type==='first' && !p.system && p.message)
          ||posts.find(p=>!p.system && p.message);
     if(p?.message){show(p.message);return;}
     // Some clients return discussion records without posts. Try the discussion list as fallback.
     chrome.runtime.sendMessage({action:'fetchDiscussions',filters:{beatmapset_id:Number(location.pathname.match(/\/beatmapsets\/(\d+)/)?.[1])}},res=>{
       if(chrome.runtime.lastError||res?.error){sub.textContent=localExcerpt(anchor)||'Open discussion to read this post';return;}
       const d=(res?.data?.discussions||[]).find(d=>+d.id===discussionId);
       show(d?.starting_post?.message||d?.posts?.[0]?.message||localExcerpt(anchor));
     });
   });}catch{sub.textContent=localExcerpt(anchor)||'Open discussion to read this post';}
 }
 function searchContext(editor) {
   const route = location.pathname.match(/^\/beatmapsets\/(\d+)\/discussion\/(\d+)(?:\/timeline(?:\/[^/]+)?)?\/?$/);
   const time = editor.querySelector(draftSelector)?.value.match(/\b(\d{2,}):([0-5]\d)[:.](\d{3})/);
   if (!route || !time) return null;
   const setId = Number(route[1]), beatmapId = Number(route[2]);
   const timestamp = (Number(time[1]) * 60 + Number(time[2])) * 1000 + Number(time[3]);
   if (![setId, beatmapId, timestamp].every(Number.isSafeInteger) || setId < 1 || beatmapId < 1) return null;
   return {setId, beatmapId, timestamp, key: `${location.href}|${timestamp}`};
 }
 function formatTime(ms) {
   return [Math.floor(ms / 60000), Math.floor(ms / 1000) % 60, ms % 1000]
     .map((part, i) => String(part).padStart(i === 2 ? 3 : 2, '0')).join(':');
 }
 function pageData(setId) {
   try {
     // osu!web supplies the whole set's discussions and their posts in this payload.
     const data = JSON.parse(document.querySelector('script#json-beatmapset[type="application/json"]')?.textContent || 'null');
     return data?.id === setId ? data : null;
   } catch { return null; }
 }
 function requestDiscussions(setId, cursor) {
   const filters = {beatmapset_id: setId};
   if (cursor) filters.cursor_string = cursor;
   return new Promise((resolve, reject) => {
     chrome.runtime.sendMessage({action: 'fetchDiscussions', filters}, response => {
       if (chrome.runtime.lastError || !Array.isArray(response?.data?.discussions)) {
         reject(new Error(response?.status === 401 ? 'not_authenticated' : response?.error));
       } else {
         resolve(response.data);
       }
     });
   });
 }
 async function searchOtherDifficulties({setId, beatmapId, timestamp}, current) {
   const names = new Map(), matches = new Map();
   const collect = data => {
     for (const map of Array.isArray(data.beatmaps) ? data.beatmaps : []) {
       if (typeof map?.version === 'string' && (map.beatmapset_id == null || map.beatmapset_id === setId)) {
         names.set(map.id, map.version);
       }
     }
     for (const discussion of [...data.discussions, ...(Array.isArray(data.included_discussions) ? data.included_discussions : [])]) {
       if (discussion?.beatmapset_id !== setId || discussion.deleted_at || discussion.beatmap_id === beatmapId) continue;
       const {id, beatmap_id: diffId, timestamp: time} = discussion;
       if (!Number.isSafeInteger(id) || id < 1 || !Number.isSafeInteger(diffId) || diffId < 1 || !Number.isSafeInteger(time) || time < 0) continue;
       const distance = Math.abs(time - timestamp);
       if (distance <= SEARCH_DISTANCE) matches.set(id, {id, diffId, time, distance, discussion});
     }
   };
   const local = pageData(setId);
   let cursor = '';
   if (Array.isArray(local?.discussions)) {
     collect(local);
   } else {
     // shortcut: fall back to at most 150 recent discussions when the full page payload is unavailable.
     for (let page = 0; page < SEARCH_PAGES; page++) {
       const data = await requestDiscussions(setId, cursor);
       if (!current()) return null;
       collect(data);
       const next = typeof data.cursor_string === 'string' ? data.cursor_string : '';
       if (!next) { cursor = ''; break; }
       if (next === cursor) break;
       cursor = next;
     }
   }
   const rows = [...matches.values()].sort((a, b) => a.distance - b.distance || a.time - b.time || a.id - b.id);
   return {rows, names, partial: Boolean(cursor)};
 }
 function searchNode(tag, className, label) {
   const node = document.createElement(tag);
   node.className = className;
   if (label) node.textContent = label;
   return node;
 }
 function renderSearchRows(list, {rows, names}, setId) {
   for (const {id, diffId, time, discussion} of rows.slice(0, MAX)) {
     const difficulty = names.get(diffId) || `Difficulty #${diffId}`;
     const status = discussion.resolved ? 'Resolved' : discussion.can_be_resolved ? 'Open' : '';
     const type = threadTypes.get(discussion.message_type) || 'Post';
     const post = discussion.starting_post || discussion.posts?.[0];
     const excerpt = !post?.deleted_at && !post?.system && typeof post?.message === 'string' ? short(post.message) : '';
     const item = document.createElement('li');
     const link = searchNode('a', `${searchClass}__thread`);
     link.href = `https://osu.ppy.sh/beatmapsets/${setId}/discussion/${diffId}/timeline#/${id}`;
     link.target = '_blank';
     link.rel = 'noopener noreferrer';
     link.append(searchNode('strong', `${searchClass}__difficulty`, difficulty),
       searchNode('span', `${searchClass}__meta`, [formatTime(time), type, status].filter(Boolean).join(' · ')),
       searchNode('span', `${searchClass}__excerpt`, excerpt || 'Excerpt unavailable'),
       searchNode('span', `${searchClass}__open`, 'Open thread ↗'));
     item.append(link);
     list.append(item);
   }
 }
 function mountSearch(editor) {
   const context = searchContext(editor);
   const existing = editor.querySelector(`.${searchClass}`);
   if (existing && existing.dataset.context === context?.key) return;
   existing?.remove();
   if (!context) return;
   const host = searchNode('div', searchClass);
   host.dataset.context = context.key;
   const button = searchNode('button', `${searchClass}__toggle`, 'Find nearby posts on other difficulties');
   button.type = 'button';
   button.setAttribute('aria-expanded', 'false');
   const panel = document.createElement('div');
   panel.id = `kmh-nearby-search-${++searchId}`;
   panel.hidden = true;
   button.setAttribute('aria-controls', panel.id);
   const status = searchNode('p', `${searchClass}__status`);
   status.setAttribute('role', 'status');
   const list = searchNode('ul', `${searchClass}__results`);
   panel.append(status, list);
   host.append(button, panel);
   editor.append(host);

   let run = 0;
   button.addEventListener('click', async () => {
     const turn = ++run;
     const current = () => turn === run && host.isConnected && searchContext(editor)?.key === context.key;
     if (!current()) { mountSearch(editor); return; }
     panel.hidden = !panel.hidden;
     button.setAttribute('aria-expanded', String(!panel.hidden));
     button.textContent = `${panel.hidden ? 'Find' : 'Hide'} nearby posts on other difficulties`;
     list.replaceChildren();
     if (panel.hidden) return;
     status.textContent = 'Searching other difficulties…';
     try {
       const result = await searchOtherDifficulties(context, current);
       if (!current()) return;
       const {rows, partial} = result;
       const range = `within ${SEARCH_DISTANCE / 1000} seconds of ${formatTime(context.timestamp)}`;
       status.textContent = rows.length
         ? `Showing ${Math.min(rows.length, MAX)} of ${rows.length} nearby posts ${range}.`
         : `No nearby posts found ${range}.`;
       if (partial) status.textContent += ' The search checked up to the first 150 discussions.';
       renderSearchRows(list, result, context.setId);
     } catch (error) {
       if (!current()) return;
       status.textContent = error.message === 'not_authenticated'
         ? 'Connect your osu! account in the extension settings to search discussions.'
         : 'Couldn’t search other difficulties. Close the results and try again.';
     } finally {
       if (host.isConnected && searchContext(editor)?.key !== context.key) mountSearch(editor);
     }
   });
 }
 function mount(){
   for(const editor of document.querySelectorAll('.beatmap-discussion-new')){
     mountSearch(editor);
     if(!/\/beatmapsets\/\d+\/discussion(?:\/|$)/.test(location.pathname))continue;
     const notice=editor.querySelector('.beatmap-discussion-new__notice');
     if(!notice)continue;
     const links=[...notice.querySelectorAll('a.js-beatmap-discussion--jump, .beatmap-discussion-new__notice-text a[href*="/discussion/"]')]
       .filter(a=>!a.closest('.kmh-nearby-list')&&idsOf(a.href).discussionId>0);
     if(!links.length)continue;
     let host=notice.querySelector('.kmh-nearby-list');
     const sig=links.map(a=>a.href).join('|');
     if(host && host.dataset.signature===sig)continue;
     host?.remove();
     host=document.createElement('div');host.className='kmh-nearby-list';host.dataset.signature=sig;
     host.setAttribute('aria-label','Nearby discussion excerpts');
     const title=document.createElement('strong');title.className='kmh-nearby-title';title.textContent='Nearby posts';host.append(title);
     for(const link of links.slice(0,MAX)){
       const item=document.createElement('div');item.className='kmh-nearby-item';
       const editorLink=document.createElement('a');
       editorLink.href='osu://edit/'+(timeOf(link.textContent)||'00:00:000');
       editorLink.className='beatmap-discussion-timestamp-decoration kmh-nearby-edit';
       editorLink.title='Open this timestamp in osu! editor';
       editorLink.textContent=timeOf(link.textContent)||'Timestamp';
       const post=document.createElement('a');post.href=link.href;post.className='kmh-nearby-open';
       post.title='View the matching discussion on osu!web';
       post.textContent='↗';
       const excerpt=document.createElement('span');excerpt.className='kmh-nearby-excerpt';
       excerpt.textContent=localExcerpt(link)||'Open discussion to read this post'; 
       item.append(editorLink,excerpt,post);host.append(item);
       const load=()=>fetchText(link,excerpt);
       // Keep frequent React renders cheap: only load when requested.
       let loaded=false;
       const loadOnce=()=>{if(loaded)return;loaded=true;load();};
       item.addEventListener('mouseenter',loadOnce);
       item.addEventListener('focusin',loadOnce);
       if(host.childElementCount<=4 && 'IntersectionObserver' in window){
         const io=new IntersectionObserver(entries=>{
           if(entries.some(e=>e.isIntersecting)){loadOnce();io.disconnect();}
         },{rootMargin:'35px'});
         io.observe(item);
       }
     }
     if(links.length>MAX){
       const more=document.createElement('span');more.className='kmh-nearby-extra';
       more.textContent=`+${links.length-MAX} more nearby posts — see native links above`;
       host.append(more);
     }
     const text=notice.querySelector('.beatmap-discussion-new__notice-text');
     (text||notice).insertAdjacentElement('afterend',host);
   }
 }
 window.KmhNearbyPreviews={reconcile:mount};
 document.addEventListener('focusin',e=>{if(e.target.closest?.('.beatmap-discussion-new'))mount();});
 document.addEventListener('input', e => {
   if (e.target.matches?.(draftSelector)) {
     const editor = e.target.closest('.beatmap-discussion-new');
     if (editor) mountSearch(editor);
   }
 });
 window.addEventListener('popstate', mount);
 window.addEventListener('hashchange', mount);
 window.navigation?.addEventListener('currententrychange', mount);
 document.addEventListener('turbo:load', mount);
 document.addEventListener('turbo:before-cache', () => {
   clearTimeout(observer._kmhTimer);
   document.querySelectorAll(`.${searchClass}`).forEach(host => host.remove());
 });
 const observer=new MutationObserver(muts=>{
   if(!muts.some(m=>!m.target.closest?.(`.kmh-nearby-list,.${searchClass}`)))return;
   clearTimeout(observer._kmhTimer);
   observer._kmhTimer=setTimeout(mount,220);
 });
 observer.observe(document.documentElement,{subtree:true,childList:true});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)mount();});
 mount();
})();
