// Shared by the toolbar popup and the settings dialog.
const KmhUploadPreferences = (() => {
    const defaults = {
        uploadProvider: 'smart',
        sulApiKey: '',
        catboxUserhash: '',
        imgbbApiKey: '',
        uploadLitterboxExpiry: '24h'
    };
    const fields = host => host.querySelectorAll('[data-upload-setting]');

    return {
        load(host, done) {
            chrome.storage.local.get(defaults, record => {
                const loaded = !chrome.runtime.lastError && Boolean(record);
                if (loaded) {
                    for (const field of fields(host)) {
                        const key = field.dataset.uploadSetting;
                        field.value = record[key] ?? defaults[key];
                        if (field.matches('select') && !field.value) field.value = defaults[key];
                    }
                }
                done(loaded);
            });
        },
        values(host) {
            return Object.fromEntries(Array.from(fields(host), field => [field.dataset.uploadSetting, field.value.trim()]));
        }
    };
})();
