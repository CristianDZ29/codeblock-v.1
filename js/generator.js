function escapeHTML(value) {

   return String(value)
       .replace(
           /[&<>"']/g,
           character => {

               const entities = {

                   "&": "&amp;",

                   "<": "&lt;",

                   ">": "&gt;",

                   '"': "&quot;",

                   "'": "&#039;"

               };

               return entities[
                   character
               ];

           }
       );

}


function renderNodeHTML(node) {

   const p = node.properties;

   switch(node.type) {

       case "heading":
           return `<h1 id="${node.id}">${escapeHTML(p.text)}</h1>`;

       case "paragraph":
           return `<p id="${node.id}">${escapeHTML(p.text)}</p>`;

       case "button":
           return `<button id="${node.id}">${escapeHTML(p.text)}</button>`;

       case "image":
           return `<img id="${node.id}" src="${escapeHTML(p.src)}" alt="${escapeHTML(p.alt)}">`;

       case "section":
           const sectionChildren = (node.children || []).map(renderNodeHTML).join("\n");
           return `<section id="${node.id}">${sectionChildren || "Contenido de la sección"}</section>`;

       case "layout":
           const flexChildren = (node.children || []).map(renderNodeHTML).join("\n");
           return `<div id="${node.id}" class="flex-layout">${flexChildren || "<div>Bloque 1</div>\n<div>Bloque 2</div>"}</div>`;

       default:
           return "";

   }

}


/*
========================================
HTML
========================================
*/


function generateHTML() {

   let body = "";


   AppState.project.nodes
       .forEach(node => {

           body += renderNodeHTML(node) + "\n";

       });


   return `<!DOCTYPE html>

<html lang="es">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>
        ${AppState.project.metadata.name}
    </title>

    <link
        rel="stylesheet"
        href="style.css"
    >

</head>

<body>

${body}

<script src="script.js"><\/script>

</body>

</html>`;

}


/*
========================================
CSS
========================================
*/


function generateCSS() {

    let css = `

body {

    font-family:
        Arial,
        sans-serif;

    max-width:
        900px;

    margin:
        0 auto;

    padding:
        40px 20px;

    line-height:
        1.5;

}


button {

    padding:
        10px 16px;

    border:
        0;

    border-radius:
        8px;

    cursor:
        pointer;

}

`;


    AppState.project.nodes
        .forEach(node => {

            const p =
                node.properties;


            switch(node.type) {


                case "heading":

                    css += `

#${node.id} {

    color:
        ${p.color};

    font-size:
        ${p.fontSize}px;

    text-align:
        ${p.align};

   font-weight:
       ${p.fontWeight || 800};

   margin:
       ${p.margin ?? 0}px 0;

   line-height:
       1.4;

}

`;

                   break;


               case "paragraph":

                   css += `

#${node.id} {

   color:
       ${p.color};

   font-size:
       ${p.fontSize}px;

   text-align:
       ${p.align};

   line-height:
       ${p.lineHeight || 1.6};

   margin:
       ${p.margin ?? 0}px 0;

}

`;

                   break;


               case "button":

                   css += `

#${node.id} {

   color:
       ${p.color};

   background:
       ${p.background};

   border:
       ${p.border || "1px solid transparent"};

   border-radius:
       ${p.borderRadius || 10}px;

   padding:
       ${(p.padding || 12)}px ${(p.paddingX || p.padding || 16)}px;

   font-size:
       ${p.fontSize || 16}px;

   font-weight:
       ${p.fontWeight || 700};

   width:
       ${p.width || "auto"};

}

`;

                   break;


               case "image":

                   css += `

#${node.id} {

   max-width:
       ${p.width || "100%"};

   display:
       block;

   margin:
       ${(p.margin ?? 0)}px auto;

   border-radius:
       ${p.borderRadius || 8}px;

}

`;

                   break;


               case "section":

                   css += `

#${node.id} {

   background:
       ${p.background};

   color:
       ${p.color || "#0f172a"};

   padding:
       ${p.padding}px;

   border-radius:
       ${p.radius}px;

   border:
       ${p.border || "1px solid #dbe3ef"};

   width:
       ${p.width || "100%"};

   display:
       ${p.display || "block"};

}

`;

                   break;


               case "layout":

                   css += `

#${node.id} {

   background:
       ${p.background};

   padding:
       ${p.padding}px;

   border-radius:
       ${p.radius}px;

   border:
       ${p.border || "1px solid #dfe7f5"};

   width:
       ${p.width || "100%"};

   display:
       flex;

   flex-direction:
       ${p.direction || "row"};

   flex-wrap:
       ${p.wrap || "wrap"};

   gap:
       ${p.gap || 16}px;

   justify-content:
       ${p.justify || "flex-start"};

   align-items:
       ${p.align || "stretch"};

}

`;

                   break;

            }

        });


    return css;

}


/*
========================================
JAVASCRIPT
========================================
*/


function generateJS() {

    let js = `

// JavaScript generado por WebBlocks

`;


    AppState.project.nodes
        .forEach(node => {

            const p =
                node.properties;


            switch(node.type) {


                case "event":

                    js += `

document

    .getElementById(
        "${node.id}"
    )

    ?.addEventListener(
        "${p.event}",
        () => {

            alert(
                ${JSON.stringify(
                    p.message
                )}
            );

        }
    );

`;

                    break;


                case "variable":

                    let value =
                        p.value;


                    if (
                        !isNaN(value)
                        &&
                        value !== ""
                    ) {

                        value =
                            Number(value);

                    } else {

                        value =
                            JSON.stringify(
                                value
                            );

                    }


                    js += `

let ${p.name} = ${value};

`;

                    break;


                case "condition":

                    let conditionValue =
                        p.value;


                    if (
                        !isNaN(
                            conditionValue
                        )
                    ) {

                        conditionValue =
                            Number(
                                conditionValue
                            );

                    } else {

                        conditionValue =
                            JSON.stringify(
                                conditionValue
                            );

                    }


                   const variableReference =
                       /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(
                           p.variable
                       )
                           ? p.variable
                           : `window[${JSON.stringify(p.variable)}]`;


                   js += `

if (
   typeof ${variableReference} !== "undefined"
   &&
   ${variableReference}
   ${p.operator}
   ${conditionValue}
) {

   alert(
       ${JSON.stringify(
           p.message
       )}
   );

}

`;

                   break;

            }

        });


    return js;

}