const BLOCK_REGISTRY = {


    /*
    ========================================
    HTML
    ========================================
    */


    heading: {

        category: "html",

        label: "H1 · Título",

        create() {

            return {

                id: generateId("heading"),

                type: "heading",

                category: "html",

                properties: {

                    text:
                        "Mi primera página",

                    color:
                        "#2563eb",

                    fontSize:
                        32,

                    align:
                        "center",

                    fontWeight:
                        800,

                    margin:
                        0

                }

            };

        }

    },


    paragraph: {

        category: "html",

        label: "P · Texto",

        create() {

            return {

                id: generateId("paragraph"),

                type: "paragraph",

                category: "html",

                properties: {

                    text:
                        "Estoy aprendiendo desarrollo web.",

                    color:
                        "#334155",

                    fontSize:
                        18,

                    align:
                        "center",

                    lineHeight:
                        1.6,

                    margin:
                        0

                }

            };

        }

    },


    button: {

        category: "html",

        label: "BUTTON · Botón",

        create() {

            return {

                id: generateId("button"),

                type: "button",

                category: "html",

                properties: {

                    text:
                        "Haz clic",

                    color:
                        "#ffffff",

                    background:
                        "#2563eb",

                    border:
                        "1px solid transparent",

                    borderRadius:
                        10,

                    padding:
                        12,

                    fontSize:
                        16,

                    fontWeight:
                        700,

                    width:
                        "auto"

                }

            };

        }

    },


    image: {

        category: "html",

        label: "IMG · Imagen",

        create() {

            return {

                id: generateId("image"),

                type: "image",

                category: "html",

                properties: {

                    src:
                        "https://placehold.co/600x250?text=Mi+imagen",

                    alt:
                        "Imagen",

                    width:
                        "100%",

                    borderRadius:
                        12,

                    margin:
                        0

                }

            };

        }

    },


    section: {

        category: "html",

        label: "SECTION · Sección",

        create() {

            return {

                id: generateId("section"),

                type: "section",

                category: "html",

                properties: {

                    background:
                        "#f1f5f9",

                    color:
                        "#0f172a",

                    padding:
                        20,

                    radius:
                        12,

                    border:
                        "1px solid #dbe3ef",

                    width:
                        "100%",

                    display:
                        "block"

                }

            };

        }

    },


    layout: {

        category: "html",

        label: "FLEX · Layout",

        create() {

            return {

                id: generateId("layout"),

                type: "layout",

                category: "html",

                properties: {

                    direction:
                        "row",

                    wrap:
                        "wrap",

                    gap:
                        16,

                    justify:
                        "flex-start",

                    align:
                        "stretch",

                    background:
                        "#f8fafc",

                    padding:
                        16,

                    radius:
                        16,

                    border:
                        "1px solid #dfe7f5",

                    width:
                        "100%"

                }

            };

        }

    },


    /*
    ========================================
    JAVASCRIPT
    ========================================
    */


    event: {

        category: "logic",

        label: "⚡ Evento",

        create() {

            return {

                id: generateId("event"),

                type: "event",

                category: "logic",

                properties: {

                    event:
                        "click",

                    message:
                        "¡Hola desde JavaScript!"

                }

            };

        }

    },


    alert: {

        category: "logic",

        label: "💬 Mostrar mensaje",

        create() {

            return {

                id: generateId("alert"),

                type: "alert",

                category: "logic",

                properties: {

                    message:
                        "Hola mundo"

                }

            };

        }

    },


    variable: {

        category: "logic",

        label: "📦 Variable",

        create() {

            return {

                id: generateId("variable"),

                type: "variable",

                category: "logic",

                properties: {

                    name:
                        "nombre",

                    value:
                        "Estudiante"

                }

            };

        }

    },


    condition: {

        category: "logic",

        label: "❓ Condición",

        create() {

            return {

                id: generateId("condition"),

                type: "condition",

                category: "logic",

                properties: {

                    variable:
                        "edad",

                    operator:
                        ">=",

                    value:
                        "18",

                    message:
                        "Eres mayor de edad."

                }

            };

        }

    }

};


function createBlock(type) {

    const definition =
        BLOCK_REGISTRY[type];


    if (!definition) {

        console.error(
            "Bloque desconocido:",
            type
        );

        return null;

    }


    return definition.create();

}