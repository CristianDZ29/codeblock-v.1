document.addEventListener(
    "DOMContentLoaded",
    () => {


        /*
        ====================================
        DRAG & DROP
        ====================================
        */


        const paletteBlocks =
            document.querySelectorAll(
                ".palette-block"
            );


        const canvas =
            document.getElementById(
                "canvas"
            );


        const getDropInfo = event => {

            const dropTarget =
                event.target.closest(
                    ".node, #canvas"
                );

            if (!dropTarget) {
                return {
                    parentId: null
                };
            }

            if (dropTarget.id === "canvas") {
                return {
                    parentId: null
                };
            }

            return {
                parentId:
                    dropTarget.dataset.id
            };

        };


        paletteBlocks.forEach(
            block => {

                block.addEventListener(
                    "dragstart",
                    event => {

                        AppState.draggedBlockType =
                            block.dataset.type;

                        AppState.draggedNodeId =
                            null;

                        event.dataTransfer.effectAllowed =
                            "copy";

                    }
                );

            }
        );


        canvas.addEventListener(
            "dragover",
            event => {

                if (
                    AppState.draggedBlockType ||
                    AppState.draggedNodeId
                ) {
                    event.preventDefault();
                    canvas.classList.add(
                        "drag-over"
                    );
                }

            }
        );


        canvas.addEventListener(
            "dragleave",
            () => {

                canvas.classList.remove(
                    "drag-over"
                );

            }
        );


        canvas.addEventListener(
            "drop",
            event => {

                event.preventDefault();
                canvas.classList.remove("drag-over");

                const { parentId } =
                    getDropInfo(event);

                if (
                    AppState.draggedNodeId
                ) {
                    moveNode(
                        AppState.draggedNodeId,
                        parentId
                    );

                    renderCanvas();
                    AppState.draggedNodeId = null;
                    AppState.draggedBlockType = null;
                    return;
                }

                const type =
                    AppState.draggedBlockType;

                if (!type) {
                    return;
                }

                const node =
                    createBlock(type);

                if (!node) {
                    return;
                }

                addNode(node, parentId);
                renderCanvas();
                AppState.draggedBlockType = null;

            }
        );


        /*
        ====================================
        BOTONES
        ====================================
        */


        document
            .getElementById(
                "codeBtn"
            )
            .addEventListener(
                "click",
                openCodeModal
            );


        document
            .getElementById(
                "previewBtn"
            )
            .addEventListener(
                "click",
                openPreview
            );


        document
            .getElementById(
                "clearBtn"
            )
            .addEventListener(
                "click",
                () => {

                    const confirmed =
                        confirm(
                            "¿Quieres borrar todos los bloques?"
                        );


                    if (!confirmed) {

                        return;

                    }


                    clearProject();

                    renderCanvas();

                }
            );


        /*
        ====================================
        EJEMPLO
        ====================================
        */


        document
            .getElementById(
                "exampleBtn"
            )
            .addEventListener(
                "click",
                () => {


                    clearProject();


                    const heading =
                        createBlock(
                            "heading"
                        );


                    heading.properties.text =
                        "Mi primera página web";


                    const paragraph =
                        createBlock(
                            "paragraph"
                        );


                    paragraph.properties.text =
                        "Estoy aprendiendo a crear páginas web.";


                    const button =
                        createBlock(
                            "button"
                        );


                    button.properties.text =
                        "Saludar";


                    const variable =
                        createBlock(
                            "variable"
                        );


                    variable.properties.name =
                        "nombre";


                    variable.properties.value =
                        "Estudiante";


                    const condition =
                        createBlock(
                            "condition"
                        );


                    condition.properties.variable =
                        "edad";


                    condition.properties.operator =
                        ">=";


                    condition.properties.value =
                        "18";


                    AppState.project.nodes =
                        [

                            heading,

                            paragraph,

                            button,

                            variable,

                            condition

                        ];


                    AppState.selectedNodeId =
                        heading.id;


                    renderCanvas();

                }
            );


        /*
        ====================================
        CODE TABS
        ====================================
        */


        document
            .querySelectorAll(
                ".tab"
            )
            .forEach(
                tab => {

                    tab.addEventListener(
                        "click",
                        () => {

                            AppState.codeTab =
                                tab.dataset.codeTab;

                            updateCodeOutput();

                        }
                    );

                }
            );


        /*
        ====================================
        CERRAR MODALES
        ====================================
        */


        document
            .getElementById(
                "closeCode"
            )
            .addEventListener(
                "click",
                () => {

                    document
                        .getElementById(
                            "codeModal"
                        )
                        .close();

                }
            );


        document
            .getElementById(
                "closePreview"
            )
            .addEventListener(
                "click",
                () => {

                    document
                        .getElementById(
                            "previewModal"
                        )
                        .close();

                }
            );


        /*
        ====================================
        COPIAR CÓDIGO
        ====================================
        */


        document
            .getElementById(
                "copyCode"
            )
            .addEventListener(
                "click",
                async () => {

                    const output =
                        document.getElementById(
                            "codeOutput"
                        );


                    await navigator.clipboard
                        .writeText(
                            output.textContent
                        );


                    const button =
                        document.getElementById(
                            "copyCode"
                        );


                    button.textContent =
                        "✅ Copiado";


                    setTimeout(
                        () => {

                            button.textContent =
                                "📋 Copiar";

                        },
                        1200
                    );

                }
            );


        /*
        ====================================
        DESCARGAR CÓDIGO
        ====================================
        */


        document
            .getElementById(
                "downloadCode"
            )
            .addEventListener(
                "click",
                () => {

                    const output =
                        document.getElementById(
                            "codeOutput"
                        );


                    let filename;


                    switch(
                        AppState.codeTab
                    ) {

                        case "html":

                            filename =
                                "index.html";

                            break;


                        case "css":

                            filename =
                                "style.css";

                            break;


                        case "js":

                            filename =
                                "script.js";

                            break;

                    }


                    downloadFile(
                        filename,
                        output.textContent
                    );

                }
            );


        /*
        ====================================
        EXPORTAR
        ====================================
        */


        document
            .getElementById(
                "exportBtn"
            )
            .addEventListener(
                "click",
                () => {


                    downloadFile(
                        "index.html",
                        generateHTML()
                    );


                    setTimeout(
                        () => {

                            downloadFile(
                                "style.css",
                                generateCSS()
                            );

                        },
                        200
                    );


                    setTimeout(
                        () => {

                            downloadFile(
                                "script.js",
                                generateJS()
                            );

                        },
                        400
                    );

                }
            );


        /*
        ====================================
        INICIO
        ====================================
        */


        renderCanvas();

    }
);