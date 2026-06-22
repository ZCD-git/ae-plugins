// Shared utilities for AE plugins

function getActiveComp() {
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please select a composition.");
        return null;
    }
    return comp;
}

function getSelectedLayers(comp) {
    var layers = [];
    for (var i = 1; i <= comp.numLayers; i++) {
        if (comp.layer(i).selected) layers.push(comp.layer(i));
    }
    return layers;
}
