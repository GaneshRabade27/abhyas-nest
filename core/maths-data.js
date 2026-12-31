// Each target has a setting, four quantities and a separate challenge.
// Formulas are used for both evaluation and the learner's worked steps.
function fact(n) {
  let p=1;
  for(let i=2;i<=n;i++)p*=i;
  return p;
}
function choose(n,k) {
  return k>n?0:fact(n)/(fact(k)*fact(n-k));
}
export const mathsCases={
  "sets": [
    "Finite sets A and B have sizes 3n+2 and 2n+3. Exactly n elements belong to both.",
    ["the size of A ∪ B","Subtract the overlap once",n=>4*n+5],
    ["the size of A ∖ B","Remove the shared elements from A",n=>2*n+2],
    ["the number of elements in exactly one set","Remove both copies of the overlap",n=>3*n+5],
    ["the number of ordered pairs in (A ∖ B) × (B ∖ A)","Multiply the two exclusive counts",n=>(2*n+2)*(n+3)],
    ["In a group of 90, exactly 12 people take none of three courses. The three enrolments total 123 and 9 people take all three. How many take exactly two?",27,"The 78 participants account for 45 extra enrolments. Triple enrolments account for 18 of these."]
  ],
  "t36-02": [
    "In U = {1,…,6n}, A is the set of multiples of 2 and B the set of multiples of 3.",
    ["the size of A ∩ B","Each block of six has one common multiple",n=>n],
    ["the size of A ∪ B","Count even numbers and multiples of three, subtracting multiples of six",n=>4*n],
    ["the size of U ∖ (A ∪ B)","Only residues 1 and 5 modulo 6 survive",n=>2*n],
    ["the size of (A ∖ B) ∪ (B ∖ A)","Keep residues 2, 3 and 4 modulo 6",n=>3*n],
    ["How many integers from 1 to 210 inclusive are divisible by exactly one of 2, 3 and 5?",98,"Add 105+70+42, subtract twice (35+21+14), then add three times 7 to restore the triple overlap."]
  ],
  "t41-02": [
    "On {1,…,2n}, define aRb when a and b have the same parity.",
    ["the size of the equivalence class of 1","Exactly half the integers are odd",n=>n],
    ["the number of ordered pairs in R","Each parity class contributes a square block",n=>2*n*n],
    ["the number of diagonal pairs in R","Every element relates to itself",n=>2*n],
    ["the number of pairs (a,b) in R with a < b","Choose two distinct entries in each class and put them in increasing order",n=>n*(n-1)],
    ["How many equivalence relations on five labelled elements have exactly three classes?",25,"Class sizes 3,1,1 give 10 partitions. Sizes 2,2,1 give 5 choices of singleton and 3 pairings."]
  ],
  "functions": [
    "For real x let f(x) = (x−n)² + 2n.",
    ["the minimum value of f","The square vanishes at the vertex",n=>2*n],
    ["f(0)","Insert zero into the square",n=>n*n+2*n],
    ["the distance between the roots of f(x) = 2n+(n+1)²","Each root lies n+1 units from the vertex",n=>2*(n+1)],
    ["the product of the two roots of f(x) = 3n","Use the constant term of the resulting monic quadratic",n=>n*n-n],
    ["If f(x) = x²−4x+5, how many distinct real x satisfy f(f(x)) = 2?",3,"The outer equation needs f(x) = 1 or 3. The vertex gives one solution for 1, and 3 gives two more."]
  ],
  "t41-06": [
    "Let f(x) = 2x+n and g(x) = x²+1 for real x.",
    ["f(g(1))","Apply g first, then f",n=>n+4],
    ["g(f(0))","The inner value is n",n=>n*n+1],
    ["f(f(2))","The inner value is 4+n",n=>3*n+8],
    ["g(f(1)) − f(g(1))","Subtract n+4 from (n+2)²+1",n=>n*n+3*n+1],
    ["For f(x) = x²−2, how many distinct real roots does f(f(x)) = x have?",4,"Factor x⁴−4x²−x+2 as (x²−x−2)(x²+x−1). Each factor has two real roots and the factors share none."]
  ],
  "quadratic": [
    "The roots of x² − (2n+1)x + n(n+1) = 0 are r and s.",
    ["r+s","Use the negative coefficient of x",n=>2*n+1],
    ["rs","Use the constant term",n=>n*(n+1)],
    ["r²+s²","Factor the quadratic to get n and n+1",n=>n*n+(n+1)**2],
    ["r³+s³","Cube and add the consecutive roots",n=>n**3+(n+1)**3],
    ["For how many integer k does x²−8x+k have two distinct roots strictly between 1 and 7?",8,"The roots are 4 ± √(16−k). Require 0 < 16−k < 9, so k runs from 8 to 15."]
  ],
  "complex": [
    "Let z = n + (n+1)i, where i² = −1.",
    ["Re(z²)","Subtract the square of the imaginary part from the square of the real part",n=>-2*n-1],
    ["Im(z²)","Double the product of the components",n=>2*n*(n+1)],
    ["|z|²","Add the squared components",n=>n*n+(n+1)**2],
    ["Re(z³)","The real terms in the cube are a³−3ab²",n=>n**3-3*n*(n+1)**2],
    ["A nonzero complex z satisfies z+1/z=1. Find z¹⁰⁰ + z⁻¹⁰⁰.",-1,"From z²−z+1=0 obtain z³=−1 and z⁶=1. Reduce the exponents to ±2 and square the original sum, subtracting 2."]
  ],
  "t49-01": [
    "Put z = n+2i and w = 3−ni with i² = −1.",
    ["Re(zw)","The real part is 3n plus 2n",n=>5*n],
    ["Im(zw)","Combine the two cross terms",n=>6-n*n],
    ["Im(z−w)","Subtract the imaginary components",n=>n+2],
    ["(9+n²) Re(z/w)","Multiply by the conjugate of w and cancel its squared modulus",n=>n],
    ["If z=(1+i)/(1−i), find the real part of the sum of k z^k for k=1,…,20.",10,"Here z=i. Each block of four contributes −(4j+2)+(4j+4)=2 to the real part. There are five blocks."]
  ],
  "t49-02": [
    "In the Argand plane P represents n+2i, Q represents −n+4i and O is the origin.",
    ["OP²","Square and add the coordinates",n=>n*n+4],
    ["PQ²","The coordinate differences are 2n and −2",n=>4*n*n+4],
    ["the area of triangle OPQ","Half the absolute determinant is half of 6n",n=>3*n],
    ["four times the squared length of the median from P to OQ","The midpoint of OQ is (−n/2,2). Multiply the squared separation by four",n=>9*n*n],
    ["The points representing z satisfy |z−3|=|z+1| and |z−2i|=5. Find the sum of their squared distances from the origin.",58,"The bisector is x=1. The ordinates are 2±√24. Add 1+y² at both points."]
  ],
  "t49-04": [
    "Write z = n(1+i) and w = 1−i, with i²=−1. Use principal arguments in (−π,π].",
    ["|z|²","Add n² and n²",n=>2*n*n],
    ["|zw|","Multiply moduli √2 n and √2",n=>2*n],
    ["|z/w|","Divide the moduli",n=>n],
    ["Im(z⁴/w)","The argument of z⁴ is π and z⁴=−4n⁴. Multiply by (1+i)/2",n=>-2*n**4],
    ["How many distinct roots of z¹² = −1 have principal argument strictly between π/4 and 3π/4?",2,"Arguments are odd multiples of π/12. Only 5π/12 and 7π/12 lie strictly inside."]
  ],
  "t49-05": [
    "In polar form z = 2n(cos(π/3)+i sin(π/3)).",
    ["Re(z)","Multiply the radius by cos(π/3)",n=>n],
    ["|z³|","Cube the radius",n=>8*n**3],
    ["Re(z²)","Double the angle and square the radius",n=>-2*n*n],
    ["Re(z³+z)","The triple angle is π. Add the two real projections",n=>n-8*n**3],
    ["For the six distinct roots of z⁶ = 64, find the sum of the squares of their real parts.",12,"Their real parts are 2,1,−1,−2,−1,1. Square and sum."]
  ],
  "t49-08": [
    "In the complex plane |z−(n+2)| = n describes a circle. O is the origin.",
    ["the largest value of |z|","Add the radius to the centre distance",n=>2*n+2],
    ["the squared tangent length from O","Subtract the squared radius from the squared centre distance",n=>4*(n+1)],
    ["the squared length of a diameter","Double the radius and square",n=>4*n*n],
    ["the sum of the squares of the two real intercepts","The real endpoints are 2 and 2n+2",n=>4+(2*n+2)**2],
    ["If |z−2|=1, find the largest possible value of |z+2|²−|z−2|².",24,"The difference is 8 Re(z). The circle has rightmost coordinate 3."]
  ],
  "matrix": [
    "Let A = [[n,1],[2,n+1]]. Rows are shown inside brackets.",
    ["det A","Subtract the off-diagonal product",n=>n*(n+1)-2],
    ["the trace of A","Add the diagonal entries",n=>2*n+1],
    ["the top left entry of A²","Dot row one with column one",n=>n*n+2],
    ["det(A²)","Square the determinant",n=>(n*(n+1)-2)**2],
    ["A real 2×2 matrix A has trace 5 and determinant 3. Find det(A²−5A+7I).",16,"By Cayley–Hamilton, A²−5A=−3I. The determinant of 4I is 16."]
  ],
  "t57-02": [
    "A is a 3×3 matrix with determinant n. Form B by swapping the first two rows of A and then doubling the last row.",
    ["det B","A swap reverses sign and doubling scales by two",n=>-2*n],
    ["det(2A)","Each of three rows gains a factor two",n=>8*n],
    ["det(AᵀA)","Transpose preserves determinant and products multiply",n=>n*n],
    ["det(adj B)","For order three the adjugate determinant is the determinant squared",n=>4*n*n],
    ["For a 3×3 matrix A with det A = −2, find det(adj(adj(2A))). Here adj denotes the adjugate.",65536,"Scaling gives −16. Each adjugation squares the determinant, so take the fourth power."]
  ],
  "t57-05": [
    "Consider nx+y=n²+2 and x−y=n−2. Use variable order (x,y).",
    ["the coefficient determinant","Expand along row one",n=>-n-1],
    ["the numerator determinant for x in Cramer’s rule","Replace the first column by the right sides",n=>-n*n-n],
    ["the solution value of x","Add the equations and divide by n+1",n=>n],
    ["the numerator determinant for y in Cramer’s rule","Replace the second column and expand",n=>-2*n-2],
    ["For how many real k does kx+2y=4, 2x+ky=4 have no solution?",1,"The determinant vanishes at ±2. At 2 the equations coincide. At −2 the left sides are opposites but both right sides are 4."]
  ],
  "t58-01": [
    "A is a real n×n matrix. Equality of matrices is entrywise.",
    ["the number of independent entries in a diagonal A","Only diagonal positions are free",n=>n],
    ["the number of independent entries in a symmetric A","Count positions on or above the diagonal",n=>n*(n+1)/2],
    ["the number of independent entries in a skew-symmetric A","The diagonal is zero and opposite entries are negatives",n=>n*(n-1)/2],
    ["the number of entries forced to be zero if A is both upper and lower triangular","Only diagonal positions can remain nonzero",n=>n*n-n],
    ["How many 3×3 symmetric matrices with entries 0 or 1 have exactly four entries equal to 1?",12,"Either choose two off-diagonal pairs in 3 ways, or one pair and two diagonal entries in 9 ways."]
  ],
  "t58-03": [
    "Let A=[[n,2],[1,0]] and B=[[1,n],[0,3]].",
    ["the top right entry of A+B","Add corresponding entries",n=>n+2],
    ["the top right entry of AB","Dot the first row of A with column two of B",n=>n*n+6],
    ["the bottom right entry of AB","Dot row two of A with column two of B",n=>n],
    ["the top right entry of AB−BA","Subtract the top right entry 2 of BA",n=>n*n+4],
    ["Let A=[[1,1],[0,1]] and B=[[1,0],[1,1]]. Find the trace of A⁵B⁴A³.",34,"Cyclically move A³ to the front. A⁸ and B⁴ have off-diagonal entries 8 and 4 respectively. Their product has trace 2+32."]
  ],
  "t58-08": [
    "Let A = [[n,2],[1,n+2]] and B = adj A.",
    ["the top left entry of B","Swap the diagonal entries",n=>n+2],
    ["det A","Subtract the cross product",n=>n*(n+2)-2],
    ["the trace of B","Add the swapped diagonal entries",n=>2*n+2],
    ["the trace of AB","Use AB=(det A)I",n=>2*(n*n+2*n-2)],
    ["For 3×3 A with det A=3, find the trace of A adj(A) + adj(A) A.",18,"Each product is 3I. The trace of 6I in order three is 18."]
  ],
  "t58-10": [
    "Let A = [[1,n],[1,n+1]]. Write B = A⁻¹.",
    ["the top right entry of B","The determinant is one. Negate the off-diagonal entry",n=>-n],
    ["the top left entry of B²","Invert using the unit determinant and dot row one with column one",n=>(n+1)**2+n],
    ["the trace of B","Add n+1 and 1",n=>n+2],
    ["the top right entry of B²","Dot row one of B with column two",n=>-n*(n+2)],
    ["An invertible 2×2 matrix A satisfies A²−4A+I=0. Find the scalar c for which A³+A⁻³=cI.",52,"A+A⁻¹=4I. Cube and subtract 3(A+A⁻¹) to obtain 64I−12I."]
  ],
  "t58-12": [
    "Matrix A=[[1,2],[0,1]] maps the column (x,y) to the column (3n+1,n). Let (u,v) be the column mapped by A to (x,y).",
    ["x","Back substitute y=n",n=>n+1],
    ["x+y","Add the two components of the first preimage",n=>2*n+1],
    ["u","Undo the shear a second time",n=>1-n],
    ["xv−yu","Use y=v=n and x−u=2n",n=>2*n*n],
    ["If [[1,2],[0,1]]⁵ maps (x,y) to (37,3), find x+y.",10,"The fifth power has upper right entry 10, so y=3 and x=7."]
  ],
  "count": [
    "From n+2 labelled students choose a captain and a different deputy.",
    ["the number of possible teams with roles","Choose the two officers in order",n=>(n+2)*(n+1)],
    ["the number of teams containing a particular student","Choose their role and the other student",n=>2*(n+1)],
    ["the number of teams excluding a particular student","Choose two in order from those remaining",n=>n*(n+1)],
    ["the number of teams in which neither of two named students is chosen","Remove both and fill distinct roles",n=>n*(n-1)],
    ["How many arrangements of the letters of BANANA have no adjacent A letters?",12,"Arrange BNN in 3 ways. Select three of four gaps for the A letters."]
  ],
  "t42-01": [
    "A three-position code uses an alphabet of n letters. Repetition is allowed unless specified.",
    ["the total number of codes","Each slot has n choices",n=>n**3],
    ["the number whose first and last symbols agree","Choose the common symbol and the middle one",n=>n*n],
    ["the number without equal neighbours","Each subsequent slot excludes its predecessor",n=>n*(n-1)**2],
    ["the number using exactly two distinct letters","Choose the repeated symbol, the singleton and its position",n=>3*n*(n-1)],
    ["How many four-digit even numbers have distinct digits and contain 0?",952,"Ending in zero gives 9×8×7. For a nonzero even end choose it in 4 ways, place zero in either middle slot and fill the rest in 8×7 ways."]
  ],
  "t42-02": [
    "Arrange n+2 distinct books in a row, including exactly one red and one blue book.",
    ["the number of arrangements","Permute all books",n=>fact(n+2)],
    ["the number with red at the left end","Fix red then permute the remaining books",n=>fact(n+1)],
    ["the number with red and blue adjacent","Treat them as an ordered block with two internal orders",n=>2*fact(n+1)],
    ["the number with exactly one book between red and blue","Choose one of n position pairs, choose the colour order and permute the rest",n=>2*n*fact(n)],
    ["How many circular seatings of seven distinct friends keep two specified friends nonadjacent? Count rotations as identical and reflections as different.",480,"Subtract the adjacent block count 2×5! from 6!."]
  ],
  "t42-04": [
    "A committee of three is selected from n students and three teachers. All people are distinct.",
    ["the number of possible committees","Choose any three",n=>choose(n+3,3)],
    ["the number with two teachers","Choose two of three teachers and one student",n=>3*n],
    ["the number with one teacher","Choose the teacher and a student pair",n=>3*choose(n,2)],
    ["the number with at least one teacher","Exclude all-student committees",n=>choose(n+3,3)-choose(n,3)],
    ["How many selections of five numbers from 1 through 12 contain no consecutive numbers?",56,"Subtract 0,1,2,3,4 respectively from the sorted selection. The result is an arbitrary five-element subset of 1 through 8."]
  ],
  "binomial": [
    "Let P(x) = (1+2x)ⁿ.",
    ["the coefficient of x","Choose one linear factor",n=>2*n],
    ["the sum of all coefficients","Evaluate P at one",n=>3**n],
    ["the coefficient of x²","Choose two linear factors and multiply by four",n=>4*choose(n,2)],
    ["the sum of coefficients of the even powers","Average P(1) and P(−1)",n=>(3**n+(-1)**n)/2],
    ["Find the coefficient of x⁵ in (1+x)⁸(1−x)⁶.",30,"Write (1−x²)⁶(1+x)². Only 2x times the x⁴ term contributes, giving 2×15."]
  ],
  "t43-02": [
    "In (x+1/x)^(2n), order terms by decreasing powers of x.",
    ["the position of the middle term, counting from 1","There are 2n+1 terms",n=>n+1],
    ["the constant coefficient","Choose n reciprocal factors",n=>choose(2*n,n)],
    ["the coefficient of x²","Choose n−1 reciprocal factors",n=>choose(2*n,n-1)],
    ["the sum of the coefficients of x² and x⁻²","Symmetric terms have the same coefficient",n=>2*choose(2*n,n-1)],
    ["Find the constant coefficient of (2x²−1/x)⁹.",672,"Choose six reciprocal factors to cancel the exponent. The coefficient is C(9,6)×2³."]
  ],
  "series": [
    "The kth term of a sequence is k(k+1), starting at k=1.",
    ["the nth term","Substitute the index",n=>n*(n+1)],
    ["the difference between terms n+1 and n, in that order","Subtract successive products",n=>2*(n+1)],
    ["the sum of the first n terms","Sum k² and k separately",n=>n*(n+1)*(n+2)/3],
    ["the product of the first n terms","Group the k factors and the k+1 factors",n=>fact(n)*fact(n+1)],
    ["If Sₖ=3k²+2k is the sum of the first k terms, find the sum of terms numbered 2,4,…,20.",650,"Subtract successive sums to get aₖ=6k−1. Sum 12j−1 over j=1 to 10."]
  ],
  "t40-01": [
    "An arithmetic progression starts with 5 and has common difference 3.",
    ["the nth term","Take n−1 steps from 5",n=>3*n+2],
    ["the sum of its first n terms","Multiply n by the mean of the first and last terms",n=>n*(3*n+7)/2],
    ["the term numbered 2n","Insert 2n as the index",n=>6*n+2],
    ["the sum of terms numbered n+1 through 2n","Multiply the mean of terms n+1 and 2n by n",n=>n*(9*n+7)/2],
    ["An AP has S₁₀=140 and S₂₀=480. Find the 25th term.",53,"The first and second blocks of ten have means 14 and 34. Thus d=2, a=5 and a₂₅=53."]
  ],
  "t40-02": [
    "A geometric progression begins with 3 and has common ratio 2.",
    ["the nth term","Double the first term n−1 times",n=>3*2**(n-1)],
    ["the sum of its first n terms","Apply the finite geometric sum formula",n=>3*(2**n-1)],
    ["the ratio of the (n+1)th term to the first term","Cancel the common first factor",n=>2**n],
    ["the sum of terms n+1 through 2n","Scale the first block of n terms by the nth power of the ratio",n=>3*2**n*(2**n-1)],
    ["A positive GP has first three terms with sum 21 and product 216. Find the sum of their squares.",189,"The middle term is 6. The other terms have sum 15 and product 36. Their squared sum is 153. Add 36."]
  ],
  "limits": [
    "For x ≠ n put f(x) = (x³−n³)/(x−n). Let L be its limit as x tends to n.",
    ["L","Cancel x−n to get x²+nx+n² and substitute n",n=>3*n*n],
    ["the limit of f(x) as x tends to 0","Only the constant in the cancelled polynomial survives",n=>n*n],
    ["f(1)","Use the difference of cubes",n=>1+n+n*n],
    ["the limit of (f(x)−L)/(x−n) as x tends to n","Factor the numerator as (x−n)(x+2n)",n=>3*n],
    ["Evaluate the limit of (sin(3x)−3sin x)/x³ as x tends to zero in radians.",-4,"The triple-angle identity reduces the quotient to −4(sin x/x)³."]
  ],
  "t41-09": [
    "Let f(x) = 3x−n be a bijection on the real line. Write g = f⁻¹.",
    ["g(2n)","Solve 3x−n=2n",n=>n],
    ["g(5n)","Add n and divide by three",n=>2*n],
    ["g(8n+3)","Reverse the two linear operations",n=>3*n+1],
    ["3g(g(11n))","The first inverse gives 4n. Apply the inverse again and multiply by three",n=>5*n],
    ["Let f(x)=(2x+1)/(x−1). The inverse g is defined for x ≠ 2. Find 9g′(5).",-3,"Rearrange to g(x)=1+3/(x−2), then differentiate and insert 5."]
  ],
  "t50-03": [
    "Let f(x)=x²+n for x≤n and f(x)=kx+2n for x>n. Choose k so f is continuous.",
    ["f(n)","Use the left branch",n=>n*n+n],
    ["k","Equate kn+2n to n²+n and divide by n",n=>n-1],
    ["f(n+1)","Insert k=n−1 in the right branch",n=>n*n+2*n-1],
    ["f(2n)−f(0)","The right branch gives 2n² and the left gives n",n=>2*n*n-n],
    ["A continuous function equals ax+1 for x≤1, x²+b for 1<x<3 and 5x−1 for x≥3. Find a+b.",10,"At 3, 9+b=14. At 1, a+1=1+b. Thus both constants are 5."]
  ],
  "diff": [
    "Put f(x)=x³+nx²+n²x.",
    ["f′(0)","Only the linear term contributes at zero",n=>n*n],
    ["f′(1)","Differentiate each power and substitute one",n=>3+2*n+n*n],
    ["f″(n)","Use f″(x)=6x+2n",n=>8*n],
    ["the slope of the tangent at x=n","Insert n in 3x²+2nx+n²",n=>6*n*n],
    ["For f(x)=x²eˣ, find its tenth derivative at zero.",90,"By the product rule only terms differentiating x² twice survive. There are C(10,2) choices each contributing 2."]
  ],
  "t50-05": [
    "A differentiable function f satisfies f(x)=x²+nx for x≤n and ax+b for x>n.",
    ["the left derivative at n","Use 2x+n",n=>3*n],
    ["f(n)","Evaluate the quadratic",n=>2*n*n],
    ["f′(0)","Zero lies on the quadratic side",n=>n],
    ["b","Match the right slope to 3n and then match the value 2n²",n=>-n*n],
    ["The function f(x)=|x²−4|+|x−1|+|x+2| is not differentiable at how many distinct points?",3,"The simple zeros −2,1,2 give corners. At −2 the jumps in slope add."]
  ],
  "t51-01": [
    "For f(x) = (1+x)ⁿ e^(nx), write f′ and f″ for its first two derivatives.",
    ["f′(0)","Both factors are one at zero and both derivatives equal n",n=>2*n],
    ["twice the derivative of ln(f(x)) at x=1","Log differentiation gives n/(1+x)+n. Double the result",n=>3*n],
    ["the derivative of the product f(x)e^(−nx) at zero","Cancel exponentials before differentiating",n=>n],
    ["f″(0)","Apply the product rule twice to get n(n−1)+2n²+n²",n=>4*n*n-n],
    ["If x²+xy+y²=7 defines y near (1,2), find 5dy/dx there.",-4,"Differentiate implicitly to obtain (x+2y)y′=−(2x+y)."]
  ],
  "apps": [
    "Let f(x)=x³−3n²x on the real line.",
    ["the positive stationary x-coordinate","Solve 3(x²−n²)=0",n=>n],
    ["the distance between the two stationary x-coordinates","Subtract −n from n",n=>2*n],
    ["the local maximum value","The derivative changes from positive to negative at −n",n=>2*n**3],
    ["the difference between the maximum and minimum values on [−n,n]","The function decreases from 2n³ to −2n³",n=>4*n**3],
    ["How many distinct real a give the tangent to y=x³ at x=a passing through (1,1)?",2,"Substitution gives 2a³−3a²+1=(a−1)²(2a+1)=0. Count the double root once."]
  ],
  "t60-05": [
    "Consider f(x)=x³−3nx² on [−n,3n].",
    ["the larger zero of f′","Factor the derivative as 3x(x−2n)",n=>2*n],
    ["the total length of the intervals of increase divided by two","Halve the combined lengths from −n to 0 and 2n to 3n",n=>n],
    ["the number of integers where f′ is negative","Count integers strictly between 0 and 2n",n=>2*n-1],
    ["the drop in f from x=0 to x=2n","Subtract the value at 2n from zero",n=>4*n**3],
    ["For how many integers k from −10 to 10 is x³−3kx²+12x strictly increasing on the real line?",5,"The derivative divided by 3 is (x−k)²+4−k². Require −2≤k≤2. An isolated zero does not stop strict increase."]
  ],
  "t60-07": [
    "For f(x)=nx−x² on [0,3n], let m and M be its global minimum and maximum values.",
    ["twice the maximizing x-coordinate","The vertex is at n/2",n=>n],
    ["4M","Complete the square to get M=n²/4",n=>n*n],
    ["m","Compare endpoints. The right endpoint gives the smaller value",n=>-6*n*n],
    ["4(M−m)","Subtract four times the minimum from four times the maximum",n=>25*n*n],
    ["Find the largest value of x²(6−x) on [0,6].",32,"The derivative is 3x(4−x). Compare 0,4,6 to obtain the maximum at 4."]
  ],
  "integral": [
    "Let F(t)=∫₀ᵗ (2x+n) dx.",
    ["F(1)","Use F(t)=t²+nt",n=>n+1],
    ["F(n)","Evaluate the primitive at n and zero",n=>2*n*n],
    ["F′(n)","The derivative is the original integrand at n",n=>3*n],
    ["the integral of F(t) from 0 to n, multiplied by 6","Integrate t²+nt and multiply by six",n=>5*n**3],
    ["Find three times the integral of |x²−4| from −3 to 3.",46,"Use evenness and split at 2. The two positive-side areas are 16/3 and 7/3."]
  ],
  "t61-01": [
    "Suppose ∫₀¹ f(x) dx = n and ∫₀¹ g(x) dx = n². All integrals below use the same limits.",
    ["the integral of f+g","Use linearity to add the integrals",n=>n+n*n],
    ["the integral of 2g−f","Scale and subtract",n=>2*n*n-n],
    ["the integral of 3f+2","The constant contributes twice the interval length",n=>3*n+2],
    ["the integral of (n+1)g−nf","The n² terms cancel",n=>n**3],
    ["If ∫₀¹(f+2g) dx=11 and ∫₀¹(2f−g) dx=7, find ∫₀¹(3f−2g) dx.",9,"Linear elimination gives integrals of f and g equal to 5 and 3. Form 3×5−2×3."]
  ],
  "t61-02": [
    "Define I(t)=∫₀ᵗ 2x(1+x²)ⁿ dx for t≥0.",
    ["(n+1)I(1)","Set u=1+x². The bounds become 1 and 2",n=>2**(n+1)-1],
    ["I′(1)","Evaluate the integrand at the upper bound",n=>2**(n+1)],
    ["(n+1)I(√2)","The substituted upper bound is 3",n=>3**(n+1)-1],
    ["(n+1)[I(√2)−I(1)]","Integrate uⁿ between 2 and 3",n=>3**(n+1)-2**(n+1)],
    ["Evaluate 16 times the integral of x³/(1+x²)³ from 0 to 1.",1,"With u=1+x² the scaled integral becomes 8∫₁²(u⁻²−u⁻³)du. The integral before the factor 8 is 1/8."]
  ],
  "t61-03": [
    "Let I be the integral of sin²(nx) from 0 to π in radians.",
    ["the number of zeros of sin(nx) in (0,π)","Count interior multiples of π/n",n=>n-1],
    ["the number of maxima of sin²(nx) in (0,π)","There is one peak per period of the square",n=>n],
    ["the positive integer k for which 2sin²(nx)=1−cos(kx) for all x","Use the double-angle identity",n=>2*n],
    ["6nI/π","The cosine integrates to zero over whole periods, leaving I=π/2",n=>3*n],
    ["Find (16/π) times the integral of sin⁴(x) cos²(x) from 0 to π.",1,"Write the integrand as sin⁴x−sin⁶x. The respective averages are 3/8 and 5/16 by power reduction."]
  ],
  "t61-04": [
    "Let I be the integral of x eˣ from 0 to n. Write evaluated integrals as a eⁿ + b with integer a,b.",
    ["the coefficient of eⁿ in the result from integration by parts","The primitive is (x−1)eˣ",n=>n-1],
    ["e⁻ⁿ times the upper boundary term x eˣ in integration by parts","At x=n cancel the exponential",n=>n],
    ["e⁻ⁿ times the derivative of t²eᵗ at t=n","Apply the product rule",n=>n*n+2*n],
    ["the coefficient of eⁿ after evaluating the integral of x²eˣ from 0 to n","Integrate by parts twice to obtain (x²−2x+2)eˣ",n=>n*n-2*n+2],
    ["Find 27 times the integral of x²(ln x)² from 0 to 1.",2,"Twice integrate by parts. The endpoint terms vanish and the value before scaling is 2/3³."]
  ],
  "t61-05": [
    "Write [(3n+1)x+4n+2]/[(x+1)(x+2)] = A/(x+1)+B/(x+2).",
    ["A","Clear denominators and set x=−1",n=>n+1],
    ["B","Set x=−2 after clearing the denominator",n=>2*n],
    ["A+B","Compare coefficients of x",n=>3*n+1],
    ["the difference v−u when the integral of this fraction from 0 to 1 is written as u ln 2 + v ln 3 with integers u,v","The integral is A ln 2+B(ln 3−ln 2). Subtract to get 2B−A",n=>3*n-1],
    ["Evaluate the integral of 6/[(x+1)(x+3)] from 0 to 1 as ln r. Find 8r.",27,"Partial fractions give 3 ln(3/2), hence r=27/8."]
  ],
  "t61-06": [
    "Let f(x)=n cos x+2n sin x. Angles are in radians.",
    ["the integral of f from 0 to π/2","Both sine and cosine integrate to one here",n=>3*n],
    ["the integral of f from 0 to π","The cosine term vanishes and sine contributes two",n=>4*n],
    ["f(0)","Set sine to zero and cosine to one",n=>n],
    ["the integral of f² from 0 to 2π divided by π","The cross term vanishes and each squared term integrates to π",n=>5*n*n],
    ["Evaluate 24 times the integral of sin³x cos³x from 0 to π/2.",2,"Set u=sin x. Integrate u³−u⁵ from 0 to 1 to get 1/4−1/6=1/12."]
  ],
  "t62-01": [
    "A continuous function f on [0,n] satisfies f(x)+f(n−x)=2n and ∫₀ⁿ xf(x) dx = n³/2.",
    ["the integral of f from 0 to n","Reflect the interval and halve the integral of the sum",n=>n*n],
    ["the integral of f(n−x)+1 from 0 to n","Reflection preserves the original integral. Add the interval length",n=>n*n+n],
    ["the integral of f(x)+f(n−x) from 0 to n","Integrate the constant 2n",n=>2*n*n],
    ["twice the integral of (n−x)f(x) from 0 to n","Subtract the supplied first moment from n times the integral",n=>n**3],
    ["For I=∫₀^π x/(1+sin x) dx, find 2I/π.",2,"Reflect at π/2 to replace x by π/2 in the numerator. An antiderivative of 1/(1+sin x) is −cos x/(1+sin x), giving 2."]
  ],
  "t62-02": [
    "Set F(x)=∫₀^(x²) (t+n) dt.",
    ["F′(1)","Multiply the integrand at 1 by the derivative of x²",n=>2*(1+n)],
    ["2F(1)","Use t²/2+nt at 1 and 0",n=>1+2*n],
    ["F″(0)","Differentiate F′(x)=2x³+2nx",n=>2*n],
    ["F′(n)","Evaluate 2x(x²+n) at n",n=>2*n*(n*n+n)],
    ["If G(x)=∫ₓ^(x²) (t²+x) dt, find G′(2).",68,"The boundary terms give 4(16+2)−(4+2)=66. The derivative inside the integral contributes length 4−2."]
  ],
  "t63-01": [
    "The curves y=nx and y=x² meet at the origin and a second point P.",
    ["the x-coordinate of P","Factor x(x−n)=0",n=>n],
    ["the y-coordinate of P","Square the positive intersection coordinate",n=>n*n],
    ["eight times the maximum vertical gap on [0,n]","Complete the square in nx−x²",n=>2*n*n],
    ["six times the enclosed area","Integrate nx−x² between zero and n",n=>n**3],
    ["Find three times the area enclosed by y=|x| and y=x²−2.",20,"The intersections occur at ±2. Integrate 2(x−x²+2) from 0 to 2, then multiply by 3."]
  ],
  "de": [
    "A function satisfies y′=ny with y(0)=2.",
    ["y′(0)","Substitute the initial value",n=>2*n],
    ["y″(0)","Differentiate once more",n=>2*n*n],
    ["ln(y(1)/2)","Separate variables to get y=2e^(nx)",n=>n],
    ["the third derivative of y at zero","Each differentiation multiplies the exponential by n",n=>2*n**3],
    ["If y′+y=2eˣ and y(0)=3, find e·y(1)−e².",2,"Multiply by eˣ and integrate to get eˣy=e^(2x)+C. The initial value gives C=2."]
  ],
  "lines": [
    "Points A=(n,1) and B=(3n,2n+1) lie on a line.",
    ["the x-coordinate of the midpoint","Average the abscissae",n=>2*n],
    ["the y-intercept of the line","The slope is one. Substitute A",n=>1-n],
    ["AB²","Each coordinate changes by 2n",n=>8*n*n],
    ["the area of triangle OAB, with O the origin","Take half the absolute coordinate determinant",n=>n*(n-1)],
    ["The line through (2,3) cuts the positive axes at P and Q. What is the smallest possible area of triangle OPQ?",12,"For intercepts a,b the numbers 2/a and 3/b sum to one. Their product is at most 1/4, so ab≥24, attained at (a,b)=(4,6)."]
  ],
  "t44-01": [
    "Let A=(0,n), B=(3n,4n). P divides AB internally with AP:PB=1:2.",
    ["the x-coordinate of P","Move one third along AB",n=>n],
    ["the y-coordinate of P","Start at n and add one third of 3n",n=>2*n],
    ["AP²","Both coordinate differences equal n",n=>2*n*n],
    ["the squared distance from P to the point dividing AB externally in ratio 1:2","The external point is 2A−B=(−3n,−2n). Square both differences and add",n=>32*n*n],
    ["The points dividing AB internally and externally in ratio 2:1 are 12 units apart. Find AB.",9,"Measured from A along AB their positions are 2/3 and 2 times AB. The separation is 4AB/3."]
  ],
  "t44-02": [
    "Triangle OAB has O=(0,0), A=(6n,0) and B=(0,8n).",
    ["three times the y-coordinate of its centroid","Sum the three y-coordinates",n=>8*n],
    ["its circumradius","The hypotenuse 10n is a diameter",n=>5*n],
    ["its inradius","For a right triangle take half the sum of legs minus half the hypotenuse",n=>2*n],
    ["the squared distance from its circumcentre to its incentre","The centres are (3n,4n) and (2n,2n)",n=>5*n*n],
    ["A triangle has sides 13,14,15. Find the distance from its incentre to the side of length 14.",4,"Heron gives area √(21×8×7×6)=84. Divide by semiperimeter 21."]
  ],
  "t44-04": [
    "Consider the line y−2n=n(x−1).",
    ["its slope","Read the slope in point-slope form",n=>n],
    ["the ordinate at x=3","Substitute x=3",n=>4*n],
    ["the ordinate at x=1","The line passes through (1,2n)",n=>2*n],
    ["the x-coordinate where the perpendicular through the origin meets the horizontal line y=−n","The perpendicular has slope −1/n",n=>n*n],
    ["Two lines through (2,3) have slopes that are roots of t²−5t+3=0. Find the product of their y-intercepts.",-9,"Multiply (3−2m₁)(3−2m₂) using sum 5 and product 3."]
  ],
  "t44-06": [
    "Two lines have slopes n and n+1. Their acute angle is θ.",
    ["cot θ","Divide 1 plus the slope product by the difference of slopes",n=>n*n+n+1],
    ["the sum of the slopes","Add the two slopes",n=>2*n+1],
    ["the product of the slopes","Multiply directly",n=>n*(n+1)],
    ["cosec² θ","Use 1+cot² θ",n=>(n*n+n+1)**2+1],
    ["A line makes an acute angle of 45° with a line of slope 2. Find three times the sum of its two possible slopes.",-8,"Solve (m−2)/(1+2m)=±1. The slopes are −3 and 1/3."]
  ],
  "t44-07": [
    "Let L be 3x+4y=5n and let P=(3n,4n).",
    ["the distance from the origin to L","Divide the constant magnitude by five",n=>n],
    ["the distance from P to L","Divide the residual 20n by the normal length five",n=>4*n],
    ["the distance from P to the origin","Use the 3,4,5 triangle",n=>5*n],
    ["the squared distance from the origin to the reflection of P across L","Along the unit normal the reflected coordinate is 2n−5n",n=>9*n*n],
    ["Find the squared distance from (1,2) to its reflection in 3x−4y+10=0.",4,"The point-line distance is 5/5=1. Reflection doubles that distance."]
  ],
  "t44-09": [
    "Lines x+y=3n and 2x−y=3 meet at P. A third line 3x+2y=k passes through P.",
    ["the x-coordinate of P","Add the equations and divide by three",n=>n+1],
    ["the y-coordinate of P","Subtract x from 3n",n=>2*n-1],
    ["k","Substitute the common point",n=>7*n+1],
    ["the square of the distance from the origin to P","Add the squared coordinates",n=>5*n*n-2*n+2],
    ["Lines x+2y=5, 2x−y=0 and kx+(k+1)y=11 are concurrent. Find k.",3,"The first two meet at (1,2). Hence 3k+2=11."]
  ],
  "circle": [
    "A circle has centre (3n,4n) and radius 2n.",
    ["the diameter","Double the radius",n=>4*n],
    ["the distance from the origin to the centre","Apply Pythagoras",n=>5*n],
    ["the constant term in the circle equation with leading terms x²+y²","Subtract radius squared from centre distance squared",n=>21*n*n],
    ["the squared length of the chord on x=4n","Subtract n² from the squared radius, then multiply by four",n=>12*n*n],
    ["Circles x²+y²=25 and (x−6)²+y²=25 intersect. Find the area of the quadrilateral whose vertices are their centres and both intersections.",24,"The common chord at x=3 has length 8. The perpendicular diagonals have lengths 6 and 8."]
  ],
  "conics": [
    "An ellipse has equation x²/(25n²)+y²/(9n²)=1.",
    ["the major axis length","Twice the larger semiaxis",n=>10*n],
    ["the minor axis length","Twice the smaller semiaxis",n=>6*n],
    ["the distance between foci","The focal parameter is √(25n²−9n²)",n=>8*n],
    ["the product of the two focal distances from the upper minor vertex","Each focus is a distance 5n from the vertex",n=>25*n*n],
    ["A parabola y²=8x has a focal chord with one endpoint (8,8). Find the length of that chord multiplied by 2.",25,"The chord through (2,0) has slope 4/3. Substitution gives the other endpoint (1/2,−2). The distance is 25/2."]
  ],
  "space": [
    "In space A=(n,2n,2n) and B=(2n,0,0). Let O be the origin.",
    ["OA","Take the square root of the sum of squares",n=>3*n],
    ["OB","Only the first coordinate is nonzero",n=>2*n],
    ["AB²","Square the changes n, −2n and −2n",n=>9*n*n],
    ["four times the squared area of triangle OAB","Square the magnitude of the cross product (0,4n²,−4n²)",n=>32*n**4],
    ["Find the volume of the tetrahedron with vertices at the origin and the three axis intercepts of 2x+3y+6z=12.",8,"The intercepts are 6,4,2. Divide their product by six."]
  ],
  "t54-02": [
    "Point P=(n,−2n,3n) is reflected in the xy-plane to obtain Q.",
    ["the z-coordinate of Q","Reflection changes the sign of z",n=>-3*n],
    ["PQ","Twice the absolute z-coordinate",n=>6*n],
    ["the squared distance of P from the z-axis","Ignore z and add the squares of x and y",n=>5*n*n],
    ["the dot product OP · OQ with O the origin","The z components have opposite signs",n=>-4*n*n],
    ["A point is equidistant from (0,0,0), (4,0,0), (0,6,0) and (0,0,8). Find its squared distance from the origin.",29,"The three perpendicular bisectors fix coordinates 2,3,4. Add their squares."]
  ],
  "t54-03": [
    "In space A=(n,0,0), B=(4n,6n,6n) and AP:PB=1:2 with P inside AB.",
    ["the x-coordinate of P","Move one third from A to B",n=>2*n],
    ["AB","The coordinate differences are 3n,6n,6n",n=>9*n],
    ["AP","Take one third of AB",n=>3*n],
    ["the squared distance of P from the origin","All three coordinates equal 2n",n=>12*n*n],
    ["A point P on the segment from (1,−1,2) to (7,5,8) lies in x+y+z=8. Find OP² for origin O.",26,"The coordinate sum rises from 2 to 20. Travel one third to reach (3,1,4)."]
  ],
  "t54-04": [
    "A directed segment has displacement (n,2n,2). Let l,m,p be its direction cosines and d its length.",
    ["d²","Add the squared displacements",n=>5*n*n+4],
    ["m/p","The common normalization cancels",n=>n],
    ["d(l+m)","Recover the sum of the first two components",n=>3*n],
    ["d²(lm+mp+pl)","Sum the three pairwise products of components",n=>2*n*n+6*n],
    ["The direction cosines of a line satisfy l+m+p=0. Find 2(lm+mp+pl).",-1,"Square the given sum and use l²+m²+p²=1."]
  ],
  "t54-05": [
    "Lines through the origin have directions a=(1,0,0) and b=(n,1,2). Let θ be their acute angle.",
    ["a · b","Only the first component contributes",n=>n],
    ["the squared length of b","Add squared components",n=>n*n+5],
    ["5 cot² θ","Divide the squared projection along a by the squared transverse length and scale by 5",n=>n*n],
    ["10 cosec² θ","Divide the squared length by the transverse squared length and multiply by ten",n=>2*(n*n+5)],
    ["For lines with directions (1,2,2) and (2,−1,2), find 81 times the squared sine of the angle between them.",65,"Their dot product is 4 and both lengths are 3. Subtract 16 from 81."]
  ],
  "vector": [
    "Let a=(n,1,0) and b=(1,n,0).",
    ["a · b","Sum the products of matching components",n=>2*n],
    ["the squared length of a","Add n² and one",n=>n*n+1],
    ["the area of the parallelogram spanned by a and b","Use the magnitude of the cross product",n=>n*n-1],
    ["the squared length of a+b","Both nonzero components equal n+1",n=>2*(n+1)**2],
    ["Vectors a and b have lengths 3 and 4, and |a+b|=5. Find the area of the parallelogram spanned by 2a+b and a−2b.",60,"The inputs are perpendicular by the norm identity. The coefficient determinant has magnitude 5. Multiply by 3×4."]
  ],
  "t65-05": [
    "Let a=(1,n,0), b=(0,1,n) and c=a×b.",
    ["a · b","Only the middle product survives",n=>n],
    ["the first component of c","Take the yz minor",n=>n*n],
    ["the second component of c","Take the signed zx component",n=>-n],
    ["the squared magnitude of c","Square and add the entries of (n²,−n,1)",n=>n**4+n*n+1],
    ["Unit vectors a,b satisfy |a+b|=√3. Find 4 times the squared magnitude of (a+2b)×(2a−b).",75,"The dot product is 1/2. The squared cross magnitude is 3/4, scaled by the square of −5."]
  ],
  "stats": [
    "The observations are n, 2n, 3n, 4n and 5n. Use population variance.",
    ["the arithmetic mean","Average the extreme terms of the arithmetic progression",n=>3*n],
    ["the range","Subtract the smallest value from the largest",n=>4*n],
    ["the variance","The squared deviations sum to 10n². Divide by five",n=>2*n*n],
    ["the variance after replacing each observation x by 3x+4","A shift has no effect and the scale factor is squared",n=>18*n*n],
    ["Two groups of sizes 2 and 3 have means 4 and 9 and population variances 1 and 4. Find five times their combined population variance.",44,"The pooled mean is 7. Add the within-group total 2+12 to the between-group total 2×9+3×4."]
  ],
  "t52-03": [
    "The sorted sample is n, n, 2n, 3n, 8n.",
    ["the mode","Only the first value repeats",n=>n],
    ["the median","Take the third observation",n=>2*n],
    ["the mean","The sum is 15n",n=>3*n],
    ["the new mean if one copy of n is replaced by 6n","The total increases by 5n",n=>4*n],
    ["Seven ordered integers 2,3,4,a,b,9,12 have mean 6 and a unique mode of 4. Find b.",8,"A second 4 requires a=4. The total is 42 and a+b=12, giving b=8."]
  ],
  "t52-05": [
    "A random observation is drawn uniformly from −n, 0, n. Write X for its value.",
    ["the range","Subtract the two extremes",n=>2*n],
    ["three times Var(X)","The mean vanishes. Sum the squares",n=>2*n*n],
    ["six times the mean absolute deviation about zero","Double the sum of the absolute values",n=>4*n],
    ["nine times Var(X²)","Subtract the square of 2n²/3 from 2n⁴/3 and multiply by nine",n=>2*n**4],
    ["Five observations have mean 8 and population variance 6. One recorded value of 10 should be 5. Find the corrected variance.",6,"The original sum of squares is 350. Subtract 75 and divide by 5. The corrected mean is 7."]
  ],
  "probability": [
    "A bag contains n red balls and n+1 blue balls, all distinct. Two are chosen uniformly without replacement as an unordered pair.",
    ["the number of possible pairs","Choose two of the 2n+1 balls",n=>n*(2*n+1)],
    ["the number of mixed-colour pairs","Choose one ball of each colour",n=>n*(n+1)],
    ["the number of same-colour pairs","Add C(n,2) and C(n+1,2)",n=>n*n],
    ["the number of pairs with at least one red ball","Exclude the all-blue pairs",n=>n*(3*n+1)/2],
    ["Two fair dice are rolled independently. Given that the sum is even, what is 9 times the probability that it is at least 10?",2,"There are 18 even-sum outcomes. Three give 10 and one gives 12."]
  ],
  "t53-06": [
    "Boxes A and B are equally likely. Each contains 10 balls. A has n red balls and B has one red ball. The others are white. One ball is drawn.",
    ["20 times the probability of red","Average the two red fractions and scale",n=>n+1],
    ["the posterior odds P(A given red) divided by P(B given red)","With equal priors use the ratio of the red counts",n=>n],
    ["20 times the probability of white","Subtract the red count from twenty",n=>19-n],
    ["the posterior odds P(A given red twice) divided by P(B given red twice), using two independent draws with replacement from the same chosen box","Square the red likelihood ratio",n=>n*n],
    ["Three machines produce 50%, 30% and 20% of items, with defect rates 1%, 2% and 5% respectively. For a defective item, find 21 times the probability it came from the last machine.",10,"Per thousand items the expected defect counts are 5,6,10. Normalize the last count by 21."]
  ],
  "t53-07": [
    "Let X be the number of heads in n independent tosses of a fair coin.",
    ["twice the mean of X","Use np with p=1/2",n=>n],
    ["eight times Var(X)","Each indicator contributes one quarter",n=>2*n],
    ["the number of equally likely outcomes with two heads","Select the two head positions",n=>choose(n,2)],
    ["four times E[X²]","Add the variance to the square of the mean before scaling",n=>n*(n+1)],
    ["A fair die is rolled twice independently and X is the larger result. Find 36E[X].",161,"The event X=k has 2k−1 outcomes. The sum of k(2k−1) for k=1 through 6 is 2×91−21."]
  ],
  "trig": [
    "An acute angle θ in radians satisfies tan θ = n.",
    ["sec² θ","Use the tangent identity",n=>1+n*n],
    ["2 cot(π/2−θ)","Use the complementary-angle identity",n=>2*n],
    ["(1+n²)sin² θ","Divide tan² θ by sec² θ, then scale",n=>n*n],
    ["(1+n²)cos(2θ)","Write the cosine using the tangent",n=>1-n*n],
    ["How many distinct solutions of sin x+sin 2x+sin 3x=0 lie in [0,2π)?",6,"Factor sin 2x(1+2cos x). Four solutions come from the sine factor and two more from cos x=−1/2."]
  ],
  "t37-02": [
    "An angle θ in quadrant II has tan θ=−n.",
    ["n√(1+n²) cos θ","Cosine is negative in this quadrant",n=>-n],
    ["3√(1+n²) sin θ","Sine is positive and the opposite side has length n",n=>3*n],
    ["sec² θ","Add one to tan² θ",n=>1+n*n],
    ["(1+n²) sin(2θ)","Use twice the signed sine-cosine product",n=>-2*n],
    ["If sin θ+cos θ=−1/2 and θ lies in quadrant II, find 16(sin³θ+cos³θ).",-11,"Squaring gives sin θ cos θ=−3/8. Use the sum of cubes with sum −1/2."]
  ],
  "t59-03": [
    "Set θ=arctan n, taking the principal value in radians.",
    ["tan θ","Tangent undoes its principal inverse",n=>n],
    ["sec² θ","Use 1+tan² θ",n=>n*n+1],
    ["3√(1+n²) sin θ","Use a right triangle with legs n and one",n=>3*n],
    ["(n²−1) tan(2θ)","Use tan(2θ)=2n/(1−n²)",n=>-2*n],
    ["Find (12/π) times [arcsin(sin(5π/6))+arccos(cos(5π/4))].",11,"Principal values are π/6 and 3π/4. Add and scale."]
  ],
  "t36-01": [
    "Let A={1,…,n} and let P(A) denote its power set.",
    ["the size of P(A)","Choose independently whether to include each element",n=>2**n],
    ["the number of singleton subsets","Choose their only member",n=>n],
    ["the number of proper subsets","Omit the whole set",n=>2**n-1],
    ["the number of unordered pairs of complementary subsets","The complement pairs distinct subsets",n=>2**(n-1)],
    ["How many ordered pairs (A,B) of nonempty disjoint subsets of a five-element set are possible?",180,"Each element has three destinations. Remove the two empty-side cases of 32 each, then add back the all-unused case."]
  ],
  "t36-03": [
    "On the number line A=[−n,2n] and B=[n,4n].",
    ["the length of A ∩ B","The overlap runs from n to 2n",n=>n],
    ["the length of A ∪ B","The connected union runs from −n to 4n",n=>5*n],
    ["the number of integers in A ∩ B","Count both endpoints",n=>n+1],
    ["the number of integers in exactly one interval","Remove two copies of the inclusive overlap from the separate counts",n=>4*n],
    ["Two axis-aligned squares [0,5]² and [2,7]² overlap. Find the area inside exactly one square.",32,"The intersection has side 3. Subtract twice its area from 50."]
  ],
  "t41-01": [
    "Let A={1,…,n} and B={1,…,n+2}.",
    ["the size of A × B","Multiply the cardinalities",n=>n*(n+2)],
    ["the size of (A × B) ∩ (B × A)","Both coordinates must lie in A",n=>n*n],
    ["the number of pairs (a,b) in A × B with a=b","Choose a from A and set b equal to it",n=>n],
    ["the number of pairs (a,b) in A × B with a<b","Sum n+2−a over a=1 to n",n=>n*(n+3)/2],
    ["If finite sets A and B have sizes 5 and 7 and (A×B) ∩ (B×A) has 9 elements, find the size of A ∪ B.",9,"The intersection is (A∩B)² in Cartesian notation, so the overlap has size 3. Subtract it from 12."]
  ],
  "t35-04": [
    "Put f(x)=|x−n|+|x+2n| on the real line.",
    ["f(0)","Add the two distances",n=>3*n],
    ["f(3n)","The two distances are 2n and 5n",n=>7*n],
    ["the number of integers minimizing f","All points of [−2n,n] give the minimum",n=>3*n+1],
    ["the length of the set where f(x)≤5n","Outside the flat segment solve the two linear inequalities to obtain [−3n,2n]",n=>5*n],
    ["Find the sum of the absolute values of all real solutions of |x−1|+|x−3|+|x−5|=8.",6,"The outer branches give x=1/3 and 17/3. Between 1 and 5 the sum never exceeds 6."]
  ],
  "t41-03": [
    "Let A={1,…,n}. Consider all functions from A into {0,1}.",
    ["the total number of functions","Each input makes a binary choice",n=>2**n],
    ["the number of onto functions","Remove the two constants",n=>2**n-2],
    ["the number with exactly one input mapped to 1","Choose the input",n=>n],
    ["the number of onto functions with f(1)=1","Fix one output, then exclude the all-one function",n=>2**(n-1)-1],
    ["How many onto functions are there from a five-element set to a three-element set?",150,"Use inclusion-exclusion to get 3⁵−3×2⁵+3."]
  ],
  "t41-04": [
    "Define f(x)=√(x−n)+2n on its natural real domain.",
    ["the least point in its domain","Require a nonnegative radicand",n=>n],
    ["the least point in its range","The square root has minimum zero",n=>2*n],
    ["f(n+4)","The radicand is four",n=>2*n+2],
    ["the input giving output 3n","Isolate the square root and square",n=>n*n+n],
    ["Consider f(x)=√((x−1)(5−x))/(x−3) on its natural real domain. How many integers from −4 through 4 belong to its range?",9,"Writing t=x−3 gives √(4−t²)/t. Both signs occur and the magnitude covers all nonnegative numbers."]
  ],
  "t41-07": [
    "Let f(x)=nx³+(n+1)x²+2n. Use the decomposition f=E+O into even and odd parts.",
    ["O(1)","Only the cubic term is odd",n=>n],
    ["E(0)","At zero only the constant remains",n=>2*n],
    ["E(1)","Add the even powers at one",n=>3*n+1],
    ["f(2)−f(−2)","Twice the odd part at two",n=>16*n],
    ["The polynomial f(x)=x⁵+ax⁴+bx²+7x+3 satisfies f(1)+f(−1)=12 and f(2)+f(−2)=54. Find a.",1,"The even part gives a+b=3 and 16a+4b=24. Eliminate b."]
  ],
  "t49-03": [
    "Let z=n+(n+2)i and w be its complex conjugate.",
    ["Re(z+w)","The real parts add",n=>2*n],
    ["Im(z−w)","Subtract opposite imaginary parts",n=>2*n+4],
    ["zw","Multiply conjugates to get squared modulus",n=>n*n+(n+2)**2],
    ["z²+w²","Double the real part of z²",n=>-8*n-8],
    ["If z+conj(z)=6 and z·conj(z)=13, find z³+conj(z)³.",-18,"Use the cube sum 6³−3×13×6."]
  ],
  "logs": [
    "Let x = 2ⁿ and y = 4ⁿ.",
    ["log₂(xy)","Add the base-two exponents",n=>3*n],
    ["log₂(y/x)","Subtract the exponents",n=>n],
    ["log₄(y²)","The exponent of four doubles",n=>2*n],
    ["log₂(x^(log₂ y))","Bring down the exponent and multiply the logs",n=>2*n*n],
    ["Find the sum of the real solutions of (log₂ x)²−5 log₂ x+6=0.",12,"The logarithm is 2 or 3. The inputs are 4 and 8."]
  ],
  "t35-03": [
    "Set a=3ⁿ and b=3^(n+1).",
    ["log₃ b","Cancel the exponential with its inverse",n=>n+1],
    ["log₃(ab)","Add logarithms",n=>2*n+1],
    ["log₃(a²)","Double the exponent",n=>2*n],
    ["(logₐ b) times n²","Change base to obtain (n+1)/n and scale",n=>n*(n+1)],
    ["Find the square of the product of all positive solutions to log₂ x + logₓ 2 = 5/2.",32,"Set t=log₂ x. The roots of 2t²−5t+2=0 are 2 and 1/2. The product squared is 2 raised to twice their sum."]
  ],
  "t58-06": [
    "For A=[[n,2n+1],[1,3n]], let S=(A+Aᵀ)/2 and K=(A−Aᵀ)/2.",
    ["the top right entry of S","Average the two off-diagonal entries",n=>n+1],
    ["the top right entry of K","Halve their signed difference",n=>n],
    ["the trace of S","The symmetric part keeps the two diagonal entries",n=>4*n],
    ["det K","The two off-diagonal entries are opposites and the diagonal is zero",n=>n*n],
    ["A real 3×3 skew-symmetric matrix has upper entries a₁₂=1, a₁₃=2, a₂₃=3. Find the trace of A².",-28,"Each off-diagonal pair contributes minus twice its square. Sum −2(1+4+9)."]
  ],
  "t58-09": [
    "Start with A=[[n,1],[2,n]]. Form B by replacing row two with row two plus n times row one. Then swap the rows of B to get C.",
    ["the bottom left entry of B","Add n times the top left entry",n=>n*n+2],
    ["the bottom right entry of B","Add n times one",n=>2*n],
    ["det B","A row addition leaves the determinant unchanged",n=>n*n-2],
    ["det C","A single row swap reverses the determinant",n=>2-n*n],
    ["Starting from a matrix with determinant 6, interchange two rows, multiply one column by −3 and add five times one row to another. Find the determinant of the square of the resulting matrix.",324,"Track the determinant as 6, −6, 18, 18 and then square."]
  ],
  "t53-04": [
    "Events A and B are independent with P(A)=n/10 and P(B)=1/4.",
    ["40P(A ∩ B)","Multiply the probabilities and scale",n=>n],
    ["40P(A ∪ B)","Add the marginals and remove the intersection",n=>3*n+10],
    ["40P(A ∩ Bᶜ)","Use independence with the complement",n=>3*n],
    ["40 times the probability of exactly one of A and B","Subtract the intersection twice from the sum",n=>2*n+10],
    ["Independent events A,B have P(A ∪ B)=3/4 and P(A ∩ B)=1/8. Find 64 times the square of P(A)−P(B).",17,"The probabilities sum to 7/8. Their squared difference is (7/8)²−4/8."]
  ],
  "t53-05": [
    "A bag has n gold and n+2 silver tokens. Two tokens are drawn successively without replacement.",
    ["(2n+1) times the probability of a second gold given a first gold","After removing gold there are n−1 gold tokens",n=>n-1],
    ["(2n+1) times the probability of a second silver given a first gold","A first gold leaves all silver tokens",n=>n+2],
    ["(2n+1) times the probability of a second gold given a first silver","All n gold tokens remain",n=>n],
    ["(2n+2)(2n+1) times the probability that both tokens are gold","Count ordered pairs of distinct gold tokens",n=>n*(n-1)],
    ["Two cards are drawn without replacement from 52 standard cards. Given that at least one is an ace, find 33 times the probability that both are aces.",1,"Six all-ace pairs are among 6+4×48=198 pairs containing an ace."]
  ],
  "t37-05": [
    "Acute angles A and B have tangents n and 1/2. Put h=√(5(1+n²)).",
    ["h sin(A+B)","Expand the sine of the sum",n=>2*n+1],
    ["h sin(A−B)","Subtract the cross terms",n=>2*n-1],
    ["h cos(A+B)","Subtract the sine product from the cosine product",n=>2-n],
    ["h cos(A−B)","Add the two products",n=>2+n],
    ["Acute A and B satisfy sin A=3/5 and cos B=5/13. Find 65 sin(A−B).",-33,"The other components are cos A=4/5 and sin B=12/13. Subtract 48 from 15."]
  ],
  "t37-06": [
    "Let θ be acute with tan(θ/2)=1/n.",
    ["(n²+1) sin θ","Use the half-angle substitution",n=>2*n],
    ["(n²+1) cos θ","The numerator is n²−1",n=>n*n-1],
    ["2(n²−1) tan θ","Divide sine by cosine and scale",n=>4*n],
    ["(n²+1)² sin(2θ)","Multiply twice the sine and cosine numerators",n=>4*n*(n*n-1)],
    ["For acute θ with cos θ=3/5, find 125 cos(3θ).",-117,"Use 4cos³θ−3cos θ to obtain 108−225 after scaling."]
  ],
  "t38-02": [
    "Consider x in [0,2π), measured in radians.",
    ["the number of solutions of sin(nx)=0","Each full period contributes two distinct zeros",n=>2*n],
    ["the number of solutions of cos(nx)=1","One initial maximum occurs per period",n=>n],
    ["the number of solutions of sin(2nx)=0","There are twice as many full periods",n=>4*n],
    ["the number of solutions of sin(nx)cos(2nx)=0","The two zero sets are disjoint. Add 2n and 4n",n=>6*n],
    ["How many distinct x in [0,2π) satisfy cos(3x)=cos(2x)?",5,"The two branches give x=2kπ and x=2kπ/5. The former is contained in the latter."]
  ],
  "t44-12": [
    "The lines x=n and y=2n have angle bisectors of slopes +1 and −1.",
    ["the y-intercept of the positive-slope bisector","Both pass through (n,2n). Subtract n from 2n",n=>n],
    ["the y-intercept of the negative-slope bisector","Use x+y=3n",n=>3*n],
    ["the distance between their y-intercepts","Subtract the lower intercept from the upper",n=>2*n],
    ["the area bounded by the two bisectors and the y-axis","Use a base of 2n and height n",n=>n*n],
    ["The angle bisectors of 3x+4y=12 and 4x+3y=12 meet the x-axis at two points. Find seven times the distance between these points.",24,"The normal lengths agree. Equate the two signed expressions with each sign to get x=0 and x=24/7."]
  ],
  "t45-01": [
    "A circle has a diameter with endpoints (0,0) and (6n,8n).",
    ["the x-coordinate of the centre","Average the endpoints",n=>3*n],
    ["the radius","Take half the diameter",n=>5*n],
    ["the coefficient of y in the equation normalized to have x² coefficient one","Take minus twice the centre ordinate",n=>-8*n],
    ["the x-coordinate at parameter π/3 in the standard form x=h+r cos t, multiplied by 2","Double the centre abscissa and add the radius",n=>11*n],
    ["The ends of a diameter lie on the axes. The circle passes through (2,3) and (3,2). Find twice the squared radius multiplied by 25.",169,"Write x²+y²=ax+by. Solve 2a+3b=3a+2b=13, so a=b=13/5. The squared diameter is 2a²."]
  ],
  "t45-04": [
    "The circle x²+y²=25n² has point P=(3n,4n).",
    ["the right side k of its tangent 3x+4y=k at P","Substitute P",n=>25*n],
    ["the ordinate at x=6n on the normal at P","The normal passes through the centre and P and has slope 4/3",n=>8*n],
    ["the distance from the origin to the tangent","This is the radius",n=>5*n],
    ["24 times the area formed by the tangent and the two axes","Use half the product of intercepts k/3 and k/4",n=>625*n*n],
    ["From (13,0) two tangents touch x²+y²=25 at P,Q. Find 13 times the length of PQ.",120,"The chord of contact is x=25/13. Its half-length is √(25−625/169)=60/13."]
  ],
  "t46-02": [
    "A point P on y²=8x has standard parameter t=n, so P=(2t²,4t).",
    ["the abscissa of P","Use the first parameter coordinate",n=>2*n*n],
    ["the ordinate of P","Use the second parameter coordinate",n=>4*n],
    ["the distance of P from the focus","It equals the distance from the directrix x=−2",n=>2*n*n+2],
    ["the squared distance from P to the vertex","Square and add both coordinates",n=>4*n**4+16*n*n],
    ["For y²=4x, the chord joining parameters 2 and −3 meets the x-axis at x=k. Find k.",6,"The chord satisfies (t₁+t₂)y=2x+2t₁t₂. Set y=0."]
  ],
  "t46-05": [
    "Use P=(n²,2n) on the parabola y²=4x.",
    ["the x-intercept of the tangent","Set y=0 in ny=x+n²",n=>-n*n],
    ["the y-intercept of the tangent","Set x=0 in the tangent equation",n=>n],
    ["the slope of the normal","The tangent has slope 1/n",n=>-n],
    ["the y-intercept of the normal","Pass the line of slope −n through P",n=>n**3+2*n],
    ["Three distinct normals to y²=4x pass through (9,6). Find the product of their parameters.",6,"The parameter equation t³−7t−6=0 factors as (t−3)(t+1)(t+2)=0. Multiply the roots."]
  ],
  "t47-05": [
    "The ellipse x²/(25n²)+y²/(9n²)=1 has point P=(3n,12n/5).",
    ["the right side k of its tangent 9x+20y=k at P","Substitute the point into the tangent",n=>75*n],
    ["three times the tangent’s x-intercept","Set y=0 then multiply by three",n=>25*n],
    ["four times the tangent’s y-intercept","Set x=0 then multiply by four",n=>15*n],
    ["15 times the y-intercept of the normal","Normal slope is 20/9. Subtract (20/9)×3n from 12n/5 and scale",n=>-64*n],
    ["For x²/25+y²/9=1, lines of slope 1 are tangent at two points. Find the square of the distance between these parallel tangents.",68,"The intercepts are ±√(25+9). Divide their separation by √2 and square."]
  ],
  "t48-05": [
    "Use P=(5n,4n) on the hyperbola x²−y²=9n².",
    ["the right side k of the tangent 5x−4y=k at P","Substitute the point",n=>9*n],
    ["eight times the tangent’s y-intercept","Set x=0 then scale by eight",n=>-18*n],
    ["the distance from P to the origin, squared","Add both squared coordinates",n=>41*n*n],
    ["the y-intercept of the normal at P","The normal slope is −4/5. Use the point P",n=>8*n],
    ["The tangents to x²−y²=9 at (5,4) and (5,−4) meet at T. Find 25 times OT² with origin O.",81,"Add the tangent equations 5x±4y=9. Their intersection is (9/5,0)."]
  ],
  "t54-06": [
    "In space L is the x-axis and P=(n,3n,4n).",
    ["the perpendicular distance from P to L","Take the norm of the last two coordinates",n=>5*n],
    ["the x-coordinate of the foot of that perpendicular","Preserve the first coordinate",n=>n],
    ["the perpendicular distance from P to the xy-plane","Take the absolute z-coordinate",n=>4*n],
    ["the squared distance from P to the line through O with direction (1,1,0)","Subtract the squared projection (4n)²/2 from OP²",n=>18*n*n],
    ["Find the squared distance from (2,3,4) to the line through (1,1,1) parallel to (1,2,2), multiplied by 9.",5,"The offset is (1,2,3). Compute 9×14−11² by removing the parallel component."]
  ],
  "t54-07": [
    "Plane Π has equation x+2y+2z=6n.",
    ["the x-intercept","Set y=z=0",n=>6*n],
    ["the y-intercept","Set x=z=0",n=>3*n],
    ["the distance of the origin from Π","Divide by the normal length three",n=>2*n],
    ["the volume enclosed by Π and the coordinate planes in the first octant","Divide the product of the three intercepts by six",n=>9*n**3],
    ["A plane passes through (1,0,0),(0,2,0),(0,0,3). The line x=y=z meets it at (t,t,t). Find 11t.",6,"Use intercept form to obtain t(1+1/2+1/3)=1."]
  ],
  "t54-09": [
    "Let P=(n,2n,2n) and Π be the plane x+2y+2z=3n.",
    ["the distance of P from Π","Divide the residual 6n by the normal length three",n=>2*n],
    ["the distance of the origin from Π","Divide 3n by three",n=>n],
    ["the distance from P to its reflection in Π","Double the perpendicular distance",n=>4*n],
    ["the squared distance from the origin to that reflection","P lies along the unit normal at distance 3n. Reflect across coordinate n",n=>n*n],
    ["Find the shortest distance between 2x−y+2z=7 and 4x−2y+4z=−10.",4,"Halve the second equation. The right sides differ by 12, and the common normal length is 3."]
  ],
  "t54-11": [
    "A line has direction (3,4,n). Let θ be its acute angle with the xy-plane.",
    ["5 tan θ","The in-plane projection has length five",n=>n],
    ["the squared length of the direction vector","Sum the squared components",n=>25+n*n],
    ["25 tan² θ","Square the ratio of normal to projected component and scale",n=>n*n],
    ["2n² cosec² θ","Use sine as normal component divided by length",n=>2*(25+n*n)],
    ["A line of direction (2,−1,2) makes angle θ with x+2y+2z=1. Find 81 cos² θ.",65,"The sine is the absolute normalized dot product 4/9. Use cos² θ=1−sin² θ."]
  ],
  "t54-12": [
    "Lines L and M have respective points (t,0,0) and (n,s,2n) for real parameters t,s.",
    ["the shortest distance between L and M","Their common perpendicular is vertical",n=>2*n],
    ["the parameter t of the closest point on L to M","Match the x-coordinates",n=>n],
    ["the squared distance between the two points at t=s=0","Square the offset (n,0,2n)",n=>5*n*n],
    ["the squared distance between the points for t=2n and s=n","Square the offset (n,−n,−2n)",n=>6*n*n],
    ["Find the shortest distance between lines through (0,0,0) and (2,1,4) with directions (1,1,0) and (1,−1,0) respectively.",4,"The directions span the horizontal plane and their cross product is vertical. The z-coordinate separation gives the distance."]
  ],
  "t50-04": [
    "Let f be continuous and strictly increasing on [0,1] with f(0)=−n and f(1)=2n.",
    ["the largest attained value","An increasing function reaches its maximum at the right endpoint",n=>2*n],
    ["the number of integer values attained on [0,1]","Continuity fills the interval including endpoints",n=>3*n+1],
    ["the number of positive integers attained on (0,1)","Count 1 through 2n−1",n=>2*n-1],
    ["the number of distinct x in (0,1) for which 2f(x) is an integer","Strict increase gives exactly one input per integer strictly between −2n and 4n",n=>6*n-1],
    ["A continuous function has values 1,−2,3,−4,5 at 0,1,2,3,4 respectively. What is the minimum number of distinct solutions of f(x)²=1/4 on [0,4]?",8,"On each of four intervals both levels ±1/2 must occur. Linear interpolation attains this bound."]
  ],
  "t60-01": [
    "Let P=(n,n²) lie on y=x².",
    ["the slope of the tangent at P","Differentiate the square",n=>2*n],
    ["the y-intercept of that tangent","Subtract slope times n from the ordinate",n=>-n*n],
    ["twice its x-intercept","Solve 2nx−n²=0 and double",n=>n],
    ["the x-intercept of the normal","Use slope −1/(2n) and set y to zero",n=>n+2*n**3],
    ["Tangents to y=x² at x=a and x=b intersect at (3,5). Find (a−b)².",16,"Both parameters satisfy t²−6t+5=0. Subtract four times the product from the squared sum."]
  ],
  "t60-09": [
    "Apply Rolle’s theorem to f(x)=(x−n)(x−3n) on [n,3n].",
    ["the unique interior point c with f′(c)=0","Differentiate and solve 2c−4n=0",n=>2*n],
    ["the value of f at that point c","Evaluate the two factors at 2n",n=>-n*n],
    ["the distance from c to the left endpoint","Subtract n from 2n",n=>n],
    ["the product of the two endpoint derivatives","The endpoint slopes are −2n and 2n",n=>-4*n*n],
    ["A nonconstant polynomial has six distinct real zeros. What is the smallest possible number of distinct real zeros of its third derivative?",3,"Rolle gives successive lower bounds 5,4,3. A degree-six polynomial with six simple real roots attains the bound."]
  ],
  "t60-10": [
    "Use the mean value theorem for f(x)=x² on [n,3n]. Denote its interior point by c.",
    ["the slope of the secant through the endpoints","Factor the difference of squares",n=>4*n],
    ["c","Set the derivative 2c equal to the secant slope",n=>2*n],
    ["f(c)","Square the midpoint",n=>4*n*n],
    ["the vertical gap between the secant and the curve at c","Average the endpoint values and subtract f(c)",n=>n*n],
    ["For f(x)=1/x on [1,9], the mean value theorem gives a point c. Find c².",9,"Equate −1/c² to (1/9−1)/8=−1/9."]
  ],
  "t62-03": [
    "For each continuous g, write L(g)=lim as m→∞ of (1/m) Σ g(k/m), summing k from 1 to m.",
    ["L(g) for g(x)=n","The sum averages a constant",n=>n],
    ["L(g) for g(x)=4nx","Integrate 4nx from 0 to 1",n=>2*n],
    ["L(g) for g(x)=3n²x²","Use the integral of x² on the unit interval",n=>n*n],
    ["L(g) for g(x)=6(n+x)²","Expand and integrate the three terms on [0,1]",n=>6*n*n+6*n+2],
    ["Find the limit as m→∞ of the sum of 12k(m−k)/m³ for k=1,…,m.",2,"This is a Riemann sum for 12∫₀¹x(1−x) dx=12(1/2−1/3)."]
  ],
  "t64-01": [
    "The family y=Ae^(nx)+Be^(−nx) has two arbitrary constants A,B and fixed n. After elimination write its equation as y″=ky.",
    ["k","Each exponential recovers its original sign after two derivatives",n=>n*n],
    ["y′(0) when A=2 and B=1","Evaluate n(A−B)",n=>n],
    ["y″(0) when A=2 and B=1","Multiply k by A+B",n=>3*n*n],
    ["the third derivative at zero for A=2 and B=1","Differentiate y″=ky once and use y′(0)=n",n=>n**3],
    ["After eliminating A,B from y=(A+Bx)e^(3x), write y″+py′+qy=0 with constant coefficients. Find q−p.",15,"The differential operator is (D−3)². Hence p=−6 and q=9."]
  ],
  "t65-06": [
    "Let a=(n,0,0), b=(1,n,0), c=(0,1,n). Write [a,b,c]=a · (b×c).",
    ["[a,b,c]","Take the determinant of the triangular array",n=>n**3],
    ["[b,3a,c]","Exchange two vectors and scale one by three",n=>-3*n**3],
    ["[2a,b,c]","Scale the first row by two",n=>2*n**3],
    ["[a+b,b+c,c+2a]","Expand by linearity. Two cyclic terms survive with weights 1 and 2",n=>3*n**3],
    ["If [a,b,c]=5, evaluate [a+2b,b+3c,c+4a].",125,"The coefficient determinant is 1+2×3×4=25. Multiply by 5."]
  ],
  "t65-07": [
    "Let a=(1,0,0), b=(0,n,0), c=(n,1,0). Put v=a×(b×c).",
    ["the y-component of v","Use b(a·c)−c(a·b)",n=>n*n],
    ["the squared length of (a×b)×c","Use b(a·c)−a(b·c) to obtain (−n,n²,0)",n=>n**4+n*n],
    ["the x-component of (a×b)×c","The first component is minus b·c",n=>-n],
    ["the squared magnitude of v","The only nonzero component is n²",n=>n**4],
    ["For vectors a,b with squared lengths 9 and 4 and dot product 3, find the squared length of a×(b×a).",243,"The vector equals 9b−3a. Its squared norm is 324+81−162."]
  ]
};
