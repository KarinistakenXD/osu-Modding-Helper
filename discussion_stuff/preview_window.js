// In-page window geometry. Gameplay fullscreen belongs to the player.
(() => {
    'use strict';
    function bind(panel, onMinimize) {
        const header = panel.querySelector('.kmh-toolkit-header');
        const move = panel.querySelector('[data-move-preview]');
        const resize = panel.querySelector('[data-resize-preview]');
        const minimize = panel.querySelector('[data-minimize-preview]');
        const maximize = panel.querySelector('[data-maximize-preview]');
        let saved, minimizedRect, pointer;
        const rect = () => ({left:panel.offsetLeft, top:panel.offsetTop, width:panel.offsetWidth, height:panel.offsetHeight});
        const topEdge = () => Math.max(innerWidth <= 660 ? 58 : 68,
            Math.min(innerHeight - 56, document.querySelector('.nav2')?.getBoundingClientRect().bottom || 0));
        function limits() {
            const top = panel.hasAttribute('data-maximized') ? topEdge() : 8;
            const available=Math.max(40,innerHeight-top-8);
            panel.style.maxHeight=available+'px';
            panel.style.minHeight=(panel.hasAttribute('data-minimized')?0:Math.min(240,available))+'px';
        }
        function place(box) {
            limits();
            const width = Math.min(Math.max(300, box.width), innerWidth - 16);
            const height = Math.min(Math.max(240, box.height), innerHeight - 16);
            // Keep the drag handle and some of the viewer available when parked below the page.
            const visibleHeight = Math.min(height, header.offsetHeight + 72);
            Object.assign(panel.style, {width:width+'px',height:height+'px',
                left:Math.max(8,Math.min(box.left,innerWidth-width-8))+'px',
                top:Math.max(8,Math.min(box.top,innerHeight-visibleHeight-8))+'px'});
        }
        function fit() {
            if(!panel.isConnected || !panel.hasAttribute('data-open'))return;
            limits();
            if (panel.hasAttribute('data-minimized')) {
                const box = rect();
                panel.style.left = Math.max(8,Math.min(box.left,innerWidth-box.width-8))+'px';
                panel.style.top = Math.max(8,Math.min(box.top,innerHeight-box.height-8))+'px';
            } else if (panel.hasAttribute('data-maximized')) {
                Object.assign(panel.style,{left:'8px',top:topEdge()+'px',width:(innerWidth-16)+'px',height:(innerHeight-topEdge()-8)+'px'});
            } else place(rect());
        }
        function restoreMinimized() {
            if (!panel.hasAttribute('data-minimized')) return;
            panel.removeAttribute('data-minimized');
            minimize.setAttribute('aria-label','Minimize preview');
            minimize.title = 'Minimize preview (pauses playback)';
            minimize.firstElementChild.className = 'fas fa-window-minimize';
            place(minimizedRect);
            fit();
        }
        minimize.onclick = () => {
            if (panel.hasAttribute('data-minimized')) { restoreMinimized(); return; }
            minimizedRect = rect();
            onMinimize();
            panel.setAttribute('data-minimized','');
            minimize.setAttribute('aria-label','Restore preview');
            minimize.title = 'Restore preview';
            minimize.firstElementChild.className = 'fas fa-window-restore';
            fit();
        };
        maximize.onclick = () => {
            restoreMinimized();
            const full = panel.toggleAttribute('data-maximized');
            if (full) saved = rect();
            else if (saved) place(saved);
            maximize.setAttribute('aria-label',full ? 'Restore preview size' : 'Maximize preview');
            maximize.title = full ? 'Restore preview size' : 'Maximize within page';
            maximize.firstElementChild.className = 'fas ' + (full ? 'fa-window-restore' : 'fa-window-maximize');
            fit();
        };
        function begin(event, resizing) {
            if (event.button !== 0 || panel.hasAttribute('data-maximized') || (resizing && panel.hasAttribute('data-minimized'))) return;
            if (!resizing && event.target !== header && !move.contains(event.target)) {
                const title=header.querySelector('strong');
                if(event.target!==title)return;
                const range=document.createRange();range.selectNodeContents(title);
                const text=range.getBoundingClientRect();
                if(event.clientX>=text.left&&event.clientX<=text.right&&event.clientY>=text.top&&event.clientY<=text.bottom)return;
            }
            pointer = {x:event.clientX,y:event.clientY,box:rect(),resizing};
            event.currentTarget.setPointerCapture(event.pointerId);
            event.preventDefault();
        }
        function drag(event) {
            if (!pointer) return;
            const dx=event.clientX-pointer.x, dy=event.clientY-pointer.y, box=pointer.box;
            if (panel.hasAttribute('data-minimized')) {
                panel.style.left=Math.max(8,Math.min(box.left+dx,innerWidth-panel.offsetWidth-8))+'px';
                panel.style.top=Math.max(8,Math.min(box.top+dy,innerHeight-panel.offsetHeight-8))+'px';
            } else place(pointer.resizing ? resized(box,dx,dy) : {...box,left:box.left+dx,top:box.top+dy});
        }
        const resized=(box,dx,dy)=>({...box,width:Math.min(box.width+dx,innerWidth-box.left-8),height:box.height+dy});
        const stop = () => { pointer=null; };
        for (const target of [header,resize]) {
            target.addEventListener('pointerdown',event=>begin(event,target===resize));
            target.addEventListener('pointermove',drag);
            target.addEventListener('pointerup',stop);
            target.addEventListener('pointercancel',stop);
            target.addEventListener('lostpointercapture',stop);
        }
        function keyboard(event) {
            const change={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[event.key];
            if (!change || panel.hasAttribute('data-maximized') || panel.hasAttribute('data-minimized')) return;
            event.preventDefault();
            const box=rect(), sizing=event.currentTarget===resize || event.shiftKey;
            place(sizing ? resized(box,...change) : {...box,left:box.left+change[0],top:box.top+change[1]});
        }
        move.addEventListener('keydown',keyboard);
        resize.addEventListener('keydown',keyboard);
        panel.querySelector('[data-reset-preview]').onclick = () => {
            restoreMinimized();
            if (panel.hasAttribute('data-maximized')) maximize.click();
            for (const key of ['left','top','width','height']) panel.style.removeProperty(key);
            fit();
        };
        window.addEventListener('resize',fit);
        const observer=new ResizeObserver(()=>{ if(panel.hasAttribute('data-open')) fit(); });
        observer.observe(panel);
        return {fit,restore:restoreMinimized,dispose(){observer.disconnect();window.removeEventListener('resize',fit);}};
    }
    window.KmhPreviewWindow={bind};
})();
