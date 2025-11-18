/* input: The outer edge of a polygon, i.e. an array of floating number pairs which represent points on a path 
    defining the polygon*/
/* output: A list of points where every subsequent three points starting from 0 are a triangle that is 
    contained in the initial polygon. The union of all the triangles gives us the polygon, and the 
    intersection of each triangle with every other triangle is an empty set (i.e. the triangles have no overlap)*/
/* Algorithm:
    choose the first point 
    Iterate over the rest of the points 
        create a triangle consisting of the first point, the current point, and the next one
*/

export function triangulateConvexPolygon(polygonHull){
    let trianglesList = [];
    let pointList = polygonHull;
    let firstPoint = pointList[0];

    for (let i=1 ; i<pointList.length-1 ; i++){
        trianglesList.push(firstPoint, pointList[i], pointList[i+1]);
    }
    return trianglesList.reduce((acc, t) => [...acc, ...t], []);
}