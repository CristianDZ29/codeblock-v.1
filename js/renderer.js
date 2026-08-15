function renderCanvas(options = {}) {

    const {
        preserveInspector = false
    } = options;


    const canvas =
        document.getElementById("canvas");


    canvas.innerHTML = "";


    if (
        AppState.project.nodes.length === 0
    ) {

        canvas.innerHTML = `

            <div class="empty-inspector"
                 style="
                    text-align:center;
                    padding:100px 20px;
                 ">

                <strong>
                   Arrastra un bloque aquí
                </strong>

                <br><br>

                Empieza con un título,
                un texto y un botón.

            </div>

        `;

        updateStatus();

        if (!preserveInspector) {
            renderInspector();
        }

        return;

    }


    AppState.project.nodes
        .forEach(node => {

            const element =
                createVisualNode(node, node.parentId || null);

            canvas.appendChild(element);

        });


    updateStatus();

    if (!preserveInspector) {
        renderInspector();
    }

}


function createVisualNode(node, parentId = node.parentId || null) {

    const container =
        document.createElement("div");


    container.classList.add("node");


    if (
        node.category === "logic"
    ) {

        container.classList.add(
            "logic-node"
        );

    }


    if (
        node.id ===
        AppState.selectedNodeId
    ) {

        container.classList.add(
            "selected"
        );

    }


    container.dataset.id =
        node.id;

    container.dataset.parentId =
        parentId || "";


    const label =
        document.createElement("div");


    label.className =
        "node-label";


    label.textContent =
        BLOCK_REGISTRY[node.type]
            ?.label ||
        node.type;


    container.appendChild(label);


    const content =
        document.createElement("div");

    if (node.type === "layout") {
        content.classList.add("layout-content");
    }


    renderNodeContent(
        content,
        node
    );


    container.appendChild(content);


    const deleteButton =
        document.createElement("button");


    deleteButton.className =
        "delete-node";


    deleteButton.textContent =
        "✕";


    deleteButton.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            removeNode(node.id);

            renderCanvas();

        }
    );


    container.appendChild(
        deleteButton
    );


    container.addEventListener(
        "click",
        () => {

            AppState.selectedNodeId =
                node.id;

            renderCanvas();

        }
    );

    container.addEventListener(
        "dragstart",
        event => {

            if (event.target.closest("button")) {
                return;
            }

            AppState.draggedNodeId =
                node.id;

            AppState.draggedBlockType =
                null;

            event.dataTransfer.effectAllowed =
                "move";

            event.stopPropagation();

        }
    );

    container.addEventListener(
        "dragover",
        event => {

            if (
                AppState.draggedBlockType ||
                AppState.draggedNodeId
            ) {
                event.preventDefault();
                container.classList.add("drag-over");
            }

        }
    );

    container.addEventListener(
        "dragleave",
        () => {

            container.classList.remove(
                "drag-over"
            );

        }
    );

    container.addEventListener(
        "drop",
        event => {

            event.preventDefault();
            event.stopPropagation();
            container.classList.remove("drag-over");

            const targetParentId =
                node.type === "layout"
                    ? node.id
                    : (node.parentId || null);

            if (AppState.draggedNodeId) {
                moveNode(
                    AppState.draggedNodeId,
                    targetParentId
                );
                renderCanvas();
                AppState.draggedNodeId = null;
                AppState.draggedBlockType = null;
                return;
            }

            if (AppState.draggedBlockType) {
                const type = AppState.draggedBlockType;
                const createdBlock = createBlock(type);
                if (createdBlock) {
                    addNode(createdBlock, targetParentId);
                    renderCanvas();
                }
                AppState.draggedBlockType = null;
            }

        }
    );


    return container;

}


function renderNodeContent(
    element,
    node
) {

    const p =
        node.properties;


    switch(node.type) {


        case "heading":

            element.textContent =
                p.text;

            element.style.cssText = `

                color:${p.color};

                font-size:${p.fontSize}px;

                text-align:${p.align};

                font-weight:${p.fontWeight || 800};

                margin:${p.margin ?? 0}px 0;

                line-height:1.4;

            `;

            break;


        case "paragraph":

            element.textContent =
                p.text;

            element.style.cssText = `

                color:${p.color};

                font-size:${p.fontSize}px;

                text-align:${p.align};

                line-height:${p.lineHeight || 1.6};

                margin:${p.margin ?? 0}px 0;

            `;

            break;


        case "button":

            const button =
                document.createElement(
                    "button"
                );

            button.textContent =
                p.text;

            button.style.cssText = `

                color:${p.color};

                background:${p.background};

                border:${p.border || "1px solid transparent"};

                border-radius:${p.borderRadius || 10}px;

                padding:${p.padding || 12}px ${p.paddingX || p.padding || 16}px;

                font-size:${p.fontSize || 16}px;

                font-weight:${p.fontWeight || 700};

                width:${p.width || "auto"};

                cursor:pointer;

                transition:all .2s ease;

            `;

            element.appendChild(
                button
            );

            break;


        case "image":

            const image =
                document.createElement(
                    "img"
                );

            image.src =
                p.src;

            image.alt =
                p.alt;

            image.style.cssText = `

                max-width:${p.width || "100%"};

                max-height:200px;

                display:block;

                margin:${p.margin ?? 0}px auto;

                border-radius:${p.borderRadius || 8}px;

            `;

            element.appendChild(
                image
            );

            break;


        case "section":

            element.textContent =
                "Contenedor / sección";

            element.style.cssText = `

                background:${p.background};

                padding:${p.padding}px;

                border-radius:${p.radius}px;

                border:${p.border || "1px solid #dbe3ef"};

                width:${p.width || "100%"};

                color:${p.color || "#0f172a"};

                display:${p.display || "block"};

            `;

            break;


        case "layout":

            element.style.cssText = `

                background:${p.background};

                padding:${p.padding}px;

                border-radius:${p.radius}px;

                border:${p.border || "1px solid #dfe7f5"};

                width:${p.width || "100%"};

                display:flex;

                flex-direction:${p.direction || "row"};

                flex-wrap:${p.wrap || "wrap"};

                gap:${p.gap || 16}px;

                justify-content:${p.justify || "flex-start"};

                align-items:${p.align || "stretch"};

                min-height:90px;

            `;

            if (node.children && node.children.length) {

                node.children.forEach(child => {
                    element.appendChild(
                        createVisualNode(child, node.id)
                    );
                });

            } else {
                const placeholder =
                    document.createElement("div");

                placeholder.className =
                    "layout-placeholder";

                placeholder.textContent =
                    "Arrastra bloques aquí";

                element.appendChild(
                    placeholder
                );

            }

            break;


        case "event":

            element.textContent = `

                CUANDO HAGA ${p.event.toUpperCase()}

                → MOSTRAR "${p.message}"

            `;

            break;


        case "alert":

            element.textContent = `

                MOSTRAR MENSAJE

                → "${p.message}"

            `;

            break;


        case "variable":

            element.textContent = `

                CREAR VARIABLE

                ${p.name}

                =

                "${p.value}"

            `;

            break;


        case "condition":

            element.textContent = `

                SI

                ${p.variable}

                ${p.operator}

                ${p.value}

                →

                "${p.message}"

            `;

            break;

    }

}


function updateStatus() {

    const status =
        document.getElementById(
            "status"
        );


    const total =
        AppState.project.nodes.length;


    status.textContent =
        `${total} bloque${total === 1 ? "" : "s"}`;

}