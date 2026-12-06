// Retry a read once when its message channel closes during worker startup.
function kmhReadRuntime(message, callback, retried = false) {
    try {
        chrome.runtime.sendMessage(message, reply => {
            const error = chrome.runtime.lastError?.message;
            if (!retried && (error
                ? /message port closed|receiving end does not exist|message channel closed|before a response was received/i.test(error)
                : !reply)) {
                setTimeout(() => kmhReadRuntime(message, callback, true), 200);
                return;
            }
            callback(reply, error);
        });
    } catch (error) {
        callback(null, error.message);
    }
}
