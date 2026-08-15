const AppState = {

    project: {

        version: "1.0",

        metadata: {

            name: "Mi primera web",

            author: ""

        },

        nodes: []

    },

    selectedNodeId: null,

    draggedBlockType: null,
    draggedNodeId: null,

    codeTab: "html"

};


function generateId(prefix = "block") {

    return (
        prefix +
        "-" +
        Date.now() +
        "-" +
        Math.random()
            .toString(36)
            .substring(2, 8)
    );

}


function getSelectedNode() {

    return findNodeById(
        AppState.selectedNodeId,
        AppState.project.nodes
    );

}


function findNodeById(id, nodes = AppState.project.nodes) {

    if (!id) {
        return null;
    }

    for (const node of nodes) {

        if (node.id === id) {
            return node;
        }

        if (node.children && node.children.length) {
            const child =
                findNodeById(id, node.children);

            if (child) {
                return child;
            }

        }

    }

    return null;

}


function countNodes(nodes = AppState.project.nodes) {

    return nodes.reduce(
        (total, node) => total + 1 + countNodes(node.children || []),
        0
    );

}


function addNode(node, parentId = null) {

    const target =
        parentId
            ? findNodeById(parentId, AppState.project.nodes)
            : null;

    const targetList =
        target && target.type === "layout"
            ? target.children || (target.children = [])
            : AppState.project.nodes;

    targetList.push(node);

    node.parentId = parentId;
    node.children = node.children || [];

    AppState.selectedNodeId =
        node.id;

}


function removeNode(id) {

    const removed =
        removeNodeFromList(
            id,
            AppState.project.nodes
        );

    if (
        removed &&
        AppState.selectedNodeId === id
    ) {

        AppState.selectedNodeId =
            null;

    }

}


function removeNodeFromList(id, nodes) {

    for (let index = 0; index < nodes.length; index++) {

        const node = nodes[index];

        if (node.id === id) {
            return nodes.splice(index, 1)[0];
        }

        if (node.children && node.children.length) {
            const found =
                removeNodeFromList(id, node.children);

            if (found) {
                return found;
            }

        }

    }

    return null;

}


function moveNode(nodeId, targetParentId = null) {

    const node =
        removeNodeFromList(
            nodeId,
            AppState.project.nodes
        );

    if (!node) {
        return;
    }

    node.parentId = targetParentId;
    node.children = node.children || [];

    const target =
        targetParentId
            ? findNodeById(targetParentId, AppState.project.nodes)
            : null;

    const targetList =
        target && target.type === "layout"
            ? target.children || (target.children = [])
            : AppState.project.nodes;

    targetList.push(node);
    AppState.selectedNodeId = node.id;

}


function clearProject() {

    AppState.project.nodes = [];
    AppState.selectedNodeId = null;

}