export let square = [
    [1.0, 1.0],
    [1.0, -1.0],
    [-1.0, -1.0],
    [-1.0, 1.0]
]

export let regularPentagon = [
    [0, 1],
    [0.9510565162952, 0.3090169943749],
    [0.5877852522925, -0.8090169943749],
    [-0.5877852522925, -0.8090169943749],
    [-0.9510565162952, 0.3090169943749],
]

export let regularHexagon = [
    [0, 1],
    [0.8660254037844, 0.5],
    [0.8660254037844, -0.5],
    [0, -1],
    [-0.8660254037844, -0.5],
    [-0.8660254037844, 0.5],
]

export let genericConvexPolygon = [
    [0.31, 1.48],
    [1.05, 0.56],
    [1.25, -0.34],
    [0.81, -1.28],
    [-1, -2],
    [-2.31, -0.82],
    [-2.27, 0.62],
    [-1.57, 1.36],
    [-0.55, 1.64],
]

export function createCircle(n, position){
    const center = position,
        deltaAngle = 2*Math.PI/n;
    let vertexList = [];
    for(let i=1 ; i<=n ; i++){
        vertexList.push([Math.cos(deltaAngle*i)+position[0], Math.sin(deltaAngle*i)+position[1]]);  
    }

    return vertexList;
}

export function createRandomConvexPolygon() {
    let randomPoints = [];
    const pointN = Math.ceil((Math.random())*100) + 3;

    for(let i=0 ; i<pointN ; i++){
        randomPoints.push([(Math.random()-Math.random())*2,(Math.random()-Math.random())*2]);
    }
    console.log(randomPoints);
    return convexHull(randomPoints);
}

function convexHull(randomPoints){
    let convexHullVertexList = [];
    let upperHullVertexList = [];
    let lowerHullVertexList = [];
    /* Points ordered from lowest x to highest x, if x = x then the point with the lower y is first */
    const orderedPoints = randomPoints.toSorted((a,b) => a[0] > b[0] ? 1 : a[0] < b[0] ? -1 : a[0] === b[0] && a[1] > b[1] ? 1 : a[0] === b[0] && a[1] < b[1] ? -1 : 0)
    
    upperHullVertexList.push(orderedPoints[0],orderedPoints[1])
    for(let i = 3 ; i<orderedPoints.length ; i++){
        upperHullVertexList.push(orderedPoints[i]);
        while(upperHullVertexList.length > 2 && !pointsMakeARightTurn(upperHullVertexList[upperHullVertexList.length-1],upperHullVertexList[upperHullVertexList.length-2],upperHullVertexList[upperHullVertexList.length-3])){
            upperHullVertexList.splice(upperHullVertexList.length-2, 1);
        }
    }

    lowerHullVertexList.push(orderedPoints[orderedPoints.length-1],orderedPoints[orderedPoints.length-2])
    for(let i = orderedPoints.length-2 ; i>1 ; i--){
        lowerHullVertexList.push(orderedPoints[i]);
        while(lowerHullVertexList.length > 2 && !pointsMakeARightTurn(lowerHullVertexList[lowerHullVertexList.length-1],lowerHullVertexList[lowerHullVertexList.length-2],lowerHullVertexList[lowerHullVertexList.length-3])){
            lowerHullVertexList.splice(lowerHullVertexList.length-2, 1);
        }
    }
    lowerHullVertexList.splice(0,1);
    lowerHullVertexList.splice(lowerHullVertexList.length-1,1);
    console.log(upperHullVertexList)
    console.log(lowerHullVertexList)
    convexHullVertexList = [...upperHullVertexList, ...lowerHullVertexList];
    console.log(convexHullVertexList);
    return convexHullVertexList;
}

function pointsMakeARightTurn(last,secondLast,thirdLast){
    let mat = mat3.fromValues(1,thirdLast[0], thirdLast[1],1,secondLast[0], secondLast[1], 1, last[0], last[1]);
    if (mat3.determinant(mat) > 0) return 1;
    else return 0;
}