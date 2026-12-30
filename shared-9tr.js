(function () {
    const LOG_KEY = "9tr_activity_logs_v1";

    function log(action, detail = "") {
        try {
            const list = JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
            list.unshift({
                time: new Date().toLocaleString("ar-JO"),
                action,
                detail
            });
            localStorage.setItem(LOG_KEY, JSON.stringify(list.slice(0, 100)));
        } catch (_) {}
    }

    function guardAccess() {
        return true;
    }

    window.S9TR = { log, guardAccess };
})();
