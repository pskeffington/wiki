# Mathematics register — MAT-001

Scope: established mathematical facts and independently worded elementary derivations only. No private research results, source code, unpublished conjectures, datasets, or copied publication prose. Identifiers below are local to this public register. Mathematical facts are not a claim of original invention. Independent review pending.

| ID | Subject | Classification |
|---|---|---|
| MAT-001-01 | Galerkin energy identity | Derived identity |
| MAT-001-02 | Restricted energy approximation | Conditional inequality |
| MAT-001-03 | Graph Laplacian positivity | Derived identity |
| MAT-001-04 | Heat-kernel entropy | Derived identity |
| MAT-001-05 | Binary graph aggregation | Definition and counterexample |
| MAT-001-06 | Effective resistance | Standard identity |
| MAT-001-07 | Diffusion discrepancy | Derived integral |
| MAT-001-08 | Data processing | Standard theorem |
| MAT-001-09 | Bernoulli edge-count sufficiency | Standard statistical result |
| MAT-001-10 | Quantization error | Derived inequality |

## MAT-001-01 — Galerkin energy

For a symmetric positive semidefinite matrix \(L\), a full-row-rank restriction \(P\), and \(Q=P^+\) (Moore–Penrose inverse), define \(J=QP\) and \(L_c=Q^\top LQ\).

$$
(Px)^\top L_c(Px)=(Jx)^\top L(Jx).
$$

This follows by substitution. The identity alone does not establish approximation quality.

## MAT-001-02 — Restricted energy approximation

Define the energy seminorm \(\|x\|_L=\sqrt{x^\top Lx}\), which is a norm on subspaces intersecting the kernel only at zero. If \(\|(I-J)x\|_L\leq\epsilon\|x\|_L\) on a specified subspace, the triangle and reverse triangle inequalities give

$$
(1-\epsilon)\|x\|_L\leq\|Px\|_{L_c}\leq(1+\epsilon)\|x\|_L.
$$

The lower bound is informative for \(0\leq\epsilon<1\). No unrestricted approximation is implied.

## MAT-001-03 — Graph Laplacian

For an undirected graph with symmetric nonnegative weights \(w_{ij}\), let \(L=D-A\), with \(D_{ii}=\sum_j w_{ij}\).

$$
x^\top Lx=\sum_{i<j}w_{ij}(x_i-x_j)^2\geq0.
$$

Thus \(L\) is positive semidefinite. Its kernel consists of vectors constant on each connected component of the positive-weight support graph.

## MAT-001-04 — Heat-kernel entropy

For eigenvalues \(\lambda_i\) of a finite symmetric Laplacian and \(t>0\), define \(Z=\sum_i e^{-t\lambda_i}\), \(p_i=e^{-t\lambda_i}/Z\), and \(S=-\sum_i p_i\log p_i\).

$$
S=\log Z+t\mathbb E_p[\lambda],\qquad
-\frac{dS}{d\log t}=t^2\operatorname{Var}_p(\lambda).
$$

Differentiate the partition function: \(d\log Z/dt=-\mathbb E_p[\lambda]\) and \(d\mathbb E_p[\lambda]/dt=-\operatorname{Var}_p(\lambda)\). Natural logarithms are used.

## MAT-001-05 — Binary aggregation

For distinct blocks \(I,J\) of a partition and binary adjacency \(A\),

$$
B_{IJ}=1-\prod_{i\in I,j\in J}(1-A_{ij}).
$$

This is the Boolean OR of cross-block edges. If two distinct cross-block edges are possible, a configuration containing only one and a configuration containing both have the same aggregate adjacency. The mapping is therefore not injective in general.

## MAT-001-06 — Effective resistance

For vertices \(i,j\) in a connected weighted undirected graph with positive edge conductances,

$$
R_{ij}=(e_i-e_j)^\top L^+(e_i-e_j).
$$

Solve the unit-current equation \(Lv=e_i-e_j\) using the pseudoinverse and take the voltage difference. The formula is not a finite physical resistance between disconnected components.

## MAT-001-07 — Diffusion discrepancy

For positive real decay rates \(a,b\),

$$
\int_0^\infty(e^{-at}-e^{-bt})^2dt
=\frac{1}{2a}+\frac{1}{2b}-\frac{2}{a+b}
=\frac{(a-b)^2}{2ab(a+b)}.
$$

Expand the square and integrate each exponential. For matrix diffusion, application on positive spectral modes requires separate treatment of the kernel.

## MAT-001-08 — Data processing

For finite random variables forming a Markov chain \(X\to Y\to Z\), the mutual information chain rule gives

$$
I(X;Y)-I(X;Z)=I(X;Y\mid Z)\geq0.
$$

Here \(I(X;Z\mid Y)=0\) by the Markov condition. Equality holds exactly when \(I(X;Y\mid Z)=0\).

## MAT-001-09 — Edge-count sufficiency

In a labeled simple Erdős–Rényi graph with \(N=\binom n2\) possible edges and independent common edge probability \(0<p<1\), the likelihood of an observed graph with \(m\) edges is

$$
\mathcal L(p)=p^m(1-p)^{N-m}.
$$

Factorization establishes sufficiency of \(m\). The likelihood ratio for two graphs is independent of \(p\) exactly when their edge counts coincide, establishing minimal sufficiency in this model.

## MAT-001-10 — Quantization

For real \(y\), step size \(\Delta>0\), and nearest-integer rounding,

$$
w=\Delta\operatorname{round}(y/\Delta),\qquad |w-y|\leq\Delta/2.
$$

The inequality follows from the maximum nearest-integer distance of one half. Fix a tie convention for deterministic implementation.

## Public reference pointers

- Andreas Loukas, Graph Reduction with Spectral and Cut Guarantees, JMLR 20 (2019): https://jmlr.org/papers/v20/18-680.html
- Thomas M. Cover and Joy A. Thomas, Elements of Information Theory, second edition (2006), Chapter 2.
- Standard linear algebra, graph theory, probability and calculus identities are presented in independent wording above.

Reference pointers are bibliographic leads; fresh primary-source page verification and independent proof review have not been performed in this publication pass.

## MAT-002 — Analytical validation

Reviewed blob: 20a59c8aaa59acf8f86f9c0865815924e9da6ef2768603c355e580540331ecc4.

| Entry | Analytical check |
|---|---|
| 01 | Substitute QP=J; dimensions agree for P of size m by n and Q of size n by m. |
| 02 | Apply Euclidean triangle inequalities to L^(1/2)x and L^(1/2)Jx; valid even when L is singular. |
| 03 | Expand the quadratic form; zero energy requires equality along every positive-weight edge. |
| 04 | Differentiate S=log Z+t E[lambda]; cancellation leaves -t Var(lambda). |
| 05 | Boolean OR is unchanged when a second edge is added to an already occupied block pair. |
| 06 | The unit-current vector is orthogonal to the constant kernel; pseudoinverse solves the current equation. |
| 07 | Common denominator 2ab(a+b) gives numerator (a-b)^2; equal rates yield zero. |
| 08 | Expand I(X;Y,Z) in both orders and apply conditional independence. |
| 09 | Likelihood ratio is (p/(1-p))^(m1-m2); constant precisely for equal counts. |
| 10 | Nearest-integer rounding error is at most 1/2, including ties. |

Analytical checks: 10/10. Two terminology clarifications applied (energy seminorm and positive-weight connectivity). This is a same-assistant analytical review, not independent peer review or formal machine verification. Primary-source pinpoint verification remains pending. No new research claims or private material added.
