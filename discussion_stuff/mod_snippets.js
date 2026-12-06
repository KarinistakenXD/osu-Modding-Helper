(() => {
    'use strict';

    let activeDialog;

    async function requestSavedText(action, fields) {
        const response = await chrome.runtime.sendMessage({ action, ...fields });
        if (!response?.data) throw Error(response?.error || 'Saved text is unavailable');
        return response.data;
    }

    function open(opener, field) {
        if (activeDialog?.open) return;
        const editor = field instanceof HTMLTextAreaElement && !field.disabled && !field.readOnly
            ? { field, value: field.value, start: field.selectionStart, end: field.selectionEnd }
            : null;
        const dialog = document.createElement('dialog');
        activeDialog = dialog;
        dialog.className = 'kmh-mod-snippets';
        dialog.setAttribute('aria-labelledby', 'kmh-mod-snippets-title');
        dialog.innerHTML = `
            <header>
                <h2 id="kmh-mod-snippets-title">Saved modpost text</h2>
                <button type="button" data-close title="Close" aria-label="Close"><i class="fas fa-times" aria-hidden="true"></i></button>
            </header>
            <div class="kmh-mod-snippets-body">
                <p class="kmh-mod-snippets-intro">Save text you reuse in modposts. Insert it into a draft or copy it for a Review.</p>
                <div data-library>
                    <button type="button" data-new disabled>Add text</button>
                    <ul aria-label="Saved modpost text"></ul>
                </div>
                <form hidden>
                    <fieldset>
                        <label>Name<input type="text" name="name" required maxlength="80"></label>
                        <label>Text<textarea name="text" rows="4" required></textarea></label>
                        <div class="kmh-mod-snippets-actions">
                            <button type="submit" data-primary>Save text</button>
                            <button type="button" data-cancel>Cancel</button>
                            <button type="button" data-delete hidden>Delete</button>
                        </div>
                    </fieldset>
                </form>
                <p role="status"></p>
                <textarea data-manual-copy aria-label="Saved text to copy" readonly rows="3" hidden></textarea>
            </div>`;
        const list = dialog.querySelector('ul');
        const newButton = dialog.querySelector('[data-new]');
        const library = dialog.querySelector('[data-library]');
        const form = dialog.querySelector('form');
        const controls = form.querySelector('fieldset');
        const nameInput = form.elements.namedItem('name');
        const textInput = form.elements.namedItem('text');
        const deleteButton = dialog.querySelector('[data-delete]');
        const manualCopy = dialog.querySelector('[data-manual-copy]');
        const status = dialog.querySelector('[role="status"]');
        let editing;
        let inserted = false;
        let editOpener;

        function showManualCopy(text, message) {
            status.textContent = message;
            manualCopy.value = text;
            manualCopy.hidden = false;
            manualCopy.focus();
            manualCopy.select();
        }

        async function copy(text) {
            try {
                await navigator.clipboard.writeText(text);
                manualCopy.hidden = true;
                status.textContent = field ? 'Text copied.' : 'Copied. Paste the text into your Review.';
            } catch {
                showManualCopy(text, 'Clipboard unavailable. Copy the selected text.');
            }
        }

        function insert(text) {
            const { field, value, start, end } = editor;
            if (!field.isConnected || field.disabled || field.readOnly || field.value !== value) {
                showManualCopy(text, 'The discussion editor changed. Copy the selected text or reopen Saved modpost text.');
                return;
            }
            if (field.maxLength >= 0 && value.length - (end - start) + text.length > field.maxLength) {
                status.textContent = 'This text exceeds the discussion editor’s character limit.';
                return;
            }
            inserted = true;
            dialog.close();
            field.focus({ preventScroll: true });
            field.setSelectionRange(start, end);
            // Native editing preserves undo and notifies the site's textarea input handler.
            if (document.execCommand('insertText', false, text)) return;
            const setValue = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;
            setValue.call(field, value.slice(0, start) + text + value.slice(end));
            field.setSelectionRange(start + text.length, start + text.length);
            field.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: text }));
        }

        function render(snippets) {
            list.replaceChildren();
            if (!snippets.length) {
                const empty = document.createElement('li');
                empty.className = 'kmh-mod-snippets-empty';
                empty.textContent = 'No saved text yet';
                list.append(empty);
            }
            for (const snippet of snippets) {
                const item = document.createElement('li');
                const description = document.createElement('div');
                const name = document.createElement('strong');
                const preview = document.createElement('span');
                name.textContent = snippet.name;
                preview.textContent = snippet.text;
                description.append(name, preview);

                const actions = document.createElement('div');
                actions.className = 'kmh-mod-snippets-actions';
                const use = document.createElement('button');
                use.type = 'button';
                use.textContent = editor ? 'Insert' : 'Copy';
                use.setAttribute('aria-label', `${use.textContent} ${snippet.name}`);
                use.dataset.primary = '';
                use.addEventListener('click', () => editor ? insert(snippet.text) : copy(snippet.text));
                const edit = document.createElement('button');
                edit.type = 'button';
                edit.textContent = 'Edit';
                edit.setAttribute('aria-label', `Edit ${snippet.name}`);
                edit.addEventListener('click', () => editSnippet(snippet, edit));
                actions.append(use, edit);
                item.append(description, actions);
                list.append(item);
            }
            newButton.disabled = false;
        }

        function editSnippet(snippet, button) {
            editing = snippet;
            editOpener = button;
            nameInput.value = snippet?.name ?? '';
            textInput.value = snippet?.text ?? '';
            deleteButton.hidden = !snippet;
            status.textContent = '';
            manualCopy.hidden = true;
            library.hidden = true;
            form.hidden = false;
            nameInput.focus();
        }

        function showLibrary() {
            form.hidden = true;
            library.hidden = false;
            (editOpener?.isConnected ? editOpener : newButton).focus();
        }

        async function persist(replacement) {
            if (controls.disabled) return;
            controls.disabled = true;
            try {
                const { snippets, conflict } = await requestSavedText('updateModpostText', { original: editing, replacement });
                render(snippets);
                if (conflict && replacement) {
                    status.textContent = 'This entry changed in another tab. Copy your edits before cancelling.';
                    return;
                }
                showLibrary();
                status.textContent = conflict ? 'This entry changed in another tab.' : replacement ? 'Text saved.' : 'Text deleted.';
            } catch {
                status.textContent = 'Could not update saved text. Try again.';
            } finally {
                controls.disabled = false;
            }
        }

        newButton.addEventListener('click', () => editSnippet(null, newButton));
        dialog.querySelector('[data-cancel]').addEventListener('click', () => {
            status.textContent = '';
            showLibrary();
        });
        deleteButton.addEventListener('click', () => persist(null));
        form.addEventListener('submit', event => {
            event.preventDefault();
            const name = nameInput.value.trim();
            const text = textInput.value;
            if (!name || !text.trim()) {
                status.textContent = 'Enter a name and some text.';
                (!name ? nameInput : textInput).focus();
                return;
            }
            persist({ name, text });
        });
        dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
        dialog.addEventListener('close', () => {
            if (activeDialog === dialog) {
                activeDialog = null;
                if (!inserted) opener?.focus({ preventScroll: true });
            }
            dialog.remove();
        }, { once: true });
        document.body.append(dialog);
        dialog.showModal();
        requestSavedText('readModpostText').then(render, () => { status.textContent = 'Could not load saved text. Reopen Saved modpost text to try again.'; });
    }

    window.KmhModSnippets = { open, close: () => activeDialog?.close() };
})();
