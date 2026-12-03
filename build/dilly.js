/* Dilly Daily badge: https://dillydaily.app/makers/ */

// Pulled down Dec 2, 2026

var lirdleDillyDaily;

const lirdleDillyDailyFunc = (function () {
    const SITE = "https://dillydaily.app";
    var DD = null;
    var saved = null;
    var sharedText = null;

    function openLog(text, game) {
        var u = SITE + '/?ref=badge' + (game ? '&g=' + encodeURIComponent(game) : '') + '&text=' + encodeURIComponent(text);
        // console.log(`lirdle: Reporting result: ${ u }`);
        window.open(u, '_blank', 'noopener');
    }
    function initDillyDaily() {
        if (!window.DillyDaily) {
            window.DillyDaily = {};
        }
        DD = window.DillyDaily;
        // The game calls this (or sets window.dillyDailyResult) once the player's share text is ready.
        DD.setResult = function (text) {
            if (!sharedText) {
                sharedText = text;
            }
        };
        DD.log = function (text, game) {
            openLog(text, game);
        };
        const dillyDailyWrapper = document.getElementById("dillyDailyWrapper");
        if (!dillyDailyWrapper) {
            console.log("lirdle: unexpected error: No span#dillyDailyWrapper");
            return;
        }
        dillyDailyWrapper.addEventListener('click', function (e) {
            var a = e.target && e.target.closest ? e.target.closest('a[data-dilly-daily]') : null;
            if (!a) {
                console.log("lirdle: unexpected error: Can't find the dillyDailyWrapper link");
                return;
            }
            e.preventDefault();
            const sharedText = dillyDailyWrapper.getAttribute('sharedText');
            if (!sharedText) {
                console.log("lirdle: unexpected error: No shared text set")
                return;
            }                 // no result yet: the badge just opens the game's page
            openLog(sharedText, a.getAttribute('data-dilly-daily'));
        });
    }

    return {
        initDillyDaily,
        sharedText,
        openLog,
    }

});

$(document).ready(function() {
    lirdleDillyDaily = lirdleDillyDailyFunc();
    lirdleDillyDaily.initDillyDaily();
    console.log("QQQ: finished main init");
});
