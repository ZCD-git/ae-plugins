// Example AE script that applies an effect to selected layers

#include "../shared/utils.jsx"

(function() {
    app.beginUndoGroup("Apply Example Effect");

    var comp = getActiveComp();
    if (!comp) return;

    var layers = getSelectedLayers(comp);
    if (layers.length === 0) {
        alert("Select at least one layer.");
        return;
    }

    for (var i = 0; i < layers.length; i++) {
        layers[i].Effects.addProperty("ADBE Gaussian Blur 2");
    }

    app.endUndoGroup();
}());
