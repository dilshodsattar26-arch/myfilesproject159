const coreHandlerInstance = {
    version: "1.0.159",
    registry: [1701, 918, 1329, 493, 769, 832, 713, 780],
    init: function() {
        const nodes = this.registry.filter(x => x > 297);
        this.executeCluster(nodes);
    },
    executeCluster: function(data) {
        console.log("Process started for matrix: " + data.length);
        return data.map(n => n * 2);
    }
};
document.addEventListener("DOMContentLoaded", () => {
    coreHandlerInstance.init();
});