BEGIN

// =====================
// Problem 1: Distinct Sum
// =====================
DECLARE A[100], B[100]
DECLARE n1, n2, sum, i, j
DECLARE found

INPUT n1
FOR i ← 0 TO n1-1
    INPUT A[i]

INPUT n2
FOR i ← 0 TO n2-1
    INPUT B[i]

sum ← 0

// عناصر A غير الموجودة في B
FOR i ← 0 TO n1-1
    found ← false
    FOR j ← 0 TO n2-1
        IF A[i] = B[j] THEN
            found ← true
            BREAK
    IF found = false THEN
        sum ← sum + A[i]

// عناصر B غير الموجودة في A
FOR i ← 0 TO n2-1
    found ← false
    FOR j ← 0 TO n1-1
        IF B[i] = A[j] THEN
            found ← true
            BREAK
    IF found = false THEN
        sum ← sum + B[i]

PRINT "Sum of distinct elements = ", sum


// =====================
// Problem 2: Dot Product
// =====================

// ---- Function Version ----
FUNCTION dot_product(v1, v2, n)
    DECLARE ps, i
    ps ← 0
    FOR i ← 0 TO n-1
        ps ← ps + (v1[i] * v2[i])
    RETURN ps
END FUNCTION


// ---- Orthogonality Check ----
DECLARE pairs, k, n, ps
DECLARE v1[100], v2[100]

INPUT pairs

FOR k ← 1 TO pairs
    INPUT n

    FOR i ← 0 TO n-1
        INPUT v1[i]

    FOR i ← 0 TO n-1
        INPUT v2[i]

    ps ← dot_product(v1, v2, n)

    IF ps = 0 THEN
        PRINT "Orthogonal"
    ELSE
        PRINT "Not Orthogonal"
END FOR

END