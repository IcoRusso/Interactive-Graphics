// Returns a 3x3 transformation matrix as an array of 9 values in column-major order.
// The transformation first applies scale, then rotation, and finally translation.
// The given rotation value is in degrees.
function GetTransform( positionX, positionY, rotation, scale )
{
    //Convert the rotation angle from degrees to radians
    const radians = rotation * (Math.PI / 180.0);
    
    //Calculate sine and cosine
    const cosR = Math.cos(radians);
    const sinR = Math.sin(radians);

    //The combined matrix is: Translation * Rotation * Scale

    //The array is:  [m00, m10, m20, m01, m11, m21, m02, m12, m22] 
    //but I have to apply the "column-major" order
    
    return Array(

        // Column 1 (Indices 0, 1, 2)
        scale * cosR,    // m00
        scale * sinR,    // m10
        0,               // m20
        
        // Column 2 (Indices 3, 4, 5)
        -scale * sinR,   // m01
        scale * cosR,    // m11
        0,               // m21
        
        // Column 3 (Indices 6, 7, 8) 
        positionX,       // m02
        positionY,       // m12
        1                // m22

    );
}

// Returns a 3x3 transformation matrix as an array of 9 values in column-major order.
// The arguments are transformation matrices in the same format.
// The returned transformation first applies trans1 and then trans2.
function ApplyTransform( trans1, trans2 )
{
    // I must first apply trans1 and then trans2.
    // Mathematically, this is equivalent to the matrix product: trans2 * trans1
    // Let's call A = trans2 and B = trans1 for ease of reading
    const A = trans2;
    const B = trans1;

    //Perform row-by-column multiplication: Result = A * B
    return Array(
        // First column
        A[0]*B[0] + A[3]*B[1] + A[6]*B[2],  // index 0
        A[1]*B[0] + A[4]*B[1] + A[7]*B[2],  // index 1
        A[2]*B[0] + A[5]*B[1] + A[8]*B[2],  // index 2

        // Second column
        A[0]*B[3] + A[3]*B[4] + A[6]*B[5],  // index 3
        A[1]*B[3] + A[4]*B[4] + A[7]*B[5],  // index 4
        A[2]*B[3] + A[5]*B[4] + A[8]*B[5],  // index 5

        // Third column
        A[0]*B[6] + A[3]*B[7] + A[6]*B[8],  // index 6
        A[1]*B[6] + A[4]*B[7] + A[7]*B[8],  // index 7
        A[2]*B[6] + A[5]*B[7] + A[8]*B[8]   // index 8
    );
}