// Example ScriptUI panel
// Place in: After Effects/Scripts/ScriptUI Panels/

(function(thisObj) {
    function buildUI(thisObj) {
        var panel = (thisObj instanceof Panel)
            ? thisObj
            : new Window("palette", "Example Panel", undefined, { resizeable: true });

        panel.orientation = "column";
        panel.alignChildren = ["fill", "top"];
        panel.spacing = 8;
        panel.margins = 10;

        var btn = panel.add("button", undefined, "Run");
        btn.onClick = function() {
            alert("Hello from your AE panel!");
        };

        panel.layout.layout(true);
        panel.layout.resize();
        panel.onResizing = panel.onResize = function() { panel.layout.resize(); };

        return panel;
    }

    var ui = buildUI(thisObj);
    if (ui instanceof Window) {
        ui.center();
        ui.show();
    }
}(this));
