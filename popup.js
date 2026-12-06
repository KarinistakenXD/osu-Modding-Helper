// Compact, actionable entry point. OAuth is never initiated without a click.
document.addEventListener('DOMContentLoaded', () => {
    const $=id=>document.getElementById(id);
    $('popup-version').textContent = 'v' + chrome.runtime.getManifest().version;
    const note=$('popup-note'), save=$('save-btn');
    const auth=$('auth-action'), status=$('connection-status'), explanation=$('connection-description');
    let connected=false;
    let needsConnectionCheck=false;
    const profileArea=$('popup-account-identity');
    const safeImage=raw=>{try{const u=new URL(String(raw||''));return u.protocol==='https:'&&['osu.ppy.sh','a.ppy.sh','assets.ppy.sh'].includes(u.hostname)?u.href:'';}catch{return '';}};
    function renderProfile(){
        kmhReadRuntime({action:'fetchProfile'},(response, transport)=>{
            if(transport||response?.error||!response?.data?.id){profileArea.hidden=true;return;}
            const user=response.data,id=String(user.id),name=String(user.username||`User ${id}`);
            profileArea.replaceChildren();profileArea.hidden=false;
            const cover=safeImage(user.cover?.url||user.cover?.custom_url||user.cover_url);
            if(cover)profileArea.style.setProperty('--kmh-popup-cover',`url(${JSON.stringify(cover)})`);
            const avatar=safeImage(user.avatar_url);
            if(avatar){const pic=document.createElement('img');pic.className='popup-account-avatar';pic.src=avatar;pic.alt='';profileArea.append(pic);}
            const copy=document.createElement('div');copy.className='popup-account-copy';
            const greeting=document.createElement('strong');greeting.textContent=`Welcome back, ${name}.`;copy.append(greeting);
            const roles=document.createElement('div');roles.className='popup-account-roles';roles.append(document.createTextNode('Usergroup:'));
            const groups=Array.isArray(user.groups)?user.groups.filter(g=>g&&g.short_name&&g.identifier&&!['default','user'].includes(g.identifier)):[];
            if(groups.length>1)roles.firstChild.textContent='Usergroups:';
            if(groups.length)for(const g of groups){const badge=document.createElement('span');badge.className='popup-account-role';badge.textContent=g.short_name;
                if(/^#[a-f0-9]{6}$/i.test(String(g.colour||'')))badge.style.setProperty('--role-colour',g.colour);roles.append(badge);}
            else roles.append(document.createTextNode(' Player'));
            copy.append(roles);profileArea.append(copy);
            if(user.is_supporter){const hearts=document.createElement('span');hearts.className='popup-account-hearts';hearts.title='osu!supporter';hearts.textContent='♥'.repeat(Math.max(1,Math.min(3,Number(user.support_level)||1)));profileArea.append(hearts);}
            chrome.storage.local.get(['kmhGreetedProfiles'],record=>{
                const seen=record?.kmhGreetedProfiles&&typeof record.kmhGreetedProfiles==='object'?record.kmhGreetedProfiles:{};
                greeting.textContent=`${seen[id]?'Welcome back':'Hello'}, ${name}.`;
                if(!seen[id])chrome.storage.local.set({kmhGreetedProfiles:{...seen,[id]:true}});
            });
        });
    }
    const info=text=>{note.textContent=text;};
    function readStatus() {
        status.textContent='Checking connection…';
        auth.disabled = true;
        kmhReadRuntime({action:'getAuthStatus'}, (response, transport)=>{
            needsConnectionCheck = Boolean(transport || response?.error || !response?.data);
            if(needsConnectionCheck){
                status.textContent='Couldn’t check the connection';
                auth.textContent='Retry connection check';
                auth.disabled=false;
                return;
            }
            connected=!!response?.data?.connected;
            if(connected)renderProfile();else {profileArea.hidden=true;profileArea.replaceChildren();}
            document.body.dataset.connected=String(connected);
            status.textContent=connected?'Connected':'Not connected';
            explanation.hidden=connected;
            auth.textContent=connected?'Disconnect osu!':'Connect osu!';
            auth.disabled=false;
        });
    }
    auth.addEventListener('click',()=>{
        if (needsConnectionCheck) { readStatus(); return; }
        if(connected && !confirm('Disconnect your osu! account? Your saved drafts and read markers will stay on this browser.')) return;
        auth.disabled=true;auth.textContent=connected?'Disconnecting…':'Connecting…';
        chrome.runtime.sendMessage({action:connected?'disconnectAuth':'startAuthFlow'},response=>{
            if(chrome.runtime.lastError || response?.error){info(response?.error || (connected?'Couldn’t disconnect. Try again.':'Couldn’t connect to osu!. Try again.'));auth.disabled=false;readStatus();return;}
            info('');
            readStatus();
        });
    });
    async function open(action){
        info('');
        let tab;
        try {
            [tab]=await chrome.tabs.query({active:true,currentWindow:true});
            if(!tab?.id)throw Error('No active tab');
            const result=await chrome.tabs.sendMessage(tab.id,{action});
            if(result?.error){info(result.error);return;}
            if(!result?.success) throw Error('No response from this tab');
            window.close();
        }catch{
            info(/^https?:\/\/osu\.ppy\.sh\/beatmapsets\/\d+\/discussion(?:[/?#]|$)/.test(tab?.url || '')
                ? 'Reload this discussion and try again.'
                : 'Open a beatmap discussion on osu! first.');
        }
    }
    $('open-workspace').addEventListener('click',()=>open('openPageWorkspace'));
    $('open-discussion-settings').addEventListener('click',()=>open('openPageSettings'));
    $('replay-onboarding')?.addEventListener('click',()=>open('openPageTour'));
    KmhUploadPreferences.load(document, loaded => {
        save.disabled = !loaded;
        if (!loaded) info('Couldn’t load upload settings. Reopen the extension to try again.');
    });
    save.addEventListener('click',()=>{
        save.disabled=true;
        chrome.storage.local.set(KmhUploadPreferences.values(document),()=>{
            save.disabled=false;
            info(chrome.runtime.lastError?'Couldn’t save upload settings. Try again.':'Upload settings saved.');
        });
    });
    readStatus();
});
