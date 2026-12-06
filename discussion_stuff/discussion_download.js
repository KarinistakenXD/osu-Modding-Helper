// discussion_download.js - Download fallback for discussion pages.
// This feature runs only on the beatmap discussion route. All inserted nodes
// are outside of React-managed button contents, and carry the beatmapset ID.
function upgradeDownloadButton() {
    const currentId = Number(location.pathname.match(/^\/beatmapsets\/(\d+)\/discussion(?:\/|$)/)?.[1]);
    if (!Number.isSafeInteger(currentId) || currentId <= 0) return;

    const links = [...document.querySelectorAll('a.btn-osu-big')];
    // If React restores a native Download button, prefer it to our fallback.
    const downloads = links.filter(link => link.origin === location.origin && link.pathname === `/beatmapsets/${currentId}/download`);
    const downloadBtn = downloads.find(link => !link.matches('.custom-download-btn')) ?? downloads[0] ??
        createDiscussionDownloadFallback(currentId, links);
    document.querySelectorAll('.kmh-download-container').forEach(node => {
        if (!node.contains(downloadBtn)) node.remove();
    });
}

function createDiscussionDownloadFallback(id, links) {
    const dataNode = document.getElementById('json-beatmapset');
    let setData;
    try { setData = JSON.parse(dataNode?.textContent || 'null'); } catch { return null; }
    if (Number(setData?.id) !== id) return null;
    const details = links.find(link => link.origin === location.origin && link.pathname === `/beatmapsets/${id}`)
        ?.closest('.beatmap-discussions-header-bottom__details');
    if (!details) return null;
    const fallback = document.createElement('div');
    fallback.className = 'beatmap-discussions-header-bottom__details kmh-download-container';
    fallback.dataset.kmhSetId = String(id);
    fallback.innerHTML = `<a class="btn-osu-big btn-osu-big--full custom-download-btn" href="/beatmapsets/${id}/download"><span class="btn-osu-big__content"><span class="btn-osu-big__left"><span class="btn-osu-big__text-top">Download</span></span><span class="btn-osu-big__icon"><span class="fa fa-fw"><span class="fas fa-download"></span></span></span></span></a>`;
    details.after(fallback);
    return fallback.querySelector('.custom-download-btn');
}
