const MOD_HELPER_DEFAULT_SETTINGS = {
    previewMusicVolume: 70,
    previewEffectsVolume: 38,
    previewHumanAuto: false,
    postTranslation: true,
    reduceMotion: false,
    rcBook: true,
    imageUploader: true,
    discussionDownload: true,
    headerMetadata: true,
    modWorkspace: true,
    draftRecovery: false,
    discussionAppearance: true,
    discussionAppearanceIntensity: 'subtle',
    discussionResolvedGlow: true,
    discussionTypeAccents: true,
    discussionLinkChips: true,
    discussionLinkFavicons: true,
    discussionActionColors: true,
    discussionReopenColors: true,
    discussionCodeCopy: true,
    discussionCoverAtmosphere: true,
    discussionImageFrames: true,
    discussionTypography: true
};

window.modHelperSettings = { ...MOD_HELPER_DEFAULT_SETTINGS };

function getDiscussionAppearanceIntensity() {
    const value = window.modHelperSettings.discussionAppearanceIntensity;
    return ['native', 'subtle', 'enhanced'].includes(value) ? value : MOD_HELPER_DEFAULT_SETTINGS.discussionAppearanceIntensity;
}

function loadModHelperSettings() {
    chrome.storage.local.get(MOD_HELPER_DEFAULT_SETTINGS, (settings) => {
        window.modHelperSettings = { ...MOD_HELPER_DEFAULT_SETTINGS, ...settings };
        window.dispatchEvent(new CustomEvent('mod-helper-settings-changed'));
    });
}

function isModHelperFeatureEnabled(feature) {
    return window.modHelperSettings?.[feature] !== false;
}

chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'local') return;

    let changed = false;
    Object.keys(MOD_HELPER_DEFAULT_SETTINGS).forEach((feature) => {
        if (changes[feature]) {
            window.modHelperSettings[feature] = changes[feature].newValue ?? MOD_HELPER_DEFAULT_SETTINGS[feature];
            changed = true;
        }
    });

    if (changed) window.dispatchEvent(new CustomEvent('mod-helper-settings-changed'));
});

loadModHelperSettings();
