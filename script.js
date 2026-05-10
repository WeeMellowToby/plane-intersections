function calculate() {
    const output = document.getElementById("output");
    const inputs = getInputs();
    const [[a1, b1, c1, d1], [a2, b2, c2, d2], [a3, b3, c3, d3]] = inputs;
    const parallelCount = arePlanesParallel(inputs);
    if (parallelCount == 3) {
        if (d1 / d2 == a1 / a2 && d3 / d2 == a3 / a2) {
            output.innerHTML = "The planes are all the same";
            return;
        }
        output.innerHTML = "The planes are all parallel";
        return;
    } else if (parallelCount == 1) {
        output.innerHTML = "2 planes are parallel";
        return;
    }
    const det = getDeterminant(inputs);
    if (det == 0) {
        //sheaf or triangular prism
        const eq1 = [...inputs[0]];
        const eq2 = [...inputs[1]];
        const eq3 = [...inputs[2]];
        const factor1 = eq2[2] / eq1[2];
        eq2[0] = eq2[0] - (factor1 * eq1[0]);
        eq2[1] = eq2[1] - (factor1 * eq1[1]);
        eq2[2] = eq2[2] - (factor1 * eq1[2]);
        eq2[3] = eq2[3] - (factor1 * eq1[3]);
        console.log(eq2);
        const factor2 = eq3[2] / eq1[2];
        eq3[0] = eq3[0] - (factor2 * eq1[0]);
        eq3[1] = eq3[1] - (factor2 * eq1[1]);
        eq3[2] = eq3[2] - (factor2 * eq1[2]);
        eq3[3] = eq3[3] - (factor2 * eq1[3]);
        console.log(eq3);
        if (eq2[0] == eq3[0] && eq2[1] == eq3[1] && eq2[2] == eq3[2] && eq2[3] == eq3[3]) {
            output.innerHTML = "The planes form a sheaf";
            return;
        } else {
            output.innerHTML = "The planes form a triangular prism";
            return;
        }
    }
    //one set of solutions
    const inverse = getInverse(inputs);
    const x = inverse[0][0] * inputs[0][3] + inverse[0][1] * inputs[1][3] + inverse[0][2] * inputs[2][3];
    const y = inverse[1][0] * inputs[0][3] + inverse[1][1] * inputs[1][3] + inverse[1][2] * inputs[2][3];
    const z = inverse[2][0] * inputs[0][3] + inverse[2][1] * inputs[1][3] + inverse[2][2] * inputs[2][3];
    output.innerHTML = "The planes intersect at the point: (" + x + " , " + y + " , " + z + ")";
}
function getInputs() {
    //plane 1
    const a1 = document.getElementById("a1").value;
    const b1 = document.getElementById("b1").value;
    const c1 = document.getElementById("c1").value;
    const d1 = document.getElementById("d1").value;
    //plane 2
    const a2 = document.getElementById("a2").value;
    const b2 = document.getElementById("b2").value;
    const c2 = document.getElementById("c2").value;
    const d2 = document.getElementById("d2").value;
    //plane 3
    const a3 = document.getElementById("a3").value;
    const b3 = document.getElementById("b3").value;
    const c3 = document.getElementById("c3").value;
    const d3 = document.getElementById("d3").value;
    return [[a1, b1, c1, d1], [a2, b2, c2, d2], [a3, b3, c3, d3]];
}
//only use the left 3 cols
function getDeterminant(matrix) {
    const a = matrix[0][0];
    const b = matrix[0][1];
    const c = matrix[0][2];
    const d = matrix[1][0];
    const e = matrix[1][1];
    const f = matrix[1][2];
    const g = matrix[2][0];
    const h = matrix[2][1];
    const i = matrix[2][2];
    return a * ((e * i) - (f * h)) - b * ((d * i) - (f * g)) + c * ((d * h) - (e * g));
}
function arePlanesParallel(matrix) {
    const [[a1, b1, c1, d1], [a2, b2, c2, d2], [a3, b3, c3, d3]] = matrix;
    const first2parallel = a1 / a2 == b1 / b2 && b1 / b2 == c1 / c2;
    const last2parallel = a3 / a2 == b3 / b2 && b3 / b2 == c3 / c2;
    const parallel1and3 = a1 / a3 == b1 / b3 && b1 / b3 == c1 / c3;
    let total = 0;
    if (first2parallel) total++;
    if (last2parallel) total++;
    if (parallel1and3) total++;
    return total;
}
//ignore last col
function getInverse(matrix) {
    const a = matrix[0][0];
    const b = matrix[0][1];
    const c = matrix[0][2];
    const d = matrix[1][0];
    const e = matrix[1][1];
    const f = matrix[1][2];
    const g = matrix[2][0];
    const h = matrix[2][1];
    const i = matrix[2][2];
    const invDet = 1 / getDeterminant(matrix);
    const inverse = [[invDet, invDet, invDet], [invDet, invDet, invDet], [invDet, invDet, invDet]];
    inverse[0][0] *= (e * i) - (f * h);
    inverse[0][1] *= (c * h) - (b * i);
    inverse[0][2] *= (b * f) - (c * e);
    inverse[1][0] *= (f * g) - (d * i);
    inverse[1][1] *= (a * i) - (c * g);
    inverse[1][2] *= (c * d) - (a * f);
    inverse[2][0] *= (d * h) - (e * g);
    inverse[2][1] *= (b * g) - (a * h);
    inverse[2][2] *= (a * e) - (b * d);
    return inverse;
}