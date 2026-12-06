/* Independent Review attachment workspace.
 * Never observes, edits, intercepts events from, or invokes commands on Slate.
 * Uploaded images are staged here; users paste copied Markdown themselves.
 */
(() => {
  'use strict';

  const make = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  const query = (root, selector) => root?.querySelector?.(selector) || null;
  const roots = () => {
    const candidates = [...document.querySelectorAll('.beatmap-discussion-new, .beatmap-discussion-review, .beatmap-discussion-new-float__content')]
      .filter(root => /^\s*New Review\b/i.test(query(root, '.page-title')?.textContent || ''));
    return candidates.filter(root => !candidates.some(other => other !== root && other.contains(root)));
  };
  const editorFor = root => query(root, '.beatmap-discussion-editor'); // Geometry only. No queries inside Slate.
  const allowedURL = raw => {
    try {
      const parsed = new URL(raw.trim());
      if (!['https:', 'http:'].includes(parsed.protocol) || parsed.username || parsed.password || parsed.href.length > 2400) return null;
      return parsed;
    } catch { return null; }
  };
  const escapeMarkdownURL = url => url.replace(/\\/g, '%5C').replace(/\(/g, '%28').replace(/\)/g, '%29').replace(/</g, '%3C').replace(/>/g, '%3E')
    .replace(/&(?=#(?:[xX][0-9a-fA-F]+|\d+);|[a-zA-Z][a-zA-Z0-9]*;)/g, '\\&');
  const escapeMarkdownText = text => text.trim().replace(/\s+/g, ' ').replace(/[\x21-\x2f\x3a-\x40\x5b-\x60\x7b-\x7e]/g, '\\$&');
  const timestampPattern = /^\d{2}:[0-5]\d:\d{3}$/;
  const autoCopyKey = 'kmh-review-autocopy-image-markdown';
  const readAutoCopy = () => { try { return localStorage.getItem(autoCopyKey) !== 'off'; } catch { return true; } };
  const setAutoCopy = value => { try { localStorage.setItem(autoCopyKey, value ? 'on' : 'off'); } catch { /* Optional preference. */ } };

  function attach(root) {
    const previous = root._kmhReviewWorkspace;
    if (previous?.isConnected) { root._kmhReviewWorkspacePosition?.(); return; }
    const title = query(root, '.page-title');
    if (!title || !editorFor(root)) return;

    const controller = new AbortController(), { signal } = controller;
    const entries = [], uploadQueue = [];
    let uploading = false, galleryExpanded = false, workspaceOpen = false, deleted = false;
    const uploadedThisBatch = new Set();
    const workspace = make('section', 'kmh-review-workspace');
    workspace.setAttribute('aria-label', 'Review attachments');
    workspace.setAttribute('data-turbo-temporary', '');
    const header = make('div', 'kmh-review-workspace-head');
    const toggle = make('button', 'kmh-review-workspace-toggle');
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    const toggleIcon = make('i', 'fas fa-images');
    const chevron = make('i', 'fas fa-chevron-down kmh-review-workspace-chevron');
    toggleIcon.setAttribute('aria-hidden', 'true');
    chevron.setAttribute('aria-hidden', 'true');
    toggle.append(toggleIcon, make('span', null, 'Review attachments'), chevron);
    const utility = make('div', 'kmh-review-workspace-secondary');
    const smallButton = (icon, label, callback, text) => {
      const button = make('button', 'kmh-review-workspace-icon');
      button.type = 'button';button.title = label;button.setAttribute('aria-label', label);
      const glyph = make('i', `fas ${icon}`);glyph.setAttribute('aria-hidden', 'true');button.append(glyph);
      if (text) button.append(make('span', null, text));
      button.addEventListener('click', callback, { signal });
      return button;
    };
    utility.append(
      smallButton('fa-sticky-note', 'Saved modpost text', event => window.KmhModSnippets?.open(event.currentTarget), 'Saved text'),
      smallButton('fa-book', 'Ranking Criteria', () => window.KmhOpenRC?.()),
      smallButton('fa-cog', 'Extension settings', () => window.KmhOpenSettings?.())
    );
    header.append(toggle, utility);
    const body = make('div', 'kmh-review-workspace-body');body.id = `kmh-review-workspace-body-${Math.random().toString(36).slice(2)}`;body.hidden = true;
    toggle.setAttribute('aria-controls', body.id);

    const drop = make('button', 'kmh-review-workspace-drop');
    drop.type = 'button';
    const dropSymbol = make('i', 'fas fa-cloud-upload-alt');dropSymbol.setAttribute('aria-hidden', 'true');
    const dropText = make('span', null, 'Choose images or drop them here');
    drop.append(dropSymbol, dropText);
    const picker = make('input', 'kmh-review-workspace-picker');
    picker.type = 'file';picker.multiple = true;picker.hidden = true;
    picker.accept = 'image/png,image/jpeg,image/gif,image/webp,image/avif,image/bmp,image/apng';
    picker.setAttribute('aria-label', 'Select images for attachment upload');
    const hint = make('span', 'kmh-review-workspace-hint', 'Add a description or timestamp to each image before copying Markdown into your review.');

    const actions = make('div', 'kmh-review-workspace-actions');
    const autoLabel = make('label', 'kmh-review-workspace-auto');
    const autoInput = make('input');autoInput.type = 'checkbox';autoInput.checked = readAutoCopy();
    autoLabel.append(autoInput, make('span', null, 'Copy after upload'));
    autoLabel.title = 'Copy new image links as Markdown when uploads finish.';
    const markdownButton = make('button', 'kmh-review-workspace-source-copy');
    markdownButton.type = 'button';
    markdownButton.hidden = true;
    const clear = make('button', 'kmh-review-workspace-action kmh-review-workspace-action--subtle', 'Clear list');clear.type = 'button';clear.disabled = true;
    actions.append(autoLabel, markdownButton, clear);

    const galleryRow = make('div','kmh-review-workspace-gallery-row');
    const gallery = make('div', 'kmh-review-workspace-previews');
    gallery.setAttribute('aria-label', 'Prepared attachments');
    const overflow = make('button','kmh-review-workspace-overflow');overflow.type='button';overflow.hidden=true;
    overflow.title='Show additional attachments';overflow.setAttribute('aria-expanded','false');
    galleryRow.append(gallery,overflow);
    const source = make('textarea', 'kmh-review-workspace-copy-fallback');
    source.readOnly = true;source.rows = 2;source.hidden = true;
    source.setAttribute('aria-label', 'Markdown to copy');
    const feedback = make('div', 'kmh-review-workspace-feedback');
    feedback.setAttribute('role', 'status');feedback.setAttribute('aria-live', 'polite');
    const guide = make('details', 'kmh-review-markdown-guide');
    guide.append(make('summary', null, 'Markdown examples'));
    const guideGrid = make('div', 'kmh-review-markdown-grid');
    for (const [label, syntax] of [
      ['Bold', '**text**'], ['Italic', '*text*'], ['Inline code', '`code`'],
      ['Code block', '```\ncode\n```'], ['Image', '![](image-url)'], ['Link', '[label](https://example.com)']
    ]) {
      const item = make('div', 'kmh-review-markdown-item');
      item.append(make('span', null, label), make('code', null, syntax));
      guideGrid.append(item);
    }
    guide.append(guideGrid, make('small', null, 'You can also use osu!’s formatting buttons on selected text.'));
    body.append(drop, picker, hint, galleryRow, actions, source, feedback, guide);
    workspace.append(header, body);
    document.body.append(workspace);
    root.classList.add('kmh-review-workspace-host');
    root._kmhReviewWorkspace = workspace;

    const setStatus = (message, isError = false) => {
      feedback.textContent = message;
      feedback.classList.toggle('kmh-review-workspace-error', isError);
    };
    const valid = () => entries.filter(entry => entry.state === 'ready');
    const safeName = filename => String(filename || 'image').slice(0, 120);
    const cardURL = item => item.href || item.localURL || '';

    function position() {
      if (deleted || !workspace.isConnected || !root.isConnected || !title.isConnected) return;
      const editor = editorFor(root);
      if (!editor) return;
      const titleBounds = title.getBoundingClientRect();
      const editorBounds = editor.getBoundingClientRect();
      // Absolute portal follows document scrolling without covering Slate.
      workspace.style.left = `${Math.round(editorBounds.left + window.scrollX)}px`;
      workspace.style.top = `${Math.round(titleBounds.bottom + window.scrollY + 7)}px`;
      workspace.style.width = `${Math.round(editorBounds.width)}px`;
      root.style.setProperty('--kmh-review-space', `${Math.ceil(workspace.offsetHeight + 15)}px`);
    }
    root._kmhReviewWorkspacePosition = position;
    const schedulePosition = () => requestAnimationFrame(position);

    async function copyValue(value, automatic = false) {
      if (!value) return false;
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
        await navigator.clipboard.writeText(value);
        source.hidden = true;
        setStatus('Copied. Paste it into your review.');
        return true;
      } catch {
        source.hidden = false;
        source.value = value;
        if (automatic) {
          setStatus('Couldn’t copy automatically. Select and copy the Markdown above.', true);
        } else {
          source.focus();source.select();
          setStatus('Couldn’t copy automatically. Copy the selected Markdown.', true);
        }
        schedulePosition();
        return false;
      }
    }

    function copyEvidence(items) {
      const invalid = items.find(entry => entry.timestamp.trim() && !timestampPattern.test(entry.timestamp.trim()));
      if (invalid) {
        if (entries.indexOf(invalid) >= 5) galleryExpanded = true;
        render();
        invalid.timestampField.setAttribute('aria-invalid', 'true');
        invalid.timestampField.focus();
        setStatus('Use MM:SS:mmm for the timestamp, or leave it blank.', true);
        return;
      }
      const value = items.map(entry => {
        const caption = [entry.timestamp.trim(), escapeMarkdownText(entry.description)].filter(Boolean).join(' — ');
        return [caption, entry.markdown].filter(Boolean).join('\n');
      }).join('\n\n');
      copyValue(value);
    }

    function evidenceField(entry, key, label, placeholder, maxLength) {
      const container = make('label', 'kmh-review-evidence-field');
      const input = make('input');
      input.type = 'text';
      input.value = entry[key];
      input.placeholder = placeholder;
      input.maxLength = maxLength;
      input.setAttribute('aria-label', label + ' for ' + entry.label);
      input.addEventListener('input', () => {
        entry[key] = input.value;
        input.removeAttribute('aria-invalid');
        source.hidden = true;
      }, { signal });
      container.append(make('span', null, label), input);
      return container;
    }

    function moveEntry(entry, direction) {
      const index = entries.indexOf(entry);
      const next = index + direction;
      if (next < 0 || next >= entries.length) return;
      [entries[index], entries[next]] = [entries[next], entry];
      if (next >= 5) galleryExpanded = true;
      source.hidden = true;
      render();
      const [up, down] = entry.moveButtons;
      const button = direction < 0 ? up : down;
      (button.disabled ? (direction < 0 ? down : up) : button).focus();
      setStatus('Moved ' + entry.label + ' to position ' + (next + 1) + ' of ' + entries.length + '.');
    }

    function createCard(entry) {
      const card = make('div', 'kmh-review-workspace-card kmh-review-evidence-card');
      const href = cardURL(entry);
      const anchor = make('a', 'kmh-review-workspace-thumb');
      if (entry.state === 'ready' && allowedURL(entry.href)) {
        anchor.href = entry.href;anchor.target = '_blank';anchor.rel = 'noopener noreferrer';
      } else {
        anchor.removeAttribute('href');anchor.setAttribute('aria-disabled', 'true');
      }
      anchor.title = entry.state === 'ready' ? entry.href : entry.state === 'failed' ? 'Upload failed' : 'Uploading…';
      if (href) {
        const img = make('img');img.src = href;img.alt = entry.label || 'Image';img.referrerPolicy = 'no-referrer';img.loading = 'lazy';
        img.addEventListener('error', () => { anchor.replaceChildren(make('span', 'kmh-review-workspace-broken', 'No preview')); }, {once:true});
        anchor.append(img);
      } else anchor.append(make('i', 'fas fa-image'));
      const details = make('div', 'kmh-review-evidence-details');
      const header = make('div', 'kmh-review-evidence-header');
      const label = make('span', 'kmh-review-workspace-caption', entry.label);
      label.title = entry.label || '';
      header.append(label);
      details.append(header);
      card.append(anchor, details);
      if (entry.state === 'ready') {
        entry.moveButtons = [
          smallButton('fa-arrow-up', 'Move ' + entry.label + ' up', () => moveEntry(entry, -1)),
          smallButton('fa-arrow-down', 'Move ' + entry.label + ' down', () => moveEntry(entry, 1)),
        ];
        const cp = make('button', 'kmh-review-workspace-mini', 'Copy');cp.type = 'button';cp.setAttribute('aria-label', `Copy Markdown for ${entry.label}`);
        cp.addEventListener('click', () => copyEvidence([entry]), { signal });
        header.append(...entry.moveButtons, cp);
        const fields = make('div', 'kmh-review-evidence-fields');
        const description = evidenceField(entry, 'description', 'Description', 'What does this show?', 200);
        const timestamp = evidenceField(entry, 'timestamp', 'osu! timestamp', '00:12:345', 16);
        entry.timestampField = timestamp.lastElementChild;
        entry.timestampField.spellcheck = false;
        fields.append(description, timestamp);
        details.append(fields);
      } else {
        header.append(make('span','kmh-review-workspace-state',entry.state === 'failed' ? 'Failed' : 'Uploading'));
      }
      const remove = make('button', 'kmh-review-workspace-remove', '×');remove.type = 'button';
      remove.title = 'Remove prepared attachment';remove.setAttribute('aria-label',`Remove ${entry.label || 'attachment'}`);
      remove.addEventListener('click', () => {
        entry.removed = true;
        const index = entries.indexOf(entry);if (index >= 0) entries.splice(index, 1);
        if (entry.localURL) URL.revokeObjectURL(entry.localURL);
        source.hidden = true;
        card.remove();
        render();
      }, { signal });
      header.append(remove);
      return card;
    }

    function render() {
      if (deleted) return;
      galleryRow.hidden = !entries.length;
      const count = galleryExpanded ? entries.length : Math.min(entries.length, 5);
      // Keep ready cards mounted while other uploads finish so typing and focus survive.
      for (let i = 0; i < count; i++) {
        const entry = entries[i];
        if (entry.cardState !== entry.state) {
          const next = createCard(entry);
          entry.card?.replaceWith(next);
          entry.card = next;
          entry.cardState = entry.state;
        }
        if (gallery.children[i] !== entry.card) gallery.insertBefore(entry.card, gallery.children[i] || null);
        if (entry.moveButtons) {
          entry.moveButtons[0].disabled = i === 0;
          entry.moveButtons[1].disabled = i === entries.length - 1;
        }
      }
      while (gallery.children.length > count) gallery.lastElementChild.remove();
      if (entries.length) {
        overflow.hidden = entries.length <= 5;
        overflow.textContent = galleryExpanded ? 'Show less' : `${entries.length - 5} more`;overflow.setAttribute('aria-expanded',String(galleryExpanded));
        overflow.title = galleryExpanded ? 'Collapse gallery' : 'Show all attachments';
      }
      if (!entries.length) overflow.hidden = true;
      const ready = valid().length;
      markdownButton.hidden = !ready;
      markdownButton.textContent = ready > 1 ? `Copy Markdown (${ready})` : 'Copy Markdown';
      clear.disabled = !entries.length;
      schedulePosition();
    }

    async function uploadNext() {
      if (uploading || deleted) return;
      const entry = uploadQueue.shift();
      if (!entry) {
        if (autoInput.checked && uploadedThisBatch.size) {
          const fresh = valid().filter(entry => uploadedThisBatch.has(entry));
          uploadedThisBatch.clear();
          if (fresh.length) await copyValue(fresh.map(entry => entry.markdown).join('\n'), true);
        } else uploadedThisBatch.clear();
        render();return;
      }
      if (entry.removed) {uploadNext();return;}
      if (!window.KmhReviewUpload?.upload) {
        entry.state = 'failed';setStatus('Review uploader unavailable; reload the extension.',true);render();uploadNext();return;
      }
      uploading = true;entry.state = 'uploading';render();
      setStatus(`Uploading ${entry.label}…`);
      try {
        window.KmhReviewUpload.upload(entry.file, result => {
          if (result?.pending) return;
          uploading = false;
          if (!deleted && !entry.removed) {
            const href = allowedURL(result?.url || '');
            if (result?.error || !href) {
              entry.state = 'failed';setStatus(result?.error || 'Upload did not return a usable link.',true);
            } else {
              entry.state = 'ready';entry.href = result.url;
              entry.markdown = '![](' + escapeMarkdownURL(href.href) + ')';
              uploadedThisBatch.add(entry);
              setStatus(`Uploaded ${entry.label}.`);
            }
            if (entry.localURL) {URL.revokeObjectURL(entry.localURL);entry.localURL = '';}
          }
          render();uploadNext();
        });
      } catch (error) {
        uploading = false;entry.state = 'failed';setStatus(`Upload error: ${error.message}`,true);render();uploadNext();
      }
    }
    function addFiles(files) {
      const incoming = [...(files || [])];
      const images = incoming.filter(file => /^image\//i.test(file.type));
      if (!images.length) {setStatus('Choose an image file to upload.',true);return;}
      if (images.length !== incoming.length) setStatus('Non-image files were skipped.');
      // Prevent unexpectedly huge batches from consuming excessive memory.
      for (const file of images.slice(0, 20)) {
        const entry = {state:'queued',label:safeName(file.name),file,removed:false,localURL:URL.createObjectURL(file),description:'',timestamp:''};
        entries.push(entry);uploadQueue.push(entry);
      }
      if (images.length > 20) setStatus('Limited to 20 images per batch.');
      render();uploadNext();
    }

    toggle.addEventListener('click', () => {
      workspaceOpen = !workspaceOpen;body.hidden = !workspaceOpen;
      toggle.setAttribute('aria-expanded', String(workspaceOpen));
      workspace.classList.toggle('is-expanded', workspaceOpen);
      schedulePosition();
    }, {signal});
    drop.addEventListener('click', () => picker.click(), {signal});
    picker.addEventListener('change', () => {if (picker.files?.length) addFiles(picker.files);picker.value='';},{signal});
    autoInput.addEventListener('change', () => setAutoCopy(autoInput.checked), {signal});
    markdownButton.addEventListener('click', () => copyEvidence(valid()),{signal});
    overflow.addEventListener('click', () => {galleryExpanded = !galleryExpanded;render();},{signal});
    clear.addEventListener('click', () => {entries.forEach(e=>{e.removed=true;if(e.localURL)URL.revokeObjectURL(e.localURL);});entries.length=0;uploadQueue.length=0;galleryExpanded=false;source.hidden=true;render();setStatus('Attachment list cleared.');},{signal});

    // Only uploader-area drops are captured. No listener on the Review editor or page.
    let dragDepth = 0;
    const containsFiles = event => [...(event.dataTransfer?.types || [])].includes('Files');
    body.addEventListener('dragenter',event=>{if(!containsFiles(event))return;event.preventDefault();dragDepth++;workspace.classList.add('is-dragging');},{signal});
    body.addEventListener('dragover',event=>{if(!containsFiles(event))return;event.preventDefault();event.dataTransfer.dropEffect='copy';},{signal});
    body.addEventListener('dragleave',event=>{if(!containsFiles(event))return;dragDepth=Math.max(0,dragDepth-1);if(!dragDepth)workspace.classList.remove('is-dragging');},{signal});
    body.addEventListener('drop',event=>{if(!containsFiles(event))return;event.preventDefault();event.stopPropagation();dragDepth=0;workspace.classList.remove('is-dragging');addFiles(event.dataTransfer.files);},{signal});
    window.addEventListener('resize',schedulePosition,{signal});
    window.addEventListener('scroll',schedulePosition,{passive:true,signal});
    const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(schedulePosition) : null;
    resizeObserver?.observe(workspace);

    const cleanup = () => {
      if (deleted) return;deleted = true;
      controller.abort();resizeObserver?.disconnect();rootObserver.disconnect();
      entries.forEach(entry=>{if(entry.localURL)URL.revokeObjectURL(entry.localURL);});
      workspace.remove();root.classList.remove('kmh-review-workspace-host');root.style.removeProperty('--kmh-review-space');
      delete root._kmhReviewWorkspace;delete root._kmhReviewWorkspacePosition;
    };
    const rootObserver = new MutationObserver(() => {if (!root.isConnected) cleanup();});
    rootObserver.observe(document.documentElement,{childList:true,subtree:true});
    render();position();
  }

  window.KmhReviewTools = {reconcile() {roots().forEach(attach);}};
})();
