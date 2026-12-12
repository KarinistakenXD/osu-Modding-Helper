(() => {
    const providers = {
        openrouter: {
            name: 'OpenRouter',
            key: 'kmhTranslateOpenRouterKey',
            url: 'https://openrouter.ai/api/v1/chat/completions',
            model: 'google/gemini-3.1-flash-lite',
        },
        gemini: {
            name: 'Google Gemini',
            key: 'kmhTranslateGeminiKey',
            url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
            model: 'gemini-3.1-flash-lite',
        },
    };
    const defaults = { kmhTranslateProvider: 'openrouter', kmhTranslateLanguage: 'English' };
    function kinds(path) {
        if (/^\/community\/forums\/topics\/\d+\/?$/.test(path)) return ['forum post'];
        if (/^\/beatmapsets\/\d+\/discussion(?:\/|$)/.test(path)) return ['beatmap discussion'];
        if (/^\/beatmapsets\/\d+\/?$/.test(path)) return ['description', 'comment'];
        return /^\/(?:comments|home\/news)(?:\/|$)/.test(path) ? ['comment'] : [];
    }
    self.KmhTranslation = { providers, defaults, kinds, maxLanguage: 72, maxLength: 12000, maxParts: 200 };
})();
