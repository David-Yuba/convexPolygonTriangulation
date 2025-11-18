export function createWebGLContext(){
    const canvas = document.getElementsByTagName("canvas")[0];
    const context = canvas.getContext("webgl");

    resizeCanvas(context,canvas);

    if (context === null){
        console.error("Unable to initialize WebGl");
        return null;
    }

    return context;
}

function resizeCanvas(context){
    context.canvas.width = context.canvas.clientWidth;
    context.canvas.height = context.canvas.clientHeight;

    context.viewport(0,0, context.canvas.width, context.canvas.height);
}

export function createShaderProgram(context){
    const vsSource = document.getElementById("vertexShaderSource").innerHTML;
    const fsSource = document.getElementById("fragmentShaderSource").innerHTML;
    
    const vertexShader = loadShader(context, context.VERTEX_SHADER, vsSource);
    const fragmentShader = loadShader(context, context.FRAGMENT_SHADER, fsSource);
    if(vertexShader === null || fragmentShader === null) return null;

    const attributeList = parseGLSLvariables("attribute", vsSource);
    const uniformList = parseGLSLvariables("uniform", vsSource);

    const shaderProgram = context.createProgram();
    context.attachShader(shaderProgram, vertexShader);
    context.attachShader(shaderProgram, fragmentShader);
    context.linkProgram(shaderProgram);

    if (!context.getProgramParameter(shaderProgram, context.LINK_STATUS)) {
        console.error("Shader linking error:", context.getProgramInfoLog(shaderProgram));
        return null;
    }

    const attribLocations = attributeList.map(a => context.getAttribLocation(shaderProgram, a[1]));
    const uniformLocations = uniformList.map(a => context.getUniformLocation(shaderProgram, a[1]));

    return {
        program: shaderProgram,
        attribLocations: attribLocations,
        uniformLocations: uniformLocations
    };
}

function loadShader(context, type, sourceCode){
    const shader = context.createShader(type);
    
    context.shaderSource(shader, sourceCode);
    context.compileShader(shader);

    if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) {
        console.error("Shader compilation error: ", context.getShaderInfoLog(shader));
        return null;
    }

    return shader;
}

function parseGLSLvariables(variableType, sourceCode){
    const temp1 = sourceCode.replaceAll("\n","");
    const temp2 = temp1.slice(0,temp1.indexOf("void")).trim();
    const temp3 = temp2.slice(0,temp2.length-1).split(";");
    const temp4 = temp3.map(t => t.trim());
    const temp5 = temp4.reduce((acc, t) => 
            t.indexOf(variableType) === -1 ? acc
                : [...acc,t.slice(t.indexOf(variableType)+variableType.length+1,t.length)]
        ,[]);   

    let variables = temp5.map(v => v.split(" "));

    return variables;
}

export function initPositionBuffer(context, positions){
    const positionBuffer = context.createBuffer();

    context.bindBuffer(context.ARRAY_BUFFER, positionBuffer);
    context.bufferData(context.ARRAY_BUFFER, new Float32Array(positions), context.STATIC_DRAW)

    return positionBuffer;
}