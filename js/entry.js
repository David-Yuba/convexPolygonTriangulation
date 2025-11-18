import { square, regularPentagon, regularHexagon, genericConvexPolygon, createCircle, createRandomConvexPolygon } from "./data/polygons.js";
import { createWebGLContext, createShaderProgram, initPositionBuffer } from "./webgl/boilerplate.js";
import { triangulateConvexPolygon } from "./convexpolygontriangulation/convexPolygonTriangulation.js";

window.addEventListener("DOMContentLoaded", main);
let globalContext;
function main(){
    const context = createWebGLContext();
    globalContext = context;
    const shaderProgramInfo = createShaderProgram(context);
    let shape = createRandomConvexPolygon(),
        computedTrianagles = triangulateConvexPolygon(shape);
        /* [1.0, 1.0, -1.0, 1.0, 1.0, -1.0, -1.0, 1.0, -1.0, -1.0 , 1.0, -1.0] */

    const positionBuffer = initPositionBuffer(context, computedTrianagles);

    prepareScene(context, shaderProgramInfo, positionBuffer);

    const offset = 0;
    const vertexCount = computedTrianagles.length / 2;
    context.drawArrays(context.TRIANGLES, offset, vertexCount);

    let buttons = document.getElementsByClassName("button");
    buttons[0].addEventListener("click",() => clearScreen(context));
    buttons[1].addEventListener("click",() => drawObject(triangulateConvexPolygon(square),context));
    buttons[2].addEventListener("click",() => drawObject(triangulateConvexPolygon(regularPentagon),context));
    buttons[3].addEventListener("click",() => drawObject(triangulateConvexPolygon(regularHexagon),context));
    buttons[4].addEventListener("click",() => drawObject(triangulateConvexPolygon(genericConvexPolygon),context));
    buttons[5].addEventListener("click",() => drawObject(triangulateConvexPolygon(createCircle(100, [0,0])),context));
    buttons[6].addEventListener("click",() => drawObject(triangulateConvexPolygon(createRandomConvexPolygon()),context));
}

function drawObject(object,context) {
    clearScreen(context);

    context.bufferData(context.ARRAY_BUFFER, new Float32Array(object), context.STATIC_DRAW)
    const offset = 0;
    const vertexCount = object.length / 2;
    context.drawArrays(context.TRIANGLES, offset, vertexCount);
}

function clearScreen(context) {
    context.clearColor(0.0, 0.0, 0.0, 1.0);
    context.clearDepth(1.0);
    context.enable(context.DEPTH_TEST);
    context.depthFunc(context.LEQUAL);

    context.clear(context.COLOR_BUFFER_BIT | context.DEPTH_BUFFER_BIT);
}

function prepareScene(context,programInfo, buffers) {
    clearScreen(context);
    
    const fieldOfView = (45 * Math.PI) / 180;
    const aspect = context.canvas.clientWidth / context.canvas.clientHeight;
    const zNear = 0.1;
    const zFar = 100.0;
    const projectionMatrix = mat4.create();

    mat4.perspective(projectionMatrix, fieldOfView, aspect, zNear, zFar);
    const modelViewMatrix = mat4.create();
    mat4.translate(modelViewMatrix,
        modelViewMatrix,
        [-0.0, 0.0, -6.0]
    );

    setPositionAttribute(context,buffers, programInfo);

    context.useProgram(programInfo.program);

    context.uniformMatrix4fv(
        programInfo.uniformLocations[1],
        false,
        projectionMatrix
    );
    context.uniformMatrix4fv(
        programInfo.uniformLocations[0],
        false,
        modelViewMatrix
    );
}

function setPositionAttribute(context, buffers, programInfo){
    const numComponents = 2;
    const type = context.FLOAT;
    const normalize = false;
    const stride = 0;
    const offset = 0;

    context.bindBuffer(context.ARRAY_BUFFER, buffers);
    context.vertexAttribPointer(
        programInfo.attribLocations[0],
        numComponents,
        type,
        normalize,
        stride,
        offset
    );
    context.enableVertexAttribArray(programInfo.attribLocations[0]);
}