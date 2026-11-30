/* qgis2web custom JavaScript. Loaded after the generated map scripts. */
/* GEO03: que el popup no quede tapado por el titulo */
L.Popup.prototype.options.autoPanPaddingTopLeft = L.point(55, 70);

/* GEO03: puntos pequenos en la vista de ciudad y mas grandes al acercar */
(function () {
    function radio(z) { return z <= 10 ? 1.2 : z <= 11 ? 1.6 : z <= 12 ? 2.3 : z <= 13 ? 3 : z <= 14 ? 4 : z <= 15 ? 5 : 6; }
    var actual = null;
    function ajustar() {
        var r = radio(map.getZoom());
        if (r === actual) { return; }
        actual = r;
        layer_ParaderospornivelderiesgoIRGP_5.eachLayer(function (l) { l.setRadius(r); });
    }
    map.on('zoomend', ajustar);
    ajustar();
})();
