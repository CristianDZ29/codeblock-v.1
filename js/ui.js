function renderInspector() {

    const inspector =
        document.getElementById(
            "inspectorContent"
        );


    const node =
        getSelectedNode();


    inspector.innerHTML = "";


    if (!node) {

        inspector.className =
            "empty-inspector";

        inspector.textContent =
            "Selecciona un bloque para editar sus propiedades.";

        return;

    }


    inspector.className = "";


    const title =
        document.createElement("h3");


    title.textContent =
        BLOCK_REGISTRY[node.type]
            ?.label ||
        node.type;


    inspector.appendChild(
        title
    );


    const properties =
        node.properties;


    Object.keys(properties)
        .forEach(key => {

            createPropertyInput(
                inspector,
                node,
                key
            );

        });


    const deleteButton =
        document.createElement(
            "button"
        );


    deleteButton.className =
        "delete-selected";


    deleteButton.textContent =
        "Eliminar bloque";


    deleteButton.addEventListener(
        "click",
        () => {

            removeNode(node.id);

            renderCanvas();

        }
    );


    inspector.appendChild(
        deleteButton
    );

}


function createPropertyInput(
    container,
    node,
    key
) {

    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "form-row";


    const label =
        document.createElement(
            "label"
        );


    label.textContent =
        formatLabel(key);


    wrapper.appendChild(
        label
    );

    let input;


    const value =
        node.properties[key] ?? "";

    const isTextArea =
        [
            "text",
            "message",
            "alt",
            "src"
        ].includes(key);

    const isColorKey =
        /color|background|border/i
            .test(key);

    const isNumericValue =
        typeof value === "number" ||
        /^-?\d+(\.\d+)?$/.test(
            String(value)
        );

    if (
        key === "align"
    ) {

        input =
            document.createElement(
                "select"
            );


        [
            "left",
            "center",
            "right"
        ]
        .forEach(optionValue => {

            const option =
                document.createElement(
                    "option"
                );

            option.value =
                optionValue;

            option.textContent =
                optionValue;

            option.selected =
                value ===
                optionValue;

            input.appendChild(
                option
            );

        });

    }

    else if (
        [
            "display",
            "direction",
            "wrap",
            "justify",
            "align"
        ].includes(key)
    ) {

        input =
            document.createElement(
                "select"
            );

        const options = {
            display: [
                "block",
                "inline-block",
                "flex"
            ],
            direction: [
                "row",
                "column",
                "row-reverse",
                "column-reverse"
            ],
            wrap: [
                "wrap",
                "nowrap",
                "wrap-reverse"
            ],
            justify: [
                "flex-start",
                "center",
                "space-between",
                "space-around",
                "space-evenly",
                "flex-end"
            ],
            align: [
                "stretch",
                "center",
                "flex-start",
                "flex-end",
                "baseline"
            ]
        };

        options[key].forEach(optionValue => {

            const option =
                document.createElement(
                    "option"
                );

            option.value =
                optionValue;

            option.textContent =
                optionValue;

            option.selected =
                value ===
                optionValue;

            input.appendChild(
                option
            );

        });

    }

    else if (
        key === "operator"
    ) {

        input =
            document.createElement(
                "select"
            );


        [
            ">",
            ">=",
            "<",
            "<=",
            "==",
            "!="
        ]
        .forEach(optionValue => {

            const option =
                document.createElement(
                    "option"
                );

            option.value =
                optionValue;

            option.textContent =
                optionValue;

            option.selected =
                value ===
                optionValue;

            input.appendChild(
                option
            );

        });

    }

    else if (
        isColorKey
    ) {

        input =
            document.createElement(
                "input"
            );

        input.type =
            "color";

        input.value =
            typeof value === "string" &&
            value.startsWith("#")
                ? value
                : "#2563eb";

    }

    else if (
        isTextArea
    ) {

        input =
            document.createElement(
                "textarea"
            );

        input.rows =
            key === "message" ||
            key === "text"
                ? 3
                : 2;

        input.value =
            String(value);

    }

    else if (
        isNumericValue
    ) {

        input =
            document.createElement(
                "input"
            );

        input.type =
            "number";

        input.value =
            Number(value);

    }

    else {

        input =
            document.createElement(
                "input"
            );

        input.value =
            String(value);

    }


    const syncValue =
        () => {

            const nextValue =
                input.type === "number"
                    ? Number(input.value)
                    : input.value;

            node.properties[key] =
                nextValue;

            renderCanvas({
                preserveInspector: true
            });

        };


    input.addEventListener(
        "input",
        syncValue
    );


    input.addEventListener(
        "change",
        syncValue
    );


    wrapper.appendChild(
        input
    );


    container.appendChild(
        wrapper
    );

}


function formatLabel(value) {

    return value
        .replace(
            /([A-Z])/g,
            " $1"
        )
        .replace(
            /^./,
            character =>
                character.toUpperCase()
        );

}


/*
========================================
CODE MODAL
========================================
*/


function openCodeModal() {

    updateCodeOutput();

    document
        .getElementById("codeModal")
        .showModal();

}


function updateCodeOutput() {

    const output =
        document.getElementById(
            "codeOutput"
        );


    switch(
        AppState.codeTab
    ) {

        case "html":

            output.textContent =
                generateHTML();

            break;


        case "css":

            output.textContent =
                generateCSS();

            break;


        case "js":

            output.textContent =
                generateJS();

            break;

    }


    document
        .querySelectorAll(".tab")
        .forEach(tab => {

            tab.classList.toggle(

                "active",

                tab.dataset.codeTab ===
                    AppState.codeTab

            );

        });

}


/*
========================================
PREVIEW
========================================
*/


function openPreview() {

    const html =
        generateHTML();


    const css =
        generateCSS();


    const js =
        generateJS();


    const preview =
        html

        .replace(
            /<link\b[^>]*href=["']style.css["'][^>]*>/i,
            `<style>${css}</style>`
        )

        .replace(
            /<script\b[^>]*src=["']script.js["'][^>]*><\/script>/i,
            `<script>${js}<\/script>`
        );


    const iframe =
        document.getElementById(
            "previewFrame"
        );


    iframe.srcdoc =
        preview;


    document
        .getElementById(
            "previewModal"
        )
        .showModal();

}


/*
========================================
DOWNLOAD
========================================
*/


function downloadFile(
    filename,
    content
) {

    const blob =
        new Blob(
            [content],
            {
                type:
                    "text/plain;charset=utf-8"
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const link =
        document.createElement(
            "a"
        );


    link.href =
        url;

    link.download =
        filename;


    link.click();


    URL.revokeObjectURL(
        url
    );

}